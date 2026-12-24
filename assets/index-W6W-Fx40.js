var kp=Object.defineProperty;var bp=(i,a,u)=>a in i?kp(i,a,{enumerable:!0,configurable:!0,writable:!0,value:u}):i[a]=u;var or=(i,a,u)=>bp(i,typeof a!="symbol"?a+"":a,u);(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const p of document.querySelectorAll('link[rel="modulepreload"]'))d(p);new MutationObserver(p=>{for(const f of p)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&d(h)}).observe(document,{childList:!0,subtree:!0});function u(p){const f={};return p.integrity&&(f.integrity=p.integrity),p.referrerPolicy&&(f.referrerPolicy=p.referrerPolicy),p.crossOrigin==="use-credentials"?f.credentials="include":p.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function d(p){if(p.ep)return;p.ep=!0;const f=u(p);fetch(p.href,f)}})();var Ds={exports:{}},So={},As={exports:{}},ve={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tc;function wp(){if(Tc)return ve;Tc=1;var i=Symbol.for("react.element"),a=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),p=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),h=Symbol.for("react.context"),b=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),M=Symbol.iterator;function N(w){return w===null||typeof w!="object"?null:(w=M&&w[M]||w["@@iterator"],typeof w=="function"?w:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,S={};function F(w,W,xe){this.props=w,this.context=W,this.refs=S,this.updater=xe||U}F.prototype.isReactComponent={},F.prototype.setState=function(w,W){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,W,"setState")},F.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function Z(){}Z.prototype=F.prototype;function z(w,W,xe){this.props=w,this.context=W,this.refs=S,this.updater=xe||U}var q=z.prototype=new Z;q.constructor=z,L(q,F.prototype),q.isPureReactComponent=!0;var J=Array.isArray,_=Object.prototype.hasOwnProperty,D={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function Q(w,W,xe){var A,de={},ue=null,Fe=null;if(W!=null)for(A in W.ref!==void 0&&(Fe=W.ref),W.key!==void 0&&(ue=""+W.key),W)_.call(W,A)&&!k.hasOwnProperty(A)&&(de[A]=W[A]);var je=arguments.length-2;if(je===1)de.children=xe;else if(1<je){for(var Re=Array(je),nt=0;nt<je;nt++)Re[nt]=arguments[nt+2];de.children=Re}if(w&&w.defaultProps)for(A in je=w.defaultProps,je)de[A]===void 0&&(de[A]=je[A]);return{$$typeof:i,type:w,key:ue,ref:Fe,props:de,_owner:D.current}}function re(w,W){return{$$typeof:i,type:w.type,key:W,ref:w.ref,props:w.props,_owner:w._owner}}function se(w){return typeof w=="object"&&w!==null&&w.$$typeof===i}function fe(w){var W={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(xe){return W[xe]})}var Y=/\/+/g;function K(w,W){return typeof w=="object"&&w!==null&&w.key!=null?fe(""+w.key):W.toString(36)}function ze(w,W,xe,A,de){var ue=typeof w;(ue==="undefined"||ue==="boolean")&&(w=null);var Fe=!1;if(w===null)Fe=!0;else switch(ue){case"string":case"number":Fe=!0;break;case"object":switch(w.$$typeof){case i:case a:Fe=!0}}if(Fe)return Fe=w,de=de(Fe),w=A===""?"."+K(Fe,0):A,J(de)?(xe="",w!=null&&(xe=w.replace(Y,"$&/")+"/"),ze(de,W,xe,"",function(nt){return nt})):de!=null&&(se(de)&&(de=re(de,xe+(!de.key||Fe&&Fe.key===de.key?"":(""+de.key).replace(Y,"$&/")+"/")+w)),W.push(de)),1;if(Fe=0,A=A===""?".":A+":",J(w))for(var je=0;je<w.length;je++){ue=w[je];var Re=A+K(ue,je);Fe+=ze(ue,W,xe,Re,de)}else if(Re=N(w),typeof Re=="function")for(w=Re.call(w),je=0;!(ue=w.next()).done;)ue=ue.value,Re=A+K(ue,je++),Fe+=ze(ue,W,xe,Re,de);else if(ue==="object")throw W=String(w),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.");return Fe}function ke(w,W,xe){if(w==null)return w;var A=[],de=0;return ze(w,A,"","",function(ue){return W.call(xe,ue,de++)}),A}function Ne(w){if(w._status===-1){var W=w._result;W=W(),W.then(function(xe){(w._status===0||w._status===-1)&&(w._status=1,w._result=xe)},function(xe){(w._status===0||w._status===-1)&&(w._status=2,w._result=xe)}),w._status===-1&&(w._status=0,w._result=W)}if(w._status===1)return w._result.default;throw w._result}var be={current:null},G={transition:null},ce={ReactCurrentDispatcher:be,ReactCurrentBatchConfig:G,ReactCurrentOwner:D};function ee(){throw Error("act(...) is not supported in production builds of React.")}return ve.Children={map:ke,forEach:function(w,W,xe){ke(w,function(){W.apply(this,arguments)},xe)},count:function(w){var W=0;return ke(w,function(){W++}),W},toArray:function(w){return ke(w,function(W){return W})||[]},only:function(w){if(!se(w))throw Error("React.Children.only expected to receive a single React element child.");return w}},ve.Component=F,ve.Fragment=u,ve.Profiler=p,ve.PureComponent=z,ve.StrictMode=d,ve.Suspense=g,ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ce,ve.act=ee,ve.cloneElement=function(w,W,xe){if(w==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+w+".");var A=L({},w.props),de=w.key,ue=w.ref,Fe=w._owner;if(W!=null){if(W.ref!==void 0&&(ue=W.ref,Fe=D.current),W.key!==void 0&&(de=""+W.key),w.type&&w.type.defaultProps)var je=w.type.defaultProps;for(Re in W)_.call(W,Re)&&!k.hasOwnProperty(Re)&&(A[Re]=W[Re]===void 0&&je!==void 0?je[Re]:W[Re])}var Re=arguments.length-2;if(Re===1)A.children=xe;else if(1<Re){je=Array(Re);for(var nt=0;nt<Re;nt++)je[nt]=arguments[nt+2];A.children=je}return{$$typeof:i,type:w.type,key:de,ref:ue,props:A,_owner:Fe}},ve.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},w.Provider={$$typeof:f,_context:w},w.Consumer=w},ve.createElement=Q,ve.createFactory=function(w){var W=Q.bind(null,w);return W.type=w,W},ve.createRef=function(){return{current:null}},ve.forwardRef=function(w){return{$$typeof:b,render:w}},ve.isValidElement=se,ve.lazy=function(w){return{$$typeof:j,_payload:{_status:-1,_result:w},_init:Ne}},ve.memo=function(w,W){return{$$typeof:y,type:w,compare:W===void 0?null:W}},ve.startTransition=function(w){var W=G.transition;G.transition={};try{w()}finally{G.transition=W}},ve.unstable_act=ee,ve.useCallback=function(w,W){return be.current.useCallback(w,W)},ve.useContext=function(w){return be.current.useContext(w)},ve.useDebugValue=function(){},ve.useDeferredValue=function(w){return be.current.useDeferredValue(w)},ve.useEffect=function(w,W){return be.current.useEffect(w,W)},ve.useId=function(){return be.current.useId()},ve.useImperativeHandle=function(w,W,xe){return be.current.useImperativeHandle(w,W,xe)},ve.useInsertionEffect=function(w,W){return be.current.useInsertionEffect(w,W)},ve.useLayoutEffect=function(w,W){return be.current.useLayoutEffect(w,W)},ve.useMemo=function(w,W){return be.current.useMemo(w,W)},ve.useReducer=function(w,W,xe){return be.current.useReducer(w,W,xe)},ve.useRef=function(w){return be.current.useRef(w)},ve.useState=function(w){return be.current.useState(w)},ve.useSyncExternalStore=function(w,W,xe){return be.current.useSyncExternalStore(w,W,xe)},ve.useTransition=function(){return be.current.useTransition()},ve.version="18.3.1",ve}var _c;function Gs(){return _c||(_c=1,As.exports=wp()),As.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zc;function jp(){if(zc)return So;zc=1;var i=Gs(),a=Symbol.for("react.element"),u=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,p=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function h(b,g,y){var j,M={},N=null,U=null;y!==void 0&&(N=""+y),g.key!==void 0&&(N=""+g.key),g.ref!==void 0&&(U=g.ref);for(j in g)d.call(g,j)&&!f.hasOwnProperty(j)&&(M[j]=g[j]);if(b&&b.defaultProps)for(j in g=b.defaultProps,g)M[j]===void 0&&(M[j]=g[j]);return{$$typeof:a,type:b,key:N,ref:U,props:M,_owner:p.current}}return So.Fragment=u,So.jsx=h,So.jsxs=h,So}var Ic;function Cp(){return Ic||(Ic=1,Ds.exports=jp()),Ds.exports}var o=Cp(),R=Gs(),Vl={},Ps={exports:{}},yt={},Os={exports:{}},Us={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rc;function Sp(){return Rc||(Rc=1,(function(i){function a(G,ce){var ee=G.length;G.push(ce);e:for(;0<ee;){var w=ee-1>>>1,W=G[w];if(0<p(W,ce))G[w]=ce,G[ee]=W,ee=w;else break e}}function u(G){return G.length===0?null:G[0]}function d(G){if(G.length===0)return null;var ce=G[0],ee=G.pop();if(ee!==ce){G[0]=ee;e:for(var w=0,W=G.length,xe=W>>>1;w<xe;){var A=2*(w+1)-1,de=G[A],ue=A+1,Fe=G[ue];if(0>p(de,ee))ue<W&&0>p(Fe,de)?(G[w]=Fe,G[ue]=ee,w=ue):(G[w]=de,G[A]=ee,w=A);else if(ue<W&&0>p(Fe,ee))G[w]=Fe,G[ue]=ee,w=ue;else break e}}return ce}function p(G,ce){var ee=G.sortIndex-ce.sortIndex;return ee!==0?ee:G.id-ce.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;i.unstable_now=function(){return f.now()}}else{var h=Date,b=h.now();i.unstable_now=function(){return h.now()-b}}var g=[],y=[],j=1,M=null,N=3,U=!1,L=!1,S=!1,F=typeof setTimeout=="function"?setTimeout:null,Z=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function q(G){for(var ce=u(y);ce!==null;){if(ce.callback===null)d(y);else if(ce.startTime<=G)d(y),ce.sortIndex=ce.expirationTime,a(g,ce);else break;ce=u(y)}}function J(G){if(S=!1,q(G),!L)if(u(g)!==null)L=!0,Ne(_);else{var ce=u(y);ce!==null&&be(J,ce.startTime-G)}}function _(G,ce){L=!1,S&&(S=!1,Z(Q),Q=-1),U=!0;var ee=N;try{for(q(ce),M=u(g);M!==null&&(!(M.expirationTime>ce)||G&&!fe());){var w=M.callback;if(typeof w=="function"){M.callback=null,N=M.priorityLevel;var W=w(M.expirationTime<=ce);ce=i.unstable_now(),typeof W=="function"?M.callback=W:M===u(g)&&d(g),q(ce)}else d(g);M=u(g)}if(M!==null)var xe=!0;else{var A=u(y);A!==null&&be(J,A.startTime-ce),xe=!1}return xe}finally{M=null,N=ee,U=!1}}var D=!1,k=null,Q=-1,re=5,se=-1;function fe(){return!(i.unstable_now()-se<re)}function Y(){if(k!==null){var G=i.unstable_now();se=G;var ce=!0;try{ce=k(!0,G)}finally{ce?K():(D=!1,k=null)}}else D=!1}var K;if(typeof z=="function")K=function(){z(Y)};else if(typeof MessageChannel<"u"){var ze=new MessageChannel,ke=ze.port2;ze.port1.onmessage=Y,K=function(){ke.postMessage(null)}}else K=function(){F(Y,0)};function Ne(G){k=G,D||(D=!0,K())}function be(G,ce){Q=F(function(){G(i.unstable_now())},ce)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(G){G.callback=null},i.unstable_continueExecution=function(){L||U||(L=!0,Ne(_))},i.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):re=0<G?Math.floor(1e3/G):5},i.unstable_getCurrentPriorityLevel=function(){return N},i.unstable_getFirstCallbackNode=function(){return u(g)},i.unstable_next=function(G){switch(N){case 1:case 2:case 3:var ce=3;break;default:ce=N}var ee=N;N=ce;try{return G()}finally{N=ee}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(G,ce){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var ee=N;N=G;try{return ce()}finally{N=ee}},i.unstable_scheduleCallback=function(G,ce,ee){var w=i.unstable_now();switch(typeof ee=="object"&&ee!==null?(ee=ee.delay,ee=typeof ee=="number"&&0<ee?w+ee:w):ee=w,G){case 1:var W=-1;break;case 2:W=250;break;case 5:W=1073741823;break;case 4:W=1e4;break;default:W=5e3}return W=ee+W,G={id:j++,callback:ce,priorityLevel:G,startTime:ee,expirationTime:W,sortIndex:-1},ee>w?(G.sortIndex=ee,a(y,G),u(g)===null&&G===u(y)&&(S?(Z(Q),Q=-1):S=!0,be(J,ee-w))):(G.sortIndex=W,a(g,G),L||U||(L=!0,Ne(_))),G},i.unstable_shouldYield=fe,i.unstable_wrapCallback=function(G){var ce=N;return function(){var ee=N;N=ce;try{return G.apply(this,arguments)}finally{N=ee}}}})(Us)),Us}var Bc;function Ep(){return Bc||(Bc=1,Os.exports=Sp()),Os.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wc;function Fp(){if(Wc)return yt;Wc=1;var i=Gs(),a=Ep();function u(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var d=new Set,p={};function f(e,t){h(e,t),h(e+"Capture",t)}function h(e,t){for(p[e]=t,e=0;e<t.length;e++)d.add(t[e])}var b=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),g=Object.prototype.hasOwnProperty,y=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,j={},M={};function N(e){return g.call(M,e)?!0:g.call(j,e)?!1:y.test(e)?M[e]=!0:(j[e]=!0,!1)}function U(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function L(e,t,n,r){if(t===null||typeof t>"u"||U(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function S(e,t,n,r,l,s,c){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=s,this.removeEmptyString=c}var F={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){F[e]=new S(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];F[t]=new S(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){F[e]=new S(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){F[e]=new S(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){F[e]=new S(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){F[e]=new S(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){F[e]=new S(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){F[e]=new S(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){F[e]=new S(e,5,!1,e.toLowerCase(),null,!1,!1)});var Z=/[\-:]([a-z])/g;function z(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Z,z);F[t]=new S(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Z,z);F[t]=new S(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Z,z);F[t]=new S(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){F[e]=new S(e,1,!1,e.toLowerCase(),null,!1,!1)}),F.xlinkHref=new S("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){F[e]=new S(e,1,!1,e.toLowerCase(),null,!0,!0)});function q(e,t,n,r){var l=F.hasOwnProperty(t)?F[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(L(t,n,l,r)&&(n=null),r||l===null?N(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var J=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,_=Symbol.for("react.element"),D=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),re=Symbol.for("react.profiler"),se=Symbol.for("react.provider"),fe=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),ze=Symbol.for("react.suspense_list"),ke=Symbol.for("react.memo"),Ne=Symbol.for("react.lazy"),be=Symbol.for("react.offscreen"),G=Symbol.iterator;function ce(e){return e===null||typeof e!="object"?null:(e=G&&e[G]||e["@@iterator"],typeof e=="function"?e:null)}var ee=Object.assign,w;function W(e){if(w===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);w=t&&t[1]||""}return`
`+w+e}var xe=!1;function A(e,t){if(!e||xe)return"";xe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(T){var r=T}Reflect.construct(e,[],t)}else{try{t.call()}catch(T){r=T}e.call(t.prototype)}else{try{throw Error()}catch(T){r=T}e()}}catch(T){if(T&&r&&typeof T.stack=="string"){for(var l=T.stack.split(`
`),s=r.stack.split(`
`),c=l.length-1,m=s.length-1;1<=c&&0<=m&&l[c]!==s[m];)m--;for(;1<=c&&0<=m;c--,m--)if(l[c]!==s[m]){if(c!==1||m!==1)do if(c--,m--,0>m||l[c]!==s[m]){var x=`
`+l[c].replace(" at new "," at ");return e.displayName&&x.includes("<anonymous>")&&(x=x.replace("<anonymous>",e.displayName)),x}while(1<=c&&0<=m);break}}}finally{xe=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?W(e):""}function de(e){switch(e.tag){case 5:return W(e.type);case 16:return W("Lazy");case 13:return W("Suspense");case 19:return W("SuspenseList");case 0:case 2:case 15:return e=A(e.type,!1),e;case 11:return e=A(e.type.render,!1),e;case 1:return e=A(e.type,!0),e;default:return""}}function ue(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case k:return"Fragment";case D:return"Portal";case re:return"Profiler";case Q:return"StrictMode";case K:return"Suspense";case ze:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case fe:return(e.displayName||"Context")+".Consumer";case se:return(e._context.displayName||"Context")+".Provider";case Y:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ke:return t=e.displayName||null,t!==null?t:ue(e.type)||"Memo";case Ne:t=e._payload,e=e._init;try{return ue(e(t))}catch{}}return null}function Fe(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ue(t);case 8:return t===Q?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function je(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Re(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function nt(e){var t=Re(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,s=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(c){r=""+c,s.call(this,c)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(c){r=""+c},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function St(e){e._valueTracker||(e._valueTracker=nt(e))}function cn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Re(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ut(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function dn(e,t){var n=t.checked;return ee({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ft(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=je(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function An(e,t){t=t.checked,t!=null&&q(e,"checked",t,!1)}function Pn(e,t){An(e,t);var n=je(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Un(e,t.type,n):t.hasOwnProperty("defaultValue")&&Un(e,t.type,je(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function On(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Un(e,t,n){(t!=="number"||Ut(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Qn=Array.isArray;function Qt(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+je(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function fn(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(u(91));return ee({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ro(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(u(92));if(Qn(n)){if(1<n.length)throw Error(u(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:je(n)}}function zt(e,t){var n=je(t.value),r=je(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Or(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Bo(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ur(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Bo(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var sr,ar=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(sr=sr||document.createElement("div"),sr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=sr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Et(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Xt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ur=["Webkit","ms","Moz","O"];Object.keys(Xt).forEach(function(e){ur.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Xt[t]=Xt[e]})});function pn(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Xt.hasOwnProperty(e)&&Xt[e]?(""+t).trim():t+"px"}function Wo(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=pn(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var ri=ee({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Qr(e,t){if(t){if(ri[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(u(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(u(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(u(61))}if(t.style!=null&&typeof t.style!="object")throw Error(u(62))}}function $r(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cr=null;function dr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Do=null,mn=null,hn=null;function fr(e){if(e=uo(e)){if(typeof Do!="function")throw Error(u(280));var t=e.stateNode;t&&(t=sl(t),Do(e.stateNode,e.type,t))}}function pr(e){mn?hn?hn.push(e):hn=[e]:mn=e}function Ao(){if(mn){var e=mn,t=hn;if(hn=mn=null,fr(e),t)for(e=0;e<t.length;e++)fr(t[e])}}function Po(e,t){return e(t)}function I(){}var X=!1;function ye(e,t,n){if(X)return e(t,n);X=!0;try{return Po(e,t,n)}finally{X=!1,(mn!==null||hn!==null)&&(I(),Ao())}}function we(e,t){var n=e.stateNode;if(n===null)return null;var r=sl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,t,typeof n));return n}var Oe=!1;if(b)try{var Ce={};Object.defineProperty(Ce,"passive",{get:function(){Oe=!0}}),window.addEventListener("test",Ce,Ce),window.removeEventListener("test",Ce,Ce)}catch{Oe=!1}function Ie(e,t,n,r,l,s,c,m,x){var T=Array.prototype.slice.call(arguments,3);try{t.apply(n,T)}catch(O){this.onError(O)}}var Ge=!1,He=null,vt=!1,xn=null,$n={onError:function(e){Ge=!0,He=e}};function mr(e,t,n,r,l,s,c,m,x){Ge=!1,He=null,Ie.apply($n,arguments)}function gn(e,t,n,r,l,s,c,m,x){if(mr.apply(this,arguments),Ge){if(Ge){var T=He;Ge=!1,He=null}else throw Error(u(198));vt||(vt=!0,xn=T)}}function kt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function le(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Be(e){if(kt(e)!==e)throw Error(u(188))}function he(e){var t=e.alternate;if(!t){if(t=kt(e),t===null)throw Error(u(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var s=l.alternate;if(s===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===s.child){for(s=l.child;s;){if(s===n)return Be(l),e;if(s===r)return Be(l),t;s=s.sibling}throw Error(u(188))}if(n.return!==r.return)n=l,r=s;else{for(var c=!1,m=l.child;m;){if(m===n){c=!0,n=l,r=s;break}if(m===r){c=!0,r=l,n=s;break}m=m.sibling}if(!c){for(m=s.child;m;){if(m===n){c=!0,n=s,r=l;break}if(m===r){c=!0,r=s,n=l;break}m=m.sibling}if(!c)throw Error(u(189))}}if(n.alternate!==r)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:t}function Le(e){return e=he(e),e!==null?We(e):null}function We(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=We(e);if(t!==null)return t;e=e.sibling}return null}var Ye=a.unstable_scheduleCallback,hr=a.unstable_cancelCallback,Jt=a.unstable_shouldYield,Hn=a.unstable_requestPaint,Se=a.unstable_now,$t=a.unstable_getCurrentPriorityLevel,oi=a.unstable_ImmediatePriority,ia=a.unstable_UserBlockingPriority,Oo=a.unstable_NormalPriority,zd=a.unstable_LowPriority,sa=a.unstable_IdlePriority,Uo=null,Ht=null;function Id(e){if(Ht&&typeof Ht.onCommitFiberRoot=="function")try{Ht.onCommitFiberRoot(Uo,e,void 0,(e.current.flags&128)===128)}catch{}}var It=Math.clz32?Math.clz32:Wd,Rd=Math.log,Bd=Math.LN2;function Wd(e){return e>>>=0,e===0?32:31-(Rd(e)/Bd|0)|0}var Qo=64,$o=4194304;function Hr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ho(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,s=e.pingedLanes,c=n&268435455;if(c!==0){var m=c&~l;m!==0?r=Hr(m):(s&=c,s!==0&&(r=Hr(s)))}else c=n&~l,c!==0?r=Hr(c):s!==0&&(r=Hr(s));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,s=t&-t,l>=s||l===16&&(s&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-It(t),l=1<<n,r|=e[n],t&=~l;return r}function Dd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ad(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,s=e.pendingLanes;0<s;){var c=31-It(s),m=1<<c,x=l[c];x===-1?((m&n)===0||(m&r)!==0)&&(l[c]=Dd(m,t)):x<=t&&(e.expiredLanes|=m),s&=~m}}function li(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function aa(){var e=Qo;return Qo<<=1,(Qo&4194240)===0&&(Qo=64),e}function ii(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Vr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-It(t),e[t]=n}function Pd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-It(n),s=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~s}}function si(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-It(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var _e=0;function ua(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var ca,ai,da,fa,pa,ui=!1,Vo=[],yn=null,vn=null,kn=null,qr=new Map,Yr=new Map,bn=[],Od="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ma(e,t){switch(e){case"focusin":case"focusout":yn=null;break;case"dragenter":case"dragleave":vn=null;break;case"mouseover":case"mouseout":kn=null;break;case"pointerover":case"pointerout":qr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Yr.delete(t.pointerId)}}function Zr(e,t,n,r,l,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:s,targetContainers:[l]},t!==null&&(t=uo(t),t!==null&&ai(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Ud(e,t,n,r,l){switch(t){case"focusin":return yn=Zr(yn,e,t,n,r,l),!0;case"dragenter":return vn=Zr(vn,e,t,n,r,l),!0;case"mouseover":return kn=Zr(kn,e,t,n,r,l),!0;case"pointerover":var s=l.pointerId;return qr.set(s,Zr(qr.get(s)||null,e,t,n,r,l)),!0;case"gotpointercapture":return s=l.pointerId,Yr.set(s,Zr(Yr.get(s)||null,e,t,n,r,l)),!0}return!1}function ha(e){var t=Vn(e.target);if(t!==null){var n=kt(t);if(n!==null){if(t=n.tag,t===13){if(t=le(n),t!==null){e.blockedOn=t,pa(e.priority,function(){da(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function qo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=di(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);cr=r,n.target.dispatchEvent(r),cr=null}else return t=uo(n),t!==null&&ai(t),e.blockedOn=n,!1;t.shift()}return!0}function xa(e,t,n){qo(e)&&n.delete(t)}function Qd(){ui=!1,yn!==null&&qo(yn)&&(yn=null),vn!==null&&qo(vn)&&(vn=null),kn!==null&&qo(kn)&&(kn=null),qr.forEach(xa),Yr.forEach(xa)}function Gr(e,t){e.blockedOn===t&&(e.blockedOn=null,ui||(ui=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,Qd)))}function Kr(e){function t(l){return Gr(l,e)}if(0<Vo.length){Gr(Vo[0],e);for(var n=1;n<Vo.length;n++){var r=Vo[n];r.blockedOn===e&&(r.blockedOn=null)}}for(yn!==null&&Gr(yn,e),vn!==null&&Gr(vn,e),kn!==null&&Gr(kn,e),qr.forEach(t),Yr.forEach(t),n=0;n<bn.length;n++)r=bn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<bn.length&&(n=bn[0],n.blockedOn===null);)ha(n),n.blockedOn===null&&bn.shift()}var xr=J.ReactCurrentBatchConfig,Yo=!0;function $d(e,t,n,r){var l=_e,s=xr.transition;xr.transition=null;try{_e=1,ci(e,t,n,r)}finally{_e=l,xr.transition=s}}function Hd(e,t,n,r){var l=_e,s=xr.transition;xr.transition=null;try{_e=4,ci(e,t,n,r)}finally{_e=l,xr.transition=s}}function ci(e,t,n,r){if(Yo){var l=di(e,t,n,r);if(l===null)Mi(e,t,r,Zo,n),ma(e,r);else if(Ud(l,e,t,n,r))r.stopPropagation();else if(ma(e,r),t&4&&-1<Od.indexOf(e)){for(;l!==null;){var s=uo(l);if(s!==null&&ca(s),s=di(e,t,n,r),s===null&&Mi(e,t,r,Zo,n),s===l)break;l=s}l!==null&&r.stopPropagation()}else Mi(e,t,r,null,n)}}var Zo=null;function di(e,t,n,r){if(Zo=null,e=dr(r),e=Vn(e),e!==null)if(t=kt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=le(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Zo=e,null}function ga(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($t()){case oi:return 1;case ia:return 4;case Oo:case zd:return 16;case sa:return 536870912;default:return 16}default:return 16}}var wn=null,fi=null,Go=null;function ya(){if(Go)return Go;var e,t=fi,n=t.length,r,l="value"in wn?wn.value:wn.textContent,s=l.length;for(e=0;e<n&&t[e]===l[e];e++);var c=n-e;for(r=1;r<=c&&t[n-r]===l[s-r];r++);return Go=l.slice(e,1<r?1-r:void 0)}function Ko(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Xo(){return!0}function va(){return!1}function bt(e){function t(n,r,l,s,c){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=s,this.target=c,this.currentTarget=null;for(var m in e)e.hasOwnProperty(m)&&(n=e[m],this[m]=n?n(s):s[m]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Xo:va,this.isPropagationStopped=va,this}return ee(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Xo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Xo)},persist:function(){},isPersistent:Xo}),t}var gr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pi=bt(gr),Xr=ee({},gr,{view:0,detail:0}),Vd=bt(Xr),mi,hi,Jr,Jo=ee({},Xr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Jr&&(Jr&&e.type==="mousemove"?(mi=e.screenX-Jr.screenX,hi=e.screenY-Jr.screenY):hi=mi=0,Jr=e),mi)},movementY:function(e){return"movementY"in e?e.movementY:hi}}),ka=bt(Jo),qd=ee({},Jo,{dataTransfer:0}),Yd=bt(qd),Zd=ee({},Xr,{relatedTarget:0}),xi=bt(Zd),Gd=ee({},gr,{animationName:0,elapsedTime:0,pseudoElement:0}),Kd=bt(Gd),Xd=ee({},gr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Jd=bt(Xd),ef=ee({},gr,{data:0}),ba=bt(ef),tf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function of(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=rf[e])?!!t[e]:!1}function gi(){return of}var lf=ee({},Xr,{key:function(e){if(e.key){var t=tf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ko(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?nf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gi,charCode:function(e){return e.type==="keypress"?Ko(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ko(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),sf=bt(lf),af=ee({},Jo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wa=bt(af),uf=ee({},Xr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gi}),cf=bt(uf),df=ee({},gr,{propertyName:0,elapsedTime:0,pseudoElement:0}),ff=bt(df),pf=ee({},Jo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),mf=bt(pf),hf=[9,13,27,32],yi=b&&"CompositionEvent"in window,eo=null;b&&"documentMode"in document&&(eo=document.documentMode);var xf=b&&"TextEvent"in window&&!eo,ja=b&&(!yi||eo&&8<eo&&11>=eo),Ca=" ",Sa=!1;function Ea(e,t){switch(e){case"keyup":return hf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fa(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yr=!1;function gf(e,t){switch(e){case"compositionend":return Fa(t);case"keypress":return t.which!==32?null:(Sa=!0,Ca);case"textInput":return e=t.data,e===Ca&&Sa?null:e;default:return null}}function yf(e,t){if(yr)return e==="compositionend"||!yi&&Ea(e,t)?(e=ya(),Go=fi=wn=null,yr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ja&&t.locale!=="ko"?null:t.data;default:return null}}var vf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ma(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!vf[e.type]:t==="textarea"}function Na(e,t,n,r){pr(r),t=ol(t,"onChange"),0<t.length&&(n=new pi("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var to=null,no=null;function kf(e){qa(e,0)}function el(e){var t=jr(e);if(cn(t))return e}function bf(e,t){if(e==="change")return t}var La=!1;if(b){var vi;if(b){var ki="oninput"in document;if(!ki){var Ta=document.createElement("div");Ta.setAttribute("oninput","return;"),ki=typeof Ta.oninput=="function"}vi=ki}else vi=!1;La=vi&&(!document.documentMode||9<document.documentMode)}function _a(){to&&(to.detachEvent("onpropertychange",za),no=to=null)}function za(e){if(e.propertyName==="value"&&el(no)){var t=[];Na(t,no,e,dr(e)),ye(kf,t)}}function wf(e,t,n){e==="focusin"?(_a(),to=t,no=n,to.attachEvent("onpropertychange",za)):e==="focusout"&&_a()}function jf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return el(no)}function Cf(e,t){if(e==="click")return el(t)}function Sf(e,t){if(e==="input"||e==="change")return el(t)}function Ef(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Rt=typeof Object.is=="function"?Object.is:Ef;function ro(e,t){if(Rt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!g.call(t,l)||!Rt(e[l],t[l]))return!1}return!0}function Ia(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ra(e,t){var n=Ia(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ia(n)}}function Ba(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ba(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Wa(){for(var e=window,t=Ut();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ut(e.document)}return t}function bi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Ff(e){var t=Wa(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ba(n.ownerDocument.documentElement,n)){if(r!==null&&bi(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,s=Math.min(r.start,l);r=r.end===void 0?s:Math.min(r.end,l),!e.extend&&s>r&&(l=r,r=s,s=l),l=Ra(n,s);var c=Ra(n,r);l&&c&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==c.node||e.focusOffset!==c.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),s>r?(e.addRange(t),e.extend(c.node,c.offset)):(t.setEnd(c.node,c.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Mf=b&&"documentMode"in document&&11>=document.documentMode,vr=null,wi=null,oo=null,ji=!1;function Da(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ji||vr==null||vr!==Ut(r)||(r=vr,"selectionStart"in r&&bi(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),oo&&ro(oo,r)||(oo=r,r=ol(wi,"onSelect"),0<r.length&&(t=new pi("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=vr)))}function tl(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var kr={animationend:tl("Animation","AnimationEnd"),animationiteration:tl("Animation","AnimationIteration"),animationstart:tl("Animation","AnimationStart"),transitionend:tl("Transition","TransitionEnd")},Ci={},Aa={};b&&(Aa=document.createElement("div").style,"AnimationEvent"in window||(delete kr.animationend.animation,delete kr.animationiteration.animation,delete kr.animationstart.animation),"TransitionEvent"in window||delete kr.transitionend.transition);function nl(e){if(Ci[e])return Ci[e];if(!kr[e])return e;var t=kr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Aa)return Ci[e]=t[n];return e}var Pa=nl("animationend"),Oa=nl("animationiteration"),Ua=nl("animationstart"),Qa=nl("transitionend"),$a=new Map,Ha="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function jn(e,t){$a.set(e,t),f(t,[e])}for(var Si=0;Si<Ha.length;Si++){var Ei=Ha[Si],Nf=Ei.toLowerCase(),Lf=Ei[0].toUpperCase()+Ei.slice(1);jn(Nf,"on"+Lf)}jn(Pa,"onAnimationEnd"),jn(Oa,"onAnimationIteration"),jn(Ua,"onAnimationStart"),jn("dblclick","onDoubleClick"),jn("focusin","onFocus"),jn("focusout","onBlur"),jn(Qa,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var lo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Tf=new Set("cancel close invalid load scroll toggle".split(" ").concat(lo));function Va(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,gn(r,t,void 0,e),e.currentTarget=null}function qa(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var s=void 0;if(t)for(var c=r.length-1;0<=c;c--){var m=r[c],x=m.instance,T=m.currentTarget;if(m=m.listener,x!==s&&l.isPropagationStopped())break e;Va(l,m,T),s=x}else for(c=0;c<r.length;c++){if(m=r[c],x=m.instance,T=m.currentTarget,m=m.listener,x!==s&&l.isPropagationStopped())break e;Va(l,m,T),s=x}}}if(vt)throw e=xn,vt=!1,xn=null,e}function Ae(e,t){var n=t[Ii];n===void 0&&(n=t[Ii]=new Set);var r=e+"__bubble";n.has(r)||(Ya(t,e,2,!1),n.add(r))}function Fi(e,t,n){var r=0;t&&(r|=4),Ya(n,e,r,t)}var rl="_reactListening"+Math.random().toString(36).slice(2);function io(e){if(!e[rl]){e[rl]=!0,d.forEach(function(n){n!=="selectionchange"&&(Tf.has(n)||Fi(n,!1,e),Fi(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[rl]||(t[rl]=!0,Fi("selectionchange",!1,t))}}function Ya(e,t,n,r){switch(ga(t)){case 1:var l=$d;break;case 4:l=Hd;break;default:l=ci}n=l.bind(null,t,n,e),l=void 0,!Oe||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Mi(e,t,n,r,l){var s=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var c=r.tag;if(c===3||c===4){var m=r.stateNode.containerInfo;if(m===l||m.nodeType===8&&m.parentNode===l)break;if(c===4)for(c=r.return;c!==null;){var x=c.tag;if((x===3||x===4)&&(x=c.stateNode.containerInfo,x===l||x.nodeType===8&&x.parentNode===l))return;c=c.return}for(;m!==null;){if(c=Vn(m),c===null)return;if(x=c.tag,x===5||x===6){r=s=c;continue e}m=m.parentNode}}r=r.return}ye(function(){var T=s,O=dr(n),$=[];e:{var P=$a.get(e);if(P!==void 0){var te=pi,oe=e;switch(e){case"keypress":if(Ko(n)===0)break e;case"keydown":case"keyup":te=sf;break;case"focusin":oe="focus",te=xi;break;case"focusout":oe="blur",te=xi;break;case"beforeblur":case"afterblur":te=xi;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":te=ka;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":te=Yd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":te=cf;break;case Pa:case Oa:case Ua:te=Kd;break;case Qa:te=ff;break;case"scroll":te=Vd;break;case"wheel":te=mf;break;case"copy":case"cut":case"paste":te=Jd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":te=wa}var ie=(t&4)!==0,qe=!ie&&e==="scroll",C=ie?P!==null?P+"Capture":null:P;ie=[];for(var v=T,E;v!==null;){E=v;var H=E.stateNode;if(E.tag===5&&H!==null&&(E=H,C!==null&&(H=we(v,C),H!=null&&ie.push(so(v,H,E)))),qe)break;v=v.return}0<ie.length&&(P=new te(P,oe,null,n,O),$.push({event:P,listeners:ie}))}}if((t&7)===0){e:{if(P=e==="mouseover"||e==="pointerover",te=e==="mouseout"||e==="pointerout",P&&n!==cr&&(oe=n.relatedTarget||n.fromElement)&&(Vn(oe)||oe[en]))break e;if((te||P)&&(P=O.window===O?O:(P=O.ownerDocument)?P.defaultView||P.parentWindow:window,te?(oe=n.relatedTarget||n.toElement,te=T,oe=oe?Vn(oe):null,oe!==null&&(qe=kt(oe),oe!==qe||oe.tag!==5&&oe.tag!==6)&&(oe=null)):(te=null,oe=T),te!==oe)){if(ie=ka,H="onMouseLeave",C="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(ie=wa,H="onPointerLeave",C="onPointerEnter",v="pointer"),qe=te==null?P:jr(te),E=oe==null?P:jr(oe),P=new ie(H,v+"leave",te,n,O),P.target=qe,P.relatedTarget=E,H=null,Vn(O)===T&&(ie=new ie(C,v+"enter",oe,n,O),ie.target=E,ie.relatedTarget=qe,H=ie),qe=H,te&&oe)t:{for(ie=te,C=oe,v=0,E=ie;E;E=br(E))v++;for(E=0,H=C;H;H=br(H))E++;for(;0<v-E;)ie=br(ie),v--;for(;0<E-v;)C=br(C),E--;for(;v--;){if(ie===C||C!==null&&ie===C.alternate)break t;ie=br(ie),C=br(C)}ie=null}else ie=null;te!==null&&Za($,P,te,ie,!1),oe!==null&&qe!==null&&Za($,qe,oe,ie,!0)}}e:{if(P=T?jr(T):window,te=P.nodeName&&P.nodeName.toLowerCase(),te==="select"||te==="input"&&P.type==="file")var ae=bf;else if(Ma(P))if(La)ae=Sf;else{ae=jf;var pe=wf}else(te=P.nodeName)&&te.toLowerCase()==="input"&&(P.type==="checkbox"||P.type==="radio")&&(ae=Cf);if(ae&&(ae=ae(e,T))){Na($,ae,n,O);break e}pe&&pe(e,P,T),e==="focusout"&&(pe=P._wrapperState)&&pe.controlled&&P.type==="number"&&Un(P,"number",P.value)}switch(pe=T?jr(T):window,e){case"focusin":(Ma(pe)||pe.contentEditable==="true")&&(vr=pe,wi=T,oo=null);break;case"focusout":oo=wi=vr=null;break;case"mousedown":ji=!0;break;case"contextmenu":case"mouseup":case"dragend":ji=!1,Da($,n,O);break;case"selectionchange":if(Mf)break;case"keydown":case"keyup":Da($,n,O)}var me;if(yi)e:{switch(e){case"compositionstart":var ge="onCompositionStart";break e;case"compositionend":ge="onCompositionEnd";break e;case"compositionupdate":ge="onCompositionUpdate";break e}ge=void 0}else yr?Ea(e,n)&&(ge="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ge="onCompositionStart");ge&&(ja&&n.locale!=="ko"&&(yr||ge!=="onCompositionStart"?ge==="onCompositionEnd"&&yr&&(me=ya()):(wn=O,fi="value"in wn?wn.value:wn.textContent,yr=!0)),pe=ol(T,ge),0<pe.length&&(ge=new ba(ge,e,null,n,O),$.push({event:ge,listeners:pe}),me?ge.data=me:(me=Fa(n),me!==null&&(ge.data=me)))),(me=xf?gf(e,n):yf(e,n))&&(T=ol(T,"onBeforeInput"),0<T.length&&(O=new ba("onBeforeInput","beforeinput",null,n,O),$.push({event:O,listeners:T}),O.data=me))}qa($,t)})}function so(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ol(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,s=l.stateNode;l.tag===5&&s!==null&&(l=s,s=we(e,n),s!=null&&r.unshift(so(e,s,l)),s=we(e,t),s!=null&&r.push(so(e,s,l))),e=e.return}return r}function br(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Za(e,t,n,r,l){for(var s=t._reactName,c=[];n!==null&&n!==r;){var m=n,x=m.alternate,T=m.stateNode;if(x!==null&&x===r)break;m.tag===5&&T!==null&&(m=T,l?(x=we(n,s),x!=null&&c.unshift(so(n,x,m))):l||(x=we(n,s),x!=null&&c.push(so(n,x,m)))),n=n.return}c.length!==0&&e.push({event:t,listeners:c})}var _f=/\r\n?/g,zf=/\u0000|\uFFFD/g;function Ga(e){return(typeof e=="string"?e:""+e).replace(_f,`
`).replace(zf,"")}function ll(e,t,n){if(t=Ga(t),Ga(e)!==t&&n)throw Error(u(425))}function il(){}var Ni=null,Li=null;function Ti(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var _i=typeof setTimeout=="function"?setTimeout:void 0,If=typeof clearTimeout=="function"?clearTimeout:void 0,Ka=typeof Promise=="function"?Promise:void 0,Rf=typeof queueMicrotask=="function"?queueMicrotask:typeof Ka<"u"?function(e){return Ka.resolve(null).then(e).catch(Bf)}:_i;function Bf(e){setTimeout(function(){throw e})}function zi(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),Kr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);Kr(t)}function Cn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Xa(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var wr=Math.random().toString(36).slice(2),Vt="__reactFiber$"+wr,ao="__reactProps$"+wr,en="__reactContainer$"+wr,Ii="__reactEvents$"+wr,Wf="__reactListeners$"+wr,Df="__reactHandles$"+wr;function Vn(e){var t=e[Vt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[en]||n[Vt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Xa(e);e!==null;){if(n=e[Vt])return n;e=Xa(e)}return t}e=n,n=e.parentNode}return null}function uo(e){return e=e[Vt]||e[en],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function jr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(u(33))}function sl(e){return e[ao]||null}var Ri=[],Cr=-1;function Sn(e){return{current:e}}function Pe(e){0>Cr||(e.current=Ri[Cr],Ri[Cr]=null,Cr--)}function De(e,t){Cr++,Ri[Cr]=e.current,e.current=t}var En={},lt=Sn(En),pt=Sn(!1),qn=En;function Sr(e,t){var n=e.type.contextTypes;if(!n)return En;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},s;for(s in n)l[s]=t[s];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function mt(e){return e=e.childContextTypes,e!=null}function al(){Pe(pt),Pe(lt)}function Ja(e,t,n){if(lt.current!==En)throw Error(u(168));De(lt,t),De(pt,n)}function eu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(u(108,Fe(e)||"Unknown",l));return ee({},n,r)}function ul(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||En,qn=lt.current,De(lt,e),De(pt,pt.current),!0}function tu(e,t,n){var r=e.stateNode;if(!r)throw Error(u(169));n?(e=eu(e,t,qn),r.__reactInternalMemoizedMergedChildContext=e,Pe(pt),Pe(lt),De(lt,e)):Pe(pt),De(pt,n)}var tn=null,cl=!1,Bi=!1;function nu(e){tn===null?tn=[e]:tn.push(e)}function Af(e){cl=!0,nu(e)}function Fn(){if(!Bi&&tn!==null){Bi=!0;var e=0,t=_e;try{var n=tn;for(_e=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}tn=null,cl=!1}catch(l){throw tn!==null&&(tn=tn.slice(e+1)),Ye(oi,Fn),l}finally{_e=t,Bi=!1}}return null}var Er=[],Fr=0,dl=null,fl=0,Ft=[],Mt=0,Yn=null,nn=1,rn="";function Zn(e,t){Er[Fr++]=fl,Er[Fr++]=dl,dl=e,fl=t}function ru(e,t,n){Ft[Mt++]=nn,Ft[Mt++]=rn,Ft[Mt++]=Yn,Yn=e;var r=nn;e=rn;var l=32-It(r)-1;r&=~(1<<l),n+=1;var s=32-It(t)+l;if(30<s){var c=l-l%5;s=(r&(1<<c)-1).toString(32),r>>=c,l-=c,nn=1<<32-It(t)+l|n<<l|r,rn=s+e}else nn=1<<s|n<<l|r,rn=e}function Wi(e){e.return!==null&&(Zn(e,1),ru(e,1,0))}function Di(e){for(;e===dl;)dl=Er[--Fr],Er[Fr]=null,fl=Er[--Fr],Er[Fr]=null;for(;e===Yn;)Yn=Ft[--Mt],Ft[Mt]=null,rn=Ft[--Mt],Ft[Mt]=null,nn=Ft[--Mt],Ft[Mt]=null}var wt=null,jt=null,Ue=!1,Bt=null;function ou(e,t){var n=_t(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function lu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,wt=e,jt=Cn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,wt=e,jt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Yn!==null?{id:nn,overflow:rn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=_t(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,wt=e,jt=null,!0):!1;default:return!1}}function Ai(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Pi(e){if(Ue){var t=jt;if(t){var n=t;if(!lu(e,t)){if(Ai(e))throw Error(u(418));t=Cn(n.nextSibling);var r=wt;t&&lu(e,t)?ou(r,n):(e.flags=e.flags&-4097|2,Ue=!1,wt=e)}}else{if(Ai(e))throw Error(u(418));e.flags=e.flags&-4097|2,Ue=!1,wt=e}}}function iu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;wt=e}function pl(e){if(e!==wt)return!1;if(!Ue)return iu(e),Ue=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ti(e.type,e.memoizedProps)),t&&(t=jt)){if(Ai(e))throw su(),Error(u(418));for(;t;)ou(e,t),t=Cn(t.nextSibling)}if(iu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){jt=Cn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}jt=null}}else jt=wt?Cn(e.stateNode.nextSibling):null;return!0}function su(){for(var e=jt;e;)e=Cn(e.nextSibling)}function Mr(){jt=wt=null,Ue=!1}function Oi(e){Bt===null?Bt=[e]:Bt.push(e)}var Pf=J.ReactCurrentBatchConfig;function co(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(u(309));var r=n.stateNode}if(!r)throw Error(u(147,e));var l=r,s=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===s?t.ref:(t=function(c){var m=l.refs;c===null?delete m[s]:m[s]=c},t._stringRef=s,t)}if(typeof e!="string")throw Error(u(284));if(!n._owner)throw Error(u(290,e))}return e}function ml(e,t){throw e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function au(e){var t=e._init;return t(e._payload)}function uu(e){function t(C,v){if(e){var E=C.deletions;E===null?(C.deletions=[v],C.flags|=16):E.push(v)}}function n(C,v){if(!e)return null;for(;v!==null;)t(C,v),v=v.sibling;return null}function r(C,v){for(C=new Map;v!==null;)v.key!==null?C.set(v.key,v):C.set(v.index,v),v=v.sibling;return C}function l(C,v){return C=Rn(C,v),C.index=0,C.sibling=null,C}function s(C,v,E){return C.index=E,e?(E=C.alternate,E!==null?(E=E.index,E<v?(C.flags|=2,v):E):(C.flags|=2,v)):(C.flags|=1048576,v)}function c(C){return e&&C.alternate===null&&(C.flags|=2),C}function m(C,v,E,H){return v===null||v.tag!==6?(v=_s(E,C.mode,H),v.return=C,v):(v=l(v,E),v.return=C,v)}function x(C,v,E,H){var ae=E.type;return ae===k?O(C,v,E.props.children,H,E.key):v!==null&&(v.elementType===ae||typeof ae=="object"&&ae!==null&&ae.$$typeof===Ne&&au(ae)===v.type)?(H=l(v,E.props),H.ref=co(C,v,E),H.return=C,H):(H=Dl(E.type,E.key,E.props,null,C.mode,H),H.ref=co(C,v,E),H.return=C,H)}function T(C,v,E,H){return v===null||v.tag!==4||v.stateNode.containerInfo!==E.containerInfo||v.stateNode.implementation!==E.implementation?(v=zs(E,C.mode,H),v.return=C,v):(v=l(v,E.children||[]),v.return=C,v)}function O(C,v,E,H,ae){return v===null||v.tag!==7?(v=rr(E,C.mode,H,ae),v.return=C,v):(v=l(v,E),v.return=C,v)}function $(C,v,E){if(typeof v=="string"&&v!==""||typeof v=="number")return v=_s(""+v,C.mode,E),v.return=C,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case _:return E=Dl(v.type,v.key,v.props,null,C.mode,E),E.ref=co(C,null,v),E.return=C,E;case D:return v=zs(v,C.mode,E),v.return=C,v;case Ne:var H=v._init;return $(C,H(v._payload),E)}if(Qn(v)||ce(v))return v=rr(v,C.mode,E,null),v.return=C,v;ml(C,v)}return null}function P(C,v,E,H){var ae=v!==null?v.key:null;if(typeof E=="string"&&E!==""||typeof E=="number")return ae!==null?null:m(C,v,""+E,H);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case _:return E.key===ae?x(C,v,E,H):null;case D:return E.key===ae?T(C,v,E,H):null;case Ne:return ae=E._init,P(C,v,ae(E._payload),H)}if(Qn(E)||ce(E))return ae!==null?null:O(C,v,E,H,null);ml(C,E)}return null}function te(C,v,E,H,ae){if(typeof H=="string"&&H!==""||typeof H=="number")return C=C.get(E)||null,m(v,C,""+H,ae);if(typeof H=="object"&&H!==null){switch(H.$$typeof){case _:return C=C.get(H.key===null?E:H.key)||null,x(v,C,H,ae);case D:return C=C.get(H.key===null?E:H.key)||null,T(v,C,H,ae);case Ne:var pe=H._init;return te(C,v,E,pe(H._payload),ae)}if(Qn(H)||ce(H))return C=C.get(E)||null,O(v,C,H,ae,null);ml(v,H)}return null}function oe(C,v,E,H){for(var ae=null,pe=null,me=v,ge=v=0,tt=null;me!==null&&ge<E.length;ge++){me.index>ge?(tt=me,me=null):tt=me.sibling;var Me=P(C,me,E[ge],H);if(Me===null){me===null&&(me=tt);break}e&&me&&Me.alternate===null&&t(C,me),v=s(Me,v,ge),pe===null?ae=Me:pe.sibling=Me,pe=Me,me=tt}if(ge===E.length)return n(C,me),Ue&&Zn(C,ge),ae;if(me===null){for(;ge<E.length;ge++)me=$(C,E[ge],H),me!==null&&(v=s(me,v,ge),pe===null?ae=me:pe.sibling=me,pe=me);return Ue&&Zn(C,ge),ae}for(me=r(C,me);ge<E.length;ge++)tt=te(me,C,ge,E[ge],H),tt!==null&&(e&&tt.alternate!==null&&me.delete(tt.key===null?ge:tt.key),v=s(tt,v,ge),pe===null?ae=tt:pe.sibling=tt,pe=tt);return e&&me.forEach(function(Bn){return t(C,Bn)}),Ue&&Zn(C,ge),ae}function ie(C,v,E,H){var ae=ce(E);if(typeof ae!="function")throw Error(u(150));if(E=ae.call(E),E==null)throw Error(u(151));for(var pe=ae=null,me=v,ge=v=0,tt=null,Me=E.next();me!==null&&!Me.done;ge++,Me=E.next()){me.index>ge?(tt=me,me=null):tt=me.sibling;var Bn=P(C,me,Me.value,H);if(Bn===null){me===null&&(me=tt);break}e&&me&&Bn.alternate===null&&t(C,me),v=s(Bn,v,ge),pe===null?ae=Bn:pe.sibling=Bn,pe=Bn,me=tt}if(Me.done)return n(C,me),Ue&&Zn(C,ge),ae;if(me===null){for(;!Me.done;ge++,Me=E.next())Me=$(C,Me.value,H),Me!==null&&(v=s(Me,v,ge),pe===null?ae=Me:pe.sibling=Me,pe=Me);return Ue&&Zn(C,ge),ae}for(me=r(C,me);!Me.done;ge++,Me=E.next())Me=te(me,C,ge,Me.value,H),Me!==null&&(e&&Me.alternate!==null&&me.delete(Me.key===null?ge:Me.key),v=s(Me,v,ge),pe===null?ae=Me:pe.sibling=Me,pe=Me);return e&&me.forEach(function(vp){return t(C,vp)}),Ue&&Zn(C,ge),ae}function qe(C,v,E,H){if(typeof E=="object"&&E!==null&&E.type===k&&E.key===null&&(E=E.props.children),typeof E=="object"&&E!==null){switch(E.$$typeof){case _:e:{for(var ae=E.key,pe=v;pe!==null;){if(pe.key===ae){if(ae=E.type,ae===k){if(pe.tag===7){n(C,pe.sibling),v=l(pe,E.props.children),v.return=C,C=v;break e}}else if(pe.elementType===ae||typeof ae=="object"&&ae!==null&&ae.$$typeof===Ne&&au(ae)===pe.type){n(C,pe.sibling),v=l(pe,E.props),v.ref=co(C,pe,E),v.return=C,C=v;break e}n(C,pe);break}else t(C,pe);pe=pe.sibling}E.type===k?(v=rr(E.props.children,C.mode,H,E.key),v.return=C,C=v):(H=Dl(E.type,E.key,E.props,null,C.mode,H),H.ref=co(C,v,E),H.return=C,C=H)}return c(C);case D:e:{for(pe=E.key;v!==null;){if(v.key===pe)if(v.tag===4&&v.stateNode.containerInfo===E.containerInfo&&v.stateNode.implementation===E.implementation){n(C,v.sibling),v=l(v,E.children||[]),v.return=C,C=v;break e}else{n(C,v);break}else t(C,v);v=v.sibling}v=zs(E,C.mode,H),v.return=C,C=v}return c(C);case Ne:return pe=E._init,qe(C,v,pe(E._payload),H)}if(Qn(E))return oe(C,v,E,H);if(ce(E))return ie(C,v,E,H);ml(C,E)}return typeof E=="string"&&E!==""||typeof E=="number"?(E=""+E,v!==null&&v.tag===6?(n(C,v.sibling),v=l(v,E),v.return=C,C=v):(n(C,v),v=_s(E,C.mode,H),v.return=C,C=v),c(C)):n(C,v)}return qe}var Nr=uu(!0),cu=uu(!1),hl=Sn(null),xl=null,Lr=null,Ui=null;function Qi(){Ui=Lr=xl=null}function $i(e){var t=hl.current;Pe(hl),e._currentValue=t}function Hi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Tr(e,t){xl=e,Ui=Lr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(ht=!0),e.firstContext=null)}function Nt(e){var t=e._currentValue;if(Ui!==e)if(e={context:e,memoizedValue:t,next:null},Lr===null){if(xl===null)throw Error(u(308));Lr=e,xl.dependencies={lanes:0,firstContext:e}}else Lr=Lr.next=e;return t}var Gn=null;function Vi(e){Gn===null?Gn=[e]:Gn.push(e)}function du(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Vi(t)):(n.next=l.next,l.next=n),t.interleaved=n,on(e,r)}function on(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Mn=!1;function qi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function fu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function ln(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Nn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ee&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,on(e,n)}return l=r.interleaved,l===null?(t.next=t,Vi(r)):(t.next=l.next,l.next=t),r.interleaved=t,on(e,n)}function gl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,si(e,n)}}function pu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var c={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?l=s=c:s=s.next=c,n=n.next}while(n!==null);s===null?l=s=t:s=s.next=t}else l=s=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:s,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function yl(e,t,n,r){var l=e.updateQueue;Mn=!1;var s=l.firstBaseUpdate,c=l.lastBaseUpdate,m=l.shared.pending;if(m!==null){l.shared.pending=null;var x=m,T=x.next;x.next=null,c===null?s=T:c.next=T,c=x;var O=e.alternate;O!==null&&(O=O.updateQueue,m=O.lastBaseUpdate,m!==c&&(m===null?O.firstBaseUpdate=T:m.next=T,O.lastBaseUpdate=x))}if(s!==null){var $=l.baseState;c=0,O=T=x=null,m=s;do{var P=m.lane,te=m.eventTime;if((r&P)===P){O!==null&&(O=O.next={eventTime:te,lane:0,tag:m.tag,payload:m.payload,callback:m.callback,next:null});e:{var oe=e,ie=m;switch(P=t,te=n,ie.tag){case 1:if(oe=ie.payload,typeof oe=="function"){$=oe.call(te,$,P);break e}$=oe;break e;case 3:oe.flags=oe.flags&-65537|128;case 0:if(oe=ie.payload,P=typeof oe=="function"?oe.call(te,$,P):oe,P==null)break e;$=ee({},$,P);break e;case 2:Mn=!0}}m.callback!==null&&m.lane!==0&&(e.flags|=64,P=l.effects,P===null?l.effects=[m]:P.push(m))}else te={eventTime:te,lane:P,tag:m.tag,payload:m.payload,callback:m.callback,next:null},O===null?(T=O=te,x=$):O=O.next=te,c|=P;if(m=m.next,m===null){if(m=l.shared.pending,m===null)break;P=m,m=P.next,P.next=null,l.lastBaseUpdate=P,l.shared.pending=null}}while(!0);if(O===null&&(x=$),l.baseState=x,l.firstBaseUpdate=T,l.lastBaseUpdate=O,t=l.shared.interleaved,t!==null){l=t;do c|=l.lane,l=l.next;while(l!==t)}else s===null&&(l.shared.lanes=0);Jn|=c,e.lanes=c,e.memoizedState=$}}function mu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(u(191,l));l.call(r)}}}var fo={},qt=Sn(fo),po=Sn(fo),mo=Sn(fo);function Kn(e){if(e===fo)throw Error(u(174));return e}function Yi(e,t){switch(De(mo,t),De(po,e),De(qt,fo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ur(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ur(t,e)}Pe(qt),De(qt,t)}function _r(){Pe(qt),Pe(po),Pe(mo)}function hu(e){Kn(mo.current);var t=Kn(qt.current),n=Ur(t,e.type);t!==n&&(De(po,e),De(qt,n))}function Zi(e){po.current===e&&(Pe(qt),Pe(po))}var Qe=Sn(0);function vl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Gi=[];function Ki(){for(var e=0;e<Gi.length;e++)Gi[e]._workInProgressVersionPrimary=null;Gi.length=0}var kl=J.ReactCurrentDispatcher,Xi=J.ReactCurrentBatchConfig,Xn=0,$e=null,Ke=null,Je=null,bl=!1,ho=!1,xo=0,Of=0;function it(){throw Error(u(321))}function Ji(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Rt(e[n],t[n]))return!1;return!0}function es(e,t,n,r,l,s){if(Xn=s,$e=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,kl.current=e===null||e.memoizedState===null?Hf:Vf,e=n(r,l),ho){s=0;do{if(ho=!1,xo=0,25<=s)throw Error(u(301));s+=1,Je=Ke=null,t.updateQueue=null,kl.current=qf,e=n(r,l)}while(ho)}if(kl.current=Cl,t=Ke!==null&&Ke.next!==null,Xn=0,Je=Ke=$e=null,bl=!1,t)throw Error(u(300));return e}function ts(){var e=xo!==0;return xo=0,e}function Yt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Je===null?$e.memoizedState=Je=e:Je=Je.next=e,Je}function Lt(){if(Ke===null){var e=$e.alternate;e=e!==null?e.memoizedState:null}else e=Ke.next;var t=Je===null?$e.memoizedState:Je.next;if(t!==null)Je=t,Ke=e;else{if(e===null)throw Error(u(310));Ke=e,e={memoizedState:Ke.memoizedState,baseState:Ke.baseState,baseQueue:Ke.baseQueue,queue:Ke.queue,next:null},Je===null?$e.memoizedState=Je=e:Je=Je.next=e}return Je}function go(e,t){return typeof t=="function"?t(e):t}function ns(e){var t=Lt(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var r=Ke,l=r.baseQueue,s=n.pending;if(s!==null){if(l!==null){var c=l.next;l.next=s.next,s.next=c}r.baseQueue=l=s,n.pending=null}if(l!==null){s=l.next,r=r.baseState;var m=c=null,x=null,T=s;do{var O=T.lane;if((Xn&O)===O)x!==null&&(x=x.next={lane:0,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),r=T.hasEagerState?T.eagerState:e(r,T.action);else{var $={lane:O,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null};x===null?(m=x=$,c=r):x=x.next=$,$e.lanes|=O,Jn|=O}T=T.next}while(T!==null&&T!==s);x===null?c=r:x.next=m,Rt(r,t.memoizedState)||(ht=!0),t.memoizedState=r,t.baseState=c,t.baseQueue=x,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do s=l.lane,$e.lanes|=s,Jn|=s,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function rs(e){var t=Lt(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,s=t.memoizedState;if(l!==null){n.pending=null;var c=l=l.next;do s=e(s,c.action),c=c.next;while(c!==l);Rt(s,t.memoizedState)||(ht=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,r]}function xu(){}function gu(e,t){var n=$e,r=Lt(),l=t(),s=!Rt(r.memoizedState,l);if(s&&(r.memoizedState=l,ht=!0),r=r.queue,os(ku.bind(null,n,r,e),[e]),r.getSnapshot!==t||s||Je!==null&&Je.memoizedState.tag&1){if(n.flags|=2048,yo(9,vu.bind(null,n,r,l,t),void 0,null),et===null)throw Error(u(349));(Xn&30)!==0||yu(n,t,l)}return l}function yu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=$e.updateQueue,t===null?(t={lastEffect:null,stores:null},$e.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function vu(e,t,n,r){t.value=n,t.getSnapshot=r,bu(t)&&wu(e)}function ku(e,t,n){return n(function(){bu(t)&&wu(e)})}function bu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Rt(e,n)}catch{return!0}}function wu(e){var t=on(e,1);t!==null&&Pt(t,e,1,-1)}function ju(e){var t=Yt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:go,lastRenderedState:e},t.queue=e,e=e.dispatch=$f.bind(null,$e,e),[t.memoizedState,e]}function yo(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=$e.updateQueue,t===null?(t={lastEffect:null,stores:null},$e.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Cu(){return Lt().memoizedState}function wl(e,t,n,r){var l=Yt();$e.flags|=e,l.memoizedState=yo(1|t,n,void 0,r===void 0?null:r)}function jl(e,t,n,r){var l=Lt();r=r===void 0?null:r;var s=void 0;if(Ke!==null){var c=Ke.memoizedState;if(s=c.destroy,r!==null&&Ji(r,c.deps)){l.memoizedState=yo(t,n,s,r);return}}$e.flags|=e,l.memoizedState=yo(1|t,n,s,r)}function Su(e,t){return wl(8390656,8,e,t)}function os(e,t){return jl(2048,8,e,t)}function Eu(e,t){return jl(4,2,e,t)}function Fu(e,t){return jl(4,4,e,t)}function Mu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Nu(e,t,n){return n=n!=null?n.concat([e]):null,jl(4,4,Mu.bind(null,t,e),n)}function ls(){}function Lu(e,t){var n=Lt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ji(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Tu(e,t){var n=Lt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ji(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function _u(e,t,n){return(Xn&21)===0?(e.baseState&&(e.baseState=!1,ht=!0),e.memoizedState=n):(Rt(n,t)||(n=aa(),$e.lanes|=n,Jn|=n,e.baseState=!0),t)}function Uf(e,t){var n=_e;_e=n!==0&&4>n?n:4,e(!0);var r=Xi.transition;Xi.transition={};try{e(!1),t()}finally{_e=n,Xi.transition=r}}function zu(){return Lt().memoizedState}function Qf(e,t,n){var r=zn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Iu(e))Ru(t,n);else if(n=du(e,t,n,r),n!==null){var l=ct();Pt(n,e,r,l),Bu(n,t,r)}}function $f(e,t,n){var r=zn(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Iu(e))Ru(t,l);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var c=t.lastRenderedState,m=s(c,n);if(l.hasEagerState=!0,l.eagerState=m,Rt(m,c)){var x=t.interleaved;x===null?(l.next=l,Vi(t)):(l.next=x.next,x.next=l),t.interleaved=l;return}}catch{}finally{}n=du(e,t,l,r),n!==null&&(l=ct(),Pt(n,e,r,l),Bu(n,t,r))}}function Iu(e){var t=e.alternate;return e===$e||t!==null&&t===$e}function Ru(e,t){ho=bl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Bu(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,si(e,n)}}var Cl={readContext:Nt,useCallback:it,useContext:it,useEffect:it,useImperativeHandle:it,useInsertionEffect:it,useLayoutEffect:it,useMemo:it,useReducer:it,useRef:it,useState:it,useDebugValue:it,useDeferredValue:it,useTransition:it,useMutableSource:it,useSyncExternalStore:it,useId:it,unstable_isNewReconciler:!1},Hf={readContext:Nt,useCallback:function(e,t){return Yt().memoizedState=[e,t===void 0?null:t],e},useContext:Nt,useEffect:Su,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,wl(4194308,4,Mu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return wl(4194308,4,e,t)},useInsertionEffect:function(e,t){return wl(4,2,e,t)},useMemo:function(e,t){var n=Yt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Yt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Qf.bind(null,$e,e),[r.memoizedState,e]},useRef:function(e){var t=Yt();return e={current:e},t.memoizedState=e},useState:ju,useDebugValue:ls,useDeferredValue:function(e){return Yt().memoizedState=e},useTransition:function(){var e=ju(!1),t=e[0];return e=Uf.bind(null,e[1]),Yt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=$e,l=Yt();if(Ue){if(n===void 0)throw Error(u(407));n=n()}else{if(n=t(),et===null)throw Error(u(349));(Xn&30)!==0||yu(r,t,n)}l.memoizedState=n;var s={value:n,getSnapshot:t};return l.queue=s,Su(ku.bind(null,r,s,e),[e]),r.flags|=2048,yo(9,vu.bind(null,r,s,n,t),void 0,null),n},useId:function(){var e=Yt(),t=et.identifierPrefix;if(Ue){var n=rn,r=nn;n=(r&~(1<<32-It(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=xo++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Of++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Vf={readContext:Nt,useCallback:Lu,useContext:Nt,useEffect:os,useImperativeHandle:Nu,useInsertionEffect:Eu,useLayoutEffect:Fu,useMemo:Tu,useReducer:ns,useRef:Cu,useState:function(){return ns(go)},useDebugValue:ls,useDeferredValue:function(e){var t=Lt();return _u(t,Ke.memoizedState,e)},useTransition:function(){var e=ns(go)[0],t=Lt().memoizedState;return[e,t]},useMutableSource:xu,useSyncExternalStore:gu,useId:zu,unstable_isNewReconciler:!1},qf={readContext:Nt,useCallback:Lu,useContext:Nt,useEffect:os,useImperativeHandle:Nu,useInsertionEffect:Eu,useLayoutEffect:Fu,useMemo:Tu,useReducer:rs,useRef:Cu,useState:function(){return rs(go)},useDebugValue:ls,useDeferredValue:function(e){var t=Lt();return Ke===null?t.memoizedState=e:_u(t,Ke.memoizedState,e)},useTransition:function(){var e=rs(go)[0],t=Lt().memoizedState;return[e,t]},useMutableSource:xu,useSyncExternalStore:gu,useId:zu,unstable_isNewReconciler:!1};function Wt(e,t){if(e&&e.defaultProps){t=ee({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function is(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:ee({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Sl={isMounted:function(e){return(e=e._reactInternals)?kt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ct(),l=zn(e),s=ln(r,l);s.payload=t,n!=null&&(s.callback=n),t=Nn(e,s,l),t!==null&&(Pt(t,e,l,r),gl(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ct(),l=zn(e),s=ln(r,l);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Nn(e,s,l),t!==null&&(Pt(t,e,l,r),gl(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ct(),r=zn(e),l=ln(n,r);l.tag=2,t!=null&&(l.callback=t),t=Nn(e,l,r),t!==null&&(Pt(t,e,r,n),gl(t,e,r))}};function Wu(e,t,n,r,l,s,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,s,c):t.prototype&&t.prototype.isPureReactComponent?!ro(n,r)||!ro(l,s):!0}function Du(e,t,n){var r=!1,l=En,s=t.contextType;return typeof s=="object"&&s!==null?s=Nt(s):(l=mt(t)?qn:lt.current,r=t.contextTypes,s=(r=r!=null)?Sr(e,l):En),t=new t(n,s),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Sl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=s),t}function Au(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Sl.enqueueReplaceState(t,t.state,null)}function ss(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},qi(e);var s=t.contextType;typeof s=="object"&&s!==null?l.context=Nt(s):(s=mt(t)?qn:lt.current,l.context=Sr(e,s)),l.state=e.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(is(e,t,s,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&Sl.enqueueReplaceState(l,l.state,null),yl(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function zr(e,t){try{var n="",r=t;do n+=de(r),r=r.return;while(r);var l=n}catch(s){l=`
Error generating stack: `+s.message+`
`+s.stack}return{value:e,source:t,stack:l,digest:null}}function as(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function us(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Yf=typeof WeakMap=="function"?WeakMap:Map;function Pu(e,t,n){n=ln(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){_l||(_l=!0,Cs=r),us(e,t)},n}function Ou(e,t,n){n=ln(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){us(e,t)}}var s=e.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){us(e,t),typeof r!="function"&&(Tn===null?Tn=new Set([this]):Tn.add(this));var c=t.stack;this.componentDidCatch(t.value,{componentStack:c!==null?c:""})}),n}function Uu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Yf;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=ap.bind(null,e,t,n),t.then(e,e))}function Qu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function $u(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=ln(-1,1),t.tag=2,Nn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Zf=J.ReactCurrentOwner,ht=!1;function ut(e,t,n,r){t.child=e===null?cu(t,null,n,r):Nr(t,e.child,n,r)}function Hu(e,t,n,r,l){n=n.render;var s=t.ref;return Tr(t,l),r=es(e,t,n,r,s,l),n=ts(),e!==null&&!ht?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,sn(e,t,l)):(Ue&&n&&Wi(t),t.flags|=1,ut(e,t,r,l),t.child)}function Vu(e,t,n,r,l){if(e===null){var s=n.type;return typeof s=="function"&&!Ts(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=s,qu(e,t,s,r,l)):(e=Dl(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,(e.lanes&l)===0){var c=s.memoizedProps;if(n=n.compare,n=n!==null?n:ro,n(c,r)&&e.ref===t.ref)return sn(e,t,l)}return t.flags|=1,e=Rn(s,r),e.ref=t.ref,e.return=t,t.child=e}function qu(e,t,n,r,l){if(e!==null){var s=e.memoizedProps;if(ro(s,r)&&e.ref===t.ref)if(ht=!1,t.pendingProps=r=s,(e.lanes&l)!==0)(e.flags&131072)!==0&&(ht=!0);else return t.lanes=e.lanes,sn(e,t,l)}return cs(e,t,n,r,l)}function Yu(e,t,n){var r=t.pendingProps,l=r.children,s=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},De(Rr,Ct),Ct|=n;else{if((n&1073741824)===0)return e=s!==null?s.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,De(Rr,Ct),Ct|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=s!==null?s.baseLanes:n,De(Rr,Ct),Ct|=r}else s!==null?(r=s.baseLanes|n,t.memoizedState=null):r=n,De(Rr,Ct),Ct|=r;return ut(e,t,l,n),t.child}function Zu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function cs(e,t,n,r,l){var s=mt(n)?qn:lt.current;return s=Sr(t,s),Tr(t,l),n=es(e,t,n,r,s,l),r=ts(),e!==null&&!ht?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,sn(e,t,l)):(Ue&&r&&Wi(t),t.flags|=1,ut(e,t,n,l),t.child)}function Gu(e,t,n,r,l){if(mt(n)){var s=!0;ul(t)}else s=!1;if(Tr(t,l),t.stateNode===null)Fl(e,t),Du(t,n,r),ss(t,n,r,l),r=!0;else if(e===null){var c=t.stateNode,m=t.memoizedProps;c.props=m;var x=c.context,T=n.contextType;typeof T=="object"&&T!==null?T=Nt(T):(T=mt(n)?qn:lt.current,T=Sr(t,T));var O=n.getDerivedStateFromProps,$=typeof O=="function"||typeof c.getSnapshotBeforeUpdate=="function";$||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==r||x!==T)&&Au(t,c,r,T),Mn=!1;var P=t.memoizedState;c.state=P,yl(t,r,c,l),x=t.memoizedState,m!==r||P!==x||pt.current||Mn?(typeof O=="function"&&(is(t,n,O,r),x=t.memoizedState),(m=Mn||Wu(t,n,m,r,P,x,T))?($||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(t.flags|=4194308)):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=x),c.props=r,c.state=x,c.context=T,r=m):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{c=t.stateNode,fu(e,t),m=t.memoizedProps,T=t.type===t.elementType?m:Wt(t.type,m),c.props=T,$=t.pendingProps,P=c.context,x=n.contextType,typeof x=="object"&&x!==null?x=Nt(x):(x=mt(n)?qn:lt.current,x=Sr(t,x));var te=n.getDerivedStateFromProps;(O=typeof te=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==$||P!==x)&&Au(t,c,r,x),Mn=!1,P=t.memoizedState,c.state=P,yl(t,r,c,l);var oe=t.memoizedState;m!==$||P!==oe||pt.current||Mn?(typeof te=="function"&&(is(t,n,te,r),oe=t.memoizedState),(T=Mn||Wu(t,n,T,r,P,oe,x)||!1)?(O||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,oe,x),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,oe,x)),typeof c.componentDidUpdate=="function"&&(t.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===e.memoizedProps&&P===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&P===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=oe),c.props=r,c.state=oe,c.context=x,r=T):(typeof c.componentDidUpdate!="function"||m===e.memoizedProps&&P===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&P===e.memoizedState||(t.flags|=1024),r=!1)}return ds(e,t,n,r,s,l)}function ds(e,t,n,r,l,s){Zu(e,t);var c=(t.flags&128)!==0;if(!r&&!c)return l&&tu(t,n,!1),sn(e,t,s);r=t.stateNode,Zf.current=t;var m=c&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&c?(t.child=Nr(t,e.child,null,s),t.child=Nr(t,null,m,s)):ut(e,t,m,s),t.memoizedState=r.state,l&&tu(t,n,!0),t.child}function Ku(e){var t=e.stateNode;t.pendingContext?Ja(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ja(e,t.context,!1),Yi(e,t.containerInfo)}function Xu(e,t,n,r,l){return Mr(),Oi(l),t.flags|=256,ut(e,t,n,r),t.child}var fs={dehydrated:null,treeContext:null,retryLane:0};function ps(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ju(e,t,n){var r=t.pendingProps,l=Qe.current,s=!1,c=(t.flags&128)!==0,m;if((m=c)||(m=e!==null&&e.memoizedState===null?!1:(l&2)!==0),m?(s=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),De(Qe,l&1),e===null)return Pi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(c=r.children,e=r.fallback,s?(r=t.mode,s=t.child,c={mode:"hidden",children:c},(r&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=c):s=Al(c,r,0,null),e=rr(e,r,n,null),s.return=t,e.return=t,s.sibling=e,t.child=s,t.child.memoizedState=ps(n),t.memoizedState=fs,e):ms(t,c));if(l=e.memoizedState,l!==null&&(m=l.dehydrated,m!==null))return Gf(e,t,c,r,m,l,n);if(s){s=r.fallback,c=t.mode,l=e.child,m=l.sibling;var x={mode:"hidden",children:r.children};return(c&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=x,t.deletions=null):(r=Rn(l,x),r.subtreeFlags=l.subtreeFlags&14680064),m!==null?s=Rn(m,s):(s=rr(s,c,n,null),s.flags|=2),s.return=t,r.return=t,r.sibling=s,t.child=r,r=s,s=t.child,c=e.child.memoizedState,c=c===null?ps(n):{baseLanes:c.baseLanes|n,cachePool:null,transitions:c.transitions},s.memoizedState=c,s.childLanes=e.childLanes&~n,t.memoizedState=fs,r}return s=e.child,e=s.sibling,r=Rn(s,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ms(e,t){return t=Al({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function El(e,t,n,r){return r!==null&&Oi(r),Nr(t,e.child,null,n),e=ms(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Gf(e,t,n,r,l,s,c){if(n)return t.flags&256?(t.flags&=-257,r=as(Error(u(422))),El(e,t,c,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(s=r.fallback,l=t.mode,r=Al({mode:"visible",children:r.children},l,0,null),s=rr(s,l,c,null),s.flags|=2,r.return=t,s.return=t,r.sibling=s,t.child=r,(t.mode&1)!==0&&Nr(t,e.child,null,c),t.child.memoizedState=ps(c),t.memoizedState=fs,s);if((t.mode&1)===0)return El(e,t,c,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var m=r.dgst;return r=m,s=Error(u(419)),r=as(s,r,void 0),El(e,t,c,r)}if(m=(c&e.childLanes)!==0,ht||m){if(r=et,r!==null){switch(c&-c){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|c))!==0?0:l,l!==0&&l!==s.retryLane&&(s.retryLane=l,on(e,l),Pt(r,e,l,-1))}return Ls(),r=as(Error(u(421))),El(e,t,c,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=up.bind(null,e),l._reactRetry=t,null):(e=s.treeContext,jt=Cn(l.nextSibling),wt=t,Ue=!0,Bt=null,e!==null&&(Ft[Mt++]=nn,Ft[Mt++]=rn,Ft[Mt++]=Yn,nn=e.id,rn=e.overflow,Yn=t),t=ms(t,r.children),t.flags|=4096,t)}function ec(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Hi(e.return,t,n)}function hs(e,t,n,r,l){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=n,s.tailMode=l)}function tc(e,t,n){var r=t.pendingProps,l=r.revealOrder,s=r.tail;if(ut(e,t,r.children,n),r=Qe.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ec(e,n,t);else if(e.tag===19)ec(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(De(Qe,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&vl(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),hs(t,!1,l,n,s);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&vl(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}hs(t,!0,n,null,s);break;case"together":hs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Fl(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function sn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Jn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,n=Rn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Rn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Kf(e,t,n){switch(t.tag){case 3:Ku(t),Mr();break;case 5:hu(t);break;case 1:mt(t.type)&&ul(t);break;case 4:Yi(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;De(hl,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(De(Qe,Qe.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Ju(e,t,n):(De(Qe,Qe.current&1),e=sn(e,t,n),e!==null?e.sibling:null);De(Qe,Qe.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return tc(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),De(Qe,Qe.current),r)break;return null;case 22:case 23:return t.lanes=0,Yu(e,t,n)}return sn(e,t,n)}var nc,xs,rc,oc;nc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},xs=function(){},rc=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,Kn(qt.current);var s=null;switch(n){case"input":l=dn(e,l),r=dn(e,r),s=[];break;case"select":l=ee({},l,{value:void 0}),r=ee({},r,{value:void 0}),s=[];break;case"textarea":l=fn(e,l),r=fn(e,r),s=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=il)}Qr(n,r);var c;n=null;for(T in l)if(!r.hasOwnProperty(T)&&l.hasOwnProperty(T)&&l[T]!=null)if(T==="style"){var m=l[T];for(c in m)m.hasOwnProperty(c)&&(n||(n={}),n[c]="")}else T!=="dangerouslySetInnerHTML"&&T!=="children"&&T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&T!=="autoFocus"&&(p.hasOwnProperty(T)?s||(s=[]):(s=s||[]).push(T,null));for(T in r){var x=r[T];if(m=l!=null?l[T]:void 0,r.hasOwnProperty(T)&&x!==m&&(x!=null||m!=null))if(T==="style")if(m){for(c in m)!m.hasOwnProperty(c)||x&&x.hasOwnProperty(c)||(n||(n={}),n[c]="");for(c in x)x.hasOwnProperty(c)&&m[c]!==x[c]&&(n||(n={}),n[c]=x[c])}else n||(s||(s=[]),s.push(T,n)),n=x;else T==="dangerouslySetInnerHTML"?(x=x?x.__html:void 0,m=m?m.__html:void 0,x!=null&&m!==x&&(s=s||[]).push(T,x)):T==="children"?typeof x!="string"&&typeof x!="number"||(s=s||[]).push(T,""+x):T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&(p.hasOwnProperty(T)?(x!=null&&T==="onScroll"&&Ae("scroll",e),s||m===x||(s=[])):(s=s||[]).push(T,x))}n&&(s=s||[]).push("style",n);var T=s;(t.updateQueue=T)&&(t.flags|=4)}},oc=function(e,t,n,r){n!==r&&(t.flags|=4)};function vo(e,t){if(!Ue)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function st(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Xf(e,t,n){var r=t.pendingProps;switch(Di(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return st(t),null;case 1:return mt(t.type)&&al(),st(t),null;case 3:return r=t.stateNode,_r(),Pe(pt),Pe(lt),Ki(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(pl(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Bt!==null&&(Fs(Bt),Bt=null))),xs(e,t),st(t),null;case 5:Zi(t);var l=Kn(mo.current);if(n=t.type,e!==null&&t.stateNode!=null)rc(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(u(166));return st(t),null}if(e=Kn(qt.current),pl(t)){r=t.stateNode,n=t.type;var s=t.memoizedProps;switch(r[Vt]=t,r[ao]=s,e=(t.mode&1)!==0,n){case"dialog":Ae("cancel",r),Ae("close",r);break;case"iframe":case"object":case"embed":Ae("load",r);break;case"video":case"audio":for(l=0;l<lo.length;l++)Ae(lo[l],r);break;case"source":Ae("error",r);break;case"img":case"image":case"link":Ae("error",r),Ae("load",r);break;case"details":Ae("toggle",r);break;case"input":ft(r,s),Ae("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!s.multiple},Ae("invalid",r);break;case"textarea":Ro(r,s),Ae("invalid",r)}Qr(n,s),l=null;for(var c in s)if(s.hasOwnProperty(c)){var m=s[c];c==="children"?typeof m=="string"?r.textContent!==m&&(s.suppressHydrationWarning!==!0&&ll(r.textContent,m,e),l=["children",m]):typeof m=="number"&&r.textContent!==""+m&&(s.suppressHydrationWarning!==!0&&ll(r.textContent,m,e),l=["children",""+m]):p.hasOwnProperty(c)&&m!=null&&c==="onScroll"&&Ae("scroll",r)}switch(n){case"input":St(r),On(r,s,!0);break;case"textarea":St(r),Or(r);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(r.onclick=il)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{c=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Bo(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=c.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=c.createElement(n,{is:r.is}):(e=c.createElement(n),n==="select"&&(c=e,r.multiple?c.multiple=!0:r.size&&(c.size=r.size))):e=c.createElementNS(e,n),e[Vt]=t,e[ao]=r,nc(e,t,!1,!1),t.stateNode=e;e:{switch(c=$r(n,r),n){case"dialog":Ae("cancel",e),Ae("close",e),l=r;break;case"iframe":case"object":case"embed":Ae("load",e),l=r;break;case"video":case"audio":for(l=0;l<lo.length;l++)Ae(lo[l],e);l=r;break;case"source":Ae("error",e),l=r;break;case"img":case"image":case"link":Ae("error",e),Ae("load",e),l=r;break;case"details":Ae("toggle",e),l=r;break;case"input":ft(e,r),l=dn(e,r),Ae("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=ee({},r,{value:void 0}),Ae("invalid",e);break;case"textarea":Ro(e,r),l=fn(e,r),Ae("invalid",e);break;default:l=r}Qr(n,l),m=l;for(s in m)if(m.hasOwnProperty(s)){var x=m[s];s==="style"?Wo(e,x):s==="dangerouslySetInnerHTML"?(x=x?x.__html:void 0,x!=null&&ar(e,x)):s==="children"?typeof x=="string"?(n!=="textarea"||x!=="")&&Et(e,x):typeof x=="number"&&Et(e,""+x):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(p.hasOwnProperty(s)?x!=null&&s==="onScroll"&&Ae("scroll",e):x!=null&&q(e,s,x,c))}switch(n){case"input":St(e),On(e,r,!1);break;case"textarea":St(e),Or(e);break;case"option":r.value!=null&&e.setAttribute("value",""+je(r.value));break;case"select":e.multiple=!!r.multiple,s=r.value,s!=null?Qt(e,!!r.multiple,s,!1):r.defaultValue!=null&&Qt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=il)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return st(t),null;case 6:if(e&&t.stateNode!=null)oc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(u(166));if(n=Kn(mo.current),Kn(qt.current),pl(t)){if(r=t.stateNode,n=t.memoizedProps,r[Vt]=t,(s=r.nodeValue!==n)&&(e=wt,e!==null))switch(e.tag){case 3:ll(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ll(r.nodeValue,n,(e.mode&1)!==0)}s&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Vt]=t,t.stateNode=r}return st(t),null;case 13:if(Pe(Qe),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Ue&&jt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)su(),Mr(),t.flags|=98560,s=!1;else if(s=pl(t),r!==null&&r.dehydrated!==null){if(e===null){if(!s)throw Error(u(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(u(317));s[Vt]=t}else Mr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;st(t),s=!1}else Bt!==null&&(Fs(Bt),Bt=null),s=!0;if(!s)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Qe.current&1)!==0?Xe===0&&(Xe=3):Ls())),t.updateQueue!==null&&(t.flags|=4),st(t),null);case 4:return _r(),xs(e,t),e===null&&io(t.stateNode.containerInfo),st(t),null;case 10:return $i(t.type._context),st(t),null;case 17:return mt(t.type)&&al(),st(t),null;case 19:if(Pe(Qe),s=t.memoizedState,s===null)return st(t),null;if(r=(t.flags&128)!==0,c=s.rendering,c===null)if(r)vo(s,!1);else{if(Xe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(c=vl(e),c!==null){for(t.flags|=128,vo(s,!1),r=c.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)s=n,e=r,s.flags&=14680066,c=s.alternate,c===null?(s.childLanes=0,s.lanes=e,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=c.childLanes,s.lanes=c.lanes,s.child=c.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=c.memoizedProps,s.memoizedState=c.memoizedState,s.updateQueue=c.updateQueue,s.type=c.type,e=c.dependencies,s.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return De(Qe,Qe.current&1|2),t.child}e=e.sibling}s.tail!==null&&Se()>Br&&(t.flags|=128,r=!0,vo(s,!1),t.lanes=4194304)}else{if(!r)if(e=vl(c),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),vo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!c.alternate&&!Ue)return st(t),null}else 2*Se()-s.renderingStartTime>Br&&n!==1073741824&&(t.flags|=128,r=!0,vo(s,!1),t.lanes=4194304);s.isBackwards?(c.sibling=t.child,t.child=c):(n=s.last,n!==null?n.sibling=c:t.child=c,s.last=c)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=Se(),t.sibling=null,n=Qe.current,De(Qe,r?n&1|2:n&1),t):(st(t),null);case 22:case 23:return Ns(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Ct&1073741824)!==0&&(st(t),t.subtreeFlags&6&&(t.flags|=8192)):st(t),null;case 24:return null;case 25:return null}throw Error(u(156,t.tag))}function Jf(e,t){switch(Di(t),t.tag){case 1:return mt(t.type)&&al(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return _r(),Pe(pt),Pe(lt),Ki(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Zi(t),null;case 13:if(Pe(Qe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));Mr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Pe(Qe),null;case 4:return _r(),null;case 10:return $i(t.type._context),null;case 22:case 23:return Ns(),null;case 24:return null;default:return null}}var Ml=!1,at=!1,ep=typeof WeakSet=="function"?WeakSet:Set,ne=null;function Ir(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ve(e,t,r)}else n.current=null}function gs(e,t,n){try{n()}catch(r){Ve(e,t,r)}}var lc=!1;function tp(e,t){if(Ni=Yo,e=Wa(),bi(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var c=0,m=-1,x=-1,T=0,O=0,$=e,P=null;t:for(;;){for(var te;$!==n||l!==0&&$.nodeType!==3||(m=c+l),$!==s||r!==0&&$.nodeType!==3||(x=c+r),$.nodeType===3&&(c+=$.nodeValue.length),(te=$.firstChild)!==null;)P=$,$=te;for(;;){if($===e)break t;if(P===n&&++T===l&&(m=c),P===s&&++O===r&&(x=c),(te=$.nextSibling)!==null)break;$=P,P=$.parentNode}$=te}n=m===-1||x===-1?null:{start:m,end:x}}else n=null}n=n||{start:0,end:0}}else n=null;for(Li={focusedElem:e,selectionRange:n},Yo=!1,ne=t;ne!==null;)if(t=ne,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ne=e;else for(;ne!==null;){t=ne;try{var oe=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(oe!==null){var ie=oe.memoizedProps,qe=oe.memoizedState,C=t.stateNode,v=C.getSnapshotBeforeUpdate(t.elementType===t.type?ie:Wt(t.type,ie),qe);C.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var E=t.stateNode.containerInfo;E.nodeType===1?E.textContent="":E.nodeType===9&&E.documentElement&&E.removeChild(E.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(u(163))}}catch(H){Ve(t,t.return,H)}if(e=t.sibling,e!==null){e.return=t.return,ne=e;break}ne=t.return}return oe=lc,lc=!1,oe}function ko(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var s=l.destroy;l.destroy=void 0,s!==void 0&&gs(t,n,s)}l=l.next}while(l!==r)}}function Nl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function ys(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function ic(e){var t=e.alternate;t!==null&&(e.alternate=null,ic(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Vt],delete t[ao],delete t[Ii],delete t[Wf],delete t[Df])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function sc(e){return e.tag===5||e.tag===3||e.tag===4}function ac(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||sc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function vs(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=il));else if(r!==4&&(e=e.child,e!==null))for(vs(e,t,n),e=e.sibling;e!==null;)vs(e,t,n),e=e.sibling}function ks(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ks(e,t,n),e=e.sibling;e!==null;)ks(e,t,n),e=e.sibling}var rt=null,Dt=!1;function Ln(e,t,n){for(n=n.child;n!==null;)uc(e,t,n),n=n.sibling}function uc(e,t,n){if(Ht&&typeof Ht.onCommitFiberUnmount=="function")try{Ht.onCommitFiberUnmount(Uo,n)}catch{}switch(n.tag){case 5:at||Ir(n,t);case 6:var r=rt,l=Dt;rt=null,Ln(e,t,n),rt=r,Dt=l,rt!==null&&(Dt?(e=rt,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):rt.removeChild(n.stateNode));break;case 18:rt!==null&&(Dt?(e=rt,n=n.stateNode,e.nodeType===8?zi(e.parentNode,n):e.nodeType===1&&zi(e,n),Kr(e)):zi(rt,n.stateNode));break;case 4:r=rt,l=Dt,rt=n.stateNode.containerInfo,Dt=!0,Ln(e,t,n),rt=r,Dt=l;break;case 0:case 11:case 14:case 15:if(!at&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var s=l,c=s.destroy;s=s.tag,c!==void 0&&((s&2)!==0||(s&4)!==0)&&gs(n,t,c),l=l.next}while(l!==r)}Ln(e,t,n);break;case 1:if(!at&&(Ir(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(m){Ve(n,t,m)}Ln(e,t,n);break;case 21:Ln(e,t,n);break;case 22:n.mode&1?(at=(r=at)||n.memoizedState!==null,Ln(e,t,n),at=r):Ln(e,t,n);break;default:Ln(e,t,n)}}function cc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new ep),t.forEach(function(r){var l=cp.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function At(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var s=e,c=t,m=c;e:for(;m!==null;){switch(m.tag){case 5:rt=m.stateNode,Dt=!1;break e;case 3:rt=m.stateNode.containerInfo,Dt=!0;break e;case 4:rt=m.stateNode.containerInfo,Dt=!0;break e}m=m.return}if(rt===null)throw Error(u(160));uc(s,c,l),rt=null,Dt=!1;var x=l.alternate;x!==null&&(x.return=null),l.return=null}catch(T){Ve(l,t,T)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)dc(t,e),t=t.sibling}function dc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(At(t,e),Zt(e),r&4){try{ko(3,e,e.return),Nl(3,e)}catch(ie){Ve(e,e.return,ie)}try{ko(5,e,e.return)}catch(ie){Ve(e,e.return,ie)}}break;case 1:At(t,e),Zt(e),r&512&&n!==null&&Ir(n,n.return);break;case 5:if(At(t,e),Zt(e),r&512&&n!==null&&Ir(n,n.return),e.flags&32){var l=e.stateNode;try{Et(l,"")}catch(ie){Ve(e,e.return,ie)}}if(r&4&&(l=e.stateNode,l!=null)){var s=e.memoizedProps,c=n!==null?n.memoizedProps:s,m=e.type,x=e.updateQueue;if(e.updateQueue=null,x!==null)try{m==="input"&&s.type==="radio"&&s.name!=null&&An(l,s),$r(m,c);var T=$r(m,s);for(c=0;c<x.length;c+=2){var O=x[c],$=x[c+1];O==="style"?Wo(l,$):O==="dangerouslySetInnerHTML"?ar(l,$):O==="children"?Et(l,$):q(l,O,$,T)}switch(m){case"input":Pn(l,s);break;case"textarea":zt(l,s);break;case"select":var P=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!s.multiple;var te=s.value;te!=null?Qt(l,!!s.multiple,te,!1):P!==!!s.multiple&&(s.defaultValue!=null?Qt(l,!!s.multiple,s.defaultValue,!0):Qt(l,!!s.multiple,s.multiple?[]:"",!1))}l[ao]=s}catch(ie){Ve(e,e.return,ie)}}break;case 6:if(At(t,e),Zt(e),r&4){if(e.stateNode===null)throw Error(u(162));l=e.stateNode,s=e.memoizedProps;try{l.nodeValue=s}catch(ie){Ve(e,e.return,ie)}}break;case 3:if(At(t,e),Zt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Kr(t.containerInfo)}catch(ie){Ve(e,e.return,ie)}break;case 4:At(t,e),Zt(e);break;case 13:At(t,e),Zt(e),l=e.child,l.flags&8192&&(s=l.memoizedState!==null,l.stateNode.isHidden=s,!s||l.alternate!==null&&l.alternate.memoizedState!==null||(js=Se())),r&4&&cc(e);break;case 22:if(O=n!==null&&n.memoizedState!==null,e.mode&1?(at=(T=at)||O,At(t,e),at=T):At(t,e),Zt(e),r&8192){if(T=e.memoizedState!==null,(e.stateNode.isHidden=T)&&!O&&(e.mode&1)!==0)for(ne=e,O=e.child;O!==null;){for($=ne=O;ne!==null;){switch(P=ne,te=P.child,P.tag){case 0:case 11:case 14:case 15:ko(4,P,P.return);break;case 1:Ir(P,P.return);var oe=P.stateNode;if(typeof oe.componentWillUnmount=="function"){r=P,n=P.return;try{t=r,oe.props=t.memoizedProps,oe.state=t.memoizedState,oe.componentWillUnmount()}catch(ie){Ve(r,n,ie)}}break;case 5:Ir(P,P.return);break;case 22:if(P.memoizedState!==null){mc($);continue}}te!==null?(te.return=P,ne=te):mc($)}O=O.sibling}e:for(O=null,$=e;;){if($.tag===5){if(O===null){O=$;try{l=$.stateNode,T?(s=l.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(m=$.stateNode,x=$.memoizedProps.style,c=x!=null&&x.hasOwnProperty("display")?x.display:null,m.style.display=pn("display",c))}catch(ie){Ve(e,e.return,ie)}}}else if($.tag===6){if(O===null)try{$.stateNode.nodeValue=T?"":$.memoizedProps}catch(ie){Ve(e,e.return,ie)}}else if(($.tag!==22&&$.tag!==23||$.memoizedState===null||$===e)&&$.child!==null){$.child.return=$,$=$.child;continue}if($===e)break e;for(;$.sibling===null;){if($.return===null||$.return===e)break e;O===$&&(O=null),$=$.return}O===$&&(O=null),$.sibling.return=$.return,$=$.sibling}}break;case 19:At(t,e),Zt(e),r&4&&cc(e);break;case 21:break;default:At(t,e),Zt(e)}}function Zt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(sc(n)){var r=n;break e}n=n.return}throw Error(u(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Et(l,""),r.flags&=-33);var s=ac(e);ks(e,s,l);break;case 3:case 4:var c=r.stateNode.containerInfo,m=ac(e);vs(e,m,c);break;default:throw Error(u(161))}}catch(x){Ve(e,e.return,x)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function np(e,t,n){ne=e,fc(e)}function fc(e,t,n){for(var r=(e.mode&1)!==0;ne!==null;){var l=ne,s=l.child;if(l.tag===22&&r){var c=l.memoizedState!==null||Ml;if(!c){var m=l.alternate,x=m!==null&&m.memoizedState!==null||at;m=Ml;var T=at;if(Ml=c,(at=x)&&!T)for(ne=l;ne!==null;)c=ne,x=c.child,c.tag===22&&c.memoizedState!==null?hc(l):x!==null?(x.return=c,ne=x):hc(l);for(;s!==null;)ne=s,fc(s),s=s.sibling;ne=l,Ml=m,at=T}pc(e)}else(l.subtreeFlags&8772)!==0&&s!==null?(s.return=l,ne=s):pc(e)}}function pc(e){for(;ne!==null;){var t=ne;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:at||Nl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!at)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Wt(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var s=t.updateQueue;s!==null&&mu(t,s,r);break;case 3:var c=t.updateQueue;if(c!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}mu(t,c,n)}break;case 5:var m=t.stateNode;if(n===null&&t.flags&4){n=m;var x=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":x.autoFocus&&n.focus();break;case"img":x.src&&(n.src=x.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var T=t.alternate;if(T!==null){var O=T.memoizedState;if(O!==null){var $=O.dehydrated;$!==null&&Kr($)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(u(163))}at||t.flags&512&&ys(t)}catch(P){Ve(t,t.return,P)}}if(t===e){ne=null;break}if(n=t.sibling,n!==null){n.return=t.return,ne=n;break}ne=t.return}}function mc(e){for(;ne!==null;){var t=ne;if(t===e){ne=null;break}var n=t.sibling;if(n!==null){n.return=t.return,ne=n;break}ne=t.return}}function hc(e){for(;ne!==null;){var t=ne;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Nl(4,t)}catch(x){Ve(t,n,x)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(x){Ve(t,l,x)}}var s=t.return;try{ys(t)}catch(x){Ve(t,s,x)}break;case 5:var c=t.return;try{ys(t)}catch(x){Ve(t,c,x)}}}catch(x){Ve(t,t.return,x)}if(t===e){ne=null;break}var m=t.sibling;if(m!==null){m.return=t.return,ne=m;break}ne=t.return}}var rp=Math.ceil,Ll=J.ReactCurrentDispatcher,bs=J.ReactCurrentOwner,Tt=J.ReactCurrentBatchConfig,Ee=0,et=null,Ze=null,ot=0,Ct=0,Rr=Sn(0),Xe=0,bo=null,Jn=0,Tl=0,ws=0,wo=null,xt=null,js=0,Br=1/0,an=null,_l=!1,Cs=null,Tn=null,zl=!1,_n=null,Il=0,jo=0,Ss=null,Rl=-1,Bl=0;function ct(){return(Ee&6)!==0?Se():Rl!==-1?Rl:Rl=Se()}function zn(e){return(e.mode&1)===0?1:(Ee&2)!==0&&ot!==0?ot&-ot:Pf.transition!==null?(Bl===0&&(Bl=aa()),Bl):(e=_e,e!==0||(e=window.event,e=e===void 0?16:ga(e.type)),e)}function Pt(e,t,n,r){if(50<jo)throw jo=0,Ss=null,Error(u(185));Vr(e,n,r),((Ee&2)===0||e!==et)&&(e===et&&((Ee&2)===0&&(Tl|=n),Xe===4&&In(e,ot)),gt(e,r),n===1&&Ee===0&&(t.mode&1)===0&&(Br=Se()+500,cl&&Fn()))}function gt(e,t){var n=e.callbackNode;Ad(e,t);var r=Ho(e,e===et?ot:0);if(r===0)n!==null&&hr(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&hr(n),t===1)e.tag===0?Af(gc.bind(null,e)):nu(gc.bind(null,e)),Rf(function(){(Ee&6)===0&&Fn()}),n=null;else{switch(ua(r)){case 1:n=oi;break;case 4:n=ia;break;case 16:n=Oo;break;case 536870912:n=sa;break;default:n=Oo}n=Sc(n,xc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function xc(e,t){if(Rl=-1,Bl=0,(Ee&6)!==0)throw Error(u(327));var n=e.callbackNode;if(Wr()&&e.callbackNode!==n)return null;var r=Ho(e,e===et?ot:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Wl(e,r);else{t=r;var l=Ee;Ee|=2;var s=vc();(et!==e||ot!==t)&&(an=null,Br=Se()+500,tr(e,t));do try{ip();break}catch(m){yc(e,m)}while(!0);Qi(),Ll.current=s,Ee=l,Ze!==null?t=0:(et=null,ot=0,t=Xe)}if(t!==0){if(t===2&&(l=li(e),l!==0&&(r=l,t=Es(e,l))),t===1)throw n=bo,tr(e,0),In(e,r),gt(e,Se()),n;if(t===6)In(e,r);else{if(l=e.current.alternate,(r&30)===0&&!op(l)&&(t=Wl(e,r),t===2&&(s=li(e),s!==0&&(r=s,t=Es(e,s))),t===1))throw n=bo,tr(e,0),In(e,r),gt(e,Se()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(u(345));case 2:nr(e,xt,an);break;case 3:if(In(e,r),(r&130023424)===r&&(t=js+500-Se(),10<t)){if(Ho(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){ct(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=_i(nr.bind(null,e,xt,an),t);break}nr(e,xt,an);break;case 4:if(In(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var c=31-It(r);s=1<<c,c=t[c],c>l&&(l=c),r&=~s}if(r=l,r=Se()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*rp(r/1960))-r,10<r){e.timeoutHandle=_i(nr.bind(null,e,xt,an),r);break}nr(e,xt,an);break;case 5:nr(e,xt,an);break;default:throw Error(u(329))}}}return gt(e,Se()),e.callbackNode===n?xc.bind(null,e):null}function Es(e,t){var n=wo;return e.current.memoizedState.isDehydrated&&(tr(e,t).flags|=256),e=Wl(e,t),e!==2&&(t=xt,xt=n,t!==null&&Fs(t)),e}function Fs(e){xt===null?xt=e:xt.push.apply(xt,e)}function op(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],s=l.getSnapshot;l=l.value;try{if(!Rt(s(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function In(e,t){for(t&=~ws,t&=~Tl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-It(t),r=1<<n;e[n]=-1,t&=~r}}function gc(e){if((Ee&6)!==0)throw Error(u(327));Wr();var t=Ho(e,0);if((t&1)===0)return gt(e,Se()),null;var n=Wl(e,t);if(e.tag!==0&&n===2){var r=li(e);r!==0&&(t=r,n=Es(e,r))}if(n===1)throw n=bo,tr(e,0),In(e,t),gt(e,Se()),n;if(n===6)throw Error(u(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,nr(e,xt,an),gt(e,Se()),null}function Ms(e,t){var n=Ee;Ee|=1;try{return e(t)}finally{Ee=n,Ee===0&&(Br=Se()+500,cl&&Fn())}}function er(e){_n!==null&&_n.tag===0&&(Ee&6)===0&&Wr();var t=Ee;Ee|=1;var n=Tt.transition,r=_e;try{if(Tt.transition=null,_e=1,e)return e()}finally{_e=r,Tt.transition=n,Ee=t,(Ee&6)===0&&Fn()}}function Ns(){Ct=Rr.current,Pe(Rr)}function tr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,If(n)),Ze!==null)for(n=Ze.return;n!==null;){var r=n;switch(Di(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&al();break;case 3:_r(),Pe(pt),Pe(lt),Ki();break;case 5:Zi(r);break;case 4:_r();break;case 13:Pe(Qe);break;case 19:Pe(Qe);break;case 10:$i(r.type._context);break;case 22:case 23:Ns()}n=n.return}if(et=e,Ze=e=Rn(e.current,null),ot=Ct=t,Xe=0,bo=null,ws=Tl=Jn=0,xt=wo=null,Gn!==null){for(t=0;t<Gn.length;t++)if(n=Gn[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,s=n.pending;if(s!==null){var c=s.next;s.next=l,r.next=c}n.pending=r}Gn=null}return e}function yc(e,t){do{var n=Ze;try{if(Qi(),kl.current=Cl,bl){for(var r=$e.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}bl=!1}if(Xn=0,Je=Ke=$e=null,ho=!1,xo=0,bs.current=null,n===null||n.return===null){Xe=1,bo=t,Ze=null;break}e:{var s=e,c=n.return,m=n,x=t;if(t=ot,m.flags|=32768,x!==null&&typeof x=="object"&&typeof x.then=="function"){var T=x,O=m,$=O.tag;if((O.mode&1)===0&&($===0||$===11||$===15)){var P=O.alternate;P?(O.updateQueue=P.updateQueue,O.memoizedState=P.memoizedState,O.lanes=P.lanes):(O.updateQueue=null,O.memoizedState=null)}var te=Qu(c);if(te!==null){te.flags&=-257,$u(te,c,m,s,t),te.mode&1&&Uu(s,T,t),t=te,x=T;var oe=t.updateQueue;if(oe===null){var ie=new Set;ie.add(x),t.updateQueue=ie}else oe.add(x);break e}else{if((t&1)===0){Uu(s,T,t),Ls();break e}x=Error(u(426))}}else if(Ue&&m.mode&1){var qe=Qu(c);if(qe!==null){(qe.flags&65536)===0&&(qe.flags|=256),$u(qe,c,m,s,t),Oi(zr(x,m));break e}}s=x=zr(x,m),Xe!==4&&(Xe=2),wo===null?wo=[s]:wo.push(s),s=c;do{switch(s.tag){case 3:s.flags|=65536,t&=-t,s.lanes|=t;var C=Pu(s,x,t);pu(s,C);break e;case 1:m=x;var v=s.type,E=s.stateNode;if((s.flags&128)===0&&(typeof v.getDerivedStateFromError=="function"||E!==null&&typeof E.componentDidCatch=="function"&&(Tn===null||!Tn.has(E)))){s.flags|=65536,t&=-t,s.lanes|=t;var H=Ou(s,m,t);pu(s,H);break e}}s=s.return}while(s!==null)}bc(n)}catch(ae){t=ae,Ze===n&&n!==null&&(Ze=n=n.return);continue}break}while(!0)}function vc(){var e=Ll.current;return Ll.current=Cl,e===null?Cl:e}function Ls(){(Xe===0||Xe===3||Xe===2)&&(Xe=4),et===null||(Jn&268435455)===0&&(Tl&268435455)===0||In(et,ot)}function Wl(e,t){var n=Ee;Ee|=2;var r=vc();(et!==e||ot!==t)&&(an=null,tr(e,t));do try{lp();break}catch(l){yc(e,l)}while(!0);if(Qi(),Ee=n,Ll.current=r,Ze!==null)throw Error(u(261));return et=null,ot=0,Xe}function lp(){for(;Ze!==null;)kc(Ze)}function ip(){for(;Ze!==null&&!Jt();)kc(Ze)}function kc(e){var t=Cc(e.alternate,e,Ct);e.memoizedProps=e.pendingProps,t===null?bc(e):Ze=t,bs.current=null}function bc(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Xf(n,t,Ct),n!==null){Ze=n;return}}else{if(n=Jf(n,t),n!==null){n.flags&=32767,Ze=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Xe=6,Ze=null;return}}if(t=t.sibling,t!==null){Ze=t;return}Ze=t=e}while(t!==null);Xe===0&&(Xe=5)}function nr(e,t,n){var r=_e,l=Tt.transition;try{Tt.transition=null,_e=1,sp(e,t,n,r)}finally{Tt.transition=l,_e=r}return null}function sp(e,t,n,r){do Wr();while(_n!==null);if((Ee&6)!==0)throw Error(u(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(u(177));e.callbackNode=null,e.callbackPriority=0;var s=n.lanes|n.childLanes;if(Pd(e,s),e===et&&(Ze=et=null,ot=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||zl||(zl=!0,Sc(Oo,function(){return Wr(),null})),s=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||s){s=Tt.transition,Tt.transition=null;var c=_e;_e=1;var m=Ee;Ee|=4,bs.current=null,tp(e,n),dc(n,e),Ff(Li),Yo=!!Ni,Li=Ni=null,e.current=n,np(n),Hn(),Ee=m,_e=c,Tt.transition=s}else e.current=n;if(zl&&(zl=!1,_n=e,Il=l),s=e.pendingLanes,s===0&&(Tn=null),Id(n.stateNode),gt(e,Se()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(_l)throw _l=!1,e=Cs,Cs=null,e;return(Il&1)!==0&&e.tag!==0&&Wr(),s=e.pendingLanes,(s&1)!==0?e===Ss?jo++:(jo=0,Ss=e):jo=0,Fn(),null}function Wr(){if(_n!==null){var e=ua(Il),t=Tt.transition,n=_e;try{if(Tt.transition=null,_e=16>e?16:e,_n===null)var r=!1;else{if(e=_n,_n=null,Il=0,(Ee&6)!==0)throw Error(u(331));var l=Ee;for(Ee|=4,ne=e.current;ne!==null;){var s=ne,c=s.child;if((ne.flags&16)!==0){var m=s.deletions;if(m!==null){for(var x=0;x<m.length;x++){var T=m[x];for(ne=T;ne!==null;){var O=ne;switch(O.tag){case 0:case 11:case 15:ko(8,O,s)}var $=O.child;if($!==null)$.return=O,ne=$;else for(;ne!==null;){O=ne;var P=O.sibling,te=O.return;if(ic(O),O===T){ne=null;break}if(P!==null){P.return=te,ne=P;break}ne=te}}}var oe=s.alternate;if(oe!==null){var ie=oe.child;if(ie!==null){oe.child=null;do{var qe=ie.sibling;ie.sibling=null,ie=qe}while(ie!==null)}}ne=s}}if((s.subtreeFlags&2064)!==0&&c!==null)c.return=s,ne=c;else e:for(;ne!==null;){if(s=ne,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:ko(9,s,s.return)}var C=s.sibling;if(C!==null){C.return=s.return,ne=C;break e}ne=s.return}}var v=e.current;for(ne=v;ne!==null;){c=ne;var E=c.child;if((c.subtreeFlags&2064)!==0&&E!==null)E.return=c,ne=E;else e:for(c=v;ne!==null;){if(m=ne,(m.flags&2048)!==0)try{switch(m.tag){case 0:case 11:case 15:Nl(9,m)}}catch(ae){Ve(m,m.return,ae)}if(m===c){ne=null;break e}var H=m.sibling;if(H!==null){H.return=m.return,ne=H;break e}ne=m.return}}if(Ee=l,Fn(),Ht&&typeof Ht.onPostCommitFiberRoot=="function")try{Ht.onPostCommitFiberRoot(Uo,e)}catch{}r=!0}return r}finally{_e=n,Tt.transition=t}}return!1}function wc(e,t,n){t=zr(n,t),t=Pu(e,t,1),e=Nn(e,t,1),t=ct(),e!==null&&(Vr(e,1,t),gt(e,t))}function Ve(e,t,n){if(e.tag===3)wc(e,e,n);else for(;t!==null;){if(t.tag===3){wc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Tn===null||!Tn.has(r))){e=zr(n,e),e=Ou(t,e,1),t=Nn(t,e,1),e=ct(),t!==null&&(Vr(t,1,e),gt(t,e));break}}t=t.return}}function ap(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ct(),e.pingedLanes|=e.suspendedLanes&n,et===e&&(ot&n)===n&&(Xe===4||Xe===3&&(ot&130023424)===ot&&500>Se()-js?tr(e,0):ws|=n),gt(e,t)}function jc(e,t){t===0&&((e.mode&1)===0?t=1:(t=$o,$o<<=1,($o&130023424)===0&&($o=4194304)));var n=ct();e=on(e,t),e!==null&&(Vr(e,t,n),gt(e,n))}function up(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),jc(e,n)}function cp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(u(314))}r!==null&&r.delete(t),jc(e,n)}var Cc;Cc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||pt.current)ht=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return ht=!1,Kf(e,t,n);ht=(e.flags&131072)!==0}else ht=!1,Ue&&(t.flags&1048576)!==0&&ru(t,fl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Fl(e,t),e=t.pendingProps;var l=Sr(t,lt.current);Tr(t,n),l=es(null,t,r,e,l,n);var s=ts();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,mt(r)?(s=!0,ul(t)):s=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,qi(t),l.updater=Sl,t.stateNode=l,l._reactInternals=t,ss(t,r,e,n),t=ds(null,t,r,!0,s,n)):(t.tag=0,Ue&&s&&Wi(t),ut(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Fl(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=fp(r),e=Wt(r,e),l){case 0:t=cs(null,t,r,e,n);break e;case 1:t=Gu(null,t,r,e,n);break e;case 11:t=Hu(null,t,r,e,n);break e;case 14:t=Vu(null,t,r,Wt(r.type,e),n);break e}throw Error(u(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Wt(r,l),cs(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Wt(r,l),Gu(e,t,r,l,n);case 3:e:{if(Ku(t),e===null)throw Error(u(387));r=t.pendingProps,s=t.memoizedState,l=s.element,fu(e,t),yl(t,r,null,n);var c=t.memoizedState;if(r=c.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:c.cache,pendingSuspenseBoundaries:c.pendingSuspenseBoundaries,transitions:c.transitions},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){l=zr(Error(u(423)),t),t=Xu(e,t,r,n,l);break e}else if(r!==l){l=zr(Error(u(424)),t),t=Xu(e,t,r,n,l);break e}else for(jt=Cn(t.stateNode.containerInfo.firstChild),wt=t,Ue=!0,Bt=null,n=cu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Mr(),r===l){t=sn(e,t,n);break e}ut(e,t,r,n)}t=t.child}return t;case 5:return hu(t),e===null&&Pi(t),r=t.type,l=t.pendingProps,s=e!==null?e.memoizedProps:null,c=l.children,Ti(r,l)?c=null:s!==null&&Ti(r,s)&&(t.flags|=32),Zu(e,t),ut(e,t,c,n),t.child;case 6:return e===null&&Pi(t),null;case 13:return Ju(e,t,n);case 4:return Yi(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Nr(t,null,r,n):ut(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Wt(r,l),Hu(e,t,r,l,n);case 7:return ut(e,t,t.pendingProps,n),t.child;case 8:return ut(e,t,t.pendingProps.children,n),t.child;case 12:return ut(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,s=t.memoizedProps,c=l.value,De(hl,r._currentValue),r._currentValue=c,s!==null)if(Rt(s.value,c)){if(s.children===l.children&&!pt.current){t=sn(e,t,n);break e}}else for(s=t.child,s!==null&&(s.return=t);s!==null;){var m=s.dependencies;if(m!==null){c=s.child;for(var x=m.firstContext;x!==null;){if(x.context===r){if(s.tag===1){x=ln(-1,n&-n),x.tag=2;var T=s.updateQueue;if(T!==null){T=T.shared;var O=T.pending;O===null?x.next=x:(x.next=O.next,O.next=x),T.pending=x}}s.lanes|=n,x=s.alternate,x!==null&&(x.lanes|=n),Hi(s.return,n,t),m.lanes|=n;break}x=x.next}}else if(s.tag===10)c=s.type===t.type?null:s.child;else if(s.tag===18){if(c=s.return,c===null)throw Error(u(341));c.lanes|=n,m=c.alternate,m!==null&&(m.lanes|=n),Hi(c,n,t),c=s.sibling}else c=s.child;if(c!==null)c.return=s;else for(c=s;c!==null;){if(c===t){c=null;break}if(s=c.sibling,s!==null){s.return=c.return,c=s;break}c=c.return}s=c}ut(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,Tr(t,n),l=Nt(l),r=r(l),t.flags|=1,ut(e,t,r,n),t.child;case 14:return r=t.type,l=Wt(r,t.pendingProps),l=Wt(r.type,l),Vu(e,t,r,l,n);case 15:return qu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Wt(r,l),Fl(e,t),t.tag=1,mt(r)?(e=!0,ul(t)):e=!1,Tr(t,n),Du(t,r,l),ss(t,r,l,n),ds(null,t,r,!0,e,n);case 19:return tc(e,t,n);case 22:return Yu(e,t,n)}throw Error(u(156,t.tag))};function Sc(e,t){return Ye(e,t)}function dp(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _t(e,t,n,r){return new dp(e,t,n,r)}function Ts(e){return e=e.prototype,!(!e||!e.isReactComponent)}function fp(e){if(typeof e=="function")return Ts(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Y)return 11;if(e===ke)return 14}return 2}function Rn(e,t){var n=e.alternate;return n===null?(n=_t(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Dl(e,t,n,r,l,s){var c=2;if(r=e,typeof e=="function")Ts(e)&&(c=1);else if(typeof e=="string")c=5;else e:switch(e){case k:return rr(n.children,l,s,t);case Q:c=8,l|=8;break;case re:return e=_t(12,n,t,l|2),e.elementType=re,e.lanes=s,e;case K:return e=_t(13,n,t,l),e.elementType=K,e.lanes=s,e;case ze:return e=_t(19,n,t,l),e.elementType=ze,e.lanes=s,e;case be:return Al(n,l,s,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case se:c=10;break e;case fe:c=9;break e;case Y:c=11;break e;case ke:c=14;break e;case Ne:c=16,r=null;break e}throw Error(u(130,e==null?e:typeof e,""))}return t=_t(c,n,t,l),t.elementType=e,t.type=r,t.lanes=s,t}function rr(e,t,n,r){return e=_t(7,e,r,t),e.lanes=n,e}function Al(e,t,n,r){return e=_t(22,e,r,t),e.elementType=be,e.lanes=n,e.stateNode={isHidden:!1},e}function _s(e,t,n){return e=_t(6,e,null,t),e.lanes=n,e}function zs(e,t,n){return t=_t(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function pp(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ii(0),this.expirationTimes=ii(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ii(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Is(e,t,n,r,l,s,c,m,x){return e=new pp(e,t,n,m,x),t===1?(t=1,s===!0&&(t|=8)):t=0,s=_t(3,null,null,t),e.current=s,s.stateNode=e,s.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},qi(s),e}function mp(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Ec(e){if(!e)return En;e=e._reactInternals;e:{if(kt(e)!==e||e.tag!==1)throw Error(u(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(mt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(u(171))}if(e.tag===1){var n=e.type;if(mt(n))return eu(e,n,t)}return t}function Fc(e,t,n,r,l,s,c,m,x){return e=Is(n,r,!0,e,l,s,c,m,x),e.context=Ec(null),n=e.current,r=ct(),l=zn(n),s=ln(r,l),s.callback=t??null,Nn(n,s,l),e.current.lanes=l,Vr(e,l,r),gt(e,r),e}function Pl(e,t,n,r){var l=t.current,s=ct(),c=zn(l);return n=Ec(n),t.context===null?t.context=n:t.pendingContext=n,t=ln(s,c),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Nn(l,t,c),e!==null&&(Pt(e,l,c,s),gl(e,l,c)),c}function Ol(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Mc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Rs(e,t){Mc(e,t),(e=e.alternate)&&Mc(e,t)}function hp(){return null}var Nc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Bs(e){this._internalRoot=e}Ul.prototype.render=Bs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));Pl(e,t,null,null)},Ul.prototype.unmount=Bs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;er(function(){Pl(null,e,null,null)}),t[en]=null}};function Ul(e){this._internalRoot=e}Ul.prototype.unstable_scheduleHydration=function(e){if(e){var t=fa();e={blockedOn:null,target:e,priority:t};for(var n=0;n<bn.length&&t!==0&&t<bn[n].priority;n++);bn.splice(n,0,e),n===0&&ha(e)}};function Ws(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ql(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Lc(){}function xp(e,t,n,r,l){if(l){if(typeof r=="function"){var s=r;r=function(){var T=Ol(c);s.call(T)}}var c=Fc(t,r,e,0,null,!1,!1,"",Lc);return e._reactRootContainer=c,e[en]=c.current,io(e.nodeType===8?e.parentNode:e),er(),c}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var m=r;r=function(){var T=Ol(x);m.call(T)}}var x=Is(e,0,!1,null,null,!1,!1,"",Lc);return e._reactRootContainer=x,e[en]=x.current,io(e.nodeType===8?e.parentNode:e),er(function(){Pl(t,x,n,r)}),x}function $l(e,t,n,r,l){var s=n._reactRootContainer;if(s){var c=s;if(typeof l=="function"){var m=l;l=function(){var x=Ol(c);m.call(x)}}Pl(t,c,e,l)}else c=xp(n,t,e,l,r);return Ol(c)}ca=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Hr(t.pendingLanes);n!==0&&(si(t,n|1),gt(t,Se()),(Ee&6)===0&&(Br=Se()+500,Fn()))}break;case 13:er(function(){var r=on(e,1);if(r!==null){var l=ct();Pt(r,e,1,l)}}),Rs(e,1)}},ai=function(e){if(e.tag===13){var t=on(e,134217728);if(t!==null){var n=ct();Pt(t,e,134217728,n)}Rs(e,134217728)}},da=function(e){if(e.tag===13){var t=zn(e),n=on(e,t);if(n!==null){var r=ct();Pt(n,e,t,r)}Rs(e,t)}},fa=function(){return _e},pa=function(e,t){var n=_e;try{return _e=e,t()}finally{_e=n}},Do=function(e,t,n){switch(t){case"input":if(Pn(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=sl(r);if(!l)throw Error(u(90));cn(r),Pn(r,l)}}}break;case"textarea":zt(e,n);break;case"select":t=n.value,t!=null&&Qt(e,!!n.multiple,t,!1)}},Po=Ms,I=er;var gp={usingClientEntryPoint:!1,Events:[uo,jr,sl,pr,Ao,Ms]},Co={findFiberByHostInstance:Vn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},yp={bundleType:Co.bundleType,version:Co.version,rendererPackageName:Co.rendererPackageName,rendererConfig:Co.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:J.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Le(e),e===null?null:e.stateNode},findFiberByHostInstance:Co.findFiberByHostInstance||hp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hl.isDisabled&&Hl.supportsFiber)try{Uo=Hl.inject(yp),Ht=Hl}catch{}}return yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gp,yt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ws(t))throw Error(u(200));return mp(e,t,null,n)},yt.createRoot=function(e,t){if(!Ws(e))throw Error(u(299));var n=!1,r="",l=Nc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Is(e,1,!1,null,null,n,!1,r,l),e[en]=t.current,io(e.nodeType===8?e.parentNode:e),new Bs(t)},yt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=Le(t),e=e===null?null:e.stateNode,e},yt.flushSync=function(e){return er(e)},yt.hydrate=function(e,t,n){if(!Ql(t))throw Error(u(200));return $l(null,e,t,!0,n)},yt.hydrateRoot=function(e,t,n){if(!Ws(e))throw Error(u(405));var r=n!=null&&n.hydratedSources||null,l=!1,s="",c=Nc;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),t=Fc(t,null,e,1,n??null,l,!1,s,c),e[en]=t.current,io(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Ul(t)},yt.render=function(e,t,n){if(!Ql(t))throw Error(u(200));return $l(null,e,t,!1,n)},yt.unmountComponentAtNode=function(e){if(!Ql(e))throw Error(u(40));return e._reactRootContainer?(er(function(){$l(null,null,e,!1,function(){e._reactRootContainer=null,e[en]=null})}),!0):!1},yt.unstable_batchedUpdates=Ms,yt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Ql(n))throw Error(u(200));if(e==null||e._reactInternals===void 0)throw Error(u(38));return $l(e,t,n,!1,r)},yt.version="18.3.1-next-f1338f8080-20240426",yt}var Dc;function Mp(){if(Dc)return Ps.exports;Dc=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(a){console.error(a)}}return i(),Ps.exports=Fp(),Ps.exports}var Ac;function Np(){if(Ac)return Vl;Ac=1;var i=Mp();return Vl.createRoot=i.createRoot,Vl.hydrateRoot=i.hydrateRoot,Vl}var Lp=Np();const Tp=""+new URL("bingfen-BWyu_Qi8.webp",import.meta.url).href,_p=""+new URL("bingpijiu-CejraBE9.webp",import.meta.url).href,zp=""+new URL("choudoufu-CBl2pqxG.webp",import.meta.url).href,Ip=""+new URL("jianbingguozi-CKcQWWBs.webp",import.meta.url).href,Rp=""+new URL("kaolengmian-VvD63EpC.webp",import.meta.url).href,Bp=""+new URL("kaomianjin-DSOnRV2Y.webp",import.meta.url).href,Wp=""+new URL("ningmengcha-BWPauHZf.webp",import.meta.url).href,Dp=""+new URL("xiaolongxia-EMXK9DpZ.webp",import.meta.url).href,Ap=""+new URL("yangrouchuan-BmEx0ER6.webp",import.meta.url).href,Pp=""+new URL("zhajiliu-CE9u7t10.webp",import.meta.url).href,td={yangrouchuan:Ap,kaomianjin:Bp,choudoufu:zp,kaolengmian:Rp,zhajiliu:Pp,xiaolongxia:Dp,jianbingguozi:Ip,bingpijiu:_p,ningmengcha:Wp,bingfen:Tp};function Op(i){return td[i]}const Up=""+new URL("delivery_1-DorG6q-d.webp",import.meta.url).href,Qp=""+new URL("normal_1-BJlmZmnW.webp",import.meta.url).href,$p=""+new URL("normal_2-D9dCGPO1.webp",import.meta.url).href,Hp=""+new URL("normal_3-BGRkec1w.webp",import.meta.url).href,Vp=""+new URL("normal_4-BlzG82nI.webp",import.meta.url).href,qp=""+new URL("delivery_1-Cbvi9I5D.webp",import.meta.url).href,Yp=""+new URL("normal_1-Co3LbAi4.webp",import.meta.url).href,Zp=""+new URL("normal_2-CWvt9s15.webp",import.meta.url).href,Gp=""+new URL("normal_3-B2upufOD.webp",import.meta.url).href,Kp=""+new URL("normal_4-BgRM_wp_.webp",import.meta.url).href,Xp=""+new URL("stall_lv1-_jycBB2u.webp",import.meta.url).href,Jp=""+new URL("stall_lv2-CehXNXfr.webp",import.meta.url).href,nd={1:Xp,2:Jp},rd=[Qp,$p,Hp,Vp],od=Up,Zl=[Yp,Zp,Gp,Kp],ld=qp;function em(i,a){if(i==="delivery")return ld;if(i!=="normal")return;if(!a)return Zl[0];const u=a.match(/([1-4])$/);if(u)return Zl[Number(u[1])-1];let d=0;for(let p=0;p<a.length;p+=1)d=d*31+a.charCodeAt(p)>>>0;return Zl[d%4]}const ql=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51];function Pc(){if(typeof window>"u")return null;const i=window;return i.AudioContext??i.webkitAudioContext??null}class tm{constructor(){or(this,"ctx",null);or(this,"noiseBuffer",null);or(this,"muted",!1);or(this,"musicEnabled",!1);or(this,"musicTimer",null);or(this,"musicStep",0)}ensureContext(){if(this.muted)return null;try{if(!this.ctx){const a=Pc();if(!a)return null;this.ctx=new a}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}catch{return null}}getNoiseBuffer(a){if(this.noiseBuffer&&this.noiseBuffer.sampleRate===a.sampleRate)return this.noiseBuffer;const u=Math.floor(a.sampleRate*.4),d=a.createBuffer(1,u,a.sampleRate),p=d.getChannelData(0);for(let f=0;f<u;f++)p[f]=Math.random()*2-1;return this.noiseBuffer=d,d}playTone(a,{freq:u,endFreq:d,type:p="sine",gain:f=.16,attack:h=.005,duration:b=.16,delay:g=0}){const y=a.currentTime+g,j=a.createOscillator(),M=a.createGain();j.type=p,j.frequency.setValueAtTime(Math.max(40,u),y),d!==void 0&&j.frequency.exponentialRampToValueAtTime(Math.max(40,d),y+b),M.gain.setValueAtTime(1e-4,y),M.gain.linearRampToValueAtTime(f,y+h),M.gain.exponentialRampToValueAtTime(1e-4,y+b),j.connect(M),M.connect(a.destination),j.start(y),j.stop(y+b+.02)}playNoise(a,{filterType:u="bandpass",freq:d=1600,q:p=3,gain:f=.12,duration:h=.04,delay:b=0}){const g=a.currentTime+b,y=a.createBufferSource();y.buffer=this.getNoiseBuffer(a);const j=a.createBiquadFilter();j.type=u,j.frequency.setValueAtTime(d,g),j.Q.setValueAtTime(p,g);const M=a.createGain();M.gain.setValueAtTime(1e-4,g),M.gain.linearRampToValueAtTime(f,g+.004),M.gain.exponentialRampToValueAtTime(1e-4,g+h),y.connect(j),j.connect(M),M.connect(a.destination),y.start(g),y.stop(g+h+.02)}unlock(){try{if(!this.ctx){const d=Pc();if(!d)return;this.ctx=new d}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const a=this.ctx.createBuffer(1,1,22050),u=this.ctx.createBufferSource();u.buffer=a,u.connect(this.ctx.destination),u.start(0)}catch{}}isMuted(){return this.muted}setMuted(a){this.muted=a,a?this.stopMusicLoop():this.musicEnabled&&this.startMusicLoop()}playClick(){const a=this.ensureContext();a&&(this.playTone(a,{freq:720,endFreq:490,type:"triangle",gain:.11,duration:.05}),this.playNoise(a,{filterType:"highpass",freq:2200,q:1.5,gain:.04,duration:.02}))}playPick(){const a=this.ensureContext();a&&(this.playTone(a,{freq:920,endFreq:360,type:"triangle",gain:.18,attack:.002,duration:.055}),this.playTone(a,{freq:460,endFreq:260,type:"sine",gain:.12,attack:.002,duration:.045}),this.playNoise(a,{filterType:"bandpass",freq:1950,q:4.5,gain:.11,duration:.022}))}playToTray(){const a=this.ensureContext();a&&(this.playTone(a,{freq:1568,endFreq:1530,type:"sine",gain:.11,attack:.002,duration:.16}),this.playTone(a,{freq:2349,endFreq:2300,type:"sine",gain:.055,attack:.002,duration:.11}),this.playNoise(a,{filterType:"highpass",freq:3400,q:1.8,gain:.05,duration:.015}))}playServe(a=1){const u=this.ensureContext();if(!u)return;const d=Math.min(ql.length-1,Math.max(0,a-1)),p=ql[d];this.playTone(u,{freq:p,type:"triangle",gain:.16,attack:.004,duration:.17}),this.playTone(u,{freq:p*2,type:"sine",gain:.05,attack:.003,duration:.1}),this.playTone(u,{freq:p*1.25,type:"sine",gain:.12,attack:.004,duration:.22,delay:.055})}playChainServe(a){const u=this.ensureContext();if(!u)return;const d=Math.min(ql.length-1,Math.max(0,a-1)),p=ql[d];this.playTone(u,{freq:p,type:"triangle",gain:.17,attack:.003,duration:.2}),this.playTone(u,{freq:p*1.5,type:"sine",gain:.11,attack:.003,duration:.24,delay:.045}),a>=2&&this.playTone(u,{freq:p*2,type:"sine",gain:.065,attack:.003,duration:.16,delay:.07})}playCustomerComplete(){const a=this.ensureContext();if(!a)return;const u=[523.25,659.25,783.99,1046.5];u.forEach((d,p)=>{this.playTone(a,{freq:d,type:p===u.length-1?"sine":"triangle",gain:.11,duration:p===u.length-1?.34:.16,delay:p*.048})})}playUnlockTray(){const a=this.ensureContext();a&&(this.playNoise(a,{filterType:"bandpass",freq:1400,q:2.5,gain:.12,duration:.03}),this.playTone(a,{freq:783.99,type:"triangle",gain:.15,duration:.18,delay:.03}),this.playTone(a,{freq:1174.66,type:"sine",gain:.13,duration:.24,delay:.09}),this.playTone(a,{freq:1567.98,type:"sine",gain:.11,duration:.36,delay:.15}))}playUndo(){const a=this.ensureContext();a&&(this.playTone(a,{freq:659.25,endFreq:493.88,type:"triangle",gain:.12,duration:.11}),this.playTone(a,{freq:523.25,endFreq:392,type:"sine",gain:.08,duration:.12,delay:.05}))}playShuffle(){const a=this.ensureContext();a&&([0,.11,.22].forEach((u,d)=>{this.playNoise(a,{filterType:"bandpass",freq:1700+d*380,q:1.8,gain:.14,duration:.09,delay:u})}),this.playTone(a,{freq:523.25,endFreq:783.99,type:"triangle",gain:.09,duration:.16,delay:.25}))}playCallNext(){const a=this.ensureContext();a&&(this.playTone(a,{freq:880,type:"sine",gain:.14,duration:.22}),this.playTone(a,{freq:1174.66,type:"sine",gain:.14,duration:.34,delay:.11}))}playTimerExpired(){const a=this.ensureContext();a&&(this.playTone(a,{freq:392,endFreq:349.23,type:"sine",gain:.11,duration:.18}),this.playTone(a,{freq:329.63,endFreq:293.66,type:"sine",gain:.1,duration:.24,delay:.12}))}playWin(){const a=this.ensureContext();if(!a)return;this.playNoise(a,{filterType:"bandpass",freq:1200,q:2,gain:.14,duration:.045}),this.playTone(a,{freq:2093,type:"sine",gain:.14,attack:.002,duration:.65,delay:.03}),this.playTone(a,{freq:3135.96,type:"sine",gain:.075,attack:.002,duration:.5,delay:.035}),[523.25,659.25,783.99,987.77,1174.66].forEach((d,p)=>{this.playTone(a,{freq:d,type:"triangle",gain:.1,duration:.45+p*.04,delay:.14+p*.065})})}playFail(){const a=this.ensureContext();if(!a)return;const u=[392,349.23,311.13,261.63];u.forEach((d,p)=>{this.playTone(a,{freq:d,endFreq:d*.94,type:"triangle",gain:.13,duration:p===u.length-1?.36:.15,delay:p*.11})})}playUpgrade(){const a=this.ensureContext();if(!a)return;const u=[523.25,659.25,783.99,1046.5,1318.51,1567.98];u.forEach((d,p)=>{this.playTone(a,{freq:d,type:p>=3?"sine":"triangle",gain:p===u.length-1?.14:.11,duration:p===u.length-1?.65:.22,delay:p*.075})}),this.playNoise(a,{filterType:"highpass",freq:4200,q:1,gain:.05,duration:.18,delay:.42})}startMusicLoop(){if(this.musicTimer||this.muted||!this.musicEnabled||typeof window>"u")return;const a=[261.63,0,329.63,392,329.63,0,293.66,261.63];this.musicTimer=setInterval(()=>{if(this.muted||!this.musicEnabled)return;const u=this.ensureContext();if(!u||u.state!=="running")return;const d=a[this.musicStep%a.length];d>0&&this.playTone(u,{freq:d,type:"sine",gain:.024,attack:.02,duration:.36}),this.musicStep%2===0&&this.playTone(u,{freq:130.81,type:"sine",gain:.02,attack:.01,duration:.25}),this.musicStep+=1},360)}stopMusicLoop(){this.musicTimer&&(clearInterval(this.musicTimer),this.musicTimer=null)}setMusicEnabled(a){this.musicEnabled=a,a&&!this.muted?(this.unlock(),this.startMusicLoop()):this.stopMusicLoop()}isMusicEnabled(){return this.musicEnabled}}const V=new tm,id={bbq:"烧烤串",fried:"铁板/炸物",dish:"硬菜/卤煮",staple:"主食/煎饼",drink:"冰饮",dessert:"甜品"},Ks=["yangrouchuan","kaomianjin","choudoufu","kaolengmian","zhajiliu","xiaolongxia","jianbingguozi","bingpijiu","ningmengcha","bingfen"],nm=["tiebanyouyu","kaodianfenchang","kaoqiezi","langyatudou","guobaorou","kaoshenghao","chaohefen","guandongzhu","yanshuimaodou","paihuanggua","luyabo","roujiamo","shengjianbao","suanmeitang"],rm=[...Ks,...nm],sd={yangrouchuan:{id:"yangrouchuan",name:"羊肉串",shortName:"羊肉串",category:"bbq",flavorTag:"炭火孜然",primaryColor:"#B84A27",accentColor:"#E5A93C",silhouetteHint:"斜向细长签子 + 肥瘦相间烤肉块与孜然粒",unlockWeek:1,phase:1,implemented:!0,caption:"滋啦冒油一撒孜然，隔壁猫都闻着味翻墙来排队了！"},kaomianjin:{id:"kaomianjin",name:"烤面筋",shortName:"烤面筋",category:"bbq",flavorTag:"Q弹酱香",primaryColor:"#C96F1A",accentColor:"#7A3B14",silhouetteHint:"粗签螺旋纹金褐面筋卷，刷亮红辣油",unlockWeek:1,phase:1,implemented:!0,caption:"拧成麻花也挡不住它弹牙，刷三遍辣酱才是灵魂。"},choudoufu:{id:"choudoufu",name:"臭豆腐",shortName:"臭豆腐",category:"fried",flavorTag:"外酥里爆",primaryColor:"#353038",accentColor:"#F04A38",silhouetteHint:"深灰黑方块叠放小纸碗，点缀红辣酱与青葱",unlockWeek:1,phase:1,implemented:!0,caption:"闻着想逃跑，咬一口真香警告！汤汁爆开记得吹吹。"},kaolengmian:{id:"kaolengmian",name:"烤冷面",shortName:"烤冷面",category:"fried",flavorTag:"酸甜拉丝",primaryColor:"#F2C14E",accentColor:"#C84B31",silhouetteHint:"金黄蛋皮卷切小段排成方盒，插着双齿竹签",unlockWeek:1,phase:1,implemented:!0,caption:"加蛋加肠多刷酸甜酱，趁热插起一块香到跺脚。"},zhajiliu:{id:"zhajiliu",name:"炸鸡柳",shortName:"炸鸡柳",category:"fried",flavorTag:"金脆咸香",primaryColor:"#D49456",accentColor:"#F7C957",silhouetteHint:"牛皮纸袋口探出数根金黄酥脆鸡柳条",unlockWeek:2,phase:1,implemented:!0,caption:"走路边走边掏袋子，咔嚓声响到全条街都回头看你。"},xiaolongxia:{id:"xiaolongxia",name:"麻辣小龙虾",shortName:"小龙虾",category:"dish",flavorTag:"麻辣过瘾",primaryColor:"#D93226",accentColor:"#FF8C42",silhouetteHint:"圆盘里大红弯身小龙虾张开一对大钳子",unlockWeek:3,phase:1,implemented:!0,caption:"戴上手套就放下手机，今夜没人能打断我剥虾大业！"},jianbingguozi:{id:"jianbingguozi",name:"煎饼果子",shortName:"煎饼果子",category:"staple",flavorTag:"酥脆管饱",primaryColor:"#E3BC7A",accentColor:"#6BBF59",silhouetteHint:"米黄扇形折角面饼，开口露出翠绿生菜与薄脆",unlockWeek:2,phase:1,implemented:!0,caption:"只要加两根油条和薄脆，夜宵摊上你就是最有排面的崽。"},bingpijiu:{id:"bingpijiu",name:"冰镇大绿棒子啤酒",shortName:"冰啤酒",category:"drink",flavorTag:"冰爽杀口",primaryColor:"#269453",accentColor:"#F8F4E6",silhouetteHint:"翠绿修长玻璃酒瓶带冰珠，瓶口冒白色泡沫",unlockWeek:1,phase:1,implemented:!0,caption:"瓶身凝着水珠咔一声撬开盖，白天的烦恼全被气泡带走。"},ningmengcha:{id:"ningmengcha",name:"手打柠檬茶",shortName:"柠檬茶",category:"drink",flavorTag:"暴打解腻",primaryColor:"#F5D547",accentColor:"#48B8A8",silhouetteHint:"透明高杯插吸管，漂浮鲜黄柠檬片与晶莹冰块",unlockWeek:1,phase:1,implemented:!0,caption:"暴打三十下才出魂，撸完两把重油烧烤喝一口秒回血。"},bingfen:{id:"bingfen",name:"红糖冰粉",shortName:"红糖冰粉",category:"dessert",flavorTag:"冰凉甜润",primaryColor:"#A84D28",accentColor:"#FF758F",silhouetteHint:"白瓷圆碗盛琥珀红糖果冻，顶铺粉红山楂与葡萄干",unlockWeek:3,phase:1,implemented:!0,caption:"辣到嘶哈嘶哈时的救命稻草，一勺滑溜溜冰到心坎里。"}},om={...sd},Gt=Ks.map(i=>sd[i]);function Xs(i){return om[i]}function lm(i){return Gt.filter(a=>a.unlockWeek===i)}const B="#3A2318",im="#FFFFFF",sm=9.5,am=11.5,um={renderSilhouette:(i,a)=>o.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("path",{d:"M13 87 L87 13",strokeWidth:a+3.2}),o.jsx("path",{d:"M26 62 L39 49 L49 59 L36 72 Z"}),o.jsx("path",{d:"M35 53 L47 41 L57 51 L45 63 Z"}),o.jsx("path",{d:"M44 43 L56 31 L67 42 L55 54 Z"}),o.jsx("path",{d:"M53 34 L64 23 L74 33 L63 44 Z"}),o.jsx("path",{d:"M62 24 L74 12 L84 22 L72 34 Z"})]}),renderArtwork:()=>o.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("path",{d:"M13 87 L86 14",stroke:B,strokeWidth:"6.4"}),o.jsx("path",{d:"M13 87 L86 14",stroke:"#E4B879",strokeWidth:"3.2"}),o.jsx("path",{d:"M13 87 L21 79",stroke:"#8B5E34",strokeWidth:"3.2"}),o.jsx("path",{d:"M24 62 Q27 56 36 51 Q41 49 46 54 L49 59 Q46 66 37 72 Q30 74 26 68 Z",fill:"#A63F22",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M29 63 Q34 57 41 55",stroke:"#D96E42",strokeWidth:"2.2",fill:"none",opacity:"0.85"}),o.jsx("path",{d:"M33 68 Q39 65 44 60",stroke:"#6E2414",strokeWidth:"2",fill:"none",opacity:"0.7"}),o.jsx("path",{d:"M35 52 Q40 44 48 41 Q54 41 57 47 Q57 54 50 61 Q43 64 37 59 Z",fill:"#F6D092",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M40 50 Q45 45 51 45",stroke:"#FFF4D8",strokeWidth:"2.2",fill:"none"}),o.jsx("path",{d:"M43 58 Q49 56 53 51",stroke:"#C67B35",strokeWidth:"2",fill:"none",opacity:"0.75"}),o.jsx("path",{d:"M43 42 Q49 34 58 31 Q64 31 68 38 Q68 45 60 52 Q52 56 46 50 Z",fill:"#BA4826",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M49 41 Q55 35 62 35",stroke:"#E87A48",strokeWidth:"2.4",fill:"none",opacity:"0.85"}),o.jsx("path",{d:"M51 49 Q57 47 63 42",stroke:"#6D2212",strokeWidth:"2.1",fill:"none",opacity:"0.75"}),o.jsx("path",{d:"M54 32 Q59 25 66 23 Q72 24 75 30 Q74 37 67 42 Q60 44 55 38 Z",fill:"#E9A35B",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M58 30 Q64 26 69 27",stroke:"#FFE9BE",strokeWidth:"2",fill:"none"}),o.jsx("path",{d:"M59 38 Q66 37 70 32",stroke:"#9B3C1B",strokeWidth:"2",fill:"none",opacity:"0.7"}),o.jsx("path",{d:"M62 23 Q67 16 74 14 Q81 14 84 20 Q83 27 76 32 Q69 34 64 29 Z",fill:"#9F3B1F",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M67 21 Q72 17 78 18",stroke:"#DE6F3F",strokeWidth:"2.2",fill:"none"}),o.jsx("ellipse",{cx:"34",cy:"60",rx:"2.1",ry:"1.1",transform:"rotate(-30 34 60)",fill:"#F9C74F",stroke:B,strokeWidth:"0.9"}),o.jsx("ellipse",{cx:"44",cy:"54",rx:"2",ry:"1",transform:"rotate(20 44 54)",fill:"#F9C74F",stroke:B,strokeWidth:"0.9"}),o.jsx("ellipse",{cx:"56",cy:"44",rx:"2.2",ry:"1.1",transform:"rotate(-40 56 44)",fill:"#F9C74F",stroke:B,strokeWidth:"0.9"}),o.jsx("ellipse",{cx:"66",cy:"31",rx:"2",ry:"1",transform:"rotate(35 66 31)",fill:"#F9C74F",stroke:B,strokeWidth:"0.9"}),o.jsx("ellipse",{cx:"73",cy:"23",rx:"2",ry:"1",transform:"rotate(-15 73 23)",fill:"#F9C74F",stroke:B,strokeWidth:"0.9"}),o.jsx("circle",{cx:"40",cy:"64",r:"1.7",fill:"#F03E2E"}),o.jsx("circle",{cx:"52",cy:"37",r:"1.8",fill:"#F03E2E"}),o.jsx("circle",{cx:"62",cy:"46",r:"1.5",fill:"#F03E2E"}),o.jsx("circle",{cx:"77",cy:"26",r:"1.6",fill:"#F03E2E"}),o.jsx("circle",{cx:"48",cy:"47",r:"1.3",fill:"#FFF7E2"}),o.jsx("circle",{cx:"59",cy:"41",r:"1.3",fill:"#FFF7E2"}),o.jsx("circle",{cx:"69",cy:"20",r:"1.3",fill:"#FFF7E2"})]})},cm={renderSilhouette:(i,a)=>o.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("path",{d:"M22 86 L79 14",strokeWidth:a+3.2}),o.jsx("path",{d:"M25 66 C20 56 31 44 37 47 C36 37 45 27 52 31 C52 21 63 14 70 21 C76 26 73 36 67 39 C68 48 59 57 52 55 C52 64 41 73 33 70 Z"}),o.jsx("ellipse",{cx:"49",cy:"47",rx:"15",ry:"26",transform:"rotate(38 49 47)"})]}),renderArtwork:()=>o.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("path",{d:"M20 88 L81 12",stroke:B,strokeWidth:"6.4"}),o.jsx("path",{d:"M20 88 L81 12",stroke:"#E5B97B",strokeWidth:"3.2"}),o.jsxs("g",{transform:"rotate(38 50 48)",children:[o.jsx("rect",{x:"36",y:"22",width:"28",height:"50",rx:"12",fill:"#9E3B14",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M35 28 Q50 18 65 25 Q68 31 63 35 Q49 29 35 36 Q31 32 35 28 Z",fill:"#E58B20",stroke:B,strokeWidth:"2.6"}),o.jsx("path",{d:"M40 27 Q51 22 60 27",stroke:"#FFD175",strokeWidth:"2.2",fill:"none"}),o.jsx("path",{d:"M34 38 Q50 28 66 36 Q69 42 63 46 Q49 39 35 46 Q30 42 34 38 Z",fill:"#D46C16",stroke:B,strokeWidth:"2.6"}),o.jsx("path",{d:"M39 37 Q50 32 61 37",stroke:"#FFC45E",strokeWidth:"2.2",fill:"none"}),o.jsx("path",{d:"M34 48 Q50 38 66 46 Q69 52 63 56 Q49 49 35 56 Q30 52 34 48 Z",fill:"#E88F22",stroke:B,strokeWidth:"2.6"}),o.jsx("path",{d:"M39 47 Q50 42 61 47",stroke:"#FFD983",strokeWidth:"2.2",fill:"none"}),o.jsx("path",{d:"M34 58 Q50 48 66 56 Q69 62 63 66 Q49 59 35 66 Q30 62 34 58 Z",fill:"#CE6114",stroke:B,strokeWidth:"2.6"}),o.jsx("path",{d:"M39 57 Q50 52 61 57",stroke:"#FFB954",strokeWidth:"2.1",fill:"none"}),o.jsx("path",{d:"M36 67 Q50 59 64 66 Q65 72 58 75 Q46 76 38 72 Z",fill:"#DF7A1B",stroke:B,strokeWidth:"2.6"}),o.jsx("path",{d:"M44 26 Q47 32 45 36",stroke:"#C82F1D",strokeWidth:"2.2",fill:"none",opacity:"0.8"}),o.jsx("path",{d:"M56 38 Q59 45 56 50",stroke:"#C82F1D",strokeWidth:"2.2",fill:"none",opacity:"0.8"}),o.jsx("path",{d:"M43 52 Q46 58 44 63",stroke:"#C82F1D",strokeWidth:"2.2",fill:"none",opacity:"0.8"}),o.jsx("ellipse",{cx:"47",cy:"27",rx:"1.6",ry:"0.9",fill:"#FFF7E2"}),o.jsx("ellipse",{cx:"56",cy:"36",rx:"1.6",ry:"0.9",fill:"#FFF7E2"}),o.jsx("ellipse",{cx:"43",cy:"46",rx:"1.6",ry:"0.9",fill:"#FFF7E2"}),o.jsx("ellipse",{cx:"54",cy:"56",rx:"1.6",ry:"0.9",fill:"#FFF7E2"}),o.jsx("ellipse",{cx:"48",cy:"67",rx:"1.5",ry:"0.9",fill:"#FFF7E2"}),o.jsx("circle",{cx:"58",cy:"47",r:"1.7",fill:"#5CB85C"}),o.jsx("circle",{cx:"42",cy:"36",r:"1.5",fill:"#5CB85C"}),o.jsx("circle",{cx:"53",cy:"64",r:"1.5",fill:"#5CB85C"})]}),o.jsx("circle",{cx:"77",cy:"17",r:"1.4",fill:"#FFF4DC",opacity:"0.8"})]})},dm={renderSilhouette:(i,a)=>o.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("ellipse",{cx:"50",cy:"57",rx:"37",ry:"30"}),o.jsx("path",{d:"M18 32 C12 20 26 11 36 22 C40 27 36 36 29 37 Z"}),o.jsx("path",{d:"M82 32 C88 20 74 11 64 22 C60 27 64 36 71 37 Z"})]}),renderArtwork:()=>o.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("ellipse",{cx:"50",cy:"57",rx:"37",ry:"29",fill:"#EDF6F5",stroke:B,strokeWidth:"3"}),o.jsx("ellipse",{cx:"50",cy:"56",rx:"30",ry:"22.5",fill:"#D5ECEA",stroke:"#7BA6A3",strokeWidth:"1.6"}),o.jsx("ellipse",{cx:"50",cy:"58",rx:"22",ry:"15",fill:"#E96B3D",opacity:"0.28"}),o.jsx("circle",{cx:"24",cy:"60",r:"4.5",fill:"#5CC45A",stroke:B,strokeWidth:"1.6"}),o.jsx("circle",{cx:"77",cy:"62",r:"4.2",fill:"#5CC45A",stroke:B,strokeWidth:"1.6"}),o.jsx("circle",{cx:"30",cy:"67",r:"3.2",fill:"#46A845",stroke:B,strokeWidth:"1.3"}),o.jsxs("g",{stroke:B,strokeWidth:"4.2",fill:"none",children:[o.jsx("path",{d:"M35 49 L23 51"}),o.jsx("path",{d:"M34 56 L22 60"}),o.jsx("path",{d:"M36 63 L26 69"}),o.jsx("path",{d:"M65 49 L77 51"}),o.jsx("path",{d:"M66 56 L78 60"}),o.jsx("path",{d:"M64 63 L74 69"})]}),o.jsxs("g",{stroke:"#E33A28",strokeWidth:"2",fill:"none",children:[o.jsx("path",{d:"M35 49 L23 51"}),o.jsx("path",{d:"M34 56 L22 60"}),o.jsx("path",{d:"M36 63 L26 69"}),o.jsx("path",{d:"M65 49 L77 51"}),o.jsx("path",{d:"M66 56 L78 60"}),o.jsx("path",{d:"M64 63 L74 69"})]}),o.jsx("path",{d:"M39 42 L31 35",stroke:B,strokeWidth:"7"}),o.jsx("path",{d:"M39 42 L31 35",stroke:"#DF2E22",strokeWidth:"3.6"}),o.jsx("path",{d:"M61 42 L69 35",stroke:B,strokeWidth:"7"}),o.jsx("path",{d:"M61 42 L69 35",stroke:"#DF2E22",strokeWidth:"3.6"}),o.jsx("path",{d:"M32 37 C22 39 14 29 18 20 C20 15 26 15 29 21 L26 27 L33 23 C37 26 37 33 32 37 Z",fill:"#E02B1F",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M21 24 Q22 20 25 21",stroke:"#FFAA66",strokeWidth:"2",fill:"none"}),o.jsx("path",{d:"M68 37 C78 39 86 29 82 20 C80 15 74 15 71 21 L74 27 L67 23 C63 26 63 33 68 37 Z",fill:"#E02B1F",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M79 24 Q78 20 75 21",stroke:"#FFAA66",strokeWidth:"2",fill:"none"}),o.jsx("path",{d:"M45 33 Q36 22 29 14",stroke:B,strokeWidth:"2.2",fill:"none"}),o.jsx("path",{d:"M55 33 Q64 22 71 14",stroke:B,strokeWidth:"2.2",fill:"none"}),o.jsx("ellipse",{cx:"42",cy:"76",rx:"6.5",ry:"4.5",transform:"rotate(-24 42 76)",fill:"#C62218",stroke:B,strokeWidth:"2.4"}),o.jsx("ellipse",{cx:"58",cy:"76",rx:"6.5",ry:"4.5",transform:"rotate(24 58 76)",fill:"#C62218",stroke:B,strokeWidth:"2.4"}),o.jsx("ellipse",{cx:"50",cy:"78",rx:"6",ry:"5",fill:"#DF2B20",stroke:B,strokeWidth:"2.4"}),o.jsx("rect",{x:"38",y:"64",width:"24",height:"10",rx:"5",fill:"#D1261C",stroke:B,strokeWidth:"2.6"}),o.jsx("rect",{x:"36",y:"56",width:"28",height:"10.5",rx:"5",fill:"#DF2B20",stroke:B,strokeWidth:"2.6"}),o.jsx("rect",{x:"35",y:"48",width:"30",height:"10.5",rx:"5",fill:"#EC392A",stroke:B,strokeWidth:"2.6"}),o.jsx("path",{d:"M36 52 C34 38 40 29 50 28 C60 29 66 38 64 52 Q50 56 36 52 Z",fill:"#E52D21",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M42 36 Q47 32 53 34",stroke:"#FFA564",strokeWidth:"2.6",fill:"none"}),o.jsx("path",{d:"M41 53 Q50 51 58 53",stroke:"#FF8D4F",strokeWidth:"1.9",fill:"none",opacity:"0.85"}),o.jsx("path",{d:"M42 61 Q50 59 57 61",stroke:"#FF8D4F",strokeWidth:"1.8",fill:"none",opacity:"0.8"}),o.jsx("circle",{cx:"43.5",cy:"34",r:"2.6",fill:B}),o.jsx("circle",{cx:"56.5",cy:"34",r:"2.6",fill:B}),o.jsx("circle",{cx:"42.7",cy:"33.2",r:"0.9",fill:"#FFFFFF"}),o.jsx("circle",{cx:"55.7",cy:"33.2",r:"0.9",fill:"#FFFFFF"}),o.jsx("circle",{cx:"24",cy:"48",r:"2",fill:"#FFF080",opacity:"0.9"}),o.jsx("circle",{cx:"76",cy:"49",r:"1.8",fill:"#FFF080",opacity:"0.9"})]})},fm={renderSilhouette:(i,a)=>o.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("path",{d:"M16 37 C16 20 33 14 44 21 C54 11 72 15 74 28 C84 27 87 38 78 44 L22 44 Z"}),o.jsx("path",{d:"M13 38 L87 38 L58 84 Q50 90 42 84 Z"})]}),renderArtwork:()=>o.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("path",{d:"M17 42 C14 31 24 22 33 27 C36 16 52 15 57 25 C67 18 82 26 78 40 Z",fill:"#66C452",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M27 36 Q32 28 38 26 M48 33 Q52 24 59 24 M65 36 Q68 30 72 30",stroke:"#A8EC8D",strokeWidth:"2.1",fill:"none"}),o.jsx("path",{d:"M31 39 L38 23 L66 25 L68 41 Z",fill:"#F69F2C",stroke:B,strokeWidth:"2.6"}),o.jsx("path",{d:"M40 28 L61 29 M41 34 L59 35",stroke:"#FFE394",strokeWidth:"2",opacity:"0.85"}),o.jsx("path",{d:"M39 39 Q50 32 62 39",stroke:"#7A3617",strokeWidth:"4.5",fill:"none"}),o.jsx("path",{d:"M14 39 L53 45 L46 84 Q42 85 38 80 Z",fill:"#DCAB5C",stroke:B,strokeWidth:"3"}),o.jsx("path",{d:"M86 39 L28 45 L42 83 Q50 88 57 82 Z",fill:"#EDD08C",stroke:B,strokeWidth:"3"}),o.jsx("path",{d:"M48 48 Q62 47 71 54 Q63 63 51 60 Z",fill:"#F9DB6D",opacity:"0.8"}),o.jsx("path",{d:"M38 56 Q48 64 56 68 Q46 72 41 66 Z",fill:"#F7CF55",opacity:"0.7"}),o.jsx("path",{d:"M41 48 L74 44",stroke:"#FFF4D2",strokeWidth:"2.2",opacity:"0.75"}),o.jsx("circle",{cx:"48",cy:"52",r:"1.4",fill:B}),o.jsx("circle",{cx:"62",cy:"51",r:"1.4",fill:B}),o.jsx("circle",{cx:"56",cy:"59",r:"1.4",fill:B}),o.jsx("circle",{cx:"46",cy:"65",r:"1.4",fill:B}),o.jsx("circle",{cx:"52",cy:"73",r:"1.3",fill:B}),o.jsx("circle",{cx:"66",cy:"46",r:"1.2",fill:B}),o.jsx("rect",{x:"52",y:"54",width:"4.2",height:"2.2",rx:"1",transform:"rotate(-18 54 55)",fill:"#52BA59",stroke:B,strokeWidth:"0.7"}),o.jsx("rect",{x:"61",y:"57",width:"3.8",height:"2",rx:"1",transform:"rotate(24 63 58)",fill:"#52BA59",stroke:B,strokeWidth:"0.7"}),o.jsx("rect",{x:"44",y:"60",width:"3.8",height:"2",rx:"1",transform:"rotate(-28 46 61)",fill:"#52BA59",stroke:B,strokeWidth:"0.7"}),o.jsx("path",{d:"M36 69 Q50 74 64 69 L57 82 Q50 88 43 82 Z",fill:"#FFF8EC",stroke:B,strokeWidth:"2.5"}),o.jsx("path",{d:"M40 75 Q50 79 60 75",stroke:"#E05D44",strokeWidth:"2.2",fill:"none"})]})},pm={renderSilhouette:(i,a)=>o.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("circle",{cx:"50",cy:"14",r:"9"}),o.jsx("circle",{cx:"43",cy:"19",r:"5"}),o.jsx("circle",{cx:"57",cy:"20",r:"5.5"}),o.jsx("rect",{x:"43",y:"18",width:"14",height:"22",rx:"4"}),o.jsx("path",{d:"M43 35 Q31 41 31 53 L31 82 Q31 89 50 89 Q69 89 69 82 L69 53 Q69 41 57 35 Z"})]}),renderArtwork:({uid:i})=>{const a=`beer-glass-${i}`;return o.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("defs",{children:o.jsxs("linearGradient",{id:a,x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[o.jsx("stop",{offset:"0%",stopColor:"#147A3E"}),o.jsx("stop",{offset:"32%",stopColor:"#26AD5F"}),o.jsx("stop",{offset:"72%",stopColor:"#1D934E"}),o.jsx("stop",{offset:"100%",stopColor:"#0E5E2E"})]})}),o.jsx("path",{d:"M44 19 L56 19 L56 34 Q68 41 68 53 L68 82 Q68 89 50 89 Q32 89 32 82 L32 53 Q32 41 44 34 Z",fill:`url(#${a})`,stroke:B,strokeWidth:"3"}),o.jsx("rect",{x:"43.5",y:"25",width:"13",height:"6",rx:"1.5",fill:"#F2CA52",stroke:B,strokeWidth:"2"}),o.jsx("path",{d:"M38 50 L38 80",stroke:"#9EF2B8",strokeWidth:"3.6",opacity:"0.65"}),o.jsx("path",{d:"M47 22 L47 33",stroke:"#9EF2B8",strokeWidth:"2",opacity:"0.6"}),o.jsx("rect",{x:"33.5",y:"53",width:"33",height:"24",rx:"4",fill:"#FFF8E6",stroke:B,strokeWidth:"2.4"}),o.jsx("rect",{x:"35",y:"55",width:"30",height:"7",rx:"2",fill:"#D9362B"}),o.jsx("circle",{cx:"50",cy:"68.5",r:"5.5",fill:"#F5C33B",stroke:B,strokeWidth:"1.5"}),o.jsx("path",{d:"M50 64.8 L51.1 67.3 L53.8 67.5 L51.7 69.3 L52.3 71.9 L50 70.5 L47.7 71.9 L48.3 69.3 L46.2 67.5 L48.9 67.3 Z",fill:"#D9362B"}),o.jsx("path",{d:"M37 68.5 L42.5 68.5 M57.5 68.5 L63 68.5",stroke:"#1E9B52",strokeWidth:"2"}),o.jsx("path",{d:"M41 21 C38 17 41 11 46 12 C47 7 55 7 57 12 C62 12 63 19 59 22 C58 28 54 27 52 24 C49 28 45 27 45 22 Z",fill:"#FFFDF6",stroke:B,strokeWidth:"2.5"}),o.jsx("circle",{cx:"48",cy:"14",r:"1.8",fill:"#E3F2EC"}),o.jsx("circle",{cx:"54",cy:"16",r:"1.5",fill:"#E3F2EC"}),o.jsx("circle",{cx:"63",cy:"11",r:"2.2",fill:"#FFFDF6",stroke:B,strokeWidth:"1.3"}),o.jsx("circle",{cx:"62",cy:"48",r:"2.2",fill:"#C9F7E4",stroke:"#116938",strokeWidth:"1.1"}),o.jsx("circle",{cx:"38",cy:"44",r:"1.7",fill:"#C9F7E4",stroke:"#116938",strokeWidth:"1"}),o.jsx("circle",{cx:"61",cy:"81",r:"1.9",fill:"#C9F7E4",stroke:"#116938",strokeWidth:"1"})]})}},mm={renderSilhouette:(i,a)=>o.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("path",{d:"M53 33 L68 11",strokeWidth:a+4}),o.jsx("rect",{x:"24",y:"29",width:"52",height:"10",rx:"5"}),o.jsx("path",{d:"M27 36 L73 36 L65 86 Q50 90 35 86 Z"})]}),renderArtwork:({uid:i})=>{const a=`lemon-tea-${i}`;return o.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("defs",{children:o.jsxs("linearGradient",{id:a,x1:"0%",y1:"0%",x2:"0%",y2:"100%",children:[o.jsx("stop",{offset:"0%",stopColor:"#FFE657"}),o.jsx("stop",{offset:"55%",stopColor:"#F5B42F"}),o.jsx("stop",{offset:"100%",stopColor:"#D67C22"})]})}),o.jsx("path",{d:"M53 34 L69 11",stroke:B,strokeWidth:"9.5"}),o.jsx("path",{d:"M53 34 L69 11",stroke:"#36C2AD",strokeWidth:"5.2"}),o.jsx("path",{d:"M55 29 L67 13",stroke:"#9DF0E2",strokeWidth:"1.7",opacity:"0.85"}),o.jsx("path",{d:"M52 38 L44 80",stroke:"#289A88",strokeWidth:"4.2",opacity:"0.35"}),o.jsx("path",{d:"M27 37 L73 37 L65 86 Q50 90 35 86 Z",fill:"#FFFDF2",stroke:B,strokeWidth:"3"}),o.jsx("path",{d:"M29 44 Q50 40 71 44 L64 84 Q50 88 36 84 Z",fill:`url(#${a})`}),o.jsx("path",{d:"M31 44 Q50 41 69 44",stroke:"#FFF9CC",strokeWidth:"2.4",fill:"none"}),o.jsxs("g",{opacity:"0.88",children:[o.jsx("rect",{x:"33",y:"48",width:"13",height:"12",rx:"2.5",transform:"rotate(-14 39 54)",fill:"#E6FBFF",stroke:"#75BFC9",strokeWidth:"1.4"}),o.jsx("rect",{x:"52",y:"49",width:"12",height:"11",rx:"2.5",transform:"rotate(16 58 54)",fill:"#E6FBFF",stroke:"#75BFC9",strokeWidth:"1.4"}),o.jsx("rect",{x:"42",y:"65",width:"12",height:"11",rx:"2.5",transform:"rotate(-8 48 70)",fill:"#D9F6FC",stroke:"#75BFC9",strokeWidth:"1.3"})]}),o.jsxs("g",{transform:"rotate(-18 44 63)",children:[o.jsx("circle",{cx:"44",cy:"63",r:"10.5",fill:"#FDE047",stroke:B,strokeWidth:"2"}),o.jsx("circle",{cx:"44",cy:"63",r:"8",fill:"#FFF2A6"}),o.jsx("path",{d:"M44 55 L44 71 M36 63 L52 63 M38.5 57.5 L49.5 68.5 M49.5 57.5 L38.5 68.5",stroke:"#F4BD26",strokeWidth:"1.5"})]}),o.jsxs("g",{transform:"rotate(24 58 72)",children:[o.jsx("circle",{cx:"58",cy:"72",r:"8.2",fill:"#5CC45A",stroke:B,strokeWidth:"1.9"}),o.jsx("circle",{cx:"58",cy:"72",r:"6",fill:"#C9F2A8"}),o.jsx("path",{d:"M58 66 L58 78 M52 72 L64 72",stroke:"#5CC45A",strokeWidth:"1.3"})]}),o.jsx("path",{d:"M32 45 L37 79",stroke:"#FFFFFF",strokeWidth:"3",opacity:"0.6"}),o.jsx("rect",{x:"23.5",y:"30",width:"53",height:"9",rx:"4.5",fill:"#FFFDF5",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M28 33 L72 33",stroke:"#E0F7F4",strokeWidth:"2",opacity:"0.8"}),o.jsx("path",{d:"M39 30 Q33 21 43 22 Q46 27 39 30 Z",fill:"#46C96E",stroke:B,strokeWidth:"1.8"})]})}},hm={renderSilhouette:(i,a)=>o.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("path",{d:"M62 42 L81 18",strokeWidth:a+3}),o.jsx("ellipse",{cx:"50",cy:"40",rx:"33",ry:"15"}),o.jsx("path",{d:"M13 43 C13 73 27 83 37 84 L37 88 L63 88 L63 84 C73 83 87 73 87 43 Z"})]}),renderArtwork:({uid:i})=>{const a=`bingfen-jelly-${i}`;return o.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("defs",{children:o.jsxs("radialGradient",{id:a,cx:"42%",cy:"38%",r:"65%",children:[o.jsx("stop",{offset:"0%",stopColor:"#E69A52"}),o.jsx("stop",{offset:"60%",stopColor:"#B85626"}),o.jsx("stop",{offset:"100%",stopColor:"#7D2F14"})]})}),o.jsx("path",{d:"M61 42 L81 18",stroke:B,strokeWidth:"7.8"}),o.jsx("path",{d:"M61 42 L81 18",stroke:"#E8EEF2",strokeWidth:"3.8"}),o.jsx("circle",{cx:"81",cy:"18",r:"2.6",fill:"#FFFFFF",stroke:B,strokeWidth:"1.5"}),o.jsx("ellipse",{cx:"50",cy:"43",rx:"36",ry:"14",fill:"#FFF8EE",stroke:B,strokeWidth:"3"}),o.jsx("ellipse",{cx:"50",cy:"43",rx:"31",ry:"10.8",fill:`url(#${a})`,stroke:B,strokeWidth:"2"}),o.jsx("rect",{x:"27",y:"34",width:"14",height:"10",rx:"3",transform:"rotate(-12 34 39)",fill:"#F7C78C",opacity:"0.72",stroke:"#8F3F1B",strokeWidth:"1.2"}),o.jsx("rect",{x:"44",y:"30",width:"15",height:"11",rx:"3.5",transform:"rotate(8 51 35)",fill:"#FCDAB0",opacity:"0.78",stroke:"#8F3F1B",strokeWidth:"1.2"}),o.jsx("rect",{x:"57",y:"35",width:"13",height:"10",rx:"3",transform:"rotate(15 63 40)",fill:"#F2B979",opacity:"0.7",stroke:"#8F3F1B",strokeWidth:"1.2"}),o.jsx("circle",{cx:"38",cy:"39",r:"3.4",fill:"#FF6E8E",stroke:B,strokeWidth:"1.3"}),o.jsx("circle",{cx:"51",cy:"43",r:"3.2",fill:"#FF6E8E",stroke:B,strokeWidth:"1.3"}),o.jsx("circle",{cx:"62",cy:"41",r:"2.8",fill:"#FF8AA4",stroke:B,strokeWidth:"1.2"}),o.jsx("circle",{cx:"44",cy:"34",r:"3.1",fill:"#FFFDF6",stroke:B,strokeWidth:"1.3"}),o.jsx("circle",{cx:"56",cy:"33",r:"3",fill:"#FFFDF6",stroke:B,strokeWidth:"1.3"}),o.jsx("ellipse",{cx:"33",cy:"44",rx:"2.6",ry:"1.8",transform:"rotate(-20 33 44)",fill:"#582C4D"}),o.jsx("ellipse",{cx:"67",cy:"45",rx:"2.5",ry:"1.7",transform:"rotate(18 67 45)",fill:"#582C4D"}),o.jsx("circle",{cx:"47",cy:"38",r:"1.3",fill:"#FFF6DC"}),o.jsx("circle",{cx:"58",cy:"39",r:"1.3",fill:"#FFF6DC"}),o.jsx("circle",{cx:"41",cy:"45",r:"1.3",fill:"#FFF6DC"}),o.jsx("path",{d:"M14 43 Q50 57 86 43 C86 73 72 82 62 83 L38 83 C28 82 14 73 14 43 Z",fill:"#FFFBF2",stroke:B,strokeWidth:"3"}),o.jsx("rect",{x:"36",y:"81",width:"28",height:"7",rx:"3",fill:"#EFE4D2",stroke:B,strokeWidth:"2.6"}),o.jsx("path",{d:"M17 57 Q50 69 83 57",fill:"none",stroke:"#FF758F",strokeWidth:"3.2"}),o.jsx("path",{d:"M21 66 Q50 75 79 66",fill:"none",stroke:"#F4A261",strokeWidth:"2.2",strokeDasharray:"4 3"}),o.jsx("path",{d:"M23 51 C24 62 28 70 34 74",stroke:"#FFFFFF",strokeWidth:"3.5",fill:"none",opacity:"0.9"})]})}},xm={renderSilhouette:(i,a)=>o.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("rect",{x:"20",y:"24",width:"28",height:"24",rx:"5",transform:"rotate(-8 34 36)"}),o.jsx("rect",{x:"49",y:"22",width:"29",height:"24",rx:"5",transform:"rotate(7 63 34)"}),o.jsx("rect",{x:"34",y:"34",width:"32",height:"26",rx:"5"}),o.jsx("path",{d:"M12 49 L88 49 L77 83 Q50 88 23 83 Z"})]}),renderArtwork:()=>o.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("path",{d:"M14 50 Q50 43 86 50 L84 57 Q50 63 16 57 Z",fill:"#D6B28B",stroke:B,strokeWidth:"2.8"}),o.jsxs("g",{transform:"rotate(-9 34 36)",children:[o.jsx("rect",{x:"20",y:"25",width:"27",height:"23",rx:"4.5",fill:"#2E2933",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M23 30 L43 30",stroke:"#5A5263",strokeWidth:"2.6",opacity:"0.8"}),o.jsx("circle",{cx:"28",cy:"36",r:"1.8",fill:"#1E1A22"}),o.jsx("circle",{cx:"38",cy:"40",r:"1.4",fill:"#1E1A22"}),o.jsx("path",{d:"M26 27 Q34 32 41 28 Q39 36 33 35 Q28 36 26 27 Z",fill:"#F03D2E",stroke:B,strokeWidth:"1.2"})]}),o.jsxs("g",{transform:"rotate(8 64 35)",children:[o.jsx("rect",{x:"51",y:"23",width:"27",height:"23",rx:"4.5",fill:"#393240",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M54 28 L74 28",stroke:"#685F73",strokeWidth:"2.4",opacity:"0.8"}),o.jsx("circle",{cx:"70",cy:"36",r:"1.8",fill:"#211C26"}),o.jsx("circle",{cx:"59",cy:"40",r:"1.4",fill:"#211C26"}),o.jsx("path",{d:"M57 25 Q64 32 72 27 Q70 34 64 34 Q59 34 57 25 Z",fill:"#F03D2E",stroke:B,strokeWidth:"1.2"})]}),o.jsx("rect",{x:"33",y:"34",width:"34",height:"26",rx:"5",fill:"#2B2530",stroke:B,strokeWidth:"2.9"}),o.jsx("path",{d:"M36 39 L63 39",stroke:"#594F63",strokeWidth:"2.8",opacity:"0.8"}),o.jsx("ellipse",{cx:"50",cy:"41",rx:"11",ry:"4.8",fill:"#F24333",stroke:B,strokeWidth:"1.5"}),o.jsx("path",{d:"M44 45 L46 53 M54 45 L53 51",stroke:"#F24333",strokeWidth:"2.8",opacity:"0.95"}),o.jsx("circle",{cx:"47",cy:"40",r:"1.7",fill:"#FFE6B5"}),o.jsx("circle",{cx:"54",cy:"42",r:"1.4",fill:"#FFE6B5"}),o.jsx("rect",{x:"39",y:"37",width:"4.2",height:"2.4",rx:"1",transform:"rotate(-22 41 38)",fill:"#62D45E",stroke:B,strokeWidth:"0.9"}),o.jsx("rect",{x:"55",y:"35",width:"4.5",height:"2.4",rx:"1",transform:"rotate(18 57 36)",fill:"#62D45E",stroke:B,strokeWidth:"0.9"}),o.jsx("rect",{x:"28",y:"31",width:"3.8",height:"2.2",rx:"1",transform:"rotate(25 30 32)",fill:"#62D45E",stroke:B,strokeWidth:"0.8"}),o.jsx("rect",{x:"64",y:"29",width:"3.8",height:"2.2",rx:"1",transform:"rotate(-15 66 30)",fill:"#62D45E",stroke:B,strokeWidth:"0.8"}),o.jsx("circle",{cx:"49",cy:"39",r:"1.7",fill:"#FFF2C2"}),o.jsx("circle",{cx:"51",cy:"45",r:"1.4",fill:"#FFF2C2"}),o.jsx("path",{d:"M13 51 Q50 58 87 51 L76 82 Q50 88 24 82 Z",fill:"#F3E5CE",stroke:B,strokeWidth:"3"}),o.jsx("path",{d:"M18 65 Q50 71 82 65 L79 74 Q50 80 21 74 Z",fill:"#E94E3D",stroke:B,strokeWidth:"1.6"}),o.jsx("path",{d:"M18 55 Q48 61 78 55",stroke:"#FFFFFF",strokeWidth:"2.2",fill:"none",opacity:"0.7"}),o.jsx("path",{d:"M24 81 Q50 86 76 81",stroke:"#C5AA87",strokeWidth:"2",fill:"none",opacity:"0.6"})]})},gm={renderSilhouette:(i,a)=>o.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("path",{d:"M62 43 L86 15",strokeWidth:a+2}),o.jsx("rect",{x:"11",y:"39",width:"76",height:"39",rx:"10"}),o.jsx("rect",{x:"16",y:"31",width:"60",height:"22",rx:"10"})]}),renderArtwork:()=>o.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("path",{d:"M62 44 L86 15",stroke:B,strokeWidth:"6"}),o.jsx("path",{d:"M62 44 L86 15",stroke:"#E5BA7A",strokeWidth:"3"}),o.jsx("path",{d:"M84 18 L89 12",stroke:B,strokeWidth:"2.2"}),o.jsx("path",{d:"M11 45 L87 45 L83 74 Q82 79 75 79 L23 79 Q16 79 15 74 Z",fill:"#FFF7E8",stroke:B,strokeWidth:"3"}),o.jsx("path",{d:"M15 58 L83 58 L81 73 Q80 76 74 76 L24 76 Q18 76 17 73 Z",fill:"#E9DEC8"}),o.jsx("rect",{x:"16",y:"33",width:"21",height:"27",rx:"6",fill:"#F7C948",stroke:B,strokeWidth:"2.8"}),o.jsx("ellipse",{cx:"26.5",cy:"48",rx:"7.2",ry:"5.5",fill:"#F09A3E",stroke:B,strokeWidth:"2"}),o.jsx("ellipse",{cx:"26.5",cy:"48",rx:"3.8",ry:"2.8",fill:"#E85A4F"}),o.jsx("circle",{cx:"24",cy:"47",r:"1.2",fill:"#FFF7E2"}),o.jsx("rect",{x:"37",y:"31",width:"22",height:"29",rx:"6",fill:"#F9D056",stroke:B,strokeWidth:"2.8"}),o.jsx("ellipse",{cx:"48",cy:"47",rx:"7.5",ry:"5.8",fill:"#F09A3E",stroke:B,strokeWidth:"2"}),o.jsx("ellipse",{cx:"48",cy:"47",rx:"4",ry:"3",fill:"#E85A4F"}),o.jsx("circle",{cx:"46",cy:"46",r:"1.2",fill:"#FFF7E2"}),o.jsx("rect",{x:"59",y:"33",width:"21",height:"27",rx:"6",fill:"#F4C240",stroke:B,strokeWidth:"2.8"}),o.jsx("ellipse",{cx:"69.5",cy:"48",rx:"7.2",ry:"5.5",fill:"#F09A3E",stroke:B,strokeWidth:"2"}),o.jsx("ellipse",{cx:"69.5",cy:"48",rx:"3.8",ry:"2.8",fill:"#E85A4F"}),o.jsx("circle",{cx:"67",cy:"47",r:"1.2",fill:"#FFF7E2"}),o.jsx("path",{d:"M19 37 Q26 42 32 36 Q39 32 45 38 Q52 43 59 37 Q66 32 75 38",fill:"none",stroke:"#C84628",strokeWidth:"3.2"}),o.jsx("path",{d:"M22 35 Q28 33 34 35 M43 34 Q49 32 54 34",fill:"none",stroke:"#FFF4BF",strokeWidth:"2"}),o.jsx("rect",{x:"23",y:"36",width:"4",height:"2.2",rx:"1",transform:"rotate(-18 25 37)",fill:"#52BA59",stroke:B,strokeWidth:"0.8"}),o.jsx("rect",{x:"46",y:"34",width:"4.4",height:"2.3",rx:"1",transform:"rotate(20 48 35)",fill:"#52BA59",stroke:B,strokeWidth:"0.8"}),o.jsx("rect",{x:"67",y:"36",width:"4",height:"2.2",rx:"1",transform:"rotate(-25 69 37)",fill:"#52BA59",stroke:B,strokeWidth:"0.8"}),o.jsx("circle",{cx:"32",cy:"41",r:"1.2",fill:B}),o.jsx("circle",{cx:"54",cy:"40",r:"1.2",fill:B}),o.jsx("circle",{cx:"72",cy:"42",r:"1.2",fill:B}),o.jsx("path",{d:"M22 68 L76 68",stroke:"#E06D53",strokeWidth:"2.4",opacity:"0.7"}),o.jsx("path",{d:"M35 64 L63 64",stroke:"#E06D53",strokeWidth:"2",opacity:"0.45"})]})},ym={renderSilhouette:(i,a)=>o.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("rect",{x:"20",y:"21",width:"13",height:"36",rx:"6",transform:"rotate(-24 26 39)"}),o.jsx("rect",{x:"33",y:"13",width:"13",height:"38",rx:"6",transform:"rotate(-10 39 32)"}),o.jsx("rect",{x:"45",y:"11",width:"13",height:"40",rx:"6",transform:"rotate(3 51 31)"}),o.jsx("rect",{x:"57",y:"15",width:"13",height:"38",rx:"6",transform:"rotate(14 63 34)"}),o.jsx("rect",{x:"67",y:"24",width:"13",height:"34",rx:"6",transform:"rotate(28 73 41)"}),o.jsx("path",{d:"M21 44 L79 44 L74 86 Q50 90 26 86 Z"})]}),renderArtwork:()=>o.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[o.jsx("path",{d:"M22 44 L78 44 L74 56 L26 56 Z",fill:"#8C592C",stroke:B,strokeWidth:"2.6"}),o.jsxs("g",{transform:"rotate(-24 28 40)",children:[o.jsx("rect",{x:"22",y:"19",width:"12.5",height:"36",rx:"5.8",fill:"#E8A234",stroke:B,strokeWidth:"2.7"}),o.jsx("path",{d:"M26 24 L26 42",stroke:"#FFE082",strokeWidth:"2.2"}),o.jsx("circle",{cx:"30",cy:"30",r:"1.2",fill:"#C96F1A"})]}),o.jsxs("g",{transform:"rotate(27 72 41)",children:[o.jsx("rect",{x:"66",y:"22",width:"12.5",height:"35",rx:"5.8",fill:"#E49B2F",stroke:B,strokeWidth:"2.7"}),o.jsx("path",{d:"M70 27 L70 43",stroke:"#FFE082",strokeWidth:"2.2"}),o.jsx("circle",{cx:"74",cy:"34",r:"1.2",fill:"#C96F1A"})]}),o.jsxs("g",{transform:"rotate(-10 39 33)",children:[o.jsx("rect",{x:"33",y:"14",width:"13",height:"38",rx:"6",fill:"#F4BA3C",stroke:B,strokeWidth:"2.7"}),o.jsx("path",{d:"M37 20 L37 39",stroke:"#FFF0A8",strokeWidth:"2.3"}),o.jsx("circle",{cx:"42",cy:"26",r:"1.3",fill:"#C26A18"}),o.jsx("circle",{cx:"40",cy:"35",r:"1.2",fill:"#F03D2E"})]}),o.jsxs("g",{transform:"rotate(14 61 35)",children:[o.jsx("rect",{x:"55",y:"16",width:"13",height:"38",rx:"6",fill:"#F2B436",stroke:B,strokeWidth:"2.7"}),o.jsx("path",{d:"M59 22 L59 41",stroke:"#FFF0A8",strokeWidth:"2.3"}),o.jsx("circle",{cx:"64",cy:"29",r:"1.3",fill:"#C26A18"})]}),o.jsxs("g",{transform:"rotate(2 50 31)",children:[o.jsx("rect",{x:"43.5",y:"11",width:"13.5",height:"41",rx:"6.2",fill:"#FACB4B",stroke:B,strokeWidth:"2.8"}),o.jsx("path",{d:"M48 17 L48 39",stroke:"#FFF6C8",strokeWidth:"2.5"}),o.jsx("circle",{cx:"53",cy:"23",r:"1.3",fill:"#C26A18"}),o.jsx("circle",{cx:"52",cy:"34",r:"1.2",fill:"#F03D2E"}),o.jsx("circle",{cx:"49",cy:"40",r:"1.1",fill:"#C26A18"})]}),o.jsx("path",{d:"M20 46 L27 42 L34 47 L42 42 L50 47 L58 42 L66 47 L73 42 L80 46 L74 86 Q50 90 26 86 Z",fill:"#CE9358",stroke:B,strokeWidth:"3"}),o.jsx("path",{d:"M22 49 L27 84 Q34 86 40 86 L36 49 Z",fill:"#B57B44",opacity:"0.45"}),o.jsx("circle",{cx:"50",cy:"66",r:"11.5",fill:"#E84E3C",stroke:B,strokeWidth:"2.2"}),o.jsx("circle",{cx:"50",cy:"66",r:"8.2",fill:"none",stroke:"#FFE9BD",strokeWidth:"1.4",strokeDasharray:"3 2"}),o.jsx("path",{d:"M45 66 Q50 61 55 66 Q50 71 45 66 Z",fill:"#FFE9BD"}),o.jsx("path",{d:"M68 52 L64 81",stroke:"#E5B682",strokeWidth:"2.2",opacity:"0.65"})]})},ad={yangrouchuan:um,kaomianjin:cm,choudoufu:xm,kaolengmian:gm,zhajiliu:ym,xiaolongxia:dm,jianbingguozi:fm,bingpijiu:pm,ningmengcha:mm,bingfen:hm};function vm(i){return Object.prototype.hasOwnProperty.call(ad,i)}function km({foodId:i,size:a,compact:u=!1,silhouette:d=!1}){const f=R.useId().replace(/[^a-zA-Z0-9_-]/g,""),h=ad[i];if(!h)return null;const b=u?am:sm;return o.jsx("svg",{width:a,height:a,viewBox:"0 0 100 100",overflow:"visible","aria-hidden":"true",focusable:"false",style:{display:"block",flexShrink:0},children:d?o.jsxs("g",{children:[h.renderSilhouette("rgba(255, 248, 235, 0.22)",b+1.2),h.renderSilhouette("#212842",Math.max(0,b-5.2)),o.jsx("text",{x:"50",y:"59",textAnchor:"middle",fontSize:"30",fontWeight:"900",fill:"rgba(255, 213, 79, 0.78)",stroke:"#161b30",strokeWidth:"2.5",paintOrder:"stroke",children:"?"})]}):o.jsxs("g",{children:[h.renderSilhouette(im,b),h.renderArtwork({compact:u,uid:f})]})})}const bm=`
.nm-fs-root {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
  outline: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.nm-fs-inner {
  width: 100%;
  height: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 150ms cubic-bezier(0.22, 1.4, 0.36, 1), filter 200ms ease;
  will-change: transform;
}
.nm-fs-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}
.nm-fs-interactive:hover .nm-fs-inner {
  transform: scale(1.08) translateY(-2px);
}
.nm-fs-interactive:active .nm-fs-inner {
  transform: scale(0.92) translateY(1px);
  transition-duration: 90ms;
}
.nm-fs-interactive:focus-visible .nm-fs-inner {
  transform: scale(1.06);
  filter: brightness(1.08) drop-shadow(0 0 8px rgba(255, 213, 79, 0.85));
}
.nm-fs-glow-ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2.5px solid rgba(255, 213, 79, 0.88);
  box-shadow: 0 0 14px rgba(255, 183, 77, 0.7), inset 0 0 8px rgba(255, 213, 79, 0.35);
  pointer-events: none;
  animation: nm-fs-pulse 1.25s ease-in-out infinite;
}
@keyframes nm-fs-pulse {
  0%, 100% { transform: scale(0.96); opacity: 0.7; }
  50% { transform: scale(1.06); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .nm-fs-glow-ring { animation: none; }
  .nm-fs-inner { transition: none; }
}
`;let Oc=!1;function wm(){if(Oc||typeof document>"u"||(Oc=!0,document.getElementById("nm-food-sticker-styles")))return;const i=document.createElement("style");i.id="nm-food-sticker-styles",i.textContent=bm,document.head.appendChild(i)}function Ot({foodId:i,size:a=64,covered:u=!1,rotation:d=0,compact:p=!1,silhouette:f=!1,highlighted:h=!1,interactive:b=!1,disabled:g=!1,onClick:y,className:j="",style:M,"data-testid":N}){wm();const U=Xs(i),L=Op(i),S=vm(i),F=!!(b&&!g&&!u&&!f),Z=!!(y&&!g&&!u),z=k=>{!Z||!y||(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),y(k))},q=f?"drop-shadow(0 3px 6px rgba(6, 9, 20, 0.55))":u?"brightness(0.46) saturate(0.62) drop-shadow(0 1px 2px rgba(6, 9, 20, 0.35))":p?"brightness(1) drop-shadow(0 2px 4px rgba(6, 9, 20, 0.36))":h?"brightness(1.06) saturate(1.06) drop-shadow(0 0 8px rgba(255, 213, 79, 0.72)) drop-shadow(0 7px 10px rgba(5, 8, 20, 0.58))":"brightness(1.02) saturate(1.04) drop-shadow(0 6px 8px rgba(5, 8, 20, 0.58)) drop-shadow(0 2px 3px rgba(5, 8, 20, 0.4))",J={width:a,height:a,transform:d!==0?`rotate(${d}deg)`:void 0,cursor:Z||F?"pointer":"default",opacity:g&&!u?.65:1,...M},_={filter:q,position:"relative"},D=()=>{if(L){if(f){const k={width:"100%",height:"100%",backgroundColor:"#222945",WebkitMaskImage:`url(${L})`,maskImage:`url(${L})`,WebkitMaskSize:"contain",maskSize:"contain",WebkitMaskRepeat:"no-repeat",maskRepeat:"no-repeat",WebkitMaskPosition:"center",maskPosition:"center",filter:"drop-shadow(0 0 1.5px rgba(255, 248, 235, 0.4))"};return o.jsxs("div",{style:{position:"relative",width:"100%",height:"100%"},"aria-hidden":"true",children:[o.jsx("div",{style:k}),o.jsx("span",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:Math.max(14,Math.round(a*.34)),fontWeight:900,color:"rgba(255, 213, 79, 0.82)",textShadow:"0 2px 4px rgba(10, 14, 28, 0.9)",pointerEvents:"none"},children:"?"})]})}return o.jsx("img",{src:L,alt:"","aria-hidden":"true",draggable:!1,className:"nm-fs-img"})}return S?o.jsx(km,{foodId:i,size:a,compact:p,silhouette:f}):o.jsx("div",{style:{width:Math.round(a*.88),height:Math.round(a*.88),borderRadius:Math.round(a*.26),background:f?"#212842":(U==null?void 0:U.primaryColor)??"#5f6f91",border:`${p?2.5:3.5}px solid ${f?"rgba(255,255,255,0.22)":"#FFFFFF"}`,display:"inline-flex",alignItems:"center",justifyContent:"center",color:f?"rgba(255,213,79,0.78)":"#FFF8EB",fontSize:Math.max(10,Math.round(a*(p?.26:.21))),fontWeight:800,boxShadow:"inset 0 2px 4px rgba(255,255,255,0.25)"},children:f?"?":((U==null?void 0:U.shortName)??i).slice(0,p?2:3)})};return o.jsxs("div",{role:y?"button":void 0,tabIndex:Z?0:void 0,"aria-label":f?"未解锁美食":(U==null?void 0:U.name)??i,"aria-disabled":g||u?!0:void 0,"data-food-id":i,"data-covered":u?"true":"false","data-testid":N,className:`nm-fs-root ${F?"nm-fs-interactive":""} ${j}`.trim(),style:J,onClick:g||u?void 0:y,onKeyDown:z,children:[h&&!u&&!f&&o.jsx("span",{className:"nm-fs-glow-ring","aria-hidden":"true"}),o.jsx("div",{className:"nm-fs-inner",style:_,children:D()})]})}const jm=`
.nm-codex-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(7, 10, 22, 0.78);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
}

.nm-codex-panel {
  width: 100%;
  max-width: 428px;
  max-height: min(90dvh, 780px);
  border-radius: 22px;
  background: linear-gradient(180deg, #212847 0%, #15192e 100%);
  border: 1.5px solid rgba(255, 183, 77, 0.32);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.nm-codex-header {
  flex: 0 0 auto;
  padding: 14px 14px 12px;
  background: linear-gradient(180deg, rgba(255, 183, 77, 0.14), rgba(255, 183, 77, 0));
  border-bottom: 1px solid rgba(255, 248, 235, 0.1);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nm-codex-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.nm-codex-title {
  margin: 0;
  font-size: 18px;
  font-weight: 900;
  color: var(--nm-text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
}

.nm-codex-badge {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
}

.nm-codex-close {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.08);
  color: var(--nm-text-primary);
  font-size: 16px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.nm-codex-stats-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  color: var(--nm-text-secondary);
}

.nm-codex-progress-track {
  flex: 1 1 auto;
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.nm-codex-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #4dd0e1, #ffd54f);
  transition: width 280ms ease;
}

.nm-codex-filters {
  display: flex;
  gap: 6px;
}

.nm-codex-filter-btn {
  flex: 1 1 0;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  color: var(--nm-text-secondary);
  font-size: 11px;
  font-weight: 700;
  transition: all 140ms ease;
}

.nm-codex-filter-btn--active {
  border-color: rgba(77, 208, 225, 0.55);
  background: rgba(77, 208, 225, 0.2);
  color: #e8fdff;
}

.nm-codex-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 12px 12px 14px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 183, 77, 0.3) transparent;
}

.nm-codex-scroll::-webkit-scrollbar {
  width: 4px;
}

.nm-codex-scroll::-webkit-scrollbar-thumb {
  background: rgba(255, 183, 77, 0.32);
  border-radius: 999px;
}

.nm-codex-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.nm-codex-card {
  position: relative;
  padding: 10px 9px 10px;
  border-radius: 15px;
  border: 1px solid rgba(255, 248, 235, 0.14);
  background: linear-gradient(160deg, rgba(40, 48, 82, 0.9), rgba(25, 31, 54, 0.95));
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
  transition: transform 140ms ease, border-color 160ms ease;
}

.nm-codex-card--unlocked:active {
  transform: scale(0.97);
}

.nm-codex-card--locked {
  background: rgba(20, 24, 42, 0.76);
  border-style: dashed;
  border-color: rgba(201, 207, 232, 0.18);
}

.nm-codex-cat-pill {
  position: absolute;
  top: 7px;
  left: 7px;
  padding: 1px 5px;
  border-radius: 999px;
  font-size: 9px;
  font-weight: 700;
  color: rgba(255, 248, 235, 0.85);
  background: rgba(14, 17, 32, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.nm-codex-sold-pill {
  position: absolute;
  top: 7px;
  right: 7px;
  padding: 1px 5px;
  border-radius: 999px;
  font-size: 9px;
  font-weight: 800;
  color: #163022;
  background: var(--nm-neon-green);
}

.nm-codex-sticker-wrap {
  margin-top: 12px;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nm-codex-name {
  margin: 0;
  font-size: 13px;
  font-weight: 800;
  color: var(--nm-text-primary);
  line-height: 1.25;
}

.nm-codex-name--locked {
  color: var(--nm-text-muted);
}

.nm-codex-flavor {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  color: #fff3d6;
  border: 1px solid rgba(255, 255, 255, 0.22);
}

.nm-codex-caption {
  margin: 0;
  font-size: 11px;
  line-height: 1.45;
  color: var(--nm-text-secondary);
}

.nm-codex-unlock-tip {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  color: #aeb6d8;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
}

.nm-codex-go-btn {
  margin-top: 2px;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 183, 77, 0.4);
  background: rgba(255, 183, 77, 0.14);
  color: var(--nm-warm-gold);
  font-size: 10px;
  font-weight: 800;
}

.nm-codex-empty {
  padding: 32px 16px;
  text-align: center;
  font-size: 13px;
  color: var(--nm-text-muted);
}

.nm-codex-footer {
  flex: 0 0 auto;
  padding: 9px 14px;
  border-top: 1px solid rgba(255, 248, 235, 0.08);
  text-align: center;
  font-size: 11px;
  color: var(--nm-text-muted);
  background: rgba(14, 17, 32, 0.72);
}
`;function Cm({open:i,unlockedFoods:a,soldCounts:u,onClose:d,onGoToWeek:p}){const[f,h]=R.useState("all");R.useEffect(()=>{if(!i)return;const S=F=>{F.key==="Escape"&&d()};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[i,d]);const b=R.useMemo(()=>new Set(a),[a]),g=Gt.length,y=R.useMemo(()=>Gt.filter(S=>b.has(S.id)).length,[b]),j=g-y,M=g>0?Math.round(y/g*100):0,N=R.useMemo(()=>Gt.reduce((S,F)=>{const Z=u[F.id]??0;return S+(Z>0?Z:0)},0),[u]),U=R.useMemo(()=>f==="unlocked"?Gt.filter(S=>b.has(S.id)):f==="locked"?Gt.filter(S=>!b.has(S.id)):Gt,[f,b]);if(!i)return null;const L=()=>{V.playClick(),d()};return o.jsxs("div",{className:"nm-codex-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-codex-title",onClick:L,children:[o.jsx("style",{children:jm}),o.jsxs("div",{className:"nm-codex-panel nm-anim-pop-in",onClick:S=>S.stopPropagation(),children:[o.jsxs("header",{className:"nm-codex-header",children:[o.jsxs("div",{className:"nm-codex-top-row",children:[o.jsxs("h2",{id:"nm-codex-title",className:"nm-codex-title",children:[o.jsx("span",{children:"夜市美食图鉴"}),o.jsxs("span",{className:"nm-codex-badge",children:[y,"/",g]})]}),o.jsx("button",{type:"button",className:"nm-codex-close","aria-label":"关闭图鉴",onClick:L,children:"×"})]}),o.jsxs("div",{className:"nm-codex-stats-row",children:[o.jsxs("span",{children:["收集 ",M,"%"]}),o.jsx("div",{className:"nm-codex-progress-track",children:o.jsx("div",{className:"nm-codex-progress-fill",style:{width:`${M}%`}})}),o.jsxs("span",{children:["累计售出 ",N," 份"]})]}),o.jsxs("div",{className:"nm-codex-filters",role:"tablist","aria-label":"图鉴筛选",children:[o.jsxs("button",{type:"button",role:"tab","aria-selected":f==="all",className:["nm-codex-filter-btn",f==="all"?"nm-codex-filter-btn--active":""].filter(Boolean).join(" "),onClick:()=>{V.playClick(),h("all")},children:["全部 (",g,")"]}),o.jsxs("button",{type:"button",role:"tab","aria-selected":f==="unlocked",className:["nm-codex-filter-btn",f==="unlocked"?"nm-codex-filter-btn--active":""].filter(Boolean).join(" "),onClick:()=>{V.playClick(),h("unlocked")},children:["已解锁 (",y,")"]}),o.jsxs("button",{type:"button",role:"tab","aria-selected":f==="locked",className:["nm-codex-filter-btn",f==="locked"?"nm-codex-filter-btn--active":""].filter(Boolean).join(" "),onClick:()=>{V.playClick(),h("locked")},children:["未解锁 (",j,")"]})]})]}),o.jsx("div",{className:"nm-codex-scroll",children:U.length===0?o.jsx("div",{className:"nm-codex-empty",children:f==="unlocked"?"还没点亮任何美食卡片，快去出摊通关解锁吧！":"太强啦！第一阶段 10 道美食图鉴已全部集齐！"}):o.jsx("div",{className:"nm-codex-grid",children:U.map(S=>{const F=b.has(S.id),Z=u[S.id]??0;return o.jsxs("article",{"data-testid":`codex-card-${S.id}`,className:["nm-codex-card",F?"nm-codex-card--unlocked":"nm-codex-card--locked"].join(" "),onClick:()=>{F&&V.playPick()},children:[o.jsx("span",{className:"nm-codex-cat-pill",children:id[S.category]}),F&&o.jsxs("span",{className:"nm-codex-sold-pill",children:["已售 ",Z]}),o.jsx("div",{className:"nm-codex-sticker-wrap",children:o.jsx(Ot,{foodId:S.id,size:62,silhouette:!F,rotation:0})}),F?o.jsxs(o.Fragment,{children:[o.jsx("h3",{className:"nm-codex-name",children:S.name}),o.jsx("span",{className:"nm-codex-flavor",style:{background:`${S.primaryColor}38`,borderColor:`${S.primaryColor}99`},children:S.flavorTag}),o.jsx("p",{className:"nm-codex-caption",children:S.caption})]}):o.jsxs(o.Fragment,{children:[o.jsx("h3",{className:"nm-codex-name nm-codex-name--locked",children:"神秘小吃"}),o.jsxs("p",{className:"nm-codex-unlock-tip",children:["第 ",S.unlockWeek," 周首通解锁"]}),p&&o.jsxs("button",{type:"button",className:"nm-codex-go-btn",onClick:z=>{z.stopPropagation(),V.playClick(),p(S.unlockWeek)},children:["去第 ",S.unlockWeek," 周"]})]})]},S.id)})})}),o.jsx("footer",{className:"nm-codex-footer",children:"第二阶段将陆续上新至 24 道国民夜市小吃，敬请期待"})]})]})}const dt=16,Sm={bingfen:[0,0,32752,32764,32766,32766,16383,16383,16382,16382,8190,8188,4088,2032,0,0],bingpijiu:[0,960,2016,992,992,992,2016,2016,2016,2016,2016,2016,2016,2016,2016,384],choudoufu:[0,384,2016,8184,16380,32766,32766,32766,32766,32766,16380,16380,16380,8184,2016,0],jianbingguozi:[0,4088,16380,16380,16380,16380,16380,8184,8184,8184,4080,4080,2016,2016,960,384],kaolengmian:[0,0,14336,16256,16368,16380,32766,32767,32766,32766,32764,8188,2040,496,64,0],kaomianjin:[0,31744,32512,32640,32704,32736,16368,8184,4088,2044,1020,508,254,62,14,0],ningmengcha:[0,1792,1984,2016,4080,4080,8176,4080,4080,4080,4080,4080,4080,2016,2016,384],xiaolongxia:[128,480,15344,16368,32760,16380,16380,32766,32766,32766,32766,16380,16380,8184,2032,384],yangrouchuan:[0,30720,32256,32512,32640,32704,16352,8176,4088,2040,1020,508,254,62,14,0],zhajiliu:[0,3808,4080,16380,16380,16380,16380,16380,16380,8184,8184,8188,8188,8184,4064,0]},Em=[0,2016,8184,16380,32766,32766,32766,32766,32766,32766,32766,32766,16380,8184,2016,0];function ud(i){const a=[],u=[];let d=0;for(let p=0;p<dt;p+=1){const f=i[p]??0,h=(p+.5)/dt-.5;for(let b=0;b<dt;b+=1)if((f&1<<b)!==0){const g=(b+.5)/dt-.5;a.push(g),u.push(h);const y=g*g+h*h;y>d&&(d=y)}}return{rows:i,pointsX:new Float32Array(a),pointsY:new Float32Array(u),filledCount:a.length,maxRadius:Math.sqrt(d)+.5/dt}}const Uc=ud(Em),cd=new Map;for(const[i,a]of Object.entries(Sm))a&&cd.set(i,ud(a));function Vs(i){return i?cd.get(i)??Uc:Uc}function Fm(i,a,u,d=0){const p=Math.floor((a+.5)*dt),f=Math.floor((u+.5)*dt);if(d<=0)return p<0||p>=dt||f<0||f>=dt?!1:((i.rows[f]??0)&1<<p)!==0;for(let h=-d;h<=d;h+=1){const b=f+h;if(b<0||b>=dt)continue;const g=i.rows[b]??0;for(let y=-d;y<=d;y+=1){const j=p+y;if(!(j<0||j>=dt)&&(g&1<<j)!==0)return!0}}return!1}const Wn=21,dd=17,Mm=4,qs=Math.PI/180;function Nm(i){if(i.tileSize!==void 0)return i.tileSize;if(i.tileWidth!==void 0||i.tileHeight!==void 0){const a=i.tileWidth??Wn,u=i.tileHeight??Wn;return(a+u)*.5}return Wn}function Lm(i,a,u={}){const d=Nm(u),p=i.x-a.x,f=i.y-a.y,h=Vs(i.foodId),b=Vs(a.foodId),g=(h.maxRadius+b.maxRadius)*d;if(p*p+f*f>=g*g)return 0;const y=(i.rotation??0)*qs,j=(a.rotation??0)*qs,M=Math.cos(y),N=Math.sin(y),U=Math.cos(-j),L=Math.sin(-j),S=1/d,F=b.rows,Z=h.pointsX,z=h.pointsY,q=h.filledCount;let J=0;for(let _=0;_<q;_+=1){const D=Z[_]*d,k=z[_]*d,Q=p+(D*M-k*N),re=f+(D*N+k*M),se=(Q*U-re*L)*S,fe=(Q*L+re*U)*S,Y=Math.floor((se+.5)*dt);if(Y<0||Y>=dt)continue;const K=Math.floor((fe+.5)*dt);K<0||K>=dt||((F[K]??0)&1<<Y)!==0&&(J+=1)}return J}function Tm(i,a,u={}){if(a.layer<=i.layer)return!1;const d=u.minOverlap??Mm;return Lm(i,a,u)>=d}function Qs(i,a,u,d=Wn,p=0){const f=a-i.x,h=u-i.y,b=-(i.rotation??0)*qs,g=Math.cos(b),y=Math.sin(b),j=(f*g-h*y)/d,M=(f*y+h*g)/d,N=Vs(i.foodId);return Fm(N,j,M,p)}function _m(i,a,u=dd){return Math.abs(i.x-a.x)<u&&Math.abs(i.y-a.y)<u}function To(i,a={}){const u=i.filter(f=>f.status==="board"),d=[];return{tiles:i.map(f=>{if(f.status!=="board")return f.coveredBy.length===0?f:{...f,coveredBy:[]};const h=[];for(const y of u)y.uid!==f.uid&&Tm(f,y,a)&&h.push(y);h.sort((y,j)=>y.layer-j.layer||y.uid.localeCompare(j.uid));const b=h.map(y=>y.uid);return f.coveredBy.length>0&&b.length===0&&d.push(f.uid),f.coveredBy.length===b.length&&f.coveredBy.every((y,j)=>y===b[j])?f:{...f,coveredBy:b}}),newlyUncoveredUids:d}}function zm(i){const a=new Map;for(const f of i)f.status==="board"&&a.set(f.uid,f);const u=new Map,d=f=>{const h=u.get(f);if(h)return h;const b=a.get(f),g=new Set;if(!b)return u.set(f,g),g;for(const y of b.coveredBy)if(a.has(y)){g.add(y);for(const j of d(y))g.add(j)}return u.set(f,g),g},p=new Map;for(const f of a.keys())p.set(f,d(f).size);return p}const fd=100,Im=15e3,Rm=25e3,pd=50,Bm=25,Wm=20,Dm=100,Am=18,Pm=150,Eo={normal:0,delivery:Pm,foodie:180,blogger:200,drunk:140},Ys=80,Om=.65,Um=.85;function Qm(){return{baseServe:0,speedBonus:0,comboBonus:0,specialBonus:0,unusedToolBonus:0}}function $m(i){const a=Math.max(0,i);return a<=Im?pd:a<=Rm?Bm:0}function Js(i){return i<=1?0:Math.min(Dm,Wm*(i-1))}function ea(i){return(Math.max(0,i.undo)+Math.max(0,i.addTray)+Math.max(0,i.shuffle)+Math.max(0,i.callNext))*Ys}function Hm(i){let a=0;for(let u=1;u<=i;u+=1)a+=Js(u);return a}function md(i,a,u){let d=0,p=0,f=0;for(const g of i)d+=fd,p+=pd,f+=Eo[g.type];const h=Math.round(Hm(a)*.5),b=ea(u);return d+p+f+h+b}function hd(i){return[Math.ceil(i*Om),Math.ceil(i*Um)]}function Vm(i,a){return i>=a[1]?3:i>=a[0]?2:1}function qm(i,a,u,d){const p=ea(a),f=i.baseServe+i.speedBonus+i.comboBonus+i.specialBonus+p;return{baseServe:i.baseServe,speedBonus:i.speedBonus,comboBonus:i.comboBonus,specialBonus:i.specialBonus,unusedToolBonus:p,total:f,benchmarkScore:u,starThresholds:d,stars:Vm(f,d)}}function Kt(i){return{...i,items:i.items.map(a=>({...a}))}}function ei(i){return{...i,coveredBy:[...i.coveredBy]}}function xd(i){return{...i}}function ta(i){return{...i}}function Ym(i){return{tiles:i.tiles.map(ei),traySlots:i.traySlots.map(xd),activeCustomers:i.activeCustomers.map(a=>a?Kt(a):null),queueCustomers:i.queueCustomers.map(Kt),completedCustomerCount:i.completedCustomerCount,combo:i.combo,maxCombo:i.maxCombo,chainCount:i.chainCount,maxChainCount:i.maxChainCount,score:i.score,scoreDetails:ta(i.scoreDetails),servedCountsByFood:{...i.servedCountsByFood}}}function Zm(i,a=5){const u=Math.max(1,Math.min(a,i));return Array.from({length:a},(d,p)=>({index:p,locked:p>=u,tileUid:null}))}function Gl(i,a={}){const u=Math.max(0,a.startMs??0),d=a.initialStatus??"playing",p=i.tiles.map(y=>({...ei(y),status:"board",trayIndex:void 0})),{tiles:f}=To(p),h=Math.max(1,i.config.activeCustomerSlots),b=i.customers.map(Kt),g=Array.from({length:h},()=>null);for(let y=0;y<h;y+=1){const j=b.shift();j&&(j.enteredAtMs=u,g[y]=j)}return{week:i.config.week,config:{...i.config,tools:{...i.config.tools},starThresholds:[...i.starThresholds],benchmarkScore:i.benchmarkScore},status:d,tiles:f,traySlots:Zm(i.config.baseTrayCount,i.config.maxTrayCount),activeCustomers:g,queueCustomers:b,completedCustomerCount:0,totalCustomerCount:i.customers.length,toolsRemaining:{...i.config.tools},combo:0,maxCombo:0,chainCount:0,maxChainCount:0,score:0,scoreDetails:Qm(),benchmarkScore:i.benchmarkScore,servedCountsByFood:{},undoStack:[],lastEvents:[],elapsedMs:u,finalScore:void 0}}function zo(i){let a=0;for(const u of i.items)u.fulfilled||(a+=1);return a}function ti(i){return i.type==="delivery"&&!i.bonusExpired&&i.bonusTimerSec!==void 0}function gd(i,a){if(!ti(i)||i.bonusTimerSec===void 0)return null;const u=i.bonusTimerSec*1e3,d=Math.max(0,a-i.enteredAtMs);return Math.max(0,u-d)}function ni(i){return i.items.findIndex(a=>!a.fulfilled)}function Gm(i,a){if(i.orderedStrict&&!i.strictOrderBroken){const u=ni(i);if(u>=0&&i.items[u].foodId===a)return u}return i.items.findIndex(u=>!u.fulfilled&&u.foodId===a)}function Dn(i,a,u=0){const d=[];for(let f=0;f<i.length;f+=1){const h=i[f];if(!h)continue;const b=Gm(h,a);if(b<0)continue;const g=ti(h),y=g?gd(h,u)??Number.POSITIVE_INFINITY:Number.POSITIVE_INFINITY,j=ni(h),M=!!(h.orderedStrict&&!h.strictOrderBroken)&&j>=0&&h.items[j].foodId===a;d.push({slotIndex:f,customer:h,itemIndex:b,isTimedDelivery:g,remainingTimerMs:y,remainingItems:zo(h),matchesStrictNext:M})}if(d.length===0)return null;d.sort((f,h)=>f.isTimedDelivery!==h.isTimedDelivery?f.isTimedDelivery?-1:1:f.isTimedDelivery&&h.isTimedDelivery&&f.remainingTimerMs!==h.remainingTimerMs?f.remainingTimerMs-h.remainingTimerMs:f.remainingItems!==h.remainingItems?f.remainingItems-h.remainingItems:f.matchesStrictNext!==h.matchesStrictNext?f.matchesStrictNext?-1:1:f.slotIndex-h.slotIndex);const p=d[0];return{slotIndex:p.slotIndex,customer:p.customer,itemIndex:p.itemIndex}}function na(i,a){const u=[];let d=!1;return{activeCustomers:i.map((f,h)=>!f||!ti(f)||f.bonusTimerSec===void 0?f:a-f.enteredAtMs>f.bonusTimerSec*1e3?(d=!0,u.push({type:"timer_expired",customerUid:f.uid,slotIndex:h}),{...f,bonusExpired:!0}):f),events:u,changed:d}}function Km(i,a){return i.type==="delivery"?!i.bonusExpired&&i.bonusTimerSec!==void 0&&a-i.enteredAtMs<=i.bonusTimerSec*1e3?Eo.delivery:0:i.type==="foodie"?Eo.foodie:i.type==="blogger"?i.strictOrderBroken?0:Eo.blogger:i.type==="drunk"&&i.extraItemTriggered?Eo.drunk:0}function Xm(i,a,u,d){for(const p of i)if(p.status==="board"&&p.coveredBy.length===0&&Dn(u,p.foodId,d)!==null)return!0;for(const p of a){if(p.tileUid===null)continue;const f=i.find(h=>h.uid===p.tileUid);if(f&&Dn(u,f.foodId,d)!==null)return!0}return!1}function Jm(i){return i.filter(a=>!a.locked&&a.tileUid!==null).length}function e0(i){return i.tiles.filter(a=>a.status==="board"&&a.coveredBy.length===0)}function t0(i){return i.activeCustomers.filter(u=>u!==null).length+i.queueCustomers.length}function Yl(i,a){return i.status!=="playing"||i.toolsRemaining[a]<=0?!1:a==="undo"?i.undoStack.length>0:a==="addTray"?i.traySlots.some(u=>u.locked):!0}function yd(i,a,u,d,p,f){const h=i[u];if(!h)return{completedDelta:0,scoreDelta:0,enteredCustomer:null};if(h.type==="drunk"&&h.extraItemOnFinish&&!h.extraItemTriggered){const U=Kt(h);return U.extraItemTriggered=!0,U.items.push({foodId:h.extraItemOnFinish,fulfilled:!1}),i[u]=U,f.push({type:"customer_extra_item",customerUid:U.uid,slotIndex:u,foodId:h.extraItemOnFinish}),{completedDelta:0,scoreDelta:0,enteredCustomer:null}}const b=Math.max(0,d-h.enteredAtMs),g=fd,y=$m(b),j=Km(h,d),M=g+y+j;p.baseServe+=g,p.speedBonus+=y,p.specialBonus+=j,f.push({type:"customer_completed",customerUid:h.uid,customerType:h.type,slotIndex:u,baseScore:g,speedBonus:y,specialBonus:j,reputationGained:M});const N=a.shift()??null;if(N){const U={...Kt(N),enteredAtMs:d};return i[u]=U,f.push({type:"customer_entered",customerUid:U.uid,customerType:U.type,slotIndex:u}),{completedDelta:1,scoreDelta:M,enteredCustomer:U}}return i[u]=null,{completedDelta:1,scoreDelta:M,enteredCustomer:null}}function n0(i,a,u,d,p,f,h,b,g,y){var J;let j=f,M=f,N=0,U=0,L=0,S=0,F=y,Z=g.length,z=0;const q=()=>{F&&z>0&&g.splice(Z,0,{type:"chain_started",customerUid:F,chainCount:z}),z=0,Z=g.length};for(;;){let _=null,D=-1,k=null;for(const K of a){if(K.tileUid===null)continue;const ze=i.findIndex(be=>be.uid===K.tileUid);if(ze<0)continue;const ke=i[ze],Ne=Dn(u,ke.foodId,p);if(Ne){_=K,D=ze,k=Ne;break}}if(!_||D<0||!k)break;const Q=_.index,re=i[D],se=u[k.slotIndex];F!==se.uid&&(q(),F=se.uid,Z=g.length),j+=1,j>M&&(M=j);const fe=Js(j);h.comboBonus+=fe,L+=fe,S+=1,N+=1,z+=1,_.tileUid=null,i[D]={...re,status:"served",trayIndex:void 0,coveredBy:[]},b[re.foodId]=(b[re.foodId]??0)+1;const Y=Kt(se);if(Y.orderedStrict&&!Y.strictOrderBroken&&ni(Y)!==k.itemIndex&&(Y.strictOrderBroken=!0),Y.items[k.itemIndex].fulfilled=!0,u[k.slotIndex]=Y,g.push({type:"tile_to_customer",tileUid:re.uid,foodId:re.foodId,customerUid:Y.uid,customerSlotIndex:k.slotIndex,itemIndex:k.itemIndex,combo:j,comboBonus:fe,isChain:!0,chainStep:S,fromBoard:!1,fromTrayIndex:Q}),zo(Y)===0){q();const K=yd(u,d,k.slotIndex,p,h,g);U+=K.completedDelta,L+=K.scoreDelta,F=((J=K.enteredCustomer)==null?void 0:J.uid)??null,Z=g.length}}return q(),{combo:j,maxComboDelta:M,totalChainRescues:N,completedDelta:U,scoreDelta:L}}function r0(i,a,u){if(i.status!=="playing"&&i.status!=="ready")return i;const d=u!==void 0?Math.max(i.elapsedMs,u):i.elapsedMs,p=i.tiles.findIndex(re=>re.uid===a);if(p<0)return i;const f=i.tiles[p];if(f.status!=="board"||f.coveredBy.length>0)return i;const h=na(i.activeCustomers,d),b=h.activeCustomers,g=Dn(b,f.foodId,d),y=Ym({...i,activeCustomers:b}),j=[...h.events];let M=i.tiles.map(ei);const N=i.traySlots.map(xd),U=b.map(re=>re?Kt(re):null),L=i.queueCustomers.map(Kt),S=ta(i.scoreDetails),F={...i.servedCountsByFood};let Z=i.combo,z=i.maxCombo,q=0,J=i.maxChainCount,_=i.completedCustomerCount,D=i.score;if(g){Z+=1,z=Math.max(z,Z);const re=Js(Z);S.comboBonus+=re,D+=re,M[p]={...M[p],status:"served",trayIndex:void 0,coveredBy:[]},F[f.foodId]=(F[f.foodId]??0)+1;const se=U[g.slotIndex];se.orderedStrict&&!se.strictOrderBroken&&ni(se)!==g.itemIndex&&(se.strictOrderBroken=!0),se.items[g.itemIndex].fulfilled=!0,j.push({type:"tile_to_customer",tileUid:f.uid,foodId:f.foodId,customerUid:se.uid,customerSlotIndex:g.slotIndex,itemIndex:g.itemIndex,combo:Z,comboBonus:re,isChain:!1,chainStep:0,fromBoard:!0});const fe=To(M);if(M=fe.tiles,fe.newlyUncoveredUids.length>0&&j.push({type:"tiles_uncovered",tileUids:fe.newlyUncoveredUids}),zo(se)===0){const Y=yd(U,L,g.slotIndex,d,S,j);if(_+=Y.completedDelta,D+=Y.scoreDelta,Y.enteredCustomer){const K=n0(M,N,U,L,d,Z,S,F,j,Y.enteredCustomer.uid);Z=K.combo,z=Math.max(z,K.maxComboDelta),q=K.totalChainRescues,J=Math.max(J,q),_+=K.completedDelta,D+=K.scoreDelta}}}else{const re=N.find(fe=>!fe.locked&&fe.tileUid===null);if(!re)return i;Z=0,q=0,re.tileUid=f.uid,M[p]={...M[p],status:"tray",trayIndex:re.index,coveredBy:[]},j.push({type:"tile_to_tray",tileUid:f.uid,foodId:f.foodId,trayIndex:re.index});const se=To(M);M=se.tiles,se.newlyUncoveredUids.length>0&&j.push({type:"tiles_uncovered",tileUids:se.newlyUncoveredUids})}let k="playing",Q;return _>=i.totalCustomerCount?(k="won",Q=qm(S,i.toolsRemaining,i.benchmarkScore,i.config.starThresholds),j.push({type:"game_won",score:Q})):N.filter(se=>!se.locked).every(se=>se.tileUid!==null)&&!Xm(M,N,U,d)&&(k="failed",j.push({type:"game_failed",reason:"tray_full"})),{...i,status:k,tiles:M,traySlots:N,activeCustomers:U,queueCustomers:L,completedCustomerCount:_,combo:Z,maxCombo:z,chainCount:q,maxChainCount:J,score:D,scoreDetails:S,servedCountsByFood:F,undoStack:[...i.undoStack,y],lastEvents:j,elapsedMs:d,finalScore:Q}}function o0(i,a,u,d){if(i.status!=="playing"||i.toolsRemaining[a]<=0)return i;if(a==="undo"){if(i.undoStack.length===0)return i;const p=i.undoStack.slice(0,-1),f=i.undoStack[i.undoStack.length-1],h=f.traySlots.map((y,j)=>({...y,locked:y.locked&&i.traySlots[j].locked})),b=f.activeCustomers.map(y=>y?Kt(y):null),g=na(b,i.elapsedMs);return{...i,status:"playing",tiles:f.tiles.map(ei),traySlots:h,activeCustomers:g.activeCustomers,queueCustomers:f.queueCustomers.map(Kt),completedCustomerCount:f.completedCustomerCount,combo:f.combo,maxCombo:f.maxCombo,chainCount:f.chainCount,maxChainCount:f.maxChainCount,score:f.score,scoreDetails:ta(f.scoreDetails),servedCountsByFood:{...f.servedCountsByFood},toolsRemaining:{...i.toolsRemaining,undo:i.toolsRemaining.undo-1},undoStack:p,lastEvents:[{type:"tool_used",tool:"undo"},...g.events],finalScore:void 0}}if(a==="addTray"){const p=i.traySlots.findIndex(h=>h.locked);if(p<0)return i;const f=i.traySlots.map((h,b)=>b===p?{...h,locked:!1}:{...h});return{...i,traySlots:f,toolsRemaining:{...i.toolsRemaining,addTray:i.toolsRemaining.addTray-1},lastEvents:[{type:"tool_used",tool:"addTray",trayIndex:p}]}}return a==="shuffle"?d!=null&&d.shuffle?d.shuffle(i):i:a==="callNext"&&d!=null&&d.callNext?d.callNext(i,u):i}function Qc(i,a){const u=Math.max(i.elapsedMs,a);if(u===i.elapsedMs&&i.status!=="playing")return i;if(i.status!=="playing")return{...i,elapsedMs:u,lastEvents:[]};const d=na(i.activeCustomers,u);return d.changed?{...i,elapsedMs:u,activeCustomers:d.activeCustomers,lastEvents:d.events}:{...i,elapsedMs:u,lastEvents:[]}}function Fo(i,a,u){switch(a.type){case"START_GAME":return i.status!=="ready"?i:{...i,status:"playing",lastEvents:[]};case"CLICK_TILE":return r0(i,a.tileUid,a.elapsedMs);case"TICK_TIME":return Qc(i,i.elapsedMs+Math.max(0,a.deltaMs));case"SYNC_TIME":return Qc(i,a.elapsedMs);case"USE_TOOL":return o0(i,a.tool,a.targetCustomerUid,u);case"RESET_LEVEL":return Gl(a.level,{initialStatus:"playing",startMs:a.startMs??0})}}function ra(i,a,u,d){const p=Array.from({length:i},(h,b)=>({uid:`preset_${b}`,type:b<a?"delivery":"normal",avatarId:"normal_1",line:"",items:[],enteredAtMs:0})),f=md(p,u,d);return{benchmarkScore:f,starThresholds:hd(f)}}const vd={undo:2,addTray:0,shuffle:0,callNext:0},$c=ra(15,0,30,vd),kd={undo:2,addTray:1,shuffle:0,callNext:0},Hc=ra(20,0,40,kd),bd={undo:2,addTray:1,shuffle:0,callNext:0},Vc=ra(22,2,47,bd),wd=[{week:1,title:"第1周：初出茅庐",subtitle:"小三轮试摊 · 5格空盘全开教学",phase:"novice",baseTrayCount:5,maxTrayCount:5,activeCustomerSlots:2,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha"],unlockFoods:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha"],targetTileCount:30,layerCount:3,tools:vd,benchmarkScore:$c.benchmarkScore,starThresholds:$c.starThresholds,seed:1011,implemented:!0},{week:2,title:"第2周：熟客回头",subtitle:"解锁临时加盘 · 三层错位翻找",phase:"novice",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:2,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi"],unlockFoods:["zhajiliu","jianbingguozi"],targetTileCount:40,layerCount:4,tools:kd,benchmarkScore:Hc.benchmarkScore,starThresholds:Hc.starThresholds,seed:2022,implemented:!0},{week:3,title:"第3周：外卖爆单",subtitle:"赶时间外卖小哥登场 · 18秒准时彩蛋",phase:"novice",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:2,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen"],unlockFoods:["xiaolongxia","bingfen"],targetTileCount:47,layerCount:5,specialCustomers:{delivery:2},tools:bd,benchmarkScore:Vc.benchmarkScore,starThresholds:Vc.starThresholds,seed:3033,implemented:!0}],l0=wd;function Mo(i){return l0.find(a=>a.week===i)}function i0(i){const a=i.tiles.map(p=>p.status==="board"?"1":"0").join(""),u=[];for(const p of i.traySlots){if(p.tileUid===null)continue;const f=i.tiles.find(h=>h.uid===p.tileUid);f&&u.push(f.foodId)}u.sort();const d=i.activeCustomers.map(p=>{if(!p)return"_";const f=p.items.filter(h=>!h.fulfilled).map(h=>h.foodId).sort().join(",");return`${p.uid}:${f}`}).join(";");return`${a}|${u.join(",")}|${d}|${i.queueCustomers.length}`}function jd(i,a){let u=0;for(const d of i.tiles)d.status==="board"&&d.coveredBy.length===1&&d.coveredBy[0]===a&&(u+=1);return u}function s0(i,a){var p;const u=i.tiles.find(f=>f.uid===a);if(!u)return-1e3;let d=0;for(const f of i.tiles)if(f.status==="board"&&f.coveredBy.length===1&&f.coveredBy[0]===a){const h=Dn(i.activeCustomers,f.foodId,i.elapsedMs);if(h){const b=zo(h.customer);d+=b===1?120:65}else(p=i.queueCustomers[0])!=null&&p.items.some(b=>b.foodId===f.foodId)&&(d+=20)}for(let f=0;f<Math.min(3,i.queueCustomers.length);f+=1)if(i.queueCustomers[f].items.some(b=>b.foodId===u.foodId)){d+=f===0?45:f===1?25:10;break}return d+=jd(i,a)*12,d+=u.layer*2,d}function a0(i,a){const u=i.tiles.find(h=>h.uid===a);if(!u)return-1e3;const d=Dn(i.activeCustomers,u.foodId,i.elapsedMs);if(!d)return-1e3;let p=100;if(zo(d.customer)===1){p+=200;const h=i.queueCustomers[0];if(h)for(const b of i.traySlots){if(!b.tileUid)continue;const g=i.tiles.find(y=>y.uid===b.tileUid);g&&h.items.some(y=>y.foodId===g.foodId)&&(p+=50)}}return d.customer.type==="delivery"&&!d.customer.bonusExpired&&(p+=30),p+=jd(i,a)*8,p+=u.layer,p}function u0(i,a={}){const u=a.maxNodes??25e3,d=a.stepTimeMs??0,p=a.minPeakTray??0,f=a.minChainRescues??0,h=i.tiles.reduce((L,S)=>Math.max(L,S.layer),0),b=Gl(i,{initialStatus:"playing",startMs:0}),g=new Set;let y=0,j=null;const M=(L,S,F)=>{if(L.status==="won")return F.peakTrayUsed>=p&&F.totalChainRescues>=f?{moves:S,state:L,metrics:F}:(j||(j={moves:S,state:L,metrics:F}),null);if(L.status!=="playing"||y>=u)return null;const Z=i0(L);if(g.has(Z))return null;g.add(Z),y+=1;const z=e0(L);if(z.length===0)return null;const q=[],J=[];for(const k of z)Dn(L.activeCustomers,k.foodId,L.elapsedMs)?q.push({uid:k.uid,priority:a0(L,k.uid)}):J.push({uid:k.uid,priority:s0(L,k.uid)});q.sort((k,Q)=>Q.priority-k.priority||k.uid.localeCompare(Q.uid)),J.sort((k,Q)=>Q.priority-k.priority||k.uid.localeCompare(Q.uid));const _=q.length>0&&j===null?[...q,...J]:[...J,...q],D=j===null?_:_.slice(0,Math.min(_.length,4));for(const k of D){const Q=Fo(L,{type:"CLICK_TILE",tileUid:k.uid,elapsedMs:L.elapsedMs+d});if(Q===L||Q.status==="failed")continue;const re=Jm(Q.traySlots),se={peakTrayUsed:Math.max(F.peakTrayUsed,re),totalChainRescues:F.totalChainRescues+Q.chainCount,maxSingleChain:Math.max(F.maxSingleChain,Q.chainCount)},fe=M(Q,[...S,k.uid],se);if(fe)return fe;if(y>=u)break}return null},U=M(b,[],{peakTrayUsed:0,totalChainRescues:0,maxSingleChain:0})??j;return U?{solved:!0,moves:U.moves,totalTiles:i.tiles.length,layerCount:h,baseTrayCount:i.config.baseTrayCount,peakTrayUsed:U.metrics.peakTrayUsed,totalChainRescues:U.metrics.totalChainRescues,maxSingleChain:U.metrics.maxSingleChain,maxCombo:U.state.maxCombo,finalScore:U.state.finalScore??null,nodesExplored:y}:{solved:!1,moves:[],totalTiles:i.tiles.length,layerCount:h,baseTrayCount:i.config.baseTrayCount,peakTrayUsed:0,totalChainRescues:0,maxSingleChain:0,maxCombo:0,finalScore:null,nodesExplored:y}}const $s=["老板来份夜宵，香迷糊了！","加班刚下班，急需一口热乎的！","别问，问就是碳水配冰饮最快乐！","刚跑完五公里，奖励自己一顿！","多加点辣和孜然，谢谢老板！","闻着味儿就一路寻过来了~","今晚减什么肥，明天再说！","帮我做快点儿，朋友在路边等呢！","这一口下去，灵魂都归位啦！","老板手艺越来越稳了，再点两样！","吹着晚风吃夜宵，神仙日子！"],qc=["老板快点！这单超时要扣钱啦！","哥们儿救急，电梯口还停着车呢！"],Yc=["normal_1","normal_2","normal_3","normal_4"];function c0(i){let a=i>>>0;return()=>{a=a+1831565813>>>0;let u=Math.imul(a^a>>>15,1|a);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296}}function Zc(i,a){for(let u=i.length-1;u>0;u-=1){const d=Math.floor(a()*(u+1)),p=i[u];i[u]=i[d],i[d]=p}return i}function d0(i){const a={},u={},d=new Set;for(const h of i.tiles)a[h.foodId]=(a[h.foodId]??0)+1,d.add(h.foodId);for(const h of i.customers)for(const b of h.items)u[b.foodId]=(u[b.foodId]??0)+1,d.add(b.foodId);const p={};let f=!0;for(const h of d){const b=(a[h]??0)-(u[h]??0);b!==0&&(f=!1,p[h]=b)}return{balanced:f,boardCounts:a,orderCounts:u,diffs:p}}function lr(i,a,u){const d=[];for(const p of i){const f=Math.round((a()*20-10)*10)/10;let h=p.x,b=p.y;for(let g=0;g<8;g+=1){const y=Math.round((p.x+(a()*2-1)*u)*10)/10,j=Math.round((p.y+(a()*2-1)*u)*10)/10,M=Math.max(12,Math.min(88,y)),N=Math.max(14,Math.min(86,j));if(!d.some(L=>L.layer===p.layer&&_m({x:L.x,y:L.y},{x:M,y:N},dd+.2))){h=M,b=N;break}}d.push({x:h,y:b,layer:p.layer,rotation:f})}return d}function f0(i,a,u){const d=[];if(i===30&&a===3){const f=[[17,24],[39,24],[61,24],[83,24],[17,50],[39,50],[61,50],[83,50],[17,76],[39,76],[61,76],[83,76]],h=[[28,30],[50,30],[72,30],[18,50],[39.3,50],[60.7,50],[82,50],[28,70],[50,70],[72,70]],b=[[20,39],[40,39],[60,39],[80,39],[20,61],[40,61],[60,61],[80,61]];for(const[g,y]of f)d.push({x:g,y,layer:1});for(const[g,y]of h)d.push({x:g,y,layer:2});for(const[g,y]of b)d.push({x:g,y,layer:3});return lr(d,u,.65)}if(i===40&&a===4){const f=[[17,22],[39,22],[61,22],[83,22],[17,50],[39,50],[61,50],[83,50],[17,78],[39,78],[61,78],[83,78]],h=[[20,29],[40,29],[60,29],[80,29],[28,50],[50,50],[72,50],[20,71],[40,71],[60,71],[80,71]],b=[[28,32],[50,32],[72,32],[19,50],[39.7,50],[60.3,50],[81,50],[28,68],[50,68],[72,68]],g=[[39,31.5],[61,31.5],[28,50],[50,50],[72,50],[39,68.5],[61,68.5]];for(const[y,j]of f)d.push({x:y,y:j,layer:1});for(const[y,j]of h)d.push({x:y,y:j,layer:2});for(const[y,j]of b)d.push({x:y,y:j,layer:3});for(const[y,j]of g)d.push({x:y,y:j,layer:4});return lr(d,u,.4)}if(i===47&&a===5){const f=[[17,22],[39,22],[61,22],[83,22],[17,50],[39,50],[61,50],[83,50],[17,78],[39,78],[61,78],[83,78]],h=[[20,28],[40,28],[60,28],[80,28],[28,50],[50,50],[72,50],[20,72],[40,72],[60,72],[80,72]],b=[[28,31],[50,31],[72,31],[19,50],[39.7,50],[60.3,50],[81,50],[28,69],[50,69],[72,69]],g=[[29,31],[50,31],[71,31],[39,50],[61,50],[29,69],[50,69],[71,69]],y=[[30,38],[50,38],[70,38],[30,62],[50,62],[70,62]];for(const[j,M]of f)d.push({x:j,y:M,layer:1});for(const[j,M]of h)d.push({x:j,y:M,layer:2});for(const[j,M]of b)d.push({x:j,y:M,layer:3});for(const[j,M]of g)d.push({x:j,y:M,layer:4});for(const[j,M]of y)d.push({x:j,y:M,layer:5});return lr(d,u,.35)}if(i===18&&a===2){const f=[[27,28],[50,28],[73,28],[16,50],[38.7,50],[61.3,50],[84,50],[27,72],[50,72],[73,72]],h=[[20,39],[40,39],[60,39],[80,39],[20,61],[40,61],[60,61],[80,61]];for(const[b,g]of f)d.push({x:b,y:g,layer:1});for(const[b,g]of h)d.push({x:b,y:g,layer:2});return lr(d,u,.8)}if(i===24&&a===3){const f=[[27,28],[50,28],[73,28],[16,50],[38.7,50],[61.3,50],[84,50],[27,72],[50,72],[73,72]],h=[[20,39],[40,39],[60,39],[80,39],[20,61],[40,61],[60,61],[80,61]],b=[[30,36.5],[50,36.5],[70,36.5],[30,63.5],[50,63.5],[70,63.5]];for(const[g,y]of f)d.push({x:g,y,layer:1});for(const[g,y]of h)d.push({x:g,y,layer:2});for(const[g,y]of b)d.push({x:g,y,layer:3});return lr(d,u,.65)}if(i===28&&a===3){const f=[[18,26],[39.3,26],[60.7,26],[82,26],[18,50],[39.3,50],[60.7,50],[82,50],[18,74],[39.3,74],[60.7,74],[82,74]],h=[[28.7,31],[50,31],[71.3,31],[28.7,50],[50,50],[71.3,50],[28.7,69],[50,69],[71.3,69]],b=[[39.3,32],[60.7,32],[27,50],[50,50],[73,50],[39.3,68],[60.7,68]];for(const[g,y]of f)d.push({x:g,y,layer:1});for(const[g,y]of h)d.push({x:g,y,layer:2});for(const[g,y]of b)d.push({x:g,y,layer:3});return lr(d,u,.35)}let p=i;for(let f=1;f<=a;f+=1){const h=a-f+1,b=f===a?p:Math.max(1,Math.ceil(p/h+.5));p-=b;const g=Math.min(4,Math.max(2,Math.ceil(Math.sqrt(b*1.25)))),y=Math.ceil(b/g),j=f%2===0?4.5:f%3===0?-3.5:0;for(let M=0;M<b;M+=1){const N=Math.floor(M/g),U=M%g,L=N===y-1?b-N*g:g,S=Math.min(66,(L-1)*21),F=Math.min(54,(y-1)*20),Z=L===1?50:50-S/2+S/(L-1)*U,z=y===1?50:50-F/2+F/(y-1)*N;d.push({x:Math.max(14,Math.min(86,Z+j)),y:Math.max(16,Math.min(84,z+(j!==0?j*.5:0))),layer:f})}}return lr(d,u,.4)}function p0(i,a,u){var L;const d=i.foodPool&&i.foodPool.length>0?[...i.foodPool]:[...Ks.slice(0,6)],p=[];if(i.week===1){const S=Math.floor(a/2);for(let F=0;F<S;F+=1)p.push(2);a%2===1&&p.length>0&&(p[p.length-1]+=1)}else if(i.week===2){const S=Math.floor(a/2);for(let F=0;F<S;F+=1)p.push(2);a%2===1&&p.length>0&&(p[p.length-1]+=1)}else if(i.week===3&&a===47)for(let S=0;S<22;S+=1)p.push(S===6||S===13||S===19?3:2);else if(i.week===3&&a===28)for(let S=0;S<13;S+=1)p.push(S===5||S===10?3:2);else{let S=a;for(;S>0;)S===3?(p.push(3),S=0):S>=5&&i.week>=3&&u()<.2?(p.push(3),S-=3):(p.push(Math.min(2,S)),S-=Math.min(2,S))}const f=Math.floor(a/d.length),h=a%d.length,b=new Map;for(let S=0;S<d.length;S+=1){const F=S>=d.length-h?1:0;b.set(d[S],f+F)}const g=((L=i.specialCustomers)==null?void 0:L.delivery)??0,y=new Set;if(g>0){const S=[Math.max(2,Math.floor(p.length*.24)),Math.max(4,Math.floor(p.length*.62)),Math.max(3,Math.floor(p.length*.42)),Math.max(5,Math.floor(p.length*.8)),1];for(const F of S){if(y.size>=g)break;F<p.length&&p[F]===2&&y.add(F)}for(let F=0;F<p.length&&y.size<g;F+=1)p[F]===2&&y.add(F)}const j=[];let M="",N=Math.floor(u()*$s.length),U=0;for(let S=0;S<p.length;S+=1){const F=p[S],Z=[];for(let _=0;_<F;_+=1){const D=[...b.entries()].filter(([Y,K])=>K>0&&!Z.includes(Y)).sort((Y,K)=>K[1]-Y[1]||u()-.5),k=[...b.entries()].filter(([,Y])=>Y>0).sort((Y,K)=>K[1]-Y[1]),Q=D.length>0?D:k,re=Q[0][1],se=Q.filter(([,Y])=>Y>=re-1),fe=se[Math.floor(u()*se.length)][0];Z.push(fe),b.set(fe,(b.get(fe)??1)-1)}if([...Z].sort().join("+")===M&&S<p.length-1&&Z.length>0){const _=[...b.entries()].find(([D,k])=>k>0&&!Z.includes(D));if(_){const D=Z[Z.length-1];b.set(D,(b.get(D)??0)+1),b.set(_[0],_[1]-1),Z[Z.length-1]=_[0]}}M=[...Z].sort().join("+");const q=y.has(S),J=`w${i.week}_c${S+1}`;q?(j.push({uid:J,type:"delivery",avatarId:"delivery_1",displayName:"外卖小哥",line:qc[U%qc.length],items:Z.map(_=>({foodId:_,fulfilled:!1})),bonusTimerSec:Am,bonusExpired:!1,enteredAtMs:0}),U+=1):(j.push({uid:J,type:"normal",avatarId:Yc[S%Yc.length],line:$s[N%$s.length],items:Z.map(_=>({foodId:_,fulfilled:!1})),enteredAtMs:0}),N+=1)}return j}function m0(i,a,u,d){const p=i.map((_,D)=>({uid:`w${u.week}_t${D+1}`,foodId:"yangrouchuan",x:_.x,y:_.y,layer:_.layer,rotation:_.rotation,coveredBy:[],status:"board"})),{tiles:f}=To(p),h=zm(f),b=f.map((_,D)=>({idx:D,depth:h.get(_.uid)??0,layer:_.layer,tie:d()})).sort((_,D)=>_.depth-D.depth||D.layer-_.layer||_.tie-D.tie).map(_=>_.idx),g=Math.max(1,a.length-1),y=[];a.forEach((_,D)=>{const k=D/g;for(const Q of _.items){const re=u.week===1?.28:.36;y.push({foodId:Q.foodId,customerIdx:D,waveScore:k+(d()-.5)*re})}}),y.sort((_,D)=>_.waveScore-D.waveScore);const j=f.map((_,D)=>_.coveredBy.length===0?D:-1).filter(_=>_>=0),M=new Map;b.forEach((_,D)=>{M.set(_,D)});const N=[];for(const _ of j){const D=M.get(_);D!==void 0&&D<y.length&&N.push(D)}Zc(N,d);const U=N.filter(_=>y[_].customerIdx<u.activeCustomerSlots),L=u.week===1?2:1,S=Math.max(0,U.length-L),F=u.week===1?Math.min(S,Math.max(2,Math.floor(j.length*.55))):Math.min(S,Math.max(3,Math.floor(j.length*.72))),Z=new Set(N),z=[];for(let _=0;_<y.length;_+=1){if(Z.has(_))continue;const D=y[_].customerIdx;D>=u.activeCustomerSlots&&D<=u.activeCustomerSlots+3&&z.push(_)}Zc(z,d);let q=0;for(const _ of U){if(q>=F||z.length===0)break;const D=z.pop(),k=y[_];y[_]=y[D],y[D]=k,q+=1}const J=f.map(_=>({..._,coveredBy:[..._.coveredBy]}));for(let _=0;_<b.length;_+=1){const D=b[_];J[D].foodId=y[_].foodId}return To(J).tiles}function h0(i){const a=i.targetTileCount??18,u=i.layerCount??2,d=i.week===1||i.week===2?2:3,p=i.baseTrayCount,f=i.week===1?1:2;let h=null;const b=120;for(let g=0;g<b;g+=1){const y=i.seed+g*997>>>0,j=c0(y),M=p0(i,a,j),N=f0(a,u,j),U=m0(N,M,i,j),L=i.benchmarkScore??md(M,U.length,i.tools),S=hd(L),F={config:{...i,tools:{...i.tools},benchmarkScore:L,starThresholds:S},tiles:U,customers:M,benchmarkScore:L,starThresholds:S};if(!d0(F).balanced)continue;const z=u0(F,{maxNodes:2e4});if(z.solved&&z.peakTrayUsed<=p){if(z.peakTrayUsed>=d&&z.totalChainRescues>=f)return F;const q=z.peakTrayUsed*10+z.totalChainRescues*15+z.maxSingleChain*8;(!h||q>h.funScore)&&(h={level:F,funScore:q})}}if(h)return h.level;throw new Error(`无法为第 ${i.week} 周（seed=${i.seed}）在限定重试次数内生成零道具可解关卡`)}function x0(i){const a=Mo(i);if(!a)throw new Error(`未找到第 ${i} 周的关卡配置`);return h0(a)}const Te="#3A2318",g0=`
@keyframes nm-avatar-urgent {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-4.5deg); }
  75% { transform: rotate(4.5deg); }
}
@keyframes nm-avatar-happy {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-2px) scale(1.04); }
}
.nm-avatar-urgent {
  animation: nm-avatar-urgent 0.72s ease-in-out infinite;
}
.nm-avatar-happy {
  animation: nm-avatar-happy 1.2s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .nm-avatar-urgent,
  .nm-avatar-happy { animation: none; }
}
`;let Gc=!1;function y0(){if(Gc||typeof document>"u"||(Gc=!0,document.getElementById("nm-customer-avatar-styles")))return;const i=document.createElement("style");i.id="nm-customer-avatar-styles",i.textContent=g0,document.head.appendChild(i)}function v0(i){if(!i)return 0;const a=i.match(/([1-4])$/);if(a)return Number(a[1])-1;let u=0;for(let d=0;d<i.length;d++)u=u*31+i.charCodeAt(d)>>>0;return u%4}const k0={normal:"夜宵食客",delivery:"赶时间外卖小哥",foodie:"深夜大胃王",blogger:"探店美食博主",drunk:"微醺拼单大哥"};function Hs({mood:i,mustache:a=!1}){return o.jsxs("g",{strokeLinecap:"round",strokeLinejoin:"round",children:[o.jsx("ellipse",{cx:"33",cy:"60",rx:"5",ry:"3",fill:"#FF7A8A",opacity:i==="happy"?.72:.42}),o.jsx("ellipse",{cx:"67",cy:"60",rx:"5",ry:"3",fill:"#FF7A8A",opacity:i==="happy"?.72:.42}),i==="waiting"&&o.jsxs("g",{children:[o.jsx("circle",{cx:"40",cy:"54",r:"3.4",fill:Te}),o.jsx("circle",{cx:"60",cy:"54",r:"3.4",fill:Te}),o.jsx("circle",{cx:"38.8",cy:"52.8",r:"1.2",fill:"#FFF"}),o.jsx("circle",{cx:"58.8",cy:"52.8",r:"1.2",fill:"#FFF"}),o.jsx("path",{d:"M45 66 Q50 70.5 55 66",stroke:Te,strokeWidth:"2.6",fill:"none"})]}),i==="happy"&&o.jsxs("g",{children:[o.jsx("path",{d:"M34.5 55 Q40 48.5 45.5 55",stroke:Te,strokeWidth:"3.2",fill:"none"}),o.jsx("path",{d:"M54.5 55 Q60 48.5 65.5 55",stroke:Te,strokeWidth:"3.2",fill:"none"}),o.jsx("path",{d:"M41.5 64 Q50 76 58.5 64 Z",fill:"#E85A5A",stroke:Te,strokeWidth:"2.2"})]}),i==="urgent"&&o.jsxs("g",{children:[o.jsx("path",{d:"M33 48 L45 44 M67 48 L55 44",stroke:Te,strokeWidth:"2.8",fill:"none"}),o.jsx("circle",{cx:"40",cy:"54.5",r:"4",fill:"#FFF",stroke:Te,strokeWidth:"2"}),o.jsx("circle",{cx:"60",cy:"54.5",r:"4",fill:"#FFF",stroke:Te,strokeWidth:"2"}),o.jsx("circle",{cx:"40.5",cy:"54.5",r:"1.8",fill:Te}),o.jsx("circle",{cx:"59.5",cy:"54.5",r:"1.8",fill:Te}),o.jsx("path",{d:"M43 68 Q46.5 64 50 67.5 Q53.5 71 57 66",stroke:Te,strokeWidth:"2.6",fill:"none"})]}),a&&o.jsx("path",{d:"M42 63 Q46 59 50 62 Q54 59 58 63 Q54 64.5 50 63 Q46 64.5 42 63 Z",fill:Te,opacity:"0.78"})]})}function Cd({type:i,avatarId:a,mood:u="waiting",size:d=56,className:p="",style:f,label:h}){y0();const g=`nm-av-clip-${R.useId().replace(/[^a-zA-Z0-9_-]/g,"")}`,y=i==="normal"?rd[v0(a)]:i==="delivery"?od:void 0,j=u==="urgent"?"#FF5B6B":u==="happy"?"#5CE69A":i==="delivery"?"#FFD026":"#FFF8EB",M=u==="urgent"?"nm-avatar-urgent":u==="happy"?"nm-avatar-happy":"",N=i==="foodie"?"#E86F51":i==="blogger"?"#D85B83":"#5D82B0",U={width:d,height:d,display:"inline-flex",alignItems:"center",justifyContent:"center",position:"relative",flexShrink:0,...f},L=u==="happy"?"brightness(1.07) saturate(1.12)":u==="urgent"?"contrast(1.06) saturate(1.08)":void 0;return o.jsx("div",{role:"img","aria-label":h??k0[i],"data-customer-type":i,"data-avatar-id":a,"data-customer-mood":u,className:`${M} ${p}`.trim(),style:U,children:o.jsxs("svg",{width:d,height:d,viewBox:"0 0 100 100",overflow:"visible","aria-hidden":"true",style:{display:"block",filter:u==="urgent"?"drop-shadow(0 0 7px rgba(255, 91, 107, 0.55)) drop-shadow(0 4px 8px rgba(7, 10, 22, 0.48))":u==="happy"?"drop-shadow(0 0 7px rgba(92, 230, 154, 0.5)) drop-shadow(0 4px 8px rgba(7, 10, 22, 0.45))":"drop-shadow(0 4px 8px rgba(7, 10, 22, 0.45))"},children:[o.jsx("defs",{children:o.jsx("clipPath",{id:g,children:o.jsx("circle",{cx:"50",cy:"50",r:"42"})})}),o.jsx("circle",{cx:"50",cy:"50",r:"45.5",fill:j}),o.jsx("circle",{cx:"50",cy:"50",r:"42",fill:y?"#2B3152":N}),o.jsxs("g",{clipPath:`url(#${g})`,children:[y?o.jsx("image",{href:y,x:"7",y:"7",width:"86",height:"86",preserveAspectRatio:"xMidYMid slice",style:{filter:L}}):o.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[i==="foodie"&&o.jsxs("g",{children:[o.jsx("path",{d:"M14 95 Q50 72 86 95 Z",fill:"#E86F51",stroke:Te,strokeWidth:"2.8"}),o.jsx("circle",{cx:"50",cy:"55",r:"25",fill:"#FFDCBD",stroke:Te,strokeWidth:"2.8"}),o.jsx("path",{d:"M25 46 C26 25 74 25 75 46 Z",fill:"#3D2622",stroke:Te,strokeWidth:"2.6"}),o.jsx("path",{d:"M24 38 Q50 31 76 38 L76 45 Q50 38 24 45 Z",fill:"#D9362B",stroke:Te,strokeWidth:"2"}),o.jsx(Hs,{mood:u})]}),i==="blogger"&&o.jsxs("g",{children:[o.jsx("path",{d:"M20 95 Q50 73 80 95 Z",fill:"#F26B9A",stroke:Te,strokeWidth:"2.8"}),o.jsx("circle",{cx:"50",cy:"56",r:"23",fill:"#FFE7D4",stroke:Te,strokeWidth:"2.8"}),o.jsx("path",{d:"M25 50 C25 27 75 27 75 50 C68 38 32 38 25 50 Z",fill:"#4A2C32",stroke:Te,strokeWidth:"2.6"}),o.jsx("ellipse",{cx:"48",cy:"27",rx:"23",ry:"10",transform:"rotate(-10 48 27)",fill:"#E04365",stroke:Te,strokeWidth:"2.6"}),o.jsx(Hs,{mood:u})]}),i==="drunk"&&o.jsxs("g",{children:[o.jsx("path",{d:"M18 95 Q50 73 82 95 Z",fill:"#DDE6F2",stroke:Te,strokeWidth:"2.8"}),o.jsx("path",{d:"M47 80 L53 80 L58 95 L44 95 Z",fill:"#D9453B",stroke:Te,strokeWidth:"2"}),o.jsx("circle",{cx:"50",cy:"54",r:"24",fill:"#F8CCB0",stroke:Te,strokeWidth:"2.8"}),o.jsx("path",{d:"M26 48 C27 25 73 25 74 48 C65 37 35 37 26 48 Z",fill:"#3B3135",stroke:Te,strokeWidth:"2.6"}),o.jsx(Hs,{mood:u,mustache:!0})]})]}),u==="urgent"&&o.jsx("rect",{x:"8",y:"8",width:"84",height:"84",fill:"rgba(255, 70, 88, 0.14)"}),u==="happy"&&o.jsx("rect",{x:"8",y:"8",width:"84",height:"84",fill:"rgba(255, 224, 110, 0.1)"})]}),o.jsx("circle",{cx:"50",cy:"50",r:"42.4",fill:"none",stroke:Te,strokeWidth:"2.6"}),o.jsx("circle",{cx:"50",cy:"50",r:"46",fill:"none",stroke:j,strokeWidth:"3.6"}),i==="delivery"&&o.jsxs("g",{transform:"translate(82, 18)",children:[o.jsx("circle",{r:"11.5",fill:"#FFD026",stroke:Te,strokeWidth:"2.2"}),o.jsx("path",{d:"M1.2 -6.2 L-4.2 1 L0.6 1 L-1.6 6.8 L4.8 -1 L0 -1 Z",fill:"#D9362B"})]}),u==="happy"&&o.jsxs("g",{children:[o.jsxs("g",{transform:"translate(80, 80)",children:[o.jsx("circle",{r:"11.5",fill:"#5CE69A",stroke:Te,strokeWidth:"2.2"}),o.jsx("path",{d:"M0 -5.6 L1.7 -1.7 L5.8 -1.2 L2.8 1.6 L3.6 5.6 L0 3.5 L-3.6 5.6 L-2.8 1.6 L-5.8 -1.2 L-1.7 -1.7 Z",fill:"#FFFDF2"})]}),o.jsx("path",{d:"M17 18 L19.2 12 L21.4 18 L27 20.2 L21.4 22.4 L19.2 28 L17 22.4 L11 20.2 Z",fill:"#FFD54F",stroke:Te,strokeWidth:"1.4"})]}),u==="urgent"&&o.jsxs("g",{children:[o.jsx("path",{d:"M18 16 C23 23 24 28 19 31 C14 28 14 23 18 16 Z",fill:"#63D2FF",stroke:"#1E6091",strokeWidth:"2"}),o.jsxs("g",{transform:"translate(80, 80)",children:[o.jsx("circle",{r:"11.5",fill:"#FF5B6B",stroke:Te,strokeWidth:"2.2"}),o.jsx("rect",{x:"-2",y:"-6",width:"4",height:"7.2",rx:"1.8",fill:"#FFFFFF"}),o.jsx("circle",{cx:"0",cy:"4.4",r:"2.2",fill:"#FFFFFF"})]})]})]})})}const b0=`
.nm-fly-layer {
  position: fixed;
  inset: 0;
  z-index: 45;
  pointer-events: none;
  overflow: hidden;
}

.nm-fly-item {
  position: fixed;
  left: 0;
  top: 0;
  will-change: transform, opacity;
  pointer-events: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.nm-fly-item--chain::after {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 224, 130, 0.72) 0%, rgba(77, 208, 225, 0.35) 52%, transparent 74%);
  z-index: -1;
  filter: blur(2px);
}

.nm-fly-toast {
  position: fixed;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  white-space: nowrap;
  pointer-events: none;
  text-align: center;
  animation: nm-toast-float var(--nm-toast-dur, 960ms) cubic-bezier(0.2, 0.9, 0.25, 1) forwards;
}

.nm-fly-toast-main {
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: 0.4px;
  padding: 2px 9px;
  border-radius: 999px;
}

.nm-fly-toast-sub {
  font-size: 11px;
  font-weight: 800;
  color: #fff6dc;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.85);
}

.nm-fly-toast--score .nm-fly-toast-main {
  font-size: 18px;
  color: #ffe082;
  text-shadow: 0 2px 0 #5b2e0c, 0 4px 12px rgba(0, 0, 0, 0.65);
}

.nm-fly-toast--combo .nm-fly-toast-main {
  font-size: 15px;
  color: #7df3b3;
  background: rgba(14, 24, 28, 0.68);
  border: 1px solid rgba(92, 230, 154, 0.52);
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
}

.nm-fly-toast--chain .nm-fly-toast-main {
  font-size: 20px;
  color: #fff9e6;
  background: linear-gradient(135deg, #ff7b54 0%, #ff5e7e 52%, #ffd54f 100%);
  border: 2px solid #fff6d6;
  box-shadow: 0 0 20px rgba(255, 183, 77, 0.78), 0 6px 14px rgba(0, 0, 0, 0.45);
  text-shadow: 0 2px 0 rgba(90, 26, 20, 0.85);
}

.nm-fly-toast--special .nm-fly-toast-main {
  font-size: 16px;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082 0%, #ffb74d 100%);
  border: 1.5px solid #fff9e6;
  box-shadow: 0 0 16px rgba(255, 213, 79, 0.7), 0 4px 10px rgba(0, 0, 0, 0.4);
}

.nm-fly-toast--unlock .nm-fly-toast-main {
  font-size: 15px;
  color: #e6fbff;
  background: linear-gradient(135deg, #2196f3 0%, #4dd0e1 100%);
  border: 1.5px solid #ffffff;
  box-shadow: 0 0 16px rgba(77, 208, 225, 0.75);
}

.nm-fly-toast--info .nm-fly-toast-main {
  font-size: 13px;
  color: #fff0d1;
  background: rgba(20, 24, 43, 0.86);
  border: 1px solid rgba(255, 183, 77, 0.42);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
}

@keyframes nm-toast-float {
  0% {
    opacity: 0;
    transform: translate(-50%, -25%) scale(0.55);
  }
  16% {
    opacity: 1;
    transform: translate(-50%, -68%) scale(1.16);
  }
  30% {
    opacity: 1;
    transform: translate(-50%, -82%) scale(1);
  }
  76% {
    opacity: 1;
    transform: translate(-50%, -115%) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -148%) scale(0.92);
  }
}

.nm-fly-burst {
  position: fixed;
  width: 0;
  height: 0;
  pointer-events: none;
}

.nm-fly-spark {
  position: absolute;
  left: 0;
  top: 0;
  border-radius: 50%;
  pointer-events: none;
  animation: nm-spark-pop 420ms cubic-bezier(0.18, 0.85, 0.25, 1) forwards;
}

@keyframes nm-spark-pop {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) translate3d(0, 0, 0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) translate3d(var(--nm-sx), var(--nm-sy), 0) scale(0.2);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nm-fly-toast {
    animation-duration: 300ms !important;
  }
  .nm-fly-spark {
    display: none;
  }
}
`;function w0({flight:i,onFinished:a}){const u=R.useRef(null),d=R.useRef(i.onLand);d.current=i.onLand;const p=R.useRef(a);return p.current=a,R.useEffect(()=>{var D;const f=u.current;if(!f)return;if(typeof window<"u"&&((D=window.matchMedia)==null?void 0:D.call(window,"(prefers-reduced-motion: reduce)").matches)||typeof f.animate!="function"){const k=window.setTimeout(()=>{var Q;(Q=d.current)==null||Q.call(d),p.current(i.id)},40);return()=>window.clearTimeout(k)}const{from:b,to:g,size:y,durationMs:j,arcHeight:M,startRotation:N}=i,U=y/2,L=(b.x+g.x)/2,S=Math.min(b.y,g.y)-M,F=[],Z=8;for(let k=0;k<=Z;k+=1){const Q=k/Z,re=1-Q,se=re*re*b.x+2*re*Q*L+Q*Q*g.x-U,fe=re*re*b.y+2*re*Q*S+Q*Q*g.y-U,Y=Q<.28?.96+Q/.28*.22:1.18-(Q-.28)/.72*.36,K=N*(1-Q),ze=Q>.88?1-(Q-.88)/.12*.18:1;F.push({transform:`translate3d(${se.toFixed(1)}px, ${fe.toFixed(1)}px, 0) scale(${Y.toFixed(3)}) rotate(${K.toFixed(1)}deg)`,opacity:ze,offset:Q})}const z=f.animate(F,{duration:j,easing:"cubic-bezier(0.24, 0.72, 0.32, 1)",fill:"forwards"});let q=!1;const J=()=>{var k;q||(q=!0,(k=d.current)==null||k.call(d),p.current(i.id))};z.onfinish=J;const _=window.setTimeout(J,j+60);return()=>{window.clearTimeout(_),z.cancel()}},[i]),o.jsx("div",{ref:u,"data-flying-food-id":i.foodId,className:`nm-fly-item ${i.isChain?"nm-fly-item--chain":""}`,style:{width:i.size,height:i.size,transform:`translate3d(${i.from.x-i.size/2}px, ${i.from.y-i.size/2}px, 0)`},children:o.jsx(Ot,{foodId:i.foodId,size:i.size,compact:!0})})}const j0=R.forwardRef(function(a,u){const[d,p]=R.useState([]),[f,h]=R.useState([]),[b,g]=R.useState([]),y=R.useRef(1),j=R.useRef(new Set),M=R.useRef(!0),N=R.useCallback((z,q)=>{const J=window.setTimeout(()=>{j.current.delete(J),M.current&&z()},q);return j.current.add(J),J},[]);R.useEffect(()=>(M.current=!0,()=>{M.current=!1;for(const z of j.current)window.clearTimeout(z);j.current.clear()}),[]);const U=R.useCallback(z=>{p(q=>q.filter(J=>J.id!==z))},[]),L=R.useCallback(z=>{const q=()=>{var k;if(!M.current)return;(k=z.onStart)==null||k.call(z);const J=Math.hypot(z.to.x-z.from.x,z.to.y-z.from.y),D={id:y.current++,foodId:z.foodId,from:z.from,to:z.to,size:z.size??54,durationMs:z.durationMs??205,arcHeight:z.arcHeight??Math.min(92,Math.max(38,J*.24)),startRotation:z.startRotation??0,isChain:!!z.isChain,onLand:z.onLand};p(Q=>[...Q,D])};z.delayMs&&z.delayMs>0?N(q,z.delayMs):q()},[N]),S=R.useCallback(z=>{const q=()=>{var Y;if(!M.current)return;const J=y.current++,_=z.durationMs??960,D=typeof document<"u"?(Y=document.querySelector(".nm-stage"))==null?void 0:Y.getBoundingClientRect():void 0,k=D?D.left:0,Q=D?D.right:typeof window<"u"?window.innerWidth:390,re=Math.min(96,Math.max(66,Math.round(z.text.length*8.5+14))),se=Math.max(k+re,Math.min(Q-re,z.x)),fe={id:J,text:z.text,subText:z.subText,x:se,y:z.y,tone:z.tone??"score",durationMs:_};h(K=>[...K,fe]),N(()=>{h(K=>K.filter(ze=>ze.id!==J))},_+60)};z.delayMs&&z.delayMs>0?N(q,z.delayMs):q()},[N]),F=R.useCallback(z=>{const q=()=>{if(!M.current)return;const J=y.current++,_=z.count??8,D=z.color??"#FFD54F",k=[D,"#FFF6DC","#FF8A3D","#4DD0E1"],Q=Array.from({length:_},(se,fe)=>({angle:Math.PI*2*fe/_+(fe%2===0?.12:-.1),dist:24+fe%3*12,size:5+fe%2*3,color:k[fe%k.length]})),re={id:J,x:z.x,y:z.y,color:D,particles:Q};g(se=>[...se,re]),N(()=>{g(se=>se.filter(fe=>fe.id!==J))},480)};z.delayMs&&z.delayMs>0?N(q,z.delayMs):q()},[N]),Z=R.useCallback(()=>{for(const z of j.current)window.clearTimeout(z);j.current.clear(),p([]),h([]),g([])},[]);return R.useImperativeHandle(u,()=>({launchFood:L,spawnToast:S,spawnBurst:F,clear:Z}),[L,S,F,Z]),o.jsxs("div",{className:"nm-fly-layer","aria-hidden":"true",children:[o.jsx("style",{children:b0}),b.map(z=>o.jsx("div",{className:"nm-fly-burst",style:{left:z.x,top:z.y},children:z.particles.map((q,J)=>o.jsx("span",{className:"nm-fly-spark",style:{width:q.size,height:q.size,background:q.color,boxShadow:`0 0 8px ${q.color}`,"--nm-sx":`${Math.cos(q.angle)*q.dist}px`,"--nm-sy":`${Math.sin(q.angle)*q.dist}px`}},J))},z.id)),d.map(z=>o.jsx(w0,{flight:z,onFinished:U},z.id)),f.map(z=>o.jsxs("div",{"data-floating-text":z.text,className:`nm-fly-toast nm-fly-toast--${z.tone}`,style:{left:z.x,top:z.y,"--nm-toast-dur":`${z.durationMs}ms`},children:[o.jsx("span",{className:"nm-fly-toast-main",children:z.text}),z.subText&&o.jsx("span",{className:"nm-fly-toast-sub",children:z.subText})]},z.id))]})}),_o=[{level:1,requiredStars:0,name:"街边小三轮推车",shortName:"小三轮推车",signboardText:"夜宵摊",atmosphereDesc:"昏黄单灯泡、手写硬纸板招牌、安静晚风与蝉鸣",themeColor:"#FFB74D",accentColor:"#8D6E63",visualImplemented:!0},{level:2,requiredStars:5,name:"折叠桌串灯小吃摊",shortName:"串灯小吃摊",signboardText:"热乎夜宵",atmosphereDesc:"暖黄钨丝小灯串、蓝色折叠桌与红色塑料凳，烟火气升起",themeColor:"#FFD54F",accentColor:"#4DD0E1",visualImplemented:!0},{level:3,requiredStars:12,name:"复古铁皮移动餐车",shortName:"移动餐车",signboardText:"深夜餐车",atmosphereDesc:"餐车亮灯窗、铁板飘出滋啦白烟粒子、路人逛夜市剪影",themeColor:"#FF8A3D",accentColor:"#5CE69A",visualImplemented:!1},{level:4,requiredStars:20,name:"霓虹招牌人气档口",shortName:"人气档口",signboardText:"爆单档口",atmosphereDesc:"赛博暖色中式霓虹灯牌、排队小围栏、人声鼎沸热闹氛围",themeColor:"#FF5E7E",accentColor:"#4DD0E1",visualImplemented:!1},{level:5,requiredStars:30,name:"全城爆火网红大排档",shortName:"网红大排档",signboardText:"夜市食神大排档",atmosphereDesc:"巨型发光大排档门头、满桌举杯氛围、庆典烟花与食神徽章",themeColor:"#FFD54F",accentColor:"#FF5E7E",visualImplemented:!1}];function Kl(i){const a=Math.max(0,Math.floor(i));let u=1;for(const d of _o)a>=d.requiredStars&&(u=d.level);return u}function Ar(i){return _o[i-1]}function C0(i){return Ar(Kl(i))}function Sd(i){return i>=5?null:_o[i]}function S0(i){const a=Math.max(0,Math.floor(i)),u=C0(a),d=Sd(u.level);if(!d)return{current:u,next:null,totalStars:a,starsToNext:0,progressPercent:100,isMaxLevel:!0};const p=d.requiredStars-u.requiredStars,f=a-u.requiredStars,h=p>0?Math.min(100,Math.max(0,Math.round(f/p*100))):100;return{current:u,next:d,totalStars:a,starsToNext:Math.max(0,d.requiredStars-a),progressPercent:h,isMaxLevel:!1}}const E0=`
@keyframes nm-bulb-glow {
  0%, 100% { opacity: 0.45; transform: scale(0.96); }
  50% { opacity: 0.92; transform: scale(1.06); }
}
@keyframes nm-star-twinkle {
  0%, 100% { opacity: 0.3; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1.2); }
}
@keyframes nm-steam-rise {
  0% { transform: translateY(8px) scaleX(0.88); opacity: 0; }
  25% { opacity: 0.48; }
  75% { opacity: 0.25; }
  100% { transform: translateY(-28px) scaleX(1.25); opacity: 0; }
}
@keyframes nm-breeze-dot {
  0% { transform: translate(0, 0); opacity: 0; }
  25% { opacity: 0.78; }
  80% { opacity: 0.4; }
  100% { transform: translate(28px, -18px); opacity: 0; }
}
@keyframes nm-celebrate-pulse {
  0%, 100% { opacity: 0.48; transform: scale(0.97); }
  50% { opacity: 0.96; transform: scale(1.04); }
}
.nm-sb-bulb-halo {
  transform-box: fill-box;
  transform-origin: center;
  animation: nm-bulb-glow 3.1s ease-in-out infinite;
}
.nm-sb-bulb-halo-alt {
  transform-box: fill-box;
  transform-origin: center;
  animation: nm-bulb-glow 2.6s ease-in-out 0.9s infinite;
}
.nm-sb-star-1 { transform-box: fill-box; transform-origin: center; animation: nm-star-twinkle 2.8s ease-in-out infinite; }
.nm-sb-star-2 { transform-box: fill-box; transform-origin: center; animation: nm-star-twinkle 3.6s ease-in-out 0.9s infinite; }
.nm-sb-star-3 { transform-box: fill-box; transform-origin: center; animation: nm-star-twinkle 4.2s ease-in-out 1.6s infinite; }
.nm-sb-steam-1 { animation: nm-steam-rise 3.5s ease-out infinite; }
.nm-sb-steam-2 { animation: nm-steam-rise 3.5s ease-out 1.2s infinite; }
.nm-sb-steam-3 { animation: nm-steam-rise 3.9s ease-out 2.2s infinite; }
.nm-sb-breeze-1 { animation: nm-breeze-dot 5.8s ease-in-out infinite; }
.nm-sb-breeze-2 { animation: nm-breeze-dot 6.8s ease-in-out 2.1s infinite; }
.nm-sb-celebrate-ring { animation: nm-celebrate-pulse 1.8s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .nm-sb-bulb-halo,
  .nm-sb-bulb-halo-alt,
  .nm-sb-star-1,
  .nm-sb-star-2,
  .nm-sb-star-3,
  .nm-sb-steam-1,
  .nm-sb-steam-2,
  .nm-sb-steam-3,
  .nm-sb-breeze-1,
  .nm-sb-breeze-2,
  .nm-sb-celebrate-ring { animation: none; }
}
`;let Kc=!1;function F0(){if(Kc||typeof document>"u"||(Kc=!0,document.getElementById("nm-stall-backdrop-styles")))return;const i=document.createElement("style");i.id="nm-stall-backdrop-styles",i.textContent=E0,document.head.appendChild(i)}function M0({level:i}){return o.jsxs("svg",{viewBox:"0 0 420 220",preserveAspectRatio:"xMidYMid slice","aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:1},children:[o.jsx("defs",{children:o.jsxs("radialGradient",{id:"nm-live-warm-glow",cx:"50%",cy:"50%",r:"50%",children:[o.jsx("stop",{offset:"0%",stopColor:"#FFE17D",stopOpacity:"0.62"}),o.jsx("stop",{offset:"50%",stopColor:"#FFB74D",stopOpacity:"0.2"}),o.jsx("stop",{offset:"100%",stopColor:"#FFB74D",stopOpacity:"0"})]})}),i===1&&o.jsxs("g",{children:[o.jsx("circle",{className:"nm-sb-bulb-halo",cx:"192",cy:"116",r:"56",fill:"url(#nm-live-warm-glow)"}),o.jsx("circle",{className:"nm-sb-star-1",cx:"72",cy:"30",r:"1.8",fill:"#FFF4C2"}),o.jsx("circle",{className:"nm-sb-star-2",cx:"256",cy:"24",r:"1.6",fill:"#E4ECFF"}),o.jsx("circle",{className:"nm-sb-star-3",cx:"348",cy:"40",r:"1.5",fill:"#FFF3C4"}),o.jsx("circle",{className:"nm-sb-breeze-1",cx:"110",cy:"136",r:"2",fill:"#FFE28A"}),o.jsx("circle",{className:"nm-sb-breeze-2",cx:"290",cy:"128",r:"1.8",fill:"#FFD17A"}),o.jsxs("g",{fill:"none",stroke:"#FFF6E5",strokeWidth:"2.8",strokeLinecap:"round",opacity:"0.55",children:[o.jsx("path",{className:"nm-sb-steam-1",d:"M210 144 Q202 132 211 122"}),o.jsx("path",{className:"nm-sb-steam-2",d:"M222 146 Q230 135 221 124"})]})]}),i===2&&o.jsxs("g",{children:[o.jsx("circle",{className:"nm-sb-bulb-halo",cx:"54",cy:"42",r:"24",fill:"url(#nm-live-warm-glow)"}),o.jsx("circle",{className:"nm-sb-bulb-halo-alt",cx:"128",cy:"24",r:"26",fill:"url(#nm-live-warm-glow)"}),o.jsx("circle",{className:"nm-sb-bulb-halo",cx:"292",cy:"24",r:"26",fill:"url(#nm-live-warm-glow)"}),o.jsx("circle",{className:"nm-sb-bulb-halo-alt",cx:"366",cy:"44",r:"24",fill:"url(#nm-live-warm-glow)"}),o.jsx("circle",{className:"nm-sb-bulb-halo",cx:"210",cy:"138",r:"64",fill:"url(#nm-live-warm-glow)",opacity:"0.5"}),o.jsxs("g",{fill:"none",stroke:"#FFF6E5",strokeWidth:"3",strokeLinecap:"round",opacity:"0.55",children:[o.jsx("path",{className:"nm-sb-steam-1",d:"M206 140 Q198 126 208 114"}),o.jsx("path",{className:"nm-sb-steam-2",d:"M224 142 Q232 128 222 116"}),o.jsx("path",{className:"nm-sb-steam-3",d:"M190 144 Q183 132 192 120",strokeWidth:"2.2"})]}),o.jsx("circle",{className:"nm-sb-breeze-1",cx:"88",cy:"118",r:"2",fill:"#FFE599"}),o.jsx("circle",{className:"nm-sb-breeze-2",cx:"322",cy:"112",r:"2",fill:"#4DD0E1"})]})]})}function N0({level:i}){const a=Ar(i),u=i===3?"#1A243B":i===4?"#1B1530":"#24182F",d=i===3?"#3B2F37":i===4?"#381C3E":"#42252A";return o.jsxs("svg",{viewBox:"0 0 420 220",preserveAspectRatio:"xMidYMax slice","aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"},children:[o.jsxs("defs",{children:[o.jsxs("linearGradient",{id:`nm-lv${i}-sky`,x1:"0%",y1:"0%",x2:"0%",y2:"100%",children:[o.jsx("stop",{offset:"0%",stopColor:u}),o.jsx("stop",{offset:"100%",stopColor:d})]}),o.jsxs("radialGradient",{id:`nm-lv${i}-glow`,cx:"50%",cy:"45%",r:"55%",children:[o.jsx("stop",{offset:"0%",stopColor:a.themeColor,stopOpacity:"0.4"}),o.jsx("stop",{offset:"60%",stopColor:a.accentColor,stopOpacity:"0.14"}),o.jsx("stop",{offset:"100%",stopColor:a.themeColor,stopOpacity:"0"})]})]}),o.jsx("rect",{width:"420",height:"220",fill:`url(#nm-lv${i}-sky)`}),o.jsxs("g",{children:[o.jsx("circle",{className:"nm-sb-star-1",cx:"56",cy:"24",r:"1.8",fill:"#FFE8A3"}),o.jsx("circle",{className:"nm-sb-star-2",cx:"164",cy:"18",r:"1.5",fill:"#DCE4FF"}),o.jsx("circle",{className:"nm-sb-star-3",cx:"318",cy:"26",r:"1.8",fill:"#FFD77A"})]}),o.jsx("rect",{width:"420",height:"220",fill:`url(#nm-lv${i}-glow)`}),o.jsx("rect",{x:"0",y:"180",width:"420",height:"40",fill:"#1D192B"}),o.jsx("path",{d:"M0 180 L420 180",stroke:a.themeColor,strokeWidth:"2",opacity:"0.55"}),i===3&&o.jsxs("g",{transform:"translate(86, 62)",children:[o.jsx("rect",{x:"0",y:"24",width:"248",height:"94",rx:"18",fill:"#3D5263",stroke:"#1E2B38",strokeWidth:"3"}),o.jsx("rect",{x:"18",y:"42",width:"154",height:"46",rx:"8",fill:"#FFE29E",opacity:"0.88",stroke:"#5E3C24",strokeWidth:"2.5"}),o.jsx("rect",{x:"0",y:"76",width:"248",height:"10",fill:a.themeColor,opacity:"0.88"}),o.jsx("circle",{cx:"52",cy:"118",r:"20",fill:"#232533",stroke:"#8C99A8",strokeWidth:"4"}),o.jsx("circle",{cx:"198",cy:"118",r:"20",fill:"#232533",stroke:"#8C99A8",strokeWidth:"4"}),o.jsxs("g",{fill:"none",stroke:"#FFF4DC",strokeWidth:"3",strokeLinecap:"round",children:[o.jsx("path",{className:"nm-sb-steam-1",d:"M62 22 Q54 10 64 0"}),o.jsx("path",{className:"nm-sb-steam-2",d:"M98 20 Q106 8 96 -2"})]})]}),i===4&&o.jsxs("g",{children:[o.jsx("rect",{x:"64",y:"34",width:"292",height:"46",rx:"10",fill:"#261433",stroke:a.themeColor,strokeWidth:"3.5"}),o.jsx("rect",{x:"74",y:"42",width:"272",height:"30",rx:"6",fill:"none",stroke:a.accentColor,strokeWidth:"2",opacity:"0.85"}),o.jsx("circle",{cx:"110",cy:"126",r:"26",fill:a.themeColor,opacity:"0.16"}),o.jsx("circle",{cx:"310",cy:"126",r:"26",fill:a.accentColor,opacity:"0.16"}),o.jsx("path",{d:"M40 162 L380 162",stroke:a.themeColor,strokeWidth:"3",strokeDasharray:"10 8",opacity:"0.65"}),o.jsx("rect",{x:"52",y:"148",width:"6",height:"34",fill:"#6E7A94"}),o.jsx("rect",{x:"208",y:"148",width:"6",height:"34",fill:"#6E7A94"}),o.jsx("rect",{x:"362",y:"148",width:"6",height:"34",fill:"#6E7A94"})]}),i===5&&o.jsxs("g",{children:[o.jsxs("g",{stroke:a.themeColor,strokeWidth:"2.4",strokeLinecap:"round",opacity:"0.85",children:[o.jsx("line",{x1:"76",y1:"36",x2:"76",y2:"18"}),o.jsx("line",{x1:"76",y1:"36",x2:"90",y2:"26"}),o.jsx("line",{x1:"76",y1:"36",x2:"62",y2:"26"}),o.jsx("line",{x1:"76",y1:"36",x2:"88",y2:"48"}),o.jsx("line",{x1:"76",y1:"36",x2:"64",y2:"48"})]}),o.jsxs("g",{stroke:a.accentColor,strokeWidth:"2.4",strokeLinecap:"round",opacity:"0.85",children:[o.jsx("line",{x1:"346",y1:"44",x2:"346",y2:"26"}),o.jsx("line",{x1:"346",y1:"44",x2:"360",y2:"34"}),o.jsx("line",{x1:"346",y1:"44",x2:"332",y2:"34"}),o.jsx("line",{x1:"346",y1:"44",x2:"358",y2:"56"}),o.jsx("line",{x1:"346",y1:"44",x2:"334",y2:"56"})]}),o.jsx("path",{d:"M40 94 Q210 52 380 94 L394 180 L26 180 Z",fill:"#3A1D2E",stroke:a.themeColor,strokeWidth:"3.2"}),o.jsx("rect",{x:"86",y:"76",width:"248",height:"40",rx:"10",fill:"#591C32",stroke:"#FFE082",strokeWidth:"3"}),o.jsx("circle",{cx:"144",cy:"148",r:"20",fill:"#FFD54F",opacity:"0.22"}),o.jsx("circle",{cx:"276",cy:"148",r:"20",fill:"#FF5E7E",opacity:"0.22"})]})]})}function Pr({level:i,mode:a="game",celebrate:u=!1,className:d="",style:p,children:f}){F0();const h=Ar(i),b=nd[i],g={position:"relative",width:"100%",height:a==="game"?"100%":void 0,minHeight:a==="preview"?140:a==="home"?176:void 0,borderBottom:`2px solid ${h.themeColor}77`,boxShadow:u?`inset 0 0 42px ${h.themeColor}66`:void 0,overflow:"hidden",backgroundColor:"#14182b",...p};return o.jsxs("div",{"data-stall-level":i,"data-stall-mode":a,className:d,style:g,children:[b?o.jsxs(o.Fragment,{children:[o.jsx("img",{src:b,alt:"","aria-hidden":"true",draggable:!1,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:a==="game"?"center 62%":"center 52%",display:"block",pointerEvents:"none",userSelect:"none"}}),(i===1||i===2)&&o.jsx(M0,{level:i})]}):o.jsx(N0,{level:i}),u&&o.jsx("div",{"aria-hidden":"true",className:"nm-sb-celebrate-ring",style:{position:"absolute",inset:0,background:`radial-gradient(circle at 50% 45%, ${h.themeColor}4a 0%, transparent 66%)`,pointerEvents:"none",zIndex:1}}),o.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,background:a==="game"?"linear-gradient(180deg, rgba(12,15,29,0.56) 0%, rgba(12,15,29,0.16) 45%, rgba(12,15,29,0.44) 100%)":"linear-gradient(180deg, rgba(12,15,29,0.34) 0%, rgba(12,15,29,0.06) 55%, rgba(12,15,29,0.42) 100%)",pointerEvents:"none",zIndex:1}}),!h.visualImplemented&&a!=="game"&&o.jsxs("span",{style:{position:"absolute",right:8,top:8,zIndex:3,fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(18, 22, 40, 0.78)",border:`1px solid ${h.themeColor}88`,color:h.themeColor,pointerEvents:"none"},children:["Lv.",i," 预告 · 二期精绘"]}),o.jsx("div",{style:{position:"relative",zIndex:2,width:"100%",height:"100%"},children:f})]})}const L0=`
.nm-gb-root {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #14182b;
}

/* ====== 顶部区（自适应吸收剩余空间，完整展现手绘摊位烟火气，消除中部上下空蓝边） ====== */
.nm-gb-top {
  flex: 1 1 auto;
  min-height: 196px;
  position: relative;
  z-index: 5;
  box-shadow: 0 6px 20px rgba(5, 8, 20, 0.52);
}

.nm-gb-top-inner {
  width: 100%;
  height: 100%;
  padding: 6px 8px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 4px;
}

.nm-gb-hud {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 6px;
}

.nm-gb-score-card {
  flex: 1 1 auto;
  min-width: 0;
  padding: 4px 8px 5px;
  border-radius: 12px;
  background: rgba(12, 16, 30, 0.78);
  border: 1px solid rgba(255, 213, 79, 0.28);
  backdrop-filter: blur(6px);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.nm-gb-score-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
  line-height: 1;
}

.nm-gb-week-label {
  font-weight: 900;
  color: var(--nm-warm-gold);
  white-space: nowrap;
}

.nm-gb-score-num {
  font-weight: 800;
  color: var(--nm-text-primary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.nm-gb-score-est {
  color: var(--nm-neon-green);
  font-weight: 700;
  font-size: 9.5px;
  margin-left: 3px;
}

.nm-gb-preview-stars {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  font-size: 11px;
  line-height: 1;
}

.nm-gb-pstar-on {
  color: #ffd54f;
  text-shadow: 0 0 6px rgba(255, 213, 79, 0.7);
}

.nm-gb-pstar-off {
  color: rgba(255, 255, 255, 0.22);
}

.nm-gb-progress-wrap {
  position: relative;
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  overflow: visible;
}

.nm-gb-progress-est {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  border-radius: 999px;
  background: repeating-linear-gradient(
    -45deg,
    rgba(255, 213, 79, 0.42),
    rgba(255, 213, 79, 0.42) 4px,
    rgba(92, 230, 154, 0.35) 4px,
    rgba(92, 230, 154, 0.35) 8px
  );
  transition: width 220ms ease;
}

.nm-gb-progress-live {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  border-radius: 999px;
  background: linear-gradient(90deg, #ff8a3d 0%, #ffd54f 100%);
  box-shadow: 0 0 8px rgba(255, 213, 79, 0.55);
  transition: width 220ms ease;
}

.nm-gb-tick {
  position: absolute;
  top: -2px;
  width: 2px;
  height: 10px;
  border-radius: 2px;
  background: rgba(255, 248, 235, 0.85);
  transform: translateX(-50%);
}

.nm-gb-hud-right {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 4px;
}

.nm-gb-queue-pill {
  height: 28px;
  padding: 0 7px;
  border-radius: 999px;
  background: rgba(12, 16, 30, 0.78);
  border: 1px solid rgba(77, 208, 225, 0.42);
  color: #a9f4fc;
  font-size: 10px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  white-space: nowrap;
}

.nm-gb-icon-btn {
  width: 28px;
  height: 28px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid rgba(255, 248, 235, 0.2);
  background: rgba(12, 16, 30, 0.78);
  color: var(--nm-text-primary);
  font-size: 13px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 110ms ease;
}

.nm-gb-icon-btn:active {
  transform: scale(0.9);
}

/* 并排无框食客立绘舞台区（直接站在摊位前） */
.nm-gb-customers {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  gap: 8px;
  align-items: end;
  padding: 0 2px;
}

.nm-gb-customer-slot {
  position: relative;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  animation: nm-customer-enter 300ms cubic-bezier(0.22, 1.25, 0.36, 1) both;
}

.nm-gb-customer-slot--empty {
  animation: none;
  justify-content: center;
  padding-bottom: 18px;
}

.nm-gb-empty-pill {
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(14, 18, 34, 0.56);
  border: 1px dashed rgba(255, 248, 235, 0.24);
  color: rgba(255, 248, 235, 0.65);
  font-size: 11px;
  font-weight: 700;
  backdrop-filter: blur(4px);
}

@keyframes nm-customer-enter {
  0% {
    opacity: 0;
    transform: translateY(16px) scale(0.92);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* 漫画尖尾对话气泡 */
.nm-gb-comic-bubble-wrap {
  position: relative;
  z-index: 4;
  max-width: 96%;
  margin-bottom: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.nm-gb-comic-bubble {
  position: relative;
  padding: 5px 10px 6px;
  border-radius: 15px;
  background: #fffdf7;
  border: 2.2px solid #3a2318;
  box-shadow: 0 3px 0 #3a2318, 0 5px 12px rgba(6, 9, 22, 0.42);
  color: #3a2318;
  font-size: 10.5px;
  font-weight: 800;
  line-height: 1.26;
  text-align: center;
  max-width: 100%;
}

.nm-gb-comic-bubble--almost {
  background: #fff9e6;
  border-color: #6b3410;
  box-shadow: 0 3px 0 #6b3410, 0 0 12px rgba(255, 213, 79, 0.55);
}

.nm-gb-comic-bubble--delivery {
  background: #fff9dc;
  border-color: #3a2318;
  box-shadow: 0 3px 0 #3a2318, 0 0 14px rgba(255, 208, 38, 0.5);
}

.nm-gb-comic-text {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 漫画气泡尖尾巴（双层实心描边三角，清晰指向下方人物头部） */
.nm-gb-comic-tail-border {
  position: absolute;
  left: 50%;
  bottom: -10px;
  width: 0;
  height: 0;
  transform: translateX(-50%);
  border-left: 7px solid transparent;
  border-right: 7px solid transparent;
  border-top: 10px solid #3a2318;
  pointer-events: none;
}

.nm-gb-comic-tail-fill {
  position: absolute;
  left: 50%;
  bottom: -6.5px;
  width: 0;
  height: 0;
  transform: translateX(-50%);
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 8px solid #fffdf7;
  pointer-events: none;
}

.nm-gb-comic-bubble--almost .nm-gb-comic-tail-fill {
  border-top-color: #fff9e6;
}

.nm-gb-comic-bubble--delivery .nm-gb-comic-tail-fill {
  border-top-color: #fff9dc;
}

.nm-gb-bubble-badge {
  position: absolute;
  top: -10px;
  right: 8px;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 9px;
  font-weight: 900;
  line-height: 1.35;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
  border: 1.5px solid #3a2318;
  white-space: nowrap;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
}

.nm-gb-bubble-badge--delivery {
  background: #ffd026;
  color: #2b1608;
}

.nm-gb-bubble-badge--expired {
  background: #d9def0;
  color: #2c334d;
}

/* 人物立绘本体容器（紧贴档口台面底边站立） */
.nm-gb-standee-stage {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  width: 100%;
  height: clamp(128px, 19.5vh, 174px);
  flex: 0 0 auto;
}

.nm-gb-standee-img {
  height: 100%;
  width: auto;
  max-width: 96%;
  object-fit: contain;
  object-position: bottom center;
  display: block;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
  filter: drop-shadow(0 6px 10px rgba(6, 9, 22, 0.62));
  transform-origin: bottom center;
}

@keyframes nm-standee-urgent {
  0%, 100% { transform: rotate(0deg) translateY(0); }
  25% { transform: rotate(-2.4deg) translateY(-1px); }
  75% { transform: rotate(2.4deg) translateY(-1px); }
}

@keyframes nm-standee-happy {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-4px) scale(1.03); }
}

.nm-gb-standee-img--urgent {
  animation: nm-standee-urgent 0.72s ease-in-out infinite;
}

.nm-gb-standee-img--happy {
  animation: nm-standee-happy 0.9s ease-in-out infinite;
}

/* 外卖小哥头盔侧 18 秒 SVG 倒计时进度环徽章 */
.nm-gb-delivery-ring-badge {
  position: absolute;
  top: 2px;
  right: max(4px, calc(50% - 76px));
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(14, 18, 34, 0.86);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.55);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  z-index: 6;
}

.nm-gb-timer-ring {
  position: absolute;
  inset: 0;
  width: 42px;
  height: 42px;
  transform: rotate(-90deg);
  pointer-events: none;
}

.nm-gb-timer-num {
  position: relative;
  z-index: 2;
  font-size: 11px;
  font-weight: 900;
  color: #5ce69a;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.nm-gb-timer-num--warn {
  color: #ffd54f;
}

.nm-gb-timer-num--crit {
  color: #ff8a3d;
  animation: nm-pulse-fast 0.55s ease-in-out infinite alternate;
}

@keyframes nm-pulse-fast {
  from { transform: scale(0.95); }
  to { transform: scale(1.1); }
}

/* 顾客身上的贴身订单食物槽（直接叠放在人物胸腹前，无外框） */
.nm-gb-body-orders {
  position: absolute;
  left: 50%;
  bottom: 6px;
  transform: translateX(-50%);
  z-index: 5;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 3px 6px;
  border-radius: 14px;
  background: rgba(14, 18, 34, 0.56);
  border: 1px solid rgba(255, 248, 235, 0.22);
  box-shadow: 0 4px 12px rgba(5, 8, 20, 0.52);
  backdrop-filter: blur(4px);
}

.nm-gb-order-slot {
  position: relative;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: rgba(255, 248, 235, 0.14);
  border: 1.5px dashed rgba(255, 248, 235, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 180ms ease, background 180ms ease;
}

.nm-gb-order-slot--done {
  border-style: solid;
  border-color: var(--nm-neon-green);
  background: rgba(92, 230, 154, 0.28);
  box-shadow: 0 0 10px rgba(92, 230, 154, 0.48);
}

.nm-gb-order-slot--compact {
  width: 35px;
  height: 35px;
}

.nm-gb-check-badge {
  position: absolute;
  right: -4px;
  bottom: -4px;
  width: 15px;
  height: 15px;
  border-radius: 999px;
  background: var(--nm-neon-green);
  color: #0e2418;
  font-size: 10px;
  font-weight: 900;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid #14182b;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.45);
}

/* ====== 中部区：边长取前后中间值，上下仅留极窄过渡边、无多余蓝色空白 ====== */
.nm-gb-mid {
  flex: 0 0 clamp(296px, 43.5%, 384px);
  min-height: 0;
  position: relative;
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #171b2d;
  overflow: hidden;
}

.nm-gb-mat {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;
  /* 温润低饱和暖木亚麻桌布 + 顶部摊位灯光暖晕，呼应手绘夜市画风（GDD 7.1） */
  background:
    radial-gradient(ellipse 72% 28% at 50% 0%, rgba(255, 196, 108, 0.15) 0%, transparent 100%),
    repeating-linear-gradient(
      90deg,
      rgba(255, 236, 204, 0.028) 0px,
      rgba(255, 236, 204, 0.028) 2px,
      transparent 2px,
      transparent 22px
    ),
    radial-gradient(circle at 50% 46%, #493e44 0%, #352f3a 62%, #262535 100%);
  border: 1.5px solid rgba(255, 202, 124, 0.26);
  box-shadow:
    inset 0 8px 24px rgba(0, 0, 0, 0.44),
    inset 0 0 0 5px rgba(255, 244, 224, 0.032),
    0 6px 18px rgba(6, 9, 20, 0.4);
  overflow: hidden;
}

.nm-gb-board-layer {
  position: relative;
  flex: 0 0 auto;
}

.nm-gb-tile-wrap {
  position: absolute;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  touch-action: manipulation;
}

.nm-gb-tile-inner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

/* 上层移走后下层食材弹簧弹起亮灯动画 */
@keyframes nm-uncover-spring {
  0% {
    transform: scale(0.84);
    filter: brightness(0.6) saturate(0.75);
  }
  46% {
    transform: scale(1.16);
    filter: brightness(1.32) saturate(1.15) drop-shadow(0 0 12px rgba(255, 224, 130, 0.9));
  }
  74% {
    transform: scale(0.95);
    filter: brightness(1.1);
  }
  100% {
    transform: scale(1);
    filter: brightness(1);
  }
}

.nm-gb-tile--uncovered {
  animation: nm-uncover-spring 300ms cubic-bezier(0.22, 1.45, 0.36, 1) both;
}

@keyframes nm-blocked-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  55% { transform: translateX(4px); }
  80% { transform: translateX(-2px); }
}

.nm-gb-tile--blocked {
  animation: nm-blocked-shake 220ms ease-in-out both;
}

/* 落位果冻回弹（scale 1.2 → 0.92 → 1.0） */
@keyframes nm-jelly-land {
  0% { transform: scale(1); }
  30% { transform: scale(1.2); }
  65% { transform: scale(0.92); }
  100% { transform: scale(1); }
}

.nm-gb-jelly {
  animation: nm-jelly-land 260ms cubic-bezier(0.22, 1.4, 0.36, 1) both;
}

/* W1 极简教学气泡引导 */
.nm-gb-tutorial-pill {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 8px;
  margin: 0 auto;
  z-index: 900;
  width: fit-content;
  max-width: calc(100% - 16px);
  padding: 5px 8px 5px 10px;
  border-radius: 999px;
  background: rgba(14, 18, 34, 0.9);
  border: 1.5px solid rgba(255, 213, 79, 0.72);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.55), 0 0 14px rgba(255, 183, 77, 0.25);
  color: #fff6dc;
  font-size: 10.5px;
  line-height: 1.3;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  pointer-events: auto;
  animation: nm-pop-in 240ms cubic-bezier(0.22, 1.35, 0.36, 1) both;
}

.nm-gb-tutorial-close {
  border: none;
  background: rgba(255, 255, 255, 0.14);
  color: #ffe082;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  padding: 0;
  font-size: 12px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* ====== 底部区：紧凑 5 空盘位 + 夜市绝活工具栏 ====== */
.nm-gb-bottom {
  flex: 0 0 auto;
  min-height: 0;
  padding: 8px 10px 10px;
  background: linear-gradient(180deg, #1b2038 0%, #111526 100%);
  border-top: 1.5px solid rgba(255, 183, 77, 0.28);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
  z-index: 6;
}

.nm-gb-tray-section {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.nm-gb-tray-row {
  width: 100%;
  max-width: 316px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 5px;
  align-items: center;
}

.nm-gb-tray-slot {
  position: relative;
  aspect-ratio: 1 / 1;
  max-height: 58px;
  width: 100%;
  margin: 0 auto;
  padding: 2px;
  border-radius: 12px;
  background:
    radial-gradient(circle at 50% 42%, rgba(255, 248, 235, 0.16) 0%, rgba(255, 248, 235, 0.05) 68%, rgba(12, 16, 30, 0.45) 100%);
  border: 2px solid rgba(255, 248, 235, 0.24);
  box-shadow: inset 0 2px 7px rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 180ms ease, box-shadow 180ms ease, background 180ms ease;
}

.nm-gb-tray-slot--occupied {
  border-color: rgba(255, 213, 79, 0.65);
  background:
    radial-gradient(circle at 50% 45%, rgba(255, 235, 190, 0.22) 0%, rgba(44, 48, 72, 0.85) 80%);
}

.nm-gb-tray-slot--locked {
  border-style: dashed;
  border-color: rgba(77, 208, 225, 0.48);
  background: rgba(18, 28, 46, 0.72);
  flex-direction: column;
  gap: 1px;
  padding: 2px;
  cursor: pointer;
}

.nm-gb-tray-slot--locked:active {
  transform: scale(0.95);
}

.nm-gb-tray-slot--unlock-flash {
  animation: nm-tray-unlock 520ms cubic-bezier(0.22, 1.45, 0.36, 1) both;
}

@keyframes nm-tray-unlock {
  0% {
    transform: scale(0.75);
    border-color: #4dd0e1;
    box-shadow: 0 0 0 0 rgba(77, 208, 225, 0.9);
  }
  50% {
    transform: scale(1.14);
    border-color: #ffe082;
    box-shadow: 0 0 22px rgba(77, 208, 225, 0.85);
  }
  100% {
    transform: scale(1);
  }
}

.nm-gb-tray-slot--chain-glow {
  border-color: #5ce69a;
  box-shadow: 0 0 16px rgba(92, 230, 154, 0.75), inset 0 0 10px rgba(92, 230, 154, 0.35);
}

.nm-gb-tray-slot--danger {
  border-color: rgba(255, 91, 107, 0.78);
  box-shadow: 0 0 12px rgba(255, 91, 107, 0.35), inset 0 3px 9px rgba(0, 0, 0, 0.45);
}

.nm-gb-lock-icon {
  font-size: 16px;
  line-height: 1;
}

.nm-gb-lock-label {
  font-size: 9px;
  font-weight: 800;
  color: #7eeaf7;
  line-height: 1.1;
  text-align: center;
}

.nm-gb-plate-rim {
  width: 86%;
  height: 86%;
  border-radius: 50%;
  border: 1.5px dashed rgba(255, 248, 235, 0.16);
  pointer-events: none;
}

/* 夜市绝活工具栏 */
.nm-gb-toolbar {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
}

.nm-gb-tool-btn {
  flex: 1 1 0;
  height: 40px;
  padding: 0 10px;
  border-radius: 12px;
  border: 1.5px solid rgba(255, 183, 77, 0.42);
  background: linear-gradient(135deg, rgba(48, 56, 94, 0.95), rgba(32, 38, 66, 0.95));
  color: var(--nm-text-primary);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.32);
  transition: transform 110ms ease, opacity 160ms ease, border-color 160ms ease;
}

.nm-gb-tool-btn:active:not(:disabled) {
  transform: scale(0.96);
}

.nm-gb-tool-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  border-color: rgba(255, 248, 235, 0.12);
}

.nm-gb-tool-btn--add {
  border-color: rgba(77, 208, 225, 0.5);
  background: linear-gradient(135deg, rgba(28, 64, 82, 0.95), rgba(24, 36, 58, 0.95));
}

.nm-gb-tool-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.1;
  min-width: 0;
}

.nm-gb-tool-name {
  font-size: 12px;
  font-weight: 800;
  white-space: nowrap;
}

.nm-gb-tool-sub {
  font-size: 9px;
  color: var(--nm-text-secondary);
  white-space: nowrap;
}

.nm-gb-tool-count {
  flex: 0 0 auto;
  min-width: 22px;
  height: 20px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--nm-warm-gold);
  color: #2b1608;
  font-size: 11px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.nm-gb-tool-count--cyan {
  background: var(--nm-neon-cyan);
  color: #0e242c;
}

.nm-gb-tool-count--empty {
  background: rgba(255, 255, 255, 0.16);
  color: var(--nm-text-secondary);
  font-size: 9.5px;
}

.nm-gb-bonus-chip {
  flex: 0 0 auto;
  padding: 4px 7px;
  border-radius: 10px;
  background: rgba(92, 230, 154, 0.12);
  border: 1px solid rgba(92, 230, 154, 0.3);
  color: var(--nm-neon-green);
  font-size: 9.5px;
  font-weight: 800;
  line-height: 1.25;
  text-align: center;
  white-space: nowrap;
}

/* 暂停弹层 */
.nm-gb-pause-overlay {
  position: fixed;
  inset: 0;
  z-index: 52;
  background: rgba(7, 10, 22, 0.78);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.nm-gb-pause-card {
  width: 100%;
  max-width: 310px;
  padding: 18px 16px 16px;
  border-radius: 20px;
  background: linear-gradient(180deg, #252c4b 0%, #161b31 100%);
  border: 1.5px solid rgba(255, 183, 77, 0.38);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65);
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-align: center;
}

.nm-gb-pause-title {
  margin: 0;
  font-size: 19px;
  font-weight: 900;
  color: var(--nm-warm-gold);
}

.nm-gb-pause-stats {
  display: flex;
  justify-content: space-around;
  padding: 9px 10px;
  border-radius: 12px;
  background: rgba(14, 17, 32, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 11px;
  color: var(--nm-text-secondary);
}

.nm-gb-pause-stats strong {
  display: block;
  font-size: 16px;
  color: var(--nm-text-primary);
}

.nm-gb-pause-btn-primary {
  height: 42px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #ff9f43 0%, #ff5e7e 100%);
  color: #fff9f0;
  font-size: 14px;
  font-weight: 900;
}

.nm-gb-pause-btn-sec {
  height: 38px;
  border-radius: 11px;
  border: 1px solid rgba(255, 248, 235, 0.16);
  background: rgba(255, 255, 255, 0.07);
  color: var(--nm-text-primary);
  font-size: 13px;
  font-weight: 700;
}
`;function un(i){if(!i)return null;const a=i.getBoundingClientRect();return a.width===0&&a.height===0?null:{x:a.left+a.width/2,y:a.top+a.height/2}}function T0({week:i,sessionKey:a,stallLevel:u,soundEnabled:d,tutorialSeen:p,onToggleSound:f,onDismissTutorial:h,onBackHome:b,onRestart:g,onGameWon:y,onGameFailed:j}){const M=R.useMemo(()=>x0(i),[i]),[N,U]=R.useState(()=>Gl(M,{initialStatus:"playing",startMs:0})),[L,S]=R.useState(!1),[F,Z]=R.useState(!1),[z,q]=R.useState({width:356,height:356}),[J,_]=R.useState(!1),[D,k]=R.useState({}),[Q,re]=R.useState(null),[se,fe]=R.useState({}),[Y,K]=R.useState({}),[ze,ke]=R.useState({}),[Ne,be]=R.useState({}),[G,ce]=R.useState(null),[ee,w]=R.useState({}),W=R.useRef(null),xe=R.useRef(null),A=R.useRef(null),de=R.useRef(new Map),ue=R.useRef(new Map),Fe=R.useRef(new Map),je=R.useRef(new Map),Re=R.useRef(performance.now()),nt=R.useRef(0),St=R.useRef(null),cn=R.useRef(null),Ut=R.useRef([]),dn=R.useCallback(()=>{for(const I of Ut.current)window.clearTimeout(I);Ut.current=[]},[]),ft=R.useCallback((I,X)=>{const ye=window.setTimeout(()=>{Ut.current=Ut.current.filter(we=>we!==ye),I()},X);return Ut.current.push(ye),ye},[]);R.useEffect(()=>{var I;dn(),(I=A.current)==null||I.clear(),U(Gl(M,{initialStatus:"playing",startMs:0})),S(!1),Z(!1),_(!1),k({}),re(null),fe({}),K({}),ke({}),be({}),ce(null),w({}),Re.current=performance.now(),nt.current=0,St.current=null,cn.current=null},[M,a,dn]),R.useEffect(()=>()=>{dn()},[dn]),R.useEffect(()=>{const I=W.current;if(!I)return;const X=()=>{const we=I.getBoundingClientRect();we.width>0&&we.height>0&&q({width:we.width,height:we.height})};if(X(),typeof ResizeObserver>"u")return;const ye=new ResizeObserver(X);return ye.observe(I),()=>ye.disconnect()},[]);const An=R.useCallback(()=>{const I=St.current??performance.now();return Math.max(0,Math.round(I-Re.current-nt.current))},[]);R.useEffect(()=>{if(L){St.current===null&&(St.current=performance.now());return}St.current!==null&&(nt.current+=performance.now()-St.current,St.current=null)},[L]),R.useEffect(()=>{if(L||N.status!=="playing")return;const I=window.setInterval(()=>{const X=An();U(ye=>ye.status!=="playing"?ye:Fo(ye,{type:"SYNC_TIME",elapsedMs:X}))},100);return()=>window.clearInterval(I)},[L,N.status,An]);const Pn=R.useRef(new Set);R.useEffect(()=>{Pn.current.clear()},[M,a]),R.useEffect(()=>{var I;if(N.status==="playing")for(const X of N.lastEvents){if(X.type!=="timer_expired"||Pn.current.has(X.customerUid))continue;Pn.current.add(X.customerUid),V.playTimerExpired();const ye=un(ue.current.get(X.slotIndex));ye&&((I=A.current)==null||I.spawnToast({text:"超时啦 · 不扣分不判负",subText:"继续出餐就行~",x:ye.x,y:ye.y+8,tone:"info",durationMs:1200}))}},[N.lastEvents,N.status]);const On=R.useCallback(I=>{fe(X=>({...X,[I]:!1})),window.requestAnimationFrame(()=>{fe(X=>({...X,[I]:!0})),ft(()=>{fe(X=>{const ye={...X};return delete ye[I],ye})},290)})},[ft]),Un=R.useCallback(I=>{var $n,mr,gn,kt;if(L||N.status!=="playing")return;if(V.unlock(),I.coveredBy.length>0){V.playClick(),re(null),window.requestAnimationFrame(()=>re(I.uid)),ft(()=>re(le=>le===I.uid?null:le),240);return}const X=un(de.current.get(I.uid))??un(xe.current)??{x:window.innerWidth/2,y:window.innerHeight/2},ye=new Map;for(let le=0;le<5;le+=1){const Be=un(je.current.get(le));Be&&ye.set(le,Be)}const we=new Map,Oe=new Map;for(let le=0;le<N.activeCustomers.length;le+=1){const Be=un(ue.current.get(le));Be&&we.set(le,Be);const he=N.activeCustomers[le];if(he)for(let Le=0;Le<he.items.length;Le+=1){const We=un(Fe.current.get(`${le}_${Le}`));We&&Oe.set(`${le}_${Le}`,We)}}const Ce=An(),Ie=Fo(N,{type:"CLICK_TILE",tileUid:I.uid,elapsedMs:Ce});if(Ie===N){V.playClick();return}V.playPick(),U(Ie),i===1&&!p&&!F&&(Z(!0),h());const Ge=Ie.lastEvents;let He=220;for(const le of Ge){if(le.type==="tile_to_customer"&&!le.isChain){const Be=`${le.customerSlotIndex}_${le.itemIndex}`,he=Oe.get(Be)??we.get(le.customerSlotIndex)??{x:window.innerWidth/2,y:120};V.playServe(le.combo),K(Le=>({...Le,[Be]:!0})),($n=A.current)==null||$n.launchFood({foodId:le.foodId,from:X,to:he,size:60,durationMs:205,startRotation:I.rotation,onLand:()=>{var Le;K(We=>{const Ye={...We};return delete Ye[Be],Ye}),On(`cust_${Be}`),(Le=A.current)==null||Le.spawnBurst({x:he.x,y:he.y,count:6})}}),le.combo>=2&&le.comboBonus>0&&((mr=A.current)==null||mr.spawnToast({text:`${le.combo} 连击 +${le.comboBonus}`,x:he.x,y:he.y-22,tone:"combo",delayMs:120,durationMs:780})),He=Math.max(He,240)}if(le.type==="tile_to_tray"){const Be=ye.get(le.trayIndex)??{x:window.innerWidth/2,y:window.innerHeight-110};V.playToTray(),ke(he=>({...he,[le.trayIndex]:!0})),(gn=A.current)==null||gn.launchFood({foodId:le.foodId,from:X,to:Be,size:56,durationMs:195,startRotation:I.rotation,onLand:()=>{ke(he=>{const Le={...he};return delete Le[le.trayIndex],Le}),On(`tray_${le.trayIndex}`)}}),He=Math.max(He,220)}if(le.type==="tiles_uncovered"&&le.tileUids.length>0){const Be={};for(const he of le.tileUids)Be[he]=!0;k(he=>({...he,...Be})),ft(()=>{k(he=>{const Le={...he};for(const We of le.tileUids)delete Le[We];return Le})},340)}le.type}const vt=Ge.filter(le=>le.type==="tile_to_customer"&&le.isChain);if(vt.length>0){const le=un(xe.current)??{x:window.innerWidth/2,y:window.innerHeight*.45},Be={};for(const he of vt){const Le=he.fromTrayIndex;if(Le===void 0)continue;const We=N.tiles.find(Ye=>Ye.uid===he.tileUid);We&&(Be[Le]=We)}Object.keys(Be).length>0&&be(he=>({...he,...Be})),(kt=A.current)==null||kt.spawnToast({text:`连锁解套 ×${vt.length}！`,subText:vt.length>=2?"多米诺爆单爽翻天~":"空盘秒腾位！",x:le.x,y:le.y-28,tone:"chain",delayMs:165,durationMs:1080}),vt.forEach((he,Le)=>{var Hn;const We=190+Le*120,Ye=he.fromTrayIndex??0,hr=ye.get(Ye)??{x:window.innerWidth/2,y:window.innerHeight-110},Jt=we.get(he.customerSlotIndex)??{x:window.innerWidth/2,y:120};(Hn=A.current)==null||Hn.launchFood({foodId:he.foodId,from:hr,to:Jt,size:58,durationMs:215,delayMs:We,isChain:!0,onStart:()=>{be(Se=>{if(!(Ye in Se))return Se;const $t={...Se};return delete $t[Ye],$t}),V.playChainServe(he.chainStep),w(Se=>({...Se,[Ye]:!0})),ft(()=>{w(Se=>{const $t={...Se};return delete $t[Ye],$t})},260)},onLand:()=>{var Se,$t;On(`cust_card_${he.customerSlotIndex}`),(Se=A.current)==null||Se.spawnBurst({x:Jt.x,y:Jt.y,color:"#5CE69A",count:9}),he.comboBonus>0&&(($t=A.current)==null||$t.spawnToast({text:`+${he.comboBonus}`,x:Jt.x+(Le%2===0?-34:34),y:Jt.y+20,tone:"combo",durationMs:680}))}}),He=Math.max(He,We+250)})}Ge.filter(le=>le.type==="customer_completed").forEach((le,Be)=>{var Ye;const he=240+Be*140+(vt.length>0&&Be>0?180:0),Le=we.get(le.slotIndex)??{x:window.innerWidth/2,y:120},We=[];le.speedBonus>=50?We.push(`极速+${le.speedBonus}`):le.speedBonus>0&&We.push(`热乎+${le.speedBonus}`),le.specialBonus>0&&We.push(`准时达+${le.specialBonus}`),ft(()=>{V.playCustomerComplete()},he),(Ye=A.current)==null||Ye.spawnToast({text:`+${le.reputationGained} 口碑`,subText:We.length>0?We.join(" · "):void 0,x:Le.x,y:Math.max(76,Le.y-34),tone:le.specialBonus>0?"special":"score",delayMs:he,durationMs:le.specialBonus>0?1280:980})}),Ie.status==="won"&&cn.current!==a?(cn.current=a,_(!0),ft(()=>{V.playWin(),y(Ie)},Math.max(580,He+220))):Ie.status==="failed"&&cn.current!==a&&(cn.current=a,ft(()=>{V.playFail(),j(Ie)},Math.max(420,He+160)))},[L,N,An,i,p,F,h,ft,On,a,y,j]),Qn=R.useCallback(()=>{var ye;if(L||!Yl(N,"undo"))return;V.unlock();const I=Fo(N,{type:"USE_TOOL",tool:"undo"});if(I===N)return;V.playUndo(),K({}),ke({}),be({}),U(I);const X=un(xe.current);X&&((ye=A.current)==null||ye.spawnToast({text:"撤回一步啦",x:X.x,y:X.y+40,tone:"info",durationMs:700}))},[L,N]),Qt=R.useCallback(()=>{var Oe,Ce;if(L||!Yl(N,"addTray"))return;V.unlock();const I=Fo(N,{type:"USE_TOOL",tool:"addTray"});if(I===N)return;V.playUnlockTray(),U(I);const X=I.lastEvents.find(Ie=>Ie.type==="tool_used"),ye=X&&X.type==="tool_used"&&X.trayIndex!==void 0?X.trayIndex:4;ce(ye),ft(()=>ce(null),580);const we=un(je.current.get(ye));we&&((Oe=A.current)==null||Oe.spawnBurst({x:we.x,y:we.y,color:"#4DD0E1",count:10}),(Ce=A.current)==null||Ce.spawnToast({text:"第 5 盘已解锁！",x:we.x,y:we.y-36,tone:"unlock",durationMs:1050}))},[L,N,ft]),fn=R.useMemo(()=>Math.max(220,Math.floor(Math.min(z.width,z.height))),[z.width,z.height]),Ro=R.useMemo(()=>Math.round(fn*(Wn/100)),[fn]),zt=R.useMemo(()=>N.tiles.filter(I=>I.status==="board").sort((I,X)=>I.layer-X.layer||I.uid.localeCompare(X.uid)),[N.tiles]),Or=R.useCallback((I,X)=>{const ye=xe.current;if(X&&ye&&(X.clientX!==0||X.clientY!==0)){const we=ye.getBoundingClientRect();if(we.width>0&&we.height>0){const Oe=(X.clientX-we.left)/we.width*100,Ce=(X.clientY-we.top)/we.height*100;if(!Qs(I,Oe,Ce,Wn,0)){let Ie=null;for(let Ge=zt.length-1;Ge>=0;Ge-=1){const He=zt[Ge];if(Qs(He,Oe,Ce,Wn,0)){Ie=He;break}}if(!Ie)for(let Ge=zt.length-1;Ge>=0;Ge-=1){const He=zt[Ge];if(He.coveredBy.length===0&&Qs(He,Oe,Ce,Wn,1)){Ie=He;break}}if(Ie){Un(Ie);return}return}}}Un(I)},[zt,Un]),Bo=R.useMemo(()=>{if(i!==1||p||F)return null;const I=zt.find(X=>X.coveredBy.length===0&&Dn(N.activeCustomers,X.foodId,N.elapsedMs)!==null);return(I==null?void 0:I.uid)??null},[i,p,F,zt,N.activeCustomers,N.elapsedMs]),Ur=R.useMemo(()=>{const I=new Map;for(const X of N.tiles)I.set(X.uid,X);return I},[N.tiles]),sr=t0(N),ar=ea(N.toolsRemaining),Et=N.score+ar,[Xt,ur]=N.config.starThresholds,pn=Math.max(N.benchmarkScore,ur,Et,1),Wo=Math.min(100,Math.round(N.score/pn*100)),ri=Math.min(100,Math.round(Et/pn*100)),Qr=Math.min(100,Math.round(Xt/pn*100)),$r=Math.min(100,Math.round(ur/pn*100)),cr=Et>=ur?3:Et>=Xt?2:1,dr=N.traySlots.filter(I=>!I.locked),mn=dr.filter(I=>I.tileUid!==null).length>=Math.max(1,dr.length-1),hn=Yl(N,"undo"),fr=Yl(N,"addTray"),pr=N.traySlots.some(I=>I.locked),Ao=(I,X)=>{if(!I)return o.jsx("div",{ref:he=>{he?ue.current.set(X,he):ue.current.delete(X)},className:"nm-gb-customer-slot nm-gb-customer-slot--empty","data-customer-slot":X,children:o.jsx("span",{className:"nm-gb-empty-pill",children:"已结账 · 歇口茶"})},`empty_${X}`);const ye=I.items.filter(he=>!he.fulfilled).length,we=ye===1&&I.items.length>=2,Oe=ti(I),Ce=Oe?gd(I,N.elapsedMs):null,Ie=Ce!==null?Math.ceil(Ce/1e3):null,Ge=I.bonusTimerSec??18,He=Ce!==null?Math.max(0,Math.min(1,Ce/(Ge*1e3))):0,vt=Ie!==null&&Ie<=3?"#ff8a3d":Ie!==null&&Ie<=6?"#ffd54f":"#5ce69a",xn=17.5,$n=2*Math.PI*xn,mr=$n*(1-He),gn=ye===0?"happy":Oe&&Ie!==null&&Ie<=12?"urgent":"waiting",kt=em(I.type,I.avatarId),le=I.items.length>=3,Be=!!se[`cust_card_${X}`];return o.jsxs("div",{ref:he=>{he?ue.current.set(X,he):ue.current.delete(X)},"data-customer-slot":X,"data-customer-type":I.type,"data-delivery-expired":I.bonusExpired?"true":"false",className:["nm-gb-customer-slot",Be?"nm-gb-jelly":""].filter(Boolean).join(" "),children:[o.jsx("div",{className:"nm-gb-comic-bubble-wrap",children:o.jsxs("div",{className:["nm-gb-comic-bubble",we?"nm-gb-comic-bubble--almost":"",Oe?"nm-gb-comic-bubble--delivery":""].filter(Boolean).join(" "),title:I.line,children:[I.type==="delivery"?o.jsx("span",{className:["nm-gb-bubble-badge",Oe?"nm-gb-bubble-badge--delivery":"nm-gb-bubble-badge--expired"].join(" "),children:Oe?"准时 +150":"超时不判负"}):we?o.jsx("span",{className:"nm-gb-bubble-badge",children:"差 1 样换客"}):null,o.jsx("span",{className:"nm-gb-comic-text",children:I.line}),o.jsx("span",{className:"nm-gb-comic-tail-border","aria-hidden":"true"}),o.jsx("span",{className:"nm-gb-comic-tail-fill","aria-hidden":"true"})]})}),o.jsxs("div",{className:"nm-gb-standee-stage",children:[kt?o.jsx("img",{src:kt,alt:I.displayName??"夜宵食客",draggable:!1,className:["nm-gb-standee-img",gn==="urgent"?"nm-gb-standee-img--urgent":"",gn==="happy"?"nm-gb-standee-img--happy":""].filter(Boolean).join(" ")}):o.jsx(Cd,{type:I.type,avatarId:I.avatarId,mood:gn,size:104}),Oe&&Ie!==null&&o.jsxs("div",{className:"nm-gb-delivery-ring-badge",children:[o.jsxs("svg",{className:"nm-gb-timer-ring",viewBox:"0 0 42 42","aria-hidden":"true","data-testid":`delivery-ring-${X}`,children:[o.jsx("circle",{cx:"21",cy:"21",r:xn,fill:"none",stroke:"rgba(255,255,255,0.22)",strokeWidth:"3.5"}),o.jsx("circle",{cx:"21",cy:"21",r:xn,fill:"none",stroke:vt,strokeWidth:"3.5",strokeLinecap:"round",strokeDasharray:$n,strokeDashoffset:mr,style:{transition:"stroke-dashoffset 100ms linear, stroke 200ms ease"}})]}),o.jsxs("span",{className:["nm-gb-timer-num",Ie<=3?"nm-gb-timer-num--crit":Ie<=6?"nm-gb-timer-num--warn":""].filter(Boolean).join(" "),"data-testid":`delivery-timer-${X}`,children:[Ie,"s"]})]}),o.jsx("div",{className:"nm-gb-body-orders","aria-label":"食客订单",children:I.items.map((he,Le)=>{var Hn;const We=`${X}_${Le}`,Ye=he.fulfilled&&!Y[We],hr=!!se[`cust_${We}`],Jt=((Hn=Xs(he.foodId))==null?void 0:Hn.shortName)??he.foodId;return o.jsxs("div",{ref:Se=>{Se?Fe.current.set(We,Se):Fe.current.delete(We)},"data-customer-item":We,"data-food-id":he.foodId,"data-fulfilled":he.fulfilled?"true":"false",title:Jt,className:["nm-gb-order-slot",le?"nm-gb-order-slot--compact":"",Ye?"nm-gb-order-slot--done":"",hr?"nm-gb-jelly":""].filter(Boolean).join(" "),children:[o.jsx(Ot,{foodId:he.foodId,size:le?31:38,compact:!0,style:{opacity:Ye?.85:1}}),Ye&&o.jsx("span",{className:"nm-gb-check-badge","aria-label":"已上菜",children:"✓"})]},`${I.uid}_${Le}`)})})]})]},I.uid)},Po=i===1&&!p&&!F&&N.status==="playing";return o.jsxs("div",{className:"nm-gb-root","data-testid":"game-board-view","data-week":i,children:[o.jsx("style",{children:L0}),o.jsx("section",{className:"nm-gb-top",children:o.jsx(Pr,{level:u,mode:"game",celebrate:J,children:o.jsxs("div",{className:"nm-gb-top-inner",children:[o.jsxs("header",{className:"nm-gb-hud",children:[o.jsxs("div",{className:"nm-gb-score-card",children:[o.jsxs("div",{className:"nm-gb-score-head",children:[o.jsxs("span",{className:"nm-gb-week-label",children:["第 ",i," 周"]}),o.jsxs("span",{className:"nm-gb-score-num","data-testid":"hud-score",children:["口碑 ",N.score,ar>0&&o.jsxs("span",{className:"nm-gb-score-est",children:["(预估",Et,")"]})]}),o.jsx("span",{className:"nm-gb-preview-stars","aria-label":`预计 ${cr} 星`,children:[1,2,3].map(I=>o.jsx("span",{className:I<=cr?"nm-gb-pstar-on":"nm-gb-pstar-off","aria-hidden":"true",children:"★"},I))})]}),o.jsxs("div",{className:"nm-gb-progress-wrap",role:"progressbar","aria-valuenow":Et,"aria-valuemin":0,"aria-valuemax":pn,"aria-label":"口碑星级实时预览",children:[o.jsx("div",{className:"nm-gb-progress-est",style:{width:`${ri}%`}}),o.jsx("div",{className:"nm-gb-progress-live",style:{width:`${Wo}%`}}),o.jsx("span",{className:"nm-gb-tick",style:{left:`${Qr}%`},title:`2★ ${Xt}`}),o.jsx("span",{className:"nm-gb-tick",style:{left:`${$r}%`},title:`3★ ${ur}`})]})]}),o.jsxs("div",{className:"nm-gb-hud-right",children:[o.jsxs("div",{className:"nm-gb-queue-pill","data-testid":"hud-remaining-customers",children:[o.jsx("span",{children:"剩"}),o.jsx("span",{children:sr}),o.jsx("span",{children:"位"})]}),o.jsx("button",{type:"button",className:"nm-gb-icon-btn","aria-label":d?"关闭音效":"开启音效",onClick:()=>{V.unlock(),f()},children:d?"🔊":"🔇"}),o.jsx("button",{type:"button",className:"nm-gb-icon-btn","aria-label":"重开本关",title:"重开本关",onClick:()=>{V.unlock(),V.playClick(),g()},children:"↺"}),o.jsx("button",{type:"button",className:"nm-gb-icon-btn","aria-label":"暂停",title:"暂停","data-testid":"hud-pause-btn",onClick:()=>{V.unlock(),V.playClick(),S(!0)},children:"⏸"})]})]}),o.jsx("div",{className:"nm-gb-customers",style:{gridTemplateColumns:`repeat(${N.activeCustomers.length}, minmax(0, 1fr))`},children:N.activeCustomers.map((I,X)=>Ao(I,X))})]})})}),o.jsx("section",{className:"nm-gb-mid","aria-label":"摊位食材盘面",children:o.jsxs("div",{ref:W,className:"nm-gb-mat",children:[o.jsx("div",{ref:xe,className:"nm-gb-board-layer","data-testid":"game-board-area",style:{width:fn,height:fn},children:zt.map(I=>{const X=I.coveredBy.length>0,ye=!!D[I.uid],we=Q===I.uid,Oe=I.uid===Bo;return o.jsx("div",{ref:Ce=>{Ce?de.current.set(I.uid,Ce):de.current.delete(I.uid)},"data-tile-uid":I.uid,"data-food-id":I.foodId,"data-layer":I.layer,"data-covered":X?"true":"false",className:"nm-gb-tile-wrap",style:{left:`${I.x}%`,top:`${I.y}%`,zIndex:I.layer*10+(ye?5:0)},onClick:X?Ce=>Or(I,Ce):void 0,children:o.jsx("div",{className:["nm-gb-tile-inner",ye?"nm-gb-tile--uncovered":"",we?"nm-gb-tile--blocked":""].filter(Boolean).join(" "),children:o.jsx(Ot,{foodId:I.foodId,size:Ro,covered:X,rotation:I.rotation,interactive:!X&&N.status==="playing",highlighted:Oe,onClick:X?void 0:Ce=>Or(I,Ce)})})},I.uid)})}),Po&&o.jsxs("div",{className:"nm-gb-tutorial-pill",role:"status","data-testid":"tutorial-bubble",children:[o.jsx("span",{"aria-hidden":"true",children:"💡"}),o.jsx("span",{children:"点亮的食物直接上菜，挡路的会暂存空盘"}),o.jsx("button",{type:"button",className:"nm-gb-tutorial-close","aria-label":"收起提示",onClick:()=>{V.playClick(),Z(!0),h()},children:"×"})]})]})}),o.jsxs("section",{className:"nm-gb-bottom","aria-label":"空盘暂存与夜市工具栏",children:[o.jsx("div",{className:"nm-gb-tray-section",children:o.jsx("div",{className:"nm-gb-tray-row","data-testid":"tray-row",children:N.traySlots.map(I=>{const X=I.tileUid&&!ze[I.index]?Ur.get(I.tileUid):Ne[I.index],ye=!!se[`tray_${I.index}`],we=G===I.index,Oe=!!ee[I.index];return I.locked?o.jsxs("div",{ref:Ce=>{Ce?je.current.set(I.index,Ce):je.current.delete(I.index)},role:"button",tabIndex:fr?0:-1,"aria-label":"锁定空盘位，点击使用临时加盘道具解锁","data-tray-slot":I.index,"data-locked":"true",className:"nm-gb-tray-slot nm-gb-tray-slot--locked",onClick:Qt,onKeyDown:Ce=>{(Ce.key==="Enter"||Ce.key===" ")&&(Ce.preventDefault(),Qt())},children:[o.jsx("span",{className:"nm-gb-lock-icon","aria-hidden":"true",children:"🔒"}),o.jsx("span",{className:"nm-gb-lock-label",children:fr?"点此加盘":"加盘解锁"})]},I.index):o.jsx("div",{ref:Ce=>{Ce?je.current.set(I.index,Ce):je.current.delete(I.index)},"data-tray-slot":I.index,"data-locked":"false","data-occupied":I.tileUid?"true":"false",className:["nm-gb-tray-slot",X?"nm-gb-tray-slot--occupied":"",ye?"nm-gb-jelly":"",we?"nm-gb-tray-slot--unlock-flash":"",Oe?"nm-gb-tray-slot--chain-glow":"",!X&&mn?"nm-gb-tray-slot--danger":""].filter(Boolean).join(" "),children:X?o.jsx(Ot,{foodId:X.foodId,size:52,compact:!0,rotation:Math.round(X.rotation*.35),style:{width:"96%",height:"96%"}}):o.jsx("span",{className:"nm-gb-plate-rim","aria-hidden":"true"})},I.index)})})}),o.jsxs("div",{className:"nm-gb-toolbar","aria-label":"夜市绝活工具栏",children:[o.jsxs("button",{type:"button",className:"nm-gb-tool-btn",disabled:!hn,"data-testid":"tool-undo-btn",onClick:Qn,children:[o.jsxs("span",{className:"nm-gb-tool-text",children:[o.jsx("span",{className:"nm-gb-tool-name",children:"↩ 撤回一步"}),o.jsx("span",{className:"nm-gb-tool-sub",children:"哎呀拿错了"})]}),o.jsxs("span",{className:`nm-gb-tool-count ${N.toolsRemaining.undo===0?"nm-gb-tool-count--empty":""}`,children:["×",N.toolsRemaining.undo]})]}),o.jsxs("button",{type:"button",className:"nm-gb-tool-btn nm-gb-tool-btn--add",disabled:!fr,"data-testid":"tool-add-tray-btn",onClick:Qt,children:[o.jsxs("span",{className:"nm-gb-tool-text",children:[o.jsx("span",{className:"nm-gb-tool-name",children:"＋ 临时加盘"}),o.jsx("span",{className:"nm-gb-tool-sub",children:pr?"解锁第5格":i===1?"教学全开":"已开5格"})]}),o.jsx("span",{className:["nm-gb-tool-count",pr&&N.toolsRemaining.addTray>0?"nm-gb-tool-count--cyan":"nm-gb-tool-count--empty"].join(" "),children:pr?`×${N.toolsRemaining.addTray}`:"全开"})]}),o.jsxs("div",{className:"nm-gb-bonus-chip",title:`结算时每保留 1 次免费工具 +${Ys} 口碑`,children:["省1次",o.jsx("br",{}),"+",Ys,"分"]})]})]}),o.jsx(j0,{ref:A}),L&&o.jsx("div",{className:"nm-gb-pause-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-pause-title",onClick:()=>S(!1),children:o.jsxs("div",{className:"nm-gb-pause-card nm-anim-pop-in",onClick:I=>I.stopPropagation(),children:[o.jsxs("h2",{id:"nm-pause-title",className:"nm-gb-pause-title",children:["歇口气 · 第 ",i," 周"]}),o.jsxs("div",{className:"nm-gb-pause-stats",children:[o.jsxs("div",{children:[o.jsxs("strong",{children:[N.completedCustomerCount,"/",N.totalCustomerCount]}),"已服务食客"]}),o.jsxs("div",{children:[o.jsx("strong",{children:N.score}),"当前口碑"]}),o.jsxs("div",{children:[o.jsxs("strong",{children:["+",ar]}),"工具结余预估"]})]}),o.jsx("button",{type:"button",className:"nm-gb-pause-btn-primary",onClick:()=>{V.playClick(),S(!1)},children:"继续出摊"}),o.jsx("button",{type:"button",className:"nm-gb-pause-btn-sec",onClick:()=>{V.playClick(),S(!1),g()},children:"重新开始本关"}),o.jsx("button",{type:"button",className:"nm-gb-pause-btn-sec",onClick:()=>{V.playClick(),f()},children:d?"🔊 音效：开启":"🔇 音效：静音"}),o.jsx("button",{type:"button",className:"nm-gb-pause-btn-sec",onClick:()=>{V.playClick(),S(!1),b()},children:"返回主界面"})]})})]})}const oa="night_market_stall_progress_v1",Ed=1,Xl=new Set(rm);let Jl=null,No=null;const Zs=new Set;function Dr(){return{version:Ed,totalStars:0,currentStallLevel:1,weekRecords:{},unlockedFoods:[],soldCounts:{},soundEnabled:!0,musicEnabled:!1,tutorialSeen:!1}}function la(){try{return typeof window>"u"||!window.localStorage?null:window.localStorage}catch{return null}}function Fd(i){const a={};for(const[u,d]of Object.entries(i.weekRecords))a[Number(u)]={...d};return{...i,weekRecords:a,unlockedFoods:[...i.unlockedFoods],soldCounts:{...i.soldCounts}}}function _0(i){const a=typeof i=="number"&&Number.isFinite(i)?Math.floor(i):0;return a>=3?3:a===2?2:a===1?1:0}function Lo(i){return typeof i!="number"||!Number.isFinite(i)?0:Math.max(0,Math.floor(i))}function Md(i){let a=0;for(const u of Object.values(i))u.cleared&&(a+=u.bestStars);return a}function Nd(i){const a=Dr();if(!i||typeof i!="object")return a;const u=i,d={};if(u.weekRecords&&typeof u.weekRecords=="object")for(const[g,y]of Object.entries(u.weekRecords)){const j=Number(g);if(!Number.isInteger(j)||j<1||j>20||!y||typeof y!="object")continue;const M=y,N=_0(M.bestStars),U=!!M.cleared&&N>=1,L=Lo(M.clearCount),S=typeof M.lastClearedAt=="number"&&Number.isFinite(M.lastClearedAt)?M.lastClearedAt:void 0;d[j]={week:j,cleared:U,bestStars:U?N:0,bestScore:Lo(M.bestScore),clearCount:U?Math.max(1,L):L,...S!==void 0?{lastClearedAt:S}:{}}}const p=new Set;if(Array.isArray(u.unlockedFoods))for(const g of u.unlockedFoods)typeof g=="string"&&Xl.has(g)&&p.add(g);const f={};if(u.soldCounts&&typeof u.soldCounts=="object")for(const[g,y]of Object.entries(u.soldCounts)){if(!Xl.has(g))continue;const j=Lo(y);j>0&&(f[g]=j)}const h=Md(d),b=Kl(h);return{version:Ed,totalStars:h,currentStallLevel:b,weekRecords:d,unlockedFoods:Array.from(p),soldCounts:f,soundEnabled:typeof u.soundEnabled=="boolean"?u.soundEnabled:a.soundEnabled,musicEnabled:typeof u.musicEnabled=="boolean"?u.musicEnabled:a.musicEnabled,tutorialSeen:typeof u.tutorialSeen=="boolean"?u.tutorialSeen:a.tutorialSeen}}function Ld(i){V.setMuted(!i.soundEnabled),V.setMusicEnabled(i.musicEnabled)}function z0(i){No=i,Jl=i;for(const a of Zs)a()}function I0(){const i=la();if(!i)return Jl?Fd(Jl):Dr();try{const a=i.getItem(oa);if(!a)return Dr();const u=JSON.parse(a);return Nd(u)}catch{return Dr()}}function Io(i){const a=Nd(i),u=la();if(u)try{u.setItem(oa,JSON.stringify(a))}catch{}return z0(a),Fd(a)}function ir(){return No||(No=I0(),Jl=No),No}function R0(i){return Zs.add(i),()=>{Zs.delete(i)}}function B0(i){const a=ir(),u=Kl(a.totalStars),d=Math.max(1,Math.min(20,Math.floor(i.week))),p=i.stars>=3?3:i.stars===2?2:1,f=Lo(i.score),h=typeof i.clearedAt=="number"&&Number.isFinite(i.clearedAt)?i.clearedAt:Date.now(),b=a.weekRecords[d],g=b!=null&&b.cleared?b.bestStars:0,y=(b==null?void 0:b.bestScore)??0,j=Math.max(g,p),M=Math.max(y,f),N=j>g,U=M>y,L=j-g,S={...a.weekRecords,[d]:{week:d,cleared:!0,bestStars:j,bestScore:M,clearCount:((b==null?void 0:b.clearCount)??0)+1,lastClearedAt:h}},F=new Set(a.unlockedFoods),Z=i.unlockFoods!==void 0?i.unlockFoods:lm(d).map(Q=>Q.id),z=[];for(const Q of Z)Xl.has(Q)&&(F.has(Q)||(F.add(Q),z.push(Q)));const q={...a.soldCounts};if(i.servedCountsByFood)for(const[Q,re]of Object.entries(i.servedCountsByFood)){if(!Xl.has(Q))continue;const se=Lo(re);if(se<=0)continue;const fe=Q;q[fe]=(q[fe]??0)+se}const J=Md(S),_=Kl(J),D=_>u;return{progress:Io({...a,weekRecords:S,unlockedFoods:Array.from(F),soldCounts:q}),previousStallLevel:u,newStallLevel:_,stallUpgraded:D,newlyUnlockedFoods:z,isNewBestScore:U,isNewBestStars:N,starsGained:L}}function Td(i){const a=ir(),u=Io({...a,soundEnabled:i});return V.setMuted(!i),u}function W0(){const i=ir();return Td(!i.soundEnabled)}function D0(i){const a=ir(),u=Io({...a,musicEnabled:i});return V.setMusicEnabled(i),u}function A0(i=!0){const a=ir();return Io({...a,tutorialSeen:i})}function P0(i){const a=ir(),u=Dr();i!=null&&i.preserveAudio&&(u.soundEnabled=a.soundEnabled,u.musicEnabled=a.musicEnabled);const d=la();if(d)try{d.removeItem(oa)}catch{}const p=Io(u);return Ld(p),p}function Xc(i,a){return i.weekRecords[a]}function O0(i,a=3){var u;for(let d=1;d<=a;d+=1)if(!((u=i.weekRecords[d])!=null&&u.cleared))return d;return a}function U0(){return{progress:R.useSyncExternalStore(R0,ir,Dr),recordWeekClear:B0,setSoundEnabled:Td,toggleSoundEnabled:W0,setMusicEnabled:D0,setTutorialSeen:A0,resetProgress:P0}}const Q0=[{week:1,title:"第1周：初出茅庐",subtitle:"小三轮试摊 · 5格空盘全开教学",highlightTag:"新手友好",implemented:!0,maxStars:3},{week:2,title:"第2周：熟客回头",subtitle:"解锁临时加盘 · 三层错位翻找",highlightTag:"临时加盘",implemented:!0,maxStars:3},{week:3,title:"第3周：外卖爆单",subtitle:"赶时间外卖小哥登场 · 18秒准时彩蛋",highlightTag:"特殊食客",implemented:!0,maxStars:3}],$0=[{week:4,tag:"3客·颠勺",milestone:!0},{week:5,tag:"阵型盘面"},{week:6,tag:"大胃王",milestone:!0},{week:7,tag:"吆喝叫号",milestone:!0},{week:8,tag:"5层叠放"},{week:9,tag:"14种菜品"},{week:10,tag:"美食博主",milestone:!0},{week:11,tag:"连击冲星"},{week:12,tag:"7层叠放"},{week:13,tag:"18种菜品"},{week:14,tag:"微醺大哥",milestone:!0},{week:15,tag:"群客同台"},{week:16,tag:"9层叠放"},{week:17,tag:"22种菜品"},{week:18,tag:"极限周转"},{week:19,tag:"100+食材"},{week:20,tag:"嘉年华",milestone:!0}],H0=`
.nm-home-root {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  background: linear-gradient(180deg, #14182b 0%, #171c33 52%, #111526 100%);
}

.nm-home-header {
  flex: 0 0 auto;
  position: relative;
  box-shadow: 0 10px 26px rgba(6, 9, 20, 0.48);
  z-index: 2;
}

.nm-home-header-inner {
  position: relative;
  z-index: 2;
  padding: 16px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nm-home-brand-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.nm-home-title {
  margin: 0;
  font-size: 25px;
  line-height: 1.15;
  font-weight: 900;
  letter-spacing: 1px;
  color: #fff6dc;
  text-shadow:
    0 2px 0 #4d2514,
    0 0 18px rgba(255, 183, 77, 0.62);
}

.nm-home-subtitle {
  display: inline-block;
  margin: 5px 0 0;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(14, 17, 32, 0.72);
  border: 1px solid rgba(255, 240, 214, 0.14);
  font-size: 11px;
  color: rgba(255, 240, 214, 0.92);
  letter-spacing: 0.4px;
  backdrop-filter: blur(4px);
}

.nm-home-star-pill {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(14, 17, 32, 0.72);
  border: 1px solid rgba(255, 213, 79, 0.45);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28);
  font-size: 12px;
  font-weight: 800;
  color: var(--nm-warm-gold);
  backdrop-filter: blur(6px);
}

.nm-home-stall-card {
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(14, 18, 34, 0.76);
  border: 1px solid rgba(255, 213, 79, 0.28);
  backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.nm-home-stall-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.nm-home-stall-name-wrap {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.nm-home-lv-badge {
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 900;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
  box-shadow: 0 2px 8px rgba(255, 183, 77, 0.35);
}

.nm-home-stall-name {
  font-size: 14px;
  font-weight: 800;
  color: var(--nm-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nm-home-stall-progress-label {
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 700;
  color: var(--nm-warm-amber);
}

.nm-home-progress-track {
  position: relative;
  height: 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45);
}

.nm-home-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #ff8a3d 0%, #ffb74d 55%, #ffd54f 100%);
  box-shadow: 0 0 10px rgba(255, 213, 79, 0.55);
  transition: width 360ms cubic-bezier(0.22, 1, 0.36, 1);
}

.nm-home-stall-hint {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  color: var(--nm-text-secondary);
}

.nm-home-stall-hint strong {
  color: var(--nm-warm-gold);
}

.nm-home-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 183, 77, 0.3) transparent;
}

.nm-home-body::-webkit-scrollbar {
  width: 4px;
}

.nm-home-body::-webkit-scrollbar-thumb {
  background: rgba(255, 183, 77, 0.32);
  border-radius: 999px;
}

.nm-home-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.nm-home-section-title {
  margin: 0;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--nm-text-primary);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.nm-home-section-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--nm-warm-amber);
  box-shadow: 0 0 8px var(--nm-warm-amber);
}

.nm-home-section-meta {
  font-size: 11px;
  color: var(--nm-text-muted);
}

.nm-home-week-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.nm-home-week-card {
  width: 100%;
  text-align: left;
  padding: 11px 12px;
  border-radius: 15px;
  border: 1.5px solid rgba(255, 248, 235, 0.14);
  background: linear-gradient(135deg, rgba(34, 42, 70, 0.96), rgba(26, 32, 54, 0.96));
  box-shadow: 0 6px 16px rgba(6, 9, 20, 0.36);
  display: flex;
  align-items: center;
  gap: 10px;
  transition: transform 150ms ease, border-color 180ms ease, box-shadow 180ms ease;
}

.nm-home-week-card:active {
  transform: scale(0.985);
}

.nm-home-week-card--selected {
  border-color: var(--nm-warm-amber);
  background: linear-gradient(135deg, rgba(55, 48, 72, 0.98), rgba(34, 38, 66, 0.98));
  box-shadow:
    0 0 0 1px rgba(255, 183, 77, 0.35),
    0 8px 22px rgba(255, 138, 61, 0.22);
}

.nm-home-week-card--locked {
  opacity: 0.56;
  cursor: not-allowed;
}

.nm-home-week-num {
  flex: 0 0 42px;
  height: 42px;
  border-radius: 12px;
  background: rgba(255, 183, 77, 0.16);
  border: 1px solid rgba(255, 183, 77, 0.32);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--nm-warm-gold);
  font-weight: 900;
  line-height: 1;
}

.nm-home-week-card--selected .nm-home-week-num {
  background: linear-gradient(145deg, #ffb74d, #ff8a3d);
  border-color: #ffe082;
  color: #2b1608;
}

.nm-home-week-num small {
  font-size: 9px;
  font-weight: 700;
  opacity: 0.85;
  margin-bottom: 1px;
}

.nm-home-week-num span {
  font-size: 16px;
}

.nm-home-week-info {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.nm-home-week-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.nm-home-week-title {
  font-size: 14px;
  font-weight: 800;
  color: var(--nm-text-primary);
}

.nm-home-tag {
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  color: #7eeaf7;
  background: rgba(77, 208, 225, 0.14);
  border: 1px solid rgba(77, 208, 225, 0.32);
}

.nm-home-tag--rec {
  color: #ff9bb0;
  background: rgba(255, 94, 126, 0.16);
  border-color: rgba(255, 94, 126, 0.36);
}

.nm-home-week-sub {
  font-size: 11px;
  line-height: 1.35;
  color: var(--nm-text-secondary);
}

.nm-home-week-score {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
}

.nm-home-stars-row {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  font-size: 14px;
  line-height: 1;
}

.nm-home-star--on {
  color: #ffd54f;
  text-shadow: 0 0 8px rgba(255, 213, 79, 0.55);
}

.nm-home-star--off {
  color: rgba(255, 255, 255, 0.2);
}

.nm-home-best-score {
  font-size: 11px;
  font-weight: 700;
  color: var(--nm-text-muted);
}

.nm-home-best-score--cleared {
  color: var(--nm-neon-green);
}

.nm-home-preview-box {
  padding: 10px 10px 11px;
  border-radius: 14px;
  background: rgba(20, 24, 42, 0.65);
  border: 1px dashed rgba(201, 207, 232, 0.2);
}

.nm-home-preview-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.nm-home-preview-badge {
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  color: #aeb6d8;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.nm-home-preview-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}

@media (max-width: 360px) {
  .nm-home-preview-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.nm-home-preview-item {
  padding: 6px 4px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.07);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: rgba(166, 174, 206, 0.72);
  text-align: center;
}

.nm-home-preview-item--milestone {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.13);
  color: rgba(196, 203, 228, 0.85);
}

.nm-home-preview-week {
  font-size: 11px;
  font-weight: 800;
  line-height: 1.1;
}

.nm-home-preview-tag {
  font-size: 9px;
  line-height: 1.15;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.nm-home-footer {
  flex: 0 0 auto;
  padding: 10px 14px 12px;
  background: linear-gradient(180deg, rgba(17, 21, 38, 0.85), rgba(13, 16, 30, 0.98));
  border-top: 1px solid rgba(255, 248, 235, 0.1);
  display: flex;
  flex-direction: column;
  gap: 9px;
  z-index: 3;
}

.nm-home-cta {
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #ff9f43 0%, #ff6b4a 58%, #ff5e7e 100%);
  color: #fff9f0;
  font-size: 16px;
  font-weight: 900;
  letter-spacing: 0.8px;
  box-shadow:
    0 5px 0 #a3322a,
    0 10px 24px rgba(255, 94, 126, 0.34);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: transform 120ms ease, box-shadow 120ms ease;
}

.nm-home-cta:active {
  transform: translateY(2px);
  box-shadow:
    0 3px 0 #a3322a,
    0 6px 14px rgba(255, 94, 126, 0.28);
}

.nm-home-cta-sub {
  font-size: 12px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
}

.nm-home-actions {
  display: grid;
  grid-template-columns: 1.45fr 1fr 1fr;
  gap: 7px;
}

.nm-home-action-btn {
  height: 38px;
  padding: 0 8px;
  border-radius: 11px;
  border: 1px solid rgba(255, 248, 235, 0.14);
  background: rgba(40, 48, 82, 0.72);
  color: var(--nm-text-primary);
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  white-space: nowrap;
  transition: transform 120ms ease, background 160ms ease;
}

.nm-home-action-btn:active {
  transform: scale(0.96);
}

.nm-home-action-btn--codex {
  background: linear-gradient(135deg, rgba(77, 208, 225, 0.2), rgba(40, 48, 82, 0.9));
  border-color: rgba(77, 208, 225, 0.36);
}

.nm-home-action-btn--muted {
  color: var(--nm-text-muted);
  background: rgba(26, 30, 50, 0.8);
}

.nm-home-action-btn--reset {
  color: #ffb0b8;
  border-color: rgba(255, 91, 107, 0.24);
}

.nm-home-codex-pill {
  padding: 1px 5px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 800;
  color: #102530;
  background: var(--nm-neon-cyan);
}

.nm-home-confirm-overlay {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(7, 9, 20, 0.72);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.nm-home-confirm-card {
  width: 100%;
  max-width: 320px;
  padding: 18px 16px 16px;
  border-radius: 18px;
  background: linear-gradient(180deg, #252c4b 0%, #191e36 100%);
  border: 1px solid rgba(255, 91, 107, 0.38);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
  text-align: center;
}

.nm-home-confirm-title {
  margin: 0;
  font-size: 16px;
  font-weight: 900;
  color: var(--nm-text-primary);
}

.nm-home-confirm-desc {
  margin: 8px 0 16px;
  font-size: 12px;
  line-height: 1.55;
  color: var(--nm-text-secondary);
}

.nm-home-confirm-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.nm-home-confirm-cancel {
  height: 40px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.08);
  color: var(--nm-text-primary);
  font-size: 13px;
  font-weight: 700;
}

.nm-home-confirm-danger {
  height: 40px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #ff5b6b, #d93c4f);
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  box-shadow: 0 4px 12px rgba(255, 91, 107, 0.35);
}
`;function V0({earned:i,max:a=3}){return o.jsx("span",{className:"nm-home-stars-row","aria-label":`已获得 ${i} 颗星，满分 ${a} 颗星`,children:Array.from({length:a}).map((u,d)=>{const p=d<i;return o.jsx("span",{className:p?"nm-home-star--on":"nm-home-star--off","aria-hidden":"true",children:"★"},d)})})}function q0({progress:i,weeks:a,initialSelectedWeek:u,onStartWeek:d,onOpenCodex:p,onToggleSound:f,onResetProgress:h,requireSequentialUnlock:b=!1,className:g=""}){var fe;const y=a&&a.length>0?a:Q0,j=y.reduce((Y,K)=>K.implemented!==!1?Math.max(Y,K.week):Y,1),M=O0(i,j),[N,U]=R.useState(u??M),[L,S]=R.useState(!1),F=R.useMemo(()=>S0(i.totalStars),[i.totalStars]),Z=Gt.length,z=R.useMemo(()=>{const Y=new Set(Gt.map(K=>K.id));return i.unlockedFoods.filter(K=>Y.has(K)).length},[i.unlockedFoods]),q=y.some(Y=>Y.week===N)?N:M,J=Y=>{var K;return!b||Y<=1?!0:!!((K=Xc(i,Y-1))!=null&&K.cleared)},_=Y=>{J(Y)&&(V.unlock(),V.playClick(),U(Y))},D=()=>{V.unlock(),V.playClick(),d(q)},k=()=>{V.unlock(),V.playClick(),p()},Q=()=>{V.unlock(),f()},re=()=>{V.unlock(),V.playClick(),S(!1),U(1),h()},se=F.next?`${F.totalStars}/${F.next.requiredStars} ★`:`${F.totalStars} ★ MAX`;return o.jsxs("div",{className:`nm-home-root ${g}`.trim(),children:[o.jsx("style",{children:H0}),o.jsx("header",{className:"nm-home-header",children:o.jsx(Pr,{level:F.current.level,mode:"home",children:o.jsxs("div",{className:"nm-home-header-inner",children:[o.jsxs("div",{className:"nm-home-brand-row",children:[o.jsxs("div",{children:[o.jsx("h1",{className:"nm-home-title",children:"夜宵出摊啦！"}),o.jsx("p",{className:"nm-home-subtitle",children:"按单翻找 · 空盘连锁解套 · 冲星升大排档"})]}),o.jsxs("div",{className:"nm-home-star-pill","data-testid":"home-total-stars",children:[o.jsx("span",{"aria-hidden":"true",children:"★"}),o.jsxs("span",{children:[i.totalStars," 星"]})]})]}),o.jsxs("div",{className:"nm-home-stall-card",children:[o.jsxs("div",{className:"nm-home-stall-top",children:[o.jsxs("div",{className:"nm-home-stall-name-wrap",children:[o.jsxs("span",{className:"nm-home-lv-badge",children:["Lv.",F.current.level]}),o.jsx("span",{className:"nm-home-stall-name",children:F.current.name})]}),o.jsx("span",{className:"nm-home-stall-progress-label",children:se})]}),o.jsx("div",{className:"nm-home-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":((fe=F.next)==null?void 0:fe.requiredStars)??F.totalStars,"aria-valuenow":F.totalStars,"aria-label":"摊位升级星数进度",children:o.jsx("div",{className:"nm-home-progress-fill",style:{width:`${F.progressPercent}%`}})}),o.jsx("div",{className:"nm-home-stall-hint",children:F.next?o.jsxs(o.Fragment,{children:[o.jsxs("span",{children:["再攒 ",o.jsxs("strong",{children:[F.starsToNext," ★"]})," 升级「",F.next.shortName,"」"]}),o.jsxs("span",{children:[F.progressPercent,"%"]})]}):o.jsxs(o.Fragment,{children:[o.jsx("span",{children:"已解锁巅峰大排档形态 · 夜市食神！"}),o.jsx("span",{children:"Lv.5"})]})})]})]})})}),o.jsxs("main",{className:"nm-home-body",children:[o.jsxs("section",{"aria-label":"第一阶段出摊关卡",children:[o.jsxs("div",{className:"nm-home-section-head",children:[o.jsxs("h2",{className:"nm-home-section-title",children:[o.jsx("span",{className:"nm-home-section-dot","aria-hidden":"true"}),"第一阶段 · 试玩精选"]}),o.jsx("span",{className:"nm-home-section-meta",children:"满 9 ★ · 5 ★ 升 Lv.2"})]}),o.jsx("div",{className:"nm-home-week-list",children:y.map(Y=>{const K=Xc(i,Y.week),ze=K!=null&&K.cleared?K.bestStars:0,ke=(K==null?void 0:K.bestScore)??0,Ne=J(Y.week),be=q===Y.week,G=Y.week===M&&!(K!=null&&K.cleared);return o.jsxs("button",{type:"button","data-testid":`week-card-${Y.week}`,disabled:!Ne,onClick:()=>_(Y.week),className:["nm-home-week-card",be?"nm-home-week-card--selected":"",Ne?"":"nm-home-week-card--locked"].filter(Boolean).join(" "),children:[o.jsxs("div",{className:"nm-home-week-num",children:[o.jsx("small",{children:"WEEK"}),o.jsx("span",{children:Y.week})]}),o.jsxs("div",{className:"nm-home-week-info",children:[o.jsxs("div",{className:"nm-home-week-title-row",children:[o.jsx("span",{className:"nm-home-week-title",children:Y.title}),G?o.jsx("span",{className:"nm-home-tag nm-home-tag--rec",children:"推荐"}):Y.highlightTag?o.jsx("span",{className:"nm-home-tag",children:Y.highlightTag}):null]}),o.jsx("span",{className:"nm-home-week-sub",children:Ne?Y.subtitle??"点击选中后开始出摊":`先通关第 ${Y.week-1} 周后解锁`})]}),o.jsxs("div",{className:"nm-home-week-score",children:[o.jsx(V0,{earned:ze,max:Y.maxStars??3}),o.jsx("span",{className:["nm-home-best-score",K!=null&&K.cleared?"nm-home-best-score--cleared":""].filter(Boolean).join(" "),children:K!=null&&K.cleared?`口碑 ${ke}`:"待出摊"})]})]},Y.week)})})]}),o.jsxs("section",{className:"nm-home-preview-box","aria-label":"第二阶段预告",children:[o.jsxs("div",{className:"nm-home-preview-banner",children:[o.jsx("h2",{className:"nm-home-section-title",style:{fontSize:12,color:"#aeb6d8"},children:"第 4~20 周 · 网红大排档逆袭路"}),o.jsx("span",{className:"nm-home-preview-badge",children:"第二阶段 · 敬请期待"})]}),o.jsx("div",{className:"nm-home-preview-grid",children:$0.map(Y=>o.jsxs("div",{className:["nm-home-preview-item",Y.milestone?"nm-home-preview-item--milestone":""].filter(Boolean).join(" "),"aria-disabled":"true",children:[o.jsxs("span",{className:"nm-home-preview-week",children:["W",Y.week]}),o.jsx("span",{className:"nm-home-preview-tag",children:Y.tag})]},Y.week))})]})]}),o.jsxs("footer",{className:"nm-home-footer",children:[o.jsxs("button",{type:"button",className:"nm-home-cta","data-testid":"home-start-btn",onClick:D,children:[o.jsx("span",{children:"开始出摊"}),o.jsxs("span",{className:"nm-home-cta-sub",children:["第 ",q," 周"]})]}),o.jsxs("div",{className:"nm-home-actions",children:[o.jsxs("button",{type:"button",className:"nm-home-action-btn nm-home-action-btn--codex","data-testid":"home-codex-btn",onClick:k,children:[o.jsx("span",{children:"美食图鉴"}),o.jsxs("span",{className:"nm-home-codex-pill",children:[z,"/",Z]})]}),o.jsxs("button",{type:"button",className:["nm-home-action-btn",i.soundEnabled?"":"nm-home-action-btn--muted"].filter(Boolean).join(" "),"data-testid":"home-sound-btn",onClick:Q,"aria-pressed":i.soundEnabled,children:[o.jsx("span",{"aria-hidden":"true",children:i.soundEnabled?"🔊":"🔇"}),o.jsx("span",{children:i.soundEnabled?"音效开":"已静音"})]}),o.jsx("button",{type:"button",className:"nm-home-action-btn nm-home-action-btn--reset","data-testid":"home-reset-btn",onClick:()=>{V.unlock(),V.playClick(),S(!0)},children:o.jsx("span",{children:"重置进度"})})]})]}),L&&o.jsx("div",{className:"nm-home-confirm-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-reset-confirm-title",onClick:()=>S(!1),children:o.jsxs("div",{className:"nm-home-confirm-card nm-anim-pop-in",onClick:Y=>Y.stopPropagation(),children:[o.jsx("h3",{id:"nm-reset-confirm-title",className:"nm-home-confirm-title",children:"确认清空全部出摊进度？"}),o.jsx("p",{className:"nm-home-confirm-desc",children:"各周星级、最高口碑、摊位升级进度以及已解锁的美食图鉴和售出份数都将被重置为初始状态，无法撤销。"}),o.jsxs("div",{className:"nm-home-confirm-actions",children:[o.jsx("button",{type:"button",className:"nm-home-confirm-cancel",onClick:()=>{V.playClick(),S(!1)},children:"先留着"}),o.jsx("button",{type:"button",className:"nm-home-confirm-danger","data-testid":"home-reset-confirm-btn",onClick:re,children:"确认重置"})]})]})})]})}const Jc=`
.nm-result-overlay {
  position: fixed;
  inset: 0;
  z-index: 55;
  background: rgba(7, 10, 22, 0.8);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px;
}

.nm-result-card {
  width: 100%;
  max-width: 396px;
  max-height: min(92dvh, 760px);
  border-radius: 24px;
  background: linear-gradient(180deg, #252d4f 0%, #161b31 100%);
  border: 1.5px solid rgba(255, 213, 79, 0.36);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.68);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  padding: 18px 16px 16px;
  gap: 13px;
}

.nm-result-card--failed {
  border-color: rgba(255, 91, 107, 0.42);
  background: linear-gradient(180deg, #2c243c 0%, #16192c 100%);
}

.nm-result-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.nm-result-week-pill {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  color: var(--nm-text-secondary);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.nm-result-title {
  margin: 2px 0 0;
  font-size: 24px;
  font-weight: 900;
  letter-spacing: 0.6px;
  color: #fff6dc;
  text-shadow: 0 0 18px rgba(255, 183, 77, 0.45);
}

.nm-result-title--failed {
  font-size: 21px;
  color: #ffd5da;
  text-shadow: 0 0 16px rgba(255, 91, 107, 0.35);
}

.nm-result-stars {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 4px 0 2px;
}

.nm-result-star {
  font-size: 40px;
  line-height: 1;
  display: inline-block;
  color: rgba(255, 255, 255, 0.18);
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.45));
}

.nm-result-star--mid {
  font-size: 48px;
  transform: translateY(-4px);
}

@keyframes nm-star-ignite {
  0% {
    transform: scale(0.25) rotate(-28deg);
    opacity: 0.2;
    color: rgba(255, 255, 255, 0.25);
  }
  58% {
    transform: scale(1.28) rotate(8deg);
    opacity: 1;
    color: #ffe57f;
  }
  100% {
    transform: scale(1) rotate(0deg);
    opacity: 1;
    color: #ffd54f;
  }
}

@keyframes nm-star-ignite-mid {
  0% {
    transform: translateY(-4px) scale(0.25) rotate(-28deg);
    opacity: 0.2;
    color: rgba(255, 255, 255, 0.25);
  }
  58% {
    transform: translateY(-6px) scale(1.32) rotate(6deg);
    opacity: 1;
    color: #ffe57f;
  }
  100% {
    transform: translateY(-4px) scale(1) rotate(0deg);
    opacity: 1;
    color: #ffd54f;
  }
}

.nm-result-star--lit {
  color: #ffd54f;
  text-shadow:
    0 0 18px rgba(255, 213, 79, 0.85),
    0 3px 0 #9e5a10;
  animation: nm-star-ignite 460ms cubic-bezier(0.22, 1.45, 0.36, 1) both;
}

.nm-result-star--mid.nm-result-star--lit {
  animation-name: nm-star-ignite-mid;
}

.nm-result-total-box {
  padding: 11px 12px;
  border-radius: 15px;
  background: rgba(14, 17, 32, 0.58);
  border: 1px solid rgba(255, 213, 79, 0.22);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nm-result-total-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.nm-result-total-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--nm-text-secondary);
}

.nm-result-total-value {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 26px;
  font-weight: 900;
  color: var(--nm-warm-gold);
  line-height: 1;
}

.nm-result-record-tag {
  padding: 2px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 800;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ff9f43);
}

.nm-result-threshold-bar {
  position: relative;
  height: 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: visible;
  margin-top: 2px;
}

.nm-result-threshold-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #ff8a3d 0%, #ffd54f 100%);
  box-shadow: 0 0 10px rgba(255, 213, 79, 0.5);
  transition: width 460ms ease;
}

.nm-result-threshold-tick {
  position: absolute;
  top: -3px;
  width: 2px;
  height: 14px;
  border-radius: 2px;
  background: rgba(255, 248, 235, 0.8);
  transform: translateX(-50%);
}

.nm-result-threshold-legend {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: var(--nm-text-muted);
}

.nm-result-breakdown {
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.09);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.nm-result-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
}

.nm-result-row-label {
  color: var(--nm-text-secondary);
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.nm-result-row-val {
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--nm-text-primary);
}

.nm-result-row-val--zero {
  color: var(--nm-text-muted);
  font-weight: 600;
}

.nm-result-row-val--bonus {
  color: var(--nm-neon-green);
}

.nm-result-unlock-box {
  padding: 10px 12px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(77, 208, 225, 0.14), rgba(255, 183, 77, 0.12));
  border: 1px solid rgba(77, 208, 225, 0.36);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nm-result-unlock-title {
  margin: 0;
  font-size: 12px;
  font-weight: 800;
  color: #9df0fa;
  display: flex;
  align-items: center;
  gap: 5px;
}

.nm-result-unlock-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.nm-result-unlock-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 9px 4px 4px;
  border-radius: 999px;
  background: rgba(14, 17, 32, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.16);
  font-size: 12px;
  font-weight: 700;
  color: var(--nm-text-primary);
}

.nm-result-upgrade-banner {
  padding: 9px 12px;
  border-radius: 13px;
  border: 1px solid rgba(255, 213, 79, 0.5);
  background: linear-gradient(135deg, rgba(255, 183, 77, 0.24), rgba(255, 94, 126, 0.2));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  line-height: 1.4;
  font-weight: 800;
  color: #fff3d1;
}

.nm-result-upgrade-btn {
  flex-shrink: 0;
  padding: 4px 9px;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
  color: #2b1608;
  font-size: 11px;
  font-weight: 900;
}

.nm-result-fail-hero {
  font-size: 46px;
  line-height: 1;
  padding: 4px 0;
}

.nm-result-fail-desc {
  margin: 0;
  text-align: center;
  font-size: 13px;
  line-height: 1.55;
  color: var(--nm-text-secondary);
}

.nm-result-fail-stats {
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(14, 17, 32, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-around;
  text-align: center;
}

.nm-result-fail-stat-val {
  display: block;
  font-size: 18px;
  font-weight: 900;
  color: var(--nm-warm-amber);
}

.nm-result-fail-stat-label {
  font-size: 11px;
  color: var(--nm-text-muted);
}

.nm-result-fail-tip {
  padding: 9px 11px;
  border-radius: 12px;
  background: rgba(255, 183, 77, 0.1);
  border: 1px solid rgba(255, 183, 77, 0.24);
  font-size: 11px;
  line-height: 1.5;
  color: #ffe2b3;
}

.nm-result-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 2px;
}

.nm-result-btn-primary {
  width: 100%;
  height: 45px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #ff9f43 0%, #ff6b4a 55%, #ff5e7e 100%);
  color: #fff9f0;
  font-size: 15px;
  font-weight: 900;
  box-shadow:
    0 4px 0 #a3322a,
    0 8px 20px rgba(255, 94, 126, 0.32);
}

.nm-result-btn-primary:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 #a3322a;
}

.nm-result-sub-btns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.nm-result-btn-secondary {
  height: 40px;
  border-radius: 12px;
  border: 1px solid rgba(255, 248, 235, 0.16);
  background: rgba(255, 255, 255, 0.08);
  color: var(--nm-text-primary);
  font-size: 13px;
  font-weight: 700;
}

.nm-result-btn-secondary:active {
  transform: scale(0.97);
}
`;function Y0(i){return i===3?"夜市食神！":i===2?"好评如潮！":"顺利收摊！"}function Z0({open:i,status:a,week:u,weekTitle:d,scoreBreakdown:p,newlyUnlockedFoods:f=[],isNewBestScore:h=!1,isNewBestStars:b=!1,servedCustomers:g,totalCustomers:y,currentScore:j,hasNextWeek:M=!1,nextWeek:N,stallUpgraded:U=!1,newStallLevel:L,onNextWeek:S,onRetry:F,onBackHome:Z,onViewUpgrade:z}){if(!i)return null;const q=N??u+1,J=d??`第 ${u} 周`;if(a==="failed")return o.jsxs("div",{className:"nm-result-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-result-fail-title",children:[o.jsx("style",{children:Jc}),o.jsxs("div",{className:"nm-result-card nm-result-card--failed nm-anim-pop-in",children:[o.jsxs("div",{className:"nm-result-header",children:[o.jsx("span",{className:"nm-result-week-pill",children:J}),o.jsx("div",{className:"nm-result-fail-hero","aria-hidden":"true",children:"🍽️💥"}),o.jsx("h2",{id:"nm-result-fail-title",className:"nm-result-title nm-result-title--failed",children:"盘子堆满啦，差点就爆单！"})]}),o.jsx("p",{className:"nm-result-fail-desc",children:"食客们还在嗷嗷待哺，这波就差临门一脚腾出空盘！"}),(g!==void 0||j!==void 0)&&o.jsxs("div",{className:"nm-result-fail-stats",children:[g!==void 0&&o.jsxs("div",{children:[o.jsxs("span",{className:"nm-result-fail-stat-val",children:[g,y?`/${y}`:""]}),o.jsx("span",{className:"nm-result-fail-stat-label",children:"已服务食客"})]}),j!==void 0&&o.jsxs("div",{children:[o.jsx("span",{className:"nm-result-fail-stat-val",children:j}),o.jsx("span",{className:"nm-result-fail-stat-label",children:"当前口碑"})]})]}),o.jsx("div",{className:"nm-result-fail-tip",children:"小贴士：先盯住「只差 1 样」的食客凑单换客，新客进场常能一口气连飞空盘解套；关键时刻别忘了用「临时加盘」和「撤回一步」！"}),o.jsxs("div",{className:"nm-result-actions",children:[o.jsx("button",{type:"button",className:"nm-result-btn-primary","data-testid":"result-retry-btn",onClick:()=>{V.playClick(),F()},children:"一键重开"}),o.jsx("button",{type:"button",className:"nm-result-btn-secondary","data-testid":"result-home-btn",onClick:()=>{V.playClick(),Z()},children:"回主界面"})]})]})]});const _=p??{baseServe:0,speedBonus:0,comboBonus:0,specialBonus:0,unusedToolBonus:0,total:0,benchmarkScore:1e3,starThresholds:[650,850],stars:1},[D,k]=_.starThresholds,Q=Math.max(_.benchmarkScore,k,_.total,1),re=Math.min(100,Math.max(0,Math.round(_.total/Q*100))),se=Math.min(100,Math.max(0,Math.round(D/Q*100))),fe=Math.min(100,Math.max(0,Math.round(k/Q*100))),Y=_.stars===3?"已揽获满分 3 星！":_.stars===2?`距离 3 星还差 ${Math.max(0,k-_.total)} 口碑`:`距离 2 星还差 ${Math.max(0,D-_.total)} 口碑`,K=[{label:"基础出餐分",icon:"🍲",value:_.baseServe},{label:"极速热乎奖",icon:"⚡",value:_.speedBonus,highlight:!0},{label:"连击 / 连锁解套",icon:"🔥",value:_.comboBonus,highlight:!0},{label:"彩蛋食客加成",icon:"🎁",value:_.specialBonus,highlight:!0},{label:"未用工具结余分",icon:"🧰",value:_.unusedToolBonus,highlight:!0}],ze=U&&L?Ar(L).name:void 0;return o.jsxs("div",{className:"nm-result-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-result-win-title",children:[o.jsx("style",{children:Jc}),o.jsxs("div",{className:"nm-result-card nm-anim-pop-in",children:[o.jsxs("div",{className:"nm-result-header",children:[o.jsx("span",{className:"nm-result-week-pill",children:J}),o.jsx("h2",{id:"nm-result-win-title",className:"nm-result-title",children:Y0(_.stars)}),o.jsx("div",{className:"nm-result-stars","aria-label":`获得 ${_.stars} 颗星`,"data-testid":"result-stars",children:[1,2,3].map((ke,Ne)=>{const be=ke<=_.stars,G=ke===2;return o.jsx("span",{className:["nm-result-star",G?"nm-result-star--mid":"",be?"nm-result-star--lit":""].filter(Boolean).join(" "),style:be?{animationDelay:`${Ne*220}ms`}:void 0,"aria-hidden":"true",children:"★"},ke)})})]}),o.jsxs("div",{className:"nm-result-total-box",children:[o.jsxs("div",{className:"nm-result-total-row",children:[o.jsx("span",{className:"nm-result-total-label",children:"本关最终口碑"}),o.jsxs("span",{className:"nm-result-total-value",children:[o.jsx("span",{children:_.total}),(h||b)&&o.jsx("span",{className:"nm-result-record-tag",children:b?"新星级":"新纪录"})]})]}),o.jsxs("div",{className:"nm-result-threshold-bar",children:[o.jsx("div",{className:"nm-result-threshold-fill",style:{width:`${re}%`}}),o.jsx("span",{className:"nm-result-threshold-tick",style:{left:`${se}%`},title:`2星线 ${D}`}),o.jsx("span",{className:"nm-result-threshold-tick",style:{left:`${fe}%`},title:`3星线 ${k}`})]}),o.jsxs("div",{className:"nm-result-threshold-legend",children:[o.jsxs("span",{children:["2★ ",D]}),o.jsx("span",{children:Y}),o.jsxs("span",{children:["3★ ",k]})]})]}),o.jsx("div",{className:"nm-result-breakdown","aria-label":"口碑得分明细",children:K.map(ke=>o.jsxs("div",{className:"nm-result-row",children:[o.jsxs("span",{className:"nm-result-row-label",children:[o.jsx("span",{"aria-hidden":"true",children:ke.icon}),o.jsx("span",{children:ke.label})]}),o.jsxs("span",{className:["nm-result-row-val",ke.value===0?"nm-result-row-val--zero":ke.highlight?"nm-result-row-val--bonus":""].filter(Boolean).join(" "),children:["+",ke.value]})]},ke.label))}),f.length>0&&o.jsxs("div",{className:"nm-result-unlock-box","data-testid":"result-new-foods",children:[o.jsxs("h3",{className:"nm-result-unlock-title",children:[o.jsx("span",{"aria-hidden":"true",children:"✨"}),o.jsxs("span",{children:["新解锁美食图鉴（+",f.length,"）"]})]}),o.jsx("div",{className:"nm-result-unlock-list",children:f.map(ke=>{const Ne=Xs(ke);return o.jsxs("div",{className:"nm-result-unlock-chip",children:[o.jsx(Ot,{foodId:ke,size:30,compact:!0}),o.jsx("span",{children:(Ne==null?void 0:Ne.name)??ke})]},ke)})})]}),U&&o.jsxs("div",{className:"nm-result-upgrade-banner",children:[o.jsxs("span",{children:["🎉 累计星数达标！",ze?`解锁「${ze}」`:"摊位焕新升级！"]}),z&&o.jsx("button",{type:"button",className:"nm-result-upgrade-btn",onClick:()=>{V.playClick(),z()},children:"看新摊位"})]}),o.jsx("div",{className:"nm-result-actions",children:M&&S?o.jsxs(o.Fragment,{children:[o.jsxs("button",{type:"button",className:"nm-result-btn-primary","data-testid":"result-next-btn",onClick:()=>{V.playClick(),S(q)},children:["下一周（第 ",q," 周）"]}),o.jsxs("div",{className:"nm-result-sub-btns",children:[o.jsx("button",{type:"button",className:"nm-result-btn-secondary","data-testid":"result-retry-btn",onClick:()=>{V.playClick(),F()},children:_.stars===3?"再刷口碑":"重玩冲三星"}),o.jsx("button",{type:"button",className:"nm-result-btn-secondary","data-testid":"result-home-btn",onClick:()=>{V.playClick(),Z()},children:"回主界面"})]})]}):o.jsxs(o.Fragment,{children:[o.jsx("button",{type:"button",className:"nm-result-btn-primary","data-testid":"result-home-btn",onClick:()=>{V.playClick(),Z()},children:"回主界面"}),o.jsx("button",{type:"button",className:"nm-result-btn-secondary","data-testid":"result-retry-btn",onClick:()=>{V.playClick(),F()},children:_.stars===3?"再刷口碑":"重玩冲三星"})]})})]})]})}const G0=[{id:0,left:"6%",color:"#FFD54F",delay:"0s",duration:"2.4s",drift:"18px",width:8,height:14,rotation:24},{id:1,left:"14%",color:"#FF5E7E",delay:"0.18s",duration:"2.7s",drift:"-14px",width:7,height:12,rotation:-32},{id:2,left:"22%",color:"#4DD0E1",delay:"0.32s",duration:"2.5s",drift:"12px",width:9,height:9,rotation:45},{id:3,left:"31%",color:"#5CE69A",delay:"0.1s",duration:"2.9s",drift:"-18px",width:7,height:13,rotation:-18},{id:4,left:"40%",color:"#FFB74D",delay:"0.44s",duration:"2.6s",drift:"10px",width:8,height:12,rotation:28},{id:5,left:"49%",color:"#FFF3C4",delay:"0.06s",duration:"2.3s",drift:"-10px",width:7,height:14,rotation:-40},{id:6,left:"57%",color:"#FF5E7E",delay:"0.28s",duration:"2.8s",drift:"16px",width:8,height:11,rotation:18},{id:7,left:"66%",color:"#FFD54F",delay:"0.14s",duration:"2.45s",drift:"-15px",width:9,height:13,rotation:-22},{id:8,left:"74%",color:"#4DD0E1",delay:"0.38s",duration:"2.65s",drift:"14px",width:7,height:12,rotation:36},{id:9,left:"83%",color:"#5CE69A",delay:"0.22s",duration:"2.55s",drift:"-12px",width:8,height:10,rotation:-16},{id:10,left:"91%",color:"#FF8A3D",delay:"0.08s",duration:"2.85s",drift:"-20px",width:7,height:14,rotation:42},{id:11,left:"18%",color:"#FFE082",delay:"0.7s",duration:"2.5s",drift:"20px",width:6,height:11,rotation:-26},{id:12,left:"36%",color:"#FF85A1",delay:"0.82s",duration:"2.7s",drift:"-12px",width:8,height:12,rotation:30},{id:13,left:"62%",color:"#7AE7F2",delay:"0.64s",duration:"2.4s",drift:"14px",width:7,height:13,rotation:-34},{id:14,left:"79%",color:"#FFB74D",delay:"0.9s",duration:"2.6s",drift:"-16px",width:8,height:11,rotation:22},{id:15,left:"46%",color:"#5CE69A",delay:"0.52s",duration:"2.75s",drift:"12px",width:6,height:12,rotation:14}],K0=`
.nm-upgrade-overlay {
  position: fixed;
  inset: 0;
  z-index: 65;
  background: rgba(6, 9, 20, 0.84);
  backdrop-filter: blur(7px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px;
  overflow: hidden;
}

.nm-upgrade-confetti-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

@keyframes nm-confetti-fall {
  0% {
    transform: translate3d(0, -10vh, 0) rotate(0deg);
    opacity: 0;
  }
  12% {
    opacity: 1;
  }
  85% {
    opacity: 0.95;
  }
  100% {
    transform: translate3d(var(--nm-drift, 12px), 108vh, 0) rotate(540deg);
    opacity: 0;
  }
}

.nm-upgrade-confetti {
  position: absolute;
  top: -16px;
  border-radius: 2px;
  animation: nm-confetti-fall linear infinite;
  box-shadow: 0 0 8px rgba(255, 255, 255, 0.25);
}

.nm-upgrade-card {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 404px;
  max-height: min(92dvh, 720px);
  overflow-y: auto;
  border-radius: 24px;
  padding: 20px 15px 16px;
  background:
    radial-gradient(circle at 50% 0%, rgba(255, 213, 79, 0.24), transparent 55%),
    linear-gradient(180deg, #272e54 0%, #161a30 100%);
  border: 2px solid rgba(255, 213, 79, 0.62);
  box-shadow:
    0 0 42px rgba(255, 183, 77, 0.26),
    0 24px 64px rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.nm-upgrade-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.nm-upgrade-kicker {
  padding: 3px 11px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.8px;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
  box-shadow: 0 4px 12px rgba(255, 183, 77, 0.35);
}

.nm-upgrade-title {
  margin: 0;
  font-size: 24px;
  font-weight: 900;
  color: #fff6dc;
  text-shadow:
    0 2px 0 #5b2810,
    0 0 22px rgba(255, 213, 79, 0.65);
}

.nm-upgrade-lv-pill {
  font-size: 13px;
  font-weight: 800;
  color: var(--nm-warm-gold);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.nm-upgrade-compare {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 7px;
}

.nm-upgrade-stage-box {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.nm-upgrade-preview-frame {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  border: 1.5px solid rgba(255, 255, 255, 0.16);
  background: #14182b;
}

.nm-upgrade-preview-frame--old {
  filter: brightness(0.8) saturate(0.75);
}

.nm-upgrade-preview-frame--new {
  border-color: rgba(255, 213, 79, 0.85);
  box-shadow:
    0 0 0 2px rgba(255, 183, 77, 0.25),
    0 8px 20px rgba(255, 183, 77, 0.24);
}

.nm-upgrade-preview-tag {
  position: absolute;
  top: 6px;
  left: 6px;
  z-index: 3;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 9px;
  font-weight: 800;
  background: rgba(14, 17, 32, 0.78);
  color: var(--nm-text-secondary);
}

.nm-upgrade-preview-tag--new {
  background: linear-gradient(135deg, #ffe082, #ff9f43);
  color: #2b1608;
}

.nm-upgrade-sign {
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 6px;
  z-index: 3;
  text-align: center;
  padding: 2px 4px;
  border-radius: 6px;
  background: rgba(14, 17, 32, 0.74);
  font-size: 10px;
  font-weight: 800;
  color: #fff6dc;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nm-upgrade-stage-name {
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  color: var(--nm-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nm-upgrade-stage-name--new {
  color: var(--nm-warm-gold);
  font-weight: 800;
}

@keyframes nm-arrow-pulse {
  0%, 100% {
    transform: translateX(0);
    opacity: 0.85;
  }
  50% {
    transform: translateX(3px);
    opacity: 1;
  }
}

.nm-upgrade-arrow {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: rgba(255, 213, 79, 0.18);
  border: 1px solid rgba(255, 213, 79, 0.55);
  color: var(--nm-warm-gold);
  font-size: 13px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  animation: nm-arrow-pulse 1.1s ease-in-out infinite;
  margin-bottom: 18px;
}

.nm-upgrade-desc-box {
  padding: 11px 12px;
  border-radius: 14px;
  background: rgba(14, 17, 32, 0.58);
  border: 1px solid rgba(255, 213, 79, 0.24);
  display: flex;
  flex-direction: column;
  gap: 5px;
  text-align: center;
}

.nm-upgrade-new-name {
  margin: 0;
  font-size: 16px;
  font-weight: 900;
  color: #fff6dc;
}

.nm-upgrade-desc-text {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--nm-text-secondary);
}

.nm-upgrade-next-hint {
  margin: 2px 0 0;
  font-size: 11px;
  color: var(--nm-neon-cyan);
  font-weight: 700;
}

.nm-upgrade-confirm {
  width: 100%;
  height: 46px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #ffd54f 0%, #ff9f43 52%, #ff5e7e 100%);
  color: #2b1608;
  font-size: 15px;
  font-weight: 900;
  letter-spacing: 0.4px;
  box-shadow:
    0 4px 0 #a35a12,
    0 10px 24px rgba(255, 183, 77, 0.36);
}

.nm-upgrade-confirm:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 #a35a12;
}
`;function X0({open:i,previousLevel:a,newLevel:u,totalStars:d,onClose:p,confirmLabel:f="太棒啦，继续出摊",autoPlaySound:h=!0}){const b=R.useRef(!1);if(R.useEffect(()=>{i&&!b.current&&h&&(V.unlock(),V.playUpgrade()),b.current=i},[i,h]),!i)return null;const g=Ar(a),y=Ar(u),j=Sd(u);return o.jsxs("div",{className:"nm-upgrade-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-upgrade-title","data-testid":"stall-upgrade-modal",children:[o.jsx("style",{children:K0}),o.jsx("div",{className:"nm-upgrade-confetti-layer","aria-hidden":"true",children:G0.map(M=>o.jsx("span",{className:"nm-upgrade-confetti",style:{left:M.left,width:M.width,height:M.height,background:M.color,animationDelay:M.delay,animationDuration:M.duration,transform:`rotate(${M.rotation}deg)`,"--nm-drift":M.drift}},M.id))}),o.jsxs("div",{className:"nm-upgrade-card nm-anim-pop-in",children:[o.jsxs("div",{className:"nm-upgrade-header",children:[o.jsxs("span",{className:"nm-upgrade-kicker",children:["累计 ",d," ★ 达成"]}),o.jsx("h2",{id:"nm-upgrade-title",className:"nm-upgrade-title",children:"摊位焕新升级！"}),o.jsxs("div",{className:"nm-upgrade-lv-pill",children:[o.jsxs("span",{children:["Lv.",g.level]}),o.jsx("span",{"aria-hidden":"true",children:"→"}),o.jsxs("span",{children:["Lv.",y.level]})]})]}),o.jsxs("div",{className:"nm-upgrade-compare",children:[o.jsxs("div",{className:"nm-upgrade-stage-box",children:[o.jsxs("div",{className:"nm-upgrade-preview-frame nm-upgrade-preview-frame--old",children:[o.jsx("span",{className:"nm-upgrade-preview-tag",children:"旧摊位"}),o.jsx(Pr,{level:g.level,mode:"preview",style:{minHeight:102,height:102}}),o.jsx("span",{className:"nm-upgrade-sign",children:g.signboardText})]}),o.jsx("span",{className:"nm-upgrade-stage-name",children:g.shortName})]}),o.jsx("span",{className:"nm-upgrade-arrow","aria-hidden":"true",children:"→"}),o.jsxs("div",{className:"nm-upgrade-stage-box",children:[o.jsxs("div",{className:"nm-upgrade-preview-frame nm-upgrade-preview-frame--new",children:[o.jsx("span",{className:"nm-upgrade-preview-tag nm-upgrade-preview-tag--new",children:"新外观"}),o.jsx(Pr,{level:y.level,mode:"preview",celebrate:!0,style:{minHeight:102,height:102}}),o.jsx("span",{className:"nm-upgrade-sign",children:y.signboardText})]}),o.jsx("span",{className:"nm-upgrade-stage-name nm-upgrade-stage-name--new",children:y.shortName})]})]}),o.jsxs("div",{className:"nm-upgrade-desc-box",children:[o.jsx("h3",{className:"nm-upgrade-new-name",children:y.name}),o.jsx("p",{className:"nm-upgrade-desc-text",children:y.atmosphereDesc}),o.jsx("p",{className:"nm-upgrade-next-hint",children:j?`下一站：累计 ${j.requiredStars} ★ 解锁「${j.name}」`:"🎉 已解锁最高阶「全城爆火网红大排档」！"})]}),o.jsx("button",{type:"button",className:"nm-upgrade-confirm","data-testid":"stall-upgrade-close-btn",onClick:()=>{V.playClick(),p()},children:f})]})]})}const ed=[{uid:"b1",foodId:"yangrouchuan",x:20,y:28,layer:1,rotation:-10},{uid:"b2",foodId:"choudoufu",x:46,y:26,layer:1,rotation:6},{uid:"b3",foodId:"bingpijiu",x:74,y:30,layer:1,rotation:-6},{uid:"b4",foodId:"kaomianjin",x:22,y:64,layer:1,rotation:9},{uid:"b5",foodId:"xiaolongxia",x:50,y:68,layer:1,rotation:-4},{uid:"b6",foodId:"ningmengcha",x:78,y:66,layer:1,rotation:8},{uid:"m1",foodId:"kaolengmian",x:33,y:36,layer:2,rotation:-7},{uid:"m2",foodId:"zhajiliu",x:61,y:38,layer:2,rotation:10},{uid:"m3",foodId:"jianbingguozi",x:37,y:62,layer:2,rotation:5},{uid:"m4",foodId:"bingfen",x:64,y:60,layer:2,rotation:-11},{uid:"t1",foodId:"xiaolongxia",x:49,y:49,layer:3,rotation:-5}],J0=[{type:"normal",avatarId:"normal_1",label:"加班打工人",note:"普通 · normal_1"},{type:"normal",avatarId:"normal_2",label:"丸子头少女",note:"普通 · normal_2"},{type:"normal",avatarId:"normal_3",label:"胡茬夜市大叔",note:"普通 · normal_3"},{type:"normal",avatarId:"normal_4",label:"渔夫帽小哥",note:"普通 · normal_4"},{type:"delivery",avatarId:"delivery_1",label:"外卖小哥",note:"彩蛋 · W3 解锁"},{type:"foodie",avatarId:"foodie_1",label:"深夜大胃王",note:"预留 · W6"},{type:"blogger",avatarId:"blogger_1",label:"美食博主",note:"预留 · W10"},{type:"drunk",avatarId:"drunk_1",label:"微醺大哥",note:"预留 · W14"}],eh=[{mood:"waiting",label:"等待"},{mood:"happy",label:"开心"},{mood:"urgent",label:"催单"}];function th(i,a){const p=a*.68,f=new Set;for(const h of i){const b=h.x/100*352,g=h.y/100*260;for(const y of i){if(y.layer<=h.layer)continue;const j=y.x/100*352,M=y.y/100*260;if(Math.hypot(j-b,M-g)<p){f.add(h.uid);break}}}return f}function nh(){const[i,a]=R.useState(V.isMuted()),[u,d]=R.useState(V.isMusicEnabled()),[p,f]=R.useState(64),[h,b]=R.useState([]),[g,y]=R.useState("preview"),[j,M]=R.useState(!1),[N,U]=R.useState(1),[L,S]=R.useState("点击任意按钮解锁并试听音效"),F=R.useMemo(()=>ed.filter(k=>!h.includes(k.uid)),[h]),Z=R.useMemo(()=>th(F,p),[F,p]),z=(k,Q)=>{V.unlock(),Q(),S(k)},q=()=>{const k=!i;V.setMuted(k),a(k),k?S("已静音"):(V.unlock(),V.playClick(),S("已解除静音"))},J=()=>{const k=!u;V.setMusicEnabled(k),d(k),S(k?"已开启 Lo-Fi 背景节拍":"已关闭 Lo-Fi 背景节拍")},_={background:"rgba(28, 34, 58, 0.92)",border:"1px solid rgba(255, 248, 235, 0.14)",borderRadius:16,padding:16,boxShadow:"0 8px 24px rgba(5, 8, 20, 0.4)"},D=k=>({padding:"6px 12px",borderRadius:999,border:k?"1.5px solid #FFD54F":"1px solid rgba(255,248,235,0.2)",background:k?"rgba(255, 183, 77, 0.22)":"rgba(20, 24, 43, 0.72)",color:k?"#FFE082":"#C9CFE8",fontSize:12,fontWeight:700,cursor:"pointer"});return o.jsx("div",{style:{minHeight:"100dvh",height:"100dvh",overflowY:"auto",background:"linear-gradient(180deg, #101528 0%, #161b32 45%, #121629 100%)",color:"#FFF8EB",padding:"20px 16px 64px",fontFamily:"var(--nm-font-sans)"},children:o.jsxs("div",{style:{maxWidth:960,margin:"0 auto",display:"flex",flexDirection:"column",gap:20},children:[o.jsxs("header",{style:{..._,display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:12,borderColor:"rgba(255, 183, 77, 0.35)"},children:[o.jsxs("div",{children:[o.jsx("h1",{style:{margin:0,fontSize:22,color:"#FFD54F",letterSpacing:1},children:"《夜宵出摊啦！》美术与音效资产预览"}),o.jsx("p",{style:{margin:"4px 0 0",fontSize:12,color:"#C9CFE8"},children:"第一阶段（对话 2）：10 道美食贴纸 · Lv.1~2 摊位场景 & Lv.3~5 占位 · 食客头像 · Web Audio 拟声音效"})]}),o.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[o.jsx("button",{type:"button",onClick:q,style:D(!i),children:i?"🔇 已静音":"🔊 音效开启"}),o.jsx("button",{type:"button",onClick:J,style:D(u),children:u?"🎵 节拍播放中":"🎵 Lo-Fi 节拍"})]})]}),o.jsxs("section",{style:_,children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",flexWrap:"wrap",gap:8,marginBottom:12},children:[o.jsx("h2",{style:{margin:0,fontSize:16,color:"#FFB74D"},children:"1. 首批 10 道夜市小吃贴纸（正常态 vs 压盖态 vs 紧凑图标 vs 图鉴剪影）"}),o.jsx("span",{style:{fontSize:11,color:"#8A92B8"},children:"悬停/点击正常贴纸体验微弹与木质“哒”声"})]}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(172px, 1fr))",gap:12},children:Gt.map(k=>o.jsxs("div",{style:{background:"rgba(17, 21, 38, 0.8)",borderRadius:14,padding:12,border:"1px solid rgba(255,248,235,0.1)",display:"flex",flexDirection:"column",gap:10},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[o.jsxs("div",{children:[o.jsx("div",{style:{fontSize:14,fontWeight:800},children:k.shortName}),o.jsxs("div",{style:{fontSize:10,color:"#9DA6CC"},children:[id[k.category]," · W",k.unlockWeek]})]}),o.jsx("span",{title:k.primaryColor,style:{width:14,height:14,borderRadius:"50%",background:k.primaryColor,border:"2px solid #FFF"}})]}),o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-around",background:"radial-gradient(circle, #383340 0%, #26293B 100%)",borderRadius:12,padding:"10px 6px"},children:[o.jsxs("div",{style:{textAlign:"center"},children:[o.jsx(Ot,{foodId:k.id,size:64,interactive:!0,onClick:()=>z(`点选「${k.shortName}」`,()=>V.playPick())}),o.jsx("div",{style:{fontSize:10,color:"#5CE69A",marginTop:4},children:"高亮可点"})]}),o.jsxs("div",{style:{textAlign:"center"},children:[o.jsx(Ot,{foodId:k.id,size:64,covered:!0}),o.jsx("div",{style:{fontSize:10,color:"#8A92B8",marginTop:4},children:"压盖 45%"})]})]}),o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 4px"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[o.jsx(Ot,{foodId:k.id,size:34,compact:!0}),o.jsx("span",{style:{fontSize:10,color:"#C9CFE8"},children:"托盘 34px"})]}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[o.jsx(Ot,{foodId:k.id,size:38,silhouette:!0}),o.jsx("span",{style:{fontSize:10,color:"#8A92B8"},children:"剪影"})]})]})]},k.id))})]}),o.jsxs("section",{style:_,children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:12},children:[o.jsxs("div",{children:[o.jsx("h2",{style:{margin:0,fontSize:16,color:"#FFB74D"},children:"2. 手机尺寸密集叠放辨识度测试（含微旋转 -12°~+12°）"}),o.jsxs("p",{style:{margin:"2px 0 0",fontSize:11,color:"#9DA6CC"},children:["点击顶层高亮贴纸可将其移走，测试下层压盖态解锁效果 · 剩余 ",F.length,"/",ed.length," 个"]})]}),o.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[[56,64,72].map(k=>o.jsxs("button",{type:"button",onClick:()=>f(k),style:D(p===k),children:[k,"px"]},k)),o.jsx("button",{type:"button",onClick:()=>{b([]),z("重置测试盘面",()=>V.playUndo())},style:{...D(!1),borderColor:"#4DD0E1",color:"#4DD0E1"},children:"重置盘面"})]})]}),o.jsxs("div",{style:{width:"100%",maxWidth:380,height:260,margin:"0 auto",position:"relative",borderRadius:18,background:"radial-gradient(circle at 50% 45%, #3C3540 0%, #2B2D3F 72%, #222536 100%)",border:"2px solid rgba(255, 183, 77, 0.22)",boxShadow:"inset 0 6px 18px rgba(0,0,0,0.42)",overflow:"hidden"},children:[[...F].sort((k,Q)=>k.layer-Q.layer).map(k=>{const Q=Z.has(k.uid);return o.jsx("div",{style:{position:"absolute",left:`${k.x}%`,top:`${k.y}%`,transform:"translate(-50%, -50%)",zIndex:k.layer*10},children:o.jsx(Ot,{foodId:k.foodId,size:p,covered:Q,rotation:k.rotation,interactive:!Q,highlighted:k.uid==="t1"&&!Q,onClick:()=>{b(re=>[...re,k.uid]),z("移走顶层食材，解锁下层",()=>V.playServe(k.layer))}})},k.uid)}),F.length===0&&o.jsx("div",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#FFD54F",fontSize:15,fontWeight:800},children:"全部清盘啦！点“重置盘面”再试一次"})]})]}),o.jsxs("section",{style:_,children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:12},children:[o.jsx("h2",{style:{margin:0,fontSize:16,color:"#FFB74D"},children:"3. 摊位场景（Lv.1 & Lv.2 精绘，Lv.3~5 降级占位）"}),o.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[["game","home","preview"].map(k=>o.jsx("button",{type:"button",onClick:()=>y(k),style:D(g===k),children:k},k)),o.jsx("button",{type:"button",onClick:()=>M(k=>!k),style:D(j),children:j?"✨ 庆典开":"✨ 庆典关"})]})]}),o.jsx("div",{style:{borderRadius:16,overflow:"hidden",border:"1px solid rgba(255,248,235,0.16)",marginBottom:12},children:o.jsx(Pr,{level:N,mode:g,celebrate:j,style:{height:g==="game"?190:210},children:o.jsx("div",{style:{padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"flex-start"},children:o.jsxs("div",{style:{background:"rgba(15, 19, 36, 0.72)",padding:"4px 10px",borderRadius:999,fontSize:12,fontWeight:700,color:"#FFE082"},children:["Lv.",N," · ",_o[N-1].name]})})})}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(170px, 1fr))",gap:10},children:_o.map(k=>o.jsxs("button",{type:"button",onClick:()=>{U(k.level),z(`切换至 Lv.${k.level} ${k.shortName}`,()=>V.playClick())},style:{padding:0,borderRadius:12,overflow:"hidden",border:N===k.level?"2px solid #FFD54F":"1px solid rgba(255,248,235,0.16)",background:"#161b30",textAlign:"left",cursor:"pointer"},children:[o.jsx(Pr,{level:k.level,mode:"preview",style:{minHeight:92}}),o.jsxs("div",{style:{padding:"6px 8px"},children:[o.jsxs("div",{style:{fontSize:12,fontWeight:800,color:"#FFF8EB"},children:["Lv.",k.level," ",k.shortName]}),o.jsxs("div",{style:{fontSize:10,color:"#9DA6CC"},children:[k.requiredStars,"★ 解锁 ",k.visualImplemented?"· 精绘":"· 占位"]})]})]},k.level))})]}),o.jsxs("section",{style:_,children:[o.jsx("h2",{style:{margin:"0 0 12px",fontSize:16,color:"#FFB74D"},children:"4. 食客头像矩阵（等待 / 开心结账 / 催单焦急）"}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(210px, 1fr))",gap:12},children:J0.map(k=>o.jsxs("div",{style:{background:"rgba(17, 21, 38, 0.82)",borderRadius:14,padding:12,border:k.type==="delivery"?"1.5px solid rgba(255, 208, 38, 0.55)":"1px solid rgba(255,248,235,0.1)"},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:8},children:[o.jsx("span",{style:{fontSize:13,fontWeight:800},children:k.label}),o.jsx("span",{style:{fontSize:10,color:k.type==="delivery"?"#FFD54F":"#8A92B8"},children:k.note})]}),o.jsx("div",{style:{display:"flex",justifyContent:"space-around",alignItems:"center"},children:eh.map(Q=>o.jsxs("div",{style:{textAlign:"center"},children:[o.jsx(Cd,{type:k.type,avatarId:k.avatarId,mood:Q.mood,size:54}),o.jsx("div",{style:{fontSize:10,color:"#C9CFE8",marginTop:4},children:Q.label})]},Q.mood))})]},k.avatarId))})]}),o.jsxs("section",{style:_,children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",flexWrap:"wrap",gap:8,marginBottom:12},children:[o.jsx("h2",{style:{margin:0,fontSize:16,color:"#FFB74D"},children:"5. Web Audio API 零外链拟声音效试听台"}),o.jsxs("span",{style:{fontSize:11,color:"#5CE69A"},children:["最近播放：",L]})]}),o.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12},children:[{label:"UI 轻点",fn:()=>V.playClick()},{label:"点选木“哒”",fn:()=>V.playPick()},{label:"入盘瓷“叮”",fn:()=>V.playToTray()},{label:"食客结账",fn:()=>V.playCustomerComplete()},{label:"解锁第5盘",fn:()=>V.playUnlockTray()},{label:"撤回一步",fn:()=>V.playUndo()},{label:"颠勺洗牌",fn:()=>V.playShuffle()},{label:"吆喝叫号",fn:()=>V.playCallNext()},{label:"超时转普通",fn:()=>V.playTimerExpired()},{label:"通关收银+欢呼",fn:()=>V.playWin()},{label:"爆盘遗憾",fn:()=>V.playFail()},{label:"摊位升级庆典",fn:()=>V.playUpgrade()}].map(k=>o.jsxs("button",{type:"button",onClick:()=>z(k.label,k.fn),style:{padding:"8px 14px",borderRadius:10,border:"1px solid rgba(255, 183, 77, 0.35)",background:"rgba(255, 183, 77, 0.14)",color:"#FFF8EB",fontSize:12,fontWeight:700,cursor:"pointer"},children:["▶ ",k.label]},k.label))}),o.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",marginBottom:10},children:[o.jsx("span",{style:{fontSize:12,color:"#C9CFE8",minWidth:96},children:"直接上菜 Combo："}),[1,2,3,4,5,6].map(k=>o.jsxs("button",{type:"button",onClick:()=>z(`上菜 Combo ×${k}`,()=>V.playServe(k)),style:D(!1),children:["×",k]},k))]}),o.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[o.jsx("span",{style:{fontSize:12,color:"#C9CFE8",minWidth:96},children:"连锁解套五声音阶："}),[1,2,3,4,5].map(k=>o.jsxs("button",{type:"button",onClick:()=>z(`连锁解套第 ${k} 连`,()=>V.playChainServe(k)),style:{...D(!1),borderColor:"rgba(92,230,154,0.45)",color:"#5CE69A"},children:["连击 ",k]},k)),o.jsx("button",{type:"button",onClick:()=>{z("一键试听 4 连连锁解套",()=>{[1,2,3,4].forEach((k,Q)=>{window.setTimeout(()=>V.playChainServe(k),Q*130)})})},style:{...D(!0),marginLeft:4},children:"▶ 一键 4 连"})]})]})]})})}const rh={1:"新手友好",2:"临时加盘",3:"外卖小哥"};function oh(){return typeof window>"u"?!1:new URLSearchParams(window.location.search).get("dev")==="assets"}function lh(){var ce,ee,w,W,xe;const i=R.useMemo(()=>oh(),[]),{progress:a,recordWeekClear:u,toggleSoundEnabled:d,setTutorialSeen:p,resetProgress:f}=U0(),[h,b]=R.useState("home"),[g,y]=R.useState(1),[j,M]=R.useState(1),[N,U]=R.useState(!1),[L,S]=R.useState(null),[F,Z]=R.useState(null),[z,q]=R.useState(!1);R.useEffect(()=>{Ld(a);const A=[...Object.values(td),...Object.values(nd),...rd,od,...Zl,ld].filter(de=>!!de);for(const de of A){const ue=new Image;ue.decoding="async",ue.src=de,typeof ue.decode=="function"&&ue.decode().catch(()=>{})}},[]);const J=R.useMemo(()=>wd.map(A=>({week:A.week,title:A.title,subtitle:A.subtitle,highlightTag:rh[A.week],implemented:A.implemented!==!1,maxStars:3})),[]),_=R.useCallback(A=>{V.unlock(),y(A),M(de=>de+1),S(null),Z(null),q(!1),U(!1),b("game")},[]),D=R.useCallback(()=>{S(null),Z(null),q(!1),M(A=>A+1)},[]),k=R.useCallback(()=>{S(null),Z(null),q(!1),b("home")},[]),Q=R.useCallback(A=>{const de=Mo(A.week),ue=A.finalScore,Fe=ue?u({week:A.week,stars:ue.stars,score:ue.total,unlockFoods:de==null?void 0:de.unlockFoods,servedCountsByFood:A.servedCountsByFood}):void 0;q(!1),S({status:"won",week:A.week,weekTitle:(de==null?void 0:de.title)??`第 ${A.week} 周`,scoreBreakdown:ue,servedCustomers:A.completedCustomerCount,totalCustomers:A.totalCustomerCount,currentScore:(ue==null?void 0:ue.total)??A.score,clearResult:Fe})},[u]),re=R.useCallback(A=>{const de=Mo(A.week);q(!1),S({status:"failed",week:A.week,weekTitle:(de==null?void 0:de.title)??`第 ${A.week} 周`,servedCustomers:A.completedCustomerCount,totalCustomers:A.totalCustomerCount,currentScore:A.score})},[]),se=R.useCallback((A,de)=>{const ue=L==null?void 0:L.clearResult;return ue!=null&&ue.stallUpgraded&&!z?(q(!0),Z({previousLevel:ue.previousStallLevel,newLevel:ue.newStallLevel,totalStars:ue.progress.totalStars,afterAction:A,nextWeek:de}),!0):!1},[L,z]),fe=R.useCallback(A=>{se("next_week",A)||_(A)},[se,_]),Y=R.useCallback(()=>{se("go_home")||k()},[se,k]),K=R.useCallback(()=>{const A=L==null?void 0:L.clearResult;A!=null&&A.stallUpgraded&&(q(!0),Z({previousLevel:A.previousStallLevel,newLevel:A.newStallLevel,totalStars:A.progress.totalStars,afterAction:"stay_result"}))},[L]),ze=R.useCallback(()=>{const A=F;Z(null),A&&(A.afterAction==="next_week"&&A.nextWeek?_(A.nextWeek):A.afterAction==="go_home"&&k())},[F,_,k]),ke=R.useCallback(A=>{Mo(A)&&_(A)},[_]),Ne=R.useCallback(()=>{p(!0)},[p]),be=R.useCallback(()=>{d().soundEnabled&&(V.unlock(),V.playClick())},[d]);if(i)return o.jsxs("div",{style:{position:"relative",width:"100%",height:"100%"},children:[o.jsx(nh,{}),o.jsx("a",{href:window.location.pathname,style:{position:"fixed",right:16,bottom:16,zIndex:80,padding:"8px 14px",borderRadius:999,background:"linear-gradient(135deg, #ff9f43, #ff5e7e)",color:"#fff9f0",fontSize:12,fontWeight:800,textDecoration:"none",boxShadow:"0 6px 18px rgba(0, 0, 0, 0.5)"},children:"← 返回游戏"})]});const G=!!(L&&L.status==="won"&&Mo(L.week+1));return o.jsxs("div",{className:"nm-viewport",children:[o.jsx("main",{className:"nm-stage",children:h==="home"?o.jsx(q0,{progress:a,weeks:J,initialSelectedWeek:g,onStartWeek:_,onOpenCodex:()=>U(!0),onToggleSound:be,onResetProgress:()=>f({preserveAudio:!0})}):o.jsx(T0,{week:g,sessionKey:j,stallLevel:a.currentStallLevel,soundEnabled:a.soundEnabled,tutorialSeen:a.tutorialSeen,onToggleSound:be,onDismissTutorial:Ne,onBackHome:k,onRestart:D,onGameWon:Q,onGameFailed:re})}),o.jsx(Cm,{open:N,unlockedFoods:a.unlockedFoods,soldCounts:a.soldCounts,onClose:()=>U(!1),onGoToWeek:ke}),o.jsx(Z0,{open:!!L&&!F,status:(L==null?void 0:L.status)??"won",week:(L==null?void 0:L.week)??g,weekTitle:L==null?void 0:L.weekTitle,scoreBreakdown:L==null?void 0:L.scoreBreakdown,newlyUnlockedFoods:(ce=L==null?void 0:L.clearResult)==null?void 0:ce.newlyUnlockedFoods,isNewBestScore:(ee=L==null?void 0:L.clearResult)==null?void 0:ee.isNewBestScore,isNewBestStars:(w=L==null?void 0:L.clearResult)==null?void 0:w.isNewBestStars,servedCustomers:L==null?void 0:L.servedCustomers,totalCustomers:L==null?void 0:L.totalCustomers,currentScore:L==null?void 0:L.currentScore,hasNextWeek:G,nextWeek:L?L.week+1:void 0,stallUpgraded:(W=L==null?void 0:L.clearResult)==null?void 0:W.stallUpgraded,newStallLevel:(xe=L==null?void 0:L.clearResult)==null?void 0:xe.newStallLevel,onNextWeek:fe,onRetry:D,onBackHome:Y,onViewUpgrade:K}),o.jsx(X0,{open:!!F,previousLevel:(F==null?void 0:F.previousLevel)??1,newLevel:(F==null?void 0:F.newLevel)??2,totalStars:(F==null?void 0:F.totalStars)??a.totalStars,onClose:ze,confirmLabel:(F==null?void 0:F.afterAction)==="next_week"?`去第 ${F.nextWeek} 周营业！`:(F==null?void 0:F.afterAction)==="go_home"?"回主界面看看新摊位！":"太棒啦，继续查看结算"})]})}const _d=document.getElementById("root");if(!_d)throw new Error("Root element #root not found");Lp.createRoot(_d).render(o.jsx(R.StrictMode,{children:o.jsx(lh,{})}));
