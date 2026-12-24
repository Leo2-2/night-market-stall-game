var Vp=Object.defineProperty;var Yp=(i,a,c)=>a in i?Vp(i,a,{enumerable:!0,configurable:!0,writable:!0,value:c}):i[a]=c;var Sr=(i,a,c)=>Yp(i,typeof a!="symbol"?a+"":a,c);(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))f(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const x of p.addedNodes)x.tagName==="LINK"&&x.rel==="modulepreload"&&f(x)}).observe(document,{childList:!0,subtree:!0});function c(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function f(d){if(d.ep)return;d.ep=!0;const p=c(d);fetch(d.href,p)}})();var ia={exports:{}},Ko={},la={exports:{}},Ee={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ku;function Gp(){if(Ku)return Ee;Ku=1;var i=Symbol.for("react.element"),a=Symbol.for("react.portal"),c=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),x=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),b=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),M=Symbol.for("react.lazy"),I=Symbol.iterator;function w(S){return S===null||typeof S!="object"?null:(S=I&&S[I]||S["@@iterator"],typeof S=="function"?S:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},F=Object.assign,R={};function z(S,$,ve){this.props=S,this.context=$,this.refs=R,this.updater=ve||A}z.prototype.isReactComponent={},z.prototype.setState=function(S,$){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,$,"setState")},z.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function Q(){}Q.prototype=z.prototype;function N(S,$,ve){this.props=S,this.context=$,this.refs=R,this.updater=ve||A}var U=N.prototype=new Q;U.constructor=N,F(U,z.prototype),U.isPureReactComponent=!0;var O=Array.isArray,E=Object.prototype.hasOwnProperty,D={current:null},m={key:!0,ref:!0,__self:!0,__source:!0};function g(S,$,ve){var X,fe={},xe=null,Te=null;if($!=null)for(X in $.ref!==void 0&&(Te=$.ref),$.key!==void 0&&(xe=""+$.key),$)E.call($,X)&&!m.hasOwnProperty(X)&&(fe[X]=$[X]);var ke=arguments.length-2;if(ke===1)fe.children=ve;else if(1<ke){for(var Re=Array(ke),Ke=0;Ke<ke;Ke++)Re[Ke]=arguments[Ke+2];fe.children=Re}if(S&&S.defaultProps)for(X in ke=S.defaultProps,ke)fe[X]===void 0&&(fe[X]=ke[X]);return{$$typeof:i,type:S,key:xe,ref:Te,props:fe,_owner:D.current}}function C(S,$){return{$$typeof:i,type:S.type,key:$,ref:S.ref,props:S.props,_owner:S._owner}}function W(S){return typeof S=="object"&&S!==null&&S.$$typeof===i}function re(S){var $={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(ve){return $[ve]})}var q=/\/+/g;function V(S,$){return typeof S=="object"&&S!==null&&S.key!=null?re(""+S.key):$.toString(36)}function ae(S,$,ve,X,fe){var xe=typeof S;(xe==="undefined"||xe==="boolean")&&(S=null);var Te=!1;if(S===null)Te=!0;else switch(xe){case"string":case"number":Te=!0;break;case"object":switch(S.$$typeof){case i:case a:Te=!0}}if(Te)return Te=S,fe=fe(Te),S=X===""?"."+V(Te,0):X,O(fe)?(ve="",S!=null&&(ve=S.replace(q,"$&/")+"/"),ae(fe,$,ve,"",function(Ke){return Ke})):fe!=null&&(W(fe)&&(fe=C(fe,ve+(!fe.key||Te&&Te.key===fe.key?"":(""+fe.key).replace(q,"$&/")+"/")+S)),$.push(fe)),1;if(Te=0,X=X===""?".":X+":",O(S))for(var ke=0;ke<S.length;ke++){xe=S[ke];var Re=X+V(xe,ke);Te+=ae(xe,$,ve,Re,fe)}else if(Re=w(S),typeof Re=="function")for(S=Re.call(S),ke=0;!(xe=S.next()).done;)xe=xe.value,Re=X+V(xe,ke++),Te+=ae(xe,$,ve,Re,fe);else if(xe==="object")throw $=String(S),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.");return Te}function ce(S,$,ve){if(S==null)return S;var X=[],fe=0;return ae(S,X,"","",function(xe){return $.call(ve,xe,fe++)}),X}function ie(S){if(S._status===-1){var $=S._result;$=$(),$.then(function(ve){(S._status===0||S._status===-1)&&(S._status=1,S._result=ve)},function(ve){(S._status===0||S._status===-1)&&(S._status=2,S._result=ve)}),S._status===-1&&(S._status=0,S._result=$)}if(S._status===1)return S._result.default;throw S._result}var me={current:null},K={transition:null},ne={ReactCurrentDispatcher:me,ReactCurrentBatchConfig:K,ReactCurrentOwner:D};function Z(){throw Error("act(...) is not supported in production builds of React.")}return Ee.Children={map:ce,forEach:function(S,$,ve){ce(S,function(){$.apply(this,arguments)},ve)},count:function(S){var $=0;return ce(S,function(){$++}),$},toArray:function(S){return ce(S,function($){return $})||[]},only:function(S){if(!W(S))throw Error("React.Children.only expected to receive a single React element child.");return S}},Ee.Component=z,Ee.Fragment=c,Ee.Profiler=d,Ee.PureComponent=N,Ee.StrictMode=f,Ee.Suspense=b,Ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ne,Ee.act=Z,Ee.cloneElement=function(S,$,ve){if(S==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+S+".");var X=F({},S.props),fe=S.key,xe=S.ref,Te=S._owner;if($!=null){if($.ref!==void 0&&(xe=$.ref,Te=D.current),$.key!==void 0&&(fe=""+$.key),S.type&&S.type.defaultProps)var ke=S.type.defaultProps;for(Re in $)E.call($,Re)&&!m.hasOwnProperty(Re)&&(X[Re]=$[Re]===void 0&&ke!==void 0?ke[Re]:$[Re])}var Re=arguments.length-2;if(Re===1)X.children=ve;else if(1<Re){ke=Array(Re);for(var Ke=0;Ke<Re;Ke++)ke[Ke]=arguments[Ke+2];X.children=ke}return{$$typeof:i,type:S.type,key:fe,ref:xe,props:X,_owner:Te}},Ee.createContext=function(S){return S={$$typeof:x,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},S.Provider={$$typeof:p,_context:S},S.Consumer=S},Ee.createElement=g,Ee.createFactory=function(S){var $=g.bind(null,S);return $.type=S,$},Ee.createRef=function(){return{current:null}},Ee.forwardRef=function(S){return{$$typeof:j,render:S}},Ee.isValidElement=W,Ee.lazy=function(S){return{$$typeof:M,_payload:{_status:-1,_result:S},_init:ie}},Ee.memo=function(S,$){return{$$typeof:v,type:S,compare:$===void 0?null:$}},Ee.startTransition=function(S){var $=K.transition;K.transition={};try{S()}finally{K.transition=$}},Ee.unstable_act=Z,Ee.useCallback=function(S,$){return me.current.useCallback(S,$)},Ee.useContext=function(S){return me.current.useContext(S)},Ee.useDebugValue=function(){},Ee.useDeferredValue=function(S){return me.current.useDeferredValue(S)},Ee.useEffect=function(S,$){return me.current.useEffect(S,$)},Ee.useId=function(){return me.current.useId()},Ee.useImperativeHandle=function(S,$,ve){return me.current.useImperativeHandle(S,$,ve)},Ee.useInsertionEffect=function(S,$){return me.current.useInsertionEffect(S,$)},Ee.useLayoutEffect=function(S,$){return me.current.useLayoutEffect(S,$)},Ee.useMemo=function(S,$){return me.current.useMemo(S,$)},Ee.useReducer=function(S,$,ve){return me.current.useReducer(S,$,ve)},Ee.useRef=function(S){return me.current.useRef(S)},Ee.useState=function(S){return me.current.useState(S)},Ee.useSyncExternalStore=function(S,$,ve){return me.current.useSyncExternalStore(S,$,ve)},Ee.useTransition=function(){return me.current.useTransition()},Ee.version="18.3.1",Ee}var Xu;function xa(){return Xu||(Xu=1,la.exports=Gp()),la.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ju;function Zp(){if(Ju)return Ko;Ju=1;var i=xa(),a=Symbol.for("react.element"),c=Symbol.for("react.fragment"),f=Object.prototype.hasOwnProperty,d=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function x(j,b,v){var M,I={},w=null,A=null;v!==void 0&&(w=""+v),b.key!==void 0&&(w=""+b.key),b.ref!==void 0&&(A=b.ref);for(M in b)f.call(b,M)&&!p.hasOwnProperty(M)&&(I[M]=b[M]);if(j&&j.defaultProps)for(M in b=j.defaultProps,b)I[M]===void 0&&(I[M]=b[M]);return{$$typeof:a,type:j,key:w,ref:A,props:I,_owner:d.current}}return Ko.Fragment=c,Ko.jsx=x,Ko.jsxs=x,Ko}var ed;function Kp(){return ed||(ed=1,ia.exports=Zp()),ia.exports}var r=Kp(),P=xa(),hl={},sa={exports:{}},jt={},aa={exports:{}},ca={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var td;function Xp(){return td||(td=1,(function(i){function a(K,ne){var Z=K.length;K.push(ne);e:for(;0<Z;){var S=Z-1>>>1,$=K[S];if(0<d($,ne))K[S]=ne,K[Z]=$,Z=S;else break e}}function c(K){return K.length===0?null:K[0]}function f(K){if(K.length===0)return null;var ne=K[0],Z=K.pop();if(Z!==ne){K[0]=Z;e:for(var S=0,$=K.length,ve=$>>>1;S<ve;){var X=2*(S+1)-1,fe=K[X],xe=X+1,Te=K[xe];if(0>d(fe,Z))xe<$&&0>d(Te,fe)?(K[S]=Te,K[xe]=Z,S=xe):(K[S]=fe,K[X]=Z,S=X);else if(xe<$&&0>d(Te,Z))K[S]=Te,K[xe]=Z,S=xe;else break e}}return ne}function d(K,ne){var Z=K.sortIndex-ne.sortIndex;return Z!==0?Z:K.id-ne.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;i.unstable_now=function(){return p.now()}}else{var x=Date,j=x.now();i.unstable_now=function(){return x.now()-j}}var b=[],v=[],M=1,I=null,w=3,A=!1,F=!1,R=!1,z=typeof setTimeout=="function"?setTimeout:null,Q=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function U(K){for(var ne=c(v);ne!==null;){if(ne.callback===null)f(v);else if(ne.startTime<=K)f(v),ne.sortIndex=ne.expirationTime,a(b,ne);else break;ne=c(v)}}function O(K){if(R=!1,U(K),!F)if(c(b)!==null)F=!0,ie(E);else{var ne=c(v);ne!==null&&me(O,ne.startTime-K)}}function E(K,ne){F=!1,R&&(R=!1,Q(g),g=-1),A=!0;var Z=w;try{for(U(ne),I=c(b);I!==null&&(!(I.expirationTime>ne)||K&&!re());){var S=I.callback;if(typeof S=="function"){I.callback=null,w=I.priorityLevel;var $=S(I.expirationTime<=ne);ne=i.unstable_now(),typeof $=="function"?I.callback=$:I===c(b)&&f(b),U(ne)}else f(b);I=c(b)}if(I!==null)var ve=!0;else{var X=c(v);X!==null&&me(O,X.startTime-ne),ve=!1}return ve}finally{I=null,w=Z,A=!1}}var D=!1,m=null,g=-1,C=5,W=-1;function re(){return!(i.unstable_now()-W<C)}function q(){if(m!==null){var K=i.unstable_now();W=K;var ne=!0;try{ne=m(!0,K)}finally{ne?V():(D=!1,m=null)}}else D=!1}var V;if(typeof N=="function")V=function(){N(q)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,ce=ae.port2;ae.port1.onmessage=q,V=function(){ce.postMessage(null)}}else V=function(){z(q,0)};function ie(K){m=K,D||(D=!0,V())}function me(K,ne){g=z(function(){K(i.unstable_now())},ne)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(K){K.callback=null},i.unstable_continueExecution=function(){F||A||(F=!0,ie(E))},i.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<K?Math.floor(1e3/K):5},i.unstable_getCurrentPriorityLevel=function(){return w},i.unstable_getFirstCallbackNode=function(){return c(b)},i.unstable_next=function(K){switch(w){case 1:case 2:case 3:var ne=3;break;default:ne=w}var Z=w;w=ne;try{return K()}finally{w=Z}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(K,ne){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var Z=w;w=K;try{return ne()}finally{w=Z}},i.unstable_scheduleCallback=function(K,ne,Z){var S=i.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?S+Z:S):Z=S,K){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=Z+$,K={id:M++,callback:ne,priorityLevel:K,startTime:Z,expirationTime:$,sortIndex:-1},Z>S?(K.sortIndex=Z,a(v,K),c(b)===null&&K===c(v)&&(R?(Q(g),g=-1):R=!0,me(O,Z-S))):(K.sortIndex=$,a(b,K),F||A||(F=!0,ie(E))),K},i.unstable_shouldYield=re,i.unstable_wrapCallback=function(K){var ne=w;return function(){var Z=w;w=ne;try{return K.apply(this,arguments)}finally{w=Z}}}})(ca)),ca}var nd;function Jp(){return nd||(nd=1,aa.exports=Xp()),aa.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rd;function em(){if(rd)return jt;rd=1;var i=xa(),a=Jp();function c(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f=new Set,d={};function p(e,t){x(e,t),x(e+"Capture",t)}function x(e,t){for(d[e]=t,e=0;e<t.length;e++)f.add(t[e])}var j=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),b=Object.prototype.hasOwnProperty,v=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,M={},I={};function w(e){return b.call(I,e)?!0:b.call(M,e)?!1:v.test(e)?I[e]=!0:(M[e]=!0,!1)}function A(e,t,n,o){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function F(e,t,n,o){if(t===null||typeof t>"u"||A(e,t,n,o))return!0;if(o)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function R(e,t,n,o,l,s,u){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=s,this.removeEmptyString=u}var z={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){z[e]=new R(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];z[t]=new R(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){z[e]=new R(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){z[e]=new R(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){z[e]=new R(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){z[e]=new R(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){z[e]=new R(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){z[e]=new R(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){z[e]=new R(e,5,!1,e.toLowerCase(),null,!1,!1)});var Q=/[\-:]([a-z])/g;function N(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Q,N);z[t]=new R(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Q,N);z[t]=new R(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Q,N);z[t]=new R(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){z[e]=new R(e,1,!1,e.toLowerCase(),null,!1,!1)}),z.xlinkHref=new R("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){z[e]=new R(e,1,!1,e.toLowerCase(),null,!0,!0)});function U(e,t,n,o){var l=z.hasOwnProperty(t)?z[t]:null;(l!==null?l.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(F(t,n,l,o)&&(n=null),o||l===null?w(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,o=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,o?e.setAttributeNS(o,t,n):e.setAttribute(t,n))))}var O=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,E=Symbol.for("react.element"),D=Symbol.for("react.portal"),m=Symbol.for("react.fragment"),g=Symbol.for("react.strict_mode"),C=Symbol.for("react.profiler"),W=Symbol.for("react.provider"),re=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),ce=Symbol.for("react.memo"),ie=Symbol.for("react.lazy"),me=Symbol.for("react.offscreen"),K=Symbol.iterator;function ne(e){return e===null||typeof e!="object"?null:(e=K&&e[K]||e["@@iterator"],typeof e=="function"?e:null)}var Z=Object.assign,S;function $(e){if(S===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);S=t&&t[1]||""}return`
`+S+e}var ve=!1;function X(e,t){if(!e||ve)return"";ve=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(B){var o=B}Reflect.construct(e,[],t)}else{try{t.call()}catch(B){o=B}e.call(t.prototype)}else{try{throw Error()}catch(B){o=B}e()}}catch(B){if(B&&o&&typeof B.stack=="string"){for(var l=B.stack.split(`
`),s=o.stack.split(`
`),u=l.length-1,h=s.length-1;1<=u&&0<=h&&l[u]!==s[h];)h--;for(;1<=u&&0<=h;u--,h--)if(l[u]!==s[h]){if(u!==1||h!==1)do if(u--,h--,0>h||l[u]!==s[h]){var y=`
`+l[u].replace(" at new "," at ");return e.displayName&&y.includes("<anonymous>")&&(y=y.replace("<anonymous>",e.displayName)),y}while(1<=u&&0<=h);break}}}finally{ve=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?$(e):""}function fe(e){switch(e.tag){case 5:return $(e.type);case 16:return $("Lazy");case 13:return $("Suspense");case 19:return $("SuspenseList");case 0:case 2:case 15:return e=X(e.type,!1),e;case 11:return e=X(e.type.render,!1),e;case 1:return e=X(e.type,!0),e;default:return""}}function xe(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case m:return"Fragment";case D:return"Portal";case C:return"Profiler";case g:return"StrictMode";case V:return"Suspense";case ae:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case re:return(e.displayName||"Context")+".Consumer";case W:return(e._context.displayName||"Context")+".Provider";case q:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ce:return t=e.displayName||null,t!==null?t:xe(e.type)||"Memo";case ie:t=e._payload,e=e._init;try{return xe(e(t))}catch{}}return null}function Te(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(t);case 8:return t===g?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ke(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Re(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ke(e){var t=Re(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,s=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(u){o=""+u,s.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return o},setValue:function(u){o=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Fn(e){e._valueTracker||(e._valueTracker=Ke(e))}function dn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),o="";return e&&(o=Re(e)?e.checked?"true":"false":e.value),e=o,e!==n?(t.setValue(e),!0):!1}function nr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function rr(e,t){var n=t.checked;return Z({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Gt(e,t){var n=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;n=ke(t.value!=null?t.value:n),e._wrapperState={initialChecked:o,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function En(e,t){t=t.checked,t!=null&&U(e,"checked",t,!1)}function fn(e,t){En(e,t);var n=ke(t.value),o=t.type;if(n!=null)o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?nt(e,t.type,n):t.hasOwnProperty("defaultValue")&&nt(e,t.type,ke(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function or(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function nt(e,t,n){(t!=="number"||nr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Zt=Array.isArray;function Kt(e,t,n,o){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&o&&(e[n].defaultSelected=!0)}else{for(n=""+ke(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,o&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Wt(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(c(91));return Z({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ir(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(c(92));if(Zt(n)){if(1<n.length)throw Error(c(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ke(n)}}function lr(e,t){var n=ke(t.value),o=ke(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),o!=null&&(e.defaultValue=""+o)}function sr(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function _r(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ir(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?_r(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var pn,li=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,o,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,o,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(pn=pn||document.createElement("div"),pn.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=pn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Xt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ar={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Cl=["Webkit","ms","Moz","O"];Object.keys(ar).forEach(function(e){Cl.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ar[t]=ar[e]})});function si(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||ar.hasOwnProperty(e)&&ar[e]?(""+t).trim():t+"px"}function ai(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var o=n.indexOf("--")===0,l=si(n,t[n],o);n==="float"&&(n="cssFloat"),o?e.setProperty(n,l):e[n]=l}}var Jt=Z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function zr(e,t){if(t){if(Jt[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(c(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(c(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(c(61))}if(t.style!=null&&typeof t.style!="object")throw Error(c(62))}}function fo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var po=null;function mo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var cr=null,St=null,en=null;function ur(e){if(e=Ro(e)){if(typeof cr!="function")throw Error(c(280));var t=e.stateNode;t&&(t=Ti(t),cr(e.stateNode,e.type,t))}}function Mn(e){St?en?en.push(e):en=[e]:St=e}function ci(){if(St){var e=St,t=en;if(en=St=null,ur(e),t)for(e=0;e<t.length;e++)ur(t[e])}}function ui(e,t){return e(t)}function di(){}var ho=!1;function go(e,t,n){if(ho)return e(t,n);ho=!0;try{return ui(e,t,n)}finally{ho=!1,(St!==null||en!==null)&&(di(),ci())}}function Nn(e,t){var n=e.stateNode;if(n===null)return null;var o=Ti(n);if(o===null)return null;n=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(c(231,t,typeof n));return n}var fi=!1;if(j)try{var dr={};Object.defineProperty(dr,"passive",{get:function(){fi=!0}}),window.addEventListener("test",dr,dr),window.removeEventListener("test",dr,dr)}catch{fi=!1}function pi(e,t,n,o,l,s,u,h,y){var B=Array.prototype.slice.call(arguments,3);try{t.apply(n,B)}catch(G){this.onError(G)}}var tn=!1,Br=null,nn=!1,mt=null,Sl={onError:function(e){tn=!0,Br=e}};function Fl(e,t,n,o,l,s,u,h,y){tn=!1,Br=null,pi.apply(Sl,arguments)}function El(e,t,n,o,l,s,u,h,y){if(Fl.apply(this,arguments),tn){if(tn){var B=Br;tn=!1,Br=null}else throw Error(c(198));nn||(nn=!0,mt=B)}}function L(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function te(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function se(e){if(L(e)!==e)throw Error(c(188))}function Ce(e){var t=e.alternate;if(!t){if(t=L(e),t===null)throw Error(c(188));return t!==e?null:e}for(var n=e,o=t;;){var l=n.return;if(l===null)break;var s=l.alternate;if(s===null){if(o=l.return,o!==null){n=o;continue}break}if(l.child===s.child){for(s=l.child;s;){if(s===n)return se(l),e;if(s===o)return se(l),t;s=s.sibling}throw Error(c(188))}if(n.return!==o.return)n=l,o=s;else{for(var u=!1,h=l.child;h;){if(h===n){u=!0,n=l,o=s;break}if(h===o){u=!0,o=l,n=s;break}h=h.sibling}if(!u){for(h=s.child;h;){if(h===n){u=!0,n=s,o=l;break}if(h===o){u=!0,o=s,n=l;break}h=h.sibling}if(!u)throw Error(c(189))}}if(n.alternate!==o)throw Error(c(190))}if(n.tag!==3)throw Error(c(188));return n.stateNode.current===n?e:t}function Le(e){return e=Ce(e),e!==null?Fe(e):null}function Fe(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Fe(e);if(t!==null)return t;e=e.sibling}return null}var je=a.unstable_scheduleCallback,Ve=a.unstable_cancelCallback,Xe=a.unstable_shouldYield,mn=a.unstable_requestPaint,ze=a.unstable_now,fr=a.unstable_getCurrentPriorityLevel,Tn=a.unstable_ImmediatePriority,hn=a.unstable_UserBlockingPriority,rn=a.unstable_NormalPriority,pe=a.unstable_LowPriority,Pe=a.unstable_IdlePriority,Se=null,Me=null;function Qe(e){if(Me&&typeof Me.onCommitFiberRoot=="function")try{Me.onCommitFiberRoot(Se,e,void 0,(e.current.flags&128)===128)}catch{}}var We=Math.clz32?Math.clz32:De,at=Math.log,xo=Math.LN2;function De(e){return e>>>=0,e===0?32:31-(at(e)/xo|0)|0}var ct=64,Dt=4194304;function At(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ge(e,t){var n=e.pendingLanes;if(n===0)return 0;var o=0,l=e.suspendedLanes,s=e.pingedLanes,u=n&268435455;if(u!==0){var h=u&~l;h!==0?o=At(h):(s&=u,s!==0&&(o=At(s)))}else u=n&~l,u!==0?o=At(u):s!==0&&(o=At(s));if(o===0)return 0;if(t!==0&&t!==o&&(t&l)===0&&(l=o&-o,s=t&-t,l>=s||l===16&&(s&4194240)!==0))return t;if((o&4)!==0&&(o|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)n=31-We(t),l=1<<n,o|=e[n],t&=~l;return o}function Tt(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gn(e,t){for(var n=e.suspendedLanes,o=e.pingedLanes,l=e.expirationTimes,s=e.pendingLanes;0<s;){var u=31-We(s),h=1<<u,y=l[u];y===-1?((h&n)===0||(h&o)!==0)&&(l[u]=Tt(h,t)):y<=t&&(e.expiredLanes|=h),s&=~h}}function Ln(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function yo(){var e=ct;return ct<<=1,(ct&4194240)===0&&(ct=64),e}function bo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _n(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-We(t),e[t]=n}function mi(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-We(n),s=1<<l;t[l]=0,o[l]=-1,e[l]=-1,n&=~s}}function Ml(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var o=31-We(n),l=1<<o;l&t|e[o]&t&&(e[o]|=t),n&=~l}}var Be=0;function Na(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Ta,Nl,La,_a,Ia,Tl=!1,hi=[],In=null,zn=null,Bn=null,ko=new Map,vo=new Map,Rn=[],hf="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function za(e,t){switch(e){case"focusin":case"focusout":In=null;break;case"dragenter":case"dragleave":zn=null;break;case"mouseover":case"mouseout":Bn=null;break;case"pointerover":case"pointerout":ko.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":vo.delete(t.pointerId)}}function wo(e,t,n,o,l,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:o,nativeEvent:s,targetContainers:[l]},t!==null&&(t=Ro(t),t!==null&&Nl(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function gf(e,t,n,o,l){switch(t){case"focusin":return In=wo(In,e,t,n,o,l),!0;case"dragenter":return zn=wo(zn,e,t,n,o,l),!0;case"mouseover":return Bn=wo(Bn,e,t,n,o,l),!0;case"pointerover":var s=l.pointerId;return ko.set(s,wo(ko.get(s)||null,e,t,n,o,l)),!0;case"gotpointercapture":return s=l.pointerId,vo.set(s,wo(vo.get(s)||null,e,t,n,o,l)),!0}return!1}function Ba(e){var t=pr(e.target);if(t!==null){var n=L(t);if(n!==null){if(t=n.tag,t===13){if(t=te(n),t!==null){e.blockedOn=t,Ia(e.priority,function(){La(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function gi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=_l(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var o=new n.constructor(n.type,n);po=o,n.target.dispatchEvent(o),po=null}else return t=Ro(n),t!==null&&Nl(t),e.blockedOn=n,!1;t.shift()}return!0}function Ra(e,t,n){gi(e)&&n.delete(t)}function xf(){Tl=!1,In!==null&&gi(In)&&(In=null),zn!==null&&gi(zn)&&(zn=null),Bn!==null&&gi(Bn)&&(Bn=null),ko.forEach(Ra),vo.forEach(Ra)}function jo(e,t){e.blockedOn===t&&(e.blockedOn=null,Tl||(Tl=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,xf)))}function Co(e){function t(l){return jo(l,e)}if(0<hi.length){jo(hi[0],e);for(var n=1;n<hi.length;n++){var o=hi[n];o.blockedOn===e&&(o.blockedOn=null)}}for(In!==null&&jo(In,e),zn!==null&&jo(zn,e),Bn!==null&&jo(Bn,e),ko.forEach(t),vo.forEach(t),n=0;n<Rn.length;n++)o=Rn[n],o.blockedOn===e&&(o.blockedOn=null);for(;0<Rn.length&&(n=Rn[0],n.blockedOn===null);)Ba(n),n.blockedOn===null&&Rn.shift()}var Rr=O.ReactCurrentBatchConfig,xi=!0;function yf(e,t,n,o){var l=Be,s=Rr.transition;Rr.transition=null;try{Be=1,Ll(e,t,n,o)}finally{Be=l,Rr.transition=s}}function bf(e,t,n,o){var l=Be,s=Rr.transition;Rr.transition=null;try{Be=4,Ll(e,t,n,o)}finally{Be=l,Rr.transition=s}}function Ll(e,t,n,o){if(xi){var l=_l(e,t,n,o);if(l===null)Gl(e,t,o,yi,n),za(e,o);else if(gf(l,e,t,n,o))o.stopPropagation();else if(za(e,o),t&4&&-1<hf.indexOf(e)){for(;l!==null;){var s=Ro(l);if(s!==null&&Ta(s),s=_l(e,t,n,o),s===null&&Gl(e,t,o,yi,n),s===l)break;l=s}l!==null&&o.stopPropagation()}else Gl(e,t,o,null,n)}}var yi=null;function _l(e,t,n,o){if(yi=null,e=mo(o),e=pr(e),e!==null)if(t=L(e),t===null)e=null;else if(n=t.tag,n===13){if(e=te(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return yi=e,null}function Wa(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(fr()){case Tn:return 1;case hn:return 4;case rn:case pe:return 16;case Pe:return 536870912;default:return 16}default:return 16}}var Wn=null,Il=null,bi=null;function Da(){if(bi)return bi;var e,t=Il,n=t.length,o,l="value"in Wn?Wn.value:Wn.textContent,s=l.length;for(e=0;e<n&&t[e]===l[e];e++);var u=n-e;for(o=1;o<=u&&t[n-o]===l[s-o];o++);return bi=l.slice(e,1<o?1-o:void 0)}function ki(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function vi(){return!0}function Aa(){return!1}function Ft(e){function t(n,o,l,s,u){this._reactName=n,this._targetInst=l,this.type=o,this.nativeEvent=s,this.target=u,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(n=e[h],this[h]=n?n(s):s[h]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?vi:Aa,this.isPropagationStopped=Aa,this}return Z(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=vi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=vi)},persist:function(){},isPersistent:vi}),t}var Wr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zl=Ft(Wr),So=Z({},Wr,{view:0,detail:0}),kf=Ft(So),Bl,Rl,Fo,wi=Z({},So,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Dl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Fo&&(Fo&&e.type==="mousemove"?(Bl=e.screenX-Fo.screenX,Rl=e.screenY-Fo.screenY):Rl=Bl=0,Fo=e),Bl)},movementY:function(e){return"movementY"in e?e.movementY:Rl}}),Pa=Ft(wi),vf=Z({},wi,{dataTransfer:0}),wf=Ft(vf),jf=Z({},So,{relatedTarget:0}),Wl=Ft(jf),Cf=Z({},Wr,{animationName:0,elapsedTime:0,pseudoElement:0}),Sf=Ft(Cf),Ff=Z({},Wr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ef=Ft(Ff),Mf=Z({},Wr,{data:0}),Oa=Ft(Mf),Nf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Tf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _f(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Lf[e])?!!t[e]:!1}function Dl(){return _f}var If=Z({},So,{key:function(e){if(e.key){var t=Nf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ki(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Tf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Dl,charCode:function(e){return e.type==="keypress"?ki(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ki(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),zf=Ft(If),Bf=Z({},wi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ua=Ft(Bf),Rf=Z({},So,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Dl}),Wf=Ft(Rf),Df=Z({},Wr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Af=Ft(Df),Pf=Z({},wi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Of=Ft(Pf),Uf=[9,13,27,32],Al=j&&"CompositionEvent"in window,Eo=null;j&&"documentMode"in document&&(Eo=document.documentMode);var Qf=j&&"TextEvent"in window&&!Eo,Qa=j&&(!Al||Eo&&8<Eo&&11>=Eo),$a=" ",Ha=!1;function qa(e,t){switch(e){case"keyup":return Uf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Va(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Dr=!1;function $f(e,t){switch(e){case"compositionend":return Va(t);case"keypress":return t.which!==32?null:(Ha=!0,$a);case"textInput":return e=t.data,e===$a&&Ha?null:e;default:return null}}function Hf(e,t){if(Dr)return e==="compositionend"||!Al&&qa(e,t)?(e=Da(),bi=Il=Wn=null,Dr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Qa&&t.locale!=="ko"?null:t.data;default:return null}}var qf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ya(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!qf[e.type]:t==="textarea"}function Ga(e,t,n,o){Mn(o),t=Ei(t,"onChange"),0<t.length&&(n=new zl("onChange","change",null,n,o),e.push({event:n,listeners:t}))}var Mo=null,No=null;function Vf(e){pc(e,0)}function ji(e){var t=Qr(e);if(dn(t))return e}function Yf(e,t){if(e==="change")return t}var Za=!1;if(j){var Pl;if(j){var Ol="oninput"in document;if(!Ol){var Ka=document.createElement("div");Ka.setAttribute("oninput","return;"),Ol=typeof Ka.oninput=="function"}Pl=Ol}else Pl=!1;Za=Pl&&(!document.documentMode||9<document.documentMode)}function Xa(){Mo&&(Mo.detachEvent("onpropertychange",Ja),No=Mo=null)}function Ja(e){if(e.propertyName==="value"&&ji(No)){var t=[];Ga(t,No,e,mo(e)),go(Vf,t)}}function Gf(e,t,n){e==="focusin"?(Xa(),Mo=t,No=n,Mo.attachEvent("onpropertychange",Ja)):e==="focusout"&&Xa()}function Zf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ji(No)}function Kf(e,t){if(e==="click")return ji(t)}function Xf(e,t){if(e==="input"||e==="change")return ji(t)}function Jf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Pt=typeof Object.is=="function"?Object.is:Jf;function To(e,t){if(Pt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),o=Object.keys(t);if(n.length!==o.length)return!1;for(o=0;o<n.length;o++){var l=n[o];if(!b.call(t,l)||!Pt(e[l],t[l]))return!1}return!0}function ec(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function tc(e,t){var n=ec(e);e=0;for(var o;n;){if(n.nodeType===3){if(o=e+n.textContent.length,e<=t&&o>=t)return{node:n,offset:t-e};e=o}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ec(n)}}function nc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?nc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function rc(){for(var e=window,t=nr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=nr(e.document)}return t}function Ul(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function ep(e){var t=rc(),n=e.focusedElem,o=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&nc(n.ownerDocument.documentElement,n)){if(o!==null&&Ul(n)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,s=Math.min(o.start,l);o=o.end===void 0?s:Math.min(o.end,l),!e.extend&&s>o&&(l=o,o=s,s=l),l=tc(n,s);var u=tc(n,o);l&&u&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==u.node||e.focusOffset!==u.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),s>o?(e.addRange(t),e.extend(u.node,u.offset)):(t.setEnd(u.node,u.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var tp=j&&"documentMode"in document&&11>=document.documentMode,Ar=null,Ql=null,Lo=null,$l=!1;function oc(e,t,n){var o=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;$l||Ar==null||Ar!==nr(o)||(o=Ar,"selectionStart"in o&&Ul(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Lo&&To(Lo,o)||(Lo=o,o=Ei(Ql,"onSelect"),0<o.length&&(t=new zl("onSelect","select",null,t,n),e.push({event:t,listeners:o}),t.target=Ar)))}function Ci(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Pr={animationend:Ci("Animation","AnimationEnd"),animationiteration:Ci("Animation","AnimationIteration"),animationstart:Ci("Animation","AnimationStart"),transitionend:Ci("Transition","TransitionEnd")},Hl={},ic={};j&&(ic=document.createElement("div").style,"AnimationEvent"in window||(delete Pr.animationend.animation,delete Pr.animationiteration.animation,delete Pr.animationstart.animation),"TransitionEvent"in window||delete Pr.transitionend.transition);function Si(e){if(Hl[e])return Hl[e];if(!Pr[e])return e;var t=Pr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ic)return Hl[e]=t[n];return e}var lc=Si("animationend"),sc=Si("animationiteration"),ac=Si("animationstart"),cc=Si("transitionend"),uc=new Map,dc="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Dn(e,t){uc.set(e,t),p(t,[e])}for(var ql=0;ql<dc.length;ql++){var Vl=dc[ql],np=Vl.toLowerCase(),rp=Vl[0].toUpperCase()+Vl.slice(1);Dn(np,"on"+rp)}Dn(lc,"onAnimationEnd"),Dn(sc,"onAnimationIteration"),Dn(ac,"onAnimationStart"),Dn("dblclick","onDoubleClick"),Dn("focusin","onFocus"),Dn("focusout","onBlur"),Dn(cc,"onTransitionEnd"),x("onMouseEnter",["mouseout","mouseover"]),x("onMouseLeave",["mouseout","mouseover"]),x("onPointerEnter",["pointerout","pointerover"]),x("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),op=new Set("cancel close invalid load scroll toggle".split(" ").concat(_o));function fc(e,t,n){var o=e.type||"unknown-event";e.currentTarget=n,El(o,t,void 0,e),e.currentTarget=null}function pc(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var o=e[n],l=o.event;o=o.listeners;e:{var s=void 0;if(t)for(var u=o.length-1;0<=u;u--){var h=o[u],y=h.instance,B=h.currentTarget;if(h=h.listener,y!==s&&l.isPropagationStopped())break e;fc(l,h,B),s=y}else for(u=0;u<o.length;u++){if(h=o[u],y=h.instance,B=h.currentTarget,h=h.listener,y!==s&&l.isPropagationStopped())break e;fc(l,h,B),s=y}}}if(nn)throw e=mt,nn=!1,mt=null,e}function Oe(e,t){var n=t[ts];n===void 0&&(n=t[ts]=new Set);var o=e+"__bubble";n.has(o)||(mc(t,e,2,!1),n.add(o))}function Yl(e,t,n){var o=0;t&&(o|=4),mc(n,e,o,t)}var Fi="_reactListening"+Math.random().toString(36).slice(2);function Io(e){if(!e[Fi]){e[Fi]=!0,f.forEach(function(n){n!=="selectionchange"&&(op.has(n)||Yl(n,!1,e),Yl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Fi]||(t[Fi]=!0,Yl("selectionchange",!1,t))}}function mc(e,t,n,o){switch(Wa(t)){case 1:var l=yf;break;case 4:l=bf;break;default:l=Ll}n=l.bind(null,t,n,e),l=void 0,!fi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),o?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Gl(e,t,n,o,l){var s=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var u=o.tag;if(u===3||u===4){var h=o.stateNode.containerInfo;if(h===l||h.nodeType===8&&h.parentNode===l)break;if(u===4)for(u=o.return;u!==null;){var y=u.tag;if((y===3||y===4)&&(y=u.stateNode.containerInfo,y===l||y.nodeType===8&&y.parentNode===l))return;u=u.return}for(;h!==null;){if(u=pr(h),u===null)return;if(y=u.tag,y===5||y===6){o=s=u;continue e}h=h.parentNode}}o=o.return}go(function(){var B=s,G=mo(n),ee=[];e:{var Y=uc.get(e);if(Y!==void 0){var le=zl,de=e;switch(e){case"keypress":if(ki(n)===0)break e;case"keydown":case"keyup":le=zf;break;case"focusin":de="focus",le=Wl;break;case"focusout":de="blur",le=Wl;break;case"beforeblur":case"afterblur":le=Wl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=Pa;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=wf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=Wf;break;case lc:case sc:case ac:le=Sf;break;case cc:le=Af;break;case"scroll":le=kf;break;case"wheel":le=Of;break;case"copy":case"cut":case"paste":le=Ef;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=Ua}var he=(t&4)!==0,Ze=!he&&e==="scroll",T=he?Y!==null?Y+"Capture":null:Y;he=[];for(var k=B,_;k!==null;){_=k;var oe=_.stateNode;if(_.tag===5&&oe!==null&&(_=oe,T!==null&&(oe=Nn(k,T),oe!=null&&he.push(zo(k,oe,_)))),Ze)break;k=k.return}0<he.length&&(Y=new le(Y,de,null,n,G),ee.push({event:Y,listeners:he}))}}if((t&7)===0){e:{if(Y=e==="mouseover"||e==="pointerover",le=e==="mouseout"||e==="pointerout",Y&&n!==po&&(de=n.relatedTarget||n.fromElement)&&(pr(de)||de[xn]))break e;if((le||Y)&&(Y=G.window===G?G:(Y=G.ownerDocument)?Y.defaultView||Y.parentWindow:window,le?(de=n.relatedTarget||n.toElement,le=B,de=de?pr(de):null,de!==null&&(Ze=L(de),de!==Ze||de.tag!==5&&de.tag!==6)&&(de=null)):(le=null,de=B),le!==de)){if(he=Pa,oe="onMouseLeave",T="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(he=Ua,oe="onPointerLeave",T="onPointerEnter",k="pointer"),Ze=le==null?Y:Qr(le),_=de==null?Y:Qr(de),Y=new he(oe,k+"leave",le,n,G),Y.target=Ze,Y.relatedTarget=_,oe=null,pr(G)===B&&(he=new he(T,k+"enter",de,n,G),he.target=_,he.relatedTarget=Ze,oe=he),Ze=oe,le&&de)t:{for(he=le,T=de,k=0,_=he;_;_=Or(_))k++;for(_=0,oe=T;oe;oe=Or(oe))_++;for(;0<k-_;)he=Or(he),k--;for(;0<_-k;)T=Or(T),_--;for(;k--;){if(he===T||T!==null&&he===T.alternate)break t;he=Or(he),T=Or(T)}he=null}else he=null;le!==null&&hc(ee,Y,le,he,!1),de!==null&&Ze!==null&&hc(ee,Ze,de,he,!0)}}e:{if(Y=B?Qr(B):window,le=Y.nodeName&&Y.nodeName.toLowerCase(),le==="select"||le==="input"&&Y.type==="file")var ge=Yf;else if(Ya(Y))if(Za)ge=Xf;else{ge=Zf;var ye=Gf}else(le=Y.nodeName)&&le.toLowerCase()==="input"&&(Y.type==="checkbox"||Y.type==="radio")&&(ge=Kf);if(ge&&(ge=ge(e,B))){Ga(ee,ge,n,G);break e}ye&&ye(e,Y,B),e==="focusout"&&(ye=Y._wrapperState)&&ye.controlled&&Y.type==="number"&&nt(Y,"number",Y.value)}switch(ye=B?Qr(B):window,e){case"focusin":(Ya(ye)||ye.contentEditable==="true")&&(Ar=ye,Ql=B,Lo=null);break;case"focusout":Lo=Ql=Ar=null;break;case"mousedown":$l=!0;break;case"contextmenu":case"mouseup":case"dragend":$l=!1,oc(ee,n,G);break;case"selectionchange":if(tp)break;case"keydown":case"keyup":oc(ee,n,G)}var be;if(Al)e:{switch(e){case"compositionstart":var we="onCompositionStart";break e;case"compositionend":we="onCompositionEnd";break e;case"compositionupdate":we="onCompositionUpdate";break e}we=void 0}else Dr?qa(e,n)&&(we="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(we="onCompositionStart");we&&(Qa&&n.locale!=="ko"&&(Dr||we!=="onCompositionStart"?we==="onCompositionEnd"&&Dr&&(be=Da()):(Wn=G,Il="value"in Wn?Wn.value:Wn.textContent,Dr=!0)),ye=Ei(B,we),0<ye.length&&(we=new Oa(we,e,null,n,G),ee.push({event:we,listeners:ye}),be?we.data=be:(be=Va(n),be!==null&&(we.data=be)))),(be=Qf?$f(e,n):Hf(e,n))&&(B=Ei(B,"onBeforeInput"),0<B.length&&(G=new Oa("onBeforeInput","beforeinput",null,n,G),ee.push({event:G,listeners:B}),G.data=be))}pc(ee,t)})}function zo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ei(e,t){for(var n=t+"Capture",o=[];e!==null;){var l=e,s=l.stateNode;l.tag===5&&s!==null&&(l=s,s=Nn(e,n),s!=null&&o.unshift(zo(e,s,l)),s=Nn(e,t),s!=null&&o.push(zo(e,s,l))),e=e.return}return o}function Or(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function hc(e,t,n,o,l){for(var s=t._reactName,u=[];n!==null&&n!==o;){var h=n,y=h.alternate,B=h.stateNode;if(y!==null&&y===o)break;h.tag===5&&B!==null&&(h=B,l?(y=Nn(n,s),y!=null&&u.unshift(zo(n,y,h))):l||(y=Nn(n,s),y!=null&&u.push(zo(n,y,h)))),n=n.return}u.length!==0&&e.push({event:t,listeners:u})}var ip=/\r\n?/g,lp=/\u0000|\uFFFD/g;function gc(e){return(typeof e=="string"?e:""+e).replace(ip,`
`).replace(lp,"")}function Mi(e,t,n){if(t=gc(t),gc(e)!==t&&n)throw Error(c(425))}function Ni(){}var Zl=null,Kl=null;function Xl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Jl=typeof setTimeout=="function"?setTimeout:void 0,sp=typeof clearTimeout=="function"?clearTimeout:void 0,xc=typeof Promise=="function"?Promise:void 0,ap=typeof queueMicrotask=="function"?queueMicrotask:typeof xc<"u"?function(e){return xc.resolve(null).then(e).catch(cp)}:Jl;function cp(e){setTimeout(function(){throw e})}function es(e,t){var n=t,o=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(o===0){e.removeChild(l),Co(t);return}o--}else n!=="$"&&n!=="$?"&&n!=="$!"||o++;n=l}while(n);Co(t)}function An(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function yc(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Ur=Math.random().toString(36).slice(2),on="__reactFiber$"+Ur,Bo="__reactProps$"+Ur,xn="__reactContainer$"+Ur,ts="__reactEvents$"+Ur,up="__reactListeners$"+Ur,dp="__reactHandles$"+Ur;function pr(e){var t=e[on];if(t)return t;for(var n=e.parentNode;n;){if(t=n[xn]||n[on]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=yc(e);e!==null;){if(n=e[on])return n;e=yc(e)}return t}e=n,n=e.parentNode}return null}function Ro(e){return e=e[on]||e[xn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Qr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(c(33))}function Ti(e){return e[Bo]||null}var ns=[],$r=-1;function Pn(e){return{current:e}}function Ue(e){0>$r||(e.current=ns[$r],ns[$r]=null,$r--)}function Ae(e,t){$r++,ns[$r]=e.current,e.current=t}var On={},ut=Pn(On),yt=Pn(!1),mr=On;function Hr(e,t){var n=e.type.contextTypes;if(!n)return On;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var l={},s;for(s in n)l[s]=t[s];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function bt(e){return e=e.childContextTypes,e!=null}function Li(){Ue(yt),Ue(ut)}function bc(e,t,n){if(ut.current!==On)throw Error(c(168));Ae(ut,t),Ae(yt,n)}function kc(e,t,n){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return n;o=o.getChildContext();for(var l in o)if(!(l in t))throw Error(c(108,Te(e)||"Unknown",l));return Z({},n,o)}function _i(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||On,mr=ut.current,Ae(ut,e),Ae(yt,yt.current),!0}function vc(e,t,n){var o=e.stateNode;if(!o)throw Error(c(169));n?(e=kc(e,t,mr),o.__reactInternalMemoizedMergedChildContext=e,Ue(yt),Ue(ut),Ae(ut,e)):Ue(yt),Ae(yt,n)}var yn=null,Ii=!1,rs=!1;function wc(e){yn===null?yn=[e]:yn.push(e)}function fp(e){Ii=!0,wc(e)}function Un(){if(!rs&&yn!==null){rs=!0;var e=0,t=Be;try{var n=yn;for(Be=1;e<n.length;e++){var o=n[e];do o=o(!0);while(o!==null)}yn=null,Ii=!1}catch(l){throw yn!==null&&(yn=yn.slice(e+1)),je(Tn,Un),l}finally{Be=t,rs=!1}}return null}var qr=[],Vr=0,zi=null,Bi=0,Lt=[],_t=0,hr=null,bn=1,kn="";function gr(e,t){qr[Vr++]=Bi,qr[Vr++]=zi,zi=e,Bi=t}function jc(e,t,n){Lt[_t++]=bn,Lt[_t++]=kn,Lt[_t++]=hr,hr=e;var o=bn;e=kn;var l=32-We(o)-1;o&=~(1<<l),n+=1;var s=32-We(t)+l;if(30<s){var u=l-l%5;s=(o&(1<<u)-1).toString(32),o>>=u,l-=u,bn=1<<32-We(t)+l|n<<l|o,kn=s+e}else bn=1<<s|n<<l|o,kn=e}function os(e){e.return!==null&&(gr(e,1),jc(e,1,0))}function is(e){for(;e===zi;)zi=qr[--Vr],qr[Vr]=null,Bi=qr[--Vr],qr[Vr]=null;for(;e===hr;)hr=Lt[--_t],Lt[_t]=null,kn=Lt[--_t],Lt[_t]=null,bn=Lt[--_t],Lt[_t]=null}var Et=null,Mt=null,$e=!1,Ot=null;function Cc(e,t){var n=Rt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Sc(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Et=e,Mt=An(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Et=e,Mt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=hr!==null?{id:bn,overflow:kn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Rt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Et=e,Mt=null,!0):!1;default:return!1}}function ls(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ss(e){if($e){var t=Mt;if(t){var n=t;if(!Sc(e,t)){if(ls(e))throw Error(c(418));t=An(n.nextSibling);var o=Et;t&&Sc(e,t)?Cc(o,n):(e.flags=e.flags&-4097|2,$e=!1,Et=e)}}else{if(ls(e))throw Error(c(418));e.flags=e.flags&-4097|2,$e=!1,Et=e}}}function Fc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Et=e}function Ri(e){if(e!==Et)return!1;if(!$e)return Fc(e),$e=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Xl(e.type,e.memoizedProps)),t&&(t=Mt)){if(ls(e))throw Ec(),Error(c(418));for(;t;)Cc(e,t),t=An(t.nextSibling)}if(Fc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Mt=An(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Mt=null}}else Mt=Et?An(e.stateNode.nextSibling):null;return!0}function Ec(){for(var e=Mt;e;)e=An(e.nextSibling)}function Yr(){Mt=Et=null,$e=!1}function as(e){Ot===null?Ot=[e]:Ot.push(e)}var pp=O.ReactCurrentBatchConfig;function Wo(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(c(309));var o=n.stateNode}if(!o)throw Error(c(147,e));var l=o,s=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===s?t.ref:(t=function(u){var h=l.refs;u===null?delete h[s]:h[s]=u},t._stringRef=s,t)}if(typeof e!="string")throw Error(c(284));if(!n._owner)throw Error(c(290,e))}return e}function Wi(e,t){throw e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Mc(e){var t=e._init;return t(e._payload)}function Nc(e){function t(T,k){if(e){var _=T.deletions;_===null?(T.deletions=[k],T.flags|=16):_.push(k)}}function n(T,k){if(!e)return null;for(;k!==null;)t(T,k),k=k.sibling;return null}function o(T,k){for(T=new Map;k!==null;)k.key!==null?T.set(k.key,k):T.set(k.index,k),k=k.sibling;return T}function l(T,k){return T=Zn(T,k),T.index=0,T.sibling=null,T}function s(T,k,_){return T.index=_,e?(_=T.alternate,_!==null?(_=_.index,_<k?(T.flags|=2,k):_):(T.flags|=2,k)):(T.flags|=1048576,k)}function u(T){return e&&T.alternate===null&&(T.flags|=2),T}function h(T,k,_,oe){return k===null||k.tag!==6?(k=Js(_,T.mode,oe),k.return=T,k):(k=l(k,_),k.return=T,k)}function y(T,k,_,oe){var ge=_.type;return ge===m?G(T,k,_.props.children,oe,_.key):k!==null&&(k.elementType===ge||typeof ge=="object"&&ge!==null&&ge.$$typeof===ie&&Mc(ge)===k.type)?(oe=l(k,_.props),oe.ref=Wo(T,k,_),oe.return=T,oe):(oe=sl(_.type,_.key,_.props,null,T.mode,oe),oe.ref=Wo(T,k,_),oe.return=T,oe)}function B(T,k,_,oe){return k===null||k.tag!==4||k.stateNode.containerInfo!==_.containerInfo||k.stateNode.implementation!==_.implementation?(k=ea(_,T.mode,oe),k.return=T,k):(k=l(k,_.children||[]),k.return=T,k)}function G(T,k,_,oe,ge){return k===null||k.tag!==7?(k=Cr(_,T.mode,oe,ge),k.return=T,k):(k=l(k,_),k.return=T,k)}function ee(T,k,_){if(typeof k=="string"&&k!==""||typeof k=="number")return k=Js(""+k,T.mode,_),k.return=T,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case E:return _=sl(k.type,k.key,k.props,null,T.mode,_),_.ref=Wo(T,null,k),_.return=T,_;case D:return k=ea(k,T.mode,_),k.return=T,k;case ie:var oe=k._init;return ee(T,oe(k._payload),_)}if(Zt(k)||ne(k))return k=Cr(k,T.mode,_,null),k.return=T,k;Wi(T,k)}return null}function Y(T,k,_,oe){var ge=k!==null?k.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return ge!==null?null:h(T,k,""+_,oe);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case E:return _.key===ge?y(T,k,_,oe):null;case D:return _.key===ge?B(T,k,_,oe):null;case ie:return ge=_._init,Y(T,k,ge(_._payload),oe)}if(Zt(_)||ne(_))return ge!==null?null:G(T,k,_,oe,null);Wi(T,_)}return null}function le(T,k,_,oe,ge){if(typeof oe=="string"&&oe!==""||typeof oe=="number")return T=T.get(_)||null,h(k,T,""+oe,ge);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case E:return T=T.get(oe.key===null?_:oe.key)||null,y(k,T,oe,ge);case D:return T=T.get(oe.key===null?_:oe.key)||null,B(k,T,oe,ge);case ie:var ye=oe._init;return le(T,k,_,ye(oe._payload),ge)}if(Zt(oe)||ne(oe))return T=T.get(_)||null,G(k,T,oe,ge,null);Wi(k,oe)}return null}function de(T,k,_,oe){for(var ge=null,ye=null,be=k,we=k=0,it=null;be!==null&&we<_.length;we++){be.index>we?(it=be,be=null):it=be.sibling;var Ie=Y(T,be,_[we],oe);if(Ie===null){be===null&&(be=it);break}e&&be&&Ie.alternate===null&&t(T,be),k=s(Ie,k,we),ye===null?ge=Ie:ye.sibling=Ie,ye=Ie,be=it}if(we===_.length)return n(T,be),$e&&gr(T,we),ge;if(be===null){for(;we<_.length;we++)be=ee(T,_[we],oe),be!==null&&(k=s(be,k,we),ye===null?ge=be:ye.sibling=be,ye=be);return $e&&gr(T,we),ge}for(be=o(T,be);we<_.length;we++)it=le(be,T,we,_[we],oe),it!==null&&(e&&it.alternate!==null&&be.delete(it.key===null?we:it.key),k=s(it,k,we),ye===null?ge=it:ye.sibling=it,ye=it);return e&&be.forEach(function(Kn){return t(T,Kn)}),$e&&gr(T,we),ge}function he(T,k,_,oe){var ge=ne(_);if(typeof ge!="function")throw Error(c(150));if(_=ge.call(_),_==null)throw Error(c(151));for(var ye=ge=null,be=k,we=k=0,it=null,Ie=_.next();be!==null&&!Ie.done;we++,Ie=_.next()){be.index>we?(it=be,be=null):it=be.sibling;var Kn=Y(T,be,Ie.value,oe);if(Kn===null){be===null&&(be=it);break}e&&be&&Kn.alternate===null&&t(T,be),k=s(Kn,k,we),ye===null?ge=Kn:ye.sibling=Kn,ye=Kn,be=it}if(Ie.done)return n(T,be),$e&&gr(T,we),ge;if(be===null){for(;!Ie.done;we++,Ie=_.next())Ie=ee(T,Ie.value,oe),Ie!==null&&(k=s(Ie,k,we),ye===null?ge=Ie:ye.sibling=Ie,ye=Ie);return $e&&gr(T,we),ge}for(be=o(T,be);!Ie.done;we++,Ie=_.next())Ie=le(be,T,we,Ie.value,oe),Ie!==null&&(e&&Ie.alternate!==null&&be.delete(Ie.key===null?we:Ie.key),k=s(Ie,k,we),ye===null?ge=Ie:ye.sibling=Ie,ye=Ie);return e&&be.forEach(function(qp){return t(T,qp)}),$e&&gr(T,we),ge}function Ze(T,k,_,oe){if(typeof _=="object"&&_!==null&&_.type===m&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case E:e:{for(var ge=_.key,ye=k;ye!==null;){if(ye.key===ge){if(ge=_.type,ge===m){if(ye.tag===7){n(T,ye.sibling),k=l(ye,_.props.children),k.return=T,T=k;break e}}else if(ye.elementType===ge||typeof ge=="object"&&ge!==null&&ge.$$typeof===ie&&Mc(ge)===ye.type){n(T,ye.sibling),k=l(ye,_.props),k.ref=Wo(T,ye,_),k.return=T,T=k;break e}n(T,ye);break}else t(T,ye);ye=ye.sibling}_.type===m?(k=Cr(_.props.children,T.mode,oe,_.key),k.return=T,T=k):(oe=sl(_.type,_.key,_.props,null,T.mode,oe),oe.ref=Wo(T,k,_),oe.return=T,T=oe)}return u(T);case D:e:{for(ye=_.key;k!==null;){if(k.key===ye)if(k.tag===4&&k.stateNode.containerInfo===_.containerInfo&&k.stateNode.implementation===_.implementation){n(T,k.sibling),k=l(k,_.children||[]),k.return=T,T=k;break e}else{n(T,k);break}else t(T,k);k=k.sibling}k=ea(_,T.mode,oe),k.return=T,T=k}return u(T);case ie:return ye=_._init,Ze(T,k,ye(_._payload),oe)}if(Zt(_))return de(T,k,_,oe);if(ne(_))return he(T,k,_,oe);Wi(T,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,k!==null&&k.tag===6?(n(T,k.sibling),k=l(k,_),k.return=T,T=k):(n(T,k),k=Js(_,T.mode,oe),k.return=T,T=k),u(T)):n(T,k)}return Ze}var Gr=Nc(!0),Tc=Nc(!1),Di=Pn(null),Ai=null,Zr=null,cs=null;function us(){cs=Zr=Ai=null}function ds(e){var t=Di.current;Ue(Di),e._currentValue=t}function fs(e,t,n){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===n)break;e=e.return}}function Kr(e,t){Ai=e,cs=Zr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(kt=!0),e.firstContext=null)}function It(e){var t=e._currentValue;if(cs!==e)if(e={context:e,memoizedValue:t,next:null},Zr===null){if(Ai===null)throw Error(c(308));Zr=e,Ai.dependencies={lanes:0,firstContext:e}}else Zr=Zr.next=e;return t}var xr=null;function ps(e){xr===null?xr=[e]:xr.push(e)}function Lc(e,t,n,o){var l=t.interleaved;return l===null?(n.next=n,ps(t)):(n.next=l.next,l.next=n),t.interleaved=n,vn(e,o)}function vn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Qn=!1;function ms(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function _c(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function wn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function $n(e,t,n){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(_e&2)!==0){var l=o.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),o.pending=t,vn(e,n)}return l=o.interleaved,l===null?(t.next=t,ps(o)):(t.next=l.next,l.next=t),o.interleaved=t,vn(e,n)}function Pi(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,Ml(e,n)}}function Ic(e,t){var n=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,n===o)){var l=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var u={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?l=s=u:s=s.next=u,n=n.next}while(n!==null);s===null?l=s=t:s=s.next=t}else l=s=t;n={baseState:o.baseState,firstBaseUpdate:l,lastBaseUpdate:s,shared:o.shared,effects:o.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Oi(e,t,n,o){var l=e.updateQueue;Qn=!1;var s=l.firstBaseUpdate,u=l.lastBaseUpdate,h=l.shared.pending;if(h!==null){l.shared.pending=null;var y=h,B=y.next;y.next=null,u===null?s=B:u.next=B,u=y;var G=e.alternate;G!==null&&(G=G.updateQueue,h=G.lastBaseUpdate,h!==u&&(h===null?G.firstBaseUpdate=B:h.next=B,G.lastBaseUpdate=y))}if(s!==null){var ee=l.baseState;u=0,G=B=y=null,h=s;do{var Y=h.lane,le=h.eventTime;if((o&Y)===Y){G!==null&&(G=G.next={eventTime:le,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,next:null});e:{var de=e,he=h;switch(Y=t,le=n,he.tag){case 1:if(de=he.payload,typeof de=="function"){ee=de.call(le,ee,Y);break e}ee=de;break e;case 3:de.flags=de.flags&-65537|128;case 0:if(de=he.payload,Y=typeof de=="function"?de.call(le,ee,Y):de,Y==null)break e;ee=Z({},ee,Y);break e;case 2:Qn=!0}}h.callback!==null&&h.lane!==0&&(e.flags|=64,Y=l.effects,Y===null?l.effects=[h]:Y.push(h))}else le={eventTime:le,lane:Y,tag:h.tag,payload:h.payload,callback:h.callback,next:null},G===null?(B=G=le,y=ee):G=G.next=le,u|=Y;if(h=h.next,h===null){if(h=l.shared.pending,h===null)break;Y=h,h=Y.next,Y.next=null,l.lastBaseUpdate=Y,l.shared.pending=null}}while(!0);if(G===null&&(y=ee),l.baseState=y,l.firstBaseUpdate=B,l.lastBaseUpdate=G,t=l.shared.interleaved,t!==null){l=t;do u|=l.lane,l=l.next;while(l!==t)}else s===null&&(l.shared.lanes=0);kr|=u,e.lanes=u,e.memoizedState=ee}}function zc(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],l=o.callback;if(l!==null){if(o.callback=null,o=n,typeof l!="function")throw Error(c(191,l));l.call(o)}}}var Do={},ln=Pn(Do),Ao=Pn(Do),Po=Pn(Do);function yr(e){if(e===Do)throw Error(c(174));return e}function hs(e,t){switch(Ae(Po,t),Ae(Ao,e),Ae(ln,Do),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ir(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ir(t,e)}Ue(ln),Ae(ln,t)}function Xr(){Ue(ln),Ue(Ao),Ue(Po)}function Bc(e){yr(Po.current);var t=yr(ln.current),n=Ir(t,e.type);t!==n&&(Ae(Ao,e),Ae(ln,n))}function gs(e){Ao.current===e&&(Ue(ln),Ue(Ao))}var He=Pn(0);function Ui(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var xs=[];function ys(){for(var e=0;e<xs.length;e++)xs[e]._workInProgressVersionPrimary=null;xs.length=0}var Qi=O.ReactCurrentDispatcher,bs=O.ReactCurrentBatchConfig,br=0,qe=null,et=null,rt=null,$i=!1,Oo=!1,Uo=0,mp=0;function dt(){throw Error(c(321))}function ks(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Pt(e[n],t[n]))return!1;return!0}function vs(e,t,n,o,l,s){if(br=s,qe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Qi.current=e===null||e.memoizedState===null?yp:bp,e=n(o,l),Oo){s=0;do{if(Oo=!1,Uo=0,25<=s)throw Error(c(301));s+=1,rt=et=null,t.updateQueue=null,Qi.current=kp,e=n(o,l)}while(Oo)}if(Qi.current=Vi,t=et!==null&&et.next!==null,br=0,rt=et=qe=null,$i=!1,t)throw Error(c(300));return e}function ws(){var e=Uo!==0;return Uo=0,e}function sn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rt===null?qe.memoizedState=rt=e:rt=rt.next=e,rt}function zt(){if(et===null){var e=qe.alternate;e=e!==null?e.memoizedState:null}else e=et.next;var t=rt===null?qe.memoizedState:rt.next;if(t!==null)rt=t,et=e;else{if(e===null)throw Error(c(310));et=e,e={memoizedState:et.memoizedState,baseState:et.baseState,baseQueue:et.baseQueue,queue:et.queue,next:null},rt===null?qe.memoizedState=rt=e:rt=rt.next=e}return rt}function Qo(e,t){return typeof t=="function"?t(e):t}function js(e){var t=zt(),n=t.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=e;var o=et,l=o.baseQueue,s=n.pending;if(s!==null){if(l!==null){var u=l.next;l.next=s.next,s.next=u}o.baseQueue=l=s,n.pending=null}if(l!==null){s=l.next,o=o.baseState;var h=u=null,y=null,B=s;do{var G=B.lane;if((br&G)===G)y!==null&&(y=y.next={lane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),o=B.hasEagerState?B.eagerState:e(o,B.action);else{var ee={lane:G,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null};y===null?(h=y=ee,u=o):y=y.next=ee,qe.lanes|=G,kr|=G}B=B.next}while(B!==null&&B!==s);y===null?u=o:y.next=h,Pt(o,t.memoizedState)||(kt=!0),t.memoizedState=o,t.baseState=u,t.baseQueue=y,n.lastRenderedState=o}if(e=n.interleaved,e!==null){l=e;do s=l.lane,qe.lanes|=s,kr|=s,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Cs(e){var t=zt(),n=t.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=e;var o=n.dispatch,l=n.pending,s=t.memoizedState;if(l!==null){n.pending=null;var u=l=l.next;do s=e(s,u.action),u=u.next;while(u!==l);Pt(s,t.memoizedState)||(kt=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,o]}function Rc(){}function Wc(e,t){var n=qe,o=zt(),l=t(),s=!Pt(o.memoizedState,l);if(s&&(o.memoizedState=l,kt=!0),o=o.queue,Ss(Pc.bind(null,n,o,e),[e]),o.getSnapshot!==t||s||rt!==null&&rt.memoizedState.tag&1){if(n.flags|=2048,$o(9,Ac.bind(null,n,o,l,t),void 0,null),ot===null)throw Error(c(349));(br&30)!==0||Dc(n,t,l)}return l}function Dc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=qe.updateQueue,t===null?(t={lastEffect:null,stores:null},qe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ac(e,t,n,o){t.value=n,t.getSnapshot=o,Oc(t)&&Uc(e)}function Pc(e,t,n){return n(function(){Oc(t)&&Uc(e)})}function Oc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Pt(e,n)}catch{return!0}}function Uc(e){var t=vn(e,1);t!==null&&Ht(t,e,1,-1)}function Qc(e){var t=sn();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Qo,lastRenderedState:e},t.queue=e,e=e.dispatch=xp.bind(null,qe,e),[t.memoizedState,e]}function $o(e,t,n,o){return e={tag:e,create:t,destroy:n,deps:o,next:null},t=qe.updateQueue,t===null?(t={lastEffect:null,stores:null},qe.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(o=n.next,n.next=e,e.next=o,t.lastEffect=e)),e}function $c(){return zt().memoizedState}function Hi(e,t,n,o){var l=sn();qe.flags|=e,l.memoizedState=$o(1|t,n,void 0,o===void 0?null:o)}function qi(e,t,n,o){var l=zt();o=o===void 0?null:o;var s=void 0;if(et!==null){var u=et.memoizedState;if(s=u.destroy,o!==null&&ks(o,u.deps)){l.memoizedState=$o(t,n,s,o);return}}qe.flags|=e,l.memoizedState=$o(1|t,n,s,o)}function Hc(e,t){return Hi(8390656,8,e,t)}function Ss(e,t){return qi(2048,8,e,t)}function qc(e,t){return qi(4,2,e,t)}function Vc(e,t){return qi(4,4,e,t)}function Yc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Gc(e,t,n){return n=n!=null?n.concat([e]):null,qi(4,4,Yc.bind(null,t,e),n)}function Fs(){}function Zc(e,t){var n=zt();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&ks(t,o[1])?o[0]:(n.memoizedState=[e,t],e)}function Kc(e,t){var n=zt();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&ks(t,o[1])?o[0]:(e=e(),n.memoizedState=[e,t],e)}function Xc(e,t,n){return(br&21)===0?(e.baseState&&(e.baseState=!1,kt=!0),e.memoizedState=n):(Pt(n,t)||(n=yo(),qe.lanes|=n,kr|=n,e.baseState=!0),t)}function hp(e,t){var n=Be;Be=n!==0&&4>n?n:4,e(!0);var o=bs.transition;bs.transition={};try{e(!1),t()}finally{Be=n,bs.transition=o}}function Jc(){return zt().memoizedState}function gp(e,t,n){var o=Yn(e);if(n={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null},eu(e))tu(t,n);else if(n=Lc(e,t,n,o),n!==null){var l=gt();Ht(n,e,o,l),nu(n,t,o)}}function xp(e,t,n){var o=Yn(e),l={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null};if(eu(e))tu(t,l);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var u=t.lastRenderedState,h=s(u,n);if(l.hasEagerState=!0,l.eagerState=h,Pt(h,u)){var y=t.interleaved;y===null?(l.next=l,ps(t)):(l.next=y.next,y.next=l),t.interleaved=l;return}}catch{}finally{}n=Lc(e,t,l,o),n!==null&&(l=gt(),Ht(n,e,o,l),nu(n,t,o))}}function eu(e){var t=e.alternate;return e===qe||t!==null&&t===qe}function tu(e,t){Oo=$i=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function nu(e,t,n){if((n&4194240)!==0){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,Ml(e,n)}}var Vi={readContext:It,useCallback:dt,useContext:dt,useEffect:dt,useImperativeHandle:dt,useInsertionEffect:dt,useLayoutEffect:dt,useMemo:dt,useReducer:dt,useRef:dt,useState:dt,useDebugValue:dt,useDeferredValue:dt,useTransition:dt,useMutableSource:dt,useSyncExternalStore:dt,useId:dt,unstable_isNewReconciler:!1},yp={readContext:It,useCallback:function(e,t){return sn().memoizedState=[e,t===void 0?null:t],e},useContext:It,useEffect:Hc,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Hi(4194308,4,Yc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Hi(4194308,4,e,t)},useInsertionEffect:function(e,t){return Hi(4,2,e,t)},useMemo:function(e,t){var n=sn();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var o=sn();return t=n!==void 0?n(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=gp.bind(null,qe,e),[o.memoizedState,e]},useRef:function(e){var t=sn();return e={current:e},t.memoizedState=e},useState:Qc,useDebugValue:Fs,useDeferredValue:function(e){return sn().memoizedState=e},useTransition:function(){var e=Qc(!1),t=e[0];return e=hp.bind(null,e[1]),sn().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var o=qe,l=sn();if($e){if(n===void 0)throw Error(c(407));n=n()}else{if(n=t(),ot===null)throw Error(c(349));(br&30)!==0||Dc(o,t,n)}l.memoizedState=n;var s={value:n,getSnapshot:t};return l.queue=s,Hc(Pc.bind(null,o,s,e),[e]),o.flags|=2048,$o(9,Ac.bind(null,o,s,n,t),void 0,null),n},useId:function(){var e=sn(),t=ot.identifierPrefix;if($e){var n=kn,o=bn;n=(o&~(1<<32-We(o)-1)).toString(32)+n,t=":"+t+"R"+n,n=Uo++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=mp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},bp={readContext:It,useCallback:Zc,useContext:It,useEffect:Ss,useImperativeHandle:Gc,useInsertionEffect:qc,useLayoutEffect:Vc,useMemo:Kc,useReducer:js,useRef:$c,useState:function(){return js(Qo)},useDebugValue:Fs,useDeferredValue:function(e){var t=zt();return Xc(t,et.memoizedState,e)},useTransition:function(){var e=js(Qo)[0],t=zt().memoizedState;return[e,t]},useMutableSource:Rc,useSyncExternalStore:Wc,useId:Jc,unstable_isNewReconciler:!1},kp={readContext:It,useCallback:Zc,useContext:It,useEffect:Ss,useImperativeHandle:Gc,useInsertionEffect:qc,useLayoutEffect:Vc,useMemo:Kc,useReducer:Cs,useRef:$c,useState:function(){return Cs(Qo)},useDebugValue:Fs,useDeferredValue:function(e){var t=zt();return et===null?t.memoizedState=e:Xc(t,et.memoizedState,e)},useTransition:function(){var e=Cs(Qo)[0],t=zt().memoizedState;return[e,t]},useMutableSource:Rc,useSyncExternalStore:Wc,useId:Jc,unstable_isNewReconciler:!1};function Ut(e,t){if(e&&e.defaultProps){t=Z({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Es(e,t,n,o){t=e.memoizedState,n=n(o,t),n=n==null?t:Z({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Yi={isMounted:function(e){return(e=e._reactInternals)?L(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var o=gt(),l=Yn(e),s=wn(o,l);s.payload=t,n!=null&&(s.callback=n),t=$n(e,s,l),t!==null&&(Ht(t,e,l,o),Pi(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var o=gt(),l=Yn(e),s=wn(o,l);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=$n(e,s,l),t!==null&&(Ht(t,e,l,o),Pi(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=gt(),o=Yn(e),l=wn(n,o);l.tag=2,t!=null&&(l.callback=t),t=$n(e,l,o),t!==null&&(Ht(t,e,o,n),Pi(t,e,o))}};function ru(e,t,n,o,l,s,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,s,u):t.prototype&&t.prototype.isPureReactComponent?!To(n,o)||!To(l,s):!0}function ou(e,t,n){var o=!1,l=On,s=t.contextType;return typeof s=="object"&&s!==null?s=It(s):(l=bt(t)?mr:ut.current,o=t.contextTypes,s=(o=o!=null)?Hr(e,l):On),t=new t(n,s),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Yi,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=s),t}function iu(e,t,n,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,o),t.state!==e&&Yi.enqueueReplaceState(t,t.state,null)}function Ms(e,t,n,o){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},ms(e);var s=t.contextType;typeof s=="object"&&s!==null?l.context=It(s):(s=bt(t)?mr:ut.current,l.context=Hr(e,s)),l.state=e.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(Es(e,t,s,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&Yi.enqueueReplaceState(l,l.state,null),Oi(e,n,l,o),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Jr(e,t){try{var n="",o=t;do n+=fe(o),o=o.return;while(o);var l=n}catch(s){l=`
Error generating stack: `+s.message+`
`+s.stack}return{value:e,source:t,stack:l,digest:null}}function Ns(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ts(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var vp=typeof WeakMap=="function"?WeakMap:Map;function lu(e,t,n){n=wn(-1,n),n.tag=3,n.payload={element:null};var o=t.value;return n.callback=function(){tl||(tl=!0,Hs=o),Ts(e,t)},n}function su(e,t,n){n=wn(-1,n),n.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var l=t.value;n.payload=function(){return o(l)},n.callback=function(){Ts(e,t)}}var s=e.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Ts(e,t),typeof o!="function"&&(qn===null?qn=new Set([this]):qn.add(this));var u=t.stack;this.componentDidCatch(t.value,{componentStack:u!==null?u:""})}),n}function au(e,t,n){var o=e.pingCache;if(o===null){o=e.pingCache=new vp;var l=new Set;o.set(t,l)}else l=o.get(t),l===void 0&&(l=new Set,o.set(t,l));l.has(n)||(l.add(n),e=Bp.bind(null,e,t,n),t.then(e,e))}function cu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function uu(e,t,n,o,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=wn(-1,1),t.tag=2,$n(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var wp=O.ReactCurrentOwner,kt=!1;function ht(e,t,n,o){t.child=e===null?Tc(t,null,n,o):Gr(t,e.child,n,o)}function du(e,t,n,o,l){n=n.render;var s=t.ref;return Kr(t,l),o=vs(e,t,n,o,s,l),n=ws(),e!==null&&!kt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,jn(e,t,l)):($e&&n&&os(t),t.flags|=1,ht(e,t,o,l),t.child)}function fu(e,t,n,o,l){if(e===null){var s=n.type;return typeof s=="function"&&!Xs(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=s,pu(e,t,s,o,l)):(e=sl(n.type,null,o,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,(e.lanes&l)===0){var u=s.memoizedProps;if(n=n.compare,n=n!==null?n:To,n(u,o)&&e.ref===t.ref)return jn(e,t,l)}return t.flags|=1,e=Zn(s,o),e.ref=t.ref,e.return=t,t.child=e}function pu(e,t,n,o,l){if(e!==null){var s=e.memoizedProps;if(To(s,o)&&e.ref===t.ref)if(kt=!1,t.pendingProps=o=s,(e.lanes&l)!==0)(e.flags&131072)!==0&&(kt=!0);else return t.lanes=e.lanes,jn(e,t,l)}return Ls(e,t,n,o,l)}function mu(e,t,n){var o=t.pendingProps,l=o.children,s=e!==null?e.memoizedState:null;if(o.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ae(to,Nt),Nt|=n;else{if((n&1073741824)===0)return e=s!==null?s.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Ae(to,Nt),Nt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=s!==null?s.baseLanes:n,Ae(to,Nt),Nt|=o}else s!==null?(o=s.baseLanes|n,t.memoizedState=null):o=n,Ae(to,Nt),Nt|=o;return ht(e,t,l,n),t.child}function hu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ls(e,t,n,o,l){var s=bt(n)?mr:ut.current;return s=Hr(t,s),Kr(t,l),n=vs(e,t,n,o,s,l),o=ws(),e!==null&&!kt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,jn(e,t,l)):($e&&o&&os(t),t.flags|=1,ht(e,t,n,l),t.child)}function gu(e,t,n,o,l){if(bt(n)){var s=!0;_i(t)}else s=!1;if(Kr(t,l),t.stateNode===null)Zi(e,t),ou(t,n,o),Ms(t,n,o,l),o=!0;else if(e===null){var u=t.stateNode,h=t.memoizedProps;u.props=h;var y=u.context,B=n.contextType;typeof B=="object"&&B!==null?B=It(B):(B=bt(n)?mr:ut.current,B=Hr(t,B));var G=n.getDerivedStateFromProps,ee=typeof G=="function"||typeof u.getSnapshotBeforeUpdate=="function";ee||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(h!==o||y!==B)&&iu(t,u,o,B),Qn=!1;var Y=t.memoizedState;u.state=Y,Oi(t,o,u,l),y=t.memoizedState,h!==o||Y!==y||yt.current||Qn?(typeof G=="function"&&(Es(t,n,G,o),y=t.memoizedState),(h=Qn||ru(t,n,h,o,Y,y,B))?(ee||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=y),u.props=o,u.state=y,u.context=B,o=h):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{u=t.stateNode,_c(e,t),h=t.memoizedProps,B=t.type===t.elementType?h:Ut(t.type,h),u.props=B,ee=t.pendingProps,Y=u.context,y=n.contextType,typeof y=="object"&&y!==null?y=It(y):(y=bt(n)?mr:ut.current,y=Hr(t,y));var le=n.getDerivedStateFromProps;(G=typeof le=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(h!==ee||Y!==y)&&iu(t,u,o,y),Qn=!1,Y=t.memoizedState,u.state=Y,Oi(t,o,u,l);var de=t.memoizedState;h!==ee||Y!==de||yt.current||Qn?(typeof le=="function"&&(Es(t,n,le,o),de=t.memoizedState),(B=Qn||ru(t,n,B,o,Y,de,y)||!1)?(G||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(o,de,y),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(o,de,y)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||h===e.memoizedProps&&Y===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&Y===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=de),u.props=o,u.state=de,u.context=y,o=B):(typeof u.componentDidUpdate!="function"||h===e.memoizedProps&&Y===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&Y===e.memoizedState||(t.flags|=1024),o=!1)}return _s(e,t,n,o,s,l)}function _s(e,t,n,o,l,s){hu(e,t);var u=(t.flags&128)!==0;if(!o&&!u)return l&&vc(t,n,!1),jn(e,t,s);o=t.stateNode,wp.current=t;var h=u&&typeof n.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&u?(t.child=Gr(t,e.child,null,s),t.child=Gr(t,null,h,s)):ht(e,t,h,s),t.memoizedState=o.state,l&&vc(t,n,!0),t.child}function xu(e){var t=e.stateNode;t.pendingContext?bc(e,t.pendingContext,t.pendingContext!==t.context):t.context&&bc(e,t.context,!1),hs(e,t.containerInfo)}function yu(e,t,n,o,l){return Yr(),as(l),t.flags|=256,ht(e,t,n,o),t.child}var Is={dehydrated:null,treeContext:null,retryLane:0};function zs(e){return{baseLanes:e,cachePool:null,transitions:null}}function bu(e,t,n){var o=t.pendingProps,l=He.current,s=!1,u=(t.flags&128)!==0,h;if((h=u)||(h=e!==null&&e.memoizedState===null?!1:(l&2)!==0),h?(s=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),Ae(He,l&1),e===null)return ss(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(u=o.children,e=o.fallback,s?(o=t.mode,s=t.child,u={mode:"hidden",children:u},(o&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=u):s=al(u,o,0,null),e=Cr(e,o,n,null),s.return=t,e.return=t,s.sibling=e,t.child=s,t.child.memoizedState=zs(n),t.memoizedState=Is,e):Bs(t,u));if(l=e.memoizedState,l!==null&&(h=l.dehydrated,h!==null))return jp(e,t,u,o,h,l,n);if(s){s=o.fallback,u=t.mode,l=e.child,h=l.sibling;var y={mode:"hidden",children:o.children};return(u&1)===0&&t.child!==l?(o=t.child,o.childLanes=0,o.pendingProps=y,t.deletions=null):(o=Zn(l,y),o.subtreeFlags=l.subtreeFlags&14680064),h!==null?s=Zn(h,s):(s=Cr(s,u,n,null),s.flags|=2),s.return=t,o.return=t,o.sibling=s,t.child=o,o=s,s=t.child,u=e.child.memoizedState,u=u===null?zs(n):{baseLanes:u.baseLanes|n,cachePool:null,transitions:u.transitions},s.memoizedState=u,s.childLanes=e.childLanes&~n,t.memoizedState=Is,o}return s=e.child,e=s.sibling,o=Zn(s,{mode:"visible",children:o.children}),(t.mode&1)===0&&(o.lanes=n),o.return=t,o.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=o,t.memoizedState=null,o}function Bs(e,t){return t=al({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Gi(e,t,n,o){return o!==null&&as(o),Gr(t,e.child,null,n),e=Bs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function jp(e,t,n,o,l,s,u){if(n)return t.flags&256?(t.flags&=-257,o=Ns(Error(c(422))),Gi(e,t,u,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(s=o.fallback,l=t.mode,o=al({mode:"visible",children:o.children},l,0,null),s=Cr(s,l,u,null),s.flags|=2,o.return=t,s.return=t,o.sibling=s,t.child=o,(t.mode&1)!==0&&Gr(t,e.child,null,u),t.child.memoizedState=zs(u),t.memoizedState=Is,s);if((t.mode&1)===0)return Gi(e,t,u,null);if(l.data==="$!"){if(o=l.nextSibling&&l.nextSibling.dataset,o)var h=o.dgst;return o=h,s=Error(c(419)),o=Ns(s,o,void 0),Gi(e,t,u,o)}if(h=(u&e.childLanes)!==0,kt||h){if(o=ot,o!==null){switch(u&-u){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(o.suspendedLanes|u))!==0?0:l,l!==0&&l!==s.retryLane&&(s.retryLane=l,vn(e,l),Ht(o,e,l,-1))}return Ks(),o=Ns(Error(c(421))),Gi(e,t,u,o)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=Rp.bind(null,e),l._reactRetry=t,null):(e=s.treeContext,Mt=An(l.nextSibling),Et=t,$e=!0,Ot=null,e!==null&&(Lt[_t++]=bn,Lt[_t++]=kn,Lt[_t++]=hr,bn=e.id,kn=e.overflow,hr=t),t=Bs(t,o.children),t.flags|=4096,t)}function ku(e,t,n){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),fs(e.return,t,n)}function Rs(e,t,n,o,l){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:n,tailMode:l}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=o,s.tail=n,s.tailMode=l)}function vu(e,t,n){var o=t.pendingProps,l=o.revealOrder,s=o.tail;if(ht(e,t,o.children,n),o=He.current,(o&2)!==0)o=o&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ku(e,n,t);else if(e.tag===19)ku(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(Ae(He,o),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Ui(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Rs(t,!1,l,n,s);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Ui(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Rs(t,!0,n,null,s);break;case"together":Rs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Zi(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function jn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),kr|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,n=Zn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Zn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Cp(e,t,n){switch(t.tag){case 3:xu(t),Yr();break;case 5:Bc(t);break;case 1:bt(t.type)&&_i(t);break;case 4:hs(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,l=t.memoizedProps.value;Ae(Di,o._currentValue),o._currentValue=l;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(Ae(He,He.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?bu(e,t,n):(Ae(He,He.current&1),e=jn(e,t,n),e!==null?e.sibling:null);Ae(He,He.current&1);break;case 19:if(o=(n&t.childLanes)!==0,(e.flags&128)!==0){if(o)return vu(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Ae(He,He.current),o)break;return null;case 22:case 23:return t.lanes=0,mu(e,t,n)}return jn(e,t,n)}var wu,Ws,ju,Cu;wu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Ws=function(){},ju=function(e,t,n,o){var l=e.memoizedProps;if(l!==o){e=t.stateNode,yr(ln.current);var s=null;switch(n){case"input":l=rr(e,l),o=rr(e,o),s=[];break;case"select":l=Z({},l,{value:void 0}),o=Z({},o,{value:void 0}),s=[];break;case"textarea":l=Wt(e,l),o=Wt(e,o),s=[];break;default:typeof l.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=Ni)}zr(n,o);var u;n=null;for(B in l)if(!o.hasOwnProperty(B)&&l.hasOwnProperty(B)&&l[B]!=null)if(B==="style"){var h=l[B];for(u in h)h.hasOwnProperty(u)&&(n||(n={}),n[u]="")}else B!=="dangerouslySetInnerHTML"&&B!=="children"&&B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&B!=="autoFocus"&&(d.hasOwnProperty(B)?s||(s=[]):(s=s||[]).push(B,null));for(B in o){var y=o[B];if(h=l!=null?l[B]:void 0,o.hasOwnProperty(B)&&y!==h&&(y!=null||h!=null))if(B==="style")if(h){for(u in h)!h.hasOwnProperty(u)||y&&y.hasOwnProperty(u)||(n||(n={}),n[u]="");for(u in y)y.hasOwnProperty(u)&&h[u]!==y[u]&&(n||(n={}),n[u]=y[u])}else n||(s||(s=[]),s.push(B,n)),n=y;else B==="dangerouslySetInnerHTML"?(y=y?y.__html:void 0,h=h?h.__html:void 0,y!=null&&h!==y&&(s=s||[]).push(B,y)):B==="children"?typeof y!="string"&&typeof y!="number"||(s=s||[]).push(B,""+y):B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&(d.hasOwnProperty(B)?(y!=null&&B==="onScroll"&&Oe("scroll",e),s||h===y||(s=[])):(s=s||[]).push(B,y))}n&&(s=s||[]).push("style",n);var B=s;(t.updateQueue=B)&&(t.flags|=4)}},Cu=function(e,t,n,o){n!==o&&(t.flags|=4)};function Ho(e,t){if(!$e)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function ft(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,o=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,o|=l.subtreeFlags&14680064,o|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,o|=l.subtreeFlags,o|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=o,e.childLanes=n,t}function Sp(e,t,n){var o=t.pendingProps;switch(is(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ft(t),null;case 1:return bt(t.type)&&Li(),ft(t),null;case 3:return o=t.stateNode,Xr(),Ue(yt),Ue(ut),ys(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(Ri(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ot!==null&&(Ys(Ot),Ot=null))),Ws(e,t),ft(t),null;case 5:gs(t);var l=yr(Po.current);if(n=t.type,e!==null&&t.stateNode!=null)ju(e,t,n,o,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(c(166));return ft(t),null}if(e=yr(ln.current),Ri(t)){o=t.stateNode,n=t.type;var s=t.memoizedProps;switch(o[on]=t,o[Bo]=s,e=(t.mode&1)!==0,n){case"dialog":Oe("cancel",o),Oe("close",o);break;case"iframe":case"object":case"embed":Oe("load",o);break;case"video":case"audio":for(l=0;l<_o.length;l++)Oe(_o[l],o);break;case"source":Oe("error",o);break;case"img":case"image":case"link":Oe("error",o),Oe("load",o);break;case"details":Oe("toggle",o);break;case"input":Gt(o,s),Oe("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!s.multiple},Oe("invalid",o);break;case"textarea":ir(o,s),Oe("invalid",o)}zr(n,s),l=null;for(var u in s)if(s.hasOwnProperty(u)){var h=s[u];u==="children"?typeof h=="string"?o.textContent!==h&&(s.suppressHydrationWarning!==!0&&Mi(o.textContent,h,e),l=["children",h]):typeof h=="number"&&o.textContent!==""+h&&(s.suppressHydrationWarning!==!0&&Mi(o.textContent,h,e),l=["children",""+h]):d.hasOwnProperty(u)&&h!=null&&u==="onScroll"&&Oe("scroll",o)}switch(n){case"input":Fn(o),or(o,s,!0);break;case"textarea":Fn(o),sr(o);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(o.onclick=Ni)}o=l,t.updateQueue=o,o!==null&&(t.flags|=4)}else{u=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=_r(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=u.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=u.createElement(n,{is:o.is}):(e=u.createElement(n),n==="select"&&(u=e,o.multiple?u.multiple=!0:o.size&&(u.size=o.size))):e=u.createElementNS(e,n),e[on]=t,e[Bo]=o,wu(e,t,!1,!1),t.stateNode=e;e:{switch(u=fo(n,o),n){case"dialog":Oe("cancel",e),Oe("close",e),l=o;break;case"iframe":case"object":case"embed":Oe("load",e),l=o;break;case"video":case"audio":for(l=0;l<_o.length;l++)Oe(_o[l],e);l=o;break;case"source":Oe("error",e),l=o;break;case"img":case"image":case"link":Oe("error",e),Oe("load",e),l=o;break;case"details":Oe("toggle",e),l=o;break;case"input":Gt(e,o),l=rr(e,o),Oe("invalid",e);break;case"option":l=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},l=Z({},o,{value:void 0}),Oe("invalid",e);break;case"textarea":ir(e,o),l=Wt(e,o),Oe("invalid",e);break;default:l=o}zr(n,l),h=l;for(s in h)if(h.hasOwnProperty(s)){var y=h[s];s==="style"?ai(e,y):s==="dangerouslySetInnerHTML"?(y=y?y.__html:void 0,y!=null&&li(e,y)):s==="children"?typeof y=="string"?(n!=="textarea"||y!=="")&&Xt(e,y):typeof y=="number"&&Xt(e,""+y):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(d.hasOwnProperty(s)?y!=null&&s==="onScroll"&&Oe("scroll",e):y!=null&&U(e,s,y,u))}switch(n){case"input":Fn(e),or(e,o,!1);break;case"textarea":Fn(e),sr(e);break;case"option":o.value!=null&&e.setAttribute("value",""+ke(o.value));break;case"select":e.multiple=!!o.multiple,s=o.value,s!=null?Kt(e,!!o.multiple,s,!1):o.defaultValue!=null&&Kt(e,!!o.multiple,o.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Ni)}switch(n){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ft(t),null;case 6:if(e&&t.stateNode!=null)Cu(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(c(166));if(n=yr(Po.current),yr(ln.current),Ri(t)){if(o=t.stateNode,n=t.memoizedProps,o[on]=t,(s=o.nodeValue!==n)&&(e=Et,e!==null))switch(e.tag){case 3:Mi(o.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Mi(o.nodeValue,n,(e.mode&1)!==0)}s&&(t.flags|=4)}else o=(n.nodeType===9?n:n.ownerDocument).createTextNode(o),o[on]=t,t.stateNode=o}return ft(t),null;case 13:if(Ue(He),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if($e&&Mt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Ec(),Yr(),t.flags|=98560,s=!1;else if(s=Ri(t),o!==null&&o.dehydrated!==null){if(e===null){if(!s)throw Error(c(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(c(317));s[on]=t}else Yr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ft(t),s=!1}else Ot!==null&&(Ys(Ot),Ot=null),s=!0;if(!s)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(He.current&1)!==0?tt===0&&(tt=3):Ks())),t.updateQueue!==null&&(t.flags|=4),ft(t),null);case 4:return Xr(),Ws(e,t),e===null&&Io(t.stateNode.containerInfo),ft(t),null;case 10:return ds(t.type._context),ft(t),null;case 17:return bt(t.type)&&Li(),ft(t),null;case 19:if(Ue(He),s=t.memoizedState,s===null)return ft(t),null;if(o=(t.flags&128)!==0,u=s.rendering,u===null)if(o)Ho(s,!1);else{if(tt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=Ui(e),u!==null){for(t.flags|=128,Ho(s,!1),o=u.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=n,n=t.child;n!==null;)s=n,e=o,s.flags&=14680066,u=s.alternate,u===null?(s.childLanes=0,s.lanes=e,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=u.childLanes,s.lanes=u.lanes,s.child=u.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=u.memoizedProps,s.memoizedState=u.memoizedState,s.updateQueue=u.updateQueue,s.type=u.type,e=u.dependencies,s.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Ae(He,He.current&1|2),t.child}e=e.sibling}s.tail!==null&&ze()>no&&(t.flags|=128,o=!0,Ho(s,!1),t.lanes=4194304)}else{if(!o)if(e=Ui(u),e!==null){if(t.flags|=128,o=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Ho(s,!0),s.tail===null&&s.tailMode==="hidden"&&!u.alternate&&!$e)return ft(t),null}else 2*ze()-s.renderingStartTime>no&&n!==1073741824&&(t.flags|=128,o=!0,Ho(s,!1),t.lanes=4194304);s.isBackwards?(u.sibling=t.child,t.child=u):(n=s.last,n!==null?n.sibling=u:t.child=u,s.last=u)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=ze(),t.sibling=null,n=He.current,Ae(He,o?n&1|2:n&1),t):(ft(t),null);case 22:case 23:return Zs(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&(t.mode&1)!==0?(Nt&1073741824)!==0&&(ft(t),t.subtreeFlags&6&&(t.flags|=8192)):ft(t),null;case 24:return null;case 25:return null}throw Error(c(156,t.tag))}function Fp(e,t){switch(is(t),t.tag){case 1:return bt(t.type)&&Li(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Xr(),Ue(yt),Ue(ut),ys(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return gs(t),null;case 13:if(Ue(He),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));Yr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ue(He),null;case 4:return Xr(),null;case 10:return ds(t.type._context),null;case 22:case 23:return Zs(),null;case 24:return null;default:return null}}var Ki=!1,pt=!1,Ep=typeof WeakSet=="function"?WeakSet:Set,ue=null;function eo(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(o){Ye(e,t,o)}else n.current=null}function Ds(e,t,n){try{n()}catch(o){Ye(e,t,o)}}var Su=!1;function Mp(e,t){if(Zl=xi,e=rc(),Ul(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var o=n.getSelection&&n.getSelection();if(o&&o.rangeCount!==0){n=o.anchorNode;var l=o.anchorOffset,s=o.focusNode;o=o.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var u=0,h=-1,y=-1,B=0,G=0,ee=e,Y=null;t:for(;;){for(var le;ee!==n||l!==0&&ee.nodeType!==3||(h=u+l),ee!==s||o!==0&&ee.nodeType!==3||(y=u+o),ee.nodeType===3&&(u+=ee.nodeValue.length),(le=ee.firstChild)!==null;)Y=ee,ee=le;for(;;){if(ee===e)break t;if(Y===n&&++B===l&&(h=u),Y===s&&++G===o&&(y=u),(le=ee.nextSibling)!==null)break;ee=Y,Y=ee.parentNode}ee=le}n=h===-1||y===-1?null:{start:h,end:y}}else n=null}n=n||{start:0,end:0}}else n=null;for(Kl={focusedElem:e,selectionRange:n},xi=!1,ue=t;ue!==null;)if(t=ue,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ue=e;else for(;ue!==null;){t=ue;try{var de=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(de!==null){var he=de.memoizedProps,Ze=de.memoizedState,T=t.stateNode,k=T.getSnapshotBeforeUpdate(t.elementType===t.type?he:Ut(t.type,he),Ze);T.__reactInternalSnapshotBeforeUpdate=k}break;case 3:var _=t.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(c(163))}}catch(oe){Ye(t,t.return,oe)}if(e=t.sibling,e!==null){e.return=t.return,ue=e;break}ue=t.return}return de=Su,Su=!1,de}function qo(e,t,n){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var l=o=o.next;do{if((l.tag&e)===e){var s=l.destroy;l.destroy=void 0,s!==void 0&&Ds(t,n,s)}l=l.next}while(l!==o)}}function Xi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var o=n.create;n.destroy=o()}n=n.next}while(n!==t)}}function As(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Fu(e){var t=e.alternate;t!==null&&(e.alternate=null,Fu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[on],delete t[Bo],delete t[ts],delete t[up],delete t[dp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Eu(e){return e.tag===5||e.tag===3||e.tag===4}function Mu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Eu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ps(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ni));else if(o!==4&&(e=e.child,e!==null))for(Ps(e,t,n),e=e.sibling;e!==null;)Ps(e,t,n),e=e.sibling}function Os(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(Os(e,t,n),e=e.sibling;e!==null;)Os(e,t,n),e=e.sibling}var lt=null,Qt=!1;function Hn(e,t,n){for(n=n.child;n!==null;)Nu(e,t,n),n=n.sibling}function Nu(e,t,n){if(Me&&typeof Me.onCommitFiberUnmount=="function")try{Me.onCommitFiberUnmount(Se,n)}catch{}switch(n.tag){case 5:pt||eo(n,t);case 6:var o=lt,l=Qt;lt=null,Hn(e,t,n),lt=o,Qt=l,lt!==null&&(Qt?(e=lt,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):lt.removeChild(n.stateNode));break;case 18:lt!==null&&(Qt?(e=lt,n=n.stateNode,e.nodeType===8?es(e.parentNode,n):e.nodeType===1&&es(e,n),Co(e)):es(lt,n.stateNode));break;case 4:o=lt,l=Qt,lt=n.stateNode.containerInfo,Qt=!0,Hn(e,t,n),lt=o,Qt=l;break;case 0:case 11:case 14:case 15:if(!pt&&(o=n.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){l=o=o.next;do{var s=l,u=s.destroy;s=s.tag,u!==void 0&&((s&2)!==0||(s&4)!==0)&&Ds(n,t,u),l=l.next}while(l!==o)}Hn(e,t,n);break;case 1:if(!pt&&(eo(n,t),o=n.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=n.memoizedProps,o.state=n.memoizedState,o.componentWillUnmount()}catch(h){Ye(n,t,h)}Hn(e,t,n);break;case 21:Hn(e,t,n);break;case 22:n.mode&1?(pt=(o=pt)||n.memoizedState!==null,Hn(e,t,n),pt=o):Hn(e,t,n);break;default:Hn(e,t,n)}}function Tu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Ep),t.forEach(function(o){var l=Wp.bind(null,e,o);n.has(o)||(n.add(o),o.then(l,l))})}}function $t(e,t){var n=t.deletions;if(n!==null)for(var o=0;o<n.length;o++){var l=n[o];try{var s=e,u=t,h=u;e:for(;h!==null;){switch(h.tag){case 5:lt=h.stateNode,Qt=!1;break e;case 3:lt=h.stateNode.containerInfo,Qt=!0;break e;case 4:lt=h.stateNode.containerInfo,Qt=!0;break e}h=h.return}if(lt===null)throw Error(c(160));Nu(s,u,l),lt=null,Qt=!1;var y=l.alternate;y!==null&&(y.return=null),l.return=null}catch(B){Ye(l,t,B)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Lu(t,e),t=t.sibling}function Lu(e,t){var n=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if($t(t,e),an(e),o&4){try{qo(3,e,e.return),Xi(3,e)}catch(he){Ye(e,e.return,he)}try{qo(5,e,e.return)}catch(he){Ye(e,e.return,he)}}break;case 1:$t(t,e),an(e),o&512&&n!==null&&eo(n,n.return);break;case 5:if($t(t,e),an(e),o&512&&n!==null&&eo(n,n.return),e.flags&32){var l=e.stateNode;try{Xt(l,"")}catch(he){Ye(e,e.return,he)}}if(o&4&&(l=e.stateNode,l!=null)){var s=e.memoizedProps,u=n!==null?n.memoizedProps:s,h=e.type,y=e.updateQueue;if(e.updateQueue=null,y!==null)try{h==="input"&&s.type==="radio"&&s.name!=null&&En(l,s),fo(h,u);var B=fo(h,s);for(u=0;u<y.length;u+=2){var G=y[u],ee=y[u+1];G==="style"?ai(l,ee):G==="dangerouslySetInnerHTML"?li(l,ee):G==="children"?Xt(l,ee):U(l,G,ee,B)}switch(h){case"input":fn(l,s);break;case"textarea":lr(l,s);break;case"select":var Y=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!s.multiple;var le=s.value;le!=null?Kt(l,!!s.multiple,le,!1):Y!==!!s.multiple&&(s.defaultValue!=null?Kt(l,!!s.multiple,s.defaultValue,!0):Kt(l,!!s.multiple,s.multiple?[]:"",!1))}l[Bo]=s}catch(he){Ye(e,e.return,he)}}break;case 6:if($t(t,e),an(e),o&4){if(e.stateNode===null)throw Error(c(162));l=e.stateNode,s=e.memoizedProps;try{l.nodeValue=s}catch(he){Ye(e,e.return,he)}}break;case 3:if($t(t,e),an(e),o&4&&n!==null&&n.memoizedState.isDehydrated)try{Co(t.containerInfo)}catch(he){Ye(e,e.return,he)}break;case 4:$t(t,e),an(e);break;case 13:$t(t,e),an(e),l=e.child,l.flags&8192&&(s=l.memoizedState!==null,l.stateNode.isHidden=s,!s||l.alternate!==null&&l.alternate.memoizedState!==null||($s=ze())),o&4&&Tu(e);break;case 22:if(G=n!==null&&n.memoizedState!==null,e.mode&1?(pt=(B=pt)||G,$t(t,e),pt=B):$t(t,e),an(e),o&8192){if(B=e.memoizedState!==null,(e.stateNode.isHidden=B)&&!G&&(e.mode&1)!==0)for(ue=e,G=e.child;G!==null;){for(ee=ue=G;ue!==null;){switch(Y=ue,le=Y.child,Y.tag){case 0:case 11:case 14:case 15:qo(4,Y,Y.return);break;case 1:eo(Y,Y.return);var de=Y.stateNode;if(typeof de.componentWillUnmount=="function"){o=Y,n=Y.return;try{t=o,de.props=t.memoizedProps,de.state=t.memoizedState,de.componentWillUnmount()}catch(he){Ye(o,n,he)}}break;case 5:eo(Y,Y.return);break;case 22:if(Y.memoizedState!==null){zu(ee);continue}}le!==null?(le.return=Y,ue=le):zu(ee)}G=G.sibling}e:for(G=null,ee=e;;){if(ee.tag===5){if(G===null){G=ee;try{l=ee.stateNode,B?(s=l.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(h=ee.stateNode,y=ee.memoizedProps.style,u=y!=null&&y.hasOwnProperty("display")?y.display:null,h.style.display=si("display",u))}catch(he){Ye(e,e.return,he)}}}else if(ee.tag===6){if(G===null)try{ee.stateNode.nodeValue=B?"":ee.memoizedProps}catch(he){Ye(e,e.return,he)}}else if((ee.tag!==22&&ee.tag!==23||ee.memoizedState===null||ee===e)&&ee.child!==null){ee.child.return=ee,ee=ee.child;continue}if(ee===e)break e;for(;ee.sibling===null;){if(ee.return===null||ee.return===e)break e;G===ee&&(G=null),ee=ee.return}G===ee&&(G=null),ee.sibling.return=ee.return,ee=ee.sibling}}break;case 19:$t(t,e),an(e),o&4&&Tu(e);break;case 21:break;default:$t(t,e),an(e)}}function an(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Eu(n)){var o=n;break e}n=n.return}throw Error(c(160))}switch(o.tag){case 5:var l=o.stateNode;o.flags&32&&(Xt(l,""),o.flags&=-33);var s=Mu(e);Os(e,s,l);break;case 3:case 4:var u=o.stateNode.containerInfo,h=Mu(e);Ps(e,h,u);break;default:throw Error(c(161))}}catch(y){Ye(e,e.return,y)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Np(e,t,n){ue=e,_u(e)}function _u(e,t,n){for(var o=(e.mode&1)!==0;ue!==null;){var l=ue,s=l.child;if(l.tag===22&&o){var u=l.memoizedState!==null||Ki;if(!u){var h=l.alternate,y=h!==null&&h.memoizedState!==null||pt;h=Ki;var B=pt;if(Ki=u,(pt=y)&&!B)for(ue=l;ue!==null;)u=ue,y=u.child,u.tag===22&&u.memoizedState!==null?Bu(l):y!==null?(y.return=u,ue=y):Bu(l);for(;s!==null;)ue=s,_u(s),s=s.sibling;ue=l,Ki=h,pt=B}Iu(e)}else(l.subtreeFlags&8772)!==0&&s!==null?(s.return=l,ue=s):Iu(e)}}function Iu(e){for(;ue!==null;){var t=ue;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:pt||Xi(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!pt)if(n===null)o.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Ut(t.type,n.memoizedProps);o.componentDidUpdate(l,n.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var s=t.updateQueue;s!==null&&zc(t,s,o);break;case 3:var u=t.updateQueue;if(u!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}zc(t,u,n)}break;case 5:var h=t.stateNode;if(n===null&&t.flags&4){n=h;var y=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":y.autoFocus&&n.focus();break;case"img":y.src&&(n.src=y.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var B=t.alternate;if(B!==null){var G=B.memoizedState;if(G!==null){var ee=G.dehydrated;ee!==null&&Co(ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(c(163))}pt||t.flags&512&&As(t)}catch(Y){Ye(t,t.return,Y)}}if(t===e){ue=null;break}if(n=t.sibling,n!==null){n.return=t.return,ue=n;break}ue=t.return}}function zu(e){for(;ue!==null;){var t=ue;if(t===e){ue=null;break}var n=t.sibling;if(n!==null){n.return=t.return,ue=n;break}ue=t.return}}function Bu(e){for(;ue!==null;){var t=ue;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Xi(4,t)}catch(y){Ye(t,n,y)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var l=t.return;try{o.componentDidMount()}catch(y){Ye(t,l,y)}}var s=t.return;try{As(t)}catch(y){Ye(t,s,y)}break;case 5:var u=t.return;try{As(t)}catch(y){Ye(t,u,y)}}}catch(y){Ye(t,t.return,y)}if(t===e){ue=null;break}var h=t.sibling;if(h!==null){h.return=t.return,ue=h;break}ue=t.return}}var Tp=Math.ceil,Ji=O.ReactCurrentDispatcher,Us=O.ReactCurrentOwner,Bt=O.ReactCurrentBatchConfig,_e=0,ot=null,Je=null,st=0,Nt=0,to=Pn(0),tt=0,Vo=null,kr=0,el=0,Qs=0,Yo=null,vt=null,$s=0,no=1/0,Cn=null,tl=!1,Hs=null,qn=null,nl=!1,Vn=null,rl=0,Go=0,qs=null,ol=-1,il=0;function gt(){return(_e&6)!==0?ze():ol!==-1?ol:ol=ze()}function Yn(e){return(e.mode&1)===0?1:(_e&2)!==0&&st!==0?st&-st:pp.transition!==null?(il===0&&(il=yo()),il):(e=Be,e!==0||(e=window.event,e=e===void 0?16:Wa(e.type)),e)}function Ht(e,t,n,o){if(50<Go)throw Go=0,qs=null,Error(c(185));_n(e,n,o),((_e&2)===0||e!==ot)&&(e===ot&&((_e&2)===0&&(el|=n),tt===4&&Gn(e,st)),wt(e,o),n===1&&_e===0&&(t.mode&1)===0&&(no=ze()+500,Ii&&Un()))}function wt(e,t){var n=e.callbackNode;gn(e,t);var o=Ge(e,e===ot?st:0);if(o===0)n!==null&&Ve(n),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(n!=null&&Ve(n),t===1)e.tag===0?fp(Wu.bind(null,e)):wc(Wu.bind(null,e)),ap(function(){(_e&6)===0&&Un()}),n=null;else{switch(Na(o)){case 1:n=Tn;break;case 4:n=hn;break;case 16:n=rn;break;case 536870912:n=Pe;break;default:n=rn}n=Hu(n,Ru.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Ru(e,t){if(ol=-1,il=0,(_e&6)!==0)throw Error(c(327));var n=e.callbackNode;if(ro()&&e.callbackNode!==n)return null;var o=Ge(e,e===ot?st:0);if(o===0)return null;if((o&30)!==0||(o&e.expiredLanes)!==0||t)t=ll(e,o);else{t=o;var l=_e;_e|=2;var s=Au();(ot!==e||st!==t)&&(Cn=null,no=ze()+500,wr(e,t));do try{Ip();break}catch(h){Du(e,h)}while(!0);us(),Ji.current=s,_e=l,Je!==null?t=0:(ot=null,st=0,t=tt)}if(t!==0){if(t===2&&(l=Ln(e),l!==0&&(o=l,t=Vs(e,l))),t===1)throw n=Vo,wr(e,0),Gn(e,o),wt(e,ze()),n;if(t===6)Gn(e,o);else{if(l=e.current.alternate,(o&30)===0&&!Lp(l)&&(t=ll(e,o),t===2&&(s=Ln(e),s!==0&&(o=s,t=Vs(e,s))),t===1))throw n=Vo,wr(e,0),Gn(e,o),wt(e,ze()),n;switch(e.finishedWork=l,e.finishedLanes=o,t){case 0:case 1:throw Error(c(345));case 2:jr(e,vt,Cn);break;case 3:if(Gn(e,o),(o&130023424)===o&&(t=$s+500-ze(),10<t)){if(Ge(e,0)!==0)break;if(l=e.suspendedLanes,(l&o)!==o){gt(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Jl(jr.bind(null,e,vt,Cn),t);break}jr(e,vt,Cn);break;case 4:if(Gn(e,o),(o&4194240)===o)break;for(t=e.eventTimes,l=-1;0<o;){var u=31-We(o);s=1<<u,u=t[u],u>l&&(l=u),o&=~s}if(o=l,o=ze()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*Tp(o/1960))-o,10<o){e.timeoutHandle=Jl(jr.bind(null,e,vt,Cn),o);break}jr(e,vt,Cn);break;case 5:jr(e,vt,Cn);break;default:throw Error(c(329))}}}return wt(e,ze()),e.callbackNode===n?Ru.bind(null,e):null}function Vs(e,t){var n=Yo;return e.current.memoizedState.isDehydrated&&(wr(e,t).flags|=256),e=ll(e,t),e!==2&&(t=vt,vt=n,t!==null&&Ys(t)),e}function Ys(e){vt===null?vt=e:vt.push.apply(vt,e)}function Lp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var o=0;o<n.length;o++){var l=n[o],s=l.getSnapshot;l=l.value;try{if(!Pt(s(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Gn(e,t){for(t&=~Qs,t&=~el,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-We(t),o=1<<n;e[n]=-1,t&=~o}}function Wu(e){if((_e&6)!==0)throw Error(c(327));ro();var t=Ge(e,0);if((t&1)===0)return wt(e,ze()),null;var n=ll(e,t);if(e.tag!==0&&n===2){var o=Ln(e);o!==0&&(t=o,n=Vs(e,o))}if(n===1)throw n=Vo,wr(e,0),Gn(e,t),wt(e,ze()),n;if(n===6)throw Error(c(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,jr(e,vt,Cn),wt(e,ze()),null}function Gs(e,t){var n=_e;_e|=1;try{return e(t)}finally{_e=n,_e===0&&(no=ze()+500,Ii&&Un())}}function vr(e){Vn!==null&&Vn.tag===0&&(_e&6)===0&&ro();var t=_e;_e|=1;var n=Bt.transition,o=Be;try{if(Bt.transition=null,Be=1,e)return e()}finally{Be=o,Bt.transition=n,_e=t,(_e&6)===0&&Un()}}function Zs(){Nt=to.current,Ue(to)}function wr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,sp(n)),Je!==null)for(n=Je.return;n!==null;){var o=n;switch(is(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&Li();break;case 3:Xr(),Ue(yt),Ue(ut),ys();break;case 5:gs(o);break;case 4:Xr();break;case 13:Ue(He);break;case 19:Ue(He);break;case 10:ds(o.type._context);break;case 22:case 23:Zs()}n=n.return}if(ot=e,Je=e=Zn(e.current,null),st=Nt=t,tt=0,Vo=null,Qs=el=kr=0,vt=Yo=null,xr!==null){for(t=0;t<xr.length;t++)if(n=xr[t],o=n.interleaved,o!==null){n.interleaved=null;var l=o.next,s=n.pending;if(s!==null){var u=s.next;s.next=l,o.next=u}n.pending=o}xr=null}return e}function Du(e,t){do{var n=Je;try{if(us(),Qi.current=Vi,$i){for(var o=qe.memoizedState;o!==null;){var l=o.queue;l!==null&&(l.pending=null),o=o.next}$i=!1}if(br=0,rt=et=qe=null,Oo=!1,Uo=0,Us.current=null,n===null||n.return===null){tt=1,Vo=t,Je=null;break}e:{var s=e,u=n.return,h=n,y=t;if(t=st,h.flags|=32768,y!==null&&typeof y=="object"&&typeof y.then=="function"){var B=y,G=h,ee=G.tag;if((G.mode&1)===0&&(ee===0||ee===11||ee===15)){var Y=G.alternate;Y?(G.updateQueue=Y.updateQueue,G.memoizedState=Y.memoizedState,G.lanes=Y.lanes):(G.updateQueue=null,G.memoizedState=null)}var le=cu(u);if(le!==null){le.flags&=-257,uu(le,u,h,s,t),le.mode&1&&au(s,B,t),t=le,y=B;var de=t.updateQueue;if(de===null){var he=new Set;he.add(y),t.updateQueue=he}else de.add(y);break e}else{if((t&1)===0){au(s,B,t),Ks();break e}y=Error(c(426))}}else if($e&&h.mode&1){var Ze=cu(u);if(Ze!==null){(Ze.flags&65536)===0&&(Ze.flags|=256),uu(Ze,u,h,s,t),as(Jr(y,h));break e}}s=y=Jr(y,h),tt!==4&&(tt=2),Yo===null?Yo=[s]:Yo.push(s),s=u;do{switch(s.tag){case 3:s.flags|=65536,t&=-t,s.lanes|=t;var T=lu(s,y,t);Ic(s,T);break e;case 1:h=y;var k=s.type,_=s.stateNode;if((s.flags&128)===0&&(typeof k.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(qn===null||!qn.has(_)))){s.flags|=65536,t&=-t,s.lanes|=t;var oe=su(s,h,t);Ic(s,oe);break e}}s=s.return}while(s!==null)}Ou(n)}catch(ge){t=ge,Je===n&&n!==null&&(Je=n=n.return);continue}break}while(!0)}function Au(){var e=Ji.current;return Ji.current=Vi,e===null?Vi:e}function Ks(){(tt===0||tt===3||tt===2)&&(tt=4),ot===null||(kr&268435455)===0&&(el&268435455)===0||Gn(ot,st)}function ll(e,t){var n=_e;_e|=2;var o=Au();(ot!==e||st!==t)&&(Cn=null,wr(e,t));do try{_p();break}catch(l){Du(e,l)}while(!0);if(us(),_e=n,Ji.current=o,Je!==null)throw Error(c(261));return ot=null,st=0,tt}function _p(){for(;Je!==null;)Pu(Je)}function Ip(){for(;Je!==null&&!Xe();)Pu(Je)}function Pu(e){var t=$u(e.alternate,e,Nt);e.memoizedProps=e.pendingProps,t===null?Ou(e):Je=t,Us.current=null}function Ou(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Sp(n,t,Nt),n!==null){Je=n;return}}else{if(n=Fp(n,t),n!==null){n.flags&=32767,Je=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{tt=6,Je=null;return}}if(t=t.sibling,t!==null){Je=t;return}Je=t=e}while(t!==null);tt===0&&(tt=5)}function jr(e,t,n){var o=Be,l=Bt.transition;try{Bt.transition=null,Be=1,zp(e,t,n,o)}finally{Bt.transition=l,Be=o}return null}function zp(e,t,n,o){do ro();while(Vn!==null);if((_e&6)!==0)throw Error(c(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(c(177));e.callbackNode=null,e.callbackPriority=0;var s=n.lanes|n.childLanes;if(mi(e,s),e===ot&&(Je=ot=null,st=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||nl||(nl=!0,Hu(rn,function(){return ro(),null})),s=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||s){s=Bt.transition,Bt.transition=null;var u=Be;Be=1;var h=_e;_e|=4,Us.current=null,Mp(e,n),Lu(n,e),ep(Kl),xi=!!Zl,Kl=Zl=null,e.current=n,Np(n),mn(),_e=h,Be=u,Bt.transition=s}else e.current=n;if(nl&&(nl=!1,Vn=e,rl=l),s=e.pendingLanes,s===0&&(qn=null),Qe(n.stateNode),wt(e,ze()),t!==null)for(o=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],o(l.value,{componentStack:l.stack,digest:l.digest});if(tl)throw tl=!1,e=Hs,Hs=null,e;return(rl&1)!==0&&e.tag!==0&&ro(),s=e.pendingLanes,(s&1)!==0?e===qs?Go++:(Go=0,qs=e):Go=0,Un(),null}function ro(){if(Vn!==null){var e=Na(rl),t=Bt.transition,n=Be;try{if(Bt.transition=null,Be=16>e?16:e,Vn===null)var o=!1;else{if(e=Vn,Vn=null,rl=0,(_e&6)!==0)throw Error(c(331));var l=_e;for(_e|=4,ue=e.current;ue!==null;){var s=ue,u=s.child;if((ue.flags&16)!==0){var h=s.deletions;if(h!==null){for(var y=0;y<h.length;y++){var B=h[y];for(ue=B;ue!==null;){var G=ue;switch(G.tag){case 0:case 11:case 15:qo(8,G,s)}var ee=G.child;if(ee!==null)ee.return=G,ue=ee;else for(;ue!==null;){G=ue;var Y=G.sibling,le=G.return;if(Fu(G),G===B){ue=null;break}if(Y!==null){Y.return=le,ue=Y;break}ue=le}}}var de=s.alternate;if(de!==null){var he=de.child;if(he!==null){de.child=null;do{var Ze=he.sibling;he.sibling=null,he=Ze}while(he!==null)}}ue=s}}if((s.subtreeFlags&2064)!==0&&u!==null)u.return=s,ue=u;else e:for(;ue!==null;){if(s=ue,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:qo(9,s,s.return)}var T=s.sibling;if(T!==null){T.return=s.return,ue=T;break e}ue=s.return}}var k=e.current;for(ue=k;ue!==null;){u=ue;var _=u.child;if((u.subtreeFlags&2064)!==0&&_!==null)_.return=u,ue=_;else e:for(u=k;ue!==null;){if(h=ue,(h.flags&2048)!==0)try{switch(h.tag){case 0:case 11:case 15:Xi(9,h)}}catch(ge){Ye(h,h.return,ge)}if(h===u){ue=null;break e}var oe=h.sibling;if(oe!==null){oe.return=h.return,ue=oe;break e}ue=h.return}}if(_e=l,Un(),Me&&typeof Me.onPostCommitFiberRoot=="function")try{Me.onPostCommitFiberRoot(Se,e)}catch{}o=!0}return o}finally{Be=n,Bt.transition=t}}return!1}function Uu(e,t,n){t=Jr(n,t),t=lu(e,t,1),e=$n(e,t,1),t=gt(),e!==null&&(_n(e,1,t),wt(e,t))}function Ye(e,t,n){if(e.tag===3)Uu(e,e,n);else for(;t!==null;){if(t.tag===3){Uu(t,e,n);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(qn===null||!qn.has(o))){e=Jr(n,e),e=su(t,e,1),t=$n(t,e,1),e=gt(),t!==null&&(_n(t,1,e),wt(t,e));break}}t=t.return}}function Bp(e,t,n){var o=e.pingCache;o!==null&&o.delete(t),t=gt(),e.pingedLanes|=e.suspendedLanes&n,ot===e&&(st&n)===n&&(tt===4||tt===3&&(st&130023424)===st&&500>ze()-$s?wr(e,0):Qs|=n),wt(e,t)}function Qu(e,t){t===0&&((e.mode&1)===0?t=1:(t=Dt,Dt<<=1,(Dt&130023424)===0&&(Dt=4194304)));var n=gt();e=vn(e,t),e!==null&&(_n(e,t,n),wt(e,n))}function Rp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Qu(e,n)}function Wp(e,t){var n=0;switch(e.tag){case 13:var o=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(c(314))}o!==null&&o.delete(t),Qu(e,n)}var $u;$u=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||yt.current)kt=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return kt=!1,Cp(e,t,n);kt=(e.flags&131072)!==0}else kt=!1,$e&&(t.flags&1048576)!==0&&jc(t,Bi,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;Zi(e,t),e=t.pendingProps;var l=Hr(t,ut.current);Kr(t,n),l=vs(null,t,o,e,l,n);var s=ws();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,bt(o)?(s=!0,_i(t)):s=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,ms(t),l.updater=Yi,t.stateNode=l,l._reactInternals=t,Ms(t,o,e,n),t=_s(null,t,o,!0,s,n)):(t.tag=0,$e&&s&&os(t),ht(null,t,l,n),t=t.child),t;case 16:o=t.elementType;e:{switch(Zi(e,t),e=t.pendingProps,l=o._init,o=l(o._payload),t.type=o,l=t.tag=Ap(o),e=Ut(o,e),l){case 0:t=Ls(null,t,o,e,n);break e;case 1:t=gu(null,t,o,e,n);break e;case 11:t=du(null,t,o,e,n);break e;case 14:t=fu(null,t,o,Ut(o.type,e),n);break e}throw Error(c(306,o,""))}return t;case 0:return o=t.type,l=t.pendingProps,l=t.elementType===o?l:Ut(o,l),Ls(e,t,o,l,n);case 1:return o=t.type,l=t.pendingProps,l=t.elementType===o?l:Ut(o,l),gu(e,t,o,l,n);case 3:e:{if(xu(t),e===null)throw Error(c(387));o=t.pendingProps,s=t.memoizedState,l=s.element,_c(e,t),Oi(t,o,null,n);var u=t.memoizedState;if(o=u.element,s.isDehydrated)if(s={element:o,isDehydrated:!1,cache:u.cache,pendingSuspenseBoundaries:u.pendingSuspenseBoundaries,transitions:u.transitions},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){l=Jr(Error(c(423)),t),t=yu(e,t,o,n,l);break e}else if(o!==l){l=Jr(Error(c(424)),t),t=yu(e,t,o,n,l);break e}else for(Mt=An(t.stateNode.containerInfo.firstChild),Et=t,$e=!0,Ot=null,n=Tc(t,null,o,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Yr(),o===l){t=jn(e,t,n);break e}ht(e,t,o,n)}t=t.child}return t;case 5:return Bc(t),e===null&&ss(t),o=t.type,l=t.pendingProps,s=e!==null?e.memoizedProps:null,u=l.children,Xl(o,l)?u=null:s!==null&&Xl(o,s)&&(t.flags|=32),hu(e,t),ht(e,t,u,n),t.child;case 6:return e===null&&ss(t),null;case 13:return bu(e,t,n);case 4:return hs(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Gr(t,null,o,n):ht(e,t,o,n),t.child;case 11:return o=t.type,l=t.pendingProps,l=t.elementType===o?l:Ut(o,l),du(e,t,o,l,n);case 7:return ht(e,t,t.pendingProps,n),t.child;case 8:return ht(e,t,t.pendingProps.children,n),t.child;case 12:return ht(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(o=t.type._context,l=t.pendingProps,s=t.memoizedProps,u=l.value,Ae(Di,o._currentValue),o._currentValue=u,s!==null)if(Pt(s.value,u)){if(s.children===l.children&&!yt.current){t=jn(e,t,n);break e}}else for(s=t.child,s!==null&&(s.return=t);s!==null;){var h=s.dependencies;if(h!==null){u=s.child;for(var y=h.firstContext;y!==null;){if(y.context===o){if(s.tag===1){y=wn(-1,n&-n),y.tag=2;var B=s.updateQueue;if(B!==null){B=B.shared;var G=B.pending;G===null?y.next=y:(y.next=G.next,G.next=y),B.pending=y}}s.lanes|=n,y=s.alternate,y!==null&&(y.lanes|=n),fs(s.return,n,t),h.lanes|=n;break}y=y.next}}else if(s.tag===10)u=s.type===t.type?null:s.child;else if(s.tag===18){if(u=s.return,u===null)throw Error(c(341));u.lanes|=n,h=u.alternate,h!==null&&(h.lanes|=n),fs(u,n,t),u=s.sibling}else u=s.child;if(u!==null)u.return=s;else for(u=s;u!==null;){if(u===t){u=null;break}if(s=u.sibling,s!==null){s.return=u.return,u=s;break}u=u.return}s=u}ht(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,o=t.pendingProps.children,Kr(t,n),l=It(l),o=o(l),t.flags|=1,ht(e,t,o,n),t.child;case 14:return o=t.type,l=Ut(o,t.pendingProps),l=Ut(o.type,l),fu(e,t,o,l,n);case 15:return pu(e,t,t.type,t.pendingProps,n);case 17:return o=t.type,l=t.pendingProps,l=t.elementType===o?l:Ut(o,l),Zi(e,t),t.tag=1,bt(o)?(e=!0,_i(t)):e=!1,Kr(t,n),ou(t,o,l),Ms(t,o,l,n),_s(null,t,o,!0,e,n);case 19:return vu(e,t,n);case 22:return mu(e,t,n)}throw Error(c(156,t.tag))};function Hu(e,t){return je(e,t)}function Dp(e,t,n,o){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Rt(e,t,n,o){return new Dp(e,t,n,o)}function Xs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ap(e){if(typeof e=="function")return Xs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===q)return 11;if(e===ce)return 14}return 2}function Zn(e,t){var n=e.alternate;return n===null?(n=Rt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function sl(e,t,n,o,l,s){var u=2;if(o=e,typeof e=="function")Xs(e)&&(u=1);else if(typeof e=="string")u=5;else e:switch(e){case m:return Cr(n.children,l,s,t);case g:u=8,l|=8;break;case C:return e=Rt(12,n,t,l|2),e.elementType=C,e.lanes=s,e;case V:return e=Rt(13,n,t,l),e.elementType=V,e.lanes=s,e;case ae:return e=Rt(19,n,t,l),e.elementType=ae,e.lanes=s,e;case me:return al(n,l,s,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case W:u=10;break e;case re:u=9;break e;case q:u=11;break e;case ce:u=14;break e;case ie:u=16,o=null;break e}throw Error(c(130,e==null?e:typeof e,""))}return t=Rt(u,n,t,l),t.elementType=e,t.type=o,t.lanes=s,t}function Cr(e,t,n,o){return e=Rt(7,e,o,t),e.lanes=n,e}function al(e,t,n,o){return e=Rt(22,e,o,t),e.elementType=me,e.lanes=n,e.stateNode={isHidden:!1},e}function Js(e,t,n){return e=Rt(6,e,null,t),e.lanes=n,e}function ea(e,t,n){return t=Rt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Pp(e,t,n,o,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bo(0),this.expirationTimes=bo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bo(0),this.identifierPrefix=o,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function ta(e,t,n,o,l,s,u,h,y){return e=new Pp(e,t,n,h,y),t===1?(t=1,s===!0&&(t|=8)):t=0,s=Rt(3,null,null,t),e.current=s,s.stateNode=e,s.memoizedState={element:o,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ms(s),e}function Op(e,t,n){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:o==null?null:""+o,children:e,containerInfo:t,implementation:n}}function qu(e){if(!e)return On;e=e._reactInternals;e:{if(L(e)!==e||e.tag!==1)throw Error(c(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(bt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(c(171))}if(e.tag===1){var n=e.type;if(bt(n))return kc(e,n,t)}return t}function Vu(e,t,n,o,l,s,u,h,y){return e=ta(n,o,!0,e,l,s,u,h,y),e.context=qu(null),n=e.current,o=gt(),l=Yn(n),s=wn(o,l),s.callback=t??null,$n(n,s,l),e.current.lanes=l,_n(e,l,o),wt(e,o),e}function cl(e,t,n,o){var l=t.current,s=gt(),u=Yn(l);return n=qu(n),t.context===null?t.context=n:t.pendingContext=n,t=wn(s,u),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=$n(l,t,u),e!==null&&(Ht(e,l,u,s),Pi(e,l,u)),u}function ul(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Yu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function na(e,t){Yu(e,t),(e=e.alternate)&&Yu(e,t)}function Up(){return null}var Gu=typeof reportError=="function"?reportError:function(e){console.error(e)};function ra(e){this._internalRoot=e}dl.prototype.render=ra.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));cl(e,t,null,null)},dl.prototype.unmount=ra.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;vr(function(){cl(null,e,null,null)}),t[xn]=null}};function dl(e){this._internalRoot=e}dl.prototype.unstable_scheduleHydration=function(e){if(e){var t=_a();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Rn.length&&t!==0&&t<Rn[n].priority;n++);Rn.splice(n,0,e),n===0&&Ba(e)}};function oa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function fl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Zu(){}function Qp(e,t,n,o,l){if(l){if(typeof o=="function"){var s=o;o=function(){var B=ul(u);s.call(B)}}var u=Vu(t,o,e,0,null,!1,!1,"",Zu);return e._reactRootContainer=u,e[xn]=u.current,Io(e.nodeType===8?e.parentNode:e),vr(),u}for(;l=e.lastChild;)e.removeChild(l);if(typeof o=="function"){var h=o;o=function(){var B=ul(y);h.call(B)}}var y=ta(e,0,!1,null,null,!1,!1,"",Zu);return e._reactRootContainer=y,e[xn]=y.current,Io(e.nodeType===8?e.parentNode:e),vr(function(){cl(t,y,n,o)}),y}function pl(e,t,n,o,l){var s=n._reactRootContainer;if(s){var u=s;if(typeof l=="function"){var h=l;l=function(){var y=ul(u);h.call(y)}}cl(t,u,e,l)}else u=Qp(n,t,e,l,o);return ul(u)}Ta=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=At(t.pendingLanes);n!==0&&(Ml(t,n|1),wt(t,ze()),(_e&6)===0&&(no=ze()+500,Un()))}break;case 13:vr(function(){var o=vn(e,1);if(o!==null){var l=gt();Ht(o,e,1,l)}}),na(e,1)}},Nl=function(e){if(e.tag===13){var t=vn(e,134217728);if(t!==null){var n=gt();Ht(t,e,134217728,n)}na(e,134217728)}},La=function(e){if(e.tag===13){var t=Yn(e),n=vn(e,t);if(n!==null){var o=gt();Ht(n,e,t,o)}na(e,t)}},_a=function(){return Be},Ia=function(e,t){var n=Be;try{return Be=e,t()}finally{Be=n}},cr=function(e,t,n){switch(t){case"input":if(fn(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var o=n[t];if(o!==e&&o.form===e.form){var l=Ti(o);if(!l)throw Error(c(90));dn(o),fn(o,l)}}}break;case"textarea":lr(e,n);break;case"select":t=n.value,t!=null&&Kt(e,!!n.multiple,t,!1)}},ui=Gs,di=vr;var $p={usingClientEntryPoint:!1,Events:[Ro,Qr,Ti,Mn,ci,Gs]},Zo={findFiberByHostInstance:pr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Hp={bundleType:Zo.bundleType,version:Zo.version,rendererPackageName:Zo.rendererPackageName,rendererConfig:Zo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:O.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Le(e),e===null?null:e.stateNode},findFiberByHostInstance:Zo.findFiberByHostInstance||Up,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ml=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ml.isDisabled&&ml.supportsFiber)try{Se=ml.inject(Hp),Me=ml}catch{}}return jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$p,jt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!oa(t))throw Error(c(200));return Op(e,t,null,n)},jt.createRoot=function(e,t){if(!oa(e))throw Error(c(299));var n=!1,o="",l=Gu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=ta(e,1,!1,null,null,n,!1,o,l),e[xn]=t.current,Io(e.nodeType===8?e.parentNode:e),new ra(t)},jt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=Le(t),e=e===null?null:e.stateNode,e},jt.flushSync=function(e){return vr(e)},jt.hydrate=function(e,t,n){if(!fl(t))throw Error(c(200));return pl(null,e,t,!0,n)},jt.hydrateRoot=function(e,t,n){if(!oa(e))throw Error(c(405));var o=n!=null&&n.hydratedSources||null,l=!1,s="",u=Gu;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),t=Vu(t,null,e,1,n??null,l,!1,s,u),e[xn]=t.current,Io(e),o)for(e=0;e<o.length;e++)n=o[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new dl(t)},jt.render=function(e,t,n){if(!fl(t))throw Error(c(200));return pl(null,e,t,!1,n)},jt.unmountComponentAtNode=function(e){if(!fl(e))throw Error(c(40));return e._reactRootContainer?(vr(function(){pl(null,null,e,!1,function(){e._reactRootContainer=null,e[xn]=null})}),!0):!1},jt.unstable_batchedUpdates=Gs,jt.unstable_renderSubtreeIntoContainer=function(e,t,n,o){if(!fl(n))throw Error(c(200));if(e==null||e._reactInternals===void 0)throw Error(c(38));return pl(e,t,n,!1,o)},jt.version="18.3.1-next-f1338f8080-20240426",jt}var od;function tm(){if(od)return sa.exports;od=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(a){console.error(a)}}return i(),sa.exports=em(),sa.exports}var id;function nm(){if(id)return hl;id=1;var i=tm();return hl.createRoot=i.createRoot,hl.hydrateRoot=i.hydrateRoot,hl}var rm=nm();const om=""+new URL("bingfen-BWyu_Qi8.webp",import.meta.url).href,im=""+new URL("bingpijiu-CejraBE9.webp",import.meta.url).href,lm=""+new URL("choudoufu-CBl2pqxG.webp",import.meta.url).href,sm=""+new URL("guandongzhu-DsERjlVG.webp",import.meta.url).href,am=""+new URL("jianbingguozi-CKcQWWBs.webp",import.meta.url).href,cm=""+new URL("kaodianfenchang-C1fmFlnC.webp",import.meta.url).href,um=""+new URL("kaolengmian-VvD63EpC.webp",import.meta.url).href,dm=""+new URL("kaomianjin-DSOnRV2Y.webp",import.meta.url).href,fm=""+new URL("kaoshenghao-CN1x_DdF.webp",import.meta.url).href,pm=""+new URL("langyatudou-Bmo-wpTl.webp",import.meta.url).href,mm=""+new URL("ningmengcha-BWPauHZf.webp",import.meta.url).href,hm=""+new URL("roujiamo-CYBDiEip.webp",import.meta.url).href,gm=""+new URL("suanmeitang-D4ri8drR.webp",import.meta.url).href,xm=""+new URL("tiebanyouyu-B6gdWH38.webp",import.meta.url).href,ym=""+new URL("xiaolongxia-EMXK9DpZ.webp",import.meta.url).href,bm=""+new URL("yangrouchuan-BmEx0ER6.webp",import.meta.url).href,km=""+new URL("zhajiliu-CE9u7t10.webp",import.meta.url).href,Nd={yangrouchuan:bm,kaomianjin:dm,choudoufu:lm,kaolengmian:um,zhajiliu:km,xiaolongxia:ym,jianbingguozi:am,bingpijiu:im,ningmengcha:mm,bingfen:om,tiebanyouyu:xm,langyatudou:pm,kaoshenghao:fm,roujiamo:hm,kaodianfenchang:cm,guandongzhu:sm,suanmeitang:gm};function vm(i){return Nd[i]}const wm=""+new URL("blogger_1-CGnPPqUw.webp",import.meta.url).href,jm=""+new URL("delivery_1-DorG6q-d.webp",import.meta.url).href,Cm=""+new URL("foodie_1-eGdA_WAM.webp",import.meta.url).href,Sm=""+new URL("normal_1-BJlmZmnW.webp",import.meta.url).href,Fm=""+new URL("normal_2-D9dCGPO1.webp",import.meta.url).href,Em=""+new URL("normal_3-BGRkec1w.webp",import.meta.url).href,Mm=""+new URL("normal_4-BlzG82nI.webp",import.meta.url).href,Nm=""+new URL("blogger_1-CSh3qhzA.webp",import.meta.url).href,Tm=""+new URL("delivery_1-Cbvi9I5D.webp",import.meta.url).href,Lm=""+new URL("foodie_1-BTMM7exM.webp",import.meta.url).href,_m=""+new URL("normal_1-Co3LbAi4.webp",import.meta.url).href,Im=""+new URL("normal_2-CWvt9s15.webp",import.meta.url).href,zm=""+new URL("normal_3-B2upufOD.webp",import.meta.url).href,Bm=""+new URL("normal_4-BgRM_wp_.webp",import.meta.url).href,Rm=""+new URL("stall_lv1-_jycBB2u.webp",import.meta.url).href,Wm=""+new URL("stall_lv2-CehXNXfr.webp",import.meta.url).href,Dm=""+new URL("stall_lv3-BlZDJ5PK.webp",import.meta.url).href,Am=""+new URL("stall_lv4-CC5raeUD.webp",import.meta.url).href,Pm=""+new URL("stall_lv5-DryQv8sY.webp",import.meta.url).href,Td={1:Rm,2:Wm,3:Dm,4:Am,5:Pm},Ld=[Sm,Fm,Em,Mm],_d=jm,Id=Cm,zd=wm,xl=[_m,Im,zm,Bm],Bd=Tm,Rd=Lm,Wd=Nm;function Dd(i,a){if(i==="delivery")return Bd;if(i==="foodie")return Rd;if(i==="blogger")return Wd;if(i!=="normal")return;if(!a)return xl[0];const c=a.match(/([1-4])$/);if(c)return xl[Number(c[1])-1];let f=0;for(let d=0;d<a.length;d+=1)f=f*31+a.charCodeAt(d)>>>0;return xl[f%4]}const gl=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51];function ld(){if(typeof window>"u")return null;const i=window;return i.AudioContext??i.webkitAudioContext??null}class Om{constructor(){Sr(this,"ctx",null);Sr(this,"noiseBuffer",null);Sr(this,"muted",!1);Sr(this,"musicEnabled",!1);Sr(this,"musicTimer",null);Sr(this,"musicStep",0)}ensureContext(){if(this.muted)return null;try{if(!this.ctx){const a=ld();if(!a)return null;this.ctx=new a}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}catch{return null}}getNoiseBuffer(a){if(this.noiseBuffer&&this.noiseBuffer.sampleRate===a.sampleRate)return this.noiseBuffer;const c=Math.floor(a.sampleRate*.4),f=a.createBuffer(1,c,a.sampleRate),d=f.getChannelData(0);for(let p=0;p<c;p++)d[p]=Math.random()*2-1;return this.noiseBuffer=f,f}playTone(a,{freq:c,endFreq:f,type:d="sine",gain:p=.16,attack:x=.005,duration:j=.16,delay:b=0}){const v=a.currentTime+b,M=a.createOscillator(),I=a.createGain();M.type=d,M.frequency.setValueAtTime(Math.max(40,c),v),f!==void 0&&M.frequency.exponentialRampToValueAtTime(Math.max(40,f),v+j),I.gain.setValueAtTime(1e-4,v),I.gain.linearRampToValueAtTime(p,v+x),I.gain.exponentialRampToValueAtTime(1e-4,v+j),M.connect(I),I.connect(a.destination),M.start(v),M.stop(v+j+.02)}playNoise(a,{filterType:c="bandpass",freq:f=1600,q:d=3,gain:p=.12,duration:x=.04,delay:j=0}){const b=a.currentTime+j,v=a.createBufferSource();v.buffer=this.getNoiseBuffer(a);const M=a.createBiquadFilter();M.type=c,M.frequency.setValueAtTime(f,b),M.Q.setValueAtTime(d,b);const I=a.createGain();I.gain.setValueAtTime(1e-4,b),I.gain.linearRampToValueAtTime(p,b+.004),I.gain.exponentialRampToValueAtTime(1e-4,b+x),v.connect(M),M.connect(I),I.connect(a.destination),v.start(b),v.stop(b+x+.02)}unlock(){try{if(!this.ctx){const f=ld();if(!f)return;this.ctx=new f}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const a=this.ctx.createBuffer(1,1,22050),c=this.ctx.createBufferSource();c.buffer=a,c.connect(this.ctx.destination),c.start(0)}catch{}}isMuted(){return this.muted}setMuted(a){this.muted=a,a?this.stopMusicLoop():this.musicEnabled&&this.startMusicLoop()}playClick(){const a=this.ensureContext();a&&(this.playTone(a,{freq:720,endFreq:490,type:"triangle",gain:.11,duration:.05}),this.playNoise(a,{filterType:"highpass",freq:2200,q:1.5,gain:.04,duration:.02}))}playPick(){const a=this.ensureContext();a&&(this.playTone(a,{freq:920,endFreq:360,type:"triangle",gain:.18,attack:.002,duration:.055}),this.playTone(a,{freq:460,endFreq:260,type:"sine",gain:.12,attack:.002,duration:.045}),this.playNoise(a,{filterType:"bandpass",freq:1950,q:4.5,gain:.11,duration:.022}))}playToTray(){const a=this.ensureContext();a&&(this.playTone(a,{freq:1568,endFreq:1530,type:"sine",gain:.11,attack:.002,duration:.16}),this.playTone(a,{freq:2349,endFreq:2300,type:"sine",gain:.055,attack:.002,duration:.11}),this.playNoise(a,{filterType:"highpass",freq:3400,q:1.8,gain:.05,duration:.015}))}playServe(a=1){const c=this.ensureContext();if(!c)return;const f=Math.min(gl.length-1,Math.max(0,a-1)),d=gl[f];this.playTone(c,{freq:d,type:"triangle",gain:.16,attack:.004,duration:.17}),this.playTone(c,{freq:d*2,type:"sine",gain:.05,attack:.003,duration:.1}),this.playTone(c,{freq:d*1.25,type:"sine",gain:.12,attack:.004,duration:.22,delay:.055})}playChainServe(a){const c=this.ensureContext();if(!c)return;const f=Math.min(gl.length-1,Math.max(0,a-1)),d=gl[f];this.playTone(c,{freq:d,type:"triangle",gain:.17,attack:.003,duration:.2}),this.playTone(c,{freq:d*1.5,type:"sine",gain:.11,attack:.003,duration:.24,delay:.045}),a>=2&&this.playTone(c,{freq:d*2,type:"sine",gain:.065,attack:.003,duration:.16,delay:.07})}playCustomerComplete(){const a=this.ensureContext();if(!a)return;const c=[523.25,659.25,783.99,1046.5];c.forEach((f,d)=>{this.playTone(a,{freq:f,type:d===c.length-1?"sine":"triangle",gain:.11,duration:d===c.length-1?.34:.16,delay:d*.048})})}playUnlockTray(){const a=this.ensureContext();a&&(this.playNoise(a,{filterType:"bandpass",freq:1400,q:2.5,gain:.12,duration:.03}),this.playTone(a,{freq:783.99,type:"triangle",gain:.15,duration:.18,delay:.03}),this.playTone(a,{freq:1174.66,type:"sine",gain:.13,duration:.24,delay:.09}),this.playTone(a,{freq:1567.98,type:"sine",gain:.11,duration:.36,delay:.15}))}playUndo(){const a=this.ensureContext();a&&(this.playTone(a,{freq:659.25,endFreq:493.88,type:"triangle",gain:.12,duration:.11}),this.playTone(a,{freq:523.25,endFreq:392,type:"sine",gain:.08,duration:.12,delay:.05}))}playShuffle(){const a=this.ensureContext();a&&([{delay:0,freq:1450,gain:.14,duration:.085},{delay:.095,freq:1920,gain:.16,duration:.09},{delay:.195,freq:2350,gain:.13,duration:.095}].forEach(c=>{this.playNoise(a,{filterType:"bandpass",freq:c.freq,q:1.9,gain:c.gain,duration:c.duration,delay:c.delay})}),this.playTone(a,{freq:1380,endFreq:1310,type:"triangle",gain:.09,attack:.002,duration:.11,delay:.06}),this.playTone(a,{freq:2620,endFreq:2480,type:"sine",gain:.055,attack:.002,duration:.09,delay:.065}),this.playTone(a,{freq:523.25,endFreq:783.99,type:"triangle",gain:.1,attack:.004,duration:.16,delay:.23}))}playCallNext(){const a=this.ensureContext();a&&(this.playTone(a,{freq:987.77,type:"sine",gain:.14,attack:.002,duration:.22}),this.playTone(a,{freq:1975.53,type:"sine",gain:.055,attack:.002,duration:.14}),this.playNoise(a,{filterType:"highpass",freq:3800,q:1.2,gain:.04,duration:.014}),this.playTone(a,{freq:1318.51,type:"sine",gain:.15,attack:.002,duration:.34,delay:.11}),this.playTone(a,{freq:2637.02,type:"sine",gain:.06,attack:.002,duration:.2,delay:.112}))}playFoodieComplete(){const a=this.ensureContext();if(!a)return;this.playTone(a,{freq:196,endFreq:130.81,type:"triangle",gain:.2,attack:.004,duration:.22}),this.playTone(a,{freq:261.63,type:"sine",gain:.12,attack:.005,duration:.24,delay:.02});const c=[523.25,659.25,783.99,1046.5];c.forEach((f,d)=>{this.playTone(a,{freq:f,type:d===c.length-1?"sine":"triangle",gain:d===c.length-1?.14:.11,attack:.004,duration:d===c.length-1?.42:.2,delay:.06+d*.048})}),this.playTone(a,{freq:1567.98,type:"sine",gain:.06,attack:.005,duration:.36,delay:.22})}playBloggerPerfect(){const a=this.ensureContext();if(!a)return;this.playNoise(a,{filterType:"highpass",freq:2800,q:1.8,gain:.13,duration:.02}),this.playNoise(a,{filterType:"bandpass",freq:4200,q:2.2,gain:.1,duration:.018,delay:.038});const c=[659.25,783.99,880,1046.5,1318.51];c.forEach((f,d)=>{this.playTone(a,{freq:f,type:"sine",gain:d===c.length-1?.13:.1,attack:.003,duration:d===c.length-1?.42:.18,delay:.075+d*.052}),d>=2&&this.playTone(a,{freq:f*2,type:"sine",gain:.038,attack:.003,duration:.14,delay:.08+d*.052})})}playTimerExpired(){const a=this.ensureContext();a&&(this.playTone(a,{freq:392,endFreq:349.23,type:"sine",gain:.11,duration:.18}),this.playTone(a,{freq:329.63,endFreq:293.66,type:"sine",gain:.1,duration:.24,delay:.12}))}playWin(){const a=this.ensureContext();if(!a)return;this.playNoise(a,{filterType:"bandpass",freq:1200,q:2,gain:.14,duration:.045}),this.playTone(a,{freq:2093,type:"sine",gain:.14,attack:.002,duration:.65,delay:.03}),this.playTone(a,{freq:3135.96,type:"sine",gain:.075,attack:.002,duration:.5,delay:.035}),[523.25,659.25,783.99,987.77,1174.66].forEach((f,d)=>{this.playTone(a,{freq:f,type:"triangle",gain:.1,duration:.45+d*.04,delay:.14+d*.065})})}playFail(){const a=this.ensureContext();if(!a)return;const c=[392,349.23,311.13,261.63];c.forEach((f,d)=>{this.playTone(a,{freq:f,endFreq:f*.94,type:"triangle",gain:.13,duration:d===c.length-1?.36:.15,delay:d*.11})})}playUpgrade(){const a=this.ensureContext();if(!a)return;const c=[523.25,659.25,783.99,1046.5,1318.51,1567.98];c.forEach((f,d)=>{this.playTone(a,{freq:f,type:d>=3?"sine":"triangle",gain:d===c.length-1?.14:.11,duration:d===c.length-1?.65:.22,delay:d*.075})}),this.playNoise(a,{filterType:"highpass",freq:4200,q:1,gain:.05,duration:.18,delay:.42})}startMusicLoop(){if(this.musicTimer||this.muted||!this.musicEnabled||typeof window>"u")return;const a=[261.63,0,329.63,392,329.63,0,293.66,261.63];this.musicTimer=setInterval(()=>{if(this.muted||!this.musicEnabled)return;const c=this.ensureContext();if(!c||c.state!=="running")return;const f=a[this.musicStep%a.length];f>0&&this.playTone(c,{freq:f,type:"sine",gain:.024,attack:.02,duration:.36}),this.musicStep%2===0&&this.playTone(c,{freq:130.81,type:"sine",gain:.02,attack:.01,duration:.25}),this.musicStep+=1},360)}stopMusicLoop(){this.musicTimer&&(clearInterval(this.musicTimer),this.musicTimer=null)}setMusicEnabled(a){this.musicEnabled=a,a&&!this.muted?(this.unlock(),this.startMusicLoop()):this.stopMusicLoop()}isMusicEnabled(){return this.musicEnabled}}const J=new Om,Xn={bbq:"烧烤串",fried:"铁板/炸物",dish:"硬菜/卤煮",staple:"主食/煎饼",drink:"冰饮",dessert:"甜品"},ya=["yangrouchuan","kaomianjin","choudoufu","kaolengmian","zhajiliu","xiaolongxia","jianbingguozi","bingpijiu","ningmengcha","bingfen"],Um=["tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang"],Qm=["tiebanyouyu","kaodianfenchang","kaoqiezi","langyatudou","guobaorou","kaoshenghao","chaohefen","guandongzhu","yanshuimaodou","paihuanggua","luyabo","roujiamo","shengjianbao","suanmeitang"],$m=[...ya,...Qm],Ad={yangrouchuan:{id:"yangrouchuan",name:"羊肉串",shortName:"羊肉串",category:"bbq",flavorTag:"炭火孜然",primaryColor:"#B84A27",accentColor:"#E5A93C",silhouetteHint:"斜向细长签子 + 肥瘦相间烤肉块与孜然粒",unlockWeek:1,phase:1,implemented:!0,caption:"滋啦冒油一撒孜然，隔壁猫都闻着味翻墙来排队了！"},kaomianjin:{id:"kaomianjin",name:"烤面筋",shortName:"烤面筋",category:"bbq",flavorTag:"Q弹酱香",primaryColor:"#C96F1A",accentColor:"#7A3B14",silhouetteHint:"粗签螺旋纹金褐面筋卷，刷亮红辣油",unlockWeek:1,phase:1,implemented:!0,caption:"拧成麻花也挡不住它弹牙，刷三遍辣酱才是灵魂。"},choudoufu:{id:"choudoufu",name:"臭豆腐",shortName:"臭豆腐",category:"fried",flavorTag:"外酥里爆",primaryColor:"#353038",accentColor:"#F04A38",silhouetteHint:"深灰黑方块叠放小纸碗，点缀红辣酱与青葱",unlockWeek:1,phase:1,implemented:!0,caption:"闻着想逃跑，咬一口真香警告！汤汁爆开记得吹吹。"},kaolengmian:{id:"kaolengmian",name:"烤冷面",shortName:"烤冷面",category:"fried",flavorTag:"酸甜拉丝",primaryColor:"#F2C14E",accentColor:"#C84B31",silhouetteHint:"金黄蛋皮卷切小段排成方盒，插着双齿竹签",unlockWeek:1,phase:1,implemented:!0,caption:"加蛋加肠多刷酸甜酱，趁热插起一块香到跺脚。"},zhajiliu:{id:"zhajiliu",name:"炸鸡柳",shortName:"炸鸡柳",category:"fried",flavorTag:"金脆咸香",primaryColor:"#D49456",accentColor:"#F7C957",silhouetteHint:"牛皮纸袋口探出数根金黄酥脆鸡柳条",unlockWeek:2,phase:1,implemented:!0,caption:"走路边走边掏袋子，咔嚓声响到全条街都回头看你。"},xiaolongxia:{id:"xiaolongxia",name:"麻辣小龙虾",shortName:"小龙虾",category:"dish",flavorTag:"麻辣过瘾",primaryColor:"#D93226",accentColor:"#FF8C42",silhouetteHint:"圆盘里大红弯身小龙虾张开一对大钳子",unlockWeek:3,phase:1,implemented:!0,caption:"戴上手套就放下手机，今夜没人能打断我剥虾大业！"},jianbingguozi:{id:"jianbingguozi",name:"煎饼果子",shortName:"煎饼果子",category:"staple",flavorTag:"酥脆管饱",primaryColor:"#E3BC7A",accentColor:"#6BBF59",silhouetteHint:"米黄扇形折角面饼，开口露出翠绿生菜与薄脆",unlockWeek:2,phase:1,implemented:!0,caption:"只要加两根油条和薄脆，夜宵摊上你就是最有排面的崽。"},bingpijiu:{id:"bingpijiu",name:"冰镇大绿棒子啤酒",shortName:"冰啤酒",category:"drink",flavorTag:"冰爽杀口",primaryColor:"#269453",accentColor:"#F8F4E6",silhouetteHint:"翠绿修长玻璃酒瓶带冰珠，瓶口冒白色泡沫",unlockWeek:1,phase:1,implemented:!0,caption:"瓶身凝着水珠咔一声撬开盖，白天的烦恼全被气泡带走。"},ningmengcha:{id:"ningmengcha",name:"手打柠檬茶",shortName:"柠檬茶",category:"drink",flavorTag:"暴打解腻",primaryColor:"#F5D547",accentColor:"#48B8A8",silhouetteHint:"透明高杯插吸管，漂浮鲜黄柠檬片与晶莹冰块",unlockWeek:1,phase:1,implemented:!0,caption:"暴打三十下才出魂，撸完两把重油烧烤喝一口秒回血。"},bingfen:{id:"bingfen",name:"红糖冰粉",shortName:"红糖冰粉",category:"dessert",flavorTag:"冰凉甜润",primaryColor:"#A84D28",accentColor:"#FF758F",silhouetteHint:"白瓷圆碗盛琥珀红糖果冻，顶铺粉红山楂与葡萄干",unlockWeek:3,phase:1,implemented:!0,caption:"辣到嘶哈嘶哈时的救命稻草，一勺滑溜溜冰到心坎里。"}},Pd={tiebanyouyu:{id:"tiebanyouyu",name:"铁板鱿鱼",shortName:"铁板鱿鱼",category:"bbq",flavorTag:"脆弹酱爆",primaryColor:"#E86F68",accentColor:"#FFF0D6",silhouetteHint:"斜穿两根竹签的大片展开鱿鱼须，刷亮酱汁撒芝麻",unlockWeek:4,phase:2,implemented:!0,caption:"铁板一压滋滋冒白烟，鱿鱼须卷着甜辣酱香到十米外！"},langyatudou:{id:"langyatudou",name:"狼牙土豆",shortName:"狼牙土豆",category:"fried",flavorTag:"外糯里香",primaryColor:"#E5A93C",accentColor:"#C83E2B",silhouetteHint:"波浪锯齿条金黄土豆块盛在红底浅纸盒里，撒折耳根碎",unlockWeek:5,phase:2,implemented:!0,caption:"锯齿沟里裹满辣椒面和糖醋汁，端着纸碗边走边炫停不下来。"},kaoshenghao:{id:"kaoshenghao",name:"烤生蚝",shortName:"烤生蚝",category:"dish",flavorTag:"蒜蓉爆汁",primaryColor:"#8D99AE",accentColor:"#F4C95D",silhouetteHint:"不规则灰褐扇贝壳托起饱满乳白蚝肉与金黄蒜蓉粉丝",unlockWeek:6,phase:2,implemented:!0,caption:"炭火烤得原汤咕嘟冒泡，一勺金银蒜蓉倒下去直接封神！"},roujiamo:{id:"roujiamo",name:"肉夹馍",shortName:"肉夹馍",category:"staple",flavorTag:"酥脆卤香",primaryColor:"#D99B52",accentColor:"#7A3B1E",silhouetteHint:"虎背铁圈酥脆白吉馍横切开口，塞满肥瘦相间腊汁碎肉",unlockWeek:7,phase:2,implemented:!0,caption:"刚出炉的千层饼咔嚓掉渣，浇一勺老卤汤汁香迷糊了！"},kaodianfenchang:{id:"kaodianfenchang",name:"烤淀粉肠",shortName:"淀粉肠",category:"bbq",flavorTag:"开花焦脆",primaryColor:"#E0483E",accentColor:"#F7B538",silhouetteHint:"单根斜插竹签的红亮炸裂开花火腿肠，表面洒金黄辣椒面",unlockWeek:8,phase:2,implemented:!0,caption:"表皮炸成脆壳绽放成小花，撒上干碟孜然就是夜市顶流！"},guandongzhu:{id:"guandongzhu",name:"关东煮",shortName:"关东煮",category:"dish",flavorTag:"热汤鲜暖",primaryColor:"#C47F45",accentColor:"#7CC674",silhouetteHint:"暖褐手捧汤杯内露出竹签鱼丸、白萝卜块与海带结",unlockWeek:9,phase:2,implemented:!0,caption:"夜风一吹就想捧一杯热汤，甜辣酱配白萝卜暖到心窝里。"},suanmeitang:{id:"suanmeitang",name:"冰镇酸梅汤",shortName:"酸梅汤",category:"drink",flavorTag:"酸甜解辣",primaryColor:"#7A2853",accentColor:"#A7E8F2",silhouetteHint:"透明胖肚冰饮杯盛深紫红梅汤，顶漂冰块、山楂片与桂花",unlockWeek:10,phase:2,implemented:!0,caption:"乌梅山楂慢火熬出琥珀紫，嗦一口冰镇酸梅汤立马继续撸串！"}},Hm={...Ad,...Pd},Sn=[...ya.map(i=>Ad[i]),...Um.map(i=>Pd[i])];function ba(i){return Hm[i]}function qm(i){return Sn.filter(a=>a.unlockWeek===i)}const H="#3A2318",Vm="#FFFFFF",Ym=9.5,Gm=11.5,Zm={renderSilhouette:(i,a)=>r.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M13 87 L87 13",strokeWidth:a+3.2}),r.jsx("path",{d:"M26 62 L39 49 L49 59 L36 72 Z"}),r.jsx("path",{d:"M35 53 L47 41 L57 51 L45 63 Z"}),r.jsx("path",{d:"M44 43 L56 31 L67 42 L55 54 Z"}),r.jsx("path",{d:"M53 34 L64 23 L74 33 L63 44 Z"}),r.jsx("path",{d:"M62 24 L74 12 L84 22 L72 34 Z"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M13 87 L86 14",stroke:H,strokeWidth:"6.4"}),r.jsx("path",{d:"M13 87 L86 14",stroke:"#E4B879",strokeWidth:"3.2"}),r.jsx("path",{d:"M13 87 L21 79",stroke:"#8B5E34",strokeWidth:"3.2"}),r.jsx("path",{d:"M24 62 Q27 56 36 51 Q41 49 46 54 L49 59 Q46 66 37 72 Q30 74 26 68 Z",fill:"#A63F22",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M29 63 Q34 57 41 55",stroke:"#D96E42",strokeWidth:"2.2",fill:"none",opacity:"0.85"}),r.jsx("path",{d:"M33 68 Q39 65 44 60",stroke:"#6E2414",strokeWidth:"2",fill:"none",opacity:"0.7"}),r.jsx("path",{d:"M35 52 Q40 44 48 41 Q54 41 57 47 Q57 54 50 61 Q43 64 37 59 Z",fill:"#F6D092",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M40 50 Q45 45 51 45",stroke:"#FFF4D8",strokeWidth:"2.2",fill:"none"}),r.jsx("path",{d:"M43 58 Q49 56 53 51",stroke:"#C67B35",strokeWidth:"2",fill:"none",opacity:"0.75"}),r.jsx("path",{d:"M43 42 Q49 34 58 31 Q64 31 68 38 Q68 45 60 52 Q52 56 46 50 Z",fill:"#BA4826",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M49 41 Q55 35 62 35",stroke:"#E87A48",strokeWidth:"2.4",fill:"none",opacity:"0.85"}),r.jsx("path",{d:"M51 49 Q57 47 63 42",stroke:"#6D2212",strokeWidth:"2.1",fill:"none",opacity:"0.75"}),r.jsx("path",{d:"M54 32 Q59 25 66 23 Q72 24 75 30 Q74 37 67 42 Q60 44 55 38 Z",fill:"#E9A35B",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M58 30 Q64 26 69 27",stroke:"#FFE9BE",strokeWidth:"2",fill:"none"}),r.jsx("path",{d:"M59 38 Q66 37 70 32",stroke:"#9B3C1B",strokeWidth:"2",fill:"none",opacity:"0.7"}),r.jsx("path",{d:"M62 23 Q67 16 74 14 Q81 14 84 20 Q83 27 76 32 Q69 34 64 29 Z",fill:"#9F3B1F",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M67 21 Q72 17 78 18",stroke:"#DE6F3F",strokeWidth:"2.2",fill:"none"}),r.jsx("ellipse",{cx:"34",cy:"60",rx:"2.1",ry:"1.1",transform:"rotate(-30 34 60)",fill:"#F9C74F",stroke:H,strokeWidth:"0.9"}),r.jsx("ellipse",{cx:"44",cy:"54",rx:"2",ry:"1",transform:"rotate(20 44 54)",fill:"#F9C74F",stroke:H,strokeWidth:"0.9"}),r.jsx("ellipse",{cx:"56",cy:"44",rx:"2.2",ry:"1.1",transform:"rotate(-40 56 44)",fill:"#F9C74F",stroke:H,strokeWidth:"0.9"}),r.jsx("ellipse",{cx:"66",cy:"31",rx:"2",ry:"1",transform:"rotate(35 66 31)",fill:"#F9C74F",stroke:H,strokeWidth:"0.9"}),r.jsx("ellipse",{cx:"73",cy:"23",rx:"2",ry:"1",transform:"rotate(-15 73 23)",fill:"#F9C74F",stroke:H,strokeWidth:"0.9"}),r.jsx("circle",{cx:"40",cy:"64",r:"1.7",fill:"#F03E2E"}),r.jsx("circle",{cx:"52",cy:"37",r:"1.8",fill:"#F03E2E"}),r.jsx("circle",{cx:"62",cy:"46",r:"1.5",fill:"#F03E2E"}),r.jsx("circle",{cx:"77",cy:"26",r:"1.6",fill:"#F03E2E"}),r.jsx("circle",{cx:"48",cy:"47",r:"1.3",fill:"#FFF7E2"}),r.jsx("circle",{cx:"59",cy:"41",r:"1.3",fill:"#FFF7E2"}),r.jsx("circle",{cx:"69",cy:"20",r:"1.3",fill:"#FFF7E2"})]})},Km={renderSilhouette:(i,a)=>r.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M22 86 L79 14",strokeWidth:a+3.2}),r.jsx("path",{d:"M25 66 C20 56 31 44 37 47 C36 37 45 27 52 31 C52 21 63 14 70 21 C76 26 73 36 67 39 C68 48 59 57 52 55 C52 64 41 73 33 70 Z"}),r.jsx("ellipse",{cx:"49",cy:"47",rx:"15",ry:"26",transform:"rotate(38 49 47)"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M20 88 L81 12",stroke:H,strokeWidth:"6.4"}),r.jsx("path",{d:"M20 88 L81 12",stroke:"#E5B97B",strokeWidth:"3.2"}),r.jsxs("g",{transform:"rotate(38 50 48)",children:[r.jsx("rect",{x:"36",y:"22",width:"28",height:"50",rx:"12",fill:"#9E3B14",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M35 28 Q50 18 65 25 Q68 31 63 35 Q49 29 35 36 Q31 32 35 28 Z",fill:"#E58B20",stroke:H,strokeWidth:"2.6"}),r.jsx("path",{d:"M40 27 Q51 22 60 27",stroke:"#FFD175",strokeWidth:"2.2",fill:"none"}),r.jsx("path",{d:"M34 38 Q50 28 66 36 Q69 42 63 46 Q49 39 35 46 Q30 42 34 38 Z",fill:"#D46C16",stroke:H,strokeWidth:"2.6"}),r.jsx("path",{d:"M39 37 Q50 32 61 37",stroke:"#FFC45E",strokeWidth:"2.2",fill:"none"}),r.jsx("path",{d:"M34 48 Q50 38 66 46 Q69 52 63 56 Q49 49 35 56 Q30 52 34 48 Z",fill:"#E88F22",stroke:H,strokeWidth:"2.6"}),r.jsx("path",{d:"M39 47 Q50 42 61 47",stroke:"#FFD983",strokeWidth:"2.2",fill:"none"}),r.jsx("path",{d:"M34 58 Q50 48 66 56 Q69 62 63 66 Q49 59 35 66 Q30 62 34 58 Z",fill:"#CE6114",stroke:H,strokeWidth:"2.6"}),r.jsx("path",{d:"M39 57 Q50 52 61 57",stroke:"#FFB954",strokeWidth:"2.1",fill:"none"}),r.jsx("path",{d:"M36 67 Q50 59 64 66 Q65 72 58 75 Q46 76 38 72 Z",fill:"#DF7A1B",stroke:H,strokeWidth:"2.6"}),r.jsx("path",{d:"M44 26 Q47 32 45 36",stroke:"#C82F1D",strokeWidth:"2.2",fill:"none",opacity:"0.8"}),r.jsx("path",{d:"M56 38 Q59 45 56 50",stroke:"#C82F1D",strokeWidth:"2.2",fill:"none",opacity:"0.8"}),r.jsx("path",{d:"M43 52 Q46 58 44 63",stroke:"#C82F1D",strokeWidth:"2.2",fill:"none",opacity:"0.8"}),r.jsx("ellipse",{cx:"47",cy:"27",rx:"1.6",ry:"0.9",fill:"#FFF7E2"}),r.jsx("ellipse",{cx:"56",cy:"36",rx:"1.6",ry:"0.9",fill:"#FFF7E2"}),r.jsx("ellipse",{cx:"43",cy:"46",rx:"1.6",ry:"0.9",fill:"#FFF7E2"}),r.jsx("ellipse",{cx:"54",cy:"56",rx:"1.6",ry:"0.9",fill:"#FFF7E2"}),r.jsx("ellipse",{cx:"48",cy:"67",rx:"1.5",ry:"0.9",fill:"#FFF7E2"}),r.jsx("circle",{cx:"58",cy:"47",r:"1.7",fill:"#5CB85C"}),r.jsx("circle",{cx:"42",cy:"36",r:"1.5",fill:"#5CB85C"}),r.jsx("circle",{cx:"53",cy:"64",r:"1.5",fill:"#5CB85C"})]}),r.jsx("circle",{cx:"77",cy:"17",r:"1.4",fill:"#FFF4DC",opacity:"0.8"})]})},Xm={renderSilhouette:(i,a)=>r.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("ellipse",{cx:"50",cy:"57",rx:"37",ry:"30"}),r.jsx("path",{d:"M18 32 C12 20 26 11 36 22 C40 27 36 36 29 37 Z"}),r.jsx("path",{d:"M82 32 C88 20 74 11 64 22 C60 27 64 36 71 37 Z"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("ellipse",{cx:"50",cy:"57",rx:"37",ry:"29",fill:"#EDF6F5",stroke:H,strokeWidth:"3"}),r.jsx("ellipse",{cx:"50",cy:"56",rx:"30",ry:"22.5",fill:"#D5ECEA",stroke:"#7BA6A3",strokeWidth:"1.6"}),r.jsx("ellipse",{cx:"50",cy:"58",rx:"22",ry:"15",fill:"#E96B3D",opacity:"0.28"}),r.jsx("circle",{cx:"24",cy:"60",r:"4.5",fill:"#5CC45A",stroke:H,strokeWidth:"1.6"}),r.jsx("circle",{cx:"77",cy:"62",r:"4.2",fill:"#5CC45A",stroke:H,strokeWidth:"1.6"}),r.jsx("circle",{cx:"30",cy:"67",r:"3.2",fill:"#46A845",stroke:H,strokeWidth:"1.3"}),r.jsxs("g",{stroke:H,strokeWidth:"4.2",fill:"none",children:[r.jsx("path",{d:"M35 49 L23 51"}),r.jsx("path",{d:"M34 56 L22 60"}),r.jsx("path",{d:"M36 63 L26 69"}),r.jsx("path",{d:"M65 49 L77 51"}),r.jsx("path",{d:"M66 56 L78 60"}),r.jsx("path",{d:"M64 63 L74 69"})]}),r.jsxs("g",{stroke:"#E33A28",strokeWidth:"2",fill:"none",children:[r.jsx("path",{d:"M35 49 L23 51"}),r.jsx("path",{d:"M34 56 L22 60"}),r.jsx("path",{d:"M36 63 L26 69"}),r.jsx("path",{d:"M65 49 L77 51"}),r.jsx("path",{d:"M66 56 L78 60"}),r.jsx("path",{d:"M64 63 L74 69"})]}),r.jsx("path",{d:"M39 42 L31 35",stroke:H,strokeWidth:"7"}),r.jsx("path",{d:"M39 42 L31 35",stroke:"#DF2E22",strokeWidth:"3.6"}),r.jsx("path",{d:"M61 42 L69 35",stroke:H,strokeWidth:"7"}),r.jsx("path",{d:"M61 42 L69 35",stroke:"#DF2E22",strokeWidth:"3.6"}),r.jsx("path",{d:"M32 37 C22 39 14 29 18 20 C20 15 26 15 29 21 L26 27 L33 23 C37 26 37 33 32 37 Z",fill:"#E02B1F",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M21 24 Q22 20 25 21",stroke:"#FFAA66",strokeWidth:"2",fill:"none"}),r.jsx("path",{d:"M68 37 C78 39 86 29 82 20 C80 15 74 15 71 21 L74 27 L67 23 C63 26 63 33 68 37 Z",fill:"#E02B1F",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M79 24 Q78 20 75 21",stroke:"#FFAA66",strokeWidth:"2",fill:"none"}),r.jsx("path",{d:"M45 33 Q36 22 29 14",stroke:H,strokeWidth:"2.2",fill:"none"}),r.jsx("path",{d:"M55 33 Q64 22 71 14",stroke:H,strokeWidth:"2.2",fill:"none"}),r.jsx("ellipse",{cx:"42",cy:"76",rx:"6.5",ry:"4.5",transform:"rotate(-24 42 76)",fill:"#C62218",stroke:H,strokeWidth:"2.4"}),r.jsx("ellipse",{cx:"58",cy:"76",rx:"6.5",ry:"4.5",transform:"rotate(24 58 76)",fill:"#C62218",stroke:H,strokeWidth:"2.4"}),r.jsx("ellipse",{cx:"50",cy:"78",rx:"6",ry:"5",fill:"#DF2B20",stroke:H,strokeWidth:"2.4"}),r.jsx("rect",{x:"38",y:"64",width:"24",height:"10",rx:"5",fill:"#D1261C",stroke:H,strokeWidth:"2.6"}),r.jsx("rect",{x:"36",y:"56",width:"28",height:"10.5",rx:"5",fill:"#DF2B20",stroke:H,strokeWidth:"2.6"}),r.jsx("rect",{x:"35",y:"48",width:"30",height:"10.5",rx:"5",fill:"#EC392A",stroke:H,strokeWidth:"2.6"}),r.jsx("path",{d:"M36 52 C34 38 40 29 50 28 C60 29 66 38 64 52 Q50 56 36 52 Z",fill:"#E52D21",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M42 36 Q47 32 53 34",stroke:"#FFA564",strokeWidth:"2.6",fill:"none"}),r.jsx("path",{d:"M41 53 Q50 51 58 53",stroke:"#FF8D4F",strokeWidth:"1.9",fill:"none",opacity:"0.85"}),r.jsx("path",{d:"M42 61 Q50 59 57 61",stroke:"#FF8D4F",strokeWidth:"1.8",fill:"none",opacity:"0.8"}),r.jsx("circle",{cx:"43.5",cy:"34",r:"2.6",fill:H}),r.jsx("circle",{cx:"56.5",cy:"34",r:"2.6",fill:H}),r.jsx("circle",{cx:"42.7",cy:"33.2",r:"0.9",fill:"#FFFFFF"}),r.jsx("circle",{cx:"55.7",cy:"33.2",r:"0.9",fill:"#FFFFFF"}),r.jsx("circle",{cx:"24",cy:"48",r:"2",fill:"#FFF080",opacity:"0.9"}),r.jsx("circle",{cx:"76",cy:"49",r:"1.8",fill:"#FFF080",opacity:"0.9"})]})},Jm={renderSilhouette:(i,a)=>r.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M16 37 C16 20 33 14 44 21 C54 11 72 15 74 28 C84 27 87 38 78 44 L22 44 Z"}),r.jsx("path",{d:"M13 38 L87 38 L58 84 Q50 90 42 84 Z"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M17 42 C14 31 24 22 33 27 C36 16 52 15 57 25 C67 18 82 26 78 40 Z",fill:"#66C452",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M27 36 Q32 28 38 26 M48 33 Q52 24 59 24 M65 36 Q68 30 72 30",stroke:"#A8EC8D",strokeWidth:"2.1",fill:"none"}),r.jsx("path",{d:"M31 39 L38 23 L66 25 L68 41 Z",fill:"#F69F2C",stroke:H,strokeWidth:"2.6"}),r.jsx("path",{d:"M40 28 L61 29 M41 34 L59 35",stroke:"#FFE394",strokeWidth:"2",opacity:"0.85"}),r.jsx("path",{d:"M39 39 Q50 32 62 39",stroke:"#7A3617",strokeWidth:"4.5",fill:"none"}),r.jsx("path",{d:"M14 39 L53 45 L46 84 Q42 85 38 80 Z",fill:"#DCAB5C",stroke:H,strokeWidth:"3"}),r.jsx("path",{d:"M86 39 L28 45 L42 83 Q50 88 57 82 Z",fill:"#EDD08C",stroke:H,strokeWidth:"3"}),r.jsx("path",{d:"M48 48 Q62 47 71 54 Q63 63 51 60 Z",fill:"#F9DB6D",opacity:"0.8"}),r.jsx("path",{d:"M38 56 Q48 64 56 68 Q46 72 41 66 Z",fill:"#F7CF55",opacity:"0.7"}),r.jsx("path",{d:"M41 48 L74 44",stroke:"#FFF4D2",strokeWidth:"2.2",opacity:"0.75"}),r.jsx("circle",{cx:"48",cy:"52",r:"1.4",fill:H}),r.jsx("circle",{cx:"62",cy:"51",r:"1.4",fill:H}),r.jsx("circle",{cx:"56",cy:"59",r:"1.4",fill:H}),r.jsx("circle",{cx:"46",cy:"65",r:"1.4",fill:H}),r.jsx("circle",{cx:"52",cy:"73",r:"1.3",fill:H}),r.jsx("circle",{cx:"66",cy:"46",r:"1.2",fill:H}),r.jsx("rect",{x:"52",y:"54",width:"4.2",height:"2.2",rx:"1",transform:"rotate(-18 54 55)",fill:"#52BA59",stroke:H,strokeWidth:"0.7"}),r.jsx("rect",{x:"61",y:"57",width:"3.8",height:"2",rx:"1",transform:"rotate(24 63 58)",fill:"#52BA59",stroke:H,strokeWidth:"0.7"}),r.jsx("rect",{x:"44",y:"60",width:"3.8",height:"2",rx:"1",transform:"rotate(-28 46 61)",fill:"#52BA59",stroke:H,strokeWidth:"0.7"}),r.jsx("path",{d:"M36 69 Q50 74 64 69 L57 82 Q50 88 43 82 Z",fill:"#FFF8EC",stroke:H,strokeWidth:"2.5"}),r.jsx("path",{d:"M40 75 Q50 79 60 75",stroke:"#E05D44",strokeWidth:"2.2",fill:"none"})]})},e0={renderSilhouette:(i,a)=>r.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("circle",{cx:"50",cy:"14",r:"9"}),r.jsx("circle",{cx:"43",cy:"19",r:"5"}),r.jsx("circle",{cx:"57",cy:"20",r:"5.5"}),r.jsx("rect",{x:"43",y:"18",width:"14",height:"22",rx:"4"}),r.jsx("path",{d:"M43 35 Q31 41 31 53 L31 82 Q31 89 50 89 Q69 89 69 82 L69 53 Q69 41 57 35 Z"})]}),renderArtwork:({uid:i})=>{const a=`beer-glass-${i}`;return r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:a,x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[r.jsx("stop",{offset:"0%",stopColor:"#147A3E"}),r.jsx("stop",{offset:"32%",stopColor:"#26AD5F"}),r.jsx("stop",{offset:"72%",stopColor:"#1D934E"}),r.jsx("stop",{offset:"100%",stopColor:"#0E5E2E"})]})}),r.jsx("path",{d:"M44 19 L56 19 L56 34 Q68 41 68 53 L68 82 Q68 89 50 89 Q32 89 32 82 L32 53 Q32 41 44 34 Z",fill:`url(#${a})`,stroke:H,strokeWidth:"3"}),r.jsx("rect",{x:"43.5",y:"25",width:"13",height:"6",rx:"1.5",fill:"#F2CA52",stroke:H,strokeWidth:"2"}),r.jsx("path",{d:"M38 50 L38 80",stroke:"#9EF2B8",strokeWidth:"3.6",opacity:"0.65"}),r.jsx("path",{d:"M47 22 L47 33",stroke:"#9EF2B8",strokeWidth:"2",opacity:"0.6"}),r.jsx("rect",{x:"33.5",y:"53",width:"33",height:"24",rx:"4",fill:"#FFF8E6",stroke:H,strokeWidth:"2.4"}),r.jsx("rect",{x:"35",y:"55",width:"30",height:"7",rx:"2",fill:"#D9362B"}),r.jsx("circle",{cx:"50",cy:"68.5",r:"5.5",fill:"#F5C33B",stroke:H,strokeWidth:"1.5"}),r.jsx("path",{d:"M50 64.8 L51.1 67.3 L53.8 67.5 L51.7 69.3 L52.3 71.9 L50 70.5 L47.7 71.9 L48.3 69.3 L46.2 67.5 L48.9 67.3 Z",fill:"#D9362B"}),r.jsx("path",{d:"M37 68.5 L42.5 68.5 M57.5 68.5 L63 68.5",stroke:"#1E9B52",strokeWidth:"2"}),r.jsx("path",{d:"M41 21 C38 17 41 11 46 12 C47 7 55 7 57 12 C62 12 63 19 59 22 C58 28 54 27 52 24 C49 28 45 27 45 22 Z",fill:"#FFFDF6",stroke:H,strokeWidth:"2.5"}),r.jsx("circle",{cx:"48",cy:"14",r:"1.8",fill:"#E3F2EC"}),r.jsx("circle",{cx:"54",cy:"16",r:"1.5",fill:"#E3F2EC"}),r.jsx("circle",{cx:"63",cy:"11",r:"2.2",fill:"#FFFDF6",stroke:H,strokeWidth:"1.3"}),r.jsx("circle",{cx:"62",cy:"48",r:"2.2",fill:"#C9F7E4",stroke:"#116938",strokeWidth:"1.1"}),r.jsx("circle",{cx:"38",cy:"44",r:"1.7",fill:"#C9F7E4",stroke:"#116938",strokeWidth:"1"}),r.jsx("circle",{cx:"61",cy:"81",r:"1.9",fill:"#C9F7E4",stroke:"#116938",strokeWidth:"1"})]})}},t0={renderSilhouette:(i,a)=>r.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M53 33 L68 11",strokeWidth:a+4}),r.jsx("rect",{x:"24",y:"29",width:"52",height:"10",rx:"5"}),r.jsx("path",{d:"M27 36 L73 36 L65 86 Q50 90 35 86 Z"})]}),renderArtwork:({uid:i})=>{const a=`lemon-tea-${i}`;return r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:a,x1:"0%",y1:"0%",x2:"0%",y2:"100%",children:[r.jsx("stop",{offset:"0%",stopColor:"#FFE657"}),r.jsx("stop",{offset:"55%",stopColor:"#F5B42F"}),r.jsx("stop",{offset:"100%",stopColor:"#D67C22"})]})}),r.jsx("path",{d:"M53 34 L69 11",stroke:H,strokeWidth:"9.5"}),r.jsx("path",{d:"M53 34 L69 11",stroke:"#36C2AD",strokeWidth:"5.2"}),r.jsx("path",{d:"M55 29 L67 13",stroke:"#9DF0E2",strokeWidth:"1.7",opacity:"0.85"}),r.jsx("path",{d:"M52 38 L44 80",stroke:"#289A88",strokeWidth:"4.2",opacity:"0.35"}),r.jsx("path",{d:"M27 37 L73 37 L65 86 Q50 90 35 86 Z",fill:"#FFFDF2",stroke:H,strokeWidth:"3"}),r.jsx("path",{d:"M29 44 Q50 40 71 44 L64 84 Q50 88 36 84 Z",fill:`url(#${a})`}),r.jsx("path",{d:"M31 44 Q50 41 69 44",stroke:"#FFF9CC",strokeWidth:"2.4",fill:"none"}),r.jsxs("g",{opacity:"0.88",children:[r.jsx("rect",{x:"33",y:"48",width:"13",height:"12",rx:"2.5",transform:"rotate(-14 39 54)",fill:"#E6FBFF",stroke:"#75BFC9",strokeWidth:"1.4"}),r.jsx("rect",{x:"52",y:"49",width:"12",height:"11",rx:"2.5",transform:"rotate(16 58 54)",fill:"#E6FBFF",stroke:"#75BFC9",strokeWidth:"1.4"}),r.jsx("rect",{x:"42",y:"65",width:"12",height:"11",rx:"2.5",transform:"rotate(-8 48 70)",fill:"#D9F6FC",stroke:"#75BFC9",strokeWidth:"1.3"})]}),r.jsxs("g",{transform:"rotate(-18 44 63)",children:[r.jsx("circle",{cx:"44",cy:"63",r:"10.5",fill:"#FDE047",stroke:H,strokeWidth:"2"}),r.jsx("circle",{cx:"44",cy:"63",r:"8",fill:"#FFF2A6"}),r.jsx("path",{d:"M44 55 L44 71 M36 63 L52 63 M38.5 57.5 L49.5 68.5 M49.5 57.5 L38.5 68.5",stroke:"#F4BD26",strokeWidth:"1.5"})]}),r.jsxs("g",{transform:"rotate(24 58 72)",children:[r.jsx("circle",{cx:"58",cy:"72",r:"8.2",fill:"#5CC45A",stroke:H,strokeWidth:"1.9"}),r.jsx("circle",{cx:"58",cy:"72",r:"6",fill:"#C9F2A8"}),r.jsx("path",{d:"M58 66 L58 78 M52 72 L64 72",stroke:"#5CC45A",strokeWidth:"1.3"})]}),r.jsx("path",{d:"M32 45 L37 79",stroke:"#FFFFFF",strokeWidth:"3",opacity:"0.6"}),r.jsx("rect",{x:"23.5",y:"30",width:"53",height:"9",rx:"4.5",fill:"#FFFDF5",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M28 33 L72 33",stroke:"#E0F7F4",strokeWidth:"2",opacity:"0.8"}),r.jsx("path",{d:"M39 30 Q33 21 43 22 Q46 27 39 30 Z",fill:"#46C96E",stroke:H,strokeWidth:"1.8"})]})}},n0={renderSilhouette:(i,a)=>r.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M62 42 L81 18",strokeWidth:a+3}),r.jsx("ellipse",{cx:"50",cy:"40",rx:"33",ry:"15"}),r.jsx("path",{d:"M13 43 C13 73 27 83 37 84 L37 88 L63 88 L63 84 C73 83 87 73 87 43 Z"})]}),renderArtwork:({uid:i})=>{const a=`bingfen-jelly-${i}`;return r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("defs",{children:r.jsxs("radialGradient",{id:a,cx:"42%",cy:"38%",r:"65%",children:[r.jsx("stop",{offset:"0%",stopColor:"#E69A52"}),r.jsx("stop",{offset:"60%",stopColor:"#B85626"}),r.jsx("stop",{offset:"100%",stopColor:"#7D2F14"})]})}),r.jsx("path",{d:"M61 42 L81 18",stroke:H,strokeWidth:"7.8"}),r.jsx("path",{d:"M61 42 L81 18",stroke:"#E8EEF2",strokeWidth:"3.8"}),r.jsx("circle",{cx:"81",cy:"18",r:"2.6",fill:"#FFFFFF",stroke:H,strokeWidth:"1.5"}),r.jsx("ellipse",{cx:"50",cy:"43",rx:"36",ry:"14",fill:"#FFF8EE",stroke:H,strokeWidth:"3"}),r.jsx("ellipse",{cx:"50",cy:"43",rx:"31",ry:"10.8",fill:`url(#${a})`,stroke:H,strokeWidth:"2"}),r.jsx("rect",{x:"27",y:"34",width:"14",height:"10",rx:"3",transform:"rotate(-12 34 39)",fill:"#F7C78C",opacity:"0.72",stroke:"#8F3F1B",strokeWidth:"1.2"}),r.jsx("rect",{x:"44",y:"30",width:"15",height:"11",rx:"3.5",transform:"rotate(8 51 35)",fill:"#FCDAB0",opacity:"0.78",stroke:"#8F3F1B",strokeWidth:"1.2"}),r.jsx("rect",{x:"57",y:"35",width:"13",height:"10",rx:"3",transform:"rotate(15 63 40)",fill:"#F2B979",opacity:"0.7",stroke:"#8F3F1B",strokeWidth:"1.2"}),r.jsx("circle",{cx:"38",cy:"39",r:"3.4",fill:"#FF6E8E",stroke:H,strokeWidth:"1.3"}),r.jsx("circle",{cx:"51",cy:"43",r:"3.2",fill:"#FF6E8E",stroke:H,strokeWidth:"1.3"}),r.jsx("circle",{cx:"62",cy:"41",r:"2.8",fill:"#FF8AA4",stroke:H,strokeWidth:"1.2"}),r.jsx("circle",{cx:"44",cy:"34",r:"3.1",fill:"#FFFDF6",stroke:H,strokeWidth:"1.3"}),r.jsx("circle",{cx:"56",cy:"33",r:"3",fill:"#FFFDF6",stroke:H,strokeWidth:"1.3"}),r.jsx("ellipse",{cx:"33",cy:"44",rx:"2.6",ry:"1.8",transform:"rotate(-20 33 44)",fill:"#582C4D"}),r.jsx("ellipse",{cx:"67",cy:"45",rx:"2.5",ry:"1.7",transform:"rotate(18 67 45)",fill:"#582C4D"}),r.jsx("circle",{cx:"47",cy:"38",r:"1.3",fill:"#FFF6DC"}),r.jsx("circle",{cx:"58",cy:"39",r:"1.3",fill:"#FFF6DC"}),r.jsx("circle",{cx:"41",cy:"45",r:"1.3",fill:"#FFF6DC"}),r.jsx("path",{d:"M14 43 Q50 57 86 43 C86 73 72 82 62 83 L38 83 C28 82 14 73 14 43 Z",fill:"#FFFBF2",stroke:H,strokeWidth:"3"}),r.jsx("rect",{x:"36",y:"81",width:"28",height:"7",rx:"3",fill:"#EFE4D2",stroke:H,strokeWidth:"2.6"}),r.jsx("path",{d:"M17 57 Q50 69 83 57",fill:"none",stroke:"#FF758F",strokeWidth:"3.2"}),r.jsx("path",{d:"M21 66 Q50 75 79 66",fill:"none",stroke:"#F4A261",strokeWidth:"2.2",strokeDasharray:"4 3"}),r.jsx("path",{d:"M23 51 C24 62 28 70 34 74",stroke:"#FFFFFF",strokeWidth:"3.5",fill:"none",opacity:"0.9"})]})}},r0={renderSilhouette:(i,a)=>r.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("rect",{x:"20",y:"24",width:"28",height:"24",rx:"5",transform:"rotate(-8 34 36)"}),r.jsx("rect",{x:"49",y:"22",width:"29",height:"24",rx:"5",transform:"rotate(7 63 34)"}),r.jsx("rect",{x:"34",y:"34",width:"32",height:"26",rx:"5"}),r.jsx("path",{d:"M12 49 L88 49 L77 83 Q50 88 23 83 Z"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M14 50 Q50 43 86 50 L84 57 Q50 63 16 57 Z",fill:"#D6B28B",stroke:H,strokeWidth:"2.8"}),r.jsxs("g",{transform:"rotate(-9 34 36)",children:[r.jsx("rect",{x:"20",y:"25",width:"27",height:"23",rx:"4.5",fill:"#2E2933",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M23 30 L43 30",stroke:"#5A5263",strokeWidth:"2.6",opacity:"0.8"}),r.jsx("circle",{cx:"28",cy:"36",r:"1.8",fill:"#1E1A22"}),r.jsx("circle",{cx:"38",cy:"40",r:"1.4",fill:"#1E1A22"}),r.jsx("path",{d:"M26 27 Q34 32 41 28 Q39 36 33 35 Q28 36 26 27 Z",fill:"#F03D2E",stroke:H,strokeWidth:"1.2"})]}),r.jsxs("g",{transform:"rotate(8 64 35)",children:[r.jsx("rect",{x:"51",y:"23",width:"27",height:"23",rx:"4.5",fill:"#393240",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M54 28 L74 28",stroke:"#685F73",strokeWidth:"2.4",opacity:"0.8"}),r.jsx("circle",{cx:"70",cy:"36",r:"1.8",fill:"#211C26"}),r.jsx("circle",{cx:"59",cy:"40",r:"1.4",fill:"#211C26"}),r.jsx("path",{d:"M57 25 Q64 32 72 27 Q70 34 64 34 Q59 34 57 25 Z",fill:"#F03D2E",stroke:H,strokeWidth:"1.2"})]}),r.jsx("rect",{x:"33",y:"34",width:"34",height:"26",rx:"5",fill:"#2B2530",stroke:H,strokeWidth:"2.9"}),r.jsx("path",{d:"M36 39 L63 39",stroke:"#594F63",strokeWidth:"2.8",opacity:"0.8"}),r.jsx("ellipse",{cx:"50",cy:"41",rx:"11",ry:"4.8",fill:"#F24333",stroke:H,strokeWidth:"1.5"}),r.jsx("path",{d:"M44 45 L46 53 M54 45 L53 51",stroke:"#F24333",strokeWidth:"2.8",opacity:"0.95"}),r.jsx("circle",{cx:"47",cy:"40",r:"1.7",fill:"#FFE6B5"}),r.jsx("circle",{cx:"54",cy:"42",r:"1.4",fill:"#FFE6B5"}),r.jsx("rect",{x:"39",y:"37",width:"4.2",height:"2.4",rx:"1",transform:"rotate(-22 41 38)",fill:"#62D45E",stroke:H,strokeWidth:"0.9"}),r.jsx("rect",{x:"55",y:"35",width:"4.5",height:"2.4",rx:"1",transform:"rotate(18 57 36)",fill:"#62D45E",stroke:H,strokeWidth:"0.9"}),r.jsx("rect",{x:"28",y:"31",width:"3.8",height:"2.2",rx:"1",transform:"rotate(25 30 32)",fill:"#62D45E",stroke:H,strokeWidth:"0.8"}),r.jsx("rect",{x:"64",y:"29",width:"3.8",height:"2.2",rx:"1",transform:"rotate(-15 66 30)",fill:"#62D45E",stroke:H,strokeWidth:"0.8"}),r.jsx("circle",{cx:"49",cy:"39",r:"1.7",fill:"#FFF2C2"}),r.jsx("circle",{cx:"51",cy:"45",r:"1.4",fill:"#FFF2C2"}),r.jsx("path",{d:"M13 51 Q50 58 87 51 L76 82 Q50 88 24 82 Z",fill:"#F3E5CE",stroke:H,strokeWidth:"3"}),r.jsx("path",{d:"M18 65 Q50 71 82 65 L79 74 Q50 80 21 74 Z",fill:"#E94E3D",stroke:H,strokeWidth:"1.6"}),r.jsx("path",{d:"M18 55 Q48 61 78 55",stroke:"#FFFFFF",strokeWidth:"2.2",fill:"none",opacity:"0.7"}),r.jsx("path",{d:"M24 81 Q50 86 76 81",stroke:"#C5AA87",strokeWidth:"2",fill:"none",opacity:"0.6"})]})},o0={renderSilhouette:(i,a)=>r.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M62 43 L86 15",strokeWidth:a+2}),r.jsx("rect",{x:"11",y:"39",width:"76",height:"39",rx:"10"}),r.jsx("rect",{x:"16",y:"31",width:"60",height:"22",rx:"10"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M62 44 L86 15",stroke:H,strokeWidth:"6"}),r.jsx("path",{d:"M62 44 L86 15",stroke:"#E5BA7A",strokeWidth:"3"}),r.jsx("path",{d:"M84 18 L89 12",stroke:H,strokeWidth:"2.2"}),r.jsx("path",{d:"M11 45 L87 45 L83 74 Q82 79 75 79 L23 79 Q16 79 15 74 Z",fill:"#FFF7E8",stroke:H,strokeWidth:"3"}),r.jsx("path",{d:"M15 58 L83 58 L81 73 Q80 76 74 76 L24 76 Q18 76 17 73 Z",fill:"#E9DEC8"}),r.jsx("rect",{x:"16",y:"33",width:"21",height:"27",rx:"6",fill:"#F7C948",stroke:H,strokeWidth:"2.8"}),r.jsx("ellipse",{cx:"26.5",cy:"48",rx:"7.2",ry:"5.5",fill:"#F09A3E",stroke:H,strokeWidth:"2"}),r.jsx("ellipse",{cx:"26.5",cy:"48",rx:"3.8",ry:"2.8",fill:"#E85A4F"}),r.jsx("circle",{cx:"24",cy:"47",r:"1.2",fill:"#FFF7E2"}),r.jsx("rect",{x:"37",y:"31",width:"22",height:"29",rx:"6",fill:"#F9D056",stroke:H,strokeWidth:"2.8"}),r.jsx("ellipse",{cx:"48",cy:"47",rx:"7.5",ry:"5.8",fill:"#F09A3E",stroke:H,strokeWidth:"2"}),r.jsx("ellipse",{cx:"48",cy:"47",rx:"4",ry:"3",fill:"#E85A4F"}),r.jsx("circle",{cx:"46",cy:"46",r:"1.2",fill:"#FFF7E2"}),r.jsx("rect",{x:"59",y:"33",width:"21",height:"27",rx:"6",fill:"#F4C240",stroke:H,strokeWidth:"2.8"}),r.jsx("ellipse",{cx:"69.5",cy:"48",rx:"7.2",ry:"5.5",fill:"#F09A3E",stroke:H,strokeWidth:"2"}),r.jsx("ellipse",{cx:"69.5",cy:"48",rx:"3.8",ry:"2.8",fill:"#E85A4F"}),r.jsx("circle",{cx:"67",cy:"47",r:"1.2",fill:"#FFF7E2"}),r.jsx("path",{d:"M19 37 Q26 42 32 36 Q39 32 45 38 Q52 43 59 37 Q66 32 75 38",fill:"none",stroke:"#C84628",strokeWidth:"3.2"}),r.jsx("path",{d:"M22 35 Q28 33 34 35 M43 34 Q49 32 54 34",fill:"none",stroke:"#FFF4BF",strokeWidth:"2"}),r.jsx("rect",{x:"23",y:"36",width:"4",height:"2.2",rx:"1",transform:"rotate(-18 25 37)",fill:"#52BA59",stroke:H,strokeWidth:"0.8"}),r.jsx("rect",{x:"46",y:"34",width:"4.4",height:"2.3",rx:"1",transform:"rotate(20 48 35)",fill:"#52BA59",stroke:H,strokeWidth:"0.8"}),r.jsx("rect",{x:"67",y:"36",width:"4",height:"2.2",rx:"1",transform:"rotate(-25 69 37)",fill:"#52BA59",stroke:H,strokeWidth:"0.8"}),r.jsx("circle",{cx:"32",cy:"41",r:"1.2",fill:H}),r.jsx("circle",{cx:"54",cy:"40",r:"1.2",fill:H}),r.jsx("circle",{cx:"72",cy:"42",r:"1.2",fill:H}),r.jsx("path",{d:"M22 68 L76 68",stroke:"#E06D53",strokeWidth:"2.4",opacity:"0.7"}),r.jsx("path",{d:"M35 64 L63 64",stroke:"#E06D53",strokeWidth:"2",opacity:"0.45"})]})},i0={renderSilhouette:(i,a)=>r.jsxs("g",{fill:i,stroke:i,strokeWidth:a,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("rect",{x:"20",y:"21",width:"13",height:"36",rx:"6",transform:"rotate(-24 26 39)"}),r.jsx("rect",{x:"33",y:"13",width:"13",height:"38",rx:"6",transform:"rotate(-10 39 32)"}),r.jsx("rect",{x:"45",y:"11",width:"13",height:"40",rx:"6",transform:"rotate(3 51 31)"}),r.jsx("rect",{x:"57",y:"15",width:"13",height:"38",rx:"6",transform:"rotate(14 63 34)"}),r.jsx("rect",{x:"67",y:"24",width:"13",height:"34",rx:"6",transform:"rotate(28 73 41)"}),r.jsx("path",{d:"M21 44 L79 44 L74 86 Q50 90 26 86 Z"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M22 44 L78 44 L74 56 L26 56 Z",fill:"#8C592C",stroke:H,strokeWidth:"2.6"}),r.jsxs("g",{transform:"rotate(-24 28 40)",children:[r.jsx("rect",{x:"22",y:"19",width:"12.5",height:"36",rx:"5.8",fill:"#E8A234",stroke:H,strokeWidth:"2.7"}),r.jsx("path",{d:"M26 24 L26 42",stroke:"#FFE082",strokeWidth:"2.2"}),r.jsx("circle",{cx:"30",cy:"30",r:"1.2",fill:"#C96F1A"})]}),r.jsxs("g",{transform:"rotate(27 72 41)",children:[r.jsx("rect",{x:"66",y:"22",width:"12.5",height:"35",rx:"5.8",fill:"#E49B2F",stroke:H,strokeWidth:"2.7"}),r.jsx("path",{d:"M70 27 L70 43",stroke:"#FFE082",strokeWidth:"2.2"}),r.jsx("circle",{cx:"74",cy:"34",r:"1.2",fill:"#C96F1A"})]}),r.jsxs("g",{transform:"rotate(-10 39 33)",children:[r.jsx("rect",{x:"33",y:"14",width:"13",height:"38",rx:"6",fill:"#F4BA3C",stroke:H,strokeWidth:"2.7"}),r.jsx("path",{d:"M37 20 L37 39",stroke:"#FFF0A8",strokeWidth:"2.3"}),r.jsx("circle",{cx:"42",cy:"26",r:"1.3",fill:"#C26A18"}),r.jsx("circle",{cx:"40",cy:"35",r:"1.2",fill:"#F03D2E"})]}),r.jsxs("g",{transform:"rotate(14 61 35)",children:[r.jsx("rect",{x:"55",y:"16",width:"13",height:"38",rx:"6",fill:"#F2B436",stroke:H,strokeWidth:"2.7"}),r.jsx("path",{d:"M59 22 L59 41",stroke:"#FFF0A8",strokeWidth:"2.3"}),r.jsx("circle",{cx:"64",cy:"29",r:"1.3",fill:"#C26A18"})]}),r.jsxs("g",{transform:"rotate(2 50 31)",children:[r.jsx("rect",{x:"43.5",y:"11",width:"13.5",height:"41",rx:"6.2",fill:"#FACB4B",stroke:H,strokeWidth:"2.8"}),r.jsx("path",{d:"M48 17 L48 39",stroke:"#FFF6C8",strokeWidth:"2.5"}),r.jsx("circle",{cx:"53",cy:"23",r:"1.3",fill:"#C26A18"}),r.jsx("circle",{cx:"52",cy:"34",r:"1.2",fill:"#F03D2E"}),r.jsx("circle",{cx:"49",cy:"40",r:"1.1",fill:"#C26A18"})]}),r.jsx("path",{d:"M20 46 L27 42 L34 47 L42 42 L50 47 L58 42 L66 47 L73 42 L80 46 L74 86 Q50 90 26 86 Z",fill:"#CE9358",stroke:H,strokeWidth:"3"}),r.jsx("path",{d:"M22 49 L27 84 Q34 86 40 86 L36 49 Z",fill:"#B57B44",opacity:"0.45"}),r.jsx("circle",{cx:"50",cy:"66",r:"11.5",fill:"#E84E3C",stroke:H,strokeWidth:"2.2"}),r.jsx("circle",{cx:"50",cy:"66",r:"8.2",fill:"none",stroke:"#FFE9BD",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:"M45 66 Q50 61 55 66 Q50 71 45 66 Z",fill:"#FFE9BD"}),r.jsx("path",{d:"M68 52 L64 81",stroke:"#E5B682",strokeWidth:"2.2",opacity:"0.65"})]})},Od={yangrouchuan:Zm,kaomianjin:Km,choudoufu:r0,kaolengmian:o0,zhajiliu:i0,xiaolongxia:Xm,jianbingguozi:Jm,bingpijiu:e0,ningmengcha:t0,bingfen:n0};function l0(i){return Object.prototype.hasOwnProperty.call(Od,i)}function s0({foodId:i,size:a,compact:c=!1,silhouette:f=!1}){const p=P.useId().replace(/[^a-zA-Z0-9_-]/g,""),x=Od[i];if(!x)return null;const j=c?Gm:Ym;return r.jsx("svg",{width:a,height:a,viewBox:"0 0 100 100",overflow:"visible","aria-hidden":"true",focusable:"false",style:{display:"block",flexShrink:0},children:f?r.jsxs("g",{children:[x.renderSilhouette("rgba(255, 248, 235, 0.22)",j+1.2),x.renderSilhouette("#212842",Math.max(0,j-5.2)),r.jsx("text",{x:"50",y:"59",textAnchor:"middle",fontSize:"30",fontWeight:"900",fill:"rgba(255, 213, 79, 0.78)",stroke:"#161b30",strokeWidth:"2.5",paintOrder:"stroke",children:"?"})]}):r.jsxs("g",{children:[x.renderSilhouette(Vm,j),x.renderArtwork({compact:c,uid:p})]})})}const a0=`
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
`;let sd=!1;function c0(){if(sd||typeof document>"u"||(sd=!0,document.getElementById("nm-food-sticker-styles")))return;const i=document.createElement("style");i.id="nm-food-sticker-styles",i.textContent=a0,document.head.appendChild(i)}function Yt({foodId:i,size:a=64,covered:c=!1,rotation:f=0,compact:d=!1,silhouette:p=!1,highlighted:x=!1,interactive:j=!1,disabled:b=!1,onClick:v,className:M="",style:I,"data-testid":w}){c0();const A=ba(i),F=vm(i),R=l0(i),z=!!(j&&!b&&!c&&!p),Q=!!(v&&!b&&!c),N=m=>{!Q||!v||(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),v(m))},U=p?"drop-shadow(0 3px 6px rgba(6, 9, 20, 0.55))":c?"brightness(0.46) saturate(0.62) drop-shadow(0 1px 2px rgba(6, 9, 20, 0.35))":d?"brightness(1) drop-shadow(0 2px 4px rgba(6, 9, 20, 0.36))":x?"brightness(1.06) saturate(1.06) drop-shadow(0 0 8px rgba(255, 213, 79, 0.72)) drop-shadow(0 7px 10px rgba(5, 8, 20, 0.58))":"brightness(1.02) saturate(1.04) drop-shadow(0 6px 8px rgba(5, 8, 20, 0.58)) drop-shadow(0 2px 3px rgba(5, 8, 20, 0.4))",O={width:a,height:a,transform:f!==0?`rotate(${f}deg)`:void 0,cursor:Q||z?"pointer":"default",opacity:b&&!c?.65:1,...I},E={filter:U,position:"relative"},D=()=>{if(F){if(p){const m={width:"100%",height:"100%",backgroundColor:"#222945",WebkitMaskImage:`url(${F})`,maskImage:`url(${F})`,WebkitMaskSize:"contain",maskSize:"contain",WebkitMaskRepeat:"no-repeat",maskRepeat:"no-repeat",WebkitMaskPosition:"center",maskPosition:"center",filter:"drop-shadow(0 0 1.5px rgba(255, 248, 235, 0.4))"};return r.jsxs("div",{style:{position:"relative",width:"100%",height:"100%"},"aria-hidden":"true",children:[r.jsx("div",{style:m}),r.jsx("span",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:Math.max(14,Math.round(a*.34)),fontWeight:900,color:"rgba(255, 213, 79, 0.82)",textShadow:"0 2px 4px rgba(10, 14, 28, 0.9)",pointerEvents:"none"},children:"?"})]})}return r.jsx("img",{src:F,alt:"","aria-hidden":"true",draggable:!1,className:"nm-fs-img"})}return R?r.jsx(s0,{foodId:i,size:a,compact:d,silhouette:p}):r.jsx("div",{style:{width:Math.round(a*.88),height:Math.round(a*.88),borderRadius:Math.round(a*.26),background:p?"#212842":(A==null?void 0:A.primaryColor)??"#5f6f91",border:`${d?2.5:3.5}px solid ${p?"rgba(255,255,255,0.22)":"#FFFFFF"}`,display:"inline-flex",alignItems:"center",justifyContent:"center",color:p?"rgba(255,213,79,0.78)":"#FFF8EB",fontSize:Math.max(10,Math.round(a*(d?.26:.21))),fontWeight:800,boxShadow:"inset 0 2px 4px rgba(255,255,255,0.25)"},children:p?"?":((A==null?void 0:A.shortName)??i).slice(0,d?2:3)})};return r.jsxs("div",{role:v?"button":void 0,tabIndex:Q?0:void 0,"aria-label":p?"未解锁美食":(A==null?void 0:A.name)??i,"aria-disabled":b||c?!0:void 0,"data-food-id":i,"data-covered":c?"true":"false","data-testid":w,className:`nm-fs-root ${z?"nm-fs-interactive":""} ${M}`.trim(),style:O,onClick:b||c?void 0:v,onKeyDown:N,children:[x&&!c&&!p&&r.jsx("span",{className:"nm-fs-glow-ring","aria-hidden":"true"}),r.jsx("div",{className:"nm-fs-inner",style:E,children:D()})]})}const u0=[{key:"all",label:"全部"},{key:"bbq",label:Xn.bbq},{key:"fried",label:Xn.fried},{key:"dish",label:Xn.dish},{key:"staple",label:Xn.staple},{key:"drink",label:Xn.drink},{key:"dessert",label:Xn.dessert}],d0=`
.nm-codex-overlay {
  position: fixed;
  inset: 0;
  z-index: 1010;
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

.nm-codex-cat-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  width: 100%;
}

.nm-codex-cat-btn {
  flex: 0 0 auto;
  height: 26px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 248, 235, 0.14);
  background: rgba(255, 255, 255, 0.04);
  color: var(--nm-text-secondary);
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  transition: all 140ms ease;
}

.nm-codex-cat-btn--active {
  border-color: rgba(255, 213, 79, 0.7);
  background: rgba(255, 183, 77, 0.22);
  color: #ffe8a3;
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
`;function f0({open:i,unlockedFoods:a,soldCounts:c,onClose:f,onGoToWeek:d}){const[p,x]=P.useState("all"),[j,b]=P.useState("all");P.useEffect(()=>{if(!i)return;const Q=N=>{N.key==="Escape"&&f()};return window.addEventListener("keydown",Q),()=>window.removeEventListener("keydown",Q)},[i,f]);const v=P.useMemo(()=>new Set(a),[a]),M=Sn.length,I=P.useMemo(()=>Sn.filter(Q=>v.has(Q.id)).length,[v]),w=M-I,A=M>0?Math.round(I/M*100):0,F=P.useMemo(()=>Sn.reduce((Q,N)=>{const U=c[N.id]??0;return Q+(U>0?U:0)},0),[c]),R=P.useMemo(()=>Sn.filter(Q=>!(p==="unlocked"&&!v.has(Q.id)||p==="locked"&&v.has(Q.id)||j!=="all"&&Q.category!==j)),[p,j,v]);if(!i)return null;const z=()=>{J.playClick(),f()};return r.jsxs("div",{className:"nm-codex-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-codex-title",onClick:z,children:[r.jsx("style",{children:d0}),r.jsxs("div",{className:"nm-codex-panel nm-anim-pop-in",onClick:Q=>Q.stopPropagation(),children:[r.jsxs("header",{className:"nm-codex-header",children:[r.jsxs("div",{className:"nm-codex-top-row",children:[r.jsxs("h2",{id:"nm-codex-title",className:"nm-codex-title",children:[r.jsx("span",{children:"夜市美食图鉴"}),r.jsxs("span",{className:"nm-codex-badge",children:[I,"/",M]})]}),r.jsx("button",{type:"button",className:"nm-codex-close","aria-label":"关闭图鉴",onClick:z,children:"×"})]}),r.jsxs("div",{className:"nm-codex-stats-row",children:[r.jsxs("span",{children:["收集 ",A,"%"]}),r.jsx("div",{className:"nm-codex-progress-track",children:r.jsx("div",{className:"nm-codex-progress-fill",style:{width:`${A}%`}})}),r.jsxs("span",{children:["累计售出 ",F," 份"]})]}),r.jsxs("div",{className:"nm-codex-filters",role:"tablist","aria-label":"图鉴筛选",children:[r.jsxs("button",{type:"button",role:"tab","aria-selected":p==="all",className:["nm-codex-filter-btn",p==="all"?"nm-codex-filter-btn--active":""].filter(Boolean).join(" "),onClick:()=>{J.playClick(),x("all")},children:["全部 (",M,")"]}),r.jsxs("button",{type:"button",role:"tab","aria-selected":p==="unlocked",className:["nm-codex-filter-btn",p==="unlocked"?"nm-codex-filter-btn--active":""].filter(Boolean).join(" "),onClick:()=>{J.playClick(),x("unlocked")},children:["已解锁 (",I,")"]}),r.jsxs("button",{type:"button",role:"tab","aria-selected":p==="locked",className:["nm-codex-filter-btn",p==="locked"?"nm-codex-filter-btn--active":""].filter(Boolean).join(" "),onClick:()=>{J.playClick(),x("locked")},children:["未解锁 (",w,")"]})]}),r.jsx("div",{className:"nm-codex-cat-filters",role:"tablist","aria-label":"菜品分类筛选","data-testid":"codex-category-filters",children:u0.map(Q=>{const N=j===Q.key;return r.jsx("button",{type:"button",role:"tab","aria-selected":N,"data-testid":`codex-cat-${Q.key}`,className:["nm-codex-cat-btn",N?"nm-codex-cat-btn--active":""].filter(Boolean).join(" "),onClick:()=>{J.playClick(),b(Q.key)},children:Q.label},Q.key)})})]}),r.jsx("div",{className:"nm-codex-scroll",children:R.length===0?r.jsx("div",{className:"nm-codex-empty",children:j!=="all"?"该分类下暂无符合当前解锁状态的美食卡片":p==="unlocked"?"还没点亮任何美食卡片，快去出摊通关解锁吧！":`太强啦！当前 ${M} 道美食图鉴已全部集齐！`}):r.jsx("div",{className:"nm-codex-grid",children:R.map(Q=>{const N=v.has(Q.id),U=c[Q.id]??0;return r.jsxs("article",{"data-testid":`codex-card-${Q.id}`,className:["nm-codex-card",N?"nm-codex-card--unlocked":"nm-codex-card--locked"].join(" "),onClick:()=>{N&&J.playPick()},children:[r.jsx("span",{className:"nm-codex-cat-pill",children:Xn[Q.category]}),N&&r.jsxs("span",{className:"nm-codex-sold-pill",children:["已售 ",U]}),r.jsx("div",{className:"nm-codex-sticker-wrap",children:r.jsx(Yt,{foodId:Q.id,size:62,silhouette:!N,rotation:0})}),N?r.jsxs(r.Fragment,{children:[r.jsx("h3",{className:"nm-codex-name",children:Q.name}),r.jsx("span",{className:"nm-codex-flavor",style:{background:`${Q.primaryColor}38`,borderColor:`${Q.primaryColor}99`},children:Q.flavorTag}),r.jsx("p",{className:"nm-codex-caption",children:Q.caption})]}):r.jsxs(r.Fragment,{children:[r.jsx("h3",{className:"nm-codex-name nm-codex-name--locked",children:"神秘小吃"}),r.jsxs("p",{className:"nm-codex-unlock-tip",children:["第 ",Q.unlockWeek," 周首通解锁"]}),d&&r.jsxs("button",{type:"button",className:"nm-codex-go-btn",onClick:O=>{O.stopPropagation(),J.playClick(),d(Q.unlockWeek)},children:["去第 ",Q.unlockWeek," 周"]})]})]},Q.id)})})}),r.jsx("footer",{className:"nm-codex-footer",children:"第二阶段下半程将陆续上新至 24 道国民夜市小吃，敬请期待"})]})]})}const xt=16,p0={bingfen:[0,0,32752,32764,32766,32766,16383,16383,16382,16382,8190,8188,4088,2032,0,0],bingpijiu:[0,960,2016,992,992,992,2016,2016,2016,2016,2016,2016,2016,2016,2016,384],choudoufu:[0,384,2016,8184,16380,32766,32766,32766,32766,32766,16380,16380,16380,8184,2016,0],guandongzhu:[0,512,13080,7152,8184,8184,16380,16380,8184,8184,8184,8184,8184,4080,2016,0],jianbingguozi:[0,4088,16380,16380,16380,16380,16380,8184,8184,8184,4080,4080,2016,2016,960,384],kaodianfenchang:[0,15360,15872,16128,16256,16320,8128,4080,4080,1016,1016,504,248,12,6,0],kaolengmian:[0,0,14336,16256,16368,16380,32766,32767,32766,32766,32764,8188,2040,496,64,0],kaomianjin:[0,31744,32512,32640,32704,32736,16368,8184,4088,2044,1020,508,254,62,14,0],kaoshenghao:[0,0,32256,32704,32752,32760,32764,32766,32766,16382,16382,8190,4092,1016,128,0],langyatudou:[0,0,16512,26592,32760,32766,32766,32766,32766,16382,16380,8184,4064,1792,0,0],ningmengcha:[0,1792,1984,2016,4080,4080,8176,4080,4080,4080,4080,4080,4080,2016,2016,384],roujiamo:[0,0,4064,16376,16380,16382,32766,32766,32766,32766,32766,16380,8184,2016,0,0],suanmeitang:[0,768,768,2016,4080,4080,8184,8184,4080,4080,4080,4080,4080,4080,2016,0],tiebanyouyu:[0,1536,8064,3968,8064,4032,1984,2016,2016,2032,1016,2040,1008,240,80,0],xiaolongxia:[128,480,15344,16368,32760,16380,16380,32766,32766,32766,32766,16380,16380,8184,2032,384],yangrouchuan:[0,30720,32256,32512,32640,32704,16352,8176,4088,2040,1020,508,254,62,14,0],zhajiliu:[0,3808,4080,16380,16380,16380,16380,16380,16380,8184,8184,8188,8188,8184,4064,0]},m0=[0,2016,8184,16380,32766,32766,32766,32766,32766,32766,32766,32766,16380,8184,2016,0];function Ud(i){const a=[],c=[];let f=0;for(let d=0;d<xt;d+=1){const p=i[d]??0,x=(d+.5)/xt-.5;for(let j=0;j<xt;j+=1)if((p&1<<j)!==0){const b=(j+.5)/xt-.5;a.push(b),c.push(x);const v=b*b+x*x;v>f&&(f=v)}}return{rows:i,pointsX:new Float32Array(a),pointsY:new Float32Array(c),filledCount:a.length,maxRadius:Math.sqrt(f)+.5/xt}}const ad=Ud(m0),Qd=new Map;for(const[i,a]of Object.entries(p0))a&&Qd.set(i,Ud(a));function ma(i){return i?Qd.get(i)??ad:ad}function h0(i,a,c,f=0){const d=Math.floor((a+.5)*xt),p=Math.floor((c+.5)*xt);if(f<=0)return d<0||d>=xt||p<0||p>=xt?!1:((i.rows[p]??0)&1<<d)!==0;for(let x=-f;x<=f;x+=1){const j=p+x;if(j<0||j>=xt)continue;const b=i.rows[j]??0;for(let v=-f;v<=f;v+=1){const M=d+v;if(!(M<0||M>=xt)&&(b&1<<M)!==0)return!0}}return!1}const Er=100,Mr=68,Jn=20,ka=17,g0=4,ha=Math.PI/180;function x0(i){if(i.tileSize!==void 0)return i.tileSize;if(i.tileWidth!==void 0||i.tileHeight!==void 0){const a=i.tileWidth??Jn,c=i.tileHeight??Jn;return(a+c)*.5}return Jn}function y0(i,a,c={}){const f=x0(c),d=i.x-a.x,p=i.y-a.y,x=ma(i.foodId),j=ma(a.foodId),b=(x.maxRadius+j.maxRadius)*f;if(d*d+p*p>=b*b)return 0;const v=(i.rotation??0)*ha,M=(a.rotation??0)*ha,I=Math.cos(v),w=Math.sin(v),A=Math.cos(-M),F=Math.sin(-M),R=1/f,z=j.rows,Q=x.pointsX,N=x.pointsY,U=x.filledCount;let O=0;for(let E=0;E<U;E+=1){const D=Q[E]*f,m=N[E]*f,g=d+(D*I-m*w),C=p+(D*w+m*I),W=(g*A-C*F)*R,re=(g*F+C*A)*R,q=Math.floor((W+.5)*xt);if(q<0||q>=xt)continue;const V=Math.floor((re+.5)*xt);V<0||V>=xt||((z[V]??0)&1<<q)!==0&&(O+=1)}return O}function b0(i,a,c={}){if(a.layer<=i.layer)return!1;const f=c.minOverlap??g0;return y0(i,a,c)>=f}function ua(i,a,c,f=Jn,d=0){const p=a-i.x,x=c-i.y,j=-(i.rotation??0)*ha,b=Math.cos(j),v=Math.sin(j),M=(p*b-x*v)/f,I=(p*v+x*b)/f,w=ma(i.foodId);return h0(w,M,I,d)}function va(i,a,c=ka){return Math.abs(i.x-a.x)<c&&Math.abs(i.y-a.y)<c}function Nr(i,a={}){const c=i.filter(p=>p.status==="board"),f=[];return{tiles:i.map(p=>{if(p.status!=="board")return p.coveredBy.length===0?p:{...p,coveredBy:[]};const x=[];for(const v of c)v.uid!==p.uid&&b0(p,v,a)&&x.push(v);x.sort((v,M)=>v.layer-M.layer||v.uid.localeCompare(M.uid));const j=x.map(v=>v.uid);return p.coveredBy.length>0&&j.length===0&&f.push(p.uid),p.coveredBy.length===j.length&&p.coveredBy.every((v,M)=>v===j[M])?p:{...p,coveredBy:j}}),newlyUncoveredUids:f}}function $d(i){const a=new Map;for(const p of i)p.status==="board"&&a.set(p.uid,p);const c=new Map,f=p=>{const x=c.get(p);if(x)return x;const j=a.get(p),b=new Set;if(!j)return c.set(p,b),b;for(const v of j.coveredBy)if(a.has(v)){b.add(v);for(const M of f(v))b.add(M)}return c.set(p,b),b},d=new Map;for(const p of a.keys())d.set(p,f(p).size);return d}const Hd=100,k0=15e3,v0=25e3,qd=50,w0=25,j0=20,C0=100,S0=18,F0=150,Xo={normal:0,delivery:F0,foodie:180,blogger:200,drunk:140},Jo=80,E0=.65,M0=.85;function N0(){return{baseServe:0,speedBonus:0,comboBonus:0,specialBonus:0,unusedToolBonus:0}}function T0(i){const a=Math.max(0,i);return a<=k0?qd:a<=v0?w0:0}function wa(i){return i<=1?0:Math.min(C0,j0*(i-1))}function ja(i){return(Math.max(0,i.undo)+Math.max(0,i.addTray)+Math.max(0,i.shuffle)+Math.max(0,i.callNext))*Jo}function L0(i){let a=0;for(let c=1;c<=i;c+=1)a+=wa(c);return a}function Vd(i,a,c){let f=0,d=0,p=0;for(const b of i)f+=Hd,d+=qd,p+=Xo[b.type];const x=Math.round(L0(a)*.5),j=ja(c);return f+d+p+x+j}function Yd(i){return[Math.ceil(i*E0),Math.ceil(i*M0)]}function _0(i,a){return i>=a[1]?3:i>=a[0]?2:1}function Gd(i,a,c,f){const d=ja(a),p=i.baseServe+i.speedBonus+i.comboBonus+i.specialBonus+d;return{baseServe:i.baseServe,speedBonus:i.speedBonus,comboBonus:i.comboBonus,specialBonus:i.specialBonus,unusedToolBonus:d,total:p,benchmarkScore:c,starThresholds:f,stars:_0(p,f)}}function Ct(i){return{...i,items:i.items.map(a=>({...a}))}}function co(i){return{...i,coveredBy:[...i.coveredBy]}}function Ca(i){return{...i}}function wl(i){return{...i}}function Sa(i){return{tiles:i.tiles.map(co),traySlots:i.traySlots.map(Ca),activeCustomers:i.activeCustomers.map(a=>a?Ct(a):null),queueCustomers:i.queueCustomers.map(Ct),completedCustomerCount:i.completedCustomerCount,combo:i.combo,maxCombo:i.maxCombo,chainCount:i.chainCount,maxChainCount:i.maxChainCount,score:i.score,scoreDetails:wl(i.scoreDetails),servedCountsByFood:{...i.servedCountsByFood}}}function I0(i,a=5){const c=Math.max(1,Math.min(a,i));return Array.from({length:a},(f,d)=>({index:d,locked:d>=c,tileUid:null}))}function yl(i,a={}){const c=Math.max(0,a.startMs??0),f=a.initialStatus??"playing",d=i.tiles.map(v=>({...co(v),status:"board",trayIndex:void 0})),{tiles:p}=Nr(d),x=Math.max(1,i.config.activeCustomerSlots),j=i.customers.map(Ct),b=Array.from({length:x},()=>null);for(let v=0;v<x;v+=1){const M=j.shift();M&&(M.enteredAtMs=c,b[v]=M)}return{week:i.config.week,config:{...i.config,tools:{...i.config.tools},starThresholds:[...i.starThresholds],benchmarkScore:i.benchmarkScore},status:f,tiles:p,traySlots:I0(i.config.baseTrayCount,i.config.maxTrayCount),activeCustomers:b,queueCustomers:j,completedCustomerCount:0,totalCustomerCount:i.customers.length,toolsRemaining:{...i.config.tools},combo:0,maxCombo:0,chainCount:0,maxChainCount:0,score:0,scoreDetails:N0(),benchmarkScore:i.benchmarkScore,servedCountsByFood:{},undoStack:[],lastEvents:[],elapsedMs:c,finalScore:void 0}}function uo(i){let a=0;for(const c of i.items)c.fulfilled||(a+=1);return a}function oi(i){return i.type==="delivery"&&!i.bonusExpired&&i.bonusTimerSec!==void 0}function Fa(i,a){if(!oi(i)||i.bonusTimerSec===void 0)return null;const c=i.bonusTimerSec*1e3,f=Math.max(0,a-i.enteredAtMs);return Math.max(0,c-f)}function Tr(i){return i.items.findIndex(a=>!a.fulfilled)}function Zd(i,a){if(i.orderedStrict&&!i.strictOrderBroken){const c=Tr(i);if(c>=0&&i.items[c].foodId===a)return c}return i.items.findIndex(c=>!c.fulfilled&&c.foodId===a)}function tr(i,a,c=0){const f=[];for(let p=0;p<i.length;p+=1){const x=i[p];if(!x)continue;const j=Zd(x,a);if(j<0)continue;const b=oi(x),v=b?Fa(x,c)??Number.POSITIVE_INFINITY:Number.POSITIVE_INFINITY,M=Tr(x),I=!!(x.orderedStrict&&!x.strictOrderBroken)&&M>=0&&x.items[M].foodId===a,w=!x.orderedStrict||!!x.strictOrderBroken||I;f.push({slotIndex:p,customer:x,itemIndex:j,isTimedDelivery:b,remainingTimerMs:v,remainingItems:uo(x),nonBreakingMatch:w,matchesStrictNext:I})}if(f.length===0)return null;f.sort((p,x)=>p.isTimedDelivery!==x.isTimedDelivery?p.isTimedDelivery?-1:1:p.isTimedDelivery&&x.isTimedDelivery&&p.remainingTimerMs!==x.remainingTimerMs?p.remainingTimerMs-x.remainingTimerMs:p.remainingItems!==x.remainingItems?p.remainingItems-x.remainingItems:p.nonBreakingMatch!==x.nonBreakingMatch?p.nonBreakingMatch?-1:1:p.matchesStrictNext!==x.matchesStrictNext?p.matchesStrictNext?-1:1:p.slotIndex-x.slotIndex);const d=f[0];return{slotIndex:d.slotIndex,customer:d.customer,itemIndex:d.itemIndex}}function jl(i,a){const c=[];let f=!1;return{activeCustomers:i.map((p,x)=>!p||!oi(p)||p.bonusTimerSec===void 0?p:a-p.enteredAtMs>p.bonusTimerSec*1e3?(f=!0,c.push({type:"timer_expired",customerUid:p.uid,slotIndex:x}),{...p,bonusExpired:!0}):p),events:c,changed:f}}function z0(i,a){return i.type==="delivery"?!i.bonusExpired&&i.bonusTimerSec!==void 0&&a-i.enteredAtMs<=i.bonusTimerSec*1e3?Xo.delivery:0:i.type==="foodie"?Xo.foodie:i.type==="blogger"?i.strictOrderBroken?0:Xo.blogger:i.type==="drunk"&&i.extraItemTriggered?Xo.drunk:0}function Kd(i,a,c,f){for(const d of i)if(d.status==="board"&&d.coveredBy.length===0&&tr(c,d.foodId,f)!==null)return!0;for(const d of a){if(d.tileUid===null)continue;const p=i.find(x=>x.uid===d.tileUid);if(p&&tr(c,p.foodId,f)!==null)return!0}return!1}function B0(i){return i.filter(a=>!a.locked&&a.tileUid!==null).length}function R0(i){return i.tiles.filter(a=>a.status==="board"&&a.coveredBy.length===0)}function W0(i){return i.activeCustomers.filter(c=>c!==null).length+i.queueCustomers.length}function Vt(i,a){return i.status!=="playing"||i.toolsRemaining[a]<=0?!1:a==="undo"?i.undoStack.length>0:a==="addTray"?i.traySlots.some(c=>c.locked):a==="shuffle"?i.tiles.filter(c=>c.status==="board").length>=2:a==="callNext"?i.queueCustomers.length>0:!0}function Xd(i,a,c,f,d,p){const x=i[c];if(!x)return{completedDelta:0,scoreDelta:0,enteredCustomer:null};if(x.type==="drunk"&&x.extraItemOnFinish&&!x.extraItemTriggered){const A=Ct(x);return A.extraItemTriggered=!0,A.items.push({foodId:x.extraItemOnFinish,fulfilled:!1}),i[c]=A,p.push({type:"customer_extra_item",customerUid:A.uid,slotIndex:c,foodId:x.extraItemOnFinish}),{completedDelta:0,scoreDelta:0,enteredCustomer:null}}const j=Math.max(0,f-x.enteredAtMs),b=Hd,v=T0(j),M=z0(x,f),I=b+v+M;d.baseServe+=b,d.speedBonus+=v,d.specialBonus+=M,p.push({type:"customer_completed",customerUid:x.uid,customerType:x.type,slotIndex:c,baseScore:b,speedBonus:v,specialBonus:M,reputationGained:I});const w=a.shift()??null;if(w){const A={...Ct(w),enteredAtMs:f};return i[c]=A,p.push({type:"customer_entered",customerUid:A.uid,customerType:A.type,slotIndex:c}),{completedDelta:1,scoreDelta:I,enteredCustomer:A}}return i[c]=null,{completedDelta:1,scoreDelta:I,enteredCustomer:null}}function Jd(i,a,c,f,d,p,x,j,b,v){var O;let M=p,I=p,w=0,A=0,F=0,R=0,z=v,Q=b.length,N=0;const U=()=>{z&&N>0&&b.splice(Q,0,{type:"chain_started",customerUid:z,chainCount:N}),N=0,Q=b.length};for(;;){let E=null,D=-1,m=null;for(let ae=0;ae<2&&!E;ae+=1)for(const ce of a){if(ce.tileUid===null)continue;const ie=i.findIndex(Z=>Z.uid===ce.tileUid);if(ie<0)continue;const me=i[ie],K=tr(c,me.foodId,d);if(!K)continue;const ne=!K.customer.orderedStrict||!!K.customer.strictOrderBroken||Tr(K.customer)===K.itemIndex;if(!(ae===0&&!ne)){E=ce,D=ie,m=K;break}}if(!E||D<0||!m)break;const g=E.index,C=i[D],W=c[m.slotIndex];z!==W.uid&&(U(),z=W.uid,Q=b.length),M+=1,M>I&&(I=M);const re=wa(M);x.comboBonus+=re,F+=re,R+=1,w+=1,N+=1,E.tileUid=null,i[D]={...C,status:"served",trayIndex:void 0,coveredBy:[]},j[C.foodId]=(j[C.foodId]??0)+1;const q=Ct(W);let V=!1;if(q.orderedStrict&&!q.strictOrderBroken&&Tr(q)!==m.itemIndex&&(q.strictOrderBroken=!0,V=!0),q.items[m.itemIndex].fulfilled=!0,c[m.slotIndex]=q,b.push({type:"tile_to_customer",tileUid:C.uid,foodId:C.foodId,customerUid:q.uid,customerSlotIndex:m.slotIndex,itemIndex:m.itemIndex,combo:M,comboBonus:re,isChain:!0,chainStep:R,fromBoard:!1,fromTrayIndex:g}),V&&b.push({type:"blogger_order_broken",customerUid:q.uid,slotIndex:m.slotIndex}),uo(q)===0){U();const ae=Xd(c,f,m.slotIndex,d,x,b);A+=ae.completedDelta,F+=ae.scoreDelta,z=((O=ae.enteredCustomer)==null?void 0:O.uid)??null,Q=b.length}}return U(),{combo:M,maxComboDelta:I,totalChainRescues:w,completedDelta:A,scoreDelta:F}}function D0(i,a,c){if(i.status!=="playing"&&i.status!=="ready")return i;const f=c!==void 0?Math.max(i.elapsedMs,c):i.elapsedMs,d=i.tiles.findIndex(C=>C.uid===a);if(d<0)return i;const p=i.tiles[d];if(p.status!=="board"||p.coveredBy.length>0)return i;const x=jl(i.activeCustomers,f),j=x.activeCustomers,b=tr(j,p.foodId,f),v=Sa({...i,activeCustomers:j}),M=[...x.events];let I=i.tiles.map(co);const w=i.traySlots.map(Ca),A=j.map(C=>C?Ct(C):null),F=i.queueCustomers.map(Ct),R=wl(i.scoreDetails),z={...i.servedCountsByFood};let Q=i.combo,N=i.maxCombo,U=0,O=i.maxChainCount,E=i.completedCustomerCount,D=i.score;if(b){Q+=1,N=Math.max(N,Q);const C=wa(Q);R.comboBonus+=C,D+=C,I[d]={...I[d],status:"served",trayIndex:void 0,coveredBy:[]},z[p.foodId]=(z[p.foodId]??0)+1;const W=A[b.slotIndex];let re=!1;W.orderedStrict&&!W.strictOrderBroken&&Tr(W)!==b.itemIndex&&(W.strictOrderBroken=!0,re=!0),W.items[b.itemIndex].fulfilled=!0,M.push({type:"tile_to_customer",tileUid:p.uid,foodId:p.foodId,customerUid:W.uid,customerSlotIndex:b.slotIndex,itemIndex:b.itemIndex,combo:Q,comboBonus:C,isChain:!1,chainStep:0,fromBoard:!0}),re&&M.push({type:"blogger_order_broken",customerUid:W.uid,slotIndex:b.slotIndex});const q=Nr(I);if(I=q.tiles,q.newlyUncoveredUids.length>0&&M.push({type:"tiles_uncovered",tileUids:q.newlyUncoveredUids}),uo(W)===0){const V=Xd(A,F,b.slotIndex,f,R,M);if(E+=V.completedDelta,D+=V.scoreDelta,V.enteredCustomer){const ae=Jd(I,w,A,F,f,Q,R,z,M,V.enteredCustomer.uid);Q=ae.combo,N=Math.max(N,ae.maxComboDelta),U=ae.totalChainRescues,O=Math.max(O,U),E+=ae.completedDelta,D+=ae.scoreDelta}}}else{const C=w.find(re=>!re.locked&&re.tileUid===null);if(!C)return i;Q=0,U=0,C.tileUid=p.uid,I[d]={...I[d],status:"tray",trayIndex:C.index,coveredBy:[]},M.push({type:"tile_to_tray",tileUid:p.uid,foodId:p.foodId,trayIndex:C.index});const W=Nr(I);I=W.tiles,W.newlyUncoveredUids.length>0&&M.push({type:"tiles_uncovered",tileUids:W.newlyUncoveredUids})}let m="playing",g;return E>=i.totalCustomerCount?(m="won",g=Gd(R,i.toolsRemaining,i.benchmarkScore,i.config.starThresholds),M.push({type:"game_won",score:g})):w.filter(W=>!W.locked).every(W=>W.tileUid!==null)&&!Kd(I,w,A,f)&&(m="failed",M.push({type:"game_failed",reason:"tray_full"})),{...i,status:m,tiles:I,traySlots:w,activeCustomers:A,queueCustomers:F,completedCustomerCount:E,combo:Q,maxCombo:N,chainCount:U,maxChainCount:O,score:D,scoreDetails:R,servedCountsByFood:z,undoStack:[...i.undoStack,v],lastEvents:M,elapsedMs:f,finalScore:g}}function A0(i){let a=i>>>0;return()=>{a=a+1831565813>>>0;let c=Math.imul(a^a>>>15,1|a);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296}}function P0(i,a){let c=(i.config.seed^Math.floor(i.elapsedMs)*31^i.completedCustomerCount*131^i.toolsRemaining.shuffle*997^a.length*17)>>>0;for(const f of a){for(let d=0;d<f.uid.length;d+=1)c=Math.imul(c,31)+f.uid.charCodeAt(d)>>>0;for(let d=0;d<f.foodId.length;d+=1)c=Math.imul(c,37)+f.foodId.charCodeAt(d)>>>0}return c}function O0(i){if(!Vt(i,"shuffle"))return i;const a=Sa(i),c=i.tiles.map(co),f=[];for(let m=0;m<c.length;m+=1)c[m].status==="board"&&f.push(m);if(f.length<2)return i;const d=f.map(m=>c[m]),p=A0(P0(i,d)),x=11,j=Er-11,b=11,v=Mr-11,M=new Map;for(const m of f){const g=c[m],C=M.get(g.layer)??[];C.push({uid:g.uid,x:g.x,y:g.y}),M.set(g.layer,C)}for(const m of f){const g=c[m],C=(p()*2-1)*3.4,W=(p()*2-1)*2.6,re=Math.round(Math.max(x,Math.min(j,g.x+C))*10)/10,q=Math.round(Math.max(b,Math.min(v,g.y+W))*10)/10,V=Math.round((p()*60-30)*10)/10,ae=M.get(g.layer)??[];if(!ae.some(ie=>ie.uid!==g.uid&&va(ie,{x:re,y:q}))){g.x=re,g.y=q;const ie=ae.find(me=>me.uid===g.uid);ie&&(ie.x=re,ie.y=q)}g.rotation=V}const I=Nr(c),w=$d(I.tiles),A=[...f].sort((m,g)=>{const C=I.tiles[m],W=I.tiles[g],re=C.coveredBy.length===0?0:1,q=W.coveredBy.length===0?0:1;if(re!==q)return re-q;const V=w.get(C.uid)??0,ae=w.get(W.uid)??0;return V!==ae?V-ae:C.coveredBy.length!==W.coveredBy.length?C.coveredBy.length-W.coveredBy.length:W.layer!==C.layer?W.layer-C.layer:m-g}),F=new Map;for(const m of d)F.set(m.foodId,(F.get(m.foodId)??0)+1);const R=[],z=i.activeCustomers.filter(m=>m!==null).map(m=>{const g=oi(m),C=g?Fa(m,i.elapsedMs)??Number.POSITIVE_INFINITY:Number.POSITIVE_INFINITY;return{customer:m,timed:g,remMs:C,remaining:uo(m)}}).sort((m,g)=>m.timed!==g.timed?m.timed?-1:1:m.timed&&g.timed&&m.remMs!==g.remMs?m.remMs-g.remMs:m.remaining-g.remaining);for(const m of z){const g=m.customer;if(g.orderedStrict&&!g.strictOrderBroken){const C=Tr(g);C>=0&&R.push(g.items[C].foodId)}else for(const C of g.items)C.fulfilled||R.push(C.foodId)}const Q=[];for(const m of R){const g=F.get(m)??0;g>0&&(Q.push(m),F.set(m,g-1))}const N=[],U=[...F.entries()].sort((m,g)=>m[0].localeCompare(g[0]));for(const[m,g]of U)for(let C=0;C<g;C+=1)N.push(m);for(let m=N.length-1;m>0;m-=1){const g=Math.floor(p()*(m+1)),C=N[m];N[m]=N[g],N[g]=C}const O=[...Q,...N];for(let m=0;m<A.length;m+=1){const g=A[m];c[g].foodId=O[m]}const{tiles:E}=Nr(c),D=[];for(const m of f){const g=i.tiles[m],C=E[m];(g.x!==C.x||g.y!==C.y||g.rotation!==C.rotation||g.foodId!==C.foodId)&&D.push(C.uid)}return{...i,tiles:E,toolsRemaining:{...i.toolsRemaining,shuffle:i.toolsRemaining.shuffle-1},undoStack:[...i.undoStack,a],lastEvents:[{type:"tiles_shuffled",movedTileUids:D},{type:"tool_used",tool:"shuffle"}]}}function U0(i,a){const c=new Map(a);let f=0,d=0;if(i.orderedStrict&&!i.strictOrderBroken){const p=Tr(i);if(p>=0){let x=p;for(;x<i.items.length;){const j=i.items[x];if(!j.fulfilled){const b=c.get(j.foodId)??0;if(b>0)c.set(j.foodId,b-1),f+=1,d+=1;else break}x+=1}for(let j=x;j<i.items.length;j+=1){const b=i.items[j];if(!b.fulfilled){const v=c.get(b.foodId)??0;v>0&&(c.set(b.foodId,v-1),d+=1)}}}return{nonBreaking:f,total:d}}for(const p of i.items){if(p.fulfilled)continue;const x=c.get(p.foodId)??0;x>0&&(c.set(p.foodId,x-1),f+=1,d+=1)}return{nonBreaking:f,total:d}}function Q0(i,a){if(!Vt(i,"callNext"))return i;const c=jl(i.activeCustomers,i.elapsedMs),f=c.activeCustomers;let d=-1;if(a!==void 0){if(d=f.findIndex(ce=>ce!==null&&ce.uid===a),d<0)return i}else{const ce=i.tiles.filter(me=>me.status==="board"&&me.coveredBy.length===0),ie=[];for(let me=0;me<f.length;me+=1){const K=f[me];if(!K)continue;const ne=K.items.filter(S=>S.fulfilled).length;let Z=0;for(const S of ce)Zd(K,S.foodId)>=0&&(Z+=1);ie.push({slotIndex:me,fulfilledCount:ne,uncoveredMatchCount:Z})}if(ie.length===0)return i;ie.sort((me,K)=>me.fulfilledCount-K.fulfilledCount||me.uncoveredMatchCount-K.uncoveredMatchCount||me.slotIndex-K.slotIndex),d=ie[0].slotIndex}const p=Sa({...i,activeCustomers:f}),x=i.tiles.map(co),j=i.traySlots.map(Ca),b=f.map(ce=>ce?Ct(ce):null),v=i.queueCustomers.map(Ct),M=wl(i.scoreDetails),I={...i.servedCountsByFood},w=new Map;for(const ce of j){if(ce.tileUid===null)continue;const ie=x.find(me=>me.uid===ce.tileUid);ie&&w.set(ie.foodId,(w.get(ie.foodId)??0)+1)}let A=0,F=-1,R=-1;for(let ce=0;ce<v.length;ce+=1){const ie=U0(v[ce],w);(ie.nonBreaking>F||ie.nonBreaking===F&&ie.total>R)&&(F=ie.nonBreaking,R=ie.total,A=ce)}const[z]=v.splice(A,1),Q={...Ct(z),enteredAtMs:i.elapsedMs},N=b[d],U={...Ct(N),enteredAtMs:0,...N.type==="delivery"?{bonusExpired:!0}:{}};v.push(U),b[d]=Q;const O=[...c.events,{type:"customer_called_next",swappedOutCustomerUid:U.uid,swappedInCustomerUid:Q.uid,slotIndex:d},{type:"tool_used",tool:"callNext",swappedCustomerUid:U.uid},{type:"customer_entered",customerUid:Q.uid,customerType:Q.type,slotIndex:d}],E=Jd(x,j,b,v,i.elapsedMs,i.combo,M,I,O,Q.uid),D=E.combo,m=Math.max(i.maxCombo,E.maxComboDelta),g=E.totalChainRescues,C=Math.max(i.maxChainCount,g),W=i.completedCustomerCount+E.completedDelta,re=i.score+E.scoreDelta,q={...i.toolsRemaining,callNext:i.toolsRemaining.callNext-1};let V="playing",ae;return W>=i.totalCustomerCount?(V="won",ae=Gd(M,q,i.benchmarkScore,i.config.starThresholds),O.push({type:"game_won",score:ae})):j.filter(ie=>!ie.locked).every(ie=>ie.tileUid!==null)&&!Kd(x,j,b,i.elapsedMs)&&(V="failed",O.push({type:"game_failed",reason:"tray_full"})),{...i,status:V,tiles:x,traySlots:j,activeCustomers:b,queueCustomers:v,completedCustomerCount:W,toolsRemaining:q,combo:D,maxCombo:m,chainCount:g,maxChainCount:C,score:re,scoreDetails:M,servedCountsByFood:I,undoStack:[...i.undoStack,p],lastEvents:O,finalScore:ae}}function $0(i,a,c,f){if(i.status!=="playing"||i.toolsRemaining[a]<=0)return i;if(a==="undo"){if(i.undoStack.length===0)return i;const d=i.undoStack.slice(0,-1),p=i.undoStack[i.undoStack.length-1],x=p.traySlots.map((v,M)=>({...v,locked:v.locked&&i.traySlots[M].locked})),j=p.activeCustomers.map(v=>v?Ct(v):null),b=jl(j,i.elapsedMs);return{...i,status:"playing",tiles:p.tiles.map(co),traySlots:x,activeCustomers:b.activeCustomers,queueCustomers:p.queueCustomers.map(Ct),completedCustomerCount:p.completedCustomerCount,combo:p.combo,maxCombo:p.maxCombo,chainCount:p.chainCount,maxChainCount:p.maxChainCount,score:p.score,scoreDetails:wl(p.scoreDetails),servedCountsByFood:{...p.servedCountsByFood},toolsRemaining:{...i.toolsRemaining,undo:i.toolsRemaining.undo-1},undoStack:d,lastEvents:[{type:"tool_used",tool:"undo"},...b.events],finalScore:void 0}}if(a==="addTray"){const d=i.traySlots.findIndex(x=>x.locked);if(d<0)return i;const p=i.traySlots.map((x,j)=>j===d?{...x,locked:!1}:{...x});return{...i,traySlots:p,toolsRemaining:{...i.toolsRemaining,addTray:i.toolsRemaining.addTray-1},lastEvents:[{type:"tool_used",tool:"addTray",trayIndex:d}]}}return a==="shuffle"?f!=null&&f.shuffle?f.shuffle(i):O0(i):a==="callNext"?f!=null&&f.callNext?f.callNext(i,c):Q0(i,c):i}function cd(i,a){const c=Math.max(i.elapsedMs,a);if(c===i.elapsedMs&&i.status!=="playing")return i;if(i.status!=="playing")return{...i,elapsedMs:c,lastEvents:[]};const f=jl(i.activeCustomers,c);return f.changed?{...i,elapsedMs:c,activeCustomers:f.activeCustomers,lastEvents:f.events}:{...i,elapsedMs:c,lastEvents:[]}}function Fr(i,a,c){switch(a.type){case"START_GAME":return i.status!=="ready"?i:{...i,status:"playing",lastEvents:[]};case"CLICK_TILE":return D0(i,a.tileUid,a.elapsedMs);case"TICK_TIME":return cd(i,i.elapsedMs+Math.max(0,a.deltaMs));case"SYNC_TIME":return cd(i,a.elapsedMs);case"USE_TOOL":return $0(i,a.tool,a.targetCustomerUid,c);case"RESET_LEVEL":return yl(a.level,{initialStatus:"playing",startMs:a.startMs??0})}}function un(i,a,c,f){const d=typeof a=="number"?{delivery:a}:a,p=[];for(const b of["delivery","foodie","blogger","drunk"]){const v=d[b]??0;for(let M=0;M<v;M+=1)p.push(b)}const x=Array.from({length:i},(b,v)=>({uid:`preset_${v}`,type:v<p.length?p[v]:"normal",avatarId:"normal_1",line:"",items:[],enteredAtMs:0})),j=Vd(x,c,f);return{benchmarkScore:j,starThresholds:Yd(j)}}const ef={undo:2,addTray:0,shuffle:0,callNext:0},ud=un(15,0,30,ef),tf={undo:2,addTray:1,shuffle:0,callNext:0},dd=un(20,0,40,tf),nf={undo:2,addTray:1,shuffle:0,callNext:0},fd=un(22,2,47,nf),oo={undo:2,addTray:1,shuffle:1,callNext:0},er={undo:2,addTray:1,shuffle:1,callNext:1},pd=un(18,{},52,oo),md=un(20,{delivery:2},57,oo),hd=un(21,{foodie:1,delivery:1},62,oo),gd=un(22,{foodie:1,delivery:2},66,er),xd=un(23,{foodie:2,delivery:1},70,er),yd=un(25,{foodie:2,delivery:2},75,er),bd=un(27,{blogger:2,foodie:1,delivery:2},80,er),H0=[{week:1,title:"第1周：初出茅庐",subtitle:"小三轮试摊 · 5格空盘全开教学",phase:"novice",baseTrayCount:5,maxTrayCount:5,activeCustomerSlots:2,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha"],unlockFoods:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha"],targetTileCount:30,layerCount:3,tools:ef,benchmarkScore:ud.benchmarkScore,starThresholds:ud.starThresholds,seed:1011,implemented:!0},{week:2,title:"第2周：熟客回头",subtitle:"解锁临时加盘 · 三层错位翻找",phase:"novice",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:2,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi"],unlockFoods:["zhajiliu","jianbingguozi"],targetTileCount:40,layerCount:4,tools:tf,benchmarkScore:dd.benchmarkScore,starThresholds:dd.starThresholds,seed:2022,implemented:!0},{week:3,title:"第3周：外卖爆单",subtitle:"赶时间外卖小哥登场 · 18秒准时彩蛋",phase:"novice",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:2,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen"],unlockFoods:["xiaolongxia","bingfen"],targetTileCount:47,layerCount:5,specialCustomers:{delivery:2},tools:nf,benchmarkScore:fd.benchmarkScore,starThresholds:fd.starThresholds,seed:3033,implemented:!0}],q0=[{week:4,title:"第4周：热锅颠勺",subtitle:"3客同时出餐 · 解锁颠勺洗牌",phase:"novice",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu"],unlockFoods:["tiebanyouyu"],targetTileCount:52,layerCount:5,tools:oo,benchmarkScore:pd.benchmarkScore,starThresholds:pd.starThresholds,seed:4044,implemented:!0},{week:5,title:"第5周：土豆飘香",subtitle:"双外卖小哥赶单 · 6层错落堆叠",phase:"steady",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou"],unlockFoods:["langyatudou"],targetTileCount:57,layerCount:6,specialCustomers:{delivery:2},tools:oo,benchmarkScore:md.benchmarkScore,starThresholds:md.starThresholds,seed:5055,implemented:!0},{week:6,title:"第6周：大胃王驾到",subtitle:"深夜大胃王点5样大餐 · +180口碑彩蛋",phase:"steady",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao"],unlockFoods:["kaoshenghao"],targetTileCount:62,layerCount:6,specialCustomers:{foodie:1,delivery:1},tools:oo,benchmarkScore:hd.benchmarkScore,starThresholds:hd.starThresholds,seed:6066,implemented:!0},{week:7,title:"第7周：吆喝叫号",subtitle:"解锁吆喝叫号 · 主动换客制造连锁",phase:"steady",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo"],unlockFoods:["roujiamo"],targetTileCount:66,layerCount:7,specialCustomers:{foodie:1,delivery:2},tools:er,benchmarkScore:gd.benchmarkScore,starThresholds:gd.starThresholds,seed:7077,implemented:!0},{week:8,title:"第8周：铁板焦香",subtitle:"双大胃王坐镇 · 7层深堆周转考验",phase:"steady",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang"],unlockFoods:["kaodianfenchang"],targetTileCount:70,layerCount:7,specialCustomers:{foodie:2,delivery:1},tools:er,benchmarkScore:xd.benchmarkScore,starThresholds:xd.starThresholds,seed:8088,implemented:!0},{week:9,title:"第9周：暖汤关东煮",subtitle:"8层高密食材堆 · 预判解套冲三星",phase:"rising",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu"],unlockFoods:["guandongzhu"],targetTileCount:75,layerCount:8,specialCustomers:{foodie:2,delivery:2},tools:er,benchmarkScore:yd.benchmarkScore,starThresholds:yd.starThresholds,seed:9099,implemented:!0},{week:10,title:"第10周：探店博主",subtitle:"探店博主①→②→③顺序上菜 · +200彩蛋",phase:"rising",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang"],unlockFoods:["suanmeitang"],targetTileCount:80,layerCount:8,specialCustomers:{blogger:2,foodie:1,delivery:2},tools:er,benchmarkScore:bd.benchmarkScore,starThresholds:bd.starThresholds,seed:10100,implemented:!0}],rf=[...H0,...q0];function ei(i){return rf.find(a=>a.week===i)}function V0(){return rf.filter(i=>i.implemented!==!1)}function Y0(i){const a=i.tiles.map(d=>d.status==="board"?"1":"0").join(""),c=[];for(const d of i.traySlots){if(d.tileUid===null)continue;const p=i.tiles.find(x=>x.uid===d.tileUid);p&&c.push(p.foodId)}c.sort();const f=i.activeCustomers.map(d=>{if(!d)return"_";const p=d.items.filter(x=>!x.fulfilled).map(x=>x.foodId);return d.orderedStrict?`${d.uid}:${d.strictOrderBroken?"B":"S"}:${p.join(",")}`:(p.sort(),`${d.uid}:${p.join(",")}`)}).join(";");return`${a}|${c.join(",")}|${f}|${i.queueCustomers.length}`}function of(i,a){let c=0;for(const f of i.tiles)f.status==="board"&&f.coveredBy.length===1&&f.coveredBy[0]===a&&(c+=1);return c}function G0(i,a){var d;const c=i.tiles.find(p=>p.uid===a);if(!c)return-1e3;let f=0;for(const p of i.tiles)if(p.status==="board"&&p.coveredBy.length===1&&p.coveredBy[0]===a){const x=tr(i.activeCustomers,p.foodId,i.elapsedMs);if(x){const j=uo(x.customer);f+=j===1?120:65}else(d=i.queueCustomers[0])!=null&&d.items.some(j=>j.foodId===p.foodId)&&(f+=20)}for(let p=0;p<Math.min(3,i.queueCustomers.length);p+=1)if(i.queueCustomers[p].items.some(j=>j.foodId===c.foodId)){f+=p===0?45:p===1?25:10;break}return f+=of(i,a)*12,f+=c.layer*2,f}function Z0(i,a){const c=i.tiles.find(x=>x.uid===a);if(!c)return-1e3;const f=tr(i.activeCustomers,c.foodId,i.elapsedMs);if(!f)return-1e3;let d=100;if(uo(f.customer)===1){d+=200;const x=i.queueCustomers[0];if(x)for(const j of i.traySlots){if(!j.tileUid)continue;const b=i.tiles.find(v=>v.uid===j.tileUid);b&&x.items.some(v=>v.foodId===b.foodId)&&(d+=50)}}return f.customer.type==="delivery"&&!f.customer.bonusExpired&&(d+=30),f.customer.orderedStrict&&!f.customer.strictOrderBroken&&(f.customer.items.findIndex(j=>!j.fulfilled)===f.itemIndex?d+=60:d-=40),d+=of(i,a)*8,d+=c.layer,d}function K0(i,a={}){const c=a.maxNodes??25e3,f=a.stepTimeMs??0,d=a.minPeakTray??0,p=a.minChainRescues??0,x=i.tiles.reduce((F,R)=>Math.max(F,R.layer),0),j=yl(i,{initialStatus:"playing",startMs:0}),b=new Set;let v=0,M=null;const I=(F,R,z)=>{if(F.status==="won")return z.peakTrayUsed>=d&&z.totalChainRescues>=p?{moves:R,state:F,metrics:z}:(M||(M={moves:R,state:F,metrics:z}),null);if(F.status!=="playing"||v>=c)return null;const Q=Y0(F);if(b.has(Q))return null;b.add(Q),v+=1;const N=R0(F);if(N.length===0)return null;const U=[],O=[];for(const m of N)tr(F.activeCustomers,m.foodId,F.elapsedMs)?U.push({uid:m.uid,priority:Z0(F,m.uid)}):O.push({uid:m.uid,priority:G0(F,m.uid)});U.sort((m,g)=>g.priority-m.priority||m.uid.localeCompare(g.uid)),O.sort((m,g)=>g.priority-m.priority||m.uid.localeCompare(g.uid));const E=U.length>0&&M===null?[...U,...O]:[...O,...U],D=M===null?E:E.slice(0,Math.min(E.length,4));for(const m of D){const g=Fr(F,{type:"CLICK_TILE",tileUid:m.uid,elapsedMs:F.elapsedMs+f});if(g===F||g.status==="failed")continue;const C=B0(g.traySlots),W={peakTrayUsed:Math.max(z.peakTrayUsed,C),totalChainRescues:z.totalChainRescues+g.chainCount,maxSingleChain:Math.max(z.maxSingleChain,g.chainCount)},re=I(g,[...R,m.uid],W);if(re)return re;if(v>=c)break}return null},A=I(j,[],{peakTrayUsed:0,totalChainRescues:0,maxSingleChain:0})??M;return A?{solved:!0,moves:A.moves,totalTiles:i.tiles.length,layerCount:x,baseTrayCount:i.config.baseTrayCount,peakTrayUsed:A.metrics.peakTrayUsed,totalChainRescues:A.metrics.totalChainRescues,maxSingleChain:A.metrics.maxSingleChain,maxCombo:A.state.maxCombo,finalScore:A.state.finalScore??null,nodesExplored:v}:{solved:!1,moves:[],totalTiles:i.tiles.length,layerCount:x,baseTrayCount:i.config.baseTrayCount,peakTrayUsed:0,totalChainRescues:0,maxSingleChain:0,maxCombo:0,finalScore:null,nodesExplored:v}}const da=["老板来份夜宵，香迷糊了！","加班刚下班，急需一口热乎的！","别问，问就是碳水配冰饮最快乐！","刚跑完五公里，奖励自己一顿！","多加点辣和孜然，谢谢老板！","闻着味儿就一路寻过来了~","今晚减什么肥，明天再说！","帮我做快点儿，朋友在路边等呢！","这一口下去，灵魂都归位啦！","老板手艺越来越稳了，再点两样！","吹着晚风吃夜宵，神仙日子！"],kd=["老板快点！这单超时要扣钱啦！","哥们儿救急，电梯口还停着车呢！"],vd=["刚下班饿疯了，给我整顿硬的！","今天胃口大开，这几样全给我来齐！"],wd=["家人们谁懂啊，得按这个顺序吃才正宗！","先拍个开箱，老板按①②③顺序上菜哦~"],jd=["normal_1","normal_2","normal_3","normal_4"];function X0(i){let a=i>>>0;return()=>{a=a+1831565813>>>0;let c=Math.imul(a^a>>>15,1|a);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296}}function ni(i,a){for(let c=i.length-1;c>0;c-=1){const f=Math.floor(a()*(c+1)),d=i[c];i[c]=i[f],i[f]=d}return i}function J0(i){const a={},c={},f=new Set;for(const x of i.tiles)a[x.foodId]=(a[x.foodId]??0)+1,f.add(x.foodId);for(const x of i.customers)for(const j of x.items)c[j.foodId]=(c[j.foodId]??0)+1,f.add(j.foodId);const d={};let p=!0;for(const x of f){const j=(a[x]??0)-(c[x]??0);j!==0&&(p=!1,d[x]=j)}return{balanced:p,boardCounts:a,orderCounts:c,diffs:d}}function eh(i,a,c,f=c,d={minX:11,maxX:Er-11,minY:11,maxY:Mr-11}){const p=[];for(const x of i){const j=Math.round((a()*60-30)*10)/10;let b=Math.max(d.minX,Math.min(d.maxX,x.x)),v=Math.max(d.minY,Math.min(d.maxY,x.y));for(let M=0;M<24;M+=1){const I=Math.round((x.x+(a()*2-1)*c)*10)/10,w=Math.round((x.y+(a()*2-1)*f)*10)/10,A=Math.max(d.minX,Math.min(d.maxX,I)),F=Math.max(d.minY,Math.min(d.maxY,w));if(!p.some(z=>z.layer===x.layer&&va({x:z.x,y:z.y},{x:A,y:F},ka+.25))){b=A,v=F;break}}p.push({x:b,y:v,layer:x.layer,rotation:j})}return p}function qt(i,a){const c=[],f=i.length,d=ka+.3;for(let p=0;p<f;p+=1){const x=p+1,j=i[p],b=f<=1?0:p/(f-1),v=11+b*4.2,M=11+b*2.4,I=v,w=Er-v,A=M,F=Mr-M,R=[],z=c.filter(O=>O.layer<x),Q=new Array(z.length).fill(0);for(let O=0;O<z.length;O+=1){const E=z[O];for(const D of c)D.layer>E.layer&&Math.hypot(D.x-E.x,D.y-E.y)<=13.5&&(Q[O]+=1)}const N=(O,E)=>!R.some(D=>va(D,{x:O,y:E},d)),U=(O,E,D)=>{let m=a()*5.5;for(const g of R){const C=Math.abs(g.x-O),W=Math.abs(g.y-E);C<3.5&&(m-=9),W<3&&(m-=9)}if(x===1){const g=D%4;g===0&&E<A+6.5||g===1&&E>F-6.5?m+=16:g===2&&(O<I+11||O>w-11)&&(m+=10)}else if(z.length>0){let g=-16,C=0,W=0;for(let re=0;re<z.length;re+=1){const q=z[re],V=Math.hypot(q.x-O,q.y-E);if(V>=4&&V<=12.8){W+=1;const ae=Q[re]===0;ae&&(C+=1);const ce=(ae?18:9)-Math.abs(V-8.2);ce>g&&(g=ce)}else V<4&&(g=Math.max(g,Q[re]===0?8:3))}m+=g+Math.min(C,3)*10+Math.min(W,3)*3}return m};for(let O=0;O<j;O+=1){let E=null;const D=46,m=[];for(let g=0;g<z.length;g+=1)Q[g]===0&&m.push(g);for(let g=0;g<D;g+=1){let C,W;if(x>1&&z.length>0&&g<32){const q=m.length>0&&g<24?z[m[Math.floor(a()*m.length)]]:z[Math.floor(a()*z.length)],V=a()*Math.PI*2,ae=4.5+a()*8;C=q.x+Math.cos(V)*ae,W=q.y+Math.sin(V)*ae}else C=I+a()*(w-I),W=A+a()*(F-A);if(C=Math.round(Math.max(I,Math.min(w,C))*10)/10,W=Math.round(Math.max(A,Math.min(F,W))*10)/10,!N(C,W))continue;const re=U(C,W,O);(!E||re>E.score)&&(E={x:C,y:W,score:re})}if(E){const g=Math.round((a()*62-31)*10)/10;R.push({x:E.x,y:E.y,layer:x,rotation:g});for(let C=0;C<z.length;C+=1)Math.hypot(z[C].x-E.x,z[C].y-E.y)<=13&&(Q[C]+=1)}}if(R.length<j){const O=f>5||i.some(C=>C>=13),E=j>=13?5:j>=7?4:3,D=Math.ceil(j/E),m=[];for(let C=0;C<D;C+=1){const W=D<=1?(A+F)/2:A+(F-A)/(D-1)*C;for(let re=0;re<E;re+=1){const q=I+(w-I)/(E-1)*re;m.push({x:q,y:W})}}ni(m,a);const g=O?24:20;for(const C of m){if(R.length>=j)break;for(let W=0;W<g;W+=1){const re=W===0?(a()*2-1)*4.5:(a()*2-1)*6.5,q=W===0?(a()*2-1)*3.5:(a()*2-1)*5,V=Math.round(Math.max(I,Math.min(w,C.x+re))*10)/10,ae=Math.round(Math.max(A,Math.min(F,C.y+q))*10)/10;if(N(V,ae)){const ce=Math.round((a()*62-31)*10)/10;R.push({x:V,y:ae,layer:x,rotation:ce});break}}}if(O&&R.length<j){const C=[];for(let W=I;W<=w+.01;W+=2)for(let re=A;re<=F+.01;re+=2)C.push({x:Math.round(Math.min(w,W)*10)/10,y:Math.round(Math.min(F,re)*10)/10});ni(C,a);for(const W of C){if(R.length>=j)break;if(N(W.x,W.y)){const re=Math.round((a()*62-31)*10)/10;R.push({x:W.x,y:W.y,layer:x,rotation:re})}}}if(R.length<j){R.length=0;const C=[];for(let q=0;q<j;q+=1){const V=Math.floor(q/E),ae=q%E,ce=V===D-1?j-V*E:E,ie=ce===1?(I+w)/2:I+(w-I)/(ce-1)*ae,me=D===1?(A+F)/2:A+(F-A)/(D-1)*V;C.push({x:O?Math.round(ie*10)/10:ie,y:O?Math.round(me*10)/10:me,layer:x})}const W=O&&E>=5?.8:O?3.2:3.8,re=O&&D>=3?2.2:2.8;R.push(...eh(C,a,W,re,{minX:I,maxX:w,minY:A,maxY:F}))}}c.push(...R)}return c}function th(i,a,c){if(i===30&&a===3)return qt([12,10,8],c);if(i===40&&a===4)return qt([12,11,10,7],c);if(i===47&&a===5)return qt([12,11,10,8,6],c);if(i===52&&a===5)return qt([13,12,10,9,8],c);if(i===57&&a===6)return qt([13,11,10,9,8,6],c);if(i===62&&a===6)return qt([13,12,11,10,9,7],c);if(i===66&&a===7)return qt([13,11,10,9,9,8,6],c);if(i===70&&a===7)return qt([13,12,11,10,9,8,7],c);if(i===75&&a===8)return qt([13,12,11,10,9,8,6,6],c);if(i===80&&a===8)return qt([13,12,11,10,10,9,8,7],c);const f=[];let d=i;for(let p=1;p<=a;p+=1){const x=a-p+1,j=p===a?d:Math.min(13,Math.max(1,Math.ceil(d/x+.5)));d-=j,f.push(j)}return qt(f,c)}function nh(i,a,c){var R,z,Q,N;const f=i.foodPool&&i.foodPool.length>0?[...i.foodPool]:[...ya.slice(0,6)],d=[],p=[];if(i.week<=3){if(i.week===1){const E=Math.floor(a/2);for(let D=0;D<E;D+=1)d.push(2);a%2===1&&d.length>0&&(d[d.length-1]+=1)}else if(i.week===2){const E=Math.floor(a/2);for(let D=0;D<E;D+=1)d.push(2);a%2===1&&d.length>0&&(d[d.length-1]+=1)}else if(i.week===3&&a===47)for(let E=0;E<22;E+=1)d.push(E===6||E===13||E===19?3:2);else if(i.week===3&&a===28)for(let E=0;E<13;E+=1)d.push(E===5||E===10?3:2);else{let E=a;for(;E>0;)E===3?(d.push(3),E=0):E>=5&&i.week>=3&&c()<.2?(d.push(3),E-=3):(d.push(Math.min(2,E)),E-=Math.min(2,E))}const U=((R=i.specialCustomers)==null?void 0:R.delivery)??0,O=new Set;if(U>0){const E=[Math.max(2,Math.floor(d.length*.24)),Math.max(4,Math.floor(d.length*.62)),Math.max(3,Math.floor(d.length*.42)),Math.max(5,Math.floor(d.length*.8)),1];for(const D of E){if(O.size>=U)break;D<d.length&&d[D]===2&&O.add(D)}for(let D=0;D<d.length&&O.size<U;D+=1)d[D]===2&&O.add(D)}for(let E=0;E<d.length;E+=1)p.push(O.has(E)?"delivery":"normal")}else{const U=((z=i.specialCustomers)==null?void 0:z.delivery)??0,O=((Q=i.specialCustomers)==null?void 0:Q.foodie)??0,E=((N=i.specialCustomers)==null?void 0:N.blogger)??0,D=[];let m=0;for(let ne=0;ne<O;ne+=1){const Z=ne%2===0?5:4;D.push(Z),m+=Z}const g=U*2+m+E*3,C=Math.max(0,a-g),W=C%3===1?2:C%3===2?1:0,q=Math.floor((C-W*2)/3)+W,V=U+O+E+q;for(let ne=0;ne<V;ne+=1)p.push("normal"),d.push(3);const ae=new Set,ce=ne=>{const Z=Math.max(0,Math.min(V-1,ne));for(let S=0;S<V;S+=1){const $=(Z+S)%V;if(!ae.has($))return ae.add($),$}return 0},ie=E===1?[.22]:[.15,.56,.78];for(let ne=0;ne<E;ne+=1){const Z=ce(Math.floor(V*(ie[ne]??.35)));p[Z]="blogger",d[Z]=3}const me=O===1?[.34]:[.28,.7];for(let ne=0;ne<O;ne+=1){const Z=ce(Math.floor(V*(me[ne]??.5)));p[Z]="foodie",d[Z]=D[ne]}const K=U===1?[.45]:[.24,.64,.84];for(let ne=0;ne<U;ne+=1){const Z=ce(Math.floor(V*(K[ne]??.5)));p[Z]="delivery",d[Z]=2}if(W>0){const ne=[];for(let Z=0;Z<V;Z+=1)p[Z]==="normal"&&ne.push(Z);for(let Z=0;Z<W&&Z<ne.length;Z+=1){const S=ne[ne.length-1-Z*2]??ne[ne.length-1-Z];d[S]=2}}}const x=Math.floor(a/f.length),j=a%f.length,b=new Map;for(let U=0;U<f.length;U+=1){const O=U>=f.length-j?1:0;b.set(f[U],x+O)}const v=[];let M="",I=Math.floor(c()*da.length),w=0,A=0,F=0;for(let U=0;U<d.length;U+=1){const O=d[U],E=p[U],D=[];if(E==="foodie"&&O>=4){const C=[...b.entries()].filter(([,W])=>W>=2).sort((W,re)=>re[1]-W[1]||c()-.5);if(C.length>0){const W=C[0][0];D.push(W,W),b.set(W,(b.get(W)??2)-2)}}for(;D.length<O;){const C=[...b.entries()].filter(([ce,ie])=>ie>0&&!D.includes(ce)).sort((ce,ie)=>ie[1]-ce[1]||c()-.5),W=[...b.entries()].filter(([,ce])=>ce>0).sort((ce,ie)=>ie[1]-ce[1]),re=C.length>0?C:W,q=re[0][1],V=re.filter(([,ce])=>ce>=q-1),ae=V[Math.floor(c()*V.length)][0];D.push(ae),b.set(ae,(b.get(ae)??1)-1)}const m=[...D].sort().join("+");if(E!=="foodie"&&m===M&&U<d.length-1&&D.length>0){const C=[...b.entries()].find(([W,re])=>re>0&&!D.includes(W));if(C){const W=D[D.length-1];b.set(W,(b.get(W)??0)+1),b.set(C[0],C[1]-1),D[D.length-1]=C[0]}}M=[...D].sort().join("+");const g=`w${i.week}_c${U+1}`;E==="delivery"?(v.push({uid:g,type:"delivery",avatarId:"delivery_1",displayName:"外卖小哥",line:kd[w%kd.length],items:D.map(C=>({foodId:C,fulfilled:!1})),bonusTimerSec:S0,bonusExpired:!1,enteredAtMs:0}),w+=1):E==="foodie"?(v.push({uid:g,type:"foodie",avatarId:"foodie_1",displayName:"深夜大胃王",line:vd[A%vd.length],items:D.map(C=>({foodId:C,fulfilled:!1})),enteredAtMs:0}),A+=1):E==="blogger"?(v.push({uid:g,type:"blogger",avatarId:"blogger_1",displayName:"探店美食博主",line:wd[F%wd.length],items:D.map((C,W)=>({foodId:C,fulfilled:!1,orderIndex:W+1})),orderedStrict:!0,strictOrderBroken:!1,enteredAtMs:0}),F+=1):(v.push({uid:g,type:"normal",avatarId:jd[U%jd.length],line:da[I%da.length],items:D.map(C=>({foodId:C,fulfilled:!1})),enteredAtMs:0}),I+=1)}return v}function rh(i,a,c,f){const d=i.map((g,C)=>({uid:`w${c.week}_t${C+1}`,foodId:"yangrouchuan",x:g.x,y:g.y,layer:g.layer,rotation:g.rotation,coveredBy:[],status:"board"})),{tiles:p}=Nr(d),x=$d(p),j=p.map((g,C)=>({idx:C,depth:x.get(g.uid)??0,layer:g.layer,tie:f()})).sort((g,C)=>g.depth-C.depth||C.layer-g.layer||g.tie-C.tie).map(g=>g.idx),b=Math.max(1,a.length-1),v=[];a.forEach((g,C)=>{const W=C/b;for(const re of g.items){const q=c.week===1?.28:.36;v.push({foodId:re.foodId,customerIdx:C,waveScore:W+(f()-.5)*q})}}),v.sort((g,C)=>g.waveScore-C.waveScore);const M=p.map((g,C)=>g.coveredBy.length===0?C:-1).filter(g=>g>=0),I=new Map;j.forEach((g,C)=>{I.set(g,C)});const w=[];for(const g of M){const C=I.get(g);C!==void 0&&C<v.length&&w.push(C)}ni(w,f);const A=w.filter(g=>v[g].customerIdx<c.activeCustomerSlots),F=c.week===1?2:1,R=Math.max(0,A.length-F),z=c.week===1?Math.min(R,Math.max(2,Math.floor(M.length*.55))):Math.min(R,Math.max(3,Math.floor(M.length*.72))),Q=new Set(w),N=new Set;for(let g=0;g<Math.min(c.activeCustomerSlots,a.length);g+=1)for(const C of a[g].items)N.add(C.foodId);const U=[],O=[];for(let g=0;g<v.length;g+=1){if(Q.has(g))continue;const C=v[g].customerIdx,W=c.week>=4?c.activeCustomerSlots+6:c.activeCustomerSlots+3;C>=c.activeCustomerSlots&&C<=W&&(c.week>=4&&!N.has(v[g].foodId)?U.push(g):O.push(g))}ni(U,f),ni(O,f);const E=c.week>=4?[...O,...U]:O;let D=0;for(const g of A){if(D>=z||E.length===0)break;const C=E.pop(),W=v[g];v[g]=v[C],v[C]=W,D+=1}const m=p.map(g=>({...g,coveredBy:[...g.coveredBy]}));for(let g=0;g<j.length;g+=1){const C=j[g];m[C].foodId=v[g].foodId}return Nr(m).tiles}function oh(i){const a=i.targetTileCount??18,c=i.layerCount??2,f=i.week===1||i.week===2?2:3,d=i.baseTrayCount,p=i.week===1?1:2;let x=null;const j=120;for(let b=0;b<j;b+=1){const v=i.seed+b*997>>>0,M=X0(v),I=nh(i,a,M),w=th(a,c,M),A=rh(w,I,i,M),F=i.benchmarkScore??Vd(I,A.length,i.tools),R=Yd(F),z={config:{...i,tools:{...i.tools},benchmarkScore:F,starThresholds:R},tiles:A,customers:I,benchmarkScore:F,starThresholds:R};if(!J0(z).balanced)continue;const N=K0(z,{maxNodes:2e4,...i.week>=4?{stepTimeMs:1200}:{}});if(N.solved&&N.peakTrayUsed<=d){if(N.peakTrayUsed>=f&&N.totalChainRescues>=p)return z;const U=N.peakTrayUsed*10+N.totalChainRescues*15+N.maxSingleChain*8;(!x||U>x.funScore)&&(x={level:z,funScore:U})}}if(x)return x.level;throw new Error(`无法为第 ${i.week} 周（seed=${i.seed}）在限定重试次数内生成零道具可解关卡`)}function ih(i){const a=ei(i);if(!a)throw new Error(`未找到第 ${i} 周的关卡配置`);return oh(a)}const Ne="#3A2318",lh=`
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
`;let Cd=!1;function sh(){if(Cd||typeof document>"u"||(Cd=!0,document.getElementById("nm-customer-avatar-styles")))return;const i=document.createElement("style");i.id="nm-customer-avatar-styles",i.textContent=lh,document.head.appendChild(i)}function ah(i){if(!i)return 0;const a=i.match(/([1-4])$/);if(a)return Number(a[1])-1;let c=0;for(let f=0;f<i.length;f++)c=c*31+i.charCodeAt(f)>>>0;return c%4}const ch={normal:"夜宵食客",delivery:"赶时间外卖小哥",foodie:"深夜大胃王",blogger:"探店美食博主",drunk:"微醺拼单大哥"};function fa({mood:i,mustache:a=!1}){return r.jsxs("g",{strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("ellipse",{cx:"33",cy:"60",rx:"5",ry:"3",fill:"#FF7A8A",opacity:i==="happy"?.72:.42}),r.jsx("ellipse",{cx:"67",cy:"60",rx:"5",ry:"3",fill:"#FF7A8A",opacity:i==="happy"?.72:.42}),i==="waiting"&&r.jsxs("g",{children:[r.jsx("circle",{cx:"40",cy:"54",r:"3.4",fill:Ne}),r.jsx("circle",{cx:"60",cy:"54",r:"3.4",fill:Ne}),r.jsx("circle",{cx:"38.8",cy:"52.8",r:"1.2",fill:"#FFF"}),r.jsx("circle",{cx:"58.8",cy:"52.8",r:"1.2",fill:"#FFF"}),r.jsx("path",{d:"M45 66 Q50 70.5 55 66",stroke:Ne,strokeWidth:"2.6",fill:"none"})]}),i==="happy"&&r.jsxs("g",{children:[r.jsx("path",{d:"M34.5 55 Q40 48.5 45.5 55",stroke:Ne,strokeWidth:"3.2",fill:"none"}),r.jsx("path",{d:"M54.5 55 Q60 48.5 65.5 55",stroke:Ne,strokeWidth:"3.2",fill:"none"}),r.jsx("path",{d:"M41.5 64 Q50 76 58.5 64 Z",fill:"#E85A5A",stroke:Ne,strokeWidth:"2.2"})]}),i==="urgent"&&r.jsxs("g",{children:[r.jsx("path",{d:"M33 48 L45 44 M67 48 L55 44",stroke:Ne,strokeWidth:"2.8",fill:"none"}),r.jsx("circle",{cx:"40",cy:"54.5",r:"4",fill:"#FFF",stroke:Ne,strokeWidth:"2"}),r.jsx("circle",{cx:"60",cy:"54.5",r:"4",fill:"#FFF",stroke:Ne,strokeWidth:"2"}),r.jsx("circle",{cx:"40.5",cy:"54.5",r:"1.8",fill:Ne}),r.jsx("circle",{cx:"59.5",cy:"54.5",r:"1.8",fill:Ne}),r.jsx("path",{d:"M43 68 Q46.5 64 50 67.5 Q53.5 71 57 66",stroke:Ne,strokeWidth:"2.6",fill:"none"})]}),a&&r.jsx("path",{d:"M42 63 Q46 59 50 62 Q54 59 58 63 Q54 64.5 50 63 Q46 64.5 42 63 Z",fill:Ne,opacity:"0.78"})]})}function lf({type:i,avatarId:a,mood:c="waiting",size:f=56,className:d="",style:p,label:x}){sh();const b=`nm-av-clip-${P.useId().replace(/[^a-zA-Z0-9_-]/g,"")}`,v=i==="normal"?Ld[ah(a)]:i==="delivery"?_d:i==="foodie"?Id:i==="blogger"?zd:void 0,M=c==="urgent"?"#FF5B6B":c==="happy"?"#5CE69A":i==="delivery"?"#FFD026":i==="foodie"?"#FF8A3D":i==="blogger"?"#FF76A4":"#FFF8EB",I=c==="urgent"?"nm-avatar-urgent":c==="happy"?"nm-avatar-happy":"",w=i==="foodie"?"#E86F51":i==="blogger"?"#D85B83":"#5D82B0",A={width:f,height:f,display:"inline-flex",alignItems:"center",justifyContent:"center",position:"relative",flexShrink:0,...p},F=c==="happy"?"brightness(1.07) saturate(1.12)":c==="urgent"?"contrast(1.06) saturate(1.08)":void 0;return r.jsx("div",{role:"img","aria-label":x??ch[i],"data-customer-type":i,"data-avatar-id":a,"data-customer-mood":c,className:`${I} ${d}`.trim(),style:A,children:r.jsxs("svg",{width:f,height:f,viewBox:"0 0 100 100",overflow:"visible","aria-hidden":"true",style:{display:"block",filter:c==="urgent"?"drop-shadow(0 0 7px rgba(255, 91, 107, 0.55)) drop-shadow(0 4px 8px rgba(7, 10, 22, 0.48))":c==="happy"?"drop-shadow(0 0 7px rgba(92, 230, 154, 0.5)) drop-shadow(0 4px 8px rgba(7, 10, 22, 0.45))":"drop-shadow(0 4px 8px rgba(7, 10, 22, 0.45))"},children:[r.jsx("defs",{children:r.jsx("clipPath",{id:b,children:r.jsx("circle",{cx:"50",cy:"50",r:"42"})})}),r.jsx("circle",{cx:"50",cy:"50",r:"45.5",fill:M}),r.jsx("circle",{cx:"50",cy:"50",r:"42",fill:v?"#2B3152":w}),r.jsxs("g",{clipPath:`url(#${b})`,children:[v?r.jsx("image",{href:v,x:"7",y:"7",width:"86",height:"86",preserveAspectRatio:"xMidYMid slice",style:{filter:F}}):r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[i==="foodie"&&r.jsxs("g",{children:[r.jsx("path",{d:"M14 95 Q50 72 86 95 Z",fill:"#E86F51",stroke:Ne,strokeWidth:"2.8"}),r.jsx("circle",{cx:"50",cy:"55",r:"25",fill:"#FFDCBD",stroke:Ne,strokeWidth:"2.8"}),r.jsx("path",{d:"M25 46 C26 25 74 25 75 46 Z",fill:"#3D2622",stroke:Ne,strokeWidth:"2.6"}),r.jsx("path",{d:"M24 38 Q50 31 76 38 L76 45 Q50 38 24 45 Z",fill:"#D9362B",stroke:Ne,strokeWidth:"2"}),r.jsx(fa,{mood:c})]}),i==="blogger"&&r.jsxs("g",{children:[r.jsx("path",{d:"M20 95 Q50 73 80 95 Z",fill:"#F26B9A",stroke:Ne,strokeWidth:"2.8"}),r.jsx("circle",{cx:"50",cy:"56",r:"23",fill:"#FFE7D4",stroke:Ne,strokeWidth:"2.8"}),r.jsx("path",{d:"M25 50 C25 27 75 27 75 50 C68 38 32 38 25 50 Z",fill:"#4A2C32",stroke:Ne,strokeWidth:"2.6"}),r.jsx("ellipse",{cx:"48",cy:"27",rx:"23",ry:"10",transform:"rotate(-10 48 27)",fill:"#E04365",stroke:Ne,strokeWidth:"2.6"}),r.jsx(fa,{mood:c})]}),i==="drunk"&&r.jsxs("g",{children:[r.jsx("path",{d:"M18 95 Q50 73 82 95 Z",fill:"#DDE6F2",stroke:Ne,strokeWidth:"2.8"}),r.jsx("path",{d:"M47 80 L53 80 L58 95 L44 95 Z",fill:"#D9453B",stroke:Ne,strokeWidth:"2"}),r.jsx("circle",{cx:"50",cy:"54",r:"24",fill:"#F8CCB0",stroke:Ne,strokeWidth:"2.8"}),r.jsx("path",{d:"M26 48 C27 25 73 25 74 48 C65 37 35 37 26 48 Z",fill:"#3B3135",stroke:Ne,strokeWidth:"2.6"}),r.jsx(fa,{mood:c,mustache:!0})]})]}),c==="urgent"&&r.jsx("rect",{x:"8",y:"8",width:"84",height:"84",fill:"rgba(255, 70, 88, 0.14)"}),c==="happy"&&r.jsx("rect",{x:"8",y:"8",width:"84",height:"84",fill:"rgba(255, 224, 110, 0.1)"})]}),r.jsx("circle",{cx:"50",cy:"50",r:"42.4",fill:"none",stroke:Ne,strokeWidth:"2.6"}),r.jsx("circle",{cx:"50",cy:"50",r:"46",fill:"none",stroke:M,strokeWidth:"3.6"}),i==="delivery"&&r.jsxs("g",{transform:"translate(82, 18)",children:[r.jsx("circle",{r:"11.5",fill:"#FFD026",stroke:Ne,strokeWidth:"2.2"}),r.jsx("path",{d:"M1.2 -6.2 L-4.2 1 L0.6 1 L-1.6 6.8 L4.8 -1 L0 -1 Z",fill:"#D9362B"})]}),i==="foodie"&&r.jsxs("g",{transform:"translate(82, 18)",children:[r.jsx("circle",{r:"11.5",fill:"#FF8A3D",stroke:Ne,strokeWidth:"2.2"}),r.jsx("path",{d:"M-5.5 -0.5 H5.5 C5.2 3.8 2.8 5.5 0 5.5 C-2.8 5.5 -5.2 3.8 -5.5 -0.5 Z",fill:"#FFF8EB",stroke:Ne,strokeWidth:"1.3"}),r.jsx("path",{d:"M-2 -5 L-1 -2 M2 -5 L1 -2",stroke:"#FFF8EB",strokeWidth:"1.5",strokeLinecap:"round"})]}),i==="blogger"&&r.jsxs("g",{transform:"translate(82, 18)",children:[r.jsx("circle",{r:"11.5",fill:"#FF76A4",stroke:Ne,strokeWidth:"2.2"}),r.jsx("rect",{x:"-5.8",y:"-3.4",width:"11.6",height:"8",rx:"2",fill:"#FFF8EB",stroke:Ne,strokeWidth:"1.2"}),r.jsx("path",{d:"M-2.6 -3.4 L-1.5 -5.4 H1.5 L2.6 -3.4 Z",fill:"#FFF8EB",stroke:Ne,strokeWidth:"1.1"}),r.jsx("circle",{cx:"0",cy:"0.6",r:"2.3",fill:"#FF5E7E",stroke:Ne,strokeWidth:"1"})]}),c==="happy"&&r.jsxs("g",{children:[r.jsxs("g",{transform:"translate(80, 80)",children:[r.jsx("circle",{r:"11.5",fill:"#5CE69A",stroke:Ne,strokeWidth:"2.2"}),r.jsx("path",{d:"M0 -5.6 L1.7 -1.7 L5.8 -1.2 L2.8 1.6 L3.6 5.6 L0 3.5 L-3.6 5.6 L-2.8 1.6 L-5.8 -1.2 L-1.7 -1.7 Z",fill:"#FFFDF2"})]}),r.jsx("path",{d:"M17 18 L19.2 12 L21.4 18 L27 20.2 L21.4 22.4 L19.2 28 L17 22.4 L11 20.2 Z",fill:"#FFD54F",stroke:Ne,strokeWidth:"1.4"})]}),c==="urgent"&&r.jsxs("g",{children:[r.jsx("path",{d:"M18 16 C23 23 24 28 19 31 C14 28 14 23 18 16 Z",fill:"#63D2FF",stroke:"#1E6091",strokeWidth:"2"}),r.jsxs("g",{transform:"translate(80, 80)",children:[r.jsx("circle",{r:"11.5",fill:"#FF5B6B",stroke:Ne,strokeWidth:"2.2"}),r.jsx("rect",{x:"-2",y:"-6",width:"4",height:"7.2",rx:"1.8",fill:"#FFFFFF"}),r.jsx("circle",{cx:"0",cy:"4.4",r:"2.2",fill:"#FFFFFF"})]})]})]})})}const uh=`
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
`;function dh({flight:i,onFinished:a}){const c=P.useRef(null),f=P.useRef(i.onLand);f.current=i.onLand;const d=P.useRef(a);return d.current=a,P.useEffect(()=>{var D;const p=c.current;if(!p)return;if(typeof window<"u"&&((D=window.matchMedia)==null?void 0:D.call(window,"(prefers-reduced-motion: reduce)").matches)||typeof p.animate!="function"){const m=window.setTimeout(()=>{var g;(g=f.current)==null||g.call(f),d.current(i.id)},40);return()=>window.clearTimeout(m)}const{from:j,to:b,size:v,durationMs:M,arcHeight:I,startRotation:w}=i,A=v/2,F=(j.x+b.x)/2,R=Math.min(j.y,b.y)-I,z=[],Q=8;for(let m=0;m<=Q;m+=1){const g=m/Q,C=1-g,W=C*C*j.x+2*C*g*F+g*g*b.x-A,re=C*C*j.y+2*C*g*R+g*g*b.y-A,q=g<.28?.96+g/.28*.22:1.18-(g-.28)/.72*.36,V=w*(1-g),ae=g>.88?1-(g-.88)/.12*.18:1;z.push({transform:`translate3d(${W.toFixed(1)}px, ${re.toFixed(1)}px, 0) scale(${q.toFixed(3)}) rotate(${V.toFixed(1)}deg)`,opacity:ae,offset:g})}const N=p.animate(z,{duration:M,easing:"cubic-bezier(0.24, 0.72, 0.32, 1)",fill:"forwards"});let U=!1;const O=()=>{var m;U||(U=!0,(m=f.current)==null||m.call(f),d.current(i.id))};N.onfinish=O;const E=window.setTimeout(O,M+60);return()=>{window.clearTimeout(E),N.cancel()}},[i]),r.jsx("div",{ref:c,"data-flying-food-id":i.foodId,className:`nm-fly-item ${i.isChain?"nm-fly-item--chain":""}`,style:{width:i.size,height:i.size,transform:`translate3d(${i.from.x-i.size/2}px, ${i.from.y-i.size/2}px, 0)`},children:r.jsx(Yt,{foodId:i.foodId,size:i.size,compact:!0})})}const fh=P.forwardRef(function(a,c){const[f,d]=P.useState([]),[p,x]=P.useState([]),[j,b]=P.useState([]),v=P.useRef(1),M=P.useRef(new Set),I=P.useRef(!0),w=P.useCallback((N,U)=>{const O=window.setTimeout(()=>{M.current.delete(O),I.current&&N()},U);return M.current.add(O),O},[]);P.useEffect(()=>(I.current=!0,()=>{I.current=!1;for(const N of M.current)window.clearTimeout(N);M.current.clear()}),[]);const A=P.useCallback(N=>{d(U=>U.filter(O=>O.id!==N))},[]),F=P.useCallback(N=>{const U=()=>{var m;if(!I.current)return;(m=N.onStart)==null||m.call(N);const O=Math.hypot(N.to.x-N.from.x,N.to.y-N.from.y),D={id:v.current++,foodId:N.foodId,from:N.from,to:N.to,size:N.size??54,durationMs:N.durationMs??205,arcHeight:N.arcHeight??Math.min(92,Math.max(38,O*.24)),startRotation:N.startRotation??0,isChain:!!N.isChain,onLand:N.onLand};d(g=>[...g,D])};N.delayMs&&N.delayMs>0?w(U,N.delayMs):U()},[w]),R=P.useCallback(N=>{const U=()=>{var q;if(!I.current)return;const O=v.current++,E=N.durationMs??960,D=typeof document<"u"?(q=document.querySelector(".nm-stage"))==null?void 0:q.getBoundingClientRect():void 0,m=D?D.left:0,g=D?D.right:typeof window<"u"?window.innerWidth:390,C=Math.min(110,Math.max(66,Math.round(N.text.length*9+16))),W=Math.max(m+C,Math.min(g-C,N.x)),re={id:O,text:N.text,subText:N.subText,x:W,y:N.y,tone:N.tone??"score",durationMs:E};x(V=>[...V,re]),w(()=>{x(V=>V.filter(ae=>ae.id!==O))},E+60)};N.delayMs&&N.delayMs>0?w(U,N.delayMs):U()},[w]),z=P.useCallback(N=>{const U=()=>{if(!I.current)return;const O=v.current++,E=N.count??8,D=N.color??"#FFD54F",m=[D,"#FFF6DC","#FF8A3D","#4DD0E1"],g=Array.from({length:E},(W,re)=>({angle:Math.PI*2*re/E+(re%2===0?.12:-.1),dist:24+re%3*12,size:5+re%2*3,color:m[re%m.length]})),C={id:O,x:N.x,y:N.y,color:D,particles:g};b(W=>[...W,C]),w(()=>{b(W=>W.filter(re=>re.id!==O))},480)};N.delayMs&&N.delayMs>0?w(U,N.delayMs):U()},[w]),Q=P.useCallback(()=>{for(const N of M.current)window.clearTimeout(N);M.current.clear(),d([]),x([]),b([])},[]);return P.useImperativeHandle(c,()=>({launchFood:F,spawnToast:R,spawnBurst:z,clear:Q}),[F,R,z,Q]),r.jsxs("div",{className:"nm-fly-layer","aria-hidden":"true",children:[r.jsx("style",{children:uh}),j.map(N=>r.jsx("div",{className:"nm-fly-burst",style:{left:N.x,top:N.y},children:N.particles.map((U,O)=>r.jsx("span",{className:"nm-fly-spark",style:{width:U.size,height:U.size,background:U.color,boxShadow:`0 0 8px ${U.color}`,"--nm-sx":`${Math.cos(U.angle)*U.dist}px`,"--nm-sy":`${Math.sin(U.angle)*U.dist}px`}},O))},N.id)),f.map(N=>r.jsx(dh,{flight:N,onFinished:A},N.id)),p.map(N=>r.jsxs("div",{"data-floating-text":N.text,className:`nm-fly-toast nm-fly-toast--${N.tone}`,style:{left:N.x,top:N.y,"--nm-toast-dur":`${N.durationMs}ms`},children:[r.jsx("span",{className:"nm-fly-toast-main",children:N.text}),N.subText&&r.jsx("span",{className:"nm-fly-toast-sub",children:N.subText})]},N.id))]})}),lo=[{level:1,requiredStars:0,name:"街边小三轮推车",shortName:"小三轮推车",signboardText:"夜宵摊",atmosphereDesc:"昏黄单灯泡、手写硬纸板招牌、安静晚风与蝉鸣",themeColor:"#FFB74D",accentColor:"#8D6E63",visualImplemented:!0},{level:2,requiredStars:5,name:"折叠桌串灯小吃摊",shortName:"串灯小吃摊",signboardText:"热乎夜宵",atmosphereDesc:"暖黄钨丝小灯串、蓝色折叠桌与红色塑料凳，烟火气升起",themeColor:"#FFD54F",accentColor:"#4DD0E1",visualImplemented:!0},{level:3,requiredStars:12,name:"复古铁皮移动餐车",shortName:"移动餐车",signboardText:"深夜餐车",atmosphereDesc:"餐车亮灯窗、铁板飘出滋啦白烟粒子、路人逛夜市剪影",themeColor:"#FF8A3D",accentColor:"#5CE69A",visualImplemented:!0},{level:4,requiredStars:20,name:"霓虹招牌人气档口",shortName:"人气档口",signboardText:"爆单档口",atmosphereDesc:"赛博暖色中式霓虹灯牌、排队小围栏、人声鼎沸热闹氛围",themeColor:"#FF5E7E",accentColor:"#4DD0E1",visualImplemented:!0},{level:5,requiredStars:30,name:"全城爆火网红大排档",shortName:"网红大排档",signboardText:"夜市食神大排档",atmosphereDesc:"巨型发光大排档门头、满桌举杯氛围、庆典烟花与食神徽章",themeColor:"#FFD54F",accentColor:"#FF5E7E",visualImplemented:!0}],pa=30;function bl(i){const a=Math.max(0,Math.floor(i));let c=1;for(const f of lo)a>=f.requiredStars&&(c=f.level);return c}function so(i){return lo[i-1]}function ph(i){return so(bl(i))}function sf(i){return i>=5?null:lo[i]}function mh(i){const a=Math.max(0,Math.floor(i)),c=ph(a),f=sf(c.level);if(!f)return{current:c,next:null,totalStars:a,starsToNext:0,progressPercent:100,isMaxLevel:!0};const d=f.requiredStars-c.requiredStars,p=a-c.requiredStars,x=d>0?Math.min(100,Math.max(0,Math.round(p/d*100))):100;return{current:c,next:f,totalStars:a,starsToNext:Math.max(0,f.requiredStars-a),progressPercent:x,isMaxLevel:!1}}const hh=`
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
@keyframes nm-neon-breathe {
  0%, 100% { opacity: 0.35; transform: scale(0.95); }
  50% { opacity: 0.85; transform: scale(1.06); }
}
@keyframes nm-firework-spark {
  0%, 100% { opacity: 0.25; transform: scale(0.8); }
  45% { opacity: 0.95; transform: scale(1.18); }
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
.nm-sb-neon-a { transform-box: fill-box; transform-origin: center; animation: nm-neon-breathe 2.9s ease-in-out infinite; }
.nm-sb-neon-b { transform-box: fill-box; transform-origin: center; animation: nm-neon-breathe 3.3s ease-in-out 1.1s infinite; }
.nm-sb-spark-a { transform-box: fill-box; transform-origin: center; animation: nm-firework-spark 2.4s ease-in-out infinite; }
.nm-sb-spark-b { transform-box: fill-box; transform-origin: center; animation: nm-firework-spark 2.8s ease-in-out 0.8s infinite; }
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
  .nm-sb-celebrate-ring,
  .nm-sb-neon-a,
  .nm-sb-neon-b,
  .nm-sb-spark-a,
  .nm-sb-spark-b { animation: none; }
}
`;let Sd=!1;function gh(){if(Sd||typeof document>"u"||(Sd=!0,document.getElementById("nm-stall-backdrop-styles")))return;const i=document.createElement("style");i.id="nm-stall-backdrop-styles",i.textContent=hh,document.head.appendChild(i)}function xh({level:i}){return r.jsxs("svg",{viewBox:"0 0 420 220",preserveAspectRatio:"xMidYMid slice","aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:1},children:[r.jsxs("defs",{children:[r.jsxs("radialGradient",{id:"nm-live-warm-glow",cx:"50%",cy:"50%",r:"50%",children:[r.jsx("stop",{offset:"0%",stopColor:"#FFE17D",stopOpacity:"0.62"}),r.jsx("stop",{offset:"50%",stopColor:"#FFB74D",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#FFB74D",stopOpacity:"0"})]}),r.jsxs("radialGradient",{id:"nm-live-cyan-neon",cx:"50%",cy:"50%",r:"50%",children:[r.jsx("stop",{offset:"0%",stopColor:"#4DD0E1",stopOpacity:"0.52"}),r.jsx("stop",{offset:"60%",stopColor:"#4DD0E1",stopOpacity:"0.16"}),r.jsx("stop",{offset:"100%",stopColor:"#4DD0E1",stopOpacity:"0"})]}),r.jsxs("radialGradient",{id:"nm-live-pink-neon",cx:"50%",cy:"50%",r:"50%",children:[r.jsx("stop",{offset:"0%",stopColor:"#FF5E7E",stopOpacity:"0.5"}),r.jsx("stop",{offset:"60%",stopColor:"#FF5E7E",stopOpacity:"0.16"}),r.jsx("stop",{offset:"100%",stopColor:"#FF5E7E",stopOpacity:"0"})]})]}),i===1&&r.jsxs("g",{children:[r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"192",cy:"116",r:"56",fill:"url(#nm-live-warm-glow)"}),r.jsx("circle",{className:"nm-sb-star-1",cx:"72",cy:"30",r:"1.8",fill:"#FFF4C2"}),r.jsx("circle",{className:"nm-sb-star-2",cx:"256",cy:"24",r:"1.6",fill:"#E4ECFF"}),r.jsx("circle",{className:"nm-sb-star-3",cx:"348",cy:"40",r:"1.5",fill:"#FFF3C4"}),r.jsx("circle",{className:"nm-sb-breeze-1",cx:"110",cy:"136",r:"2",fill:"#FFE28A"}),r.jsx("circle",{className:"nm-sb-breeze-2",cx:"290",cy:"128",r:"1.8",fill:"#FFD17A"}),r.jsxs("g",{fill:"none",stroke:"#FFF6E5",strokeWidth:"2.8",strokeLinecap:"round",opacity:"0.55",children:[r.jsx("path",{className:"nm-sb-steam-1",d:"M210 144 Q202 132 211 122"}),r.jsx("path",{className:"nm-sb-steam-2",d:"M222 146 Q230 135 221 124"})]})]}),i===2&&r.jsxs("g",{children:[r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"54",cy:"42",r:"24",fill:"url(#nm-live-warm-glow)"}),r.jsx("circle",{className:"nm-sb-bulb-halo-alt",cx:"128",cy:"24",r:"26",fill:"url(#nm-live-warm-glow)"}),r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"292",cy:"24",r:"26",fill:"url(#nm-live-warm-glow)"}),r.jsx("circle",{className:"nm-sb-bulb-halo-alt",cx:"366",cy:"44",r:"24",fill:"url(#nm-live-warm-glow)"}),r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"210",cy:"138",r:"64",fill:"url(#nm-live-warm-glow)",opacity:"0.5"}),r.jsxs("g",{fill:"none",stroke:"#FFF6E5",strokeWidth:"3",strokeLinecap:"round",opacity:"0.55",children:[r.jsx("path",{className:"nm-sb-steam-1",d:"M206 140 Q198 126 208 114"}),r.jsx("path",{className:"nm-sb-steam-2",d:"M224 142 Q232 128 222 116"}),r.jsx("path",{className:"nm-sb-steam-3",d:"M190 144 Q183 132 192 120",strokeWidth:"2.2"})]}),r.jsx("circle",{className:"nm-sb-breeze-1",cx:"88",cy:"118",r:"2",fill:"#FFE599"}),r.jsx("circle",{className:"nm-sb-breeze-2",cx:"322",cy:"112",r:"2",fill:"#4DD0E1"})]}),i===3&&r.jsxs("g",{children:[r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"218",cy:"122",r:"60",fill:"url(#nm-live-warm-glow)",opacity:"0.55"}),r.jsx("circle",{className:"nm-sb-bulb-halo-alt",cx:"164",cy:"112",r:"22",fill:"url(#nm-live-warm-glow)"}),r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"304",cy:"114",r:"22",fill:"url(#nm-live-warm-glow)"}),r.jsxs("g",{fill:"none",stroke:"#FFF8EA",strokeWidth:"3",strokeLinecap:"round",opacity:"0.62",children:[r.jsx("path",{className:"nm-sb-steam-1",d:"M268 142 Q260 128 270 116"}),r.jsx("path",{className:"nm-sb-steam-2",d:"M282 144 Q290 130 280 118"}),r.jsx("path",{className:"nm-sb-steam-3",d:"M275 136 Q268 122 277 108",strokeWidth:"2.2"})]}),r.jsx("circle",{className:"nm-sb-star-1",cx:"84",cy:"24",r:"1.7",fill:"#FFF3C4"}),r.jsx("circle",{className:"nm-sb-star-2",cx:"332",cy:"28",r:"1.6",fill:"#DCE8FF"}),r.jsx("circle",{className:"nm-sb-breeze-1",cx:"98",cy:"134",r:"2",fill:"#FFD57A"}),r.jsx("circle",{className:"nm-sb-breeze-2",cx:"348",cy:"128",r:"2",fill:"#80DEEA"})]}),i===4&&r.jsxs("g",{children:[r.jsx("circle",{className:"nm-sb-neon-a",cx:"132",cy:"78",r:"34",fill:"url(#nm-live-cyan-neon)"}),r.jsx("circle",{className:"nm-sb-neon-b",cx:"292",cy:"76",r:"36",fill:"url(#nm-live-pink-neon)"}),r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"212",cy:"82",r:"30",fill:"url(#nm-live-warm-glow)",opacity:"0.65"}),r.jsx("circle",{className:"nm-sb-bulb-halo-alt",cx:"68",cy:"34",r:"22",fill:"url(#nm-live-warm-glow)"}),r.jsxs("g",{fill:"none",stroke:"#FFF6E5",strokeWidth:"2.8",strokeLinecap:"round",opacity:"0.58",children:[r.jsx("path",{className:"nm-sb-steam-1",d:"M138 148 Q130 134 140 120"}),r.jsx("path",{className:"nm-sb-steam-2",d:"M158 150 Q166 136 156 122"}),r.jsx("path",{className:"nm-sb-steam-3",d:"M174 148 Q168 135 176 124",strokeWidth:"2.2"})]}),r.jsx("circle",{className:"nm-sb-star-1",cx:"214",cy:"22",r:"1.8",fill:"#FFE699"}),r.jsx("circle",{className:"nm-sb-star-2",cx:"364",cy:"30",r:"1.6",fill:"#FF8DA6"}),r.jsx("circle",{className:"nm-sb-breeze-1",cx:"84",cy:"116",r:"2",fill:"#4DD0E1"}),r.jsx("circle",{className:"nm-sb-breeze-2",cx:"348",cy:"118",r:"2",fill:"#FF5E7E"})]}),i===5&&r.jsxs("g",{children:[r.jsxs("g",{className:"nm-sb-spark-a",children:[r.jsx("circle",{cx:"52",cy:"38",r:"28",fill:"url(#nm-live-warm-glow)",opacity:"0.55"}),r.jsx("circle",{cx:"48",cy:"34",r:"2.2",fill:"#FFE082"}),r.jsx("circle",{cx:"64",cy:"46",r:"1.8",fill:"#FF8A80"}),r.jsx("circle",{cx:"38",cy:"50",r:"1.6",fill:"#FFF3C4"})]}),r.jsxs("g",{className:"nm-sb-spark-b",children:[r.jsx("circle",{cx:"372",cy:"36",r:"30",fill:"url(#nm-live-pink-neon)",opacity:"0.52"}),r.jsx("circle",{cx:"368",cy:"32",r:"2.2",fill:"#FF9EBB"}),r.jsx("circle",{cx:"384",cy:"44",r:"1.8",fill:"#FFE082"}),r.jsx("circle",{cx:"354",cy:"48",r:"1.6",fill:"#FFF3C4"})]}),r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"210",cy:"108",r:"68",fill:"url(#nm-live-warm-glow)",opacity:"0.48"}),r.jsxs("g",{fill:"none",stroke:"#FFF6E5",strokeWidth:"2.8",strokeLinecap:"round",opacity:"0.56",children:[r.jsx("path",{className:"nm-sb-steam-1",d:"M74 156 Q66 142 76 128"}),r.jsx("path",{className:"nm-sb-steam-2",d:"M352 156 Q360 142 350 128"}),r.jsx("path",{className:"nm-sb-steam-3",d:"M112 152 Q105 140 114 128",strokeWidth:"2.2"})]}),r.jsx("circle",{className:"nm-sb-star-1",cx:"152",cy:"24",r:"1.7",fill:"#FFF4C2"}),r.jsx("circle",{className:"nm-sb-star-2",cx:"268",cy:"22",r:"1.7",fill:"#FFD54F"}),r.jsx("circle",{className:"nm-sb-star-3",cx:"210",cy:"16",r:"1.5",fill:"#E4ECFF"})]})]})}function yh({level:i}){const a=so(i),c=i===3?"#1A243B":i===4?"#1B1530":"#24182F",f=i===3?"#3B2F37":i===4?"#381C3E":"#42252A";return r.jsxs("svg",{viewBox:"0 0 420 220",preserveAspectRatio:"xMidYMax slice","aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"},children:[r.jsxs("defs",{children:[r.jsxs("linearGradient",{id:`nm-lv${i}-sky`,x1:"0%",y1:"0%",x2:"0%",y2:"100%",children:[r.jsx("stop",{offset:"0%",stopColor:c}),r.jsx("stop",{offset:"100%",stopColor:f})]}),r.jsxs("radialGradient",{id:`nm-lv${i}-glow`,cx:"50%",cy:"45%",r:"55%",children:[r.jsx("stop",{offset:"0%",stopColor:a.themeColor,stopOpacity:"0.4"}),r.jsx("stop",{offset:"60%",stopColor:a.accentColor,stopOpacity:"0.14"}),r.jsx("stop",{offset:"100%",stopColor:a.themeColor,stopOpacity:"0"})]})]}),r.jsx("rect",{width:"420",height:"220",fill:`url(#nm-lv${i}-sky)`}),r.jsxs("g",{children:[r.jsx("circle",{className:"nm-sb-star-1",cx:"56",cy:"24",r:"1.8",fill:"#FFE8A3"}),r.jsx("circle",{className:"nm-sb-star-2",cx:"164",cy:"18",r:"1.5",fill:"#DCE4FF"}),r.jsx("circle",{className:"nm-sb-star-3",cx:"318",cy:"26",r:"1.8",fill:"#FFD77A"})]}),r.jsx("rect",{width:"420",height:"220",fill:`url(#nm-lv${i}-glow)`}),r.jsx("rect",{x:"0",y:"180",width:"420",height:"40",fill:"#1D192B"}),r.jsx("path",{d:"M0 180 L420 180",stroke:a.themeColor,strokeWidth:"2",opacity:"0.55"}),i===3&&r.jsxs("g",{transform:"translate(86, 62)",children:[r.jsx("rect",{x:"0",y:"24",width:"248",height:"94",rx:"18",fill:"#3D5263",stroke:"#1E2B38",strokeWidth:"3"}),r.jsx("rect",{x:"18",y:"42",width:"154",height:"46",rx:"8",fill:"#FFE29E",opacity:"0.88",stroke:"#5E3C24",strokeWidth:"2.5"}),r.jsx("rect",{x:"0",y:"76",width:"248",height:"10",fill:a.themeColor,opacity:"0.88"}),r.jsx("circle",{cx:"52",cy:"118",r:"20",fill:"#232533",stroke:"#8C99A8",strokeWidth:"4"}),r.jsx("circle",{cx:"198",cy:"118",r:"20",fill:"#232533",stroke:"#8C99A8",strokeWidth:"4"}),r.jsxs("g",{fill:"none",stroke:"#FFF4DC",strokeWidth:"3",strokeLinecap:"round",children:[r.jsx("path",{className:"nm-sb-steam-1",d:"M62 22 Q54 10 64 0"}),r.jsx("path",{className:"nm-sb-steam-2",d:"M98 20 Q106 8 96 -2"})]})]}),i===4&&r.jsxs("g",{children:[r.jsx("rect",{x:"64",y:"34",width:"292",height:"46",rx:"10",fill:"#261433",stroke:a.themeColor,strokeWidth:"3.5"}),r.jsx("rect",{x:"74",y:"42",width:"272",height:"30",rx:"6",fill:"none",stroke:a.accentColor,strokeWidth:"2",opacity:"0.85"}),r.jsx("circle",{cx:"110",cy:"126",r:"26",fill:a.themeColor,opacity:"0.16"}),r.jsx("circle",{cx:"310",cy:"126",r:"26",fill:a.accentColor,opacity:"0.16"}),r.jsx("path",{d:"M40 162 L380 162",stroke:a.themeColor,strokeWidth:"3",strokeDasharray:"10 8",opacity:"0.65"}),r.jsx("rect",{x:"52",y:"148",width:"6",height:"34",fill:"#6E7A94"}),r.jsx("rect",{x:"208",y:"148",width:"6",height:"34",fill:"#6E7A94"}),r.jsx("rect",{x:"362",y:"148",width:"6",height:"34",fill:"#6E7A94"})]}),i===5&&r.jsxs("g",{children:[r.jsxs("g",{stroke:a.themeColor,strokeWidth:"2.4",strokeLinecap:"round",opacity:"0.85",children:[r.jsx("line",{x1:"76",y1:"36",x2:"76",y2:"18"}),r.jsx("line",{x1:"76",y1:"36",x2:"90",y2:"26"}),r.jsx("line",{x1:"76",y1:"36",x2:"62",y2:"26"}),r.jsx("line",{x1:"76",y1:"36",x2:"88",y2:"48"}),r.jsx("line",{x1:"76",y1:"36",x2:"64",y2:"48"})]}),r.jsxs("g",{stroke:a.accentColor,strokeWidth:"2.4",strokeLinecap:"round",opacity:"0.85",children:[r.jsx("line",{x1:"346",y1:"44",x2:"346",y2:"26"}),r.jsx("line",{x1:"346",y1:"44",x2:"360",y2:"34"}),r.jsx("line",{x1:"346",y1:"44",x2:"332",y2:"34"}),r.jsx("line",{x1:"346",y1:"44",x2:"358",y2:"56"}),r.jsx("line",{x1:"346",y1:"44",x2:"334",y2:"56"})]}),r.jsx("path",{d:"M40 94 Q210 52 380 94 L394 180 L26 180 Z",fill:"#3A1D2E",stroke:a.themeColor,strokeWidth:"3.2"}),r.jsx("rect",{x:"86",y:"76",width:"248",height:"40",rx:"10",fill:"#591C32",stroke:"#FFE082",strokeWidth:"3"}),r.jsx("circle",{cx:"144",cy:"148",r:"20",fill:"#FFD54F",opacity:"0.22"}),r.jsx("circle",{cx:"276",cy:"148",r:"20",fill:"#FF5E7E",opacity:"0.22"})]})]})}function ao({level:i,mode:a="game",celebrate:c=!1,className:f="",style:d,children:p}){gh();const x=so(i),j=Td[i],b={position:"relative",width:"100%",height:a==="game"?"100%":void 0,minHeight:a==="preview"?140:a==="home"?176:void 0,borderBottom:`2px solid ${x.themeColor}77`,boxShadow:c?`inset 0 0 42px ${x.themeColor}66`:void 0,overflow:"hidden",backgroundColor:"#14182b",...d};return r.jsxs("div",{"data-stall-level":i,"data-stall-mode":a,className:f,style:b,children:[j?r.jsxs(r.Fragment,{children:[r.jsx("img",{src:j,alt:"","aria-hidden":"true",draggable:!1,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:a==="game"?"center 62%":"center 52%",display:"block",pointerEvents:"none",userSelect:"none"}}),r.jsx(xh,{level:i})]}):r.jsx(yh,{level:i}),c&&r.jsx("div",{"aria-hidden":"true",className:"nm-sb-celebrate-ring",style:{position:"absolute",inset:0,background:`radial-gradient(circle at 50% 45%, ${x.themeColor}4a 0%, transparent 66%)`,pointerEvents:"none",zIndex:1}}),r.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,background:a==="game"?"linear-gradient(180deg, rgba(12,15,29,0.56) 0%, rgba(12,15,29,0.16) 45%, rgba(12,15,29,0.44) 100%)":"linear-gradient(180deg, rgba(12,15,29,0.34) 0%, rgba(12,15,29,0.06) 55%, rgba(12,15,29,0.42) 100%)",pointerEvents:"none",zIndex:1}}),r.jsx("div",{style:{position:"relative",zIndex:2,width:"100%",height:"100%"},children:p})]})}const bh=`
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

.nm-gb-customers--triple {
  gap: 3px;
  padding: 0;
  margin: 0 -4px;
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

.nm-gb-customer-slot--selectable {
  cursor: pointer;
  border-radius: 14px;
  outline: 2px solid rgba(77, 208, 225, 0.92);
  outline-offset: -1px;
  background: radial-gradient(circle at 50% 62%, rgba(77, 208, 225, 0.24) 0%, rgba(18, 32, 52, 0.14) 76%);
  box-shadow: 0 0 18px rgba(77, 208, 225, 0.45), inset 0 0 12px rgba(77, 208, 225, 0.22);
  transition: transform 140ms ease, box-shadow 160ms ease;
}

.nm-gb-customer-slot--selectable:active {
  transform: scale(0.97);
}

.nm-gb-select-prompt-pill {
  position: absolute;
  top: 52%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 9;
  padding: 4px 9px;
  border-radius: 999px;
  background: linear-gradient(135deg, #4dd0e1, #26c6da);
  color: #0b2229;
  font-size: 10.5px;
  font-weight: 900;
  border: 1.5px solid #ffffff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55), 0 0 12px rgba(77, 208, 225, 0.78);
  white-space: nowrap;
  pointer-events: none;
  animation: nm-pop-in 200ms cubic-bezier(0.22, 1.35, 0.36, 1) both;
}

.nm-gb-customers--triple .nm-gb-select-prompt-pill {
  padding: 3px 7px;
  font-size: 9.5px;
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

.nm-gb-customers--triple .nm-gb-empty-pill {
  padding: 4px 7px;
  font-size: 9.5px;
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

.nm-gb-comic-bubble--foodie {
  background: #fff5e8;
  border-color: #6b2e0e;
  box-shadow: 0 3px 0 #6b2e0e, 0 0 12px rgba(255, 138, 61, 0.42);
}

.nm-gb-comic-bubble--blogger {
  background: #fff4f8;
  border-color: #5c2238;
  box-shadow: 0 3px 0 #5c2238, 0 0 12px rgba(255, 118, 164, 0.4);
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

.nm-gb-comic-bubble--foodie .nm-gb-comic-tail-fill {
  border-top-color: #fff5e8;
}

.nm-gb-comic-bubble--blogger .nm-gb-comic-tail-fill {
  border-top-color: #fff4f8;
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

.nm-gb-bubble-badge--foodie {
  background: linear-gradient(135deg, #ffb469, #ff7a29);
  color: #2b1204;
}

.nm-gb-bubble-badge--blogger {
  background: linear-gradient(135deg, #ff9ec2, #ff6b9d);
  color: #2b0e1a;
}

.nm-gb-bubble-badge--broken {
  background: #e1e5f2;
  color: #464d66;
  border-color: #6b728e;
}

.nm-gb-bubble-badge--expired {
  background: #d9def0;
  color: #2c334d;
}

.nm-gb-customers--triple .nm-gb-comic-bubble-wrap {
  max-width: 100%;
  margin-bottom: 4px;
}

.nm-gb-customers--triple .nm-gb-comic-bubble {
  padding: 4px 6px 5px;
  font-size: 9.5px;
  line-height: 1.22;
  border-radius: 12px;
  border-width: 2px;
}

.nm-gb-customers--triple .nm-gb-bubble-badge {
  right: 4px;
  top: -9px;
  padding: 1px 5px;
  font-size: 8px;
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

.nm-gb-customers--triple .nm-gb-standee-stage {
  height: clamp(108px, 16.5vh, 148px);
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

.nm-gb-customers--triple .nm-gb-delivery-ring-badge {
  width: 34px;
  height: 34px;
  top: 0;
  right: 2px;
}

.nm-gb-customers--triple .nm-gb-timer-ring {
  width: 34px;
  height: 34px;
}

.nm-gb-customers--triple .nm-gb-timer-num {
  font-size: 9.5px;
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

.nm-gb-body-orders--multi {
  max-width: 170px;
  flex-wrap: wrap;
}

.nm-gb-customers--triple .nm-gb-body-orders {
  gap: 2px;
  padding: 2px;
  border-radius: 10px;
  bottom: 4px;
  max-width: 100%;
}

.nm-gb-customers--triple .nm-gb-body-orders--multi {
  max-width: 100%;
}

.nm-gb-order-slot {
  position: relative;
  width: 58px;
  height: 58px;
  border-radius: 13px;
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

@keyframes nm-strict-breath {
  0%, 100% {
    border-color: #ff85b3;
    box-shadow: 0 0 6px rgba(255, 118, 164, 0.55), inset 0 0 5px rgba(255, 213, 79, 0.25);
    transform: scale(1);
  }
  50% {
    border-color: #ffd54f;
    box-shadow: 0 0 14px rgba(255, 213, 79, 0.92), inset 0 0 8px rgba(255, 118, 164, 0.45);
    transform: scale(1.06);
  }
}

.nm-gb-order-slot--strict-next {
  border-style: solid;
  border-width: 2px;
  border-color: #ffd54f;
  background: rgba(255, 118, 164, 0.24);
  animation: nm-strict-breath 1.25s ease-in-out infinite;
}

.nm-gb-order-slot--compact {
  width: 52px;
  height: 52px;
  border-radius: 11px;
}

.nm-gb-order-slot--multi {
  width: 46px;
  height: 46px;
  border-radius: 10px;
}

.nm-gb-customers--triple .nm-gb-order-slot {
  width: clamp(44px, 11.8vw, 54px);
  height: clamp(44px, 11.8vw, 54px);
  border-radius: 10px;
}

.nm-gb-customers--triple .nm-gb-order-slot--compact {
  width: clamp(36px, 9.7vw, 45px);
  height: clamp(36px, 9.7vw, 45px);
  border-radius: 9px;
}

.nm-gb-customers--triple .nm-gb-order-slot--multi {
  width: clamp(35px, 9.4vw, 43px);
  height: clamp(35px, 9.4vw, 43px);
  border-radius: 8px;
}

.nm-gb-order-seq {
  position: absolute;
  left: -4px;
  top: -5px;
  z-index: 2;
  min-width: 15px;
  height: 15px;
  padding: 0 2px;
  border-radius: 999px;
  background: #ff5e8e;
  color: #fffdf8;
  border: 1.5px solid #2b1608;
  font-size: 10px;
  font-weight: 900;
  line-height: 12px;
  text-align: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
  pointer-events: none;
}

.nm-gb-order-seq--next {
  background: #ffd54f;
  color: #2b1608;
}

.nm-gb-order-seq--done {
  background: #5ce69a;
  color: #0e2418;
}

.nm-gb-order-seq--broken {
  background: #7b839e;
  color: #f0f2fa;
  border-color: #23283d;
}

.nm-gb-customers--triple .nm-gb-order-seq {
  left: -3px;
  top: -4px;
  min-width: 13px;
  height: 13px;
  font-size: 8.5px;
  line-height: 10px;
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

.nm-gb-customers--triple .nm-gb-check-badge {
  right: -3px;
  bottom: -3px;
  width: 13px;
  height: 13px;
  font-size: 8.5px;
}

/* ====== 中部区：紧致压缩边框及背景占位，让杂乱食物群贴满框内无多余上下空位 ====== */
.nm-gb-mid {
  flex: 0 0 auto;
  min-height: 0;
  position: relative;
  z-index: 4;
  padding: 5px 12px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #171b2d;
  overflow: hidden;
}

.nm-gb-mat {
  position: relative;
  width: min(100%, 396px, calc(clamp(216px, 33.5vh, 268px) * 100 / 68));
  aspect-ratio: 100 / 68;
  max-height: clamp(216px, 33.5vh, 268px);
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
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
    inset 0 8px 20px rgba(0, 0, 0, 0.44),
    inset 0 0 0 4px rgba(255, 244, 224, 0.032),
    0 5px 16px rgba(6, 9, 20, 0.4);
  overflow: hidden;
}

.nm-gb-board-layer {
  position: relative;
  flex: 0 0 auto;
}

@keyframes nm-wok-toss-mat {
  0% { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
  18% { transform: translate3d(-4px, -6px, 0) rotate(-1.5deg) scale(1.015); }
  38% { transform: translate3d(5px, -8px, 0) rotate(1.7deg) scale(1.025); }
  58% { transform: translate3d(-4px, 3px, 0) rotate(-1.1deg) scale(0.99); }
  78% { transform: translate3d(3px, -3px, 0) rotate(0.7deg) scale(1.008); }
  100% { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
}

@keyframes nm-wok-toss-board {
  0% { transform: scale(1) rotate(0deg); }
  28% { transform: scale(1.04) translateY(-4px) rotate(-1.2deg); }
  62% { transform: scale(0.97) translateY(2px) rotate(1deg); }
  100% { transform: scale(1) rotate(0deg); }
}

.nm-gb-mat--shuffling {
  animation: nm-wok-toss-mat 420ms cubic-bezier(0.22, 1.35, 0.36, 1) both;
  border-color: rgba(255, 183, 77, 0.72);
  box-shadow:
    inset 0 8px 20px rgba(0, 0, 0, 0.44),
    0 0 22px rgba(255, 148, 64, 0.56);
}

.nm-gb-board--shuffling {
  animation: nm-wok-toss-board 420ms cubic-bezier(0.22, 1.35, 0.36, 1) both;
}

.nm-gb-callnext-banner {
  position: absolute;
  left: 8px;
  right: 8px;
  top: 8px;
  margin: 0 auto;
  z-index: 250;
  width: fit-content;
  max-width: calc(100% - 16px);
  padding: 5px 7px 5px 10px;
  border-radius: 999px;
  background: rgba(12, 24, 38, 0.92);
  border: 1.5px solid rgba(77, 208, 225, 0.85);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.55), 0 0 14px rgba(77, 208, 225, 0.32);
  color: #e4fbff;
  font-size: 10.5px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  animation: nm-pop-in 200ms cubic-bezier(0.22, 1.35, 0.36, 1) both;
}

.nm-gb-callnext-cancel {
  border: none;
  border-radius: 999px;
  padding: 2px 8px;
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
  font-size: 10px;
  font-weight: 800;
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

.nm-gb-toolbar--quad {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px;
  width: 100%;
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
  transition: transform 110ms ease, opacity 160ms ease, border-color 160ms ease, box-shadow 160ms ease;
}

.nm-gb-toolbar--quad .nm-gb-tool-btn {
  height: 44px;
  padding: 4px 6px;
  border-radius: 11px;
  flex-direction: column;
  align-items: stretch;
  justify-content: space-between;
  gap: 2px;
}

.nm-gb-tool-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2px;
  width: 100%;
}

.nm-gb-tool-icon {
  font-size: 13px;
  line-height: 1;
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

.nm-gb-tool-btn--shuffle {
  border-color: rgba(255, 138, 61, 0.56);
  background: linear-gradient(135deg, rgba(84, 48, 34, 0.96), rgba(44, 30, 48, 0.96));
}

.nm-gb-tool-btn--callnext {
  border-color: rgba(77, 208, 225, 0.56);
  background: linear-gradient(135deg, rgba(32, 58, 92, 0.96), rgba(24, 34, 62, 0.96));
}

.nm-gb-tool-btn--selecting {
  border-color: #4dd0e1;
  box-shadow: 0 0 0 2px rgba(77, 208, 225, 0.45), 0 0 14px rgba(77, 208, 225, 0.55);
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

.nm-gb-toolbar--quad .nm-gb-tool-name {
  font-size: 10.5px;
  font-weight: 800;
  line-height: 1.15;
  text-align: center;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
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

.nm-gb-toolbar--quad .nm-gb-tool-count {
  min-width: 20px;
  height: 16px;
  padding: 0 4px;
  font-size: 9.5px;
}

.nm-gb-tool-count--orange {
  background: #ffab5e;
  color: #2b1204;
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

.nm-gb-bonus-strip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 800;
  color: var(--nm-neon-green);
  line-height: 1.15;
}

/* 暂停弹层 */
.nm-gb-pause-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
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
`;function cn(i){if(!i)return null;const a=i.getBoundingClientRect();return a.width===0&&a.height===0?null:{x:a.left+a.width/2,y:a.top+a.height/2}}const kh=["①","②","③","④","⑤"];function vh(i){return kh[i-1]??String(i)}function wh({week:i,sessionKey:a,stallLevel:c,soundEnabled:f,tutorialSeen:d,onToggleSound:p,onDismissTutorial:x,onBackHome:j,onRestart:b,onGameWon:v,onGameFailed:M}){const I=P.useMemo(()=>ih(i),[i]),[w,A]=P.useState(()=>yl(I,{initialStatus:"playing",startMs:0})),[F,R]=P.useState(!1),[z,Q]=P.useState(!1),[N,U]=P.useState({width:380,height:258}),[O,E]=P.useState(!1),[D,m]=P.useState({}),[g,C]=P.useState(null),[W,re]=P.useState({}),[q,V]=P.useState({}),[ae,ce]=P.useState({}),[ie,me]=P.useState({}),[K,ne]=P.useState(null),[Z,S]=P.useState({}),[$,ve]=P.useState(!1),[X,fe]=P.useState(!1),xe=P.useRef(null),Te=P.useRef(null),ke=P.useRef(null),Re=P.useRef(new Map),Ke=P.useRef(new Map),Fn=P.useRef(new Map),dn=P.useRef(new Map),nr=P.useRef(performance.now()),rr=P.useRef(0),Gt=P.useRef(null),En=P.useRef(null),fn=P.useRef([]),or=P.useCallback(()=>{for(const L of fn.current)window.clearTimeout(L);fn.current=[]},[]),nt=P.useCallback((L,te)=>{const se=window.setTimeout(()=>{fn.current=fn.current.filter(Ce=>Ce!==se),L()},te);return fn.current.push(se),se},[]);P.useEffect(()=>{var L;or(),(L=ke.current)==null||L.clear(),A(yl(I,{initialStatus:"playing",startMs:0})),R(!1),Q(!1),E(!1),m({}),C(null),re({}),V({}),ce({}),me({}),ne(null),S({}),ve(!1),fe(!1),nr.current=performance.now(),rr.current=0,Gt.current=null,En.current=null},[I,a,or]),P.useEffect(()=>()=>{or()},[or]),P.useEffect(()=>{const L=xe.current;if(!L)return;const te=()=>{const Ce=L.getBoundingClientRect();Ce.width>0&&Ce.height>0&&U({width:Ce.width,height:Ce.height})};if(te(),typeof ResizeObserver>"u")return;const se=new ResizeObserver(te);return se.observe(L),()=>se.disconnect()},[]);const Zt=P.useCallback(()=>{const L=Gt.current??performance.now();return Math.max(0,Math.round(L-nr.current-rr.current))},[]);P.useEffect(()=>{if(F){Gt.current===null&&(Gt.current=performance.now());return}Gt.current!==null&&(rr.current+=performance.now()-Gt.current,Gt.current=null)},[F]),P.useEffect(()=>{if(F||w.status!=="playing")return;const L=window.setInterval(()=>{const te=Zt();A(se=>se.status!=="playing"?se:Fr(se,{type:"SYNC_TIME",elapsedMs:te}))},100);return()=>window.clearInterval(L)},[F,w.status,Zt]);const Kt=P.useRef(new Set);P.useEffect(()=>{Kt.current.clear()},[I,a]),P.useEffect(()=>{var L;if(w.status==="playing")for(const te of w.lastEvents){if(te.type!=="timer_expired"||Kt.current.has(te.customerUid))continue;Kt.current.add(te.customerUid),J.playTimerExpired();const se=cn(Ke.current.get(te.slotIndex));se&&((L=ke.current)==null||L.spawnToast({text:"超时啦 · 不扣分不判负",subText:"继续出餐就行~",x:se.x,y:se.y+8,tone:"info",durationMs:1200}))}},[w.lastEvents,w.status]);const Wt=P.useCallback(L=>{re(te=>({...te,[L]:!1})),window.requestAnimationFrame(()=>{re(te=>({...te,[L]:!0})),nt(()=>{re(te=>{const se={...te};return delete se[L],se})},290)})},[nt]),ir=Vt(w,"callNext");P.useEffect(()=>{if(!X)return;if(F||!ir){fe(!1);return}const L=te=>{te.key==="Escape"&&fe(!1)};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[X,F,ir]);const lr=P.useCallback((L,te)=>{const se=new Map;for(let je=0;je<5;je+=1){const Ve=cn(dn.current.get(je));Ve&&se.set(je,Ve)}const Ce=new Map,Le=new Map;for(let je=0;je<w.activeCustomers.length;je+=1){const Ve=cn(Ke.current.get(je));Ve&&Ce.set(je,Ve);const Xe=w.activeCustomers[je];if(Xe)for(let mn=0;mn<Xe.items.length;mn+=1){const ze=cn(Fn.current.get(`${je}_${mn}`));ze&&Le.set(`${je}_${mn}`,ze)}}const Fe=cn(Te.current)??{x:window.innerWidth/2,y:window.innerHeight*.45};return{startPt:L,startRotation:te,trayPoints:se,customerCardPoints:Ce,customerItemPoints:Le,boardCenter:Fe}},[w.activeCustomers]),sr=P.useCallback((L,te,se)=>{var ze,fr,Tn,hn,rn;const Ce=te.lastEvents,Le=se.startPt??se.boardCenter,Fe=se.startRotation??0;let je=220;for(const pe of Ce){if(pe.type==="tile_to_customer"&&!pe.isChain){const Pe=`${pe.customerUid}_${pe.itemIndex}`,Se=`${pe.customerSlotIndex}_${pe.itemIndex}`,Me=se.customerItemPoints.get(Se)??se.customerCardPoints.get(pe.customerSlotIndex)??{x:window.innerWidth/2,y:120};J.playServe(pe.combo),V(Qe=>({...Qe,[Pe]:!0})),(ze=ke.current)==null||ze.launchFood({foodId:pe.foodId,from:Le,to:Me,size:60,durationMs:205,startRotation:Fe,onLand:()=>{var Qe;V(We=>{const at={...We};return delete at[Pe],at}),Wt(`cust_${Pe}`),(Qe=ke.current)==null||Qe.spawnBurst({x:Me.x,y:Me.y,count:6})}}),pe.combo>=2&&pe.comboBonus>0&&((fr=ke.current)==null||fr.spawnToast({text:`${pe.combo} 连击 +${pe.comboBonus}`,x:Me.x,y:Me.y-22,tone:"combo",delayMs:120,durationMs:780})),je=Math.max(je,240)}if(pe.type==="tile_to_tray"){const Pe=se.trayPoints.get(pe.trayIndex)??{x:window.innerWidth/2,y:window.innerHeight-110};J.playToTray(),ce(Se=>({...Se,[pe.trayIndex]:!0})),(Tn=ke.current)==null||Tn.launchFood({foodId:pe.foodId,from:Le,to:Pe,size:56,durationMs:195,startRotation:Fe,onLand:()=>{ce(Se=>{const Me={...Se};return delete Me[pe.trayIndex],Me}),Wt(`tray_${pe.trayIndex}`)}}),je=Math.max(je,220)}if(pe.type==="tiles_uncovered"&&pe.tileUids.length>0){const Pe={};for(const Se of pe.tileUids)Pe[Se]=!0;m(Se=>({...Se,...Pe})),nt(()=>{m(Se=>{const Me={...Se};for(const Qe of pe.tileUids)delete Me[Qe];return Me})},340)}}const Ve=Ce.filter(pe=>pe.type==="blogger_order_broken");for(const pe of Ve){const Pe=se.customerCardPoints.get(pe.slotIndex)??{x:window.innerWidth/2,y:120};(hn=ke.current)==null||hn.spawnToast({text:"乱序啦 · 仍可继续出餐",x:Pe.x,y:Math.max(86,Pe.y-12),tone:"info",delayMs:140,durationMs:1280})}const Xe=Ce.filter(pe=>pe.type==="tile_to_customer"&&pe.isChain);if(Xe.length>0){const pe={},Pe={};for(const Se of Xe){Pe[`${Se.customerUid}_${Se.itemIndex}`]=!0;const Me=Se.fromTrayIndex;if(Me===void 0)continue;const Qe=L.tiles.find(We=>We.uid===Se.tileUid);Qe&&(pe[Me]=Qe)}Object.keys(pe).length>0&&me(Se=>({...Se,...pe})),Object.keys(Pe).length>0&&V(Se=>({...Se,...Pe})),(rn=ke.current)==null||rn.spawnToast({text:`连锁解套 ×${Xe.length}！`,subText:Xe.length>=2?"多米诺爆单爽翻天~":"空盘秒腾位！",x:se.boardCenter.x,y:se.boardCenter.y-28,tone:"chain",delayMs:165,durationMs:1080}),Xe.forEach((Se,Me)=>{var Dt,At;const Qe=190+Me*120,We=Se.fromTrayIndex??0,at=`${Se.customerUid}_${Se.itemIndex}`,xo=((Dt=L.activeCustomers[Se.customerSlotIndex])==null?void 0:Dt.uid)===Se.customerUid,De=se.trayPoints.get(We)??{x:window.innerWidth/2,y:window.innerHeight-110},ct=(xo?se.customerItemPoints.get(`${Se.customerSlotIndex}_${Se.itemIndex}`):void 0)??se.customerCardPoints.get(Se.customerSlotIndex)??{x:window.innerWidth/2,y:120};(At=ke.current)==null||At.launchFood({foodId:Se.foodId,from:De,to:ct,size:58,durationMs:215,delayMs:Qe,isChain:!0,onStart:()=>{me(Ge=>{if(!(We in Ge))return Ge;const Tt={...Ge};return delete Tt[We],Tt}),J.playChainServe(Se.chainStep),S(Ge=>({...Ge,[We]:!0})),nt(()=>{S(Ge=>{const Tt={...Ge};return delete Tt[We],Tt})},260)},onLand:()=>{var Ge,Tt;V(gn=>{if(!(at in gn))return gn;const Ln={...gn};return delete Ln[at],Ln}),Wt(`cust_card_${Se.customerSlotIndex}`),Wt(`cust_${at}`),(Ge=ke.current)==null||Ge.spawnBurst({x:ct.x,y:ct.y,color:"#5CE69A",count:9}),Se.comboBonus>0&&((Tt=ke.current)==null||Tt.spawnToast({text:`+${Se.comboBonus}`,x:ct.x+(Me%2===0?-34:34),y:ct.y+20,tone:"combo",durationMs:680}))}}),je=Math.max(je,Qe+250)})}Ce.filter(pe=>pe.type==="customer_completed").forEach((pe,Pe)=>{var We;const Se=240+Pe*140+(Xe.length>0&&Pe>0?180:0),Me=se.customerCardPoints.get(pe.slotIndex)??{x:window.innerWidth/2,y:120},Qe=[];pe.speedBonus>=50?Qe.push(`极速+${pe.speedBonus}`):pe.speedBonus>0&&Qe.push(`热乎+${pe.speedBonus}`),pe.specialBonus>0&&(pe.customerType==="delivery"?Qe.push(`准时达+${pe.specialBonus}`):pe.customerType==="foodie"?Qe.push(`大胃王+${pe.specialBonus}`):pe.customerType==="blogger"?Qe.push(`完美顺序+${pe.specialBonus}`):Qe.push(`彩蛋+${pe.specialBonus}`)),nt(()=>{pe.customerType==="foodie"?J.playFoodieComplete():pe.customerType==="blogger"&&pe.specialBonus>0?J.playBloggerPerfect():J.playCustomerComplete()},Se),(We=ke.current)==null||We.spawnToast({text:`+${pe.reputationGained} 口碑`,subText:Qe.length>0?Qe.join(" · "):void 0,x:Me.x,y:Math.max(76,Me.y-34),tone:pe.specialBonus>0?"special":"score",delayMs:Se,durationMs:pe.specialBonus>0?1280:980})}),te.status==="won"&&En.current!==a?(En.current=a,E(!0),nt(()=>{J.playWin(),v(te)},Math.max(580,je+220))):te.status==="failed"&&En.current!==a&&(En.current=a,nt(()=>{J.playFail(),M(te)},Math.max(420,je+160)))},[nt,Wt,a,v,M]),_r=P.useCallback(L=>{if(F||w.status!=="playing")return;if(X&&fe(!1),J.unlock(),L.coveredBy.length>0){J.playClick(),C(null),window.requestAnimationFrame(()=>C(L.uid)),nt(()=>C(Fe=>Fe===L.uid?null:Fe),240);return}const te=cn(Re.current.get(L.uid))??cn(Te.current)??{x:window.innerWidth/2,y:window.innerHeight/2},se=lr(te,L.rotation),Ce=Zt(),Le=Fr(w,{type:"CLICK_TILE",tileUid:L.uid,elapsedMs:Ce});if(Le===w){J.playClick();return}J.playPick(),A(Le),i===1&&!d&&!z&&(Q(!0),x()),sr(w,Le,se)},[F,w,X,lr,Zt,i,d,z,x,nt,sr]),Ir=P.useCallback(()=>{var se;if(F||!Vt(w,"undo"))return;fe(!1),J.unlock();const L=Fr(w,{type:"USE_TOOL",tool:"undo"});if(L===w)return;J.playUndo(),V({}),ce({}),me({}),A(L);const te=cn(Te.current);te&&((se=ke.current)==null||se.spawnToast({text:"撤回一步啦",x:te.x,y:te.y+40,tone:"info",durationMs:700}))},[F,w]),pn=P.useCallback(()=>{var Le,Fe;if(F||!Vt(w,"addTray"))return;fe(!1),J.unlock();const L=Fr(w,{type:"USE_TOOL",tool:"addTray"});if(L===w)return;J.playUnlockTray(),A(L);const te=L.lastEvents.find(je=>je.type==="tool_used"),se=te&&te.type==="tool_used"&&te.trayIndex!==void 0?te.trayIndex:4;ne(se),nt(()=>ne(null),580);const Ce=cn(dn.current.get(se));Ce&&((Le=ke.current)==null||Le.spawnBurst({x:Ce.x,y:Ce.y,color:"#4DD0E1",count:10}),(Fe=ke.current)==null||Fe.spawnToast({text:"第 5 盘已解锁！",x:Ce.x,y:Ce.y-36,tone:"unlock",durationMs:1050}))},[F,w,nt]),li=P.useCallback(()=>{var se,Ce;if(F||!Vt(w,"shuffle"))return;fe(!1),J.unlock();const L=Fr(w,{type:"USE_TOOL",tool:"shuffle"});if(L===w)return;J.playShuffle(),A(L),ve(!1),window.requestAnimationFrame(()=>{ve(!0),nt(()=>ve(!1),430)});const te=cn(Te.current);te&&((se=ke.current)==null||se.spawnBurst({x:te.x,y:te.y,color:"#FF9F43",count:10}),(Ce=ke.current)==null||Ce.spawnToast({text:"热锅颠一颠！",x:te.x,y:te.y-24,tone:"special",durationMs:920}))},[F,w,nt]),Xt=P.useCallback(L=>{var je;if(F||!Vt(w,"callNext")){fe(!1);return}J.unlock();const te=lr(),se=Fr(w,{type:"USE_TOOL",tool:"callNext",targetCustomerUid:L});if(fe(!1),se===w)return;J.playCallNext(),A(se);const Ce=se.lastEvents.find(Ve=>Ve.type==="customer_called_next"),Le=(Ce==null?void 0:Ce.slotIndex)??0,Fe=te.customerCardPoints.get(Le)??te.boardCenter;Wt(`cust_card_${Le}`),(je=ke.current)==null||je.spawnToast({text:"下位先来！",x:Fe.x,y:Math.max(74,Fe.y-24),tone:"unlock",durationMs:900}),sr(w,se,te)},[F,w,lr,Wt,sr]),ar=P.useCallback(()=>{if(!(F||!Vt(w,"callNext"))){if(J.unlock(),!X){J.playClick(),fe(!0);return}Xt(void 0)}},[F,w,X,Xt]),{boardPxWidth:Cl,boardPxHeight:si,tileSize:ai}=P.useMemo(()=>{const L=Math.max(200,N.width-8),te=Math.max(136,N.height-8),se=Math.min(L/Er,te/Mr);return{boardPxWidth:Math.round(se*Er),boardPxHeight:Math.round(se*Mr),tileSize:Math.round(se*Jn)}},[N.width,N.height]),Jt=P.useMemo(()=>w.tiles.filter(L=>L.status==="board").sort((L,te)=>L.layer-te.layer||L.uid.localeCompare(te.uid)),[w.tiles]),zr=P.useCallback((L,te)=>{const se=Te.current;if(te&&se&&(te.clientX!==0||te.clientY!==0)){const Ce=se.getBoundingClientRect();if(Ce.width>0&&Ce.height>0){const Le=(te.clientX-Ce.left)/Ce.width*Er,Fe=(te.clientY-Ce.top)/Ce.height*Mr;if(!ua(L,Le,Fe,Jn,0)){let je=null;for(let Ve=Jt.length-1;Ve>=0;Ve-=1){const Xe=Jt[Ve];if(ua(Xe,Le,Fe,Jn,0)){je=Xe;break}}if(!je)for(let Ve=Jt.length-1;Ve>=0;Ve-=1){const Xe=Jt[Ve];if(Xe.coveredBy.length===0&&ua(Xe,Le,Fe,Jn,1)){je=Xe;break}}if(je){_r(je);return}return}}}_r(L)},[Jt,_r]),fo=P.useMemo(()=>{if(i!==1||d||z)return null;const L=Jt.find(te=>te.coveredBy.length===0&&tr(w.activeCustomers,te.foodId,w.elapsedMs)!==null);return(L==null?void 0:L.uid)??null},[i,d,z,Jt,w.activeCustomers,w.elapsedMs]),po=P.useMemo(()=>{const L=new Map;for(const te of w.tiles)L.set(te.uid,te);return L},[w.tiles]),mo=W0(w),cr=ja(w.toolsRemaining),St=w.score+cr,[en,ur]=w.config.starThresholds,Mn=Math.max(w.benchmarkScore,ur,St,1),ci=Math.min(100,Math.round(w.score/Mn*100)),ui=Math.min(100,Math.round(St/Mn*100)),di=Math.min(100,Math.round(en/Mn*100)),ho=Math.min(100,Math.round(ur/Mn*100)),go=St>=ur?3:St>=en?2:1,Nn=w.traySlots.filter(L=>!L.locked),dr=Nn.filter(L=>L.tileUid!==null).length>=Math.max(1,Nn.length-1),pi=Vt(w,"undo"),tn=Vt(w,"addTray"),Br=Vt(w,"shuffle"),nn=w.traySlots.some(L=>L.locked),mt=w.activeCustomers.length>=3,Sl=i>=4||w.config.tools.shuffle>0||w.config.tools.callNext>0,Fl=(L,te)=>{if(!L)return r.jsx("div",{ref:De=>{De?Ke.current.set(te,De):Ke.current.delete(te)},className:"nm-gb-customer-slot nm-gb-customer-slot--empty","data-customer-slot":te,children:r.jsx("span",{className:"nm-gb-empty-pill",children:"已结账 · 歇口茶"})},`empty_${te}`);const se=L.items.filter(De=>!De.fulfilled).length,Ce=se===1&&L.items.length>=2,Le=oi(L),Fe=Le?Fa(L,w.elapsedMs):null,je=Fe!==null?Math.ceil(Fe/1e3):null,Ve=L.bonusTimerSec??18,Xe=Fe!==null?Math.max(0,Math.min(1,Fe/(Ve*1e3))):0,mn=je!==null&&je<=3?"#ff8a3d":je!==null&&je<=6?"#ffd54f":"#5ce69a",ze=mt?14:17.5,fr=2*Math.PI*ze,Tn=fr*(1-Xe),hn=se===0?"happy":Le&&je!==null&&je<=12?"urgent":"waiting",rn=Dd(L.type,L.avatarId),pe=L.items.length>=4,Pe=L.items.length>=3,Se=!!W[`cust_card_${te}`],Me=L.type==="blogger",We=Me&&!!L.orderedStrict&&!L.strictOrderBroken?L.items.findIndex(De=>!De.fulfilled):-1,at=X&&ir,xo=mt?pe?42:Pe?44:52:pe?44:Pe?50:56;return r.jsxs("div",{ref:De=>{De?Ke.current.set(te,De):Ke.current.delete(te)},role:at?"button":void 0,tabIndex:at?0:void 0,"aria-label":at?`换走 ${L.displayName??"该食客"}`:void 0,"data-customer-slot":te,"data-customer-uid":L.uid,"data-customer-type":L.type,"data-delivery-expired":L.bonusExpired?"true":"false","data-strict-broken":L.strictOrderBroken?"true":"false",className:["nm-gb-customer-slot",Se?"nm-gb-jelly":"",at?"nm-gb-customer-slot--selectable":""].filter(Boolean).join(" "),onClick:at?()=>Xt(L.uid):void 0,onKeyDown:at?De=>{(De.key==="Enter"||De.key===" ")&&(De.preventDefault(),Xt(L.uid))}:void 0,children:[at&&r.jsx("span",{className:"nm-gb-select-prompt-pill","data-testid":`call-next-target-${te}`,children:"点此换走"}),r.jsx("div",{className:"nm-gb-comic-bubble-wrap",children:r.jsxs("div",{className:["nm-gb-comic-bubble",Ce?"nm-gb-comic-bubble--almost":"",Le?"nm-gb-comic-bubble--delivery":"",L.type==="foodie"?"nm-gb-comic-bubble--foodie":"",Me?"nm-gb-comic-bubble--blogger":""].filter(Boolean).join(" "),title:L.line,children:[L.type==="delivery"?r.jsx("span",{className:["nm-gb-bubble-badge",Le?"nm-gb-bubble-badge--delivery":"nm-gb-bubble-badge--expired"].join(" "),children:Le?"准时 +150":"超时不判负"}):L.type==="foodie"?r.jsx("span",{className:"nm-gb-bubble-badge nm-gb-bubble-badge--foodie",children:"大胃王 +180"}):Me?r.jsx("span",{className:["nm-gb-bubble-badge",L.strictOrderBroken?"nm-gb-bubble-badge--broken":"nm-gb-bubble-badge--blogger"].join(" "),children:L.strictOrderBroken?"已乱序":"顺序 +200"}):Ce?r.jsx("span",{className:"nm-gb-bubble-badge",children:"差 1 样换客"}):null,r.jsx("span",{className:"nm-gb-comic-text",children:L.line}),r.jsx("span",{className:"nm-gb-comic-tail-border","aria-hidden":"true"}),r.jsx("span",{className:"nm-gb-comic-tail-fill","aria-hidden":"true"})]})}),r.jsxs("div",{className:"nm-gb-standee-stage",children:[rn?r.jsx("img",{src:rn,alt:L.displayName??"夜宵食客",draggable:!1,className:["nm-gb-standee-img",hn==="urgent"?"nm-gb-standee-img--urgent":"",hn==="happy"?"nm-gb-standee-img--happy":""].filter(Boolean).join(" ")}):r.jsx(lf,{type:L.type,avatarId:L.avatarId,mood:hn,size:mt?84:104}),Le&&je!==null&&r.jsxs("div",{className:"nm-gb-delivery-ring-badge",children:[r.jsxs("svg",{className:"nm-gb-timer-ring",viewBox:mt?"0 0 34 34":"0 0 42 42","aria-hidden":"true","data-testid":`delivery-ring-${te}`,children:[r.jsx("circle",{cx:mt?17:21,cy:mt?17:21,r:ze,fill:"none",stroke:"rgba(255,255,255,0.22)",strokeWidth:mt?"3":"3.5"}),r.jsx("circle",{cx:mt?17:21,cy:mt?17:21,r:ze,fill:"none",stroke:mn,strokeWidth:mt?"3":"3.5",strokeLinecap:"round",strokeDasharray:fr,strokeDashoffset:Tn,style:{transition:"stroke-dashoffset 100ms linear, stroke 200ms ease"}})]}),r.jsxs("span",{className:["nm-gb-timer-num",je<=3?"nm-gb-timer-num--crit":je<=6?"nm-gb-timer-num--warn":""].filter(Boolean).join(" "),"data-testid":`delivery-timer-${te}`,children:[je,"s"]})]}),r.jsx("div",{className:["nm-gb-body-orders",pe?"nm-gb-body-orders--multi":""].filter(Boolean).join(" "),"aria-label":"食客订单",children:L.items.map((De,ct)=>{var _n;const Dt=`${te}_${ct}`,At=`${L.uid}_${ct}`,Ge=De.fulfilled&&!q[At],Tt=!!W[`cust_${At}`],gn=ct===We&&!Ge,Ln=Me||De.orderIndex!==void 0,yo=De.orderIndex??ct+1,bo=((_n=ba(De.foodId))==null?void 0:_n.shortName)??De.foodId;return r.jsxs("div",{ref:mi=>{mi?Fn.current.set(Dt,mi):Fn.current.delete(Dt)},"data-customer-item":Dt,"data-food-id":De.foodId,"data-fulfilled":De.fulfilled?"true":"false","data-strict-next":gn?"true":"false",title:bo,className:["nm-gb-order-slot",pe?"nm-gb-order-slot--multi":Pe?"nm-gb-order-slot--compact":"",Ge?"nm-gb-order-slot--done":"",gn?"nm-gb-order-slot--strict-next":"",Tt?"nm-gb-jelly":""].filter(Boolean).join(" "),children:[Ln&&r.jsx("span",{className:["nm-gb-order-seq",Ge?"nm-gb-order-seq--done":L.strictOrderBroken?"nm-gb-order-seq--broken":gn?"nm-gb-order-seq--next":""].filter(Boolean).join(" "),"aria-label":`第 ${yo} 顺位`,children:vh(yo)}),r.jsx(Yt,{foodId:De.foodId,size:xo,compact:!0,style:{width:"96%",height:"96%",opacity:Ge?.85:1}}),Ge&&r.jsx("span",{className:"nm-gb-check-badge","aria-label":"已上菜",children:"✓"})]},`${L.uid}_${ct}`)})})]})]},L.uid)},El=i===1&&!d&&!z&&w.status==="playing";return r.jsxs("div",{className:"nm-gb-root","data-testid":"game-board-view","data-week":i,children:[r.jsx("style",{children:bh}),r.jsx("section",{className:"nm-gb-top",children:r.jsx(ao,{level:c,mode:"game",celebrate:O,children:r.jsxs("div",{className:"nm-gb-top-inner",children:[r.jsxs("header",{className:"nm-gb-hud",children:[r.jsxs("div",{className:"nm-gb-score-card",children:[r.jsxs("div",{className:"nm-gb-score-head",children:[r.jsxs("span",{className:"nm-gb-week-label",children:["第 ",i," 周"]}),r.jsxs("span",{className:"nm-gb-score-num","data-testid":"hud-score",children:["口碑 ",w.score,cr>0&&r.jsxs("span",{className:"nm-gb-score-est",children:["(预估",St,")"]})]}),r.jsx("span",{className:"nm-gb-preview-stars","aria-label":`预计 ${go} 星`,children:[1,2,3].map(L=>r.jsx("span",{className:L<=go?"nm-gb-pstar-on":"nm-gb-pstar-off","aria-hidden":"true",children:"★"},L))})]}),r.jsxs("div",{className:"nm-gb-progress-wrap",role:"progressbar","aria-valuenow":St,"aria-valuemin":0,"aria-valuemax":Mn,"aria-label":"口碑星级实时预览",children:[r.jsx("div",{className:"nm-gb-progress-est",style:{width:`${ui}%`}}),r.jsx("div",{className:"nm-gb-progress-live",style:{width:`${ci}%`}}),r.jsx("span",{className:"nm-gb-tick",style:{left:`${di}%`},title:`2★ ${en}`}),r.jsx("span",{className:"nm-gb-tick",style:{left:`${ho}%`},title:`3★ ${ur}`})]})]}),r.jsxs("div",{className:"nm-gb-hud-right",children:[r.jsxs("div",{className:"nm-gb-queue-pill","data-testid":"hud-remaining-customers",children:[r.jsx("span",{children:"剩"}),r.jsx("span",{children:mo}),r.jsx("span",{children:"位"})]}),r.jsx("button",{type:"button",className:"nm-gb-icon-btn","aria-label":f?"关闭音效":"开启音效",onClick:()=>{J.unlock(),p()},children:f?"🔊":"🔇"}),r.jsx("button",{type:"button",className:"nm-gb-icon-btn","aria-label":"重开本关",title:"重开本关",onClick:()=>{J.unlock(),J.playClick(),b()},children:"↺"}),r.jsx("button",{type:"button",className:"nm-gb-icon-btn","aria-label":"暂停",title:"暂停","data-testid":"hud-pause-btn",onClick:()=>{J.unlock(),J.playClick(),R(!0)},children:"⏸"})]})]}),r.jsx("div",{className:["nm-gb-customers",mt?"nm-gb-customers--triple":""].filter(Boolean).join(" "),style:{gridTemplateColumns:`repeat(${w.activeCustomers.length}, minmax(0, 1fr))`},children:w.activeCustomers.map((L,te)=>Fl(L,te))})]})})}),r.jsx("section",{className:"nm-gb-mid","aria-label":"摊位食材盘面",children:r.jsxs("div",{ref:xe,className:["nm-gb-mat",$?"nm-gb-mat--shuffling":""].filter(Boolean).join(" "),children:[r.jsx("div",{ref:Te,className:["nm-gb-board-layer",$?"nm-gb-board--shuffling":""].filter(Boolean).join(" "),"data-testid":"game-board-area",style:{width:Cl,height:si},children:Jt.map(L=>{const te=L.coveredBy.length>0,se=!!D[L.uid],Ce=g===L.uid,Le=L.uid===fo;return r.jsx("div",{ref:Fe=>{Fe?Re.current.set(L.uid,Fe):Re.current.delete(L.uid)},"data-tile-uid":L.uid,"data-food-id":L.foodId,"data-layer":L.layer,"data-covered":te?"true":"false",className:"nm-gb-tile-wrap",style:{left:`${L.x/Er*100}%`,top:`${L.y/Mr*100}%`,zIndex:L.layer*10+(se?5:0)},onClick:te?Fe=>zr(L,Fe):void 0,children:r.jsx("div",{className:["nm-gb-tile-inner",se?"nm-gb-tile--uncovered":"",Ce?"nm-gb-tile--blocked":""].filter(Boolean).join(" "),children:r.jsx(Yt,{foodId:L.foodId,size:ai,covered:te,rotation:L.rotation,interactive:!te&&w.status==="playing",highlighted:Le,onClick:te?void 0:Fe=>zr(L,Fe)})})},L.uid)})}),X&&r.jsxs("div",{className:"nm-gb-callnext-banner",role:"status","data-testid":"callnext-select-banner",children:[r.jsx("span",{children:"📣 点上方食客换走，或再点【叫号】自动换"}),r.jsx("button",{type:"button",className:"nm-gb-callnext-cancel",onClick:()=>{J.playClick(),fe(!1)},children:"取消"})]}),El&&r.jsxs("div",{className:"nm-gb-tutorial-pill",role:"status","data-testid":"tutorial-bubble",children:[r.jsx("span",{"aria-hidden":"true",children:"💡"}),r.jsx("span",{children:"点亮的食物直接上菜，挡路的会暂存空盘"}),r.jsx("button",{type:"button",className:"nm-gb-tutorial-close","aria-label":"收起提示",onClick:()=>{J.playClick(),Q(!0),x()},children:"×"})]})]})}),r.jsxs("section",{className:"nm-gb-bottom","aria-label":"空盘暂存与夜市工具栏",children:[r.jsx("div",{className:"nm-gb-tray-section",children:r.jsx("div",{className:"nm-gb-tray-row","data-testid":"tray-row",children:w.traySlots.map(L=>{const te=L.tileUid&&!ae[L.index]?po.get(L.tileUid):ie[L.index],se=!!W[`tray_${L.index}`],Ce=K===L.index,Le=!!Z[L.index];return L.locked?r.jsxs("div",{ref:Fe=>{Fe?dn.current.set(L.index,Fe):dn.current.delete(L.index)},role:"button",tabIndex:tn?0:-1,"aria-label":"锁定空盘位，点击使用临时加盘道具解锁","data-tray-slot":L.index,"data-locked":"true",className:"nm-gb-tray-slot nm-gb-tray-slot--locked",onClick:pn,onKeyDown:Fe=>{(Fe.key==="Enter"||Fe.key===" ")&&(Fe.preventDefault(),pn())},children:[r.jsx("span",{className:"nm-gb-lock-icon","aria-hidden":"true",children:"🔒"}),r.jsx("span",{className:"nm-gb-lock-label",children:tn?"点此加盘":"加盘解锁"})]},L.index):r.jsx("div",{ref:Fe=>{Fe?dn.current.set(L.index,Fe):dn.current.delete(L.index)},"data-tray-slot":L.index,"data-locked":"false","data-occupied":L.tileUid?"true":"false",className:["nm-gb-tray-slot",te?"nm-gb-tray-slot--occupied":"",se?"nm-gb-jelly":"",Ce?"nm-gb-tray-slot--unlock-flash":"",Le?"nm-gb-tray-slot--chain-glow":"",!te&&dr?"nm-gb-tray-slot--danger":""].filter(Boolean).join(" "),children:te?r.jsx(Yt,{foodId:te.foodId,size:52,compact:!0,rotation:Math.round(te.rotation*.35),style:{width:"96%",height:"96%"}}):r.jsx("span",{className:"nm-gb-plate-rim","aria-hidden":"true"})},L.index)})})}),Sl?r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"nm-gb-toolbar nm-gb-toolbar--quad","aria-label":"夜市绝活工具栏",children:[r.jsxs("button",{type:"button",className:"nm-gb-tool-btn",disabled:!pi,"data-testid":"tool-undo-btn",onClick:Ir,children:[r.jsxs("span",{className:"nm-gb-tool-top",children:[r.jsx("span",{className:"nm-gb-tool-icon","aria-hidden":"true",children:"↩"}),r.jsxs("span",{className:`nm-gb-tool-count ${w.toolsRemaining.undo===0?"nm-gb-tool-count--empty":""}`,children:["×",w.toolsRemaining.undo]})]}),r.jsx("span",{className:"nm-gb-tool-name",children:"撤回一步"})]}),r.jsxs("button",{type:"button",className:"nm-gb-tool-btn nm-gb-tool-btn--add",disabled:!tn,"data-testid":"tool-add-tray-btn",onClick:pn,children:[r.jsxs("span",{className:"nm-gb-tool-top",children:[r.jsx("span",{className:"nm-gb-tool-icon","aria-hidden":"true",children:"＋"}),r.jsx("span",{className:["nm-gb-tool-count",nn&&w.toolsRemaining.addTray>0?"nm-gb-tool-count--cyan":"nm-gb-tool-count--empty"].join(" "),children:nn?`×${w.toolsRemaining.addTray}`:"全开"})]}),r.jsx("span",{className:"nm-gb-tool-name",children:"临时加盘"})]}),r.jsxs("button",{type:"button",className:"nm-gb-tool-btn nm-gb-tool-btn--shuffle",disabled:!Br,"data-testid":"tool-shuffle-btn",onClick:li,children:[r.jsxs("span",{className:"nm-gb-tool-top",children:[r.jsx("span",{className:"nm-gb-tool-icon","aria-hidden":"true",children:"🍳"}),r.jsxs("span",{className:["nm-gb-tool-count",w.toolsRemaining.shuffle>0?"nm-gb-tool-count--orange":"nm-gb-tool-count--empty"].join(" "),children:["×",w.toolsRemaining.shuffle]})]}),r.jsx("span",{className:"nm-gb-tool-name",children:"颠勺洗牌"})]}),r.jsxs("button",{type:"button",className:["nm-gb-tool-btn nm-gb-tool-btn--callnext",X?"nm-gb-tool-btn--selecting":""].filter(Boolean).join(" "),disabled:!ir,"data-testid":"tool-call-next-btn",onClick:ar,children:[r.jsxs("span",{className:"nm-gb-tool-top",children:[r.jsx("span",{className:"nm-gb-tool-icon","aria-hidden":"true",children:"📣"}),r.jsxs("span",{className:["nm-gb-tool-count",w.toolsRemaining.callNext>0?"nm-gb-tool-count--cyan":"nm-gb-tool-count--empty"].join(" "),children:["×",w.toolsRemaining.callNext]})]}),r.jsx("span",{className:"nm-gb-tool-name",children:X?"再点自动换":"吆喝叫号"})]})]}),r.jsx("div",{className:"nm-gb-bonus-strip",title:`结算时每保留 1 次免费工具 +${Jo} 口碑`,children:r.jsxs("span",{children:["🧰 每省 1 次免费工具，收摊额外 +",Jo," 口碑"]})})]}):r.jsxs("div",{className:"nm-gb-toolbar","aria-label":"夜市绝活工具栏",children:[r.jsxs("button",{type:"button",className:"nm-gb-tool-btn",disabled:!pi,"data-testid":"tool-undo-btn",onClick:Ir,children:[r.jsxs("span",{className:"nm-gb-tool-text",children:[r.jsx("span",{className:"nm-gb-tool-name",children:"↩ 撤回一步"}),r.jsx("span",{className:"nm-gb-tool-sub",children:"哎呀拿错了"})]}),r.jsxs("span",{className:`nm-gb-tool-count ${w.toolsRemaining.undo===0?"nm-gb-tool-count--empty":""}`,children:["×",w.toolsRemaining.undo]})]}),r.jsxs("button",{type:"button",className:"nm-gb-tool-btn nm-gb-tool-btn--add",disabled:!tn,"data-testid":"tool-add-tray-btn",onClick:pn,children:[r.jsxs("span",{className:"nm-gb-tool-text",children:[r.jsx("span",{className:"nm-gb-tool-name",children:"＋ 临时加盘"}),r.jsx("span",{className:"nm-gb-tool-sub",children:nn?"解锁第5格":i===1?"教学全开":"已开5格"})]}),r.jsx("span",{className:["nm-gb-tool-count",nn&&w.toolsRemaining.addTray>0?"nm-gb-tool-count--cyan":"nm-gb-tool-count--empty"].join(" "),children:nn?`×${w.toolsRemaining.addTray}`:"全开"})]}),r.jsxs("div",{className:"nm-gb-bonus-chip",title:`结算时每保留 1 次免费工具 +${Jo} 口碑`,children:["省1次",r.jsx("br",{}),"+",Jo,"分"]})]})]}),r.jsx(fh,{ref:ke}),F&&r.jsx("div",{className:"nm-gb-pause-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-pause-title",onClick:()=>R(!1),children:r.jsxs("div",{className:"nm-gb-pause-card nm-anim-pop-in",onClick:L=>L.stopPropagation(),children:[r.jsxs("h2",{id:"nm-pause-title",className:"nm-gb-pause-title",children:["歇口气 · 第 ",i," 周"]}),r.jsxs("div",{className:"nm-gb-pause-stats",children:[r.jsxs("div",{children:[r.jsxs("strong",{children:[w.completedCustomerCount,"/",w.totalCustomerCount]}),"已服务食客"]}),r.jsxs("div",{children:[r.jsx("strong",{children:w.score}),"当前口碑"]}),r.jsxs("div",{children:[r.jsxs("strong",{children:["+",cr]}),"工具结余预估"]})]}),r.jsx("button",{type:"button",className:"nm-gb-pause-btn-primary",onClick:()=>{J.playClick(),R(!1)},children:"继续出摊"}),r.jsx("button",{type:"button",className:"nm-gb-pause-btn-sec",onClick:()=>{J.playClick(),R(!1),b()},children:"重新开始本关"}),r.jsx("button",{type:"button",className:"nm-gb-pause-btn-sec",onClick:()=>{J.playClick(),p()},children:f?"🔊 音效：开启":"🔇 音效：静音"}),r.jsx("button",{type:"button",className:"nm-gb-pause-btn-sec",onClick:()=>{J.playClick(),R(!1),j()},children:"返回主界面"})]})})]})}const Ea="night_market_stall_progress_v1",af=1,kl=new Set($m);let vl=null,ti=null;const ga=new Set;function io(){return{version:af,totalStars:0,currentStallLevel:1,weekRecords:{},unlockedFoods:[],soldCounts:{},soundEnabled:!0,musicEnabled:!1,tutorialSeen:!1}}function Ma(){try{return typeof window>"u"||!window.localStorage?null:window.localStorage}catch{return null}}function cf(i){const a={};for(const[c,f]of Object.entries(i.weekRecords))a[Number(c)]={...f};return{...i,weekRecords:a,unlockedFoods:[...i.unlockedFoods],soldCounts:{...i.soldCounts}}}function jh(i){const a=typeof i=="number"&&Number.isFinite(i)?Math.floor(i):0;return a>=3?3:a===2?2:a===1?1:0}function ri(i){return typeof i!="number"||!Number.isFinite(i)?0:Math.max(0,Math.floor(i))}function uf(i){let a=0;for(const c of Object.values(i))c.cleared&&(a+=c.bestStars);return a}function df(i){const a=io();if(!i||typeof i!="object")return a;const c=i,f={};if(c.weekRecords&&typeof c.weekRecords=="object")for(const[b,v]of Object.entries(c.weekRecords)){const M=Number(b);if(!Number.isInteger(M)||M<1||M>20||!v||typeof v!="object")continue;const I=v,w=jh(I.bestStars),A=!!I.cleared&&w>=1,F=ri(I.clearCount),R=typeof I.lastClearedAt=="number"&&Number.isFinite(I.lastClearedAt)?I.lastClearedAt:void 0;f[M]={week:M,cleared:A,bestStars:A?w:0,bestScore:ri(I.bestScore),clearCount:A?Math.max(1,F):F,...R!==void 0?{lastClearedAt:R}:{}}}const d=new Set;if(Array.isArray(c.unlockedFoods))for(const b of c.unlockedFoods)typeof b=="string"&&kl.has(b)&&d.add(b);const p={};if(c.soldCounts&&typeof c.soldCounts=="object")for(const[b,v]of Object.entries(c.soldCounts)){if(!kl.has(b))continue;const M=ri(v);M>0&&(p[b]=M)}const x=uf(f),j=bl(x);return{version:af,totalStars:x,currentStallLevel:j,weekRecords:f,unlockedFoods:Array.from(d),soldCounts:p,soundEnabled:typeof c.soundEnabled=="boolean"?c.soundEnabled:a.soundEnabled,musicEnabled:typeof c.musicEnabled=="boolean"?c.musicEnabled:a.musicEnabled,tutorialSeen:typeof c.tutorialSeen=="boolean"?c.tutorialSeen:a.tutorialSeen}}function ff(i){J.setMuted(!i.soundEnabled),J.setMusicEnabled(i.musicEnabled)}function Ch(i){ti=i,vl=i;for(const a of ga)a()}function Sh(){const i=Ma();if(!i)return vl?cf(vl):io();try{const a=i.getItem(Ea);if(!a)return io();const c=JSON.parse(a);return df(c)}catch{return io()}}function ii(i){const a=df(i),c=Ma();if(c)try{c.setItem(Ea,JSON.stringify(a))}catch{}return Ch(a),cf(a)}function Lr(){return ti||(ti=Sh(),vl=ti),ti}function Fh(i){return ga.add(i),()=>{ga.delete(i)}}function Eh(i){const a=Lr(),c=bl(a.totalStars),f=Math.max(1,Math.min(20,Math.floor(i.week))),d=i.stars>=3?3:i.stars===2?2:1,p=ri(i.score),x=typeof i.clearedAt=="number"&&Number.isFinite(i.clearedAt)?i.clearedAt:Date.now(),j=a.weekRecords[f],b=j!=null&&j.cleared?j.bestStars:0,v=(j==null?void 0:j.bestScore)??0,M=Math.max(b,d),I=Math.max(v,p),w=M>b,A=I>v,F=M-b,R={...a.weekRecords,[f]:{week:f,cleared:!0,bestStars:M,bestScore:I,clearCount:((j==null?void 0:j.clearCount)??0)+1,lastClearedAt:x}},z=new Set(a.unlockedFoods),Q=i.unlockFoods!==void 0?i.unlockFoods:qm(f).map(g=>g.id),N=[];for(const g of Q)kl.has(g)&&(z.has(g)||(z.add(g),N.push(g)));const U={...a.soldCounts};if(i.servedCountsByFood)for(const[g,C]of Object.entries(i.servedCountsByFood)){if(!kl.has(g))continue;const W=ri(C);if(W<=0)continue;const re=g;U[re]=(U[re]??0)+W}const O=uf(R),E=bl(O),D=E>c;return{progress:ii({...a,weekRecords:R,unlockedFoods:Array.from(z),soldCounts:U}),previousStallLevel:c,newStallLevel:E,stallUpgraded:D,newlyUnlockedFoods:N,isNewBestScore:A,isNewBestStars:w,starsGained:F}}function pf(i){const a=Lr(),c=ii({...a,soundEnabled:i});return J.setMuted(!i),c}function Mh(){const i=Lr();return pf(!i.soundEnabled)}function Nh(i){const a=Lr(),c=ii({...a,musicEnabled:i});return J.setMusicEnabled(i),c}function Th(i=!0){const a=Lr();return ii({...a,tutorialSeen:i})}function Lh(i){const a=Lr(),c=io();i!=null&&i.preserveAudio&&(c.soundEnabled=a.soundEnabled,c.musicEnabled=a.musicEnabled);const f=Ma();if(f)try{f.removeItem(Ea)}catch{}const d=ii(c);return ff(d),d}function Fd(i,a){return i.weekRecords[a]}function _h(i,a=10){var f;const c=Math.max(1,Math.min(20,Math.floor(a)));for(let d=1;d<=c;d+=1)if(!((f=i.weekRecords[d])!=null&&f.cleared))return d;return c}function Ih(){return{progress:P.useSyncExternalStore(Fh,Lr,io),recordWeekClear:Eh,setSoundEnabled:pf,toggleSoundEnabled:Mh,setMusicEnabled:Nh,setTutorialSeen:Th,resetProgress:Lh}}const zh=[{week:1,title:"第1周：初出茅庐",subtitle:"小三轮试摊 · 5格空盘全开教学",highlightTag:"新手友好",implemented:!0,maxStars:3},{week:2,title:"第2周：熟客回头",subtitle:"解锁临时加盘 · 三层错位翻找",highlightTag:"临时加盘",implemented:!0,maxStars:3},{week:3,title:"第3周：外卖爆单",subtitle:"赶时间外卖小哥登场 · 18秒准时彩蛋",highlightTag:"外卖小哥",implemented:!0,maxStars:3},{week:4,title:"第4周：热锅颠勺",subtitle:"3客并行出餐 · 解锁颠勺洗牌",highlightTag:"颠勺洗牌",implemented:!0,maxStars:3},{week:5,title:"第5周：土豆飘香",subtitle:"6层立体叠放 · 狼牙土豆上新",highlightTag:"6层叠放",implemented:!0,maxStars:3},{week:6,title:"第6周：大胃王驾到",subtitle:"深夜大胃王登场 · 4~5样大餐狂点",highlightTag:"大胃王",implemented:!0,maxStars:3},{week:7,title:"第7周：吆喝叫号",subtitle:"解锁吆喝叫号 · 主动制造连锁解套",highlightTag:"吆喝叫号",implemented:!0,maxStars:3},{week:8,title:"第8周：铁板焦香",subtitle:"7层高密度叠放 · 烤淀粉肠爆火",highlightTag:"7层挑战",implemented:!0,maxStars:3},{week:9,title:"第9周：暖汤关东煮",subtitle:"8层深夜大考 · 暖汤关东煮上新",highlightTag:"8层深叠",implemented:!0,maxStars:3},{week:10,title:"第10周：探店博主",subtitle:"探店博主①②③顺序打卡 · 酸梅汤解锁",highlightTag:"美食博主",implemented:!0,maxStars:3}],Bh=[{week:11,tag:"连击冲星"},{week:12,tag:"生煎新菜"},{week:13,tag:"18种菜品"},{week:14,tag:"微醺大哥",milestone:!0},{week:15,tag:"群客同台"},{week:16,tag:"9层叠放"},{week:17,tag:"22种菜品"},{week:18,tag:"极限周转"},{week:19,tag:"100+食材"},{week:20,tag:"嘉年华",milestone:!0}],Rh=`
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

.nm-home-progress-fill--max {
  background: linear-gradient(90deg, #ff8a3d 0%, #ffd54f 48%, #ff7ea8 100%);
  box-shadow: 0 0 14px rgba(255, 213, 79, 0.8);
}

.nm-home-max-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 900;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe57f, #ffb74d);
  box-shadow: 0 0 10px rgba(255, 213, 79, 0.48);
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
  border: 1.5px solid rgba(255, 198, 102, 0.28);
  background: linear-gradient(135deg, rgba(40, 48, 82, 0.96), rgba(28, 35, 62, 0.96));
  box-shadow: 0 6px 16px rgba(6, 9, 20, 0.36);
  display: flex;
  align-items: center;
  gap: 10px;
  transition: transform 150ms ease, border-color 180ms ease, box-shadow 180ms ease;
}

.nm-home-week-card:active {
  transform: scale(0.985);
}

.nm-home-week-card--cleared {
  border-color: rgba(255, 213, 79, 0.4);
  background: linear-gradient(135deg, rgba(46, 56, 84, 0.96), rgba(30, 40, 66, 0.96));
}

.nm-home-week-card--selected {
  border-color: #ffd54f;
  background: linear-gradient(135deg, rgba(64, 52, 76, 0.98), rgba(38, 42, 74, 0.98));
  box-shadow:
    0 0 0 2px rgba(255, 213, 79, 0.38),
    0 10px 24px rgba(255, 138, 61, 0.28);
}

.nm-home-week-card--locked {
  opacity: 0.52;
  filter: grayscale(0.45);
  border-color: rgba(255, 248, 235, 0.12);
  background: linear-gradient(135deg, rgba(28, 33, 54, 0.92), rgba(21, 25, 42, 0.92));
  cursor: not-allowed;
}

.nm-home-week-num {
  flex: 0 0 42px;
  height: 42px;
  border-radius: 12px;
  background: linear-gradient(145deg, rgba(255, 193, 79, 0.38), rgba(255, 126, 71, 0.3));
  border: 1.5px solid rgba(255, 213, 79, 0.78);
  box-shadow:
    0 3px 10px rgba(255, 183, 77, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.22);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff2c2;
  font-weight: 900;
  line-height: 1;
}

.nm-home-week-card--cleared .nm-home-week-num {
  background: linear-gradient(145deg, rgba(255, 213, 79, 0.44), rgba(92, 230, 154, 0.24));
  border-color: rgba(255, 224, 130, 0.85);
  color: #fff7d6;
}

.nm-home-week-card--selected .nm-home-week-num {
  background: linear-gradient(145deg, #ffd54f, #ff8a3d);
  border-color: #fff3c4;
  color: #2b1608;
  box-shadow: 0 4px 14px rgba(255, 183, 77, 0.48);
}

.nm-home-week-card--locked .nm-home-week-num {
  background: rgba(140, 150, 185, 0.12);
  border-color: rgba(140, 150, 185, 0.24);
  box-shadow: none;
  color: #8a92b8;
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

.nm-home-tag--selected {
  color: #2b1608;
  font-weight: 900;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
  border-color: #fff3c4;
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
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 5px;
}

@media (max-width: 360px) {
  .nm-home-preview-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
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
  z-index: 1040;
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
`;function Wh({earned:i,max:a=3}){return r.jsx("span",{className:"nm-home-stars-row","aria-label":`已获得 ${i} 颗星，满分 ${a} 颗星`,children:Array.from({length:a}).map((c,f)=>{const d=f<i;return r.jsx("span",{className:d?"nm-home-star--on":"nm-home-star--off","aria-hidden":"true",children:"★"},f)})})}function Dh({progress:i,weeks:a,initialSelectedWeek:c,onStartWeek:f,onOpenCodex:d,onToggleSound:p,onResetProgress:x,requireSequentialUnlock:j=!1,className:b=""}){var re;const v=a&&a.length>0?a:zh,M=v.reduce((q,V)=>V.implemented!==!1?Math.max(q,V.week):q,1),I=_h(i,M),[w,A]=P.useState(c??I),[F,R]=P.useState(!1),z=P.useMemo(()=>mh(i.totalStars),[i.totalStars]),Q=Sn.length,N=P.useMemo(()=>{const q=new Set(Sn.map(V=>V.id));return i.unlockedFoods.filter(V=>q.has(V)).length},[i.unlockedFoods]),U=v.some(q=>q.week===w)?w:I,O=q=>{var V;return!j||q<=1?!0:!!((V=Fd(i,q-1))!=null&&V.cleared)},E=q=>{O(q)&&(J.unlock(),J.playClick(),A(q))},D=()=>{J.unlock(),J.playClick(),f(U)},m=()=>{J.unlock(),J.playClick(),d()},g=()=>{J.unlock(),p()},C=()=>{J.unlock(),J.playClick(),R(!1),A(1),x()},W=z.next?`${z.totalStars}/${z.next.requiredStars} ★`:`${z.totalStars}/${pa} ★`;return r.jsxs("div",{className:`nm-home-root ${b}`.trim(),children:[r.jsx("style",{children:Rh}),r.jsx("header",{className:"nm-home-header",children:r.jsx(ao,{level:z.current.level,mode:"home",children:r.jsxs("div",{className:"nm-home-header-inner",children:[r.jsxs("div",{className:"nm-home-brand-row",children:[r.jsxs("div",{children:[r.jsx("h1",{className:"nm-home-title",children:"夜宵出摊啦！"}),r.jsx("p",{className:"nm-home-subtitle",children:"按单翻找 · 空盘连锁解套 · 冲星升大排档"})]}),r.jsxs("div",{className:"nm-home-star-pill","data-testid":"home-total-stars",children:[r.jsx("span",{"aria-hidden":"true",children:"★"}),r.jsxs("span",{children:[i.totalStars," 星"]})]})]}),r.jsxs("div",{className:"nm-home-stall-card",children:[r.jsxs("div",{className:"nm-home-stall-top",children:[r.jsxs("div",{className:"nm-home-stall-name-wrap",children:[r.jsxs("span",{className:"nm-home-lv-badge",children:["Lv.",z.current.level]}),r.jsx("span",{className:"nm-home-stall-name",children:z.current.name})]}),r.jsx("span",{className:"nm-home-stall-progress-label",children:W})]}),r.jsx("div",{className:"nm-home-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":((re=z.next)==null?void 0:re.requiredStars)??pa,"aria-valuenow":z.totalStars,"aria-label":"摊位升级星数进度",children:r.jsx("div",{className:["nm-home-progress-fill",z.isMaxLevel?"nm-home-progress-fill--max":""].filter(Boolean).join(" "),style:{width:`${z.progressPercent}%`}})}),r.jsx("div",{className:"nm-home-stall-hint",children:z.next?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["再攒 ",r.jsxs("strong",{children:[z.starsToNext," ★"]})," 升级「",z.next.shortName,"」"]}),r.jsxs("span",{children:[z.progressPercent,"%"]})]}):r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"nm-home-max-badge","data-testid":"home-max-stall-badge",children:"🏆 满级 · 夜市食神大排档"}),r.jsx("span",{children:"100%"})]})})]})]})})}),r.jsxs("main",{className:"nm-home-body",children:[r.jsxs("section",{"aria-label":"出摊关卡列表",children:[r.jsxs("div",{className:"nm-home-section-head",children:[r.jsxs("h2",{className:"nm-home-section-title",children:[r.jsx("span",{className:"nm-home-section-dot","aria-hidden":"true"}),"夜市出摊 · W1~W",M]}),r.jsxs("span",{className:"nm-home-section-meta",children:["共 ",v.length," 周 · 满 ",pa," ★ 升网红大排档"]})]}),r.jsx("div",{className:"nm-home-week-list",children:v.map(q=>{const V=Fd(i,q.week),ae=V!=null&&V.cleared?V.bestStars:0,ce=(V==null?void 0:V.bestScore)??0,ie=O(q.week),me=U===q.week,K=!!(V!=null&&V.cleared),ne=q.week===I&&!K;return r.jsxs("button",{type:"button","data-testid":`week-card-${q.week}`,disabled:!ie,onClick:()=>E(q.week),className:["nm-home-week-card",K?"nm-home-week-card--cleared":"",me?"nm-home-week-card--selected":"",ie?"":"nm-home-week-card--locked"].filter(Boolean).join(" "),children:[r.jsxs("div",{className:"nm-home-week-num",children:[r.jsx("small",{children:"WEEK"}),r.jsx("span",{children:q.week})]}),r.jsxs("div",{className:"nm-home-week-info",children:[r.jsxs("div",{className:"nm-home-week-title-row",children:[r.jsx("span",{className:"nm-home-week-title",children:q.title}),me&&r.jsx("span",{className:"nm-home-tag nm-home-tag--selected",children:"已选中"}),ne?r.jsx("span",{className:"nm-home-tag nm-home-tag--rec",children:"推荐"}):q.highlightTag?r.jsx("span",{className:"nm-home-tag",children:q.highlightTag}):null]}),r.jsx("span",{className:"nm-home-week-sub",children:ie?q.subtitle??"点击选中后开始出摊":`先通关第 ${q.week-1} 周后解锁`})]}),r.jsxs("div",{className:"nm-home-week-score",children:[r.jsx(Wh,{earned:ae,max:q.maxStars??3}),r.jsx("span",{className:["nm-home-best-score",V!=null&&V.cleared?"nm-home-best-score--cleared":""].filter(Boolean).join(" "),children:V!=null&&V.cleared?`口碑 ${ce}`:"待出摊"})]})]},q.week)})})]}),r.jsxs("section",{className:"nm-home-preview-box","aria-label":"第二阶段下半程预告",children:[r.jsxs("div",{className:"nm-home-preview-banner",children:[r.jsx("h2",{className:"nm-home-section-title",style:{fontSize:12,color:"#aeb6d8"},children:"第 11~20 周 · 巅峰夜市嘉年华"}),r.jsx("span",{className:"nm-home-preview-badge",children:"第二阶段下半程 · 敬请期待"})]}),r.jsx("div",{className:"nm-home-preview-grid",children:Bh.map(q=>r.jsxs("div",{className:["nm-home-preview-item",q.milestone?"nm-home-preview-item--milestone":""].filter(Boolean).join(" "),"aria-disabled":"true",children:[r.jsxs("span",{className:"nm-home-preview-week",children:["W",q.week]}),r.jsx("span",{className:"nm-home-preview-tag",children:q.tag})]},q.week))})]})]}),r.jsxs("footer",{className:"nm-home-footer",children:[r.jsxs("button",{type:"button",className:"nm-home-cta","data-testid":"home-start-btn",onClick:D,children:[r.jsx("span",{children:"开始出摊"}),r.jsxs("span",{className:"nm-home-cta-sub",children:["第 ",U," 周"]})]}),r.jsxs("div",{className:"nm-home-actions",children:[r.jsxs("button",{type:"button",className:"nm-home-action-btn nm-home-action-btn--codex","data-testid":"home-codex-btn",onClick:m,children:[r.jsx("span",{children:"美食图鉴"}),r.jsxs("span",{className:"nm-home-codex-pill","data-testid":"home-codex-count",children:[N,"/",Q]})]}),r.jsxs("button",{type:"button",className:["nm-home-action-btn",i.soundEnabled?"":"nm-home-action-btn--muted"].filter(Boolean).join(" "),"data-testid":"home-sound-btn",onClick:g,"aria-pressed":i.soundEnabled,children:[r.jsx("span",{"aria-hidden":"true",children:i.soundEnabled?"🔊":"🔇"}),r.jsx("span",{children:i.soundEnabled?"音效开":"已静音"})]}),r.jsx("button",{type:"button",className:"nm-home-action-btn nm-home-action-btn--reset","data-testid":"home-reset-btn",onClick:()=>{J.unlock(),J.playClick(),R(!0)},children:r.jsx("span",{children:"重置进度"})})]})]}),F&&r.jsx("div",{className:"nm-home-confirm-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-reset-confirm-title",onClick:()=>R(!1),children:r.jsxs("div",{className:"nm-home-confirm-card nm-anim-pop-in",onClick:q=>q.stopPropagation(),children:[r.jsx("h3",{id:"nm-reset-confirm-title",className:"nm-home-confirm-title",children:"确认清空全部出摊进度？"}),r.jsx("p",{className:"nm-home-confirm-desc",children:"各周星级、最高口碑、摊位升级进度以及已解锁的美食图鉴和售出份数都将被重置为初始状态，无法撤销。"}),r.jsxs("div",{className:"nm-home-confirm-actions",children:[r.jsx("button",{type:"button",className:"nm-home-confirm-cancel",onClick:()=>{J.playClick(),R(!1)},children:"先留着"}),r.jsx("button",{type:"button",className:"nm-home-confirm-danger","data-testid":"home-reset-confirm-btn",onClick:C,children:"确认重置"})]})]})})]})}const Ed=`
.nm-result-overlay {
  position: fixed;
  inset: 0;
  z-index: 1020;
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

.nm-result-special-note {
  margin-top: -2px;
  padding: 4px 8px;
  border-radius: 8px;
  background: rgba(255, 213, 79, 0.08);
  border: 1px dashed rgba(255, 213, 79, 0.24);
  font-size: 10.5px;
  line-height: 1.4;
  color: #ffe7a8;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: space-between;
}

.nm-result-finale-pill {
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
  box-shadow: 0 3px 10px rgba(255, 183, 77, 0.35);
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
`;function Ah(i){return i===3?"夜市食神！":i===2?"好评如潮！":"顺利收摊！"}function Ph({open:i,status:a,week:c,weekTitle:f,scoreBreakdown:d,newlyUnlockedFoods:p=[],isNewBestScore:x=!1,isNewBestStars:j=!1,servedCustomers:b,totalCustomers:v,currentScore:M,hasNextWeek:I=!1,nextWeek:w,stallUpgraded:A=!1,newStallLevel:F,onNextWeek:R,onRetry:z,onBackHome:Q,onViewUpgrade:N}){if(!i)return null;const U=w??c+1,O=f??`第 ${c} 周`;if(a==="failed")return r.jsxs("div",{className:"nm-result-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-result-fail-title",children:[r.jsx("style",{children:Ed}),r.jsxs("div",{className:"nm-result-card nm-result-card--failed nm-anim-pop-in",children:[r.jsxs("div",{className:"nm-result-header",children:[r.jsx("span",{className:"nm-result-week-pill",children:O}),r.jsx("div",{className:"nm-result-fail-hero","aria-hidden":"true",children:"🍽️💥"}),r.jsx("h2",{id:"nm-result-fail-title",className:"nm-result-title nm-result-title--failed",children:"盘子堆满啦，差点就爆单！"})]}),r.jsx("p",{className:"nm-result-fail-desc",children:"食客们还在嗷嗷待哺，这波就差临门一脚腾出空盘！"}),(b!==void 0||M!==void 0)&&r.jsxs("div",{className:"nm-result-fail-stats",children:[b!==void 0&&r.jsxs("div",{children:[r.jsxs("span",{className:"nm-result-fail-stat-val",children:[b,v?`/${v}`:""]}),r.jsx("span",{className:"nm-result-fail-stat-label",children:"已服务食客"})]}),M!==void 0&&r.jsxs("div",{children:[r.jsx("span",{className:"nm-result-fail-stat-val",children:M}),r.jsx("span",{className:"nm-result-fail-stat-label",children:"当前口碑"})]})]}),r.jsx("div",{className:"nm-result-fail-tip",children:c>=7?"小贴士：先盯住「只差 1 样」的食客凑单换客，新客进场常能连飞空盘解套；别忘了善用「颠勺洗牌」「吆喝叫号」「临时加盘」与「撤回一步」！":c>=4?"小贴士：先盯住「只差 1 样」的食客凑单换客，新客进场常能连飞空盘解套；关键时刻别忘了用「颠勺洗牌」「临时加盘」和「撤回一步」！":"小贴士：先盯住「只差 1 样」的食客凑单换客，新客进场常能一口气连飞空盘解套；关键时刻别忘了用「临时加盘」和「撤回一步」！"}),r.jsxs("div",{className:"nm-result-actions",children:[r.jsx("button",{type:"button",className:"nm-result-btn-primary","data-testid":"result-retry-btn",onClick:()=>{J.playClick(),z()},children:"一键重开"}),r.jsx("button",{type:"button",className:"nm-result-btn-secondary","data-testid":"result-home-btn",onClick:()=>{J.playClick(),Q()},children:"回主界面"})]})]})]});const E=d??{baseServe:0,speedBonus:0,comboBonus:0,specialBonus:0,unusedToolBonus:0,total:0,benchmarkScore:1e3,starThresholds:[650,850],stars:1},[D,m]=E.starThresholds,g=Math.max(E.benchmarkScore,m,E.total,1),C=Math.min(100,Math.max(0,Math.round(E.total/g*100))),W=Math.min(100,Math.max(0,Math.round(D/g*100))),re=Math.min(100,Math.max(0,Math.round(m/g*100))),q=E.stars===3?"已揽获满分 3 星！":E.stars===2?`距离 3 星还差 ${Math.max(0,m-E.total)} 口碑`:`距离 2 星还差 ${Math.max(0,D-E.total)} 口碑`,V=[{key:"base",label:"基础出餐分",icon:"🍲",value:E.baseServe},{key:"speed",label:"极速热乎奖",icon:"⚡",value:E.speedBonus,highlight:!0},{key:"combo",label:"连击 / 连锁解套",icon:"🔥",value:E.comboBonus,highlight:!0},{key:"special",label:"彩蛋食客加成",icon:"🎁",value:E.specialBonus,highlight:!0},{key:"unused",label:"未用工具结余分",icon:"🧰",value:E.unusedToolBonus,highlight:!0}],ae=A&&F?so(F).name:void 0,ce=!I&&c>=10;return r.jsxs("div",{className:"nm-result-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-result-win-title",children:[r.jsx("style",{children:Ed}),r.jsxs("div",{className:"nm-result-card nm-anim-pop-in",children:[r.jsxs("div",{className:"nm-result-header",children:[r.jsx("span",{className:"nm-result-week-pill",children:O}),ce&&r.jsx("span",{className:"nm-result-finale-pill",children:"🎊 W1~W10 全十周制霸达成！"}),r.jsx("h2",{id:"nm-result-win-title",className:"nm-result-title",children:Ah(E.stars)}),r.jsx("div",{className:"nm-result-stars","aria-label":`获得 ${E.stars} 颗星`,"data-testid":"result-stars",children:[1,2,3].map((ie,me)=>{const K=ie<=E.stars,ne=ie===2;return r.jsx("span",{className:["nm-result-star",ne?"nm-result-star--mid":"",K?"nm-result-star--lit":""].filter(Boolean).join(" "),style:K?{animationDelay:`${me*220}ms`}:void 0,"aria-hidden":"true",children:"★"},ie)})})]}),r.jsxs("div",{className:"nm-result-total-box",children:[r.jsxs("div",{className:"nm-result-total-row",children:[r.jsx("span",{className:"nm-result-total-label",children:"本关最终口碑"}),r.jsxs("span",{className:"nm-result-total-value",children:[r.jsx("span",{children:E.total}),(x||j)&&r.jsx("span",{className:"nm-result-record-tag",children:j?"新星级":"新纪录"})]})]}),r.jsxs("div",{className:"nm-result-threshold-bar",children:[r.jsx("div",{className:"nm-result-threshold-fill",style:{width:`${C}%`}}),r.jsx("span",{className:"nm-result-threshold-tick",style:{left:`${W}%`},title:`2星线 ${D}`}),r.jsx("span",{className:"nm-result-threshold-tick",style:{left:`${re}%`},title:`3星线 ${m}`})]}),r.jsxs("div",{className:"nm-result-threshold-legend",children:[r.jsxs("span",{children:["2★ ",D]}),r.jsx("span",{children:q}),r.jsxs("span",{children:["3★ ",m]})]})]}),r.jsx("div",{className:"nm-result-breakdown","aria-label":"口碑得分明细",children:V.map(ie=>r.jsxs("div",{children:[r.jsxs("div",{className:"nm-result-row","data-testid":ie.key==="special"?"result-special-bonus":void 0,children:[r.jsxs("span",{className:"nm-result-row-label",children:[r.jsx("span",{"aria-hidden":"true",children:ie.icon}),r.jsx("span",{children:ie.label})]}),r.jsxs("span",{className:["nm-result-row-val",ie.value===0?"nm-result-row-val--zero":ie.highlight?"nm-result-row-val--bonus":""].filter(Boolean).join(" "),children:["+",ie.value]})]}),ie.key==="special"&&(c>=3||E.specialBonus>0)&&r.jsxs("div",{className:"nm-result-special-note","data-testid":"result-special-bonus-note",children:[r.jsx("span",{children:"🛵 外卖小哥 +150"}),c>=6&&r.jsx("span",{children:"🍖 大胃王 +180"}),c>=10&&r.jsx("span",{children:"📸 探店博主 +200"})]})]},ie.key))}),p.length>0&&r.jsxs("div",{className:"nm-result-unlock-box","data-testid":"result-new-foods",children:[r.jsxs("h3",{className:"nm-result-unlock-title",children:[r.jsx("span",{"aria-hidden":"true",children:"✨"}),r.jsxs("span",{children:["新解锁美食图鉴（+",p.length,"）"]})]}),r.jsx("div",{className:"nm-result-unlock-list",children:p.map(ie=>{const me=ba(ie);return r.jsxs("div",{className:"nm-result-unlock-chip",children:[r.jsx(Yt,{foodId:ie,size:30,compact:!0}),r.jsx("span",{children:(me==null?void 0:me.name)??ie})]},ie)})})]}),A&&r.jsxs("div",{className:"nm-result-upgrade-banner",children:[r.jsxs("span",{children:["🎉 累计星数达标！",ae?`解锁「${ae}」`:"摊位焕新升级！"]}),N&&r.jsx("button",{type:"button",className:"nm-result-upgrade-btn",onClick:()=>{J.playClick(),N()},children:"看新摊位"})]}),r.jsx("div",{className:"nm-result-actions",children:I&&R?r.jsxs(r.Fragment,{children:[r.jsxs("button",{type:"button",className:"nm-result-btn-primary","data-testid":"result-next-btn",onClick:()=>{J.playClick(),R(U)},children:["下一周（第 ",U," 周）"]}),r.jsxs("div",{className:"nm-result-sub-btns",children:[r.jsx("button",{type:"button",className:"nm-result-btn-secondary","data-testid":"result-retry-btn",onClick:()=>{J.playClick(),z()},children:E.stars===3?"再刷口碑":"重玩冲三星"}),r.jsx("button",{type:"button",className:"nm-result-btn-secondary","data-testid":"result-home-btn",onClick:()=>{J.playClick(),Q()},children:"回主界面"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx("button",{type:"button",className:"nm-result-btn-primary","data-testid":"result-home-btn",onClick:()=>{J.playClick(),Q()},children:ce?"W1~W10 完美收官 · 返回主界面":"回主界面"}),r.jsx("button",{type:"button",className:"nm-result-btn-secondary","data-testid":"result-retry-btn",onClick:()=>{J.playClick(),z()},children:E.stars===3?"再刷口碑":"重玩冲三星"})]})})]})]})}const Oh=[{id:0,left:"6%",color:"#FFD54F",delay:"0s",duration:"2.4s",drift:"18px",width:8,height:14,rotation:24},{id:1,left:"14%",color:"#FF5E7E",delay:"0.18s",duration:"2.7s",drift:"-14px",width:7,height:12,rotation:-32},{id:2,left:"22%",color:"#4DD0E1",delay:"0.32s",duration:"2.5s",drift:"12px",width:9,height:9,rotation:45},{id:3,left:"31%",color:"#5CE69A",delay:"0.1s",duration:"2.9s",drift:"-18px",width:7,height:13,rotation:-18},{id:4,left:"40%",color:"#FFB74D",delay:"0.44s",duration:"2.6s",drift:"10px",width:8,height:12,rotation:28},{id:5,left:"49%",color:"#FFF3C4",delay:"0.06s",duration:"2.3s",drift:"-10px",width:7,height:14,rotation:-40},{id:6,left:"57%",color:"#FF5E7E",delay:"0.28s",duration:"2.8s",drift:"16px",width:8,height:11,rotation:18},{id:7,left:"66%",color:"#FFD54F",delay:"0.14s",duration:"2.45s",drift:"-15px",width:9,height:13,rotation:-22},{id:8,left:"74%",color:"#4DD0E1",delay:"0.38s",duration:"2.65s",drift:"14px",width:7,height:12,rotation:36},{id:9,left:"83%",color:"#5CE69A",delay:"0.22s",duration:"2.55s",drift:"-12px",width:8,height:10,rotation:-16},{id:10,left:"91%",color:"#FF8A3D",delay:"0.08s",duration:"2.85s",drift:"-20px",width:7,height:14,rotation:42},{id:11,left:"18%",color:"#FFE082",delay:"0.7s",duration:"2.5s",drift:"20px",width:6,height:11,rotation:-26},{id:12,left:"36%",color:"#FF85A1",delay:"0.82s",duration:"2.7s",drift:"-12px",width:8,height:12,rotation:30},{id:13,left:"62%",color:"#7AE7F2",delay:"0.64s",duration:"2.4s",drift:"14px",width:7,height:13,rotation:-34},{id:14,left:"79%",color:"#FFB74D",delay:"0.9s",duration:"2.6s",drift:"-16px",width:8,height:11,rotation:22},{id:15,left:"46%",color:"#5CE69A",delay:"0.52s",duration:"2.75s",drift:"12px",width:6,height:12,rotation:14}],Uh={1:{subtitle:"初出茅庐",headline:"摊位焕新升级！"},2:{subtitle:"串灯点亮 · 烟火初聚",headline:"小摊升级 · 串灯闪耀！"},3:{subtitle:"铁皮餐车 · 滋啦飘香",headline:"摊位进阶 · 移动餐车开张！"},4:{subtitle:"霓虹招牌 · 排号爆单",headline:"人气飙升 · 霓虹档口亮相！"},5:{subtitle:"巅峰满级 · 夜市食神",headline:"满级封神 · 网红大排档！"}},Qh=[{id:0,left:"14%",top:"16%",color:"#FFD54F",delay:"0s",size:64},{id:1,left:"84%",top:"18%",color:"#FF5E7E",delay:"0.45s",size:58},{id:2,left:"22%",top:"78%",color:"#4DD0E1",delay:"0.9s",size:52},{id:3,left:"82%",top:"76%",color:"#5CE69A",delay:"1.25s",size:60}],$h=`
.nm-upgrade-overlay {
  position: fixed;
  inset: 0;
  z-index: 1030;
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

@keyframes nm-firework-burst {
  0% {
    transform: translate(-50%, -50%) scale(0.18) rotate(0deg);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  75% {
    opacity: 0.9;
  }
  100% {
    transform: translate(-50%, -50%) scale(1.25) rotate(24deg);
    opacity: 0;
  }
}

.nm-upgrade-firework {
  position: absolute;
  border-radius: 999px;
  pointer-events: none;
  animation: nm-firework-burst 1.9s ease-out infinite;
}

.nm-upgrade-card {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 404px;
  max-height: min(92dvh, 740px);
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

.nm-upgrade-card--max {
  background:
    radial-gradient(circle at 50% 0%, rgba(255, 213, 79, 0.34), transparent 54%),
    radial-gradient(circle at 85% 24%, rgba(255, 94, 126, 0.2), transparent 46%),
    linear-gradient(180deg, #31264f 0%, #171830 100%);
  border-color: rgba(255, 224, 130, 0.9);
  box-shadow:
    0 0 54px rgba(255, 183, 77, 0.42),
    0 0 24px rgba(255, 94, 126, 0.26),
    0 24px 64px rgba(0, 0, 0, 0.75);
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
  flex-wrap: wrap;
  justify-content: center;
}

.nm-upgrade-jump-tag {
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 900;
  color: #fff8eb;
  background: linear-gradient(135deg, #ff5e7e, #ff8a3d);
  box-shadow: 0 2px 8px rgba(255, 94, 126, 0.4);
}

.nm-upgrade-honor-banner {
  padding: 8px 12px;
  border-radius: 13px;
  background: linear-gradient(135deg, rgba(255, 213, 79, 0.22), rgba(255, 94, 126, 0.22));
  border: 1.5px solid rgba(255, 224, 130, 0.65);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nm-upgrade-honor-title {
  font-size: 13px;
  font-weight: 900;
  color: #ffe57f;
  letter-spacing: 0.5px;
}

.nm-upgrade-honor-sub {
  font-size: 11px;
  font-weight: 700;
  color: #ffe6ed;
}

.nm-upgrade-skipped-note {
  margin: 0;
  font-size: 11px;
  color: #ffe082;
  font-weight: 700;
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
`;function Hh({open:i,previousLevel:a,newLevel:c,totalStars:f,onClose:d,confirmLabel:p="太棒啦，继续出摊",autoPlaySound:x=!0}){const j=P.useRef(!1);if(P.useEffect(()=>{i&&!j.current&&x&&(J.unlock(),J.playUpgrade()),j.current=i},[i,x]),!i)return null;const b=so(a),v=so(c),M=sf(c),I=c>=5,w=Math.max(1,c-a),A=Uh[c],F=w>=2?lo.filter(R=>R.level>a&&R.level<c):[];return r.jsxs("div",{className:"nm-upgrade-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-upgrade-title","data-testid":"stall-upgrade-modal",children:[r.jsx("style",{children:$h}),r.jsxs("div",{className:"nm-upgrade-confetti-layer","aria-hidden":"true",children:[I&&Qh.map(R=>r.jsxs("svg",{viewBox:"0 0 64 64",className:"nm-upgrade-firework",style:{left:R.left,top:R.top,width:R.size,height:R.size,animationDelay:R.delay},children:[r.jsxs("g",{stroke:R.color,strokeWidth:"2.8",strokeLinecap:"round",children:[r.jsx("line",{x1:"32",y1:"6",x2:"32",y2:"18"}),r.jsx("line",{x1:"32",y1:"46",x2:"32",y2:"58"}),r.jsx("line",{x1:"6",y1:"32",x2:"18",y2:"32"}),r.jsx("line",{x1:"46",y1:"32",x2:"58",y2:"32"}),r.jsx("line",{x1:"14",y1:"14",x2:"22",y2:"22"}),r.jsx("line",{x1:"42",y1:"42",x2:"50",y2:"50"}),r.jsx("line",{x1:"50",y1:"14",x2:"42",y2:"22"}),r.jsx("line",{x1:"22",y1:"42",x2:"14",y2:"50"})]}),r.jsx("circle",{cx:"32",cy:"32",r:"4",fill:"#fff8eb"})]},R.id)),Oh.map(R=>r.jsx("span",{className:"nm-upgrade-confetti",style:{left:R.left,width:R.width,height:R.height,background:R.color,animationDelay:R.delay,animationDuration:R.duration,transform:`rotate(${R.rotation}deg)`,"--nm-drift":R.drift}},R.id))]}),r.jsxs("div",{className:["nm-upgrade-card nm-anim-pop-in",I?"nm-upgrade-card--max":""].filter(Boolean).join(" "),children:[r.jsxs("div",{className:"nm-upgrade-header",children:[r.jsxs("span",{className:"nm-upgrade-kicker",children:["累计 ",f," ★ 达成 · ",A.subtitle]}),r.jsx("h2",{id:"nm-upgrade-title",className:"nm-upgrade-title",children:A.headline}),r.jsxs("div",{className:"nm-upgrade-lv-pill",children:[r.jsxs("span",{children:["Lv.",b.level]}),r.jsx("span",{"aria-hidden":"true",children:"→"}),r.jsxs("span",{children:["Lv.",v.level]}),w>=2&&r.jsxs("span",{className:"nm-upgrade-jump-tag","data-testid":"stall-upgrade-jump-badge",children:["连升 ",w," 阶！"]})]})]}),I&&r.jsxs("div",{className:"nm-upgrade-honor-banner","data-testid":"stall-upgrade-max-honor",children:[r.jsx("span",{className:"nm-upgrade-honor-title",children:"🎆 最高荣誉 · 全城爆火网红大排档"}),r.jsx("span",{className:"nm-upgrade-honor-sub",children:"「夜市食神」金字招牌点亮，烟花齐放迎八方食客！"})]}),r.jsxs("div",{className:"nm-upgrade-compare",children:[r.jsxs("div",{className:"nm-upgrade-stage-box",children:[r.jsxs("div",{className:"nm-upgrade-preview-frame nm-upgrade-preview-frame--old",children:[r.jsx("span",{className:"nm-upgrade-preview-tag",children:"旧摊位"}),r.jsx(ao,{level:b.level,mode:"preview",style:{minHeight:102,height:102}}),r.jsx("span",{className:"nm-upgrade-sign",children:b.signboardText})]}),r.jsx("span",{className:"nm-upgrade-stage-name",children:b.shortName})]}),r.jsx("span",{className:"nm-upgrade-arrow","aria-hidden":"true",children:"→"}),r.jsxs("div",{className:"nm-upgrade-stage-box",children:[r.jsxs("div",{className:"nm-upgrade-preview-frame nm-upgrade-preview-frame--new",children:[r.jsx("span",{className:"nm-upgrade-preview-tag nm-upgrade-preview-tag--new",children:"新外观"}),r.jsx(ao,{level:v.level,mode:"preview",celebrate:!0,style:{minHeight:102,height:102}}),r.jsx("span",{className:"nm-upgrade-sign",children:v.signboardText})]}),r.jsx("span",{className:"nm-upgrade-stage-name nm-upgrade-stage-name--new",children:v.shortName})]})]}),r.jsxs("div",{className:"nm-upgrade-desc-box",children:[r.jsx("h3",{className:"nm-upgrade-new-name",children:v.name}),r.jsx("p",{className:"nm-upgrade-desc-text",children:v.atmosphereDesc}),F.length>0&&r.jsxs("p",{className:"nm-upgrade-skipped-note",children:["同步跨级解锁：",F.map(R=>`Lv.${R.level} ${R.shortName}`).join("、")]}),r.jsx("p",{className:"nm-upgrade-next-hint",children:M?`下一站：累计 ${M.requiredStars} ★ 解锁「${M.name}」`:"🎉 已登上「全城爆火网红大排档」巅峰，夜宵街最强招牌非你莫属！"})]}),r.jsx("button",{type:"button",className:"nm-upgrade-confirm","data-testid":"stall-upgrade-close-btn",onClick:()=>{J.playClick(),d()},children:p})]})]})}const Md=[{uid:"b1",foodId:"yangrouchuan",x:20,y:28,layer:1,rotation:-10},{uid:"b2",foodId:"choudoufu",x:46,y:26,layer:1,rotation:6},{uid:"b3",foodId:"bingpijiu",x:74,y:30,layer:1,rotation:-6},{uid:"b4",foodId:"kaomianjin",x:22,y:64,layer:1,rotation:9},{uid:"b5",foodId:"xiaolongxia",x:50,y:68,layer:1,rotation:-4},{uid:"b6",foodId:"ningmengcha",x:78,y:66,layer:1,rotation:8},{uid:"m1",foodId:"kaolengmian",x:33,y:36,layer:2,rotation:-7},{uid:"m2",foodId:"zhajiliu",x:61,y:38,layer:2,rotation:10},{uid:"m3",foodId:"jianbingguozi",x:37,y:62,layer:2,rotation:5},{uid:"m4",foodId:"bingfen",x:64,y:60,layer:2,rotation:-11},{uid:"t1",foodId:"xiaolongxia",x:49,y:49,layer:3,rotation:-5}],qh=[{type:"normal",avatarId:"normal_1",label:"加班打工人",note:"普通 · normal_1"},{type:"normal",avatarId:"normal_2",label:"丸子头少女",note:"普通 · normal_2"},{type:"normal",avatarId:"normal_3",label:"胡茬夜市大叔",note:"普通 · normal_3"},{type:"normal",avatarId:"normal_4",label:"渔夫帽小哥",note:"普通 · normal_4"},{type:"delivery",avatarId:"delivery_1",label:"外卖小哥",note:"彩蛋 · W3 解锁"},{type:"foodie",avatarId:"foodie_1",label:"深夜大胃王",note:"彩蛋 · W6 解锁"},{type:"blogger",avatarId:"blogger_1",label:"探店美食博主",note:"彩蛋 · W10 解锁"},{type:"drunk",avatarId:"drunk_1",label:"微醺大哥",note:"预留 · W14"}],Vh=[{mood:"waiting",label:"等待"},{mood:"happy",label:"开心"},{mood:"urgent",label:"催单"}];function Yh(i,a){const d=a*.68,p=new Set;for(const x of i){const j=x.x/100*352,b=x.y/100*260;for(const v of i){if(v.layer<=x.layer)continue;const M=v.x/100*352,I=v.y/100*260;if(Math.hypot(M-j,I-b)<d){p.add(x.uid);break}}}return p}function Gh(){const[i,a]=P.useState(J.isMuted()),[c,f]=P.useState(J.isMusicEnabled()),[d,p]=P.useState(64),[x,j]=P.useState([]),[b,v]=P.useState("preview"),[M,I]=P.useState(!1),[w,A]=P.useState(1),[F,R]=P.useState("点击任意按钮解锁并试听音效"),z=P.useMemo(()=>Md.filter(m=>!x.includes(m.uid)),[x]),Q=P.useMemo(()=>Yh(z,d),[z,d]),N=(m,g)=>{J.unlock(),g(),R(m)},U=()=>{const m=!i;J.setMuted(m),a(m),m?R("已静音"):(J.unlock(),J.playClick(),R("已解除静音"))},O=()=>{const m=!c;J.setMusicEnabled(m),f(m),R(m?"已开启 Lo-Fi 背景节拍":"已关闭 Lo-Fi 背景节拍")},E={background:"rgba(28, 34, 58, 0.92)",border:"1px solid rgba(255, 248, 235, 0.14)",borderRadius:16,padding:16,boxShadow:"0 8px 24px rgba(5, 8, 20, 0.4)"},D=m=>({padding:"6px 12px",borderRadius:999,border:m?"1.5px solid #FFD54F":"1px solid rgba(255,248,235,0.2)",background:m?"rgba(255, 183, 77, 0.22)":"rgba(20, 24, 43, 0.72)",color:m?"#FFE082":"#C9CFE8",fontSize:12,fontWeight:700,cursor:"pointer"});return r.jsx("div",{style:{minHeight:"100dvh",height:"100dvh",overflowY:"auto",background:"linear-gradient(180deg, #101528 0%, #161b32 45%, #121629 100%)",color:"#FFF8EB",padding:"20px 16px 64px",fontFamily:"var(--nm-font-sans)"},children:r.jsxs("div",{style:{maxWidth:960,margin:"0 auto",display:"flex",flexDirection:"column",gap:20},children:[r.jsxs("header",{style:{...E,display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:12,borderColor:"rgba(255, 183, 77, 0.35)"},children:[r.jsxs("div",{children:[r.jsx("h1",{style:{margin:0,fontSize:22,color:"#FFD54F",letterSpacing:1},children:"《夜宵出摊啦！》美术与音效资产预览"}),r.jsx("p",{style:{margin:"4px 0 0",fontSize:12,color:"#C9CFE8"},children:"第二阶段上半程（对话 2）：17 道美食贴纸 · Lv.1~5 全阶手绘摊位 · 7 位食客头像与透明半身立绘 · Web Audio 拟声音效"})]}),r.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[r.jsx("button",{type:"button",onClick:U,style:D(!i),children:i?"🔇 已静音":"🔊 音效开启"}),r.jsx("button",{type:"button",onClick:O,style:D(c),children:c?"🎵 节拍播放中":"🎵 Lo-Fi 节拍"})]})]}),r.jsxs("section",{style:E,children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",flexWrap:"wrap",gap:8,marginBottom:12},children:[r.jsxs("h2",{style:{margin:0,fontSize:16,color:"#FFB74D"},children:["1. 全部 ",Sn.length," 道夜市小吃贴纸（正常态 vs 压盖态 vs 紧凑图标 vs 图鉴剪影）"]}),r.jsx("span",{style:{fontSize:11,color:"#8A92B8"},children:"悬停/点击正常贴纸体验微弹与木质“哒”声"})]}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(172px, 1fr))",gap:12},children:Sn.map(m=>r.jsxs("div",{style:{background:"rgba(17, 21, 38, 0.8)",borderRadius:14,padding:12,border:"1px solid rgba(255,248,235,0.1)",display:"flex",flexDirection:"column",gap:10},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[r.jsxs("div",{children:[r.jsx("div",{style:{fontSize:14,fontWeight:800},children:m.shortName}),r.jsxs("div",{style:{fontSize:10,color:"#9DA6CC"},children:[Xn[m.category]," · W",m.unlockWeek]})]}),r.jsx("span",{title:m.primaryColor,style:{width:14,height:14,borderRadius:"50%",background:m.primaryColor,border:"2px solid #FFF"}})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-around",background:"radial-gradient(circle, #383340 0%, #26293B 100%)",borderRadius:12,padding:"10px 6px"},children:[r.jsxs("div",{style:{textAlign:"center"},children:[r.jsx(Yt,{foodId:m.id,size:64,interactive:!0,onClick:()=>N(`点选「${m.shortName}」`,()=>J.playPick())}),r.jsx("div",{style:{fontSize:10,color:"#5CE69A",marginTop:4},children:"高亮可点"})]}),r.jsxs("div",{style:{textAlign:"center"},children:[r.jsx(Yt,{foodId:m.id,size:64,covered:!0}),r.jsx("div",{style:{fontSize:10,color:"#8A92B8",marginTop:4},children:"压盖 45%"})]})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 4px"},children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[r.jsx(Yt,{foodId:m.id,size:34,compact:!0}),r.jsx("span",{style:{fontSize:10,color:"#C9CFE8"},children:"托盘 34px"})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[r.jsx(Yt,{foodId:m.id,size:38,silhouette:!0}),r.jsx("span",{style:{fontSize:10,color:"#8A92B8"},children:"剪影"})]})]})]},m.id))})]}),r.jsxs("section",{style:E,children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:12},children:[r.jsxs("div",{children:[r.jsx("h2",{style:{margin:0,fontSize:16,color:"#FFB74D"},children:"2. 手机尺寸密集叠放辨识度测试（含微旋转 -12°~+12°）"}),r.jsxs("p",{style:{margin:"2px 0 0",fontSize:11,color:"#9DA6CC"},children:["点击顶层高亮贴纸可将其移走，测试下层压盖态解锁效果 · 剩余 ",z.length,"/",Md.length," 个"]})]}),r.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[[56,64,72].map(m=>r.jsxs("button",{type:"button",onClick:()=>p(m),style:D(d===m),children:[m,"px"]},m)),r.jsx("button",{type:"button",onClick:()=>{j([]),N("重置测试盘面",()=>J.playUndo())},style:{...D(!1),borderColor:"#4DD0E1",color:"#4DD0E1"},children:"重置盘面"})]})]}),r.jsxs("div",{style:{width:"100%",maxWidth:380,height:260,margin:"0 auto",position:"relative",borderRadius:18,background:"radial-gradient(circle at 50% 45%, #3C3540 0%, #2B2D3F 72%, #222536 100%)",border:"2px solid rgba(255, 183, 77, 0.22)",boxShadow:"inset 0 6px 18px rgba(0,0,0,0.42)",overflow:"hidden"},children:[[...z].sort((m,g)=>m.layer-g.layer).map(m=>{const g=Q.has(m.uid);return r.jsx("div",{style:{position:"absolute",left:`${m.x}%`,top:`${m.y}%`,transform:"translate(-50%, -50%)",zIndex:m.layer*10},children:r.jsx(Yt,{foodId:m.foodId,size:d,covered:g,rotation:m.rotation,interactive:!g,highlighted:m.uid==="t1"&&!g,onClick:()=>{j(C=>[...C,m.uid]),N("移走顶层食材，解锁下层",()=>J.playServe(m.layer))}})},m.uid)}),z.length===0&&r.jsx("div",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#FFD54F",fontSize:15,fontWeight:800},children:"全部清盘啦！点“重置盘面”再试一次"})]})]}),r.jsxs("section",{style:E,children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:12},children:[r.jsx("h2",{style:{margin:0,fontSize:16,color:"#FFB74D"},children:"3. 全 5 阶摊位场景（Lv.1 ~ Lv.5 手绘场景 + 实时动态氛围粒子）"}),r.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[["game","home","preview"].map(m=>r.jsx("button",{type:"button",onClick:()=>v(m),style:D(b===m),children:m},m)),r.jsx("button",{type:"button",onClick:()=>I(m=>!m),style:D(M),children:M?"✨ 庆典开":"✨ 庆典关"})]})]}),r.jsx("div",{style:{borderRadius:16,overflow:"hidden",border:"1px solid rgba(255,248,235,0.16)",marginBottom:12},children:r.jsx(ao,{level:w,mode:b,celebrate:M,style:{height:b==="game"?190:210},children:r.jsx("div",{style:{padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"flex-start"},children:r.jsxs("div",{style:{background:"rgba(15, 19, 36, 0.72)",padding:"4px 10px",borderRadius:999,fontSize:12,fontWeight:700,color:"#FFE082"},children:["Lv.",w," · ",lo[w-1].name]})})})}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(170px, 1fr))",gap:10},children:lo.map(m=>r.jsxs("button",{type:"button",onClick:()=>{A(m.level),N(`切换至 Lv.${m.level} ${m.shortName}`,()=>J.playClick())},style:{padding:0,borderRadius:12,overflow:"hidden",border:w===m.level?"2px solid #FFD54F":"1px solid rgba(255,248,235,0.16)",background:"#161b30",textAlign:"left",cursor:"pointer"},children:[r.jsx(ao,{level:m.level,mode:"preview",style:{minHeight:92}}),r.jsxs("div",{style:{padding:"6px 8px"},children:[r.jsxs("div",{style:{fontSize:12,fontWeight:800,color:"#FFF8EB"},children:["Lv.",m.level," ",m.shortName]}),r.jsxs("div",{style:{fontSize:10,color:"#9DA6CC"},children:[m.requiredStars,"★ 解锁 ",m.visualImplemented?"· 精绘":"· 占位"]})]})]},m.level))})]}),r.jsxs("section",{style:E,children:[r.jsx("h2",{style:{margin:"0 0 12px",fontSize:16,color:"#FFB74D"},children:"4. 食客头像与透明半身立绘对照矩阵（等待 / 开心结账 / 催单焦急 + 档口立绘）"}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(228px, 1fr))",gap:12},children:qh.map(m=>{const g=Dd(m.type,m.avatarId),C=m.type==="delivery"||m.type==="foodie"||m.type==="blogger";return r.jsxs("div",{style:{background:"rgba(17, 21, 38, 0.82)",borderRadius:14,padding:12,border:C?"1.5px solid rgba(255, 208, 38, 0.55)":"1px solid rgba(255,248,235,0.1)",display:"flex",flexDirection:"column",gap:10},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[r.jsx("span",{style:{fontSize:13,fontWeight:800},children:m.label}),r.jsx("span",{style:{fontSize:10,color:C?"#FFD54F":"#8A92B8"},children:m.note})]}),r.jsx("div",{style:{display:"flex",justifyContent:"space-around",alignItems:"center"},children:Vh.map(W=>r.jsxs("div",{style:{textAlign:"center"},children:[r.jsx(lf,{type:m.type,avatarId:m.avatarId,mood:W.mood,size:50}),r.jsx("div",{style:{fontSize:10,color:"#C9CFE8",marginTop:4},children:W.label})]},W.mood))}),r.jsx("div",{style:{height:118,borderRadius:10,background:"radial-gradient(circle at 50% 60%, #2c3558 0%, #171b30 100%)",display:"flex",alignItems:"flex-end",justifyContent:"center",overflow:"hidden",paddingTop:6},children:g?r.jsx("img",{src:g,alt:m.label,draggable:!1,style:{height:110,width:"auto",objectFit:"contain",display:"block"}}):r.jsx("span",{style:{fontSize:11,color:"#8A92B8",alignSelf:"center"},children:"二期下半程立绘预留"})})]},m.avatarId)})})]}),r.jsxs("section",{style:E,children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",flexWrap:"wrap",gap:8,marginBottom:12},children:[r.jsx("h2",{style:{margin:0,fontSize:16,color:"#FFB74D"},children:"5. Web Audio API 零外链拟声音效试听台"}),r.jsxs("span",{style:{fontSize:11,color:"#5CE69A"},children:["最近播放：",F]})]}),r.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12},children:[{label:"UI 轻点",fn:()=>J.playClick()},{label:"点选木“哒”",fn:()=>J.playPick()},{label:"入盘瓷“叮”",fn:()=>J.playToTray()},{label:"食客结账",fn:()=>J.playCustomerComplete()},{label:"解锁第5盘",fn:()=>J.playUnlockTray()},{label:"撤回一步",fn:()=>J.playUndo()},{label:"颠勺洗牌",fn:()=>J.playShuffle()},{label:"吆喝叫号",fn:()=>J.playCallNext()},{label:"大胃王完单",fn:()=>J.playFoodieComplete()},{label:"博主完美打卡",fn:()=>J.playBloggerPerfect()},{label:"超时转普通",fn:()=>J.playTimerExpired()},{label:"通关收银+欢呼",fn:()=>J.playWin()},{label:"爆盘遗憾",fn:()=>J.playFail()},{label:"摊位升级庆典",fn:()=>J.playUpgrade()}].map(m=>r.jsxs("button",{type:"button",onClick:()=>N(m.label,m.fn),style:{padding:"8px 14px",borderRadius:10,border:"1px solid rgba(255, 183, 77, 0.35)",background:"rgba(255, 183, 77, 0.14)",color:"#FFF8EB",fontSize:12,fontWeight:700,cursor:"pointer"},children:["▶ ",m.label]},m.label))}),r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",marginBottom:10},children:[r.jsx("span",{style:{fontSize:12,color:"#C9CFE8",minWidth:96},children:"直接上菜 Combo："}),[1,2,3,4,5,6].map(m=>r.jsxs("button",{type:"button",onClick:()=>N(`上菜 Combo ×${m}`,()=>J.playServe(m)),style:D(!1),children:["×",m]},m))]}),r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[r.jsx("span",{style:{fontSize:12,color:"#C9CFE8",minWidth:96},children:"连锁解套五声音阶："}),[1,2,3,4,5].map(m=>r.jsxs("button",{type:"button",onClick:()=>N(`连锁解套第 ${m} 连`,()=>J.playChainServe(m)),style:{...D(!1),borderColor:"rgba(92,230,154,0.45)",color:"#5CE69A"},children:["连击 ",m]},m)),r.jsx("button",{type:"button",onClick:()=>{N("一键试听 4 连连锁解套",()=>{[1,2,3,4].forEach((m,g)=>{window.setTimeout(()=>J.playChainServe(m),g*130)})})},style:{...D(!0),marginLeft:4},children:"▶ 一键 4 连"})]})]})]})})}const Zh={1:"新手友好",2:"临时加盘",3:"外卖小哥",4:"颠勺洗牌",5:"6层叠放",6:"大胃王",7:"吆喝叫号",8:"7层挑战",9:"8层深叠",10:"美食博主"};function Kh(){return typeof window>"u"?!1:new URLSearchParams(window.location.search).get("dev")==="assets"}function Xh(){var ne,Z,S,$,ve;const i=P.useMemo(()=>Kh(),[]),{progress:a,recordWeekClear:c,toggleSoundEnabled:f,setTutorialSeen:d,resetProgress:p}=Ih(),[x,j]=P.useState("home"),[b,v]=P.useState(1),[M,I]=P.useState(1),[w,A]=P.useState(!1),[F,R]=P.useState(null),[z,Q]=P.useState(null),[N,U]=P.useState(!1);P.useEffect(()=>{ff(a);const X=[...Object.values(Nd),...Object.values(Td),...Ld,_d,Id,zd,...xl,Bd,Rd,Wd].filter(fe=>!!fe);for(const fe of X){const xe=new Image;xe.decoding="async",xe.src=fe,typeof xe.decode=="function"&&xe.decode().catch(()=>{})}},[]);const O=P.useMemo(()=>V0().map(X=>({week:X.week,title:X.title,subtitle:X.subtitle,highlightTag:Zh[X.week],implemented:X.implemented!==!1,maxStars:3})),[]),E=P.useCallback(X=>{J.unlock(),v(X),I(fe=>fe+1),R(null),Q(null),U(!1),A(!1),j("game")},[]),D=P.useCallback(()=>{R(null),Q(null),U(!1),I(X=>X+1)},[]),m=P.useCallback(()=>{R(null),Q(null),U(!1),j("home")},[]),g=P.useCallback(X=>{const fe=ei(X.week),xe=X.finalScore,Te=xe?c({week:X.week,stars:xe.stars,score:xe.total,unlockFoods:fe==null?void 0:fe.unlockFoods,servedCountsByFood:X.servedCountsByFood}):void 0;U(!1),R({status:"won",week:X.week,weekTitle:(fe==null?void 0:fe.title)??`第 ${X.week} 周`,scoreBreakdown:xe,servedCustomers:X.completedCustomerCount,totalCustomers:X.totalCustomerCount,currentScore:(xe==null?void 0:xe.total)??X.score,clearResult:Te})},[c]),C=P.useCallback(X=>{const fe=ei(X.week);U(!1),R({status:"failed",week:X.week,weekTitle:(fe==null?void 0:fe.title)??`第 ${X.week} 周`,servedCustomers:X.completedCustomerCount,totalCustomers:X.totalCustomerCount,currentScore:X.score})},[]),W=P.useCallback((X,fe)=>{const xe=F==null?void 0:F.clearResult;return xe!=null&&xe.stallUpgraded&&!N?(U(!0),Q({previousLevel:xe.previousStallLevel,newLevel:xe.newStallLevel,totalStars:xe.progress.totalStars,afterAction:X,nextWeek:fe}),!0):!1},[F,N]),re=P.useCallback(X=>{W("next_week",X)||E(X)},[W,E]),q=P.useCallback(()=>{W("go_home")||m()},[W,m]),V=P.useCallback(()=>{const X=F==null?void 0:F.clearResult;X!=null&&X.stallUpgraded&&(U(!0),Q({previousLevel:X.previousStallLevel,newLevel:X.newStallLevel,totalStars:X.progress.totalStars,afterAction:"stay_result"}))},[F]),ae=P.useCallback(()=>{const X=z;Q(null),X&&(X.afterAction==="next_week"&&X.nextWeek?E(X.nextWeek):X.afterAction==="go_home"&&m())},[z,E,m]),ce=P.useCallback(X=>{ei(X)&&E(X)},[E]),ie=P.useCallback(()=>{d(!0)},[d]),me=P.useCallback(()=>{f().soundEnabled&&(J.unlock(),J.playClick())},[f]);if(i)return r.jsxs("div",{style:{position:"relative",width:"100%",height:"100%"},children:[r.jsx(Gh,{}),r.jsx("a",{href:window.location.pathname,style:{position:"fixed",right:16,bottom:16,zIndex:80,padding:"8px 14px",borderRadius:999,background:"linear-gradient(135deg, #ff9f43, #ff5e7e)",color:"#fff9f0",fontSize:12,fontWeight:800,textDecoration:"none",boxShadow:"0 6px 18px rgba(0, 0, 0, 0.5)"},children:"← 返回游戏"})]});const K=!!(F&&F.status==="won"&&ei(F.week+1));return r.jsxs("div",{className:"nm-viewport",children:[r.jsx("main",{className:"nm-stage",children:x==="home"?r.jsx(Dh,{progress:a,weeks:O,initialSelectedWeek:b,onStartWeek:E,onOpenCodex:()=>A(!0),onToggleSound:me,onResetProgress:()=>p({preserveAudio:!0})}):r.jsx(wh,{week:b,sessionKey:M,stallLevel:a.currentStallLevel,soundEnabled:a.soundEnabled,tutorialSeen:a.tutorialSeen,onToggleSound:me,onDismissTutorial:ie,onBackHome:m,onRestart:D,onGameWon:g,onGameFailed:C})}),r.jsx(f0,{open:w,unlockedFoods:a.unlockedFoods,soldCounts:a.soldCounts,onClose:()=>A(!1),onGoToWeek:ce}),r.jsx(Ph,{open:!!F&&!z,status:(F==null?void 0:F.status)??"won",week:(F==null?void 0:F.week)??b,weekTitle:F==null?void 0:F.weekTitle,scoreBreakdown:F==null?void 0:F.scoreBreakdown,newlyUnlockedFoods:(ne=F==null?void 0:F.clearResult)==null?void 0:ne.newlyUnlockedFoods,isNewBestScore:(Z=F==null?void 0:F.clearResult)==null?void 0:Z.isNewBestScore,isNewBestStars:(S=F==null?void 0:F.clearResult)==null?void 0:S.isNewBestStars,servedCustomers:F==null?void 0:F.servedCustomers,totalCustomers:F==null?void 0:F.totalCustomers,currentScore:F==null?void 0:F.currentScore,hasNextWeek:K,nextWeek:F?F.week+1:void 0,stallUpgraded:($=F==null?void 0:F.clearResult)==null?void 0:$.stallUpgraded,newStallLevel:(ve=F==null?void 0:F.clearResult)==null?void 0:ve.newStallLevel,onNextWeek:re,onRetry:D,onBackHome:q,onViewUpgrade:V}),r.jsx(Hh,{open:!!z,previousLevel:(z==null?void 0:z.previousLevel)??1,newLevel:(z==null?void 0:z.newLevel)??2,totalStars:(z==null?void 0:z.totalStars)??a.totalStars,onClose:ae,confirmLabel:(z==null?void 0:z.afterAction)==="next_week"?`去第 ${z.nextWeek} 周营业！`:(z==null?void 0:z.afterAction)==="go_home"?"回主界面看看新摊位！":"太棒啦，继续查看结算"})]})}const mf=document.getElementById("root");if(!mf)throw new Error("Root element #root not found");rm.createRoot(mf).render(r.jsx(P.StrictMode,{children:r.jsx(Xh,{})}));
