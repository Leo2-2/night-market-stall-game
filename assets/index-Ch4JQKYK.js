var Cm=Object.defineProperty;var Sm=(o,s,u)=>s in o?Cm(o,s,{enumerable:!0,configurable:!0,writable:!0,value:u}):o[s]=u;var _r=(o,s,u)=>Sm(o,typeof s!="symbol"?s+"":s,u);(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))p(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&p(h)}).observe(document,{childList:!0,subtree:!0});function u(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function p(c){if(c.ep)return;c.ep=!0;const f=u(c);fetch(c.href,f)}})();var ma={exports:{}},ii={},ha={exports:{}},_e={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sd;function Fm(){if(sd)return _e;sd=1;var o=Symbol.for("react.element"),s=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),p=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),h=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),F=Symbol.for("react.lazy"),M=Symbol.iterator;function b(S){return S===null||typeof S!="object"?null:(S=M&&S[M]||S["@@iterator"],typeof S=="function"?S:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},z=Object.assign,B={};function U(S,Q,ye){this.props=S,this.context=Q,this.refs=B,this.updater=ye||D}U.prototype.isReactComponent={},U.prototype.setState=function(S,Q){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,Q,"setState")},U.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function re(){}re.prototype=U.prototype;function x(S,Q,ye){this.props=S,this.context=Q,this.refs=B,this.updater=ye||D}var q=x.prototype=new re;q.constructor=x,z(q,U.prototype),q.isPureReactComponent=!0;var I=Array.isArray,O=Object.prototype.hasOwnProperty,R={current:null},g={key:!0,ref:!0,__self:!0,__source:!0};function m(S,Q,ye){var le,ue={},Se=null,Me=null;if(Q!=null)for(le in Q.ref!==void 0&&(Me=Q.ref),Q.key!==void 0&&(Se=""+Q.key),Q)O.call(Q,le)&&!g.hasOwnProperty(le)&&(ue[le]=Q[le]);var Z=arguments.length-2;if(Z===1)ue.children=ye;else if(1<Z){for(var je=Array(Z),Te=0;Te<Z;Te++)je[Te]=arguments[Te+2];ue.children=je}if(S&&S.defaultProps)for(le in Z=S.defaultProps,Z)ue[le]===void 0&&(ue[le]=Z[le]);return{$$typeof:o,type:S,key:Se,ref:Me,props:ue,_owner:R.current}}function k(S,Q){return{$$typeof:o,type:S.type,key:Q,ref:S.ref,props:S.props,_owner:S._owner}}function P(S){return typeof S=="object"&&S!==null&&S.$$typeof===o}function ee(S){var Q={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(ye){return Q[ye]})}var J=/\/+/g;function H(S,Q){return typeof S=="object"&&S!==null&&S.key!=null?ee(""+S.key):Q.toString(36)}function oe(S,Q,ye,le,ue){var Se=typeof S;(Se==="undefined"||Se==="boolean")&&(S=null);var Me=!1;if(S===null)Me=!0;else switch(Se){case"string":case"number":Me=!0;break;case"object":switch(S.$$typeof){case o:case s:Me=!0}}if(Me)return Me=S,ue=ue(Me),S=le===""?"."+H(Me,0):le,I(ue)?(ye="",S!=null&&(ye=S.replace(J,"$&/")+"/"),oe(ue,Q,ye,"",function(Te){return Te})):ue!=null&&(P(ue)&&(ue=k(ue,ye+(!ue.key||Me&&Me.key===ue.key?"":(""+ue.key).replace(J,"$&/")+"/")+S)),Q.push(ue)),1;if(Me=0,le=le===""?".":le+":",I(S))for(var Z=0;Z<S.length;Z++){Se=S[Z];var je=le+H(Se,Z);Me+=oe(Se,Q,ye,je,ue)}else if(je=b(S),typeof je=="function")for(S=je.call(S),Z=0;!(Se=S.next()).done;)Se=Se.value,je=le+H(Se,Z++),Me+=oe(Se,Q,ye,je,ue);else if(Se==="object")throw Q=String(S),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return Me}function ae(S,Q,ye){if(S==null)return S;var le=[],ue=0;return oe(S,le,"","",function(Se){return Q.call(ye,Se,ue++)}),le}function de(S){if(S._status===-1){var Q=S._result;Q=Q(),Q.then(function(ye){(S._status===0||S._status===-1)&&(S._status=1,S._result=ye)},function(ye){(S._status===0||S._status===-1)&&(S._status=2,S._result=ye)}),S._status===-1&&(S._status=0,S._result=Q)}if(S._status===1)return S._result.default;throw S._result}var se={current:null},T={transition:null},$={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:T,ReactCurrentOwner:R};function Y(){throw Error("act(...) is not supported in production builds of React.")}return _e.Children={map:ae,forEach:function(S,Q,ye){ae(S,function(){Q.apply(this,arguments)},ye)},count:function(S){var Q=0;return ae(S,function(){Q++}),Q},toArray:function(S){return ae(S,function(Q){return Q})||[]},only:function(S){if(!P(S))throw Error("React.Children.only expected to receive a single React element child.");return S}},_e.Component=U,_e.Fragment=u,_e.Profiler=c,_e.PureComponent=x,_e.StrictMode=p,_e.Suspense=j,_e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$,_e.act=Y,_e.cloneElement=function(S,Q,ye){if(S==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+S+".");var le=z({},S.props),ue=S.key,Se=S.ref,Me=S._owner;if(Q!=null){if(Q.ref!==void 0&&(Se=Q.ref,Me=R.current),Q.key!==void 0&&(ue=""+Q.key),S.type&&S.type.defaultProps)var Z=S.type.defaultProps;for(je in Q)O.call(Q,je)&&!g.hasOwnProperty(je)&&(le[je]=Q[je]===void 0&&Z!==void 0?Z[je]:Q[je])}var je=arguments.length-2;if(je===1)le.children=ye;else if(1<je){Z=Array(je);for(var Te=0;Te<je;Te++)Z[Te]=arguments[Te+2];le.children=Z}return{$$typeof:o,type:S.type,key:ue,ref:Se,props:le,_owner:Me}},_e.createContext=function(S){return S={$$typeof:h,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},S.Provider={$$typeof:f,_context:S},S.Consumer=S},_e.createElement=m,_e.createFactory=function(S){var Q=m.bind(null,S);return Q.type=S,Q},_e.createRef=function(){return{current:null}},_e.forwardRef=function(S){return{$$typeof:w,render:S}},_e.isValidElement=P,_e.lazy=function(S){return{$$typeof:F,_payload:{_status:-1,_result:S},_init:de}},_e.memo=function(S,Q){return{$$typeof:v,type:S,compare:Q===void 0?null:Q}},_e.startTransition=function(S){var Q=T.transition;T.transition={};try{S()}finally{T.transition=Q}},_e.unstable_act=Y,_e.useCallback=function(S,Q){return se.current.useCallback(S,Q)},_e.useContext=function(S){return se.current.useContext(S)},_e.useDebugValue=function(){},_e.useDeferredValue=function(S){return se.current.useDeferredValue(S)},_e.useEffect=function(S,Q){return se.current.useEffect(S,Q)},_e.useId=function(){return se.current.useId()},_e.useImperativeHandle=function(S,Q,ye){return se.current.useImperativeHandle(S,Q,ye)},_e.useInsertionEffect=function(S,Q){return se.current.useInsertionEffect(S,Q)},_e.useLayoutEffect=function(S,Q){return se.current.useLayoutEffect(S,Q)},_e.useMemo=function(S,Q){return se.current.useMemo(S,Q)},_e.useReducer=function(S,Q,ye){return se.current.useReducer(S,Q,ye)},_e.useRef=function(S){return se.current.useRef(S)},_e.useState=function(S){return se.current.useState(S)},_e.useSyncExternalStore=function(S,Q,ye){return se.current.useSyncExternalStore(S,Q,ye)},_e.useTransition=function(){return se.current.useTransition()},_e.version="18.3.1",_e}var ad;function Fa(){return ad||(ad=1,ha.exports=Fm()),ha.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ud;function Em(){if(ud)return ii;ud=1;var o=Fa(),s=Symbol.for("react.element"),u=Symbol.for("react.fragment"),p=Object.prototype.hasOwnProperty,c=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function h(w,j,v){var F,M={},b=null,D=null;v!==void 0&&(b=""+v),j.key!==void 0&&(b=""+j.key),j.ref!==void 0&&(D=j.ref);for(F in j)p.call(j,F)&&!f.hasOwnProperty(F)&&(M[F]=j[F]);if(w&&w.defaultProps)for(F in j=w.defaultProps,j)M[F]===void 0&&(M[F]=j[F]);return{$$typeof:s,type:w,key:b,ref:D,props:M,_owner:c.current}}return ii.Fragment=u,ii.jsx=h,ii.jsxs=h,ii}var cd;function Mm(){return cd||(cd=1,ma.exports=Em()),ma.exports}var r=Mm(),A=Fa(),wl={},ga={exports:{}},Tt={},xa={exports:{}},ya={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dd;function Tm(){return dd||(dd=1,(function(o){function s(T,$){var Y=T.length;T.push($);e:for(;0<Y;){var S=Y-1>>>1,Q=T[S];if(0<c(Q,$))T[S]=$,T[Y]=Q,Y=S;else break e}}function u(T){return T.length===0?null:T[0]}function p(T){if(T.length===0)return null;var $=T[0],Y=T.pop();if(Y!==$){T[0]=Y;e:for(var S=0,Q=T.length,ye=Q>>>1;S<ye;){var le=2*(S+1)-1,ue=T[le],Se=le+1,Me=T[Se];if(0>c(ue,Y))Se<Q&&0>c(Me,ue)?(T[S]=Me,T[Se]=Y,S=Se):(T[S]=ue,T[le]=Y,S=le);else if(Se<Q&&0>c(Me,Y))T[S]=Me,T[Se]=Y,S=Se;else break e}}return $}function c(T,$){var Y=T.sortIndex-$.sortIndex;return Y!==0?Y:T.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,w=h.now();o.unstable_now=function(){return h.now()-w}}var j=[],v=[],F=1,M=null,b=3,D=!1,z=!1,B=!1,U=typeof setTimeout=="function"?setTimeout:null,re=typeof clearTimeout=="function"?clearTimeout:null,x=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function q(T){for(var $=u(v);$!==null;){if($.callback===null)p(v);else if($.startTime<=T)p(v),$.sortIndex=$.expirationTime,s(j,$);else break;$=u(v)}}function I(T){if(B=!1,q(T),!z)if(u(j)!==null)z=!0,de(O);else{var $=u(v);$!==null&&se(I,$.startTime-T)}}function O(T,$){z=!1,B&&(B=!1,re(m),m=-1),D=!0;var Y=b;try{for(q($),M=u(j);M!==null&&(!(M.expirationTime>$)||T&&!ee());){var S=M.callback;if(typeof S=="function"){M.callback=null,b=M.priorityLevel;var Q=S(M.expirationTime<=$);$=o.unstable_now(),typeof Q=="function"?M.callback=Q:M===u(j)&&p(j),q($)}else p(j);M=u(j)}if(M!==null)var ye=!0;else{var le=u(v);le!==null&&se(I,le.startTime-$),ye=!1}return ye}finally{M=null,b=Y,D=!1}}var R=!1,g=null,m=-1,k=5,P=-1;function ee(){return!(o.unstable_now()-P<k)}function J(){if(g!==null){var T=o.unstable_now();P=T;var $=!0;try{$=g(!0,T)}finally{$?H():(R=!1,g=null)}}else R=!1}var H;if(typeof x=="function")H=function(){x(J)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,ae=oe.port2;oe.port1.onmessage=J,H=function(){ae.postMessage(null)}}else H=function(){U(J,0)};function de(T){g=T,R||(R=!0,H())}function se(T,$){m=U(function(){T(o.unstable_now())},$)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(T){T.callback=null},o.unstable_continueExecution=function(){z||D||(z=!0,de(O))},o.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<T?Math.floor(1e3/T):5},o.unstable_getCurrentPriorityLevel=function(){return b},o.unstable_getFirstCallbackNode=function(){return u(j)},o.unstable_next=function(T){switch(b){case 1:case 2:case 3:var $=3;break;default:$=b}var Y=b;b=$;try{return T()}finally{b=Y}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(T,$){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var Y=b;b=T;try{return $()}finally{b=Y}},o.unstable_scheduleCallback=function(T,$,Y){var S=o.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?S+Y:S):Y=S,T){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=Y+Q,T={id:F++,callback:$,priorityLevel:T,startTime:Y,expirationTime:Q,sortIndex:-1},Y>S?(T.sortIndex=Y,s(v,T),u(j)===null&&T===u(v)&&(B?(re(m),m=-1):B=!0,se(I,Y-S))):(T.sortIndex=Q,s(j,T),z||D||(z=!0,de(O))),T},o.unstable_shouldYield=ee,o.unstable_wrapCallback=function(T){var $=b;return function(){var Y=b;b=$;try{return T.apply(this,arguments)}finally{b=Y}}}})(ya)),ya}var fd;function Nm(){return fd||(fd=1,xa.exports=Tm()),xa.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pd;function Lm(){if(pd)return Tt;pd=1;var o=Fa(),s=Nm();function u(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var p=new Set,c={};function f(e,t){h(e,t),h(e+"Capture",t)}function h(e,t){for(c[e]=t,e=0;e<t.length;e++)p.add(t[e])}var w=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),j=Object.prototype.hasOwnProperty,v=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,F={},M={};function b(e){return j.call(M,e)?!0:j.call(F,e)?!1:v.test(e)?M[e]=!0:(F[e]=!0,!1)}function D(e,t,n,i){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function z(e,t,n,i){if(t===null||typeof t>"u"||D(e,t,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function B(e,t,n,i,l,a,d){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=i,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=d}var U={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){U[e]=new B(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];U[t]=new B(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){U[e]=new B(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){U[e]=new B(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){U[e]=new B(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){U[e]=new B(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){U[e]=new B(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){U[e]=new B(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){U[e]=new B(e,5,!1,e.toLowerCase(),null,!1,!1)});var re=/[\-:]([a-z])/g;function x(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(re,x);U[t]=new B(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(re,x);U[t]=new B(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(re,x);U[t]=new B(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){U[e]=new B(e,1,!1,e.toLowerCase(),null,!1,!1)}),U.xlinkHref=new B("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){U[e]=new B(e,1,!1,e.toLowerCase(),null,!0,!0)});function q(e,t,n,i){var l=U.hasOwnProperty(t)?U[t]:null;(l!==null?l.type!==0:i||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(z(t,n,l,i)&&(n=null),i||l===null?b(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,i=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,i?e.setAttributeNS(i,t,n):e.setAttribute(t,n))))}var I=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),R=Symbol.for("react.portal"),g=Symbol.for("react.fragment"),m=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),P=Symbol.for("react.provider"),ee=Symbol.for("react.context"),J=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),oe=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),se=Symbol.for("react.offscreen"),T=Symbol.iterator;function $(e){return e===null||typeof e!="object"?null:(e=T&&e[T]||e["@@iterator"],typeof e=="function"?e:null)}var Y=Object.assign,S;function Q(e){if(S===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);S=t&&t[1]||""}return`
`+S+e}var ye=!1;function le(e,t){if(!e||ye)return"";ye=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(W){var i=W}Reflect.construct(e,[],t)}else{try{t.call()}catch(W){i=W}e.call(t.prototype)}else{try{throw Error()}catch(W){i=W}e()}}catch(W){if(W&&i&&typeof W.stack=="string"){for(var l=W.stack.split(`
`),a=i.stack.split(`
`),d=l.length-1,y=a.length-1;1<=d&&0<=y&&l[d]!==a[y];)y--;for(;1<=d&&0<=y;d--,y--)if(l[d]!==a[y]){if(d!==1||y!==1)do if(d--,y--,0>y||l[d]!==a[y]){var C=`
`+l[d].replace(" at new "," at ");return e.displayName&&C.includes("<anonymous>")&&(C=C.replace("<anonymous>",e.displayName)),C}while(1<=d&&0<=y);break}}}finally{ye=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Q(e):""}function ue(e){switch(e.tag){case 5:return Q(e.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return e=le(e.type,!1),e;case 11:return e=le(e.type.render,!1),e;case 1:return e=le(e.type,!0),e;default:return""}}function Se(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case g:return"Fragment";case R:return"Portal";case k:return"Profiler";case m:return"StrictMode";case H:return"Suspense";case oe:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ee:return(e.displayName||"Context")+".Consumer";case P:return(e._context.displayName||"Context")+".Provider";case J:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ae:return t=e.displayName||null,t!==null?t:Se(e.type)||"Memo";case de:t=e._payload,e=e._init;try{return Se(e(t))}catch{}}return null}function Me(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(t);case 8:return t===m?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Z(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function je(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Te(e){var t=je(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(d){i=""+d,a.call(this,d)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(d){i=""+d},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Xt(e){e._valueTracker||(e._valueTracker=Te(e))}function yn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=je(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function ur(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function cr(e,t){var n=t.checked;return Y({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Jt(e,t){var n=t.defaultValue==null?"":t.defaultValue,i=t.checked!=null?t.checked:t.defaultChecked;n=Z(t.value!=null?t.value:n),e._wrapperState={initialChecked:i,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function In(e,t){t=t.checked,t!=null&&q(e,"checked",t,!1)}function bn(e,t){In(e,t);var n=Z(t.value),i=t.type;if(n!=null)i==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(i==="submit"||i==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?nt(e,t.type,n):t.hasOwnProperty("defaultValue")&&nt(e,t.type,Z(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function dr(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var i=t.type;if(!(i!=="submit"&&i!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function nt(e,t,n){(t!=="number"||ur(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var en=Array.isArray;function tn(e,t,n,i){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&i&&(e[n].defaultSelected=!0)}else{for(n=""+Z(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,i&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Bt(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(u(91));return Y({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function fr(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(u(92));if(en(n)){if(1<n.length)throw Error(u(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Z(n)}}function pr(e,t){var n=Z(t.value),i=Z(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),i!=null&&(e.defaultValue=""+i)}function mr(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ar(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Pr(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ar(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var kn,pi=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,i,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,i,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(kn=kn||document.createElement("div"),kn.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=kn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function nn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var hr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},zl=["Webkit","ms","Moz","O"];Object.keys(hr).forEach(function(e){zl.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),hr[t]=hr[e]})});function mi(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||hr.hasOwnProperty(e)&&hr[e]?(""+t).trim():t+"px"}function hi(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var i=n.indexOf("--")===0,l=mi(n,t[n],i);n==="float"&&(n="cssFloat"),i?e.setProperty(n,l):e[n]=l}}var rn=Y({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Or(e,t){if(t){if(rn[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(u(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(u(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(u(61))}if(t.style!=null&&typeof t.style!="object")throw Error(u(62))}}function wo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var jo=null;function Co(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gr=null,Lt=null,on=null;function xr(e){if(e=Qo(e)){if(typeof gr!="function")throw Error(u(280));var t=e.stateNode;t&&(t=Ri(t),gr(e.stateNode,e.type,t))}}function zn(e){Lt?on?on.push(e):on=[e]:Lt=e}function gi(){if(Lt){var e=Lt,t=on;if(on=Lt=null,xr(e),t)for(e=0;e<t.length;e++)xr(t[e])}}function xi(e,t){return e(t)}function yi(){}var So=!1;function Fo(e,t,n){if(So)return e(t,n);So=!0;try{return xi(e,t,n)}finally{So=!1,(Lt!==null||on!==null)&&(yi(),gi())}}function Wn(e,t){var n=e.stateNode;if(n===null)return null;var i=Ri(n);if(i===null)return null;n=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,t,typeof n));return n}var bi=!1;if(w)try{var yr={};Object.defineProperty(yr,"passive",{get:function(){bi=!0}}),window.addEventListener("test",yr,yr),window.removeEventListener("test",yr,yr)}catch{bi=!1}function ki(e,t,n,i,l,a,d,y,C){var W=Array.prototype.slice.call(arguments,3);try{t.apply(n,W)}catch(X){this.onError(X)}}var ln=!1,Ur=null,sn=!1,xt=null,Wl={onError:function(e){ln=!0,Ur=e}};function Bl(e,t,n,i,l,a,d,y,C){ln=!1,Ur=null,ki.apply(Wl,arguments)}function Rl(e,t,n,i,l,a,d,y,C){if(Bl.apply(this,arguments),ln){if(ln){var W=Ur;ln=!1,Ur=null}else throw Error(u(198));sn||(sn=!0,xt=W)}}function L(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ne(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function pe(e){if(L(e)!==e)throw Error(u(188))}function we(e){var t=e.alternate;if(!t){if(t=L(e),t===null)throw Error(u(188));return t!==e?null:e}for(var n=e,i=t;;){var l=n.return;if(l===null)break;var a=l.alternate;if(a===null){if(i=l.return,i!==null){n=i;continue}break}if(l.child===a.child){for(a=l.child;a;){if(a===n)return pe(l),e;if(a===i)return pe(l),t;a=a.sibling}throw Error(u(188))}if(n.return!==i.return)n=l,i=a;else{for(var d=!1,y=l.child;y;){if(y===n){d=!0,n=l,i=a;break}if(y===i){d=!0,i=l,n=a;break}y=y.sibling}if(!d){for(y=a.child;y;){if(y===n){d=!0,n=a,i=l;break}if(y===i){d=!0,i=a,n=l;break}y=y.sibling}if(!d)throw Error(u(189))}}if(n.alternate!==i)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:t}function We(e){return e=we(e),e!==null?Ee(e):null}function Ee(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ee(e);if(t!==null)return t;e=e.sibling}return null}var ve=s.unstable_scheduleCallback,Ge=s.unstable_cancelCallback,Ze=s.unstable_shouldYield,an=s.unstable_requestPaint,Ae=s.unstable_now,Eo=s.unstable_getCurrentPriorityLevel,Bn=s.unstable_ImmediatePriority,vn=s.unstable_UserBlockingPriority,un=s.unstable_NormalPriority,wn=s.unstable_LowPriority,jn=s.unstable_IdlePriority,ce=null,Ie=null;function Fe(e){if(Ie&&typeof Ie.onCommitFiberRoot=="function")try{Ie.onCommitFiberRoot(ce,e,void 0,(e.current.flags&128)===128)}catch{}}var Ne=Math.clz32?Math.clz32:ut,Ve=Math.log,Re=Math.LN2;function ut(e){return e>>>=0,e===0?32:31-(Ve(e)/Re|0)|0}var ze=64,wt=4194304;function yt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function cn(e,t){var n=e.pendingLanes;if(n===0)return 0;var i=0,l=e.suspendedLanes,a=e.pingedLanes,d=n&268435455;if(d!==0){var y=d&~l;y!==0?i=yt(y):(a&=d,a!==0&&(i=yt(a)))}else d=n&~l,d!==0?i=yt(d):a!==0&&(i=yt(a));if(i===0)return 0;if(t!==0&&t!==i&&(t&l)===0&&(l=i&-i,a=t&-t,l>=a||l===16&&(a&4194240)!==0))return t;if((i&4)!==0&&(i|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=i;0<t;)n=31-Ne(t),l=1<<n,i|=e[n],t&=~l;return i}function dn(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function jt(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,l=e.expirationTimes,a=e.pendingLanes;0<a;){var d=31-Ne(a),y=1<<d,C=l[d];C===-1?((y&n)===0||(y&i)!==0)&&(l[d]=dn(y,t)):C<=t&&(e.expiredLanes|=y),a&=~y}}function ft(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Rn(){var e=ze;return ze<<=1,(ze&4194240)===0&&(ze=64),e}function Cn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function br(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ne(t),e[t]=n}function vi(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var i=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Ne(n),a=1<<l;t[l]=0,i[l]=-1,e[l]=-1,n&=~a}}function $r(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Ne(n),l=1<<i;l&t|e[i]&t&&(e[i]|=t),n&=~l}}var Pe=0;function Aa(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Pa,Dl,Oa,Ua,$a,Al=!1,wi=[],Dn=null,An=null,Pn=null,Mo=new Map,To=new Map,On=[],qf="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Qa(e,t){switch(e){case"focusin":case"focusout":Dn=null;break;case"dragenter":case"dragleave":An=null;break;case"mouseover":case"mouseout":Pn=null;break;case"pointerover":case"pointerout":Mo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":To.delete(t.pointerId)}}function No(e,t,n,i,l,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[l]},t!==null&&(t=Qo(t),t!==null&&Dl(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Gf(e,t,n,i,l){switch(t){case"focusin":return Dn=No(Dn,e,t,n,i,l),!0;case"dragenter":return An=No(An,e,t,n,i,l),!0;case"mouseover":return Pn=No(Pn,e,t,n,i,l),!0;case"pointerover":var a=l.pointerId;return Mo.set(a,No(Mo.get(a)||null,e,t,n,i,l)),!0;case"gotpointercapture":return a=l.pointerId,To.set(a,No(To.get(a)||null,e,t,n,i,l)),!0}return!1}function Ha(e){var t=kr(e.target);if(t!==null){var n=L(t);if(n!==null){if(t=n.tag,t===13){if(t=ne(n),t!==null){e.blockedOn=t,$a(e.priority,function(){Oa(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ji(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ol(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);jo=i,n.target.dispatchEvent(i),jo=null}else return t=Qo(n),t!==null&&Dl(t),e.blockedOn=n,!1;t.shift()}return!0}function qa(e,t,n){ji(e)&&n.delete(t)}function Vf(){Al=!1,Dn!==null&&ji(Dn)&&(Dn=null),An!==null&&ji(An)&&(An=null),Pn!==null&&ji(Pn)&&(Pn=null),Mo.forEach(qa),To.forEach(qa)}function Lo(e,t){e.blockedOn===t&&(e.blockedOn=null,Al||(Al=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,Vf)))}function _o(e){function t(l){return Lo(l,e)}if(0<wi.length){Lo(wi[0],e);for(var n=1;n<wi.length;n++){var i=wi[n];i.blockedOn===e&&(i.blockedOn=null)}}for(Dn!==null&&Lo(Dn,e),An!==null&&Lo(An,e),Pn!==null&&Lo(Pn,e),Mo.forEach(t),To.forEach(t),n=0;n<On.length;n++)i=On[n],i.blockedOn===e&&(i.blockedOn=null);for(;0<On.length&&(n=On[0],n.blockedOn===null);)Ha(n),n.blockedOn===null&&On.shift()}var Qr=I.ReactCurrentBatchConfig,Ci=!0;function Yf(e,t,n,i){var l=Pe,a=Qr.transition;Qr.transition=null;try{Pe=1,Pl(e,t,n,i)}finally{Pe=l,Qr.transition=a}}function Zf(e,t,n,i){var l=Pe,a=Qr.transition;Qr.transition=null;try{Pe=4,Pl(e,t,n,i)}finally{Pe=l,Qr.transition=a}}function Pl(e,t,n,i){if(Ci){var l=Ol(e,t,n,i);if(l===null)os(e,t,i,Si,n),Qa(e,i);else if(Gf(l,e,t,n,i))i.stopPropagation();else if(Qa(e,i),t&4&&-1<qf.indexOf(e)){for(;l!==null;){var a=Qo(l);if(a!==null&&Pa(a),a=Ol(e,t,n,i),a===null&&os(e,t,i,Si,n),a===l)break;l=a}l!==null&&i.stopPropagation()}else os(e,t,i,null,n)}}var Si=null;function Ol(e,t,n,i){if(Si=null,e=Co(i),e=kr(e),e!==null)if(t=L(e),t===null)e=null;else if(n=t.tag,n===13){if(e=ne(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Si=e,null}function Ga(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Eo()){case Bn:return 1;case vn:return 4;case un:case wn:return 16;case jn:return 536870912;default:return 16}default:return 16}}var Un=null,Ul=null,Fi=null;function Va(){if(Fi)return Fi;var e,t=Ul,n=t.length,i,l="value"in Un?Un.value:Un.textContent,a=l.length;for(e=0;e<n&&t[e]===l[e];e++);var d=n-e;for(i=1;i<=d&&t[n-i]===l[a-i];i++);return Fi=l.slice(e,1<i?1-i:void 0)}function Ei(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Mi(){return!0}function Ya(){return!1}function _t(e){function t(n,i,l,a,d){this._reactName=n,this._targetInst=l,this.type=i,this.nativeEvent=a,this.target=d,this.currentTarget=null;for(var y in e)e.hasOwnProperty(y)&&(n=e[y],this[y]=n?n(a):a[y]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Mi:Ya,this.isPropagationStopped=Ya,this}return Y(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Mi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Mi)},persist:function(){},isPersistent:Mi}),t}var Hr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$l=_t(Hr),Io=Y({},Hr,{view:0,detail:0}),Kf=_t(Io),Ql,Hl,zo,Ti=Y({},Io,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==zo&&(zo&&e.type==="mousemove"?(Ql=e.screenX-zo.screenX,Hl=e.screenY-zo.screenY):Hl=Ql=0,zo=e),Ql)},movementY:function(e){return"movementY"in e?e.movementY:Hl}}),Za=_t(Ti),Xf=Y({},Ti,{dataTransfer:0}),Jf=_t(Xf),ep=Y({},Io,{relatedTarget:0}),ql=_t(ep),tp=Y({},Hr,{animationName:0,elapsedTime:0,pseudoElement:0}),np=_t(tp),rp=Y({},Hr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),op=_t(rp),ip=Y({},Hr,{data:0}),Ka=_t(ip),lp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ap={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function up(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ap[e])?!!t[e]:!1}function Gl(){return up}var cp=Y({},Io,{key:function(e){if(e.key){var t=lp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ei(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?sp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gl,charCode:function(e){return e.type==="keypress"?Ei(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ei(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),dp=_t(cp),fp=Y({},Ti,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xa=_t(fp),pp=Y({},Io,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gl}),mp=_t(pp),hp=Y({},Hr,{propertyName:0,elapsedTime:0,pseudoElement:0}),gp=_t(hp),xp=Y({},Ti,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),yp=_t(xp),bp=[9,13,27,32],Vl=w&&"CompositionEvent"in window,Wo=null;w&&"documentMode"in document&&(Wo=document.documentMode);var kp=w&&"TextEvent"in window&&!Wo,Ja=w&&(!Vl||Wo&&8<Wo&&11>=Wo),eu=" ",tu=!1;function nu(e,t){switch(e){case"keyup":return bp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ru(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var qr=!1;function vp(e,t){switch(e){case"compositionend":return ru(t);case"keypress":return t.which!==32?null:(tu=!0,eu);case"textInput":return e=t.data,e===eu&&tu?null:e;default:return null}}function wp(e,t){if(qr)return e==="compositionend"||!Vl&&nu(e,t)?(e=Va(),Fi=Ul=Un=null,qr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ja&&t.locale!=="ko"?null:t.data;default:return null}}var jp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ou(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!jp[e.type]:t==="textarea"}function iu(e,t,n,i){zn(i),t=zi(t,"onChange"),0<t.length&&(n=new $l("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Bo=null,Ro=null;function Cp(e){ju(e,0)}function Ni(e){var t=Kr(e);if(yn(t))return e}function Sp(e,t){if(e==="change")return t}var lu=!1;if(w){var Yl;if(w){var Zl="oninput"in document;if(!Zl){var su=document.createElement("div");su.setAttribute("oninput","return;"),Zl=typeof su.oninput=="function"}Yl=Zl}else Yl=!1;lu=Yl&&(!document.documentMode||9<document.documentMode)}function au(){Bo&&(Bo.detachEvent("onpropertychange",uu),Ro=Bo=null)}function uu(e){if(e.propertyName==="value"&&Ni(Ro)){var t=[];iu(t,Ro,e,Co(e)),Fo(Cp,t)}}function Fp(e,t,n){e==="focusin"?(au(),Bo=t,Ro=n,Bo.attachEvent("onpropertychange",uu)):e==="focusout"&&au()}function Ep(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ni(Ro)}function Mp(e,t){if(e==="click")return Ni(t)}function Tp(e,t){if(e==="input"||e==="change")return Ni(t)}function Np(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Qt=typeof Object.is=="function"?Object.is:Np;function Do(e,t){if(Qt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var l=n[i];if(!j.call(t,l)||!Qt(e[l],t[l]))return!1}return!0}function cu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function du(e,t){var n=cu(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=cu(n)}}function fu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?fu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function pu(){for(var e=window,t=ur();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ur(e.document)}return t}function Kl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Lp(e){var t=pu(),n=e.focusedElem,i=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&fu(n.ownerDocument.documentElement,n)){if(i!==null&&Kl(n)){if(t=i.start,e=i.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,a=Math.min(i.start,l);i=i.end===void 0?a:Math.min(i.end,l),!e.extend&&a>i&&(l=i,i=a,a=l),l=du(n,a);var d=du(n,i);l&&d&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==d.node||e.focusOffset!==d.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),a>i?(e.addRange(t),e.extend(d.node,d.offset)):(t.setEnd(d.node,d.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var _p=w&&"documentMode"in document&&11>=document.documentMode,Gr=null,Xl=null,Ao=null,Jl=!1;function mu(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Jl||Gr==null||Gr!==ur(i)||(i=Gr,"selectionStart"in i&&Kl(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ao&&Do(Ao,i)||(Ao=i,i=zi(Xl,"onSelect"),0<i.length&&(t=new $l("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Gr)))}function Li(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Vr={animationend:Li("Animation","AnimationEnd"),animationiteration:Li("Animation","AnimationIteration"),animationstart:Li("Animation","AnimationStart"),transitionend:Li("Transition","TransitionEnd")},es={},hu={};w&&(hu=document.createElement("div").style,"AnimationEvent"in window||(delete Vr.animationend.animation,delete Vr.animationiteration.animation,delete Vr.animationstart.animation),"TransitionEvent"in window||delete Vr.transitionend.transition);function _i(e){if(es[e])return es[e];if(!Vr[e])return e;var t=Vr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in hu)return es[e]=t[n];return e}var gu=_i("animationend"),xu=_i("animationiteration"),yu=_i("animationstart"),bu=_i("transitionend"),ku=new Map,vu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function $n(e,t){ku.set(e,t),f(t,[e])}for(var ts=0;ts<vu.length;ts++){var ns=vu[ts],Ip=ns.toLowerCase(),zp=ns[0].toUpperCase()+ns.slice(1);$n(Ip,"on"+zp)}$n(gu,"onAnimationEnd"),$n(xu,"onAnimationIteration"),$n(yu,"onAnimationStart"),$n("dblclick","onDoubleClick"),$n("focusin","onFocus"),$n("focusout","onBlur"),$n(bu,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Po="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wp=new Set("cancel close invalid load scroll toggle".split(" ").concat(Po));function wu(e,t,n){var i=e.type||"unknown-event";e.currentTarget=n,Rl(i,t,void 0,e),e.currentTarget=null}function ju(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],l=i.event;i=i.listeners;e:{var a=void 0;if(t)for(var d=i.length-1;0<=d;d--){var y=i[d],C=y.instance,W=y.currentTarget;if(y=y.listener,C!==a&&l.isPropagationStopped())break e;wu(l,y,W),a=C}else for(d=0;d<i.length;d++){if(y=i[d],C=y.instance,W=y.currentTarget,y=y.listener,C!==a&&l.isPropagationStopped())break e;wu(l,y,W),a=C}}}if(sn)throw e=xt,sn=!1,xt=null,e}function Ue(e,t){var n=t[cs];n===void 0&&(n=t[cs]=new Set);var i=e+"__bubble";n.has(i)||(Cu(t,e,2,!1),n.add(i))}function rs(e,t,n){var i=0;t&&(i|=4),Cu(n,e,i,t)}var Ii="_reactListening"+Math.random().toString(36).slice(2);function Oo(e){if(!e[Ii]){e[Ii]=!0,p.forEach(function(n){n!=="selectionchange"&&(Wp.has(n)||rs(n,!1,e),rs(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ii]||(t[Ii]=!0,rs("selectionchange",!1,t))}}function Cu(e,t,n,i){switch(Ga(t)){case 1:var l=Yf;break;case 4:l=Zf;break;default:l=Pl}n=l.bind(null,t,n,e),l=void 0,!bi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),i?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function os(e,t,n,i,l){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)e:for(;;){if(i===null)return;var d=i.tag;if(d===3||d===4){var y=i.stateNode.containerInfo;if(y===l||y.nodeType===8&&y.parentNode===l)break;if(d===4)for(d=i.return;d!==null;){var C=d.tag;if((C===3||C===4)&&(C=d.stateNode.containerInfo,C===l||C.nodeType===8&&C.parentNode===l))return;d=d.return}for(;y!==null;){if(d=kr(y),d===null)return;if(C=d.tag,C===5||C===6){i=a=d;continue e}y=y.parentNode}}i=i.return}Fo(function(){var W=a,X=Co(n),te=[];e:{var K=ku.get(e);if(K!==void 0){var fe=$l,he=e;switch(e){case"keypress":if(Ei(n)===0)break e;case"keydown":case"keyup":fe=dp;break;case"focusin":he="focus",fe=ql;break;case"focusout":he="blur",fe=ql;break;case"beforeblur":case"afterblur":fe=ql;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":fe=Za;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":fe=Jf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":fe=mp;break;case gu:case xu:case yu:fe=np;break;case bu:fe=gp;break;case"scroll":fe=Kf;break;case"wheel":fe=yp;break;case"copy":case"cut":case"paste":fe=op;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":fe=Xa}var ge=(t&4)!==0,Ke=!ge&&e==="scroll",N=ge?K!==null?K+"Capture":null:K;ge=[];for(var E=W,_;E!==null;){_=E;var ie=_.stateNode;if(_.tag===5&&ie!==null&&(_=ie,N!==null&&(ie=Wn(E,N),ie!=null&&ge.push(Uo(E,ie,_)))),Ke)break;E=E.return}0<ge.length&&(K=new fe(K,he,null,n,X),te.push({event:K,listeners:ge}))}}if((t&7)===0){e:{if(K=e==="mouseover"||e==="pointerover",fe=e==="mouseout"||e==="pointerout",K&&n!==jo&&(he=n.relatedTarget||n.fromElement)&&(kr(he)||he[Sn]))break e;if((fe||K)&&(K=X.window===X?X:(K=X.ownerDocument)?K.defaultView||K.parentWindow:window,fe?(he=n.relatedTarget||n.toElement,fe=W,he=he?kr(he):null,he!==null&&(Ke=L(he),he!==Ke||he.tag!==5&&he.tag!==6)&&(he=null)):(fe=null,he=W),fe!==he)){if(ge=Za,ie="onMouseLeave",N="onMouseEnter",E="mouse",(e==="pointerout"||e==="pointerover")&&(ge=Xa,ie="onPointerLeave",N="onPointerEnter",E="pointer"),Ke=fe==null?K:Kr(fe),_=he==null?K:Kr(he),K=new ge(ie,E+"leave",fe,n,X),K.target=Ke,K.relatedTarget=_,ie=null,kr(X)===W&&(ge=new ge(N,E+"enter",he,n,X),ge.target=_,ge.relatedTarget=Ke,ie=ge),Ke=ie,fe&&he)t:{for(ge=fe,N=he,E=0,_=ge;_;_=Yr(_))E++;for(_=0,ie=N;ie;ie=Yr(ie))_++;for(;0<E-_;)ge=Yr(ge),E--;for(;0<_-E;)N=Yr(N),_--;for(;E--;){if(ge===N||N!==null&&ge===N.alternate)break t;ge=Yr(ge),N=Yr(N)}ge=null}else ge=null;fe!==null&&Su(te,K,fe,ge,!1),he!==null&&Ke!==null&&Su(te,Ke,he,ge,!0)}}e:{if(K=W?Kr(W):window,fe=K.nodeName&&K.nodeName.toLowerCase(),fe==="select"||fe==="input"&&K.type==="file")var xe=Sp;else if(ou(K))if(lu)xe=Tp;else{xe=Ep;var be=Fp}else(fe=K.nodeName)&&fe.toLowerCase()==="input"&&(K.type==="checkbox"||K.type==="radio")&&(xe=Mp);if(xe&&(xe=xe(e,W))){iu(te,xe,n,X);break e}be&&be(e,K,W),e==="focusout"&&(be=K._wrapperState)&&be.controlled&&K.type==="number"&&nt(K,"number",K.value)}switch(be=W?Kr(W):window,e){case"focusin":(ou(be)||be.contentEditable==="true")&&(Gr=be,Xl=W,Ao=null);break;case"focusout":Ao=Xl=Gr=null;break;case"mousedown":Jl=!0;break;case"contextmenu":case"mouseup":case"dragend":Jl=!1,mu(te,n,X);break;case"selectionchange":if(_p)break;case"keydown":case"keyup":mu(te,n,X)}var ke;if(Vl)e:{switch(e){case"compositionstart":var Ce="onCompositionStart";break e;case"compositionend":Ce="onCompositionEnd";break e;case"compositionupdate":Ce="onCompositionUpdate";break e}Ce=void 0}else qr?nu(e,n)&&(Ce="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(Ce="onCompositionStart");Ce&&(Ja&&n.locale!=="ko"&&(qr||Ce!=="onCompositionStart"?Ce==="onCompositionEnd"&&qr&&(ke=Va()):(Un=X,Ul="value"in Un?Un.value:Un.textContent,qr=!0)),be=zi(W,Ce),0<be.length&&(Ce=new Ka(Ce,e,null,n,X),te.push({event:Ce,listeners:be}),ke?Ce.data=ke:(ke=ru(n),ke!==null&&(Ce.data=ke)))),(ke=kp?vp(e,n):wp(e,n))&&(W=zi(W,"onBeforeInput"),0<W.length&&(X=new Ka("onBeforeInput","beforeinput",null,n,X),te.push({event:X,listeners:W}),X.data=ke))}ju(te,t)})}function Uo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function zi(e,t){for(var n=t+"Capture",i=[];e!==null;){var l=e,a=l.stateNode;l.tag===5&&a!==null&&(l=a,a=Wn(e,n),a!=null&&i.unshift(Uo(e,a,l)),a=Wn(e,t),a!=null&&i.push(Uo(e,a,l))),e=e.return}return i}function Yr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Su(e,t,n,i,l){for(var a=t._reactName,d=[];n!==null&&n!==i;){var y=n,C=y.alternate,W=y.stateNode;if(C!==null&&C===i)break;y.tag===5&&W!==null&&(y=W,l?(C=Wn(n,a),C!=null&&d.unshift(Uo(n,C,y))):l||(C=Wn(n,a),C!=null&&d.push(Uo(n,C,y)))),n=n.return}d.length!==0&&e.push({event:t,listeners:d})}var Bp=/\r\n?/g,Rp=/\u0000|\uFFFD/g;function Fu(e){return(typeof e=="string"?e:""+e).replace(Bp,`
`).replace(Rp,"")}function Wi(e,t,n){if(t=Fu(t),Fu(e)!==t&&n)throw Error(u(425))}function Bi(){}var is=null,ls=null;function ss(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var as=typeof setTimeout=="function"?setTimeout:void 0,Dp=typeof clearTimeout=="function"?clearTimeout:void 0,Eu=typeof Promise=="function"?Promise:void 0,Ap=typeof queueMicrotask=="function"?queueMicrotask:typeof Eu<"u"?function(e){return Eu.resolve(null).then(e).catch(Pp)}:as;function Pp(e){setTimeout(function(){throw e})}function us(e,t){var n=t,i=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(i===0){e.removeChild(l),_o(t);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=l}while(n);_o(t)}function Qn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Mu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Zr=Math.random().toString(36).slice(2),fn="__reactFiber$"+Zr,$o="__reactProps$"+Zr,Sn="__reactContainer$"+Zr,cs="__reactEvents$"+Zr,Op="__reactListeners$"+Zr,Up="__reactHandles$"+Zr;function kr(e){var t=e[fn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Sn]||n[fn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Mu(e);e!==null;){if(n=e[fn])return n;e=Mu(e)}return t}e=n,n=e.parentNode}return null}function Qo(e){return e=e[fn]||e[Sn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Kr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(u(33))}function Ri(e){return e[$o]||null}var ds=[],Xr=-1;function Hn(e){return{current:e}}function $e(e){0>Xr||(e.current=ds[Xr],ds[Xr]=null,Xr--)}function Oe(e,t){Xr++,ds[Xr]=e.current,e.current=t}var qn={},pt=Hn(qn),Ct=Hn(!1),vr=qn;function Jr(e,t){var n=e.type.contextTypes;if(!n)return qn;var i=e.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===t)return i.__reactInternalMemoizedMaskedChildContext;var l={},a;for(a in n)l[a]=t[a];return i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function St(e){return e=e.childContextTypes,e!=null}function Di(){$e(Ct),$e(pt)}function Tu(e,t,n){if(pt.current!==qn)throw Error(u(168));Oe(pt,t),Oe(Ct,n)}function Nu(e,t,n){var i=e.stateNode;if(t=t.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var l in i)if(!(l in t))throw Error(u(108,Me(e)||"Unknown",l));return Y({},n,i)}function Ai(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||qn,vr=pt.current,Oe(pt,e),Oe(Ct,Ct.current),!0}function Lu(e,t,n){var i=e.stateNode;if(!i)throw Error(u(169));n?(e=Nu(e,t,vr),i.__reactInternalMemoizedMergedChildContext=e,$e(Ct),$e(pt),Oe(pt,e)):$e(Ct),Oe(Ct,n)}var Fn=null,Pi=!1,fs=!1;function _u(e){Fn===null?Fn=[e]:Fn.push(e)}function $p(e){Pi=!0,_u(e)}function Gn(){if(!fs&&Fn!==null){fs=!0;var e=0,t=Pe;try{var n=Fn;for(Pe=1;e<n.length;e++){var i=n[e];do i=i(!0);while(i!==null)}Fn=null,Pi=!1}catch(l){throw Fn!==null&&(Fn=Fn.slice(e+1)),ve(Bn,Gn),l}finally{Pe=t,fs=!1}}return null}var eo=[],to=0,Oi=null,Ui=0,Rt=[],Dt=0,wr=null,En=1,Mn="";function jr(e,t){eo[to++]=Ui,eo[to++]=Oi,Oi=e,Ui=t}function Iu(e,t,n){Rt[Dt++]=En,Rt[Dt++]=Mn,Rt[Dt++]=wr,wr=e;var i=En;e=Mn;var l=32-Ne(i)-1;i&=~(1<<l),n+=1;var a=32-Ne(t)+l;if(30<a){var d=l-l%5;a=(i&(1<<d)-1).toString(32),i>>=d,l-=d,En=1<<32-Ne(t)+l|n<<l|i,Mn=a+e}else En=1<<a|n<<l|i,Mn=e}function ps(e){e.return!==null&&(jr(e,1),Iu(e,1,0))}function ms(e){for(;e===Oi;)Oi=eo[--to],eo[to]=null,Ui=eo[--to],eo[to]=null;for(;e===wr;)wr=Rt[--Dt],Rt[Dt]=null,Mn=Rt[--Dt],Rt[Dt]=null,En=Rt[--Dt],Rt[Dt]=null}var It=null,zt=null,Qe=!1,Ht=null;function zu(e,t){var n=Ut(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Wu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,It=e,zt=Qn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,It=e,zt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=wr!==null?{id:En,overflow:Mn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ut(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,It=e,zt=null,!0):!1;default:return!1}}function hs(e){return(e.mode&1)!==0&&(e.flags&128)===0}function gs(e){if(Qe){var t=zt;if(t){var n=t;if(!Wu(e,t)){if(hs(e))throw Error(u(418));t=Qn(n.nextSibling);var i=It;t&&Wu(e,t)?zu(i,n):(e.flags=e.flags&-4097|2,Qe=!1,It=e)}}else{if(hs(e))throw Error(u(418));e.flags=e.flags&-4097|2,Qe=!1,It=e}}}function Bu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;It=e}function $i(e){if(e!==It)return!1;if(!Qe)return Bu(e),Qe=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ss(e.type,e.memoizedProps)),t&&(t=zt)){if(hs(e))throw Ru(),Error(u(418));for(;t;)zu(e,t),t=Qn(t.nextSibling)}if(Bu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){zt=Qn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}zt=null}}else zt=It?Qn(e.stateNode.nextSibling):null;return!0}function Ru(){for(var e=zt;e;)e=Qn(e.nextSibling)}function no(){zt=It=null,Qe=!1}function xs(e){Ht===null?Ht=[e]:Ht.push(e)}var Qp=I.ReactCurrentBatchConfig;function Ho(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(u(309));var i=n.stateNode}if(!i)throw Error(u(147,e));var l=i,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(d){var y=l.refs;d===null?delete y[a]:y[a]=d},t._stringRef=a,t)}if(typeof e!="string")throw Error(u(284));if(!n._owner)throw Error(u(290,e))}return e}function Qi(e,t){throw e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Du(e){var t=e._init;return t(e._payload)}function Au(e){function t(N,E){if(e){var _=N.deletions;_===null?(N.deletions=[E],N.flags|=16):_.push(E)}}function n(N,E){if(!e)return null;for(;E!==null;)t(N,E),E=E.sibling;return null}function i(N,E){for(N=new Map;E!==null;)E.key!==null?N.set(E.key,E):N.set(E.index,E),E=E.sibling;return N}function l(N,E){return N=tr(N,E),N.index=0,N.sibling=null,N}function a(N,E,_){return N.index=_,e?(_=N.alternate,_!==null?(_=_.index,_<E?(N.flags|=2,E):_):(N.flags|=2,E)):(N.flags|=1048576,E)}function d(N){return e&&N.alternate===null&&(N.flags|=2),N}function y(N,E,_,ie){return E===null||E.tag!==6?(E=aa(_,N.mode,ie),E.return=N,E):(E=l(E,_),E.return=N,E)}function C(N,E,_,ie){var xe=_.type;return xe===g?X(N,E,_.props.children,ie,_.key):E!==null&&(E.elementType===xe||typeof xe=="object"&&xe!==null&&xe.$$typeof===de&&Du(xe)===E.type)?(ie=l(E,_.props),ie.ref=Ho(N,E,_),ie.return=N,ie):(ie=ml(_.type,_.key,_.props,null,N.mode,ie),ie.ref=Ho(N,E,_),ie.return=N,ie)}function W(N,E,_,ie){return E===null||E.tag!==4||E.stateNode.containerInfo!==_.containerInfo||E.stateNode.implementation!==_.implementation?(E=ua(_,N.mode,ie),E.return=N,E):(E=l(E,_.children||[]),E.return=N,E)}function X(N,E,_,ie,xe){return E===null||E.tag!==7?(E=Lr(_,N.mode,ie,xe),E.return=N,E):(E=l(E,_),E.return=N,E)}function te(N,E,_){if(typeof E=="string"&&E!==""||typeof E=="number")return E=aa(""+E,N.mode,_),E.return=N,E;if(typeof E=="object"&&E!==null){switch(E.$$typeof){case O:return _=ml(E.type,E.key,E.props,null,N.mode,_),_.ref=Ho(N,null,E),_.return=N,_;case R:return E=ua(E,N.mode,_),E.return=N,E;case de:var ie=E._init;return te(N,ie(E._payload),_)}if(en(E)||$(E))return E=Lr(E,N.mode,_,null),E.return=N,E;Qi(N,E)}return null}function K(N,E,_,ie){var xe=E!==null?E.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return xe!==null?null:y(N,E,""+_,ie);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case O:return _.key===xe?C(N,E,_,ie):null;case R:return _.key===xe?W(N,E,_,ie):null;case de:return xe=_._init,K(N,E,xe(_._payload),ie)}if(en(_)||$(_))return xe!==null?null:X(N,E,_,ie,null);Qi(N,_)}return null}function fe(N,E,_,ie,xe){if(typeof ie=="string"&&ie!==""||typeof ie=="number")return N=N.get(_)||null,y(E,N,""+ie,xe);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case O:return N=N.get(ie.key===null?_:ie.key)||null,C(E,N,ie,xe);case R:return N=N.get(ie.key===null?_:ie.key)||null,W(E,N,ie,xe);case de:var be=ie._init;return fe(N,E,_,be(ie._payload),xe)}if(en(ie)||$(ie))return N=N.get(_)||null,X(E,N,ie,xe,null);Qi(E,ie)}return null}function he(N,E,_,ie){for(var xe=null,be=null,ke=E,Ce=E=0,st=null;ke!==null&&Ce<_.length;Ce++){ke.index>Ce?(st=ke,ke=null):st=ke.sibling;var De=K(N,ke,_[Ce],ie);if(De===null){ke===null&&(ke=st);break}e&&ke&&De.alternate===null&&t(N,ke),E=a(De,E,Ce),be===null?xe=De:be.sibling=De,be=De,ke=st}if(Ce===_.length)return n(N,ke),Qe&&jr(N,Ce),xe;if(ke===null){for(;Ce<_.length;Ce++)ke=te(N,_[Ce],ie),ke!==null&&(E=a(ke,E,Ce),be===null?xe=ke:be.sibling=ke,be=ke);return Qe&&jr(N,Ce),xe}for(ke=i(N,ke);Ce<_.length;Ce++)st=fe(ke,N,Ce,_[Ce],ie),st!==null&&(e&&st.alternate!==null&&ke.delete(st.key===null?Ce:st.key),E=a(st,E,Ce),be===null?xe=st:be.sibling=st,be=st);return e&&ke.forEach(function(nr){return t(N,nr)}),Qe&&jr(N,Ce),xe}function ge(N,E,_,ie){var xe=$(_);if(typeof xe!="function")throw Error(u(150));if(_=xe.call(_),_==null)throw Error(u(151));for(var be=xe=null,ke=E,Ce=E=0,st=null,De=_.next();ke!==null&&!De.done;Ce++,De=_.next()){ke.index>Ce?(st=ke,ke=null):st=ke.sibling;var nr=K(N,ke,De.value,ie);if(nr===null){ke===null&&(ke=st);break}e&&ke&&nr.alternate===null&&t(N,ke),E=a(nr,E,Ce),be===null?xe=nr:be.sibling=nr,be=nr,ke=st}if(De.done)return n(N,ke),Qe&&jr(N,Ce),xe;if(ke===null){for(;!De.done;Ce++,De=_.next())De=te(N,De.value,ie),De!==null&&(E=a(De,E,Ce),be===null?xe=De:be.sibling=De,be=De);return Qe&&jr(N,Ce),xe}for(ke=i(N,ke);!De.done;Ce++,De=_.next())De=fe(ke,N,Ce,De.value,ie),De!==null&&(e&&De.alternate!==null&&ke.delete(De.key===null?Ce:De.key),E=a(De,E,Ce),be===null?xe=De:be.sibling=De,be=De);return e&&ke.forEach(function(jm){return t(N,jm)}),Qe&&jr(N,Ce),xe}function Ke(N,E,_,ie){if(typeof _=="object"&&_!==null&&_.type===g&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case O:e:{for(var xe=_.key,be=E;be!==null;){if(be.key===xe){if(xe=_.type,xe===g){if(be.tag===7){n(N,be.sibling),E=l(be,_.props.children),E.return=N,N=E;break e}}else if(be.elementType===xe||typeof xe=="object"&&xe!==null&&xe.$$typeof===de&&Du(xe)===be.type){n(N,be.sibling),E=l(be,_.props),E.ref=Ho(N,be,_),E.return=N,N=E;break e}n(N,be);break}else t(N,be);be=be.sibling}_.type===g?(E=Lr(_.props.children,N.mode,ie,_.key),E.return=N,N=E):(ie=ml(_.type,_.key,_.props,null,N.mode,ie),ie.ref=Ho(N,E,_),ie.return=N,N=ie)}return d(N);case R:e:{for(be=_.key;E!==null;){if(E.key===be)if(E.tag===4&&E.stateNode.containerInfo===_.containerInfo&&E.stateNode.implementation===_.implementation){n(N,E.sibling),E=l(E,_.children||[]),E.return=N,N=E;break e}else{n(N,E);break}else t(N,E);E=E.sibling}E=ua(_,N.mode,ie),E.return=N,N=E}return d(N);case de:return be=_._init,Ke(N,E,be(_._payload),ie)}if(en(_))return he(N,E,_,ie);if($(_))return ge(N,E,_,ie);Qi(N,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,E!==null&&E.tag===6?(n(N,E.sibling),E=l(E,_),E.return=N,N=E):(n(N,E),E=aa(_,N.mode,ie),E.return=N,N=E),d(N)):n(N,E)}return Ke}var ro=Au(!0),Pu=Au(!1),Hi=Hn(null),qi=null,oo=null,ys=null;function bs(){ys=oo=qi=null}function ks(e){var t=Hi.current;$e(Hi),e._currentValue=t}function vs(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function io(e,t){qi=e,ys=oo=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ft=!0),e.firstContext=null)}function At(e){var t=e._currentValue;if(ys!==e)if(e={context:e,memoizedValue:t,next:null},oo===null){if(qi===null)throw Error(u(308));oo=e,qi.dependencies={lanes:0,firstContext:e}}else oo=oo.next=e;return t}var Cr=null;function ws(e){Cr===null?Cr=[e]:Cr.push(e)}function Ou(e,t,n,i){var l=t.interleaved;return l===null?(n.next=n,ws(t)):(n.next=l.next,l.next=n),t.interleaved=n,Tn(e,i)}function Tn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Vn=!1;function js(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Uu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Nn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Yn(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Be&2)!==0){var l=i.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),i.pending=t,Tn(e,n)}return l=i.interleaved,l===null?(t.next=t,ws(i)):(t.next=l.next,l.next=t),i.interleaved=t,Tn(e,n)}function Gi(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,$r(e,n)}}function $u(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var l=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var d={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?l=a=d:a=a.next=d,n=n.next}while(n!==null);a===null?l=a=t:a=a.next=t}else l=a=t;n={baseState:i.baseState,firstBaseUpdate:l,lastBaseUpdate:a,shared:i.shared,effects:i.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Vi(e,t,n,i){var l=e.updateQueue;Vn=!1;var a=l.firstBaseUpdate,d=l.lastBaseUpdate,y=l.shared.pending;if(y!==null){l.shared.pending=null;var C=y,W=C.next;C.next=null,d===null?a=W:d.next=W,d=C;var X=e.alternate;X!==null&&(X=X.updateQueue,y=X.lastBaseUpdate,y!==d&&(y===null?X.firstBaseUpdate=W:y.next=W,X.lastBaseUpdate=C))}if(a!==null){var te=l.baseState;d=0,X=W=C=null,y=a;do{var K=y.lane,fe=y.eventTime;if((i&K)===K){X!==null&&(X=X.next={eventTime:fe,lane:0,tag:y.tag,payload:y.payload,callback:y.callback,next:null});e:{var he=e,ge=y;switch(K=t,fe=n,ge.tag){case 1:if(he=ge.payload,typeof he=="function"){te=he.call(fe,te,K);break e}te=he;break e;case 3:he.flags=he.flags&-65537|128;case 0:if(he=ge.payload,K=typeof he=="function"?he.call(fe,te,K):he,K==null)break e;te=Y({},te,K);break e;case 2:Vn=!0}}y.callback!==null&&y.lane!==0&&(e.flags|=64,K=l.effects,K===null?l.effects=[y]:K.push(y))}else fe={eventTime:fe,lane:K,tag:y.tag,payload:y.payload,callback:y.callback,next:null},X===null?(W=X=fe,C=te):X=X.next=fe,d|=K;if(y=y.next,y===null){if(y=l.shared.pending,y===null)break;K=y,y=K.next,K.next=null,l.lastBaseUpdate=K,l.shared.pending=null}}while(!0);if(X===null&&(C=te),l.baseState=C,l.firstBaseUpdate=W,l.lastBaseUpdate=X,t=l.shared.interleaved,t!==null){l=t;do d|=l.lane,l=l.next;while(l!==t)}else a===null&&(l.shared.lanes=0);Er|=d,e.lanes=d,e.memoizedState=te}}function Qu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var i=e[t],l=i.callback;if(l!==null){if(i.callback=null,i=n,typeof l!="function")throw Error(u(191,l));l.call(i)}}}var qo={},pn=Hn(qo),Go=Hn(qo),Vo=Hn(qo);function Sr(e){if(e===qo)throw Error(u(174));return e}function Cs(e,t){switch(Oe(Vo,t),Oe(Go,e),Oe(pn,qo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Pr(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Pr(t,e)}$e(pn),Oe(pn,t)}function lo(){$e(pn),$e(Go),$e(Vo)}function Hu(e){Sr(Vo.current);var t=Sr(pn.current),n=Pr(t,e.type);t!==n&&(Oe(Go,e),Oe(pn,n))}function Ss(e){Go.current===e&&($e(pn),$e(Go))}var He=Hn(0);function Yi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Fs=[];function Es(){for(var e=0;e<Fs.length;e++)Fs[e]._workInProgressVersionPrimary=null;Fs.length=0}var Zi=I.ReactCurrentDispatcher,Ms=I.ReactCurrentBatchConfig,Fr=0,qe=null,rt=null,it=null,Ki=!1,Yo=!1,Zo=0,Hp=0;function mt(){throw Error(u(321))}function Ts(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Qt(e[n],t[n]))return!1;return!0}function Ns(e,t,n,i,l,a){if(Fr=a,qe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Zi.current=e===null||e.memoizedState===null?Yp:Zp,e=n(i,l),Yo){a=0;do{if(Yo=!1,Zo=0,25<=a)throw Error(u(301));a+=1,it=rt=null,t.updateQueue=null,Zi.current=Kp,e=n(i,l)}while(Yo)}if(Zi.current=el,t=rt!==null&&rt.next!==null,Fr=0,it=rt=qe=null,Ki=!1,t)throw Error(u(300));return e}function Ls(){var e=Zo!==0;return Zo=0,e}function mn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return it===null?qe.memoizedState=it=e:it=it.next=e,it}function Pt(){if(rt===null){var e=qe.alternate;e=e!==null?e.memoizedState:null}else e=rt.next;var t=it===null?qe.memoizedState:it.next;if(t!==null)it=t,rt=e;else{if(e===null)throw Error(u(310));rt=e,e={memoizedState:rt.memoizedState,baseState:rt.baseState,baseQueue:rt.baseQueue,queue:rt.queue,next:null},it===null?qe.memoizedState=it=e:it=it.next=e}return it}function Ko(e,t){return typeof t=="function"?t(e):t}function _s(e){var t=Pt(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var i=rt,l=i.baseQueue,a=n.pending;if(a!==null){if(l!==null){var d=l.next;l.next=a.next,a.next=d}i.baseQueue=l=a,n.pending=null}if(l!==null){a=l.next,i=i.baseState;var y=d=null,C=null,W=a;do{var X=W.lane;if((Fr&X)===X)C!==null&&(C=C.next={lane:0,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),i=W.hasEagerState?W.eagerState:e(i,W.action);else{var te={lane:X,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null};C===null?(y=C=te,d=i):C=C.next=te,qe.lanes|=X,Er|=X}W=W.next}while(W!==null&&W!==a);C===null?d=i:C.next=y,Qt(i,t.memoizedState)||(Ft=!0),t.memoizedState=i,t.baseState=d,t.baseQueue=C,n.lastRenderedState=i}if(e=n.interleaved,e!==null){l=e;do a=l.lane,qe.lanes|=a,Er|=a,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Is(e){var t=Pt(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var i=n.dispatch,l=n.pending,a=t.memoizedState;if(l!==null){n.pending=null;var d=l=l.next;do a=e(a,d.action),d=d.next;while(d!==l);Qt(a,t.memoizedState)||(Ft=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function qu(){}function Gu(e,t){var n=qe,i=Pt(),l=t(),a=!Qt(i.memoizedState,l);if(a&&(i.memoizedState=l,Ft=!0),i=i.queue,zs(Zu.bind(null,n,i,e),[e]),i.getSnapshot!==t||a||it!==null&&it.memoizedState.tag&1){if(n.flags|=2048,Xo(9,Yu.bind(null,n,i,l,t),void 0,null),lt===null)throw Error(u(349));(Fr&30)!==0||Vu(n,t,l)}return l}function Vu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=qe.updateQueue,t===null?(t={lastEffect:null,stores:null},qe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Yu(e,t,n,i){t.value=n,t.getSnapshot=i,Ku(t)&&Xu(e)}function Zu(e,t,n){return n(function(){Ku(t)&&Xu(e)})}function Ku(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Qt(e,n)}catch{return!0}}function Xu(e){var t=Tn(e,1);t!==null&&Yt(t,e,1,-1)}function Ju(e){var t=mn();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ko,lastRenderedState:e},t.queue=e,e=e.dispatch=Vp.bind(null,qe,e),[t.memoizedState,e]}function Xo(e,t,n,i){return e={tag:e,create:t,destroy:n,deps:i,next:null},t=qe.updateQueue,t===null?(t={lastEffect:null,stores:null},qe.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e)),e}function ec(){return Pt().memoizedState}function Xi(e,t,n,i){var l=mn();qe.flags|=e,l.memoizedState=Xo(1|t,n,void 0,i===void 0?null:i)}function Ji(e,t,n,i){var l=Pt();i=i===void 0?null:i;var a=void 0;if(rt!==null){var d=rt.memoizedState;if(a=d.destroy,i!==null&&Ts(i,d.deps)){l.memoizedState=Xo(t,n,a,i);return}}qe.flags|=e,l.memoizedState=Xo(1|t,n,a,i)}function tc(e,t){return Xi(8390656,8,e,t)}function zs(e,t){return Ji(2048,8,e,t)}function nc(e,t){return Ji(4,2,e,t)}function rc(e,t){return Ji(4,4,e,t)}function oc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ic(e,t,n){return n=n!=null?n.concat([e]):null,Ji(4,4,oc.bind(null,t,e),n)}function Ws(){}function lc(e,t){var n=Pt();t=t===void 0?null:t;var i=n.memoizedState;return i!==null&&t!==null&&Ts(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function sc(e,t){var n=Pt();t=t===void 0?null:t;var i=n.memoizedState;return i!==null&&t!==null&&Ts(t,i[1])?i[0]:(e=e(),n.memoizedState=[e,t],e)}function ac(e,t,n){return(Fr&21)===0?(e.baseState&&(e.baseState=!1,Ft=!0),e.memoizedState=n):(Qt(n,t)||(n=Rn(),qe.lanes|=n,Er|=n,e.baseState=!0),t)}function qp(e,t){var n=Pe;Pe=n!==0&&4>n?n:4,e(!0);var i=Ms.transition;Ms.transition={};try{e(!1),t()}finally{Pe=n,Ms.transition=i}}function uc(){return Pt().memoizedState}function Gp(e,t,n){var i=Jn(e);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},cc(e))dc(t,n);else if(n=Ou(e,t,n,i),n!==null){var l=kt();Yt(n,e,i,l),fc(n,t,i)}}function Vp(e,t,n){var i=Jn(e),l={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(cc(e))dc(t,l);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var d=t.lastRenderedState,y=a(d,n);if(l.hasEagerState=!0,l.eagerState=y,Qt(y,d)){var C=t.interleaved;C===null?(l.next=l,ws(t)):(l.next=C.next,C.next=l),t.interleaved=l;return}}catch{}finally{}n=Ou(e,t,l,i),n!==null&&(l=kt(),Yt(n,e,i,l),fc(n,t,i))}}function cc(e){var t=e.alternate;return e===qe||t!==null&&t===qe}function dc(e,t){Yo=Ki=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function fc(e,t,n){if((n&4194240)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,$r(e,n)}}var el={readContext:At,useCallback:mt,useContext:mt,useEffect:mt,useImperativeHandle:mt,useInsertionEffect:mt,useLayoutEffect:mt,useMemo:mt,useReducer:mt,useRef:mt,useState:mt,useDebugValue:mt,useDeferredValue:mt,useTransition:mt,useMutableSource:mt,useSyncExternalStore:mt,useId:mt,unstable_isNewReconciler:!1},Yp={readContext:At,useCallback:function(e,t){return mn().memoizedState=[e,t===void 0?null:t],e},useContext:At,useEffect:tc,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Xi(4194308,4,oc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Xi(4194308,4,e,t)},useInsertionEffect:function(e,t){return Xi(4,2,e,t)},useMemo:function(e,t){var n=mn();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var i=mn();return t=n!==void 0?n(t):t,i.memoizedState=i.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},i.queue=e,e=e.dispatch=Gp.bind(null,qe,e),[i.memoizedState,e]},useRef:function(e){var t=mn();return e={current:e},t.memoizedState=e},useState:Ju,useDebugValue:Ws,useDeferredValue:function(e){return mn().memoizedState=e},useTransition:function(){var e=Ju(!1),t=e[0];return e=qp.bind(null,e[1]),mn().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var i=qe,l=mn();if(Qe){if(n===void 0)throw Error(u(407));n=n()}else{if(n=t(),lt===null)throw Error(u(349));(Fr&30)!==0||Vu(i,t,n)}l.memoizedState=n;var a={value:n,getSnapshot:t};return l.queue=a,tc(Zu.bind(null,i,a,e),[e]),i.flags|=2048,Xo(9,Yu.bind(null,i,a,n,t),void 0,null),n},useId:function(){var e=mn(),t=lt.identifierPrefix;if(Qe){var n=Mn,i=En;n=(i&~(1<<32-Ne(i)-1)).toString(32)+n,t=":"+t+"R"+n,n=Zo++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Hp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Zp={readContext:At,useCallback:lc,useContext:At,useEffect:zs,useImperativeHandle:ic,useInsertionEffect:nc,useLayoutEffect:rc,useMemo:sc,useReducer:_s,useRef:ec,useState:function(){return _s(Ko)},useDebugValue:Ws,useDeferredValue:function(e){var t=Pt();return ac(t,rt.memoizedState,e)},useTransition:function(){var e=_s(Ko)[0],t=Pt().memoizedState;return[e,t]},useMutableSource:qu,useSyncExternalStore:Gu,useId:uc,unstable_isNewReconciler:!1},Kp={readContext:At,useCallback:lc,useContext:At,useEffect:zs,useImperativeHandle:ic,useInsertionEffect:nc,useLayoutEffect:rc,useMemo:sc,useReducer:Is,useRef:ec,useState:function(){return Is(Ko)},useDebugValue:Ws,useDeferredValue:function(e){var t=Pt();return rt===null?t.memoizedState=e:ac(t,rt.memoizedState,e)},useTransition:function(){var e=Is(Ko)[0],t=Pt().memoizedState;return[e,t]},useMutableSource:qu,useSyncExternalStore:Gu,useId:uc,unstable_isNewReconciler:!1};function qt(e,t){if(e&&e.defaultProps){t=Y({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Bs(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Y({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var tl={isMounted:function(e){return(e=e._reactInternals)?L(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var i=kt(),l=Jn(e),a=Nn(i,l);a.payload=t,n!=null&&(a.callback=n),t=Yn(e,a,l),t!==null&&(Yt(t,e,l,i),Gi(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=kt(),l=Jn(e),a=Nn(i,l);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Yn(e,a,l),t!==null&&(Yt(t,e,l,i),Gi(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=kt(),i=Jn(e),l=Nn(n,i);l.tag=2,t!=null&&(l.callback=t),t=Yn(e,l,i),t!==null&&(Yt(t,e,i,n),Gi(t,e,i))}};function pc(e,t,n,i,l,a,d){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,d):t.prototype&&t.prototype.isPureReactComponent?!Do(n,i)||!Do(l,a):!0}function mc(e,t,n){var i=!1,l=qn,a=t.contextType;return typeof a=="object"&&a!==null?a=At(a):(l=St(t)?vr:pt.current,i=t.contextTypes,a=(i=i!=null)?Jr(e,l):qn),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=tl,e.stateNode=t,t._reactInternals=e,i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=a),t}function hc(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&tl.enqueueReplaceState(t,t.state,null)}function Rs(e,t,n,i){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},js(e);var a=t.contextType;typeof a=="object"&&a!==null?l.context=At(a):(a=St(t)?vr:pt.current,l.context=Jr(e,a)),l.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Bs(e,t,a,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&tl.enqueueReplaceState(l,l.state,null),Vi(e,n,l,i),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function so(e,t){try{var n="",i=t;do n+=ue(i),i=i.return;while(i);var l=n}catch(a){l=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:l,digest:null}}function Ds(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function As(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Xp=typeof WeakMap=="function"?WeakMap:Map;function gc(e,t,n){n=Nn(-1,n),n.tag=3,n.payload={element:null};var i=t.value;return n.callback=function(){al||(al=!0,ea=i),As(e,t)},n}function xc(e,t,n){n=Nn(-1,n),n.tag=3;var i=e.type.getDerivedStateFromError;if(typeof i=="function"){var l=t.value;n.payload=function(){return i(l)},n.callback=function(){As(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){As(e,t),typeof i!="function"&&(Kn===null?Kn=new Set([this]):Kn.add(this));var d=t.stack;this.componentDidCatch(t.value,{componentStack:d!==null?d:""})}),n}function yc(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Xp;var l=new Set;i.set(t,l)}else l=i.get(t),l===void 0&&(l=new Set,i.set(t,l));l.has(n)||(l.add(n),e=fm.bind(null,e,t,n),t.then(e,e))}function bc(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function kc(e,t,n,i,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Nn(-1,1),t.tag=2,Yn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Jp=I.ReactCurrentOwner,Ft=!1;function bt(e,t,n,i){t.child=e===null?Pu(t,null,n,i):ro(t,e.child,n,i)}function vc(e,t,n,i,l){n=n.render;var a=t.ref;return io(t,l),i=Ns(e,t,n,i,a,l),n=Ls(),e!==null&&!Ft?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ln(e,t,l)):(Qe&&n&&ps(t),t.flags|=1,bt(e,t,i,l),t.child)}function wc(e,t,n,i,l){if(e===null){var a=n.type;return typeof a=="function"&&!sa(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,jc(e,t,a,i,l)):(e=ml(n.type,null,i,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&l)===0){var d=a.memoizedProps;if(n=n.compare,n=n!==null?n:Do,n(d,i)&&e.ref===t.ref)return Ln(e,t,l)}return t.flags|=1,e=tr(a,i),e.ref=t.ref,e.return=t,t.child=e}function jc(e,t,n,i,l){if(e!==null){var a=e.memoizedProps;if(Do(a,i)&&e.ref===t.ref)if(Ft=!1,t.pendingProps=i=a,(e.lanes&l)!==0)(e.flags&131072)!==0&&(Ft=!0);else return t.lanes=e.lanes,Ln(e,t,l)}return Ps(e,t,n,i,l)}function Cc(e,t,n){var i=t.pendingProps,l=i.children,a=e!==null?e.memoizedState:null;if(i.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Oe(uo,Wt),Wt|=n;else{if((n&1073741824)===0)return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Oe(uo,Wt),Wt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=a!==null?a.baseLanes:n,Oe(uo,Wt),Wt|=i}else a!==null?(i=a.baseLanes|n,t.memoizedState=null):i=n,Oe(uo,Wt),Wt|=i;return bt(e,t,l,n),t.child}function Sc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ps(e,t,n,i,l){var a=St(n)?vr:pt.current;return a=Jr(t,a),io(t,l),n=Ns(e,t,n,i,a,l),i=Ls(),e!==null&&!Ft?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ln(e,t,l)):(Qe&&i&&ps(t),t.flags|=1,bt(e,t,n,l),t.child)}function Fc(e,t,n,i,l){if(St(n)){var a=!0;Ai(t)}else a=!1;if(io(t,l),t.stateNode===null)rl(e,t),mc(t,n,i),Rs(t,n,i,l),i=!0;else if(e===null){var d=t.stateNode,y=t.memoizedProps;d.props=y;var C=d.context,W=n.contextType;typeof W=="object"&&W!==null?W=At(W):(W=St(n)?vr:pt.current,W=Jr(t,W));var X=n.getDerivedStateFromProps,te=typeof X=="function"||typeof d.getSnapshotBeforeUpdate=="function";te||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(y!==i||C!==W)&&hc(t,d,i,W),Vn=!1;var K=t.memoizedState;d.state=K,Vi(t,i,d,l),C=t.memoizedState,y!==i||K!==C||Ct.current||Vn?(typeof X=="function"&&(Bs(t,n,X,i),C=t.memoizedState),(y=Vn||pc(t,n,y,i,K,C,W))?(te||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(t.flags|=4194308)):(typeof d.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=C),d.props=i,d.state=C,d.context=W,i=y):(typeof d.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{d=t.stateNode,Uu(e,t),y=t.memoizedProps,W=t.type===t.elementType?y:qt(t.type,y),d.props=W,te=t.pendingProps,K=d.context,C=n.contextType,typeof C=="object"&&C!==null?C=At(C):(C=St(n)?vr:pt.current,C=Jr(t,C));var fe=n.getDerivedStateFromProps;(X=typeof fe=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(y!==te||K!==C)&&hc(t,d,i,C),Vn=!1,K=t.memoizedState,d.state=K,Vi(t,i,d,l);var he=t.memoizedState;y!==te||K!==he||Ct.current||Vn?(typeof fe=="function"&&(Bs(t,n,fe,i),he=t.memoizedState),(W=Vn||pc(t,n,W,i,K,he,C)||!1)?(X||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(i,he,C),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(i,he,C)),typeof d.componentDidUpdate=="function"&&(t.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof d.componentDidUpdate!="function"||y===e.memoizedProps&&K===e.memoizedState||(t.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&K===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=he),d.props=i,d.state=he,d.context=C,i=W):(typeof d.componentDidUpdate!="function"||y===e.memoizedProps&&K===e.memoizedState||(t.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&K===e.memoizedState||(t.flags|=1024),i=!1)}return Os(e,t,n,i,a,l)}function Os(e,t,n,i,l,a){Sc(e,t);var d=(t.flags&128)!==0;if(!i&&!d)return l&&Lu(t,n,!1),Ln(e,t,a);i=t.stateNode,Jp.current=t;var y=d&&typeof n.getDerivedStateFromError!="function"?null:i.render();return t.flags|=1,e!==null&&d?(t.child=ro(t,e.child,null,a),t.child=ro(t,null,y,a)):bt(e,t,y,a),t.memoizedState=i.state,l&&Lu(t,n,!0),t.child}function Ec(e){var t=e.stateNode;t.pendingContext?Tu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Tu(e,t.context,!1),Cs(e,t.containerInfo)}function Mc(e,t,n,i,l){return no(),xs(l),t.flags|=256,bt(e,t,n,i),t.child}var Us={dehydrated:null,treeContext:null,retryLane:0};function $s(e){return{baseLanes:e,cachePool:null,transitions:null}}function Tc(e,t,n){var i=t.pendingProps,l=He.current,a=!1,d=(t.flags&128)!==0,y;if((y=d)||(y=e!==null&&e.memoizedState===null?!1:(l&2)!==0),y?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),Oe(He,l&1),e===null)return gs(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(d=i.children,e=i.fallback,a?(i=t.mode,a=t.child,d={mode:"hidden",children:d},(i&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=d):a=hl(d,i,0,null),e=Lr(e,i,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=$s(n),t.memoizedState=Us,e):Qs(t,d));if(l=e.memoizedState,l!==null&&(y=l.dehydrated,y!==null))return em(e,t,d,i,y,l,n);if(a){a=i.fallback,d=t.mode,l=e.child,y=l.sibling;var C={mode:"hidden",children:i.children};return(d&1)===0&&t.child!==l?(i=t.child,i.childLanes=0,i.pendingProps=C,t.deletions=null):(i=tr(l,C),i.subtreeFlags=l.subtreeFlags&14680064),y!==null?a=tr(y,a):(a=Lr(a,d,n,null),a.flags|=2),a.return=t,i.return=t,i.sibling=a,t.child=i,i=a,a=t.child,d=e.child.memoizedState,d=d===null?$s(n):{baseLanes:d.baseLanes|n,cachePool:null,transitions:d.transitions},a.memoizedState=d,a.childLanes=e.childLanes&~n,t.memoizedState=Us,i}return a=e.child,e=a.sibling,i=tr(a,{mode:"visible",children:i.children}),(t.mode&1)===0&&(i.lanes=n),i.return=t,i.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=i,t.memoizedState=null,i}function Qs(e,t){return t=hl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function nl(e,t,n,i){return i!==null&&xs(i),ro(t,e.child,null,n),e=Qs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function em(e,t,n,i,l,a,d){if(n)return t.flags&256?(t.flags&=-257,i=Ds(Error(u(422))),nl(e,t,d,i)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=i.fallback,l=t.mode,i=hl({mode:"visible",children:i.children},l,0,null),a=Lr(a,l,d,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,(t.mode&1)!==0&&ro(t,e.child,null,d),t.child.memoizedState=$s(d),t.memoizedState=Us,a);if((t.mode&1)===0)return nl(e,t,d,null);if(l.data==="$!"){if(i=l.nextSibling&&l.nextSibling.dataset,i)var y=i.dgst;return i=y,a=Error(u(419)),i=Ds(a,i,void 0),nl(e,t,d,i)}if(y=(d&e.childLanes)!==0,Ft||y){if(i=lt,i!==null){switch(d&-d){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(i.suspendedLanes|d))!==0?0:l,l!==0&&l!==a.retryLane&&(a.retryLane=l,Tn(e,l),Yt(i,e,l,-1))}return la(),i=Ds(Error(u(421))),nl(e,t,d,i)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=pm.bind(null,e),l._reactRetry=t,null):(e=a.treeContext,zt=Qn(l.nextSibling),It=t,Qe=!0,Ht=null,e!==null&&(Rt[Dt++]=En,Rt[Dt++]=Mn,Rt[Dt++]=wr,En=e.id,Mn=e.overflow,wr=t),t=Qs(t,i.children),t.flags|=4096,t)}function Nc(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),vs(e.return,t,n)}function Hs(e,t,n,i,l){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:l}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=l)}function Lc(e,t,n){var i=t.pendingProps,l=i.revealOrder,a=i.tail;if(bt(e,t,i.children,n),i=He.current,(i&2)!==0)i=i&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Nc(e,n,t);else if(e.tag===19)Nc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}if(Oe(He,i),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Yi(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Hs(t,!1,l,n,a);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Yi(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Hs(t,!0,n,null,a);break;case"together":Hs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function rl(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ln(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Er|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,n=tr(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=tr(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function tm(e,t,n){switch(t.tag){case 3:Ec(t),no();break;case 5:Hu(t);break;case 1:St(t.type)&&Ai(t);break;case 4:Cs(t,t.stateNode.containerInfo);break;case 10:var i=t.type._context,l=t.memoizedProps.value;Oe(Hi,i._currentValue),i._currentValue=l;break;case 13:if(i=t.memoizedState,i!==null)return i.dehydrated!==null?(Oe(He,He.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Tc(e,t,n):(Oe(He,He.current&1),e=Ln(e,t,n),e!==null?e.sibling:null);Oe(He,He.current&1);break;case 19:if(i=(n&t.childLanes)!==0,(e.flags&128)!==0){if(i)return Lc(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Oe(He,He.current),i)break;return null;case 22:case 23:return t.lanes=0,Cc(e,t,n)}return Ln(e,t,n)}var _c,qs,Ic,zc;_c=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},qs=function(){},Ic=function(e,t,n,i){var l=e.memoizedProps;if(l!==i){e=t.stateNode,Sr(pn.current);var a=null;switch(n){case"input":l=cr(e,l),i=cr(e,i),a=[];break;case"select":l=Y({},l,{value:void 0}),i=Y({},i,{value:void 0}),a=[];break;case"textarea":l=Bt(e,l),i=Bt(e,i),a=[];break;default:typeof l.onClick!="function"&&typeof i.onClick=="function"&&(e.onclick=Bi)}Or(n,i);var d;n=null;for(W in l)if(!i.hasOwnProperty(W)&&l.hasOwnProperty(W)&&l[W]!=null)if(W==="style"){var y=l[W];for(d in y)y.hasOwnProperty(d)&&(n||(n={}),n[d]="")}else W!=="dangerouslySetInnerHTML"&&W!=="children"&&W!=="suppressContentEditableWarning"&&W!=="suppressHydrationWarning"&&W!=="autoFocus"&&(c.hasOwnProperty(W)?a||(a=[]):(a=a||[]).push(W,null));for(W in i){var C=i[W];if(y=l!=null?l[W]:void 0,i.hasOwnProperty(W)&&C!==y&&(C!=null||y!=null))if(W==="style")if(y){for(d in y)!y.hasOwnProperty(d)||C&&C.hasOwnProperty(d)||(n||(n={}),n[d]="");for(d in C)C.hasOwnProperty(d)&&y[d]!==C[d]&&(n||(n={}),n[d]=C[d])}else n||(a||(a=[]),a.push(W,n)),n=C;else W==="dangerouslySetInnerHTML"?(C=C?C.__html:void 0,y=y?y.__html:void 0,C!=null&&y!==C&&(a=a||[]).push(W,C)):W==="children"?typeof C!="string"&&typeof C!="number"||(a=a||[]).push(W,""+C):W!=="suppressContentEditableWarning"&&W!=="suppressHydrationWarning"&&(c.hasOwnProperty(W)?(C!=null&&W==="onScroll"&&Ue("scroll",e),a||y===C||(a=[])):(a=a||[]).push(W,C))}n&&(a=a||[]).push("style",n);var W=a;(t.updateQueue=W)&&(t.flags|=4)}},zc=function(e,t,n,i){n!==i&&(t.flags|=4)};function Jo(e,t){if(!Qe)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function ht(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,i|=l.subtreeFlags&14680064,i|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,i|=l.subtreeFlags,i|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function nm(e,t,n){var i=t.pendingProps;switch(ms(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ht(t),null;case 1:return St(t.type)&&Di(),ht(t),null;case 3:return i=t.stateNode,lo(),$e(Ct),$e(pt),Es(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&($i(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ht!==null&&(ra(Ht),Ht=null))),qs(e,t),ht(t),null;case 5:Ss(t);var l=Sr(Vo.current);if(n=t.type,e!==null&&t.stateNode!=null)Ic(e,t,n,i,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!i){if(t.stateNode===null)throw Error(u(166));return ht(t),null}if(e=Sr(pn.current),$i(t)){i=t.stateNode,n=t.type;var a=t.memoizedProps;switch(i[fn]=t,i[$o]=a,e=(t.mode&1)!==0,n){case"dialog":Ue("cancel",i),Ue("close",i);break;case"iframe":case"object":case"embed":Ue("load",i);break;case"video":case"audio":for(l=0;l<Po.length;l++)Ue(Po[l],i);break;case"source":Ue("error",i);break;case"img":case"image":case"link":Ue("error",i),Ue("load",i);break;case"details":Ue("toggle",i);break;case"input":Jt(i,a),Ue("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!a.multiple},Ue("invalid",i);break;case"textarea":fr(i,a),Ue("invalid",i)}Or(n,a),l=null;for(var d in a)if(a.hasOwnProperty(d)){var y=a[d];d==="children"?typeof y=="string"?i.textContent!==y&&(a.suppressHydrationWarning!==!0&&Wi(i.textContent,y,e),l=["children",y]):typeof y=="number"&&i.textContent!==""+y&&(a.suppressHydrationWarning!==!0&&Wi(i.textContent,y,e),l=["children",""+y]):c.hasOwnProperty(d)&&y!=null&&d==="onScroll"&&Ue("scroll",i)}switch(n){case"input":Xt(i),dr(i,a,!0);break;case"textarea":Xt(i),mr(i);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(i.onclick=Bi)}i=l,t.updateQueue=i,i!==null&&(t.flags|=4)}else{d=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ar(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=d.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof i.is=="string"?e=d.createElement(n,{is:i.is}):(e=d.createElement(n),n==="select"&&(d=e,i.multiple?d.multiple=!0:i.size&&(d.size=i.size))):e=d.createElementNS(e,n),e[fn]=t,e[$o]=i,_c(e,t,!1,!1),t.stateNode=e;e:{switch(d=wo(n,i),n){case"dialog":Ue("cancel",e),Ue("close",e),l=i;break;case"iframe":case"object":case"embed":Ue("load",e),l=i;break;case"video":case"audio":for(l=0;l<Po.length;l++)Ue(Po[l],e);l=i;break;case"source":Ue("error",e),l=i;break;case"img":case"image":case"link":Ue("error",e),Ue("load",e),l=i;break;case"details":Ue("toggle",e),l=i;break;case"input":Jt(e,i),l=cr(e,i),Ue("invalid",e);break;case"option":l=i;break;case"select":e._wrapperState={wasMultiple:!!i.multiple},l=Y({},i,{value:void 0}),Ue("invalid",e);break;case"textarea":fr(e,i),l=Bt(e,i),Ue("invalid",e);break;default:l=i}Or(n,l),y=l;for(a in y)if(y.hasOwnProperty(a)){var C=y[a];a==="style"?hi(e,C):a==="dangerouslySetInnerHTML"?(C=C?C.__html:void 0,C!=null&&pi(e,C)):a==="children"?typeof C=="string"?(n!=="textarea"||C!=="")&&nn(e,C):typeof C=="number"&&nn(e,""+C):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(c.hasOwnProperty(a)?C!=null&&a==="onScroll"&&Ue("scroll",e):C!=null&&q(e,a,C,d))}switch(n){case"input":Xt(e),dr(e,i,!1);break;case"textarea":Xt(e),mr(e);break;case"option":i.value!=null&&e.setAttribute("value",""+Z(i.value));break;case"select":e.multiple=!!i.multiple,a=i.value,a!=null?tn(e,!!i.multiple,a,!1):i.defaultValue!=null&&tn(e,!!i.multiple,i.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Bi)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ht(t),null;case 6:if(e&&t.stateNode!=null)zc(e,t,e.memoizedProps,i);else{if(typeof i!="string"&&t.stateNode===null)throw Error(u(166));if(n=Sr(Vo.current),Sr(pn.current),$i(t)){if(i=t.stateNode,n=t.memoizedProps,i[fn]=t,(a=i.nodeValue!==n)&&(e=It,e!==null))switch(e.tag){case 3:Wi(i.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Wi(i.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[fn]=t,t.stateNode=i}return ht(t),null;case 13:if($e(He),i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Qe&&zt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Ru(),no(),t.flags|=98560,a=!1;else if(a=$i(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(u(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(u(317));a[fn]=t}else no(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ht(t),a=!1}else Ht!==null&&(ra(Ht),Ht=null),a=!0;if(!a)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(i=i!==null,i!==(e!==null&&e.memoizedState!==null)&&i&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(He.current&1)!==0?ot===0&&(ot=3):la())),t.updateQueue!==null&&(t.flags|=4),ht(t),null);case 4:return lo(),qs(e,t),e===null&&Oo(t.stateNode.containerInfo),ht(t),null;case 10:return ks(t.type._context),ht(t),null;case 17:return St(t.type)&&Di(),ht(t),null;case 19:if($e(He),a=t.memoizedState,a===null)return ht(t),null;if(i=(t.flags&128)!==0,d=a.rendering,d===null)if(i)Jo(a,!1);else{if(ot!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(d=Yi(e),d!==null){for(t.flags|=128,Jo(a,!1),i=d.updateQueue,i!==null&&(t.updateQueue=i,t.flags|=4),t.subtreeFlags=0,i=n,n=t.child;n!==null;)a=n,e=i,a.flags&=14680066,d=a.alternate,d===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=d.childLanes,a.lanes=d.lanes,a.child=d.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=d.memoizedProps,a.memoizedState=d.memoizedState,a.updateQueue=d.updateQueue,a.type=d.type,e=d.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Oe(He,He.current&1|2),t.child}e=e.sibling}a.tail!==null&&Ae()>co&&(t.flags|=128,i=!0,Jo(a,!1),t.lanes=4194304)}else{if(!i)if(e=Yi(d),e!==null){if(t.flags|=128,i=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Jo(a,!0),a.tail===null&&a.tailMode==="hidden"&&!d.alternate&&!Qe)return ht(t),null}else 2*Ae()-a.renderingStartTime>co&&n!==1073741824&&(t.flags|=128,i=!0,Jo(a,!1),t.lanes=4194304);a.isBackwards?(d.sibling=t.child,t.child=d):(n=a.last,n!==null?n.sibling=d:t.child=d,a.last=d)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=Ae(),t.sibling=null,n=He.current,Oe(He,i?n&1|2:n&1),t):(ht(t),null);case 22:case 23:return ia(),i=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(t.flags|=8192),i&&(t.mode&1)!==0?(Wt&1073741824)!==0&&(ht(t),t.subtreeFlags&6&&(t.flags|=8192)):ht(t),null;case 24:return null;case 25:return null}throw Error(u(156,t.tag))}function rm(e,t){switch(ms(t),t.tag){case 1:return St(t.type)&&Di(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return lo(),$e(Ct),$e(pt),Es(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Ss(t),null;case 13:if($e(He),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));no()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return $e(He),null;case 4:return lo(),null;case 10:return ks(t.type._context),null;case 22:case 23:return ia(),null;case 24:return null;default:return null}}var ol=!1,gt=!1,om=typeof WeakSet=="function"?WeakSet:Set,me=null;function ao(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Ye(e,t,i)}else n.current=null}function Gs(e,t,n){try{n()}catch(i){Ye(e,t,i)}}var Wc=!1;function im(e,t){if(is=Ci,e=pu(),Kl(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var l=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var d=0,y=-1,C=-1,W=0,X=0,te=e,K=null;t:for(;;){for(var fe;te!==n||l!==0&&te.nodeType!==3||(y=d+l),te!==a||i!==0&&te.nodeType!==3||(C=d+i),te.nodeType===3&&(d+=te.nodeValue.length),(fe=te.firstChild)!==null;)K=te,te=fe;for(;;){if(te===e)break t;if(K===n&&++W===l&&(y=d),K===a&&++X===i&&(C=d),(fe=te.nextSibling)!==null)break;te=K,K=te.parentNode}te=fe}n=y===-1||C===-1?null:{start:y,end:C}}else n=null}n=n||{start:0,end:0}}else n=null;for(ls={focusedElem:e,selectionRange:n},Ci=!1,me=t;me!==null;)if(t=me,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,me=e;else for(;me!==null;){t=me;try{var he=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(he!==null){var ge=he.memoizedProps,Ke=he.memoizedState,N=t.stateNode,E=N.getSnapshotBeforeUpdate(t.elementType===t.type?ge:qt(t.type,ge),Ke);N.__reactInternalSnapshotBeforeUpdate=E}break;case 3:var _=t.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(u(163))}}catch(ie){Ye(t,t.return,ie)}if(e=t.sibling,e!==null){e.return=t.return,me=e;break}me=t.return}return he=Wc,Wc=!1,he}function ei(e,t,n){var i=t.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var l=i=i.next;do{if((l.tag&e)===e){var a=l.destroy;l.destroy=void 0,a!==void 0&&Gs(t,n,a)}l=l.next}while(l!==i)}}function il(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var i=n.create;n.destroy=i()}n=n.next}while(n!==t)}}function Vs(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Bc(e){var t=e.alternate;t!==null&&(e.alternate=null,Bc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[fn],delete t[$o],delete t[cs],delete t[Op],delete t[Up])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Rc(e){return e.tag===5||e.tag===3||e.tag===4}function Dc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Rc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ys(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Bi));else if(i!==4&&(e=e.child,e!==null))for(Ys(e,t,n),e=e.sibling;e!==null;)Ys(e,t,n),e=e.sibling}function Zs(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(e=e.child,e!==null))for(Zs(e,t,n),e=e.sibling;e!==null;)Zs(e,t,n),e=e.sibling}var ct=null,Gt=!1;function Zn(e,t,n){for(n=n.child;n!==null;)Ac(e,t,n),n=n.sibling}function Ac(e,t,n){if(Ie&&typeof Ie.onCommitFiberUnmount=="function")try{Ie.onCommitFiberUnmount(ce,n)}catch{}switch(n.tag){case 5:gt||ao(n,t);case 6:var i=ct,l=Gt;ct=null,Zn(e,t,n),ct=i,Gt=l,ct!==null&&(Gt?(e=ct,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ct.removeChild(n.stateNode));break;case 18:ct!==null&&(Gt?(e=ct,n=n.stateNode,e.nodeType===8?us(e.parentNode,n):e.nodeType===1&&us(e,n),_o(e)):us(ct,n.stateNode));break;case 4:i=ct,l=Gt,ct=n.stateNode.containerInfo,Gt=!0,Zn(e,t,n),ct=i,Gt=l;break;case 0:case 11:case 14:case 15:if(!gt&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){l=i=i.next;do{var a=l,d=a.destroy;a=a.tag,d!==void 0&&((a&2)!==0||(a&4)!==0)&&Gs(n,t,d),l=l.next}while(l!==i)}Zn(e,t,n);break;case 1:if(!gt&&(ao(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(y){Ye(n,t,y)}Zn(e,t,n);break;case 21:Zn(e,t,n);break;case 22:n.mode&1?(gt=(i=gt)||n.memoizedState!==null,Zn(e,t,n),gt=i):Zn(e,t,n);break;default:Zn(e,t,n)}}function Pc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new om),t.forEach(function(i){var l=mm.bind(null,e,i);n.has(i)||(n.add(i),i.then(l,l))})}}function Vt(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var l=n[i];try{var a=e,d=t,y=d;e:for(;y!==null;){switch(y.tag){case 5:ct=y.stateNode,Gt=!1;break e;case 3:ct=y.stateNode.containerInfo,Gt=!0;break e;case 4:ct=y.stateNode.containerInfo,Gt=!0;break e}y=y.return}if(ct===null)throw Error(u(160));Ac(a,d,l),ct=null,Gt=!1;var C=l.alternate;C!==null&&(C.return=null),l.return=null}catch(W){Ye(l,t,W)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Oc(t,e),t=t.sibling}function Oc(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Vt(t,e),hn(e),i&4){try{ei(3,e,e.return),il(3,e)}catch(ge){Ye(e,e.return,ge)}try{ei(5,e,e.return)}catch(ge){Ye(e,e.return,ge)}}break;case 1:Vt(t,e),hn(e),i&512&&n!==null&&ao(n,n.return);break;case 5:if(Vt(t,e),hn(e),i&512&&n!==null&&ao(n,n.return),e.flags&32){var l=e.stateNode;try{nn(l,"")}catch(ge){Ye(e,e.return,ge)}}if(i&4&&(l=e.stateNode,l!=null)){var a=e.memoizedProps,d=n!==null?n.memoizedProps:a,y=e.type,C=e.updateQueue;if(e.updateQueue=null,C!==null)try{y==="input"&&a.type==="radio"&&a.name!=null&&In(l,a),wo(y,d);var W=wo(y,a);for(d=0;d<C.length;d+=2){var X=C[d],te=C[d+1];X==="style"?hi(l,te):X==="dangerouslySetInnerHTML"?pi(l,te):X==="children"?nn(l,te):q(l,X,te,W)}switch(y){case"input":bn(l,a);break;case"textarea":pr(l,a);break;case"select":var K=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!a.multiple;var fe=a.value;fe!=null?tn(l,!!a.multiple,fe,!1):K!==!!a.multiple&&(a.defaultValue!=null?tn(l,!!a.multiple,a.defaultValue,!0):tn(l,!!a.multiple,a.multiple?[]:"",!1))}l[$o]=a}catch(ge){Ye(e,e.return,ge)}}break;case 6:if(Vt(t,e),hn(e),i&4){if(e.stateNode===null)throw Error(u(162));l=e.stateNode,a=e.memoizedProps;try{l.nodeValue=a}catch(ge){Ye(e,e.return,ge)}}break;case 3:if(Vt(t,e),hn(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{_o(t.containerInfo)}catch(ge){Ye(e,e.return,ge)}break;case 4:Vt(t,e),hn(e);break;case 13:Vt(t,e),hn(e),l=e.child,l.flags&8192&&(a=l.memoizedState!==null,l.stateNode.isHidden=a,!a||l.alternate!==null&&l.alternate.memoizedState!==null||(Js=Ae())),i&4&&Pc(e);break;case 22:if(X=n!==null&&n.memoizedState!==null,e.mode&1?(gt=(W=gt)||X,Vt(t,e),gt=W):Vt(t,e),hn(e),i&8192){if(W=e.memoizedState!==null,(e.stateNode.isHidden=W)&&!X&&(e.mode&1)!==0)for(me=e,X=e.child;X!==null;){for(te=me=X;me!==null;){switch(K=me,fe=K.child,K.tag){case 0:case 11:case 14:case 15:ei(4,K,K.return);break;case 1:ao(K,K.return);var he=K.stateNode;if(typeof he.componentWillUnmount=="function"){i=K,n=K.return;try{t=i,he.props=t.memoizedProps,he.state=t.memoizedState,he.componentWillUnmount()}catch(ge){Ye(i,n,ge)}}break;case 5:ao(K,K.return);break;case 22:if(K.memoizedState!==null){Qc(te);continue}}fe!==null?(fe.return=K,me=fe):Qc(te)}X=X.sibling}e:for(X=null,te=e;;){if(te.tag===5){if(X===null){X=te;try{l=te.stateNode,W?(a=l.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(y=te.stateNode,C=te.memoizedProps.style,d=C!=null&&C.hasOwnProperty("display")?C.display:null,y.style.display=mi("display",d))}catch(ge){Ye(e,e.return,ge)}}}else if(te.tag===6){if(X===null)try{te.stateNode.nodeValue=W?"":te.memoizedProps}catch(ge){Ye(e,e.return,ge)}}else if((te.tag!==22&&te.tag!==23||te.memoizedState===null||te===e)&&te.child!==null){te.child.return=te,te=te.child;continue}if(te===e)break e;for(;te.sibling===null;){if(te.return===null||te.return===e)break e;X===te&&(X=null),te=te.return}X===te&&(X=null),te.sibling.return=te.return,te=te.sibling}}break;case 19:Vt(t,e),hn(e),i&4&&Pc(e);break;case 21:break;default:Vt(t,e),hn(e)}}function hn(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Rc(n)){var i=n;break e}n=n.return}throw Error(u(160))}switch(i.tag){case 5:var l=i.stateNode;i.flags&32&&(nn(l,""),i.flags&=-33);var a=Dc(e);Zs(e,a,l);break;case 3:case 4:var d=i.stateNode.containerInfo,y=Dc(e);Ys(e,y,d);break;default:throw Error(u(161))}}catch(C){Ye(e,e.return,C)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function lm(e,t,n){me=e,Uc(e)}function Uc(e,t,n){for(var i=(e.mode&1)!==0;me!==null;){var l=me,a=l.child;if(l.tag===22&&i){var d=l.memoizedState!==null||ol;if(!d){var y=l.alternate,C=y!==null&&y.memoizedState!==null||gt;y=ol;var W=gt;if(ol=d,(gt=C)&&!W)for(me=l;me!==null;)d=me,C=d.child,d.tag===22&&d.memoizedState!==null?Hc(l):C!==null?(C.return=d,me=C):Hc(l);for(;a!==null;)me=a,Uc(a),a=a.sibling;me=l,ol=y,gt=W}$c(e)}else(l.subtreeFlags&8772)!==0&&a!==null?(a.return=l,me=a):$c(e)}}function $c(e){for(;me!==null;){var t=me;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:gt||il(5,t);break;case 1:var i=t.stateNode;if(t.flags&4&&!gt)if(n===null)i.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:qt(t.type,n.memoizedProps);i.componentDidUpdate(l,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Qu(t,a,i);break;case 3:var d=t.updateQueue;if(d!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Qu(t,d,n)}break;case 5:var y=t.stateNode;if(n===null&&t.flags&4){n=y;var C=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":C.autoFocus&&n.focus();break;case"img":C.src&&(n.src=C.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var W=t.alternate;if(W!==null){var X=W.memoizedState;if(X!==null){var te=X.dehydrated;te!==null&&_o(te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(u(163))}gt||t.flags&512&&Vs(t)}catch(K){Ye(t,t.return,K)}}if(t===e){me=null;break}if(n=t.sibling,n!==null){n.return=t.return,me=n;break}me=t.return}}function Qc(e){for(;me!==null;){var t=me;if(t===e){me=null;break}var n=t.sibling;if(n!==null){n.return=t.return,me=n;break}me=t.return}}function Hc(e){for(;me!==null;){var t=me;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{il(4,t)}catch(C){Ye(t,n,C)}break;case 1:var i=t.stateNode;if(typeof i.componentDidMount=="function"){var l=t.return;try{i.componentDidMount()}catch(C){Ye(t,l,C)}}var a=t.return;try{Vs(t)}catch(C){Ye(t,a,C)}break;case 5:var d=t.return;try{Vs(t)}catch(C){Ye(t,d,C)}}}catch(C){Ye(t,t.return,C)}if(t===e){me=null;break}var y=t.sibling;if(y!==null){y.return=t.return,me=y;break}me=t.return}}var sm=Math.ceil,ll=I.ReactCurrentDispatcher,Ks=I.ReactCurrentOwner,Ot=I.ReactCurrentBatchConfig,Be=0,lt=null,et=null,dt=0,Wt=0,uo=Hn(0),ot=0,ti=null,Er=0,sl=0,Xs=0,ni=null,Et=null,Js=0,co=1/0,_n=null,al=!1,ea=null,Kn=null,ul=!1,Xn=null,cl=0,ri=0,ta=null,dl=-1,fl=0;function kt(){return(Be&6)!==0?Ae():dl!==-1?dl:dl=Ae()}function Jn(e){return(e.mode&1)===0?1:(Be&2)!==0&&dt!==0?dt&-dt:Qp.transition!==null?(fl===0&&(fl=Rn()),fl):(e=Pe,e!==0||(e=window.event,e=e===void 0?16:Ga(e.type)),e)}function Yt(e,t,n,i){if(50<ri)throw ri=0,ta=null,Error(u(185));br(e,n,i),((Be&2)===0||e!==lt)&&(e===lt&&((Be&2)===0&&(sl|=n),ot===4&&er(e,dt)),Mt(e,i),n===1&&Be===0&&(t.mode&1)===0&&(co=Ae()+500,Pi&&Gn()))}function Mt(e,t){var n=e.callbackNode;jt(e,t);var i=cn(e,e===lt?dt:0);if(i===0)n!==null&&Ge(n),e.callbackNode=null,e.callbackPriority=0;else if(t=i&-i,e.callbackPriority!==t){if(n!=null&&Ge(n),t===1)e.tag===0?$p(Gc.bind(null,e)):_u(Gc.bind(null,e)),Ap(function(){(Be&6)===0&&Gn()}),n=null;else{switch(Aa(i)){case 1:n=Bn;break;case 4:n=vn;break;case 16:n=un;break;case 536870912:n=jn;break;default:n=un}n=td(n,qc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function qc(e,t){if(dl=-1,fl=0,(Be&6)!==0)throw Error(u(327));var n=e.callbackNode;if(fo()&&e.callbackNode!==n)return null;var i=cn(e,e===lt?dt:0);if(i===0)return null;if((i&30)!==0||(i&e.expiredLanes)!==0||t)t=pl(e,i);else{t=i;var l=Be;Be|=2;var a=Yc();(lt!==e||dt!==t)&&(_n=null,co=Ae()+500,Tr(e,t));do try{cm();break}catch(y){Vc(e,y)}while(!0);bs(),ll.current=a,Be=l,et!==null?t=0:(lt=null,dt=0,t=ot)}if(t!==0){if(t===2&&(l=ft(e),l!==0&&(i=l,t=na(e,l))),t===1)throw n=ti,Tr(e,0),er(e,i),Mt(e,Ae()),n;if(t===6)er(e,i);else{if(l=e.current.alternate,(i&30)===0&&!am(l)&&(t=pl(e,i),t===2&&(a=ft(e),a!==0&&(i=a,t=na(e,a))),t===1))throw n=ti,Tr(e,0),er(e,i),Mt(e,Ae()),n;switch(e.finishedWork=l,e.finishedLanes=i,t){case 0:case 1:throw Error(u(345));case 2:Nr(e,Et,_n);break;case 3:if(er(e,i),(i&130023424)===i&&(t=Js+500-Ae(),10<t)){if(cn(e,0)!==0)break;if(l=e.suspendedLanes,(l&i)!==i){kt(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=as(Nr.bind(null,e,Et,_n),t);break}Nr(e,Et,_n);break;case 4:if(er(e,i),(i&4194240)===i)break;for(t=e.eventTimes,l=-1;0<i;){var d=31-Ne(i);a=1<<d,d=t[d],d>l&&(l=d),i&=~a}if(i=l,i=Ae()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*sm(i/1960))-i,10<i){e.timeoutHandle=as(Nr.bind(null,e,Et,_n),i);break}Nr(e,Et,_n);break;case 5:Nr(e,Et,_n);break;default:throw Error(u(329))}}}return Mt(e,Ae()),e.callbackNode===n?qc.bind(null,e):null}function na(e,t){var n=ni;return e.current.memoizedState.isDehydrated&&(Tr(e,t).flags|=256),e=pl(e,t),e!==2&&(t=Et,Et=n,t!==null&&ra(t)),e}function ra(e){Et===null?Et=e:Et.push.apply(Et,e)}function am(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var l=n[i],a=l.getSnapshot;l=l.value;try{if(!Qt(a(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function er(e,t){for(t&=~Xs,t&=~sl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ne(t),i=1<<n;e[n]=-1,t&=~i}}function Gc(e){if((Be&6)!==0)throw Error(u(327));fo();var t=cn(e,0);if((t&1)===0)return Mt(e,Ae()),null;var n=pl(e,t);if(e.tag!==0&&n===2){var i=ft(e);i!==0&&(t=i,n=na(e,i))}if(n===1)throw n=ti,Tr(e,0),er(e,t),Mt(e,Ae()),n;if(n===6)throw Error(u(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Nr(e,Et,_n),Mt(e,Ae()),null}function oa(e,t){var n=Be;Be|=1;try{return e(t)}finally{Be=n,Be===0&&(co=Ae()+500,Pi&&Gn())}}function Mr(e){Xn!==null&&Xn.tag===0&&(Be&6)===0&&fo();var t=Be;Be|=1;var n=Ot.transition,i=Pe;try{if(Ot.transition=null,Pe=1,e)return e()}finally{Pe=i,Ot.transition=n,Be=t,(Be&6)===0&&Gn()}}function ia(){Wt=uo.current,$e(uo)}function Tr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Dp(n)),et!==null)for(n=et.return;n!==null;){var i=n;switch(ms(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Di();break;case 3:lo(),$e(Ct),$e(pt),Es();break;case 5:Ss(i);break;case 4:lo();break;case 13:$e(He);break;case 19:$e(He);break;case 10:ks(i.type._context);break;case 22:case 23:ia()}n=n.return}if(lt=e,et=e=tr(e.current,null),dt=Wt=t,ot=0,ti=null,Xs=sl=Er=0,Et=ni=null,Cr!==null){for(t=0;t<Cr.length;t++)if(n=Cr[t],i=n.interleaved,i!==null){n.interleaved=null;var l=i.next,a=n.pending;if(a!==null){var d=a.next;a.next=l,i.next=d}n.pending=i}Cr=null}return e}function Vc(e,t){do{var n=et;try{if(bs(),Zi.current=el,Ki){for(var i=qe.memoizedState;i!==null;){var l=i.queue;l!==null&&(l.pending=null),i=i.next}Ki=!1}if(Fr=0,it=rt=qe=null,Yo=!1,Zo=0,Ks.current=null,n===null||n.return===null){ot=1,ti=t,et=null;break}e:{var a=e,d=n.return,y=n,C=t;if(t=dt,y.flags|=32768,C!==null&&typeof C=="object"&&typeof C.then=="function"){var W=C,X=y,te=X.tag;if((X.mode&1)===0&&(te===0||te===11||te===15)){var K=X.alternate;K?(X.updateQueue=K.updateQueue,X.memoizedState=K.memoizedState,X.lanes=K.lanes):(X.updateQueue=null,X.memoizedState=null)}var fe=bc(d);if(fe!==null){fe.flags&=-257,kc(fe,d,y,a,t),fe.mode&1&&yc(a,W,t),t=fe,C=W;var he=t.updateQueue;if(he===null){var ge=new Set;ge.add(C),t.updateQueue=ge}else he.add(C);break e}else{if((t&1)===0){yc(a,W,t),la();break e}C=Error(u(426))}}else if(Qe&&y.mode&1){var Ke=bc(d);if(Ke!==null){(Ke.flags&65536)===0&&(Ke.flags|=256),kc(Ke,d,y,a,t),xs(so(C,y));break e}}a=C=so(C,y),ot!==4&&(ot=2),ni===null?ni=[a]:ni.push(a),a=d;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var N=gc(a,C,t);$u(a,N);break e;case 1:y=C;var E=a.type,_=a.stateNode;if((a.flags&128)===0&&(typeof E.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Kn===null||!Kn.has(_)))){a.flags|=65536,t&=-t,a.lanes|=t;var ie=xc(a,y,t);$u(a,ie);break e}}a=a.return}while(a!==null)}Kc(n)}catch(xe){t=xe,et===n&&n!==null&&(et=n=n.return);continue}break}while(!0)}function Yc(){var e=ll.current;return ll.current=el,e===null?el:e}function la(){(ot===0||ot===3||ot===2)&&(ot=4),lt===null||(Er&268435455)===0&&(sl&268435455)===0||er(lt,dt)}function pl(e,t){var n=Be;Be|=2;var i=Yc();(lt!==e||dt!==t)&&(_n=null,Tr(e,t));do try{um();break}catch(l){Vc(e,l)}while(!0);if(bs(),Be=n,ll.current=i,et!==null)throw Error(u(261));return lt=null,dt=0,ot}function um(){for(;et!==null;)Zc(et)}function cm(){for(;et!==null&&!Ze();)Zc(et)}function Zc(e){var t=ed(e.alternate,e,Wt);e.memoizedProps=e.pendingProps,t===null?Kc(e):et=t,Ks.current=null}function Kc(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=nm(n,t,Wt),n!==null){et=n;return}}else{if(n=rm(n,t),n!==null){n.flags&=32767,et=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ot=6,et=null;return}}if(t=t.sibling,t!==null){et=t;return}et=t=e}while(t!==null);ot===0&&(ot=5)}function Nr(e,t,n){var i=Pe,l=Ot.transition;try{Ot.transition=null,Pe=1,dm(e,t,n,i)}finally{Ot.transition=l,Pe=i}return null}function dm(e,t,n,i){do fo();while(Xn!==null);if((Be&6)!==0)throw Error(u(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(u(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(vi(e,a),e===lt&&(et=lt=null,dt=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||ul||(ul=!0,td(un,function(){return fo(),null})),a=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||a){a=Ot.transition,Ot.transition=null;var d=Pe;Pe=1;var y=Be;Be|=4,Ks.current=null,im(e,n),Oc(n,e),Lp(ls),Ci=!!is,ls=is=null,e.current=n,lm(n),an(),Be=y,Pe=d,Ot.transition=a}else e.current=n;if(ul&&(ul=!1,Xn=e,cl=l),a=e.pendingLanes,a===0&&(Kn=null),Fe(n.stateNode),Mt(e,Ae()),t!==null)for(i=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],i(l.value,{componentStack:l.stack,digest:l.digest});if(al)throw al=!1,e=ea,ea=null,e;return(cl&1)!==0&&e.tag!==0&&fo(),a=e.pendingLanes,(a&1)!==0?e===ta?ri++:(ri=0,ta=e):ri=0,Gn(),null}function fo(){if(Xn!==null){var e=Aa(cl),t=Ot.transition,n=Pe;try{if(Ot.transition=null,Pe=16>e?16:e,Xn===null)var i=!1;else{if(e=Xn,Xn=null,cl=0,(Be&6)!==0)throw Error(u(331));var l=Be;for(Be|=4,me=e.current;me!==null;){var a=me,d=a.child;if((me.flags&16)!==0){var y=a.deletions;if(y!==null){for(var C=0;C<y.length;C++){var W=y[C];for(me=W;me!==null;){var X=me;switch(X.tag){case 0:case 11:case 15:ei(8,X,a)}var te=X.child;if(te!==null)te.return=X,me=te;else for(;me!==null;){X=me;var K=X.sibling,fe=X.return;if(Bc(X),X===W){me=null;break}if(K!==null){K.return=fe,me=K;break}me=fe}}}var he=a.alternate;if(he!==null){var ge=he.child;if(ge!==null){he.child=null;do{var Ke=ge.sibling;ge.sibling=null,ge=Ke}while(ge!==null)}}me=a}}if((a.subtreeFlags&2064)!==0&&d!==null)d.return=a,me=d;else e:for(;me!==null;){if(a=me,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:ei(9,a,a.return)}var N=a.sibling;if(N!==null){N.return=a.return,me=N;break e}me=a.return}}var E=e.current;for(me=E;me!==null;){d=me;var _=d.child;if((d.subtreeFlags&2064)!==0&&_!==null)_.return=d,me=_;else e:for(d=E;me!==null;){if(y=me,(y.flags&2048)!==0)try{switch(y.tag){case 0:case 11:case 15:il(9,y)}}catch(xe){Ye(y,y.return,xe)}if(y===d){me=null;break e}var ie=y.sibling;if(ie!==null){ie.return=y.return,me=ie;break e}me=y.return}}if(Be=l,Gn(),Ie&&typeof Ie.onPostCommitFiberRoot=="function")try{Ie.onPostCommitFiberRoot(ce,e)}catch{}i=!0}return i}finally{Pe=n,Ot.transition=t}}return!1}function Xc(e,t,n){t=so(n,t),t=gc(e,t,1),e=Yn(e,t,1),t=kt(),e!==null&&(br(e,1,t),Mt(e,t))}function Ye(e,t,n){if(e.tag===3)Xc(e,e,n);else for(;t!==null;){if(t.tag===3){Xc(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Kn===null||!Kn.has(i))){e=so(n,e),e=xc(t,e,1),t=Yn(t,e,1),e=kt(),t!==null&&(br(t,1,e),Mt(t,e));break}}t=t.return}}function fm(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),t=kt(),e.pingedLanes|=e.suspendedLanes&n,lt===e&&(dt&n)===n&&(ot===4||ot===3&&(dt&130023424)===dt&&500>Ae()-Js?Tr(e,0):Xs|=n),Mt(e,t)}function Jc(e,t){t===0&&((e.mode&1)===0?t=1:(t=wt,wt<<=1,(wt&130023424)===0&&(wt=4194304)));var n=kt();e=Tn(e,t),e!==null&&(br(e,t,n),Mt(e,n))}function pm(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Jc(e,n)}function mm(e,t){var n=0;switch(e.tag){case 13:var i=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(u(314))}i!==null&&i.delete(t),Jc(e,n)}var ed;ed=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ct.current)Ft=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Ft=!1,tm(e,t,n);Ft=(e.flags&131072)!==0}else Ft=!1,Qe&&(t.flags&1048576)!==0&&Iu(t,Ui,t.index);switch(t.lanes=0,t.tag){case 2:var i=t.type;rl(e,t),e=t.pendingProps;var l=Jr(t,pt.current);io(t,n),l=Ns(null,t,i,e,l,n);var a=Ls();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,St(i)?(a=!0,Ai(t)):a=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,js(t),l.updater=tl,t.stateNode=l,l._reactInternals=t,Rs(t,i,e,n),t=Os(null,t,i,!0,a,n)):(t.tag=0,Qe&&a&&ps(t),bt(null,t,l,n),t=t.child),t;case 16:i=t.elementType;e:{switch(rl(e,t),e=t.pendingProps,l=i._init,i=l(i._payload),t.type=i,l=t.tag=gm(i),e=qt(i,e),l){case 0:t=Ps(null,t,i,e,n);break e;case 1:t=Fc(null,t,i,e,n);break e;case 11:t=vc(null,t,i,e,n);break e;case 14:t=wc(null,t,i,qt(i.type,e),n);break e}throw Error(u(306,i,""))}return t;case 0:return i=t.type,l=t.pendingProps,l=t.elementType===i?l:qt(i,l),Ps(e,t,i,l,n);case 1:return i=t.type,l=t.pendingProps,l=t.elementType===i?l:qt(i,l),Fc(e,t,i,l,n);case 3:e:{if(Ec(t),e===null)throw Error(u(387));i=t.pendingProps,a=t.memoizedState,l=a.element,Uu(e,t),Vi(t,i,null,n);var d=t.memoizedState;if(i=d.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:d.cache,pendingSuspenseBoundaries:d.pendingSuspenseBoundaries,transitions:d.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){l=so(Error(u(423)),t),t=Mc(e,t,i,n,l);break e}else if(i!==l){l=so(Error(u(424)),t),t=Mc(e,t,i,n,l);break e}else for(zt=Qn(t.stateNode.containerInfo.firstChild),It=t,Qe=!0,Ht=null,n=Pu(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(no(),i===l){t=Ln(e,t,n);break e}bt(e,t,i,n)}t=t.child}return t;case 5:return Hu(t),e===null&&gs(t),i=t.type,l=t.pendingProps,a=e!==null?e.memoizedProps:null,d=l.children,ss(i,l)?d=null:a!==null&&ss(i,a)&&(t.flags|=32),Sc(e,t),bt(e,t,d,n),t.child;case 6:return e===null&&gs(t),null;case 13:return Tc(e,t,n);case 4:return Cs(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=ro(t,null,i,n):bt(e,t,i,n),t.child;case 11:return i=t.type,l=t.pendingProps,l=t.elementType===i?l:qt(i,l),vc(e,t,i,l,n);case 7:return bt(e,t,t.pendingProps,n),t.child;case 8:return bt(e,t,t.pendingProps.children,n),t.child;case 12:return bt(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(i=t.type._context,l=t.pendingProps,a=t.memoizedProps,d=l.value,Oe(Hi,i._currentValue),i._currentValue=d,a!==null)if(Qt(a.value,d)){if(a.children===l.children&&!Ct.current){t=Ln(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var y=a.dependencies;if(y!==null){d=a.child;for(var C=y.firstContext;C!==null;){if(C.context===i){if(a.tag===1){C=Nn(-1,n&-n),C.tag=2;var W=a.updateQueue;if(W!==null){W=W.shared;var X=W.pending;X===null?C.next=C:(C.next=X.next,X.next=C),W.pending=C}}a.lanes|=n,C=a.alternate,C!==null&&(C.lanes|=n),vs(a.return,n,t),y.lanes|=n;break}C=C.next}}else if(a.tag===10)d=a.type===t.type?null:a.child;else if(a.tag===18){if(d=a.return,d===null)throw Error(u(341));d.lanes|=n,y=d.alternate,y!==null&&(y.lanes|=n),vs(d,n,t),d=a.sibling}else d=a.child;if(d!==null)d.return=a;else for(d=a;d!==null;){if(d===t){d=null;break}if(a=d.sibling,a!==null){a.return=d.return,d=a;break}d=d.return}a=d}bt(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,i=t.pendingProps.children,io(t,n),l=At(l),i=i(l),t.flags|=1,bt(e,t,i,n),t.child;case 14:return i=t.type,l=qt(i,t.pendingProps),l=qt(i.type,l),wc(e,t,i,l,n);case 15:return jc(e,t,t.type,t.pendingProps,n);case 17:return i=t.type,l=t.pendingProps,l=t.elementType===i?l:qt(i,l),rl(e,t),t.tag=1,St(i)?(e=!0,Ai(t)):e=!1,io(t,n),mc(t,i,l),Rs(t,i,l,n),Os(null,t,i,!0,e,n);case 19:return Lc(e,t,n);case 22:return Cc(e,t,n)}throw Error(u(156,t.tag))};function td(e,t){return ve(e,t)}function hm(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ut(e,t,n,i){return new hm(e,t,n,i)}function sa(e){return e=e.prototype,!(!e||!e.isReactComponent)}function gm(e){if(typeof e=="function")return sa(e)?1:0;if(e!=null){if(e=e.$$typeof,e===J)return 11;if(e===ae)return 14}return 2}function tr(e,t){var n=e.alternate;return n===null?(n=Ut(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function ml(e,t,n,i,l,a){var d=2;if(i=e,typeof e=="function")sa(e)&&(d=1);else if(typeof e=="string")d=5;else e:switch(e){case g:return Lr(n.children,l,a,t);case m:d=8,l|=8;break;case k:return e=Ut(12,n,t,l|2),e.elementType=k,e.lanes=a,e;case H:return e=Ut(13,n,t,l),e.elementType=H,e.lanes=a,e;case oe:return e=Ut(19,n,t,l),e.elementType=oe,e.lanes=a,e;case se:return hl(n,l,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case P:d=10;break e;case ee:d=9;break e;case J:d=11;break e;case ae:d=14;break e;case de:d=16,i=null;break e}throw Error(u(130,e==null?e:typeof e,""))}return t=Ut(d,n,t,l),t.elementType=e,t.type=i,t.lanes=a,t}function Lr(e,t,n,i){return e=Ut(7,e,i,t),e.lanes=n,e}function hl(e,t,n,i){return e=Ut(22,e,i,t),e.elementType=se,e.lanes=n,e.stateNode={isHidden:!1},e}function aa(e,t,n){return e=Ut(6,e,null,t),e.lanes=n,e}function ua(e,t,n){return t=Ut(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function xm(e,t,n,i,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Cn(0),this.expirationTimes=Cn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Cn(0),this.identifierPrefix=i,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function ca(e,t,n,i,l,a,d,y,C){return e=new xm(e,t,n,y,C),t===1?(t=1,a===!0&&(t|=8)):t=0,a=Ut(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},js(a),e}function ym(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:R,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}function nd(e){if(!e)return qn;e=e._reactInternals;e:{if(L(e)!==e||e.tag!==1)throw Error(u(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(St(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(u(171))}if(e.tag===1){var n=e.type;if(St(n))return Nu(e,n,t)}return t}function rd(e,t,n,i,l,a,d,y,C){return e=ca(n,i,!0,e,l,a,d,y,C),e.context=nd(null),n=e.current,i=kt(),l=Jn(n),a=Nn(i,l),a.callback=t??null,Yn(n,a,l),e.current.lanes=l,br(e,l,i),Mt(e,i),e}function gl(e,t,n,i){var l=t.current,a=kt(),d=Jn(l);return n=nd(n),t.context===null?t.context=n:t.pendingContext=n,t=Nn(a,d),t.payload={element:e},i=i===void 0?null:i,i!==null&&(t.callback=i),e=Yn(l,t,d),e!==null&&(Yt(e,l,d,a),Gi(e,l,d)),d}function xl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function od(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function da(e,t){od(e,t),(e=e.alternate)&&od(e,t)}function bm(){return null}var id=typeof reportError=="function"?reportError:function(e){console.error(e)};function fa(e){this._internalRoot=e}yl.prototype.render=fa.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));gl(e,t,null,null)},yl.prototype.unmount=fa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Mr(function(){gl(null,e,null,null)}),t[Sn]=null}};function yl(e){this._internalRoot=e}yl.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ua();e={blockedOn:null,target:e,priority:t};for(var n=0;n<On.length&&t!==0&&t<On[n].priority;n++);On.splice(n,0,e),n===0&&Ha(e)}};function pa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function bl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ld(){}function km(e,t,n,i,l){if(l){if(typeof i=="function"){var a=i;i=function(){var W=xl(d);a.call(W)}}var d=rd(t,i,e,0,null,!1,!1,"",ld);return e._reactRootContainer=d,e[Sn]=d.current,Oo(e.nodeType===8?e.parentNode:e),Mr(),d}for(;l=e.lastChild;)e.removeChild(l);if(typeof i=="function"){var y=i;i=function(){var W=xl(C);y.call(W)}}var C=ca(e,0,!1,null,null,!1,!1,"",ld);return e._reactRootContainer=C,e[Sn]=C.current,Oo(e.nodeType===8?e.parentNode:e),Mr(function(){gl(t,C,n,i)}),C}function kl(e,t,n,i,l){var a=n._reactRootContainer;if(a){var d=a;if(typeof l=="function"){var y=l;l=function(){var C=xl(d);y.call(C)}}gl(t,d,e,l)}else d=km(n,t,e,l,i);return xl(d)}Pa=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=yt(t.pendingLanes);n!==0&&($r(t,n|1),Mt(t,Ae()),(Be&6)===0&&(co=Ae()+500,Gn()))}break;case 13:Mr(function(){var i=Tn(e,1);if(i!==null){var l=kt();Yt(i,e,1,l)}}),da(e,1)}},Dl=function(e){if(e.tag===13){var t=Tn(e,134217728);if(t!==null){var n=kt();Yt(t,e,134217728,n)}da(e,134217728)}},Oa=function(e){if(e.tag===13){var t=Jn(e),n=Tn(e,t);if(n!==null){var i=kt();Yt(n,e,t,i)}da(e,t)}},Ua=function(){return Pe},$a=function(e,t){var n=Pe;try{return Pe=e,t()}finally{Pe=n}},gr=function(e,t,n){switch(t){case"input":if(bn(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var l=Ri(i);if(!l)throw Error(u(90));yn(i),bn(i,l)}}}break;case"textarea":pr(e,n);break;case"select":t=n.value,t!=null&&tn(e,!!n.multiple,t,!1)}},xi=oa,yi=Mr;var vm={usingClientEntryPoint:!1,Events:[Qo,Kr,Ri,zn,gi,oa]},oi={findFiberByHostInstance:kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wm={bundleType:oi.bundleType,version:oi.version,rendererPackageName:oi.rendererPackageName,rendererConfig:oi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:I.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=We(e),e===null?null:e.stateNode},findFiberByHostInstance:oi.findFiberByHostInstance||bm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vl.isDisabled&&vl.supportsFiber)try{ce=vl.inject(wm),Ie=vl}catch{}}return Tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vm,Tt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!pa(t))throw Error(u(200));return ym(e,t,null,n)},Tt.createRoot=function(e,t){if(!pa(e))throw Error(u(299));var n=!1,i="",l=id;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=ca(e,1,!1,null,null,n,!1,i,l),e[Sn]=t.current,Oo(e.nodeType===8?e.parentNode:e),new fa(t)},Tt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=We(t),e=e===null?null:e.stateNode,e},Tt.flushSync=function(e){return Mr(e)},Tt.hydrate=function(e,t,n){if(!bl(t))throw Error(u(200));return kl(null,e,t,!0,n)},Tt.hydrateRoot=function(e,t,n){if(!pa(e))throw Error(u(405));var i=n!=null&&n.hydratedSources||null,l=!1,a="",d=id;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(d=n.onRecoverableError)),t=rd(t,null,e,1,n??null,l,!1,a,d),e[Sn]=t.current,Oo(e),i)for(e=0;e<i.length;e++)n=i[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new yl(t)},Tt.render=function(e,t,n){if(!bl(t))throw Error(u(200));return kl(null,e,t,!1,n)},Tt.unmountComponentAtNode=function(e){if(!bl(e))throw Error(u(40));return e._reactRootContainer?(Mr(function(){kl(null,null,e,!1,function(){e._reactRootContainer=null,e[Sn]=null})}),!0):!1},Tt.unstable_batchedUpdates=oa,Tt.unstable_renderSubtreeIntoContainer=function(e,t,n,i){if(!bl(n))throw Error(u(200));if(e==null||e._reactInternals===void 0)throw Error(u(38));return kl(e,t,n,!1,i)},Tt.version="18.3.1-next-f1338f8080-20240426",Tt}var md;function _m(){if(md)return ga.exports;md=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(s){console.error(s)}}return o(),ga.exports=Lm(),ga.exports}var hd;function Im(){if(hd)return wl;hd=1;var o=_m();return wl.createRoot=o.createRoot,wl.hydrateRoot=o.hydrateRoot,wl}var zm=Im();const Wm=""+new URL("bingfen-BWyu_Qi8.webp",import.meta.url).href,Bm=""+new URL("bingpijiu-CejraBE9.webp",import.meta.url).href,Rm=""+new URL("chaohefen-Da2FEsSj.webp",import.meta.url).href,Dm=""+new URL("choudoufu-CBl2pqxG.webp",import.meta.url).href,Am=""+new URL("guandongzhu-DsERjlVG.webp",import.meta.url).href,Pm=""+new URL("guobaorou-yrmmCaVW.webp",import.meta.url).href,Om=""+new URL("jianbingguozi-CKcQWWBs.webp",import.meta.url).href,Um=""+new URL("kaodianfenchang-C1fmFlnC.webp",import.meta.url).href,$m=""+new URL("kaolengmian-VvD63EpC.webp",import.meta.url).href,Qm=""+new URL("kaomianjin-DSOnRV2Y.webp",import.meta.url).href,Hm=""+new URL("kaoqiezi-DDhgIIvg.webp",import.meta.url).href,qm=""+new URL("kaoshenghao-CN1x_DdF.webp",import.meta.url).href,Gm=""+new URL("langyatudou-Bmo-wpTl.webp",import.meta.url).href,Vm=""+new URL("luyabo-tUyxeh6J.webp",import.meta.url).href,Ym=""+new URL("ningmengcha-BWPauHZf.webp",import.meta.url).href,Zm=""+new URL("paihuanggua-CAAlvdwV.webp",import.meta.url).href,Km=""+new URL("roujiamo-CYBDiEip.webp",import.meta.url).href,Xm=""+new URL("shengjianbao-BbpVmfYc.webp",import.meta.url).href,Jm=""+new URL("suanmeitang-D4ri8drR.webp",import.meta.url).href,e0=""+new URL("tiebanyouyu-B6gdWH38.webp",import.meta.url).href,t0=""+new URL("xiaolongxia-EMXK9DpZ.webp",import.meta.url).href,n0=""+new URL("yangrouchuan-BmEx0ER6.webp",import.meta.url).href,r0=""+new URL("yanshuimaodou-BdmGR0DE.webp",import.meta.url).href,o0=""+new URL("zhajiliu-CE9u7t10.webp",import.meta.url).href,Ea={yangrouchuan:n0,kaomianjin:Qm,choudoufu:Dm,kaolengmian:$m,zhajiliu:o0,xiaolongxia:t0,jianbingguozi:Om,bingpijiu:Bm,ningmengcha:Ym,bingfen:Wm,tiebanyouyu:e0,langyatudou:Gm,kaoshenghao:qm,roujiamo:Km,kaodianfenchang:Um,guandongzhu:Am,suanmeitang:Jm,kaoqiezi:Hm,shengjianbao:Xm,chaohefen:Rm,yanshuimaodou:r0,paihuanggua:Zm,guobaorou:Pm,luyabo:Vm};function i0(o){return Ea[o]}const l0=""+new URL("blogger_1-CGnPPqUw.webp",import.meta.url).href,s0=""+new URL("delivery_1-DorG6q-d.webp",import.meta.url).href,a0=""+new URL("drunk_1-CtqB5rgx.webp",import.meta.url).href,u0=""+new URL("foodie_1-eGdA_WAM.webp",import.meta.url).href,c0=""+new URL("normal_1-BJlmZmnW.webp",import.meta.url).href,d0=""+new URL("normal_2-D9dCGPO1.webp",import.meta.url).href,f0=""+new URL("normal_3-BGRkec1w.webp",import.meta.url).href,p0=""+new URL("normal_4-BlzG82nI.webp",import.meta.url).href,m0=""+new URL("blogger_1-CSh3qhzA.webp",import.meta.url).href,h0=""+new URL("delivery_1-Cbvi9I5D.webp",import.meta.url).href,g0=""+new URL("drunk_1-CB4-xL2L.webp",import.meta.url).href,x0=""+new URL("foodie_1-BTMM7exM.webp",import.meta.url).href,y0=""+new URL("normal_1-Co3LbAi4.webp",import.meta.url).href,b0=""+new URL("normal_2-CWvt9s15.webp",import.meta.url).href,k0=""+new URL("normal_3-B2upufOD.webp",import.meta.url).href,v0=""+new URL("normal_4-BgRM_wp_.webp",import.meta.url).href,w0=""+new URL("stall_lv1-_jycBB2u.webp",import.meta.url).href,j0=""+new URL("stall_lv2-CehXNXfr.webp",import.meta.url).href,C0=""+new URL("stall_lv3-BlZDJ5PK.webp",import.meta.url).href,S0=""+new URL("stall_lv4-CC5raeUD.webp",import.meta.url).href,F0=""+new URL("stall_lv5-DryQv8sY.webp",import.meta.url).href,Ma={1:w0,2:j0,3:C0,4:S0,5:F0},Jd=[c0,d0,f0,p0],ef=s0,tf=u0,nf=l0,rf=a0,Cl=[y0,b0,k0,v0],of=h0,lf=x0,sf=m0,af=g0;function uf(o,s){if(o==="delivery")return of;if(o==="foodie")return lf;if(o==="blogger")return sf;if(o==="drunk")return af;if(o!=="normal")return;if(!s)return Cl[0];const u=s.match(/([1-4])$/);if(u)return Cl[Number(u[1])-1];let p=0;for(let c=0;c<s.length;c+=1)p=p*31+s.charCodeAt(c)>>>0;return Cl[p%4]}const jl=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51];function gd(){if(typeof window>"u")return null;const o=window;return o.AudioContext??o.webkitAudioContext??null}class E0{constructor(){_r(this,"ctx",null);_r(this,"noiseBuffer",null);_r(this,"muted",!1);_r(this,"musicEnabled",!1);_r(this,"musicTimer",null);_r(this,"musicStep",0)}ensureContext(){if(this.muted)return null;try{if(!this.ctx){const s=gd();if(!s)return null;this.ctx=new s}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}catch{return null}}getNoiseBuffer(s){if(this.noiseBuffer&&this.noiseBuffer.sampleRate===s.sampleRate)return this.noiseBuffer;const u=Math.floor(s.sampleRate*.4),p=s.createBuffer(1,u,s.sampleRate),c=p.getChannelData(0);for(let f=0;f<u;f++)c[f]=Math.random()*2-1;return this.noiseBuffer=p,p}playTone(s,{freq:u,endFreq:p,type:c="sine",gain:f=.16,attack:h=.005,duration:w=.16,delay:j=0}){const v=s.currentTime+j,F=s.createOscillator(),M=s.createGain();F.type=c,F.frequency.setValueAtTime(Math.max(40,u),v),p!==void 0&&F.frequency.exponentialRampToValueAtTime(Math.max(40,p),v+w),M.gain.setValueAtTime(1e-4,v),M.gain.linearRampToValueAtTime(f,v+h),M.gain.exponentialRampToValueAtTime(1e-4,v+w),F.connect(M),M.connect(s.destination),F.start(v),F.stop(v+w+.02)}playNoise(s,{filterType:u="bandpass",freq:p=1600,q:c=3,gain:f=.12,duration:h=.04,delay:w=0}){const j=s.currentTime+w,v=s.createBufferSource();v.buffer=this.getNoiseBuffer(s);const F=s.createBiquadFilter();F.type=u,F.frequency.setValueAtTime(p,j),F.Q.setValueAtTime(c,j);const M=s.createGain();M.gain.setValueAtTime(1e-4,j),M.gain.linearRampToValueAtTime(f,j+.004),M.gain.exponentialRampToValueAtTime(1e-4,j+h),v.connect(F),F.connect(M),M.connect(s.destination),v.start(j),v.stop(j+h+.02)}unlock(){try{if(!this.ctx){const p=gd();if(!p)return;this.ctx=new p}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const s=this.ctx.createBuffer(1,1,22050),u=this.ctx.createBufferSource();u.buffer=s,u.connect(this.ctx.destination),u.start(0)}catch{}}isMuted(){return this.muted}setMuted(s){this.muted=s,s?this.stopMusicLoop():this.musicEnabled&&this.startMusicLoop()}playClick(){const s=this.ensureContext();s&&(this.playTone(s,{freq:720,endFreq:490,type:"triangle",gain:.11,duration:.05}),this.playNoise(s,{filterType:"highpass",freq:2200,q:1.5,gain:.04,duration:.02}))}playPick(){const s=this.ensureContext();s&&(this.playTone(s,{freq:920,endFreq:360,type:"triangle",gain:.18,attack:.002,duration:.055}),this.playTone(s,{freq:460,endFreq:260,type:"sine",gain:.12,attack:.002,duration:.045}),this.playNoise(s,{filterType:"bandpass",freq:1950,q:4.5,gain:.11,duration:.022}))}playToTray(){const s=this.ensureContext();s&&(this.playTone(s,{freq:1568,endFreq:1530,type:"sine",gain:.11,attack:.002,duration:.16}),this.playTone(s,{freq:2349,endFreq:2300,type:"sine",gain:.055,attack:.002,duration:.11}),this.playNoise(s,{filterType:"highpass",freq:3400,q:1.8,gain:.05,duration:.015}))}playServe(s=1){const u=this.ensureContext();if(!u)return;const p=Math.min(jl.length-1,Math.max(0,s-1)),c=jl[p];this.playTone(u,{freq:c,type:"triangle",gain:.16,attack:.004,duration:.17}),this.playTone(u,{freq:c*2,type:"sine",gain:.05,attack:.003,duration:.1}),this.playTone(u,{freq:c*1.25,type:"sine",gain:.12,attack:.004,duration:.22,delay:.055})}playChainServe(s){const u=this.ensureContext();if(!u)return;const p=Math.min(jl.length-1,Math.max(0,s-1)),c=jl[p];this.playTone(u,{freq:c,type:"triangle",gain:.17,attack:.003,duration:.2}),this.playTone(u,{freq:c*1.5,type:"sine",gain:.11,attack:.003,duration:.24,delay:.045}),s>=2&&this.playTone(u,{freq:c*2,type:"sine",gain:.065,attack:.003,duration:.16,delay:.07})}playCustomerComplete(){const s=this.ensureContext();if(!s)return;const u=[523.25,659.25,783.99,1046.5];u.forEach((p,c)=>{this.playTone(s,{freq:p,type:c===u.length-1?"sine":"triangle",gain:.11,duration:c===u.length-1?.34:.16,delay:c*.048})})}playUnlockTray(){const s=this.ensureContext();s&&(this.playNoise(s,{filterType:"bandpass",freq:1400,q:2.5,gain:.12,duration:.03}),this.playTone(s,{freq:783.99,type:"triangle",gain:.15,duration:.18,delay:.03}),this.playTone(s,{freq:1174.66,type:"sine",gain:.13,duration:.24,delay:.09}),this.playTone(s,{freq:1567.98,type:"sine",gain:.11,duration:.36,delay:.15}))}playUndo(){const s=this.ensureContext();s&&(this.playTone(s,{freq:659.25,endFreq:493.88,type:"triangle",gain:.12,duration:.11}),this.playTone(s,{freq:523.25,endFreq:392,type:"sine",gain:.08,duration:.12,delay:.05}))}playShuffle(){const s=this.ensureContext();s&&([{delay:0,freq:1450,gain:.14,duration:.085},{delay:.095,freq:1920,gain:.16,duration:.09},{delay:.195,freq:2350,gain:.13,duration:.095}].forEach(u=>{this.playNoise(s,{filterType:"bandpass",freq:u.freq,q:1.9,gain:u.gain,duration:u.duration,delay:u.delay})}),this.playTone(s,{freq:1380,endFreq:1310,type:"triangle",gain:.09,attack:.002,duration:.11,delay:.06}),this.playTone(s,{freq:2620,endFreq:2480,type:"sine",gain:.055,attack:.002,duration:.09,delay:.065}),this.playTone(s,{freq:523.25,endFreq:783.99,type:"triangle",gain:.1,attack:.004,duration:.16,delay:.23}))}playCallNext(){const s=this.ensureContext();s&&(this.playTone(s,{freq:987.77,type:"sine",gain:.14,attack:.002,duration:.22}),this.playTone(s,{freq:1975.53,type:"sine",gain:.055,attack:.002,duration:.14}),this.playNoise(s,{filterType:"highpass",freq:3800,q:1.2,gain:.04,duration:.014}),this.playTone(s,{freq:1318.51,type:"sine",gain:.15,attack:.002,duration:.34,delay:.11}),this.playTone(s,{freq:2637.02,type:"sine",gain:.06,attack:.002,duration:.2,delay:.112}))}playFoodieComplete(){const s=this.ensureContext();if(!s)return;this.playTone(s,{freq:196,endFreq:130.81,type:"triangle",gain:.2,attack:.004,duration:.22}),this.playTone(s,{freq:261.63,type:"sine",gain:.12,attack:.005,duration:.24,delay:.02});const u=[523.25,659.25,783.99,1046.5];u.forEach((p,c)=>{this.playTone(s,{freq:p,type:c===u.length-1?"sine":"triangle",gain:c===u.length-1?.14:.11,attack:.004,duration:c===u.length-1?.42:.2,delay:.06+c*.048})}),this.playTone(s,{freq:1567.98,type:"sine",gain:.06,attack:.005,duration:.36,delay:.22})}playBloggerPerfect(){const s=this.ensureContext();if(!s)return;this.playNoise(s,{filterType:"highpass",freq:2800,q:1.8,gain:.13,duration:.02}),this.playNoise(s,{filterType:"bandpass",freq:4200,q:2.2,gain:.1,duration:.018,delay:.038});const u=[659.25,783.99,880,1046.5,1318.51];u.forEach((p,c)=>{this.playTone(s,{freq:p,type:"sine",gain:c===u.length-1?.13:.1,attack:.003,duration:c===u.length-1?.42:.18,delay:.075+c*.052}),c>=2&&this.playTone(s,{freq:p*2,type:"sine",gain:.038,attack:.003,duration:.14,delay:.08+c*.052})})}playDrunkExtra(){const s=this.ensureContext();s&&(this.playNoise(s,{filterType:"highpass",freq:4200,q:1.4,gain:.045,duration:.012}),this.playTone(s,{freq:2489.02,endFreq:2460,type:"sine",gain:.11,attack:.001,duration:.22}),this.playTone(s,{freq:3729.31,endFreq:3690,type:"sine",gain:.05,attack:.001,duration:.14}),this.playTone(s,{freq:587.33,type:"triangle",gain:.14,attack:.003,duration:.14,delay:.07}),this.playTone(s,{freq:880,type:"sine",gain:.15,attack:.003,duration:.26,delay:.145}))}playDrunkComplete(){const s=this.ensureContext();if(!s)return;[{delay:0,base:1975.53,overtone:2959.96},{delay:.095,base:2217.46,overtone:3322.44}].forEach(p=>{this.playNoise(s,{filterType:"highpass",freq:3800,q:1.3,gain:.04,duration:.012,delay:p.delay}),this.playTone(s,{freq:p.base,type:"sine",gain:.1,attack:.001,duration:.18,delay:p.delay}),this.playTone(s,{freq:p.overtone,type:"sine",gain:.045,attack:.001,duration:.12,delay:p.delay})}),this.playTone(s,{freq:261.63,type:"sine",gain:.1,attack:.008,duration:.42,delay:.17});const u=[523.25,659.25,783.99,1046.5];u.forEach((p,c)=>{this.playTone(s,{freq:p,type:c===u.length-1?"sine":"triangle",gain:c===u.length-1?.12:.1,attack:.006,duration:c===u.length-1?.46:.3,delay:.18+c*.042})})}playTimerExpired(){const s=this.ensureContext();s&&(this.playTone(s,{freq:392,endFreq:349.23,type:"sine",gain:.11,duration:.18}),this.playTone(s,{freq:329.63,endFreq:293.66,type:"sine",gain:.1,duration:.24,delay:.12}))}playWin(){const s=this.ensureContext();if(!s)return;this.playNoise(s,{filterType:"bandpass",freq:1200,q:2,gain:.14,duration:.045}),this.playTone(s,{freq:2093,type:"sine",gain:.14,attack:.002,duration:.65,delay:.03}),this.playTone(s,{freq:3135.96,type:"sine",gain:.075,attack:.002,duration:.5,delay:.035}),[523.25,659.25,783.99,987.77,1174.66].forEach((p,c)=>{this.playTone(s,{freq:p,type:"triangle",gain:.1,duration:.45+c*.04,delay:.14+c*.065})})}playFail(){const s=this.ensureContext();if(!s)return;const u=[392,349.23,311.13,261.63];u.forEach((p,c)=>{this.playTone(s,{freq:p,endFreq:p*.94,type:"triangle",gain:.13,duration:c===u.length-1?.36:.15,delay:c*.11})})}playUpgrade(){const s=this.ensureContext();if(!s)return;const u=[523.25,659.25,783.99,1046.5,1318.51,1567.98];u.forEach((p,c)=>{this.playTone(s,{freq:p,type:c>=3?"sine":"triangle",gain:c===u.length-1?.14:.11,duration:c===u.length-1?.65:.22,delay:c*.075})}),this.playNoise(s,{filterType:"highpass",freq:4200,q:1,gain:.05,duration:.18,delay:.42})}startMusicLoop(){if(this.musicTimer||this.muted||!this.musicEnabled||typeof window>"u")return;const s=[261.63,0,329.63,392,329.63,0,293.66,261.63];this.musicTimer=setInterval(()=>{if(this.muted||!this.musicEnabled)return;const u=this.ensureContext();if(!u||u.state!=="running")return;const p=s[this.musicStep%s.length];p>0&&this.playTone(u,{freq:p,type:"sine",gain:.024,attack:.02,duration:.36}),this.musicStep%2===0&&this.playTone(u,{freq:130.81,type:"sine",gain:.02,attack:.01,duration:.25}),this.musicStep+=1},360)}stopMusicLoop(){this.musicTimer&&(clearInterval(this.musicTimer),this.musicTimer=null)}setMusicEnabled(s){this.musicEnabled=s,s&&!this.muted?(this.unlock(),this.startMusicLoop()):this.stopMusicLoop()}isMusicEnabled(){return this.musicEnabled}}const G=new E0,rr={bbq:"烧烤串",fried:"铁板/炸物",dish:"硬菜/卤煮",staple:"主食/煎饼",drink:"冰饮",dessert:"甜品"},Ll=["yangrouchuan","kaomianjin","choudoufu","kaolengmian","zhajiliu","xiaolongxia","jianbingguozi","bingpijiu","ningmengcha","bingfen"],cf=["tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang"],df=["kaoqiezi","shengjianbao","chaohefen","yanshuimaodou","paihuanggua","guobaorou","luyabo"],xd=[...Ll,...cf,...df],M0=["tiebanyouyu","kaodianfenchang","kaoqiezi","langyatudou","guobaorou","kaoshenghao","chaohefen","guandongzhu","yanshuimaodou","paihuanggua","luyabo","roujiamo","shengjianbao","suanmeitang"],T0=[...Ll,...M0],ff={yangrouchuan:{id:"yangrouchuan",name:"羊肉串",shortName:"羊肉串",category:"bbq",flavorTag:"炭火孜然",primaryColor:"#B84A27",accentColor:"#E5A93C",silhouetteHint:"斜向细长签子 + 肥瘦相间烤肉块与孜然粒",unlockWeek:1,phase:1,implemented:!0,caption:"滋啦冒油一撒孜然，隔壁猫都闻着味翻墙来排队了！"},kaomianjin:{id:"kaomianjin",name:"烤面筋",shortName:"烤面筋",category:"bbq",flavorTag:"Q弹酱香",primaryColor:"#C96F1A",accentColor:"#7A3B14",silhouetteHint:"粗签螺旋纹金褐面筋卷，刷亮红辣油",unlockWeek:1,phase:1,implemented:!0,caption:"拧成麻花也挡不住它弹牙，刷三遍辣酱才是灵魂。"},choudoufu:{id:"choudoufu",name:"臭豆腐",shortName:"臭豆腐",category:"fried",flavorTag:"外酥里爆",primaryColor:"#353038",accentColor:"#F04A38",silhouetteHint:"深灰黑方块叠放小纸碗，点缀红辣酱与青葱",unlockWeek:1,phase:1,implemented:!0,caption:"闻着想逃跑，咬一口真香警告！汤汁爆开记得吹吹。"},kaolengmian:{id:"kaolengmian",name:"烤冷面",shortName:"烤冷面",category:"fried",flavorTag:"酸甜拉丝",primaryColor:"#F2C14E",accentColor:"#C84B31",silhouetteHint:"金黄蛋皮卷切小段排成方盒，插着双齿竹签",unlockWeek:1,phase:1,implemented:!0,caption:"加蛋加肠多刷酸甜酱，趁热插起一块香到跺脚。"},zhajiliu:{id:"zhajiliu",name:"炸鸡柳",shortName:"炸鸡柳",category:"fried",flavorTag:"金脆咸香",primaryColor:"#D49456",accentColor:"#F7C957",silhouetteHint:"牛皮纸袋口探出数根金黄酥脆鸡柳条",unlockWeek:2,phase:1,implemented:!0,caption:"走路边走边掏袋子，咔嚓声响到全条街都回头看你。"},xiaolongxia:{id:"xiaolongxia",name:"麻辣小龙虾",shortName:"小龙虾",category:"dish",flavorTag:"麻辣过瘾",primaryColor:"#D93226",accentColor:"#FF8C42",silhouetteHint:"圆盘里大红弯身小龙虾张开一对大钳子",unlockWeek:3,phase:1,implemented:!0,caption:"戴上手套就放下手机，今夜没人能打断我剥虾大业！"},jianbingguozi:{id:"jianbingguozi",name:"煎饼果子",shortName:"煎饼果子",category:"staple",flavorTag:"酥脆管饱",primaryColor:"#E3BC7A",accentColor:"#6BBF59",silhouetteHint:"米黄扇形折角面饼，开口露出翠绿生菜与薄脆",unlockWeek:2,phase:1,implemented:!0,caption:"只要加两根油条和薄脆，夜宵摊上你就是最有排面的崽。"},bingpijiu:{id:"bingpijiu",name:"冰镇大绿棒子啤酒",shortName:"冰啤酒",category:"drink",flavorTag:"冰爽杀口",primaryColor:"#269453",accentColor:"#F8F4E6",silhouetteHint:"翠绿修长玻璃酒瓶带冰珠，瓶口冒白色泡沫",unlockWeek:1,phase:1,implemented:!0,caption:"瓶身凝着水珠咔一声撬开盖，白天的烦恼全被气泡带走。"},ningmengcha:{id:"ningmengcha",name:"手打柠檬茶",shortName:"柠檬茶",category:"drink",flavorTag:"暴打解腻",primaryColor:"#F5D547",accentColor:"#48B8A8",silhouetteHint:"透明高杯插吸管，漂浮鲜黄柠檬片与晶莹冰块",unlockWeek:1,phase:1,implemented:!0,caption:"暴打三十下才出魂，撸完两把重油烧烤喝一口秒回血。"},bingfen:{id:"bingfen",name:"红糖冰粉",shortName:"红糖冰粉",category:"dessert",flavorTag:"冰凉甜润",primaryColor:"#A84D28",accentColor:"#FF758F",silhouetteHint:"白瓷圆碗盛琥珀红糖果冻，顶铺粉红山楂与葡萄干",unlockWeek:3,phase:1,implemented:!0,caption:"辣到嘶哈嘶哈时的救命稻草，一勺滑溜溜冰到心坎里。"}},pf={tiebanyouyu:{id:"tiebanyouyu",name:"铁板鱿鱼",shortName:"铁板鱿鱼",category:"bbq",flavorTag:"脆弹酱爆",primaryColor:"#E86F68",accentColor:"#FFF0D6",silhouetteHint:"斜穿两根竹签的大片展开鱿鱼须，刷亮酱汁撒芝麻",unlockWeek:4,phase:2,implemented:!0,caption:"铁板一压滋滋冒白烟，鱿鱼须卷着甜辣酱香到十米外！"},langyatudou:{id:"langyatudou",name:"狼牙土豆",shortName:"狼牙土豆",category:"fried",flavorTag:"外糯里香",primaryColor:"#E5A93C",accentColor:"#C83E2B",silhouetteHint:"波浪锯齿条金黄土豆块盛在红底浅纸盒里，撒折耳根碎",unlockWeek:5,phase:2,implemented:!0,caption:"锯齿沟里裹满辣椒面和糖醋汁，端着纸碗边走边炫停不下来。"},kaoshenghao:{id:"kaoshenghao",name:"烤生蚝",shortName:"烤生蚝",category:"dish",flavorTag:"蒜蓉爆汁",primaryColor:"#8D99AE",accentColor:"#F4C95D",silhouetteHint:"不规则灰褐扇贝壳托起饱满乳白蚝肉与金黄蒜蓉粉丝",unlockWeek:6,phase:2,implemented:!0,caption:"炭火烤得原汤咕嘟冒泡，一勺金银蒜蓉倒下去直接封神！"},roujiamo:{id:"roujiamo",name:"肉夹馍",shortName:"肉夹馍",category:"staple",flavorTag:"酥脆卤香",primaryColor:"#D99B52",accentColor:"#7A3B1E",silhouetteHint:"虎背铁圈酥脆白吉馍横切开口，塞满肥瘦相间腊汁碎肉",unlockWeek:7,phase:2,implemented:!0,caption:"刚出炉的千层饼咔嚓掉渣，浇一勺老卤汤汁香迷糊了！"},kaodianfenchang:{id:"kaodianfenchang",name:"烤淀粉肠",shortName:"淀粉肠",category:"bbq",flavorTag:"开花焦脆",primaryColor:"#E0483E",accentColor:"#F7B538",silhouetteHint:"单根斜插竹签的红亮炸裂开花火腿肠，表面洒金黄辣椒面",unlockWeek:8,phase:2,implemented:!0,caption:"表皮炸成脆壳绽放成小花，撒上干碟孜然就是夜市顶流！"},guandongzhu:{id:"guandongzhu",name:"关东煮",shortName:"关东煮",category:"dish",flavorTag:"热汤鲜暖",primaryColor:"#C47F45",accentColor:"#7CC674",silhouetteHint:"暖褐手捧汤杯内露出竹签鱼丸、白萝卜块与海带结",unlockWeek:9,phase:2,implemented:!0,caption:"夜风一吹就想捧一杯热汤，甜辣酱配白萝卜暖到心窝里。"},suanmeitang:{id:"suanmeitang",name:"冰镇酸梅汤",shortName:"酸梅汤",category:"drink",flavorTag:"酸甜解辣",primaryColor:"#7A2853",accentColor:"#A7E8F2",silhouetteHint:"透明胖肚冰饮杯盛深紫红梅汤，顶漂冰块、山楂片与桂花",unlockWeek:10,phase:2,implemented:!0,caption:"乌梅山楂慢火熬出琥珀紫，嗦一口冰镇酸梅汤立马继续撸串！"}},mf={kaoqiezi:{id:"kaoqiezi",name:"烤茄子",shortName:"烤茄子",category:"bbq",flavorTag:"蒜香绵软",primaryColor:"#6D3B8E",accentColor:"#F6C945",silhouetteHint:"紫皮长茄剖开平摊，铺满金黄蒜蓉、小米辣与葱花",unlockWeek:11,phase:2,implemented:!0,caption:"炭火把茄肉烤得绵密化汁，一筷子下去蒜香直接往天灵盖冲！"},shengjianbao:{id:"shengjianbao",name:"生煎包",shortName:"生煎包",category:"staple",flavorTag:"底脆爆汤",primaryColor:"#F2E4CE",accentColor:"#4B9B5E",silhouetteHint:"雪白圆胖小包子挤在浅盘，顶撒黑芝麻葱花、底壳焦脆金黄",unlockWeek:12,phase:2,implemented:!0,caption:"咬破小口先嘬一口鲜甜热汤，底壳焦脆嘎吱响才是夜市顶流！"},chaohefen:{id:"chaohefen",name:"炒河粉",shortName:"炒河粉",category:"dish",flavorTag:"猛火锅气",primaryColor:"#7D4E24",accentColor:"#8ED081",silhouetteHint:"宽口浅碗盛酱褐油亮宽河粉，拌着爽脆绿豆芽与青菜段",unlockWeek:13,phase:2,implemented:!0,caption:"大火颠锅三十秒出锅气，粉条油润不断条，半夜炫一碗直接满血复活！"},yanshuimaodou:{id:"yanshuimaodou",name:"盐水毛豆",shortName:"盐水毛豆",category:"dish",flavorTag:"鲜脆下酒",primaryColor:"#67B845",accentColor:"#F2DC8A",silhouetteHint:"弯弯翠绿尖角毛豆荚堆成小山，点缀八角与干辣椒段",unlockWeek:14,phase:2,implemented:!0,caption:"左手冰啤右手毛豆，叭叭剥豆壳的节奏一响，夜宵吹牛局正式开场！"},paihuanggua:{id:"paihuanggua",name:"拍黄瓜",shortName:"拍黄瓜",category:"dish",flavorTag:"冰爽脆口",primaryColor:"#2EAD8F",accentColor:"#EF473A",silhouetteHint:"浅碟堆着鲜绿棱角拍黄瓜块，浇上红油蒜末与香菜叶",unlockWeek:15,phase:2,implemented:!0,caption:"刀背拍裂才挂汁！酸辣冰脆一口下去，连撸十串烧烤都不腻。"},guobaorou:{id:"guobaorou",name:"锅包肉",shortName:"锅包肉",category:"fried",flavorTag:"琥珀酸甜",primaryColor:"#F58231",accentColor:"#FFF3D1",silhouetteHint:"白瓷椭圆碟高高堆起金橙亮泽薄脆肉片，点缀葱丝胡萝卜丝",unlockWeek:16,phase:2,implemented:!0,caption:"外皮挂满晶亮糖醋汁，咬下去咔嚓一声酥到耳朵里，酸甜不呛鼻！"},luyabo:{id:"luyabo",name:"卤鸭脖",shortName:"卤鸭脖",category:"dish",flavorTag:"老卤麻辣",primaryColor:"#9E2A2B",accentColor:"#F4A261",silhouetteHint:"牛皮纸小盒斜躺几节酱红油亮切段弯骨卤鸭脖，撒满白芝麻",unlockWeek:17,phase:2,implemented:!0,caption:"越啃越有味、越辣越停不下来，骨缝里的老卤香气能嗦到天亮！"}},N0={...ff,...pf,...mf},$t=[...Ll.map(o=>ff[o]),...cf.map(o=>pf[o]),...df.map(o=>mf[o])];function lr(o){return N0[o]}function L0(o){return $t.filter(s=>s.unlockWeek===o)}const V="#3A2318",_0="#FFFFFF",I0=9.5,z0=11.5,W0={renderSilhouette:(o,s)=>r.jsxs("g",{fill:o,stroke:o,strokeWidth:s,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M13 87 L87 13",strokeWidth:s+3.2}),r.jsx("path",{d:"M26 62 L39 49 L49 59 L36 72 Z"}),r.jsx("path",{d:"M35 53 L47 41 L57 51 L45 63 Z"}),r.jsx("path",{d:"M44 43 L56 31 L67 42 L55 54 Z"}),r.jsx("path",{d:"M53 34 L64 23 L74 33 L63 44 Z"}),r.jsx("path",{d:"M62 24 L74 12 L84 22 L72 34 Z"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M13 87 L86 14",stroke:V,strokeWidth:"6.4"}),r.jsx("path",{d:"M13 87 L86 14",stroke:"#E4B879",strokeWidth:"3.2"}),r.jsx("path",{d:"M13 87 L21 79",stroke:"#8B5E34",strokeWidth:"3.2"}),r.jsx("path",{d:"M24 62 Q27 56 36 51 Q41 49 46 54 L49 59 Q46 66 37 72 Q30 74 26 68 Z",fill:"#A63F22",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M29 63 Q34 57 41 55",stroke:"#D96E42",strokeWidth:"2.2",fill:"none",opacity:"0.85"}),r.jsx("path",{d:"M33 68 Q39 65 44 60",stroke:"#6E2414",strokeWidth:"2",fill:"none",opacity:"0.7"}),r.jsx("path",{d:"M35 52 Q40 44 48 41 Q54 41 57 47 Q57 54 50 61 Q43 64 37 59 Z",fill:"#F6D092",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M40 50 Q45 45 51 45",stroke:"#FFF4D8",strokeWidth:"2.2",fill:"none"}),r.jsx("path",{d:"M43 58 Q49 56 53 51",stroke:"#C67B35",strokeWidth:"2",fill:"none",opacity:"0.75"}),r.jsx("path",{d:"M43 42 Q49 34 58 31 Q64 31 68 38 Q68 45 60 52 Q52 56 46 50 Z",fill:"#BA4826",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M49 41 Q55 35 62 35",stroke:"#E87A48",strokeWidth:"2.4",fill:"none",opacity:"0.85"}),r.jsx("path",{d:"M51 49 Q57 47 63 42",stroke:"#6D2212",strokeWidth:"2.1",fill:"none",opacity:"0.75"}),r.jsx("path",{d:"M54 32 Q59 25 66 23 Q72 24 75 30 Q74 37 67 42 Q60 44 55 38 Z",fill:"#E9A35B",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M58 30 Q64 26 69 27",stroke:"#FFE9BE",strokeWidth:"2",fill:"none"}),r.jsx("path",{d:"M59 38 Q66 37 70 32",stroke:"#9B3C1B",strokeWidth:"2",fill:"none",opacity:"0.7"}),r.jsx("path",{d:"M62 23 Q67 16 74 14 Q81 14 84 20 Q83 27 76 32 Q69 34 64 29 Z",fill:"#9F3B1F",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M67 21 Q72 17 78 18",stroke:"#DE6F3F",strokeWidth:"2.2",fill:"none"}),r.jsx("ellipse",{cx:"34",cy:"60",rx:"2.1",ry:"1.1",transform:"rotate(-30 34 60)",fill:"#F9C74F",stroke:V,strokeWidth:"0.9"}),r.jsx("ellipse",{cx:"44",cy:"54",rx:"2",ry:"1",transform:"rotate(20 44 54)",fill:"#F9C74F",stroke:V,strokeWidth:"0.9"}),r.jsx("ellipse",{cx:"56",cy:"44",rx:"2.2",ry:"1.1",transform:"rotate(-40 56 44)",fill:"#F9C74F",stroke:V,strokeWidth:"0.9"}),r.jsx("ellipse",{cx:"66",cy:"31",rx:"2",ry:"1",transform:"rotate(35 66 31)",fill:"#F9C74F",stroke:V,strokeWidth:"0.9"}),r.jsx("ellipse",{cx:"73",cy:"23",rx:"2",ry:"1",transform:"rotate(-15 73 23)",fill:"#F9C74F",stroke:V,strokeWidth:"0.9"}),r.jsx("circle",{cx:"40",cy:"64",r:"1.7",fill:"#F03E2E"}),r.jsx("circle",{cx:"52",cy:"37",r:"1.8",fill:"#F03E2E"}),r.jsx("circle",{cx:"62",cy:"46",r:"1.5",fill:"#F03E2E"}),r.jsx("circle",{cx:"77",cy:"26",r:"1.6",fill:"#F03E2E"}),r.jsx("circle",{cx:"48",cy:"47",r:"1.3",fill:"#FFF7E2"}),r.jsx("circle",{cx:"59",cy:"41",r:"1.3",fill:"#FFF7E2"}),r.jsx("circle",{cx:"69",cy:"20",r:"1.3",fill:"#FFF7E2"})]})},B0={renderSilhouette:(o,s)=>r.jsxs("g",{fill:o,stroke:o,strokeWidth:s,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M22 86 L79 14",strokeWidth:s+3.2}),r.jsx("path",{d:"M25 66 C20 56 31 44 37 47 C36 37 45 27 52 31 C52 21 63 14 70 21 C76 26 73 36 67 39 C68 48 59 57 52 55 C52 64 41 73 33 70 Z"}),r.jsx("ellipse",{cx:"49",cy:"47",rx:"15",ry:"26",transform:"rotate(38 49 47)"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M20 88 L81 12",stroke:V,strokeWidth:"6.4"}),r.jsx("path",{d:"M20 88 L81 12",stroke:"#E5B97B",strokeWidth:"3.2"}),r.jsxs("g",{transform:"rotate(38 50 48)",children:[r.jsx("rect",{x:"36",y:"22",width:"28",height:"50",rx:"12",fill:"#9E3B14",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M35 28 Q50 18 65 25 Q68 31 63 35 Q49 29 35 36 Q31 32 35 28 Z",fill:"#E58B20",stroke:V,strokeWidth:"2.6"}),r.jsx("path",{d:"M40 27 Q51 22 60 27",stroke:"#FFD175",strokeWidth:"2.2",fill:"none"}),r.jsx("path",{d:"M34 38 Q50 28 66 36 Q69 42 63 46 Q49 39 35 46 Q30 42 34 38 Z",fill:"#D46C16",stroke:V,strokeWidth:"2.6"}),r.jsx("path",{d:"M39 37 Q50 32 61 37",stroke:"#FFC45E",strokeWidth:"2.2",fill:"none"}),r.jsx("path",{d:"M34 48 Q50 38 66 46 Q69 52 63 56 Q49 49 35 56 Q30 52 34 48 Z",fill:"#E88F22",stroke:V,strokeWidth:"2.6"}),r.jsx("path",{d:"M39 47 Q50 42 61 47",stroke:"#FFD983",strokeWidth:"2.2",fill:"none"}),r.jsx("path",{d:"M34 58 Q50 48 66 56 Q69 62 63 66 Q49 59 35 66 Q30 62 34 58 Z",fill:"#CE6114",stroke:V,strokeWidth:"2.6"}),r.jsx("path",{d:"M39 57 Q50 52 61 57",stroke:"#FFB954",strokeWidth:"2.1",fill:"none"}),r.jsx("path",{d:"M36 67 Q50 59 64 66 Q65 72 58 75 Q46 76 38 72 Z",fill:"#DF7A1B",stroke:V,strokeWidth:"2.6"}),r.jsx("path",{d:"M44 26 Q47 32 45 36",stroke:"#C82F1D",strokeWidth:"2.2",fill:"none",opacity:"0.8"}),r.jsx("path",{d:"M56 38 Q59 45 56 50",stroke:"#C82F1D",strokeWidth:"2.2",fill:"none",opacity:"0.8"}),r.jsx("path",{d:"M43 52 Q46 58 44 63",stroke:"#C82F1D",strokeWidth:"2.2",fill:"none",opacity:"0.8"}),r.jsx("ellipse",{cx:"47",cy:"27",rx:"1.6",ry:"0.9",fill:"#FFF7E2"}),r.jsx("ellipse",{cx:"56",cy:"36",rx:"1.6",ry:"0.9",fill:"#FFF7E2"}),r.jsx("ellipse",{cx:"43",cy:"46",rx:"1.6",ry:"0.9",fill:"#FFF7E2"}),r.jsx("ellipse",{cx:"54",cy:"56",rx:"1.6",ry:"0.9",fill:"#FFF7E2"}),r.jsx("ellipse",{cx:"48",cy:"67",rx:"1.5",ry:"0.9",fill:"#FFF7E2"}),r.jsx("circle",{cx:"58",cy:"47",r:"1.7",fill:"#5CB85C"}),r.jsx("circle",{cx:"42",cy:"36",r:"1.5",fill:"#5CB85C"}),r.jsx("circle",{cx:"53",cy:"64",r:"1.5",fill:"#5CB85C"})]}),r.jsx("circle",{cx:"77",cy:"17",r:"1.4",fill:"#FFF4DC",opacity:"0.8"})]})},R0={renderSilhouette:(o,s)=>r.jsxs("g",{fill:o,stroke:o,strokeWidth:s,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("ellipse",{cx:"50",cy:"57",rx:"37",ry:"30"}),r.jsx("path",{d:"M18 32 C12 20 26 11 36 22 C40 27 36 36 29 37 Z"}),r.jsx("path",{d:"M82 32 C88 20 74 11 64 22 C60 27 64 36 71 37 Z"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("ellipse",{cx:"50",cy:"57",rx:"37",ry:"29",fill:"#EDF6F5",stroke:V,strokeWidth:"3"}),r.jsx("ellipse",{cx:"50",cy:"56",rx:"30",ry:"22.5",fill:"#D5ECEA",stroke:"#7BA6A3",strokeWidth:"1.6"}),r.jsx("ellipse",{cx:"50",cy:"58",rx:"22",ry:"15",fill:"#E96B3D",opacity:"0.28"}),r.jsx("circle",{cx:"24",cy:"60",r:"4.5",fill:"#5CC45A",stroke:V,strokeWidth:"1.6"}),r.jsx("circle",{cx:"77",cy:"62",r:"4.2",fill:"#5CC45A",stroke:V,strokeWidth:"1.6"}),r.jsx("circle",{cx:"30",cy:"67",r:"3.2",fill:"#46A845",stroke:V,strokeWidth:"1.3"}),r.jsxs("g",{stroke:V,strokeWidth:"4.2",fill:"none",children:[r.jsx("path",{d:"M35 49 L23 51"}),r.jsx("path",{d:"M34 56 L22 60"}),r.jsx("path",{d:"M36 63 L26 69"}),r.jsx("path",{d:"M65 49 L77 51"}),r.jsx("path",{d:"M66 56 L78 60"}),r.jsx("path",{d:"M64 63 L74 69"})]}),r.jsxs("g",{stroke:"#E33A28",strokeWidth:"2",fill:"none",children:[r.jsx("path",{d:"M35 49 L23 51"}),r.jsx("path",{d:"M34 56 L22 60"}),r.jsx("path",{d:"M36 63 L26 69"}),r.jsx("path",{d:"M65 49 L77 51"}),r.jsx("path",{d:"M66 56 L78 60"}),r.jsx("path",{d:"M64 63 L74 69"})]}),r.jsx("path",{d:"M39 42 L31 35",stroke:V,strokeWidth:"7"}),r.jsx("path",{d:"M39 42 L31 35",stroke:"#DF2E22",strokeWidth:"3.6"}),r.jsx("path",{d:"M61 42 L69 35",stroke:V,strokeWidth:"7"}),r.jsx("path",{d:"M61 42 L69 35",stroke:"#DF2E22",strokeWidth:"3.6"}),r.jsx("path",{d:"M32 37 C22 39 14 29 18 20 C20 15 26 15 29 21 L26 27 L33 23 C37 26 37 33 32 37 Z",fill:"#E02B1F",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M21 24 Q22 20 25 21",stroke:"#FFAA66",strokeWidth:"2",fill:"none"}),r.jsx("path",{d:"M68 37 C78 39 86 29 82 20 C80 15 74 15 71 21 L74 27 L67 23 C63 26 63 33 68 37 Z",fill:"#E02B1F",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M79 24 Q78 20 75 21",stroke:"#FFAA66",strokeWidth:"2",fill:"none"}),r.jsx("path",{d:"M45 33 Q36 22 29 14",stroke:V,strokeWidth:"2.2",fill:"none"}),r.jsx("path",{d:"M55 33 Q64 22 71 14",stroke:V,strokeWidth:"2.2",fill:"none"}),r.jsx("ellipse",{cx:"42",cy:"76",rx:"6.5",ry:"4.5",transform:"rotate(-24 42 76)",fill:"#C62218",stroke:V,strokeWidth:"2.4"}),r.jsx("ellipse",{cx:"58",cy:"76",rx:"6.5",ry:"4.5",transform:"rotate(24 58 76)",fill:"#C62218",stroke:V,strokeWidth:"2.4"}),r.jsx("ellipse",{cx:"50",cy:"78",rx:"6",ry:"5",fill:"#DF2B20",stroke:V,strokeWidth:"2.4"}),r.jsx("rect",{x:"38",y:"64",width:"24",height:"10",rx:"5",fill:"#D1261C",stroke:V,strokeWidth:"2.6"}),r.jsx("rect",{x:"36",y:"56",width:"28",height:"10.5",rx:"5",fill:"#DF2B20",stroke:V,strokeWidth:"2.6"}),r.jsx("rect",{x:"35",y:"48",width:"30",height:"10.5",rx:"5",fill:"#EC392A",stroke:V,strokeWidth:"2.6"}),r.jsx("path",{d:"M36 52 C34 38 40 29 50 28 C60 29 66 38 64 52 Q50 56 36 52 Z",fill:"#E52D21",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M42 36 Q47 32 53 34",stroke:"#FFA564",strokeWidth:"2.6",fill:"none"}),r.jsx("path",{d:"M41 53 Q50 51 58 53",stroke:"#FF8D4F",strokeWidth:"1.9",fill:"none",opacity:"0.85"}),r.jsx("path",{d:"M42 61 Q50 59 57 61",stroke:"#FF8D4F",strokeWidth:"1.8",fill:"none",opacity:"0.8"}),r.jsx("circle",{cx:"43.5",cy:"34",r:"2.6",fill:V}),r.jsx("circle",{cx:"56.5",cy:"34",r:"2.6",fill:V}),r.jsx("circle",{cx:"42.7",cy:"33.2",r:"0.9",fill:"#FFFFFF"}),r.jsx("circle",{cx:"55.7",cy:"33.2",r:"0.9",fill:"#FFFFFF"}),r.jsx("circle",{cx:"24",cy:"48",r:"2",fill:"#FFF080",opacity:"0.9"}),r.jsx("circle",{cx:"76",cy:"49",r:"1.8",fill:"#FFF080",opacity:"0.9"})]})},D0={renderSilhouette:(o,s)=>r.jsxs("g",{fill:o,stroke:o,strokeWidth:s,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M16 37 C16 20 33 14 44 21 C54 11 72 15 74 28 C84 27 87 38 78 44 L22 44 Z"}),r.jsx("path",{d:"M13 38 L87 38 L58 84 Q50 90 42 84 Z"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M17 42 C14 31 24 22 33 27 C36 16 52 15 57 25 C67 18 82 26 78 40 Z",fill:"#66C452",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M27 36 Q32 28 38 26 M48 33 Q52 24 59 24 M65 36 Q68 30 72 30",stroke:"#A8EC8D",strokeWidth:"2.1",fill:"none"}),r.jsx("path",{d:"M31 39 L38 23 L66 25 L68 41 Z",fill:"#F69F2C",stroke:V,strokeWidth:"2.6"}),r.jsx("path",{d:"M40 28 L61 29 M41 34 L59 35",stroke:"#FFE394",strokeWidth:"2",opacity:"0.85"}),r.jsx("path",{d:"M39 39 Q50 32 62 39",stroke:"#7A3617",strokeWidth:"4.5",fill:"none"}),r.jsx("path",{d:"M14 39 L53 45 L46 84 Q42 85 38 80 Z",fill:"#DCAB5C",stroke:V,strokeWidth:"3"}),r.jsx("path",{d:"M86 39 L28 45 L42 83 Q50 88 57 82 Z",fill:"#EDD08C",stroke:V,strokeWidth:"3"}),r.jsx("path",{d:"M48 48 Q62 47 71 54 Q63 63 51 60 Z",fill:"#F9DB6D",opacity:"0.8"}),r.jsx("path",{d:"M38 56 Q48 64 56 68 Q46 72 41 66 Z",fill:"#F7CF55",opacity:"0.7"}),r.jsx("path",{d:"M41 48 L74 44",stroke:"#FFF4D2",strokeWidth:"2.2",opacity:"0.75"}),r.jsx("circle",{cx:"48",cy:"52",r:"1.4",fill:V}),r.jsx("circle",{cx:"62",cy:"51",r:"1.4",fill:V}),r.jsx("circle",{cx:"56",cy:"59",r:"1.4",fill:V}),r.jsx("circle",{cx:"46",cy:"65",r:"1.4",fill:V}),r.jsx("circle",{cx:"52",cy:"73",r:"1.3",fill:V}),r.jsx("circle",{cx:"66",cy:"46",r:"1.2",fill:V}),r.jsx("rect",{x:"52",y:"54",width:"4.2",height:"2.2",rx:"1",transform:"rotate(-18 54 55)",fill:"#52BA59",stroke:V,strokeWidth:"0.7"}),r.jsx("rect",{x:"61",y:"57",width:"3.8",height:"2",rx:"1",transform:"rotate(24 63 58)",fill:"#52BA59",stroke:V,strokeWidth:"0.7"}),r.jsx("rect",{x:"44",y:"60",width:"3.8",height:"2",rx:"1",transform:"rotate(-28 46 61)",fill:"#52BA59",stroke:V,strokeWidth:"0.7"}),r.jsx("path",{d:"M36 69 Q50 74 64 69 L57 82 Q50 88 43 82 Z",fill:"#FFF8EC",stroke:V,strokeWidth:"2.5"}),r.jsx("path",{d:"M40 75 Q50 79 60 75",stroke:"#E05D44",strokeWidth:"2.2",fill:"none"})]})},A0={renderSilhouette:(o,s)=>r.jsxs("g",{fill:o,stroke:o,strokeWidth:s,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("circle",{cx:"50",cy:"14",r:"9"}),r.jsx("circle",{cx:"43",cy:"19",r:"5"}),r.jsx("circle",{cx:"57",cy:"20",r:"5.5"}),r.jsx("rect",{x:"43",y:"18",width:"14",height:"22",rx:"4"}),r.jsx("path",{d:"M43 35 Q31 41 31 53 L31 82 Q31 89 50 89 Q69 89 69 82 L69 53 Q69 41 57 35 Z"})]}),renderArtwork:({uid:o})=>{const s=`beer-glass-${o}`;return r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:s,x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[r.jsx("stop",{offset:"0%",stopColor:"#147A3E"}),r.jsx("stop",{offset:"32%",stopColor:"#26AD5F"}),r.jsx("stop",{offset:"72%",stopColor:"#1D934E"}),r.jsx("stop",{offset:"100%",stopColor:"#0E5E2E"})]})}),r.jsx("path",{d:"M44 19 L56 19 L56 34 Q68 41 68 53 L68 82 Q68 89 50 89 Q32 89 32 82 L32 53 Q32 41 44 34 Z",fill:`url(#${s})`,stroke:V,strokeWidth:"3"}),r.jsx("rect",{x:"43.5",y:"25",width:"13",height:"6",rx:"1.5",fill:"#F2CA52",stroke:V,strokeWidth:"2"}),r.jsx("path",{d:"M38 50 L38 80",stroke:"#9EF2B8",strokeWidth:"3.6",opacity:"0.65"}),r.jsx("path",{d:"M47 22 L47 33",stroke:"#9EF2B8",strokeWidth:"2",opacity:"0.6"}),r.jsx("rect",{x:"33.5",y:"53",width:"33",height:"24",rx:"4",fill:"#FFF8E6",stroke:V,strokeWidth:"2.4"}),r.jsx("rect",{x:"35",y:"55",width:"30",height:"7",rx:"2",fill:"#D9362B"}),r.jsx("circle",{cx:"50",cy:"68.5",r:"5.5",fill:"#F5C33B",stroke:V,strokeWidth:"1.5"}),r.jsx("path",{d:"M50 64.8 L51.1 67.3 L53.8 67.5 L51.7 69.3 L52.3 71.9 L50 70.5 L47.7 71.9 L48.3 69.3 L46.2 67.5 L48.9 67.3 Z",fill:"#D9362B"}),r.jsx("path",{d:"M37 68.5 L42.5 68.5 M57.5 68.5 L63 68.5",stroke:"#1E9B52",strokeWidth:"2"}),r.jsx("path",{d:"M41 21 C38 17 41 11 46 12 C47 7 55 7 57 12 C62 12 63 19 59 22 C58 28 54 27 52 24 C49 28 45 27 45 22 Z",fill:"#FFFDF6",stroke:V,strokeWidth:"2.5"}),r.jsx("circle",{cx:"48",cy:"14",r:"1.8",fill:"#E3F2EC"}),r.jsx("circle",{cx:"54",cy:"16",r:"1.5",fill:"#E3F2EC"}),r.jsx("circle",{cx:"63",cy:"11",r:"2.2",fill:"#FFFDF6",stroke:V,strokeWidth:"1.3"}),r.jsx("circle",{cx:"62",cy:"48",r:"2.2",fill:"#C9F7E4",stroke:"#116938",strokeWidth:"1.1"}),r.jsx("circle",{cx:"38",cy:"44",r:"1.7",fill:"#C9F7E4",stroke:"#116938",strokeWidth:"1"}),r.jsx("circle",{cx:"61",cy:"81",r:"1.9",fill:"#C9F7E4",stroke:"#116938",strokeWidth:"1"})]})}},P0={renderSilhouette:(o,s)=>r.jsxs("g",{fill:o,stroke:o,strokeWidth:s,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M53 33 L68 11",strokeWidth:s+4}),r.jsx("rect",{x:"24",y:"29",width:"52",height:"10",rx:"5"}),r.jsx("path",{d:"M27 36 L73 36 L65 86 Q50 90 35 86 Z"})]}),renderArtwork:({uid:o})=>{const s=`lemon-tea-${o}`;return r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:s,x1:"0%",y1:"0%",x2:"0%",y2:"100%",children:[r.jsx("stop",{offset:"0%",stopColor:"#FFE657"}),r.jsx("stop",{offset:"55%",stopColor:"#F5B42F"}),r.jsx("stop",{offset:"100%",stopColor:"#D67C22"})]})}),r.jsx("path",{d:"M53 34 L69 11",stroke:V,strokeWidth:"9.5"}),r.jsx("path",{d:"M53 34 L69 11",stroke:"#36C2AD",strokeWidth:"5.2"}),r.jsx("path",{d:"M55 29 L67 13",stroke:"#9DF0E2",strokeWidth:"1.7",opacity:"0.85"}),r.jsx("path",{d:"M52 38 L44 80",stroke:"#289A88",strokeWidth:"4.2",opacity:"0.35"}),r.jsx("path",{d:"M27 37 L73 37 L65 86 Q50 90 35 86 Z",fill:"#FFFDF2",stroke:V,strokeWidth:"3"}),r.jsx("path",{d:"M29 44 Q50 40 71 44 L64 84 Q50 88 36 84 Z",fill:`url(#${s})`}),r.jsx("path",{d:"M31 44 Q50 41 69 44",stroke:"#FFF9CC",strokeWidth:"2.4",fill:"none"}),r.jsxs("g",{opacity:"0.88",children:[r.jsx("rect",{x:"33",y:"48",width:"13",height:"12",rx:"2.5",transform:"rotate(-14 39 54)",fill:"#E6FBFF",stroke:"#75BFC9",strokeWidth:"1.4"}),r.jsx("rect",{x:"52",y:"49",width:"12",height:"11",rx:"2.5",transform:"rotate(16 58 54)",fill:"#E6FBFF",stroke:"#75BFC9",strokeWidth:"1.4"}),r.jsx("rect",{x:"42",y:"65",width:"12",height:"11",rx:"2.5",transform:"rotate(-8 48 70)",fill:"#D9F6FC",stroke:"#75BFC9",strokeWidth:"1.3"})]}),r.jsxs("g",{transform:"rotate(-18 44 63)",children:[r.jsx("circle",{cx:"44",cy:"63",r:"10.5",fill:"#FDE047",stroke:V,strokeWidth:"2"}),r.jsx("circle",{cx:"44",cy:"63",r:"8",fill:"#FFF2A6"}),r.jsx("path",{d:"M44 55 L44 71 M36 63 L52 63 M38.5 57.5 L49.5 68.5 M49.5 57.5 L38.5 68.5",stroke:"#F4BD26",strokeWidth:"1.5"})]}),r.jsxs("g",{transform:"rotate(24 58 72)",children:[r.jsx("circle",{cx:"58",cy:"72",r:"8.2",fill:"#5CC45A",stroke:V,strokeWidth:"1.9"}),r.jsx("circle",{cx:"58",cy:"72",r:"6",fill:"#C9F2A8"}),r.jsx("path",{d:"M58 66 L58 78 M52 72 L64 72",stroke:"#5CC45A",strokeWidth:"1.3"})]}),r.jsx("path",{d:"M32 45 L37 79",stroke:"#FFFFFF",strokeWidth:"3",opacity:"0.6"}),r.jsx("rect",{x:"23.5",y:"30",width:"53",height:"9",rx:"4.5",fill:"#FFFDF5",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M28 33 L72 33",stroke:"#E0F7F4",strokeWidth:"2",opacity:"0.8"}),r.jsx("path",{d:"M39 30 Q33 21 43 22 Q46 27 39 30 Z",fill:"#46C96E",stroke:V,strokeWidth:"1.8"})]})}},O0={renderSilhouette:(o,s)=>r.jsxs("g",{fill:o,stroke:o,strokeWidth:s,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M62 42 L81 18",strokeWidth:s+3}),r.jsx("ellipse",{cx:"50",cy:"40",rx:"33",ry:"15"}),r.jsx("path",{d:"M13 43 C13 73 27 83 37 84 L37 88 L63 88 L63 84 C73 83 87 73 87 43 Z"})]}),renderArtwork:({uid:o})=>{const s=`bingfen-jelly-${o}`;return r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("defs",{children:r.jsxs("radialGradient",{id:s,cx:"42%",cy:"38%",r:"65%",children:[r.jsx("stop",{offset:"0%",stopColor:"#E69A52"}),r.jsx("stop",{offset:"60%",stopColor:"#B85626"}),r.jsx("stop",{offset:"100%",stopColor:"#7D2F14"})]})}),r.jsx("path",{d:"M61 42 L81 18",stroke:V,strokeWidth:"7.8"}),r.jsx("path",{d:"M61 42 L81 18",stroke:"#E8EEF2",strokeWidth:"3.8"}),r.jsx("circle",{cx:"81",cy:"18",r:"2.6",fill:"#FFFFFF",stroke:V,strokeWidth:"1.5"}),r.jsx("ellipse",{cx:"50",cy:"43",rx:"36",ry:"14",fill:"#FFF8EE",stroke:V,strokeWidth:"3"}),r.jsx("ellipse",{cx:"50",cy:"43",rx:"31",ry:"10.8",fill:`url(#${s})`,stroke:V,strokeWidth:"2"}),r.jsx("rect",{x:"27",y:"34",width:"14",height:"10",rx:"3",transform:"rotate(-12 34 39)",fill:"#F7C78C",opacity:"0.72",stroke:"#8F3F1B",strokeWidth:"1.2"}),r.jsx("rect",{x:"44",y:"30",width:"15",height:"11",rx:"3.5",transform:"rotate(8 51 35)",fill:"#FCDAB0",opacity:"0.78",stroke:"#8F3F1B",strokeWidth:"1.2"}),r.jsx("rect",{x:"57",y:"35",width:"13",height:"10",rx:"3",transform:"rotate(15 63 40)",fill:"#F2B979",opacity:"0.7",stroke:"#8F3F1B",strokeWidth:"1.2"}),r.jsx("circle",{cx:"38",cy:"39",r:"3.4",fill:"#FF6E8E",stroke:V,strokeWidth:"1.3"}),r.jsx("circle",{cx:"51",cy:"43",r:"3.2",fill:"#FF6E8E",stroke:V,strokeWidth:"1.3"}),r.jsx("circle",{cx:"62",cy:"41",r:"2.8",fill:"#FF8AA4",stroke:V,strokeWidth:"1.2"}),r.jsx("circle",{cx:"44",cy:"34",r:"3.1",fill:"#FFFDF6",stroke:V,strokeWidth:"1.3"}),r.jsx("circle",{cx:"56",cy:"33",r:"3",fill:"#FFFDF6",stroke:V,strokeWidth:"1.3"}),r.jsx("ellipse",{cx:"33",cy:"44",rx:"2.6",ry:"1.8",transform:"rotate(-20 33 44)",fill:"#582C4D"}),r.jsx("ellipse",{cx:"67",cy:"45",rx:"2.5",ry:"1.7",transform:"rotate(18 67 45)",fill:"#582C4D"}),r.jsx("circle",{cx:"47",cy:"38",r:"1.3",fill:"#FFF6DC"}),r.jsx("circle",{cx:"58",cy:"39",r:"1.3",fill:"#FFF6DC"}),r.jsx("circle",{cx:"41",cy:"45",r:"1.3",fill:"#FFF6DC"}),r.jsx("path",{d:"M14 43 Q50 57 86 43 C86 73 72 82 62 83 L38 83 C28 82 14 73 14 43 Z",fill:"#FFFBF2",stroke:V,strokeWidth:"3"}),r.jsx("rect",{x:"36",y:"81",width:"28",height:"7",rx:"3",fill:"#EFE4D2",stroke:V,strokeWidth:"2.6"}),r.jsx("path",{d:"M17 57 Q50 69 83 57",fill:"none",stroke:"#FF758F",strokeWidth:"3.2"}),r.jsx("path",{d:"M21 66 Q50 75 79 66",fill:"none",stroke:"#F4A261",strokeWidth:"2.2",strokeDasharray:"4 3"}),r.jsx("path",{d:"M23 51 C24 62 28 70 34 74",stroke:"#FFFFFF",strokeWidth:"3.5",fill:"none",opacity:"0.9"})]})}},U0={renderSilhouette:(o,s)=>r.jsxs("g",{fill:o,stroke:o,strokeWidth:s,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("rect",{x:"20",y:"24",width:"28",height:"24",rx:"5",transform:"rotate(-8 34 36)"}),r.jsx("rect",{x:"49",y:"22",width:"29",height:"24",rx:"5",transform:"rotate(7 63 34)"}),r.jsx("rect",{x:"34",y:"34",width:"32",height:"26",rx:"5"}),r.jsx("path",{d:"M12 49 L88 49 L77 83 Q50 88 23 83 Z"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M14 50 Q50 43 86 50 L84 57 Q50 63 16 57 Z",fill:"#D6B28B",stroke:V,strokeWidth:"2.8"}),r.jsxs("g",{transform:"rotate(-9 34 36)",children:[r.jsx("rect",{x:"20",y:"25",width:"27",height:"23",rx:"4.5",fill:"#2E2933",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M23 30 L43 30",stroke:"#5A5263",strokeWidth:"2.6",opacity:"0.8"}),r.jsx("circle",{cx:"28",cy:"36",r:"1.8",fill:"#1E1A22"}),r.jsx("circle",{cx:"38",cy:"40",r:"1.4",fill:"#1E1A22"}),r.jsx("path",{d:"M26 27 Q34 32 41 28 Q39 36 33 35 Q28 36 26 27 Z",fill:"#F03D2E",stroke:V,strokeWidth:"1.2"})]}),r.jsxs("g",{transform:"rotate(8 64 35)",children:[r.jsx("rect",{x:"51",y:"23",width:"27",height:"23",rx:"4.5",fill:"#393240",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M54 28 L74 28",stroke:"#685F73",strokeWidth:"2.4",opacity:"0.8"}),r.jsx("circle",{cx:"70",cy:"36",r:"1.8",fill:"#211C26"}),r.jsx("circle",{cx:"59",cy:"40",r:"1.4",fill:"#211C26"}),r.jsx("path",{d:"M57 25 Q64 32 72 27 Q70 34 64 34 Q59 34 57 25 Z",fill:"#F03D2E",stroke:V,strokeWidth:"1.2"})]}),r.jsx("rect",{x:"33",y:"34",width:"34",height:"26",rx:"5",fill:"#2B2530",stroke:V,strokeWidth:"2.9"}),r.jsx("path",{d:"M36 39 L63 39",stroke:"#594F63",strokeWidth:"2.8",opacity:"0.8"}),r.jsx("ellipse",{cx:"50",cy:"41",rx:"11",ry:"4.8",fill:"#F24333",stroke:V,strokeWidth:"1.5"}),r.jsx("path",{d:"M44 45 L46 53 M54 45 L53 51",stroke:"#F24333",strokeWidth:"2.8",opacity:"0.95"}),r.jsx("circle",{cx:"47",cy:"40",r:"1.7",fill:"#FFE6B5"}),r.jsx("circle",{cx:"54",cy:"42",r:"1.4",fill:"#FFE6B5"}),r.jsx("rect",{x:"39",y:"37",width:"4.2",height:"2.4",rx:"1",transform:"rotate(-22 41 38)",fill:"#62D45E",stroke:V,strokeWidth:"0.9"}),r.jsx("rect",{x:"55",y:"35",width:"4.5",height:"2.4",rx:"1",transform:"rotate(18 57 36)",fill:"#62D45E",stroke:V,strokeWidth:"0.9"}),r.jsx("rect",{x:"28",y:"31",width:"3.8",height:"2.2",rx:"1",transform:"rotate(25 30 32)",fill:"#62D45E",stroke:V,strokeWidth:"0.8"}),r.jsx("rect",{x:"64",y:"29",width:"3.8",height:"2.2",rx:"1",transform:"rotate(-15 66 30)",fill:"#62D45E",stroke:V,strokeWidth:"0.8"}),r.jsx("circle",{cx:"49",cy:"39",r:"1.7",fill:"#FFF2C2"}),r.jsx("circle",{cx:"51",cy:"45",r:"1.4",fill:"#FFF2C2"}),r.jsx("path",{d:"M13 51 Q50 58 87 51 L76 82 Q50 88 24 82 Z",fill:"#F3E5CE",stroke:V,strokeWidth:"3"}),r.jsx("path",{d:"M18 65 Q50 71 82 65 L79 74 Q50 80 21 74 Z",fill:"#E94E3D",stroke:V,strokeWidth:"1.6"}),r.jsx("path",{d:"M18 55 Q48 61 78 55",stroke:"#FFFFFF",strokeWidth:"2.2",fill:"none",opacity:"0.7"}),r.jsx("path",{d:"M24 81 Q50 86 76 81",stroke:"#C5AA87",strokeWidth:"2",fill:"none",opacity:"0.6"})]})},$0={renderSilhouette:(o,s)=>r.jsxs("g",{fill:o,stroke:o,strokeWidth:s,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M62 43 L86 15",strokeWidth:s+2}),r.jsx("rect",{x:"11",y:"39",width:"76",height:"39",rx:"10"}),r.jsx("rect",{x:"16",y:"31",width:"60",height:"22",rx:"10"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M62 44 L86 15",stroke:V,strokeWidth:"6"}),r.jsx("path",{d:"M62 44 L86 15",stroke:"#E5BA7A",strokeWidth:"3"}),r.jsx("path",{d:"M84 18 L89 12",stroke:V,strokeWidth:"2.2"}),r.jsx("path",{d:"M11 45 L87 45 L83 74 Q82 79 75 79 L23 79 Q16 79 15 74 Z",fill:"#FFF7E8",stroke:V,strokeWidth:"3"}),r.jsx("path",{d:"M15 58 L83 58 L81 73 Q80 76 74 76 L24 76 Q18 76 17 73 Z",fill:"#E9DEC8"}),r.jsx("rect",{x:"16",y:"33",width:"21",height:"27",rx:"6",fill:"#F7C948",stroke:V,strokeWidth:"2.8"}),r.jsx("ellipse",{cx:"26.5",cy:"48",rx:"7.2",ry:"5.5",fill:"#F09A3E",stroke:V,strokeWidth:"2"}),r.jsx("ellipse",{cx:"26.5",cy:"48",rx:"3.8",ry:"2.8",fill:"#E85A4F"}),r.jsx("circle",{cx:"24",cy:"47",r:"1.2",fill:"#FFF7E2"}),r.jsx("rect",{x:"37",y:"31",width:"22",height:"29",rx:"6",fill:"#F9D056",stroke:V,strokeWidth:"2.8"}),r.jsx("ellipse",{cx:"48",cy:"47",rx:"7.5",ry:"5.8",fill:"#F09A3E",stroke:V,strokeWidth:"2"}),r.jsx("ellipse",{cx:"48",cy:"47",rx:"4",ry:"3",fill:"#E85A4F"}),r.jsx("circle",{cx:"46",cy:"46",r:"1.2",fill:"#FFF7E2"}),r.jsx("rect",{x:"59",y:"33",width:"21",height:"27",rx:"6",fill:"#F4C240",stroke:V,strokeWidth:"2.8"}),r.jsx("ellipse",{cx:"69.5",cy:"48",rx:"7.2",ry:"5.5",fill:"#F09A3E",stroke:V,strokeWidth:"2"}),r.jsx("ellipse",{cx:"69.5",cy:"48",rx:"3.8",ry:"2.8",fill:"#E85A4F"}),r.jsx("circle",{cx:"67",cy:"47",r:"1.2",fill:"#FFF7E2"}),r.jsx("path",{d:"M19 37 Q26 42 32 36 Q39 32 45 38 Q52 43 59 37 Q66 32 75 38",fill:"none",stroke:"#C84628",strokeWidth:"3.2"}),r.jsx("path",{d:"M22 35 Q28 33 34 35 M43 34 Q49 32 54 34",fill:"none",stroke:"#FFF4BF",strokeWidth:"2"}),r.jsx("rect",{x:"23",y:"36",width:"4",height:"2.2",rx:"1",transform:"rotate(-18 25 37)",fill:"#52BA59",stroke:V,strokeWidth:"0.8"}),r.jsx("rect",{x:"46",y:"34",width:"4.4",height:"2.3",rx:"1",transform:"rotate(20 48 35)",fill:"#52BA59",stroke:V,strokeWidth:"0.8"}),r.jsx("rect",{x:"67",y:"36",width:"4",height:"2.2",rx:"1",transform:"rotate(-25 69 37)",fill:"#52BA59",stroke:V,strokeWidth:"0.8"}),r.jsx("circle",{cx:"32",cy:"41",r:"1.2",fill:V}),r.jsx("circle",{cx:"54",cy:"40",r:"1.2",fill:V}),r.jsx("circle",{cx:"72",cy:"42",r:"1.2",fill:V}),r.jsx("path",{d:"M22 68 L76 68",stroke:"#E06D53",strokeWidth:"2.4",opacity:"0.7"}),r.jsx("path",{d:"M35 64 L63 64",stroke:"#E06D53",strokeWidth:"2",opacity:"0.45"})]})},Q0={renderSilhouette:(o,s)=>r.jsxs("g",{fill:o,stroke:o,strokeWidth:s,strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("rect",{x:"20",y:"21",width:"13",height:"36",rx:"6",transform:"rotate(-24 26 39)"}),r.jsx("rect",{x:"33",y:"13",width:"13",height:"38",rx:"6",transform:"rotate(-10 39 32)"}),r.jsx("rect",{x:"45",y:"11",width:"13",height:"40",rx:"6",transform:"rotate(3 51 31)"}),r.jsx("rect",{x:"57",y:"15",width:"13",height:"38",rx:"6",transform:"rotate(14 63 34)"}),r.jsx("rect",{x:"67",y:"24",width:"13",height:"34",rx:"6",transform:"rotate(28 73 41)"}),r.jsx("path",{d:"M21 44 L79 44 L74 86 Q50 90 26 86 Z"})]}),renderArtwork:()=>r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[r.jsx("path",{d:"M22 44 L78 44 L74 56 L26 56 Z",fill:"#8C592C",stroke:V,strokeWidth:"2.6"}),r.jsxs("g",{transform:"rotate(-24 28 40)",children:[r.jsx("rect",{x:"22",y:"19",width:"12.5",height:"36",rx:"5.8",fill:"#E8A234",stroke:V,strokeWidth:"2.7"}),r.jsx("path",{d:"M26 24 L26 42",stroke:"#FFE082",strokeWidth:"2.2"}),r.jsx("circle",{cx:"30",cy:"30",r:"1.2",fill:"#C96F1A"})]}),r.jsxs("g",{transform:"rotate(27 72 41)",children:[r.jsx("rect",{x:"66",y:"22",width:"12.5",height:"35",rx:"5.8",fill:"#E49B2F",stroke:V,strokeWidth:"2.7"}),r.jsx("path",{d:"M70 27 L70 43",stroke:"#FFE082",strokeWidth:"2.2"}),r.jsx("circle",{cx:"74",cy:"34",r:"1.2",fill:"#C96F1A"})]}),r.jsxs("g",{transform:"rotate(-10 39 33)",children:[r.jsx("rect",{x:"33",y:"14",width:"13",height:"38",rx:"6",fill:"#F4BA3C",stroke:V,strokeWidth:"2.7"}),r.jsx("path",{d:"M37 20 L37 39",stroke:"#FFF0A8",strokeWidth:"2.3"}),r.jsx("circle",{cx:"42",cy:"26",r:"1.3",fill:"#C26A18"}),r.jsx("circle",{cx:"40",cy:"35",r:"1.2",fill:"#F03D2E"})]}),r.jsxs("g",{transform:"rotate(14 61 35)",children:[r.jsx("rect",{x:"55",y:"16",width:"13",height:"38",rx:"6",fill:"#F2B436",stroke:V,strokeWidth:"2.7"}),r.jsx("path",{d:"M59 22 L59 41",stroke:"#FFF0A8",strokeWidth:"2.3"}),r.jsx("circle",{cx:"64",cy:"29",r:"1.3",fill:"#C26A18"})]}),r.jsxs("g",{transform:"rotate(2 50 31)",children:[r.jsx("rect",{x:"43.5",y:"11",width:"13.5",height:"41",rx:"6.2",fill:"#FACB4B",stroke:V,strokeWidth:"2.8"}),r.jsx("path",{d:"M48 17 L48 39",stroke:"#FFF6C8",strokeWidth:"2.5"}),r.jsx("circle",{cx:"53",cy:"23",r:"1.3",fill:"#C26A18"}),r.jsx("circle",{cx:"52",cy:"34",r:"1.2",fill:"#F03D2E"}),r.jsx("circle",{cx:"49",cy:"40",r:"1.1",fill:"#C26A18"})]}),r.jsx("path",{d:"M20 46 L27 42 L34 47 L42 42 L50 47 L58 42 L66 47 L73 42 L80 46 L74 86 Q50 90 26 86 Z",fill:"#CE9358",stroke:V,strokeWidth:"3"}),r.jsx("path",{d:"M22 49 L27 84 Q34 86 40 86 L36 49 Z",fill:"#B57B44",opacity:"0.45"}),r.jsx("circle",{cx:"50",cy:"66",r:"11.5",fill:"#E84E3C",stroke:V,strokeWidth:"2.2"}),r.jsx("circle",{cx:"50",cy:"66",r:"8.2",fill:"none",stroke:"#FFE9BD",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:"M45 66 Q50 61 55 66 Q50 71 45 66 Z",fill:"#FFE9BD"}),r.jsx("path",{d:"M68 52 L64 81",stroke:"#E5B682",strokeWidth:"2.2",opacity:"0.65"})]})},hf={yangrouchuan:W0,kaomianjin:B0,choudoufu:U0,kaolengmian:$0,zhajiliu:Q0,xiaolongxia:R0,jianbingguozi:D0,bingpijiu:A0,ningmengcha:P0,bingfen:O0};function H0(o){return Object.prototype.hasOwnProperty.call(hf,o)}function q0({foodId:o,size:s,compact:u=!1,silhouette:p=!1}){const f=A.useId().replace(/[^a-zA-Z0-9_-]/g,""),h=hf[o];if(!h)return null;const w=u?z0:I0;return r.jsx("svg",{width:s,height:s,viewBox:"0 0 100 100",overflow:"visible","aria-hidden":"true",focusable:"false",style:{display:"block",flexShrink:0},children:p?r.jsxs("g",{children:[h.renderSilhouette("rgba(255, 248, 235, 0.22)",w+1.2),h.renderSilhouette("#212842",Math.max(0,w-5.2)),r.jsx("text",{x:"50",y:"59",textAnchor:"middle",fontSize:"30",fontWeight:"900",fill:"rgba(255, 213, 79, 0.78)",stroke:"#161b30",strokeWidth:"2.5",paintOrder:"stroke",children:"?"})]}):r.jsxs("g",{children:[h.renderSilhouette(_0,w),h.renderArtwork({compact:u,uid:f})]})})}const G0=`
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
`;let yd=!1;function V0(){if(yd||typeof document>"u"||(yd=!0,document.getElementById("nm-food-sticker-styles")))return;const o=document.createElement("style");o.id="nm-food-sticker-styles",o.textContent=G0,document.head.appendChild(o)}function Kt({foodId:o,size:s=64,covered:u=!1,rotation:p=0,compact:c=!1,silhouette:f=!1,highlighted:h=!1,interactive:w=!1,disabled:j=!1,onClick:v,className:F="",style:M,"data-testid":b}){V0();const D=lr(o),z=i0(o),B=H0(o),U=!!(w&&!j&&!u&&!f),re=!!(v&&!j&&!u),x=g=>{!re||!v||(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),v(g))},q=f?"drop-shadow(0 3px 6px rgba(6, 9, 20, 0.55))":u?"brightness(0.46) saturate(0.62) drop-shadow(0 1px 2px rgba(6, 9, 20, 0.35))":c?"brightness(1) drop-shadow(0 2px 4px rgba(6, 9, 20, 0.36))":h?"brightness(1.06) saturate(1.06) drop-shadow(0 0 8px rgba(255, 213, 79, 0.72)) drop-shadow(0 7px 10px rgba(5, 8, 20, 0.58))":"brightness(1.02) saturate(1.04) drop-shadow(0 6px 8px rgba(5, 8, 20, 0.58)) drop-shadow(0 2px 3px rgba(5, 8, 20, 0.4))",I={width:s,height:s,transform:p!==0?`rotate(${p}deg)`:void 0,cursor:re||U?"pointer":"default",opacity:j&&!u?.65:1,...M},O={filter:q,position:"relative"},R=()=>{if(z){if(f){const g={width:"100%",height:"100%",backgroundColor:"#222945",WebkitMaskImage:`url(${z})`,maskImage:`url(${z})`,WebkitMaskSize:"contain",maskSize:"contain",WebkitMaskRepeat:"no-repeat",maskRepeat:"no-repeat",WebkitMaskPosition:"center",maskPosition:"center",filter:"drop-shadow(0 0 1.5px rgba(255, 248, 235, 0.4))"};return r.jsxs("div",{style:{position:"relative",width:"100%",height:"100%"},"aria-hidden":"true",children:[r.jsx("div",{style:g}),r.jsx("span",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:Math.max(14,Math.round(s*.34)),fontWeight:900,color:"rgba(255, 213, 79, 0.82)",textShadow:"0 2px 4px rgba(10, 14, 28, 0.9)",pointerEvents:"none"},children:"?"})]})}return r.jsx("img",{src:z,alt:"","aria-hidden":"true",draggable:!1,className:"nm-fs-img"})}return B?r.jsx(q0,{foodId:o,size:s,compact:c,silhouette:f}):r.jsx("div",{style:{width:Math.round(s*.88),height:Math.round(s*.88),borderRadius:Math.round(s*.26),background:f?"#212842":(D==null?void 0:D.primaryColor)??"#5f6f91",border:`${c?2.5:3.5}px solid ${f?"rgba(255,255,255,0.22)":"#FFFFFF"}`,display:"inline-flex",alignItems:"center",justifyContent:"center",color:f?"rgba(255,213,79,0.78)":"#FFF8EB",fontSize:Math.max(10,Math.round(s*(c?.26:.21))),fontWeight:800,boxShadow:"inset 0 2px 4px rgba(255,255,255,0.25)"},children:f?"?":((D==null?void 0:D.shortName)??o).slice(0,c?2:3)})};return r.jsxs("div",{role:v?"button":void 0,tabIndex:re?0:void 0,"aria-label":f?"未解锁美食":(D==null?void 0:D.name)??o,"aria-disabled":j||u?!0:void 0,"data-food-id":o,"data-covered":u?"true":"false","data-testid":b,className:`nm-fs-root ${U?"nm-fs-interactive":""} ${F}`.trim(),style:I,onClick:j||u?void 0:v,onKeyDown:x,children:[h&&!u&&!f&&r.jsx("span",{className:"nm-fs-glow-ring","aria-hidden":"true"}),r.jsx("div",{className:"nm-fs-inner",style:O,children:R()})]})}const Y0=[{key:"all",label:"全部"},{key:"bbq",label:rr.bbq},{key:"fried",label:rr.fried},{key:"dish",label:rr.dish},{key:"staple",label:rr.staple},{key:"drink",label:rr.drink},{key:"dessert",label:rr.dessert}],Z0=`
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

.nm-codex-go-btn:disabled {
  border-color: rgba(201, 207, 232, 0.18);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(174, 182, 216, 0.65);
  cursor: not-allowed;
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
`;function K0({open:o,unlockedFoods:s,soldCounts:u,onClose:p,onGoToWeek:c,isWeekUnlocked:f}){const[h,w]=A.useState("all"),[j,v]=A.useState("all");A.useEffect(()=>{if(!o)return;const x=q=>{q.key==="Escape"&&p()};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[o,p]);const F=A.useMemo(()=>new Set(s),[s]),M=$t.length,b=A.useMemo(()=>$t.filter(x=>F.has(x.id)).length,[F]),D=M-b,z=M>0?Math.round(b/M*100):0,B=A.useMemo(()=>$t.reduce((x,q)=>{const I=u[q.id]??0;return x+(I>0?I:0)},0),[u]),U=A.useMemo(()=>$t.filter(x=>!(h==="unlocked"&&!F.has(x.id)||h==="locked"&&F.has(x.id)||j!=="all"&&x.category!==j)),[h,j,F]);if(!o)return null;const re=()=>{G.playClick(),p()};return r.jsxs("div",{className:"nm-codex-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-codex-title",onClick:re,children:[r.jsx("style",{children:Z0}),r.jsxs("div",{className:"nm-codex-panel nm-anim-pop-in",onClick:x=>x.stopPropagation(),children:[r.jsxs("header",{className:"nm-codex-header",children:[r.jsxs("div",{className:"nm-codex-top-row",children:[r.jsxs("h2",{id:"nm-codex-title",className:"nm-codex-title",children:[r.jsx("span",{children:"夜市美食图鉴"}),r.jsxs("span",{className:"nm-codex-badge",children:[b,"/",M]})]}),r.jsx("button",{type:"button",className:"nm-codex-close","aria-label":"关闭图鉴",onClick:re,children:"×"})]}),r.jsxs("div",{className:"nm-codex-stats-row",children:[r.jsxs("span",{children:["收集 ",z,"%"]}),r.jsx("div",{className:"nm-codex-progress-track",children:r.jsx("div",{className:"nm-codex-progress-fill",style:{width:`${z}%`}})}),r.jsxs("span",{children:["累计售出 ",B," 份"]})]}),r.jsxs("div",{className:"nm-codex-filters",role:"tablist","aria-label":"图鉴筛选",children:[r.jsxs("button",{type:"button",role:"tab","aria-selected":h==="all",className:["nm-codex-filter-btn",h==="all"?"nm-codex-filter-btn--active":""].filter(Boolean).join(" "),onClick:()=>{G.playClick(),w("all")},children:["全部 (",M,")"]}),r.jsxs("button",{type:"button",role:"tab","aria-selected":h==="unlocked",className:["nm-codex-filter-btn",h==="unlocked"?"nm-codex-filter-btn--active":""].filter(Boolean).join(" "),onClick:()=>{G.playClick(),w("unlocked")},children:["已解锁 (",b,")"]}),r.jsxs("button",{type:"button",role:"tab","aria-selected":h==="locked",className:["nm-codex-filter-btn",h==="locked"?"nm-codex-filter-btn--active":""].filter(Boolean).join(" "),onClick:()=>{G.playClick(),w("locked")},children:["未解锁 (",D,")"]})]}),r.jsx("div",{className:"nm-codex-cat-filters",role:"tablist","aria-label":"菜品分类筛选","data-testid":"codex-category-filters",children:Y0.map(x=>{const q=j===x.key;return r.jsx("button",{type:"button",role:"tab","aria-selected":q,"data-testid":`codex-cat-${x.key}`,className:["nm-codex-cat-btn",q?"nm-codex-cat-btn--active":""].filter(Boolean).join(" "),onClick:()=>{G.playClick(),v(x.key)},children:x.label},x.key)})})]}),r.jsx("div",{className:"nm-codex-scroll",children:U.length===0?r.jsx("div",{className:"nm-codex-empty",children:j!=="all"?"该分类下暂无符合当前解锁状态的美食卡片":h==="unlocked"?"还没点亮任何美食卡片，快去出摊通关解锁吧！":`太强啦！当前 ${M} 道美食图鉴已全部集齐！`}):r.jsx("div",{className:"nm-codex-grid",children:U.map(x=>{const q=F.has(x.id),I=u[x.id]??0;return r.jsxs("article",{"data-testid":`codex-card-${x.id}`,className:["nm-codex-card",q?"nm-codex-card--unlocked":"nm-codex-card--locked"].join(" "),onClick:()=>{q&&G.playPick()},children:[r.jsx("span",{className:"nm-codex-cat-pill",children:rr[x.category]}),q&&r.jsxs("span",{className:"nm-codex-sold-pill",children:["已售 ",I]}),r.jsx("div",{className:"nm-codex-sticker-wrap",children:r.jsx(Kt,{foodId:x.id,size:62,silhouette:!q,rotation:0})}),q?r.jsxs(r.Fragment,{children:[r.jsx("h3",{className:"nm-codex-name",children:x.name}),r.jsx("span",{className:"nm-codex-flavor",style:{background:`${x.primaryColor}38`,borderColor:`${x.primaryColor}99`},children:x.flavorTag}),r.jsx("p",{className:"nm-codex-caption",children:x.caption})]}):r.jsxs(r.Fragment,{children:[r.jsx("h3",{className:"nm-codex-name nm-codex-name--locked",children:"神秘小吃"}),r.jsxs("p",{className:"nm-codex-unlock-tip",children:["第 ",x.unlockWeek," 周首通解锁"]}),c&&(()=>{const O=f?f(x.unlockWeek):!0;return r.jsx("button",{type:"button",className:"nm-codex-go-btn",disabled:!O,onClick:R=>{R.stopPropagation(),O&&(G.playClick(),c(x.unlockWeek))},children:O?`去第 ${x.unlockWeek} 周`:`🔒 需先通第 ${x.unlockWeek-1} 周`})})()]})]},x.id)})})}),r.jsx("footer",{className:"nm-codex-footer",children:b>=M?`🎉 太强啦！${M} 道国民夜市小吃图鉴已全部集齐！`:`${M} 道国民夜市小吃图鉴已全部收录`})]})]})}const vt=16,X0={bingfen:[0,0,32752,32764,32766,32766,16383,16383,16382,16382,8190,8188,4088,2032,0,0],bingpijiu:[0,960,2016,992,992,992,2016,2016,2016,2016,2016,2016,2016,2016,2016,384],chaohefen:[0,0,960,8184,16380,32766,32766,32766,32766,16380,16380,8184,4080,384,0,0],choudoufu:[0,384,2016,8184,16380,32766,32766,32766,32766,32766,16380,16380,16380,8184,2016,0],guandongzhu:[0,512,13080,7152,8184,8184,16380,16380,8184,8184,8184,8184,8184,4080,2016,0],guobaorou:[0,0,1984,2016,8184,16380,32764,32766,32766,32766,16382,16380,8184,4064,0,0],jianbingguozi:[0,4088,16380,16380,16380,16380,16380,8184,8184,8184,4080,4080,2016,2016,960,384],kaodianfenchang:[0,15360,15872,16128,16256,16320,8128,4080,4080,1016,1016,504,248,12,6,0],kaolengmian:[0,0,14336,16256,16368,16380,32766,32767,32766,32766,32764,8188,2040,496,64,0],kaomianjin:[0,31744,32512,32640,32704,32736,16368,8184,4088,2044,1020,508,254,62,14,0],kaoqiezi:[0,8192,32256,16320,32736,32752,16380,16380,32766,8190,4094,4094,4092,1008,0,0],kaoshenghao:[0,0,32256,32704,32752,32760,32764,32766,32766,16382,16382,8190,4092,1016,128,0],langyatudou:[0,0,16512,26592,32760,32766,32766,32766,32766,16382,16380,8184,4064,1792,0,0],luyabo:[0,0,512,3968,16352,32752,16376,16382,16382,8188,4092,2040,496,192,0,0],ningmengcha:[0,1792,1984,2016,4080,4080,8176,4080,4080,4080,4080,4080,4080,2016,2016,384],paihuanggua:[0,0,1920,8128,32736,32752,32760,16380,16382,8190,4094,2044,2032,960,0,0],roujiamo:[0,0,4064,16376,16380,16382,32766,32766,32766,32766,32766,16380,8184,2016,0,0],shengjianbao:[0,992,4088,8184,16380,16382,32766,32766,32766,32766,32764,16380,8184,4080,960,0],suanmeitang:[0,768,768,2016,4080,4080,8184,8184,4080,4080,4080,4080,4080,4080,2016,0],tiebanyouyu:[0,1536,8064,3968,8064,4032,1984,2016,2016,2032,1016,2040,1008,240,80,0],xiaolongxia:[128,480,15344,16368,32760,16380,16380,32766,32766,32766,32766,16380,16380,8184,2032,384],yangrouchuan:[0,30720,32256,32512,32640,32704,16352,8176,4088,2040,1020,508,254,62,14,0],yanshuimaodou:[0,960,4080,8184,16380,16380,32766,32766,32766,16380,16380,16376,8184,4080,960,0],zhajiliu:[0,3808,4080,16380,16380,16380,16380,16380,16380,8184,8184,8188,8188,8184,4064,0]},J0=[0,2016,8184,16380,32766,32766,32766,32766,32766,32766,32766,32766,16380,8184,2016,0];function gf(o){const s=[],u=[];let p=0;for(let c=0;c<vt;c+=1){const f=o[c]??0,h=(c+.5)/vt-.5;for(let w=0;w<vt;w+=1)if((f&1<<w)!==0){const j=(w+.5)/vt-.5;s.push(j),u.push(h);const v=j*j+h*h;v>p&&(p=v)}}return{rows:o,pointsX:new Float32Array(s),pointsY:new Float32Array(u),filledCount:s.length,maxRadius:Math.sqrt(p)+.5/vt}}const bd=gf(J0),xf=new Map;for(const[o,s]of Object.entries(X0))s&&xf.set(o,gf(s));function wa(o){return o?xf.get(o)??bd:bd}function eh(o,s,u,p=0){const c=Math.floor((s+.5)*vt),f=Math.floor((u+.5)*vt);if(p<=0)return c<0||c>=vt||f<0||f>=vt?!1:((o.rows[f]??0)&1<<c)!==0;for(let h=-p;h<=p;h+=1){const w=f+h;if(w<0||w>=vt)continue;const j=o.rows[w]??0;for(let v=-p;v<=p;v+=1){const F=c+v;if(!(F<0||F>=vt)&&(j&1<<F)!==0)return!0}}return!1}const zr=100,Wr=68,or=20,Ta=17,th=4,ja=Math.PI/180;function nh(o){if(o.tileSize!==void 0)return o.tileSize;if(o.tileWidth!==void 0||o.tileHeight!==void 0){const s=o.tileWidth??or,u=o.tileHeight??or;return(s+u)*.5}return or}function rh(o,s,u={}){const p=nh(u),c=o.x-s.x,f=o.y-s.y,h=wa(o.foodId),w=wa(s.foodId),j=(h.maxRadius+w.maxRadius)*p;if(c*c+f*f>=j*j)return 0;const v=(o.rotation??0)*ja,F=(s.rotation??0)*ja,M=Math.cos(v),b=Math.sin(v),D=Math.cos(-F),z=Math.sin(-F),B=1/p,U=w.rows,re=h.pointsX,x=h.pointsY,q=h.filledCount;let I=0;for(let O=0;O<q;O+=1){const R=re[O]*p,g=x[O]*p,m=c+(R*M-g*b),k=f+(R*b+g*M),P=(m*D-k*z)*B,ee=(m*z+k*D)*B,J=Math.floor((P+.5)*vt);if(J<0||J>=vt)continue;const H=Math.floor((ee+.5)*vt);H<0||H>=vt||((U[H]??0)&1<<J)!==0&&(I+=1)}return I}function oh(o,s,u={}){if(s.layer<=o.layer)return!1;const p=u.minOverlap??th;return rh(o,s,u)>=p}function ba(o,s,u,p=or,c=0){const f=s-o.x,h=u-o.y,w=-(o.rotation??0)*ja,j=Math.cos(w),v=Math.sin(w),F=(f*j-h*v)/p,M=(f*v+h*j)/p,b=wa(o.foodId);return eh(b,F,M,c)}function Na(o,s,u=Ta){return Math.abs(o.x-s.x)<u&&Math.abs(o.y-s.y)<u}function Rr(o,s={}){const u=o.filter(f=>f.status==="board"),p=[];return{tiles:o.map(f=>{if(f.status!=="board")return f.coveredBy.length===0?f:{...f,coveredBy:[]};const h=[];for(const v of u)v.uid!==f.uid&&oh(f,v,s)&&h.push(v);h.sort((v,F)=>v.layer-F.layer||v.uid.localeCompare(F.uid));const w=h.map(v=>v.uid);return f.coveredBy.length>0&&w.length===0&&p.push(f.uid),f.coveredBy.length===w.length&&f.coveredBy.every((v,F)=>v===w[F])?f:{...f,coveredBy:w}}),newlyUncoveredUids:p}}function yf(o){const s=new Map;for(const f of o)f.status==="board"&&s.set(f.uid,f);const u=new Map,p=f=>{const h=u.get(f);if(h)return h;const w=s.get(f),j=new Set;if(!w)return u.set(f,j),j;for(const v of w.coveredBy)if(s.has(v)){j.add(v);for(const F of p(v))j.add(F)}return u.set(f,j),j},c=new Map;for(const f of s.keys())c.set(f,p(f).size);return c}const bf=100,ih=15e3,lh=25e3,kf=50,sh=25,ah=20,uh=100,ch=18,dh=150,li={normal:0,delivery:dh,foodie:180,blogger:200,drunk:140},si=80,fh=.65,ph=.85;function mh(){return{baseServe:0,speedBonus:0,comboBonus:0,specialBonus:0,unusedToolBonus:0}}function hh(o){const s=Math.max(0,o);return s<=ih?kf:s<=lh?sh:0}function La(o){return o<=1?0:Math.min(uh,ah*(o-1))}function _a(o){return(Math.max(0,o.undo)+Math.max(0,o.addTray)+Math.max(0,o.shuffle)+Math.max(0,o.callNext))*si}function gh(o){let s=0;for(let u=1;u<=o;u+=1)s+=La(u);return s}function vf(o,s,u){let p=0,c=0,f=0;for(const j of o)p+=bf,c+=kf,f+=li[j.type];const h=Math.round(gh(s)*.5),w=_a(u);return p+c+f+h+w}function wf(o){return[Math.ceil(o*fh),Math.ceil(o*ph)]}function xh(o,s){return o>=s[1]?3:o>=s[0]?2:1}function jf(o,s,u,p){const c=_a(s),f=o.baseServe+o.speedBonus+o.comboBonus+o.specialBonus+c;return{baseServe:o.baseServe,speedBonus:o.speedBonus,comboBonus:o.comboBonus,specialBonus:o.specialBonus,unusedToolBonus:c,total:f,benchmarkScore:u,starThresholds:p,stars:xh(f,p)}}function Nt(o){return{...o,items:o.items.map(s=>({...s}))}}function ko(o){return{...o,coveredBy:[...o.coveredBy]}}function Ia(o){return{...o}}function _l(o){return{...o}}function za(o){return{tiles:o.tiles.map(ko),traySlots:o.traySlots.map(Ia),activeCustomers:o.activeCustomers.map(s=>s?Nt(s):null),queueCustomers:o.queueCustomers.map(Nt),completedCustomerCount:o.completedCustomerCount,combo:o.combo,maxCombo:o.maxCombo,chainCount:o.chainCount,maxChainCount:o.maxChainCount,score:o.score,scoreDetails:_l(o.scoreDetails),servedCountsByFood:{...o.servedCountsByFood}}}function yh(o,s=5){const u=Math.max(1,Math.min(s,o));return Array.from({length:s},(p,c)=>({index:c,locked:c>=u,tileUid:null}))}function El(o,s={}){const u=Math.max(0,s.startMs??0),p=s.initialStatus??"playing",c=o.tiles.map(v=>({...ko(v),status:"board",trayIndex:void 0})),{tiles:f}=Rr(c),h=Math.max(1,o.config.activeCustomerSlots),w=o.customers.map(Nt),j=Array.from({length:h},()=>null);for(let v=0;v<h;v+=1){const F=w.shift();F&&(F.enteredAtMs=u,j[v]=F)}return{week:o.config.week,config:{...o.config,tools:{...o.config.tools},starThresholds:[...o.starThresholds],benchmarkScore:o.benchmarkScore},status:p,tiles:f,traySlots:yh(o.config.baseTrayCount,o.config.maxTrayCount),activeCustomers:j,queueCustomers:w,completedCustomerCount:0,totalCustomerCount:o.customers.length,toolsRemaining:{...o.config.tools},combo:0,maxCombo:0,chainCount:0,maxChainCount:0,score:0,scoreDetails:mh(),benchmarkScore:o.benchmarkScore,servedCountsByFood:{},undoStack:[],lastEvents:[],elapsedMs:u,finalScore:void 0}}function vo(o){let s=0;for(const u of o.items)u.fulfilled||(s+=1);return s}function di(o){return o.type==="delivery"&&!o.bonusExpired&&o.bonusTimerSec!==void 0}function Wa(o,s){if(!di(o)||o.bonusTimerSec===void 0)return null;const u=o.bonusTimerSec*1e3,p=Math.max(0,s-o.enteredAtMs);return Math.max(0,u-p)}function Dr(o){return o.items.findIndex(s=>!s.fulfilled)}function Cf(o,s){if(o.orderedStrict&&!o.strictOrderBroken){const u=Dr(o);if(u>=0&&o.items[u].foodId===s)return u}return o.items.findIndex(u=>!u.fulfilled&&u.foodId===s)}function sr(o,s,u=0){const p=[];for(let f=0;f<o.length;f+=1){const h=o[f];if(!h)continue;const w=Cf(h,s);if(w<0)continue;const j=di(h),v=j?Wa(h,u)??Number.POSITIVE_INFINITY:Number.POSITIVE_INFINITY,F=Dr(h),M=!!(h.orderedStrict&&!h.strictOrderBroken)&&F>=0&&h.items[F].foodId===s,b=!h.orderedStrict||!!h.strictOrderBroken||M;p.push({slotIndex:f,customer:h,itemIndex:w,isTimedDelivery:j,remainingTimerMs:v,remainingItems:vo(h),nonBreakingMatch:b,matchesStrictNext:M})}if(p.length===0)return null;p.sort((f,h)=>f.isTimedDelivery!==h.isTimedDelivery?f.isTimedDelivery?-1:1:f.isTimedDelivery&&h.isTimedDelivery&&f.remainingTimerMs!==h.remainingTimerMs?f.remainingTimerMs-h.remainingTimerMs:f.remainingItems!==h.remainingItems?f.remainingItems-h.remainingItems:f.nonBreakingMatch!==h.nonBreakingMatch?f.nonBreakingMatch?-1:1:f.matchesStrictNext!==h.matchesStrictNext?f.matchesStrictNext?-1:1:f.slotIndex-h.slotIndex);const c=p[0];return{slotIndex:c.slotIndex,customer:c.customer,itemIndex:c.itemIndex}}function Il(o,s){const u=[];let p=!1;return{activeCustomers:o.map((f,h)=>!f||!di(f)||f.bonusTimerSec===void 0?f:s-f.enteredAtMs>f.bonusTimerSec*1e3?(p=!0,u.push({type:"timer_expired",customerUid:f.uid,slotIndex:h}),{...f,bonusExpired:!0}):f),events:u,changed:p}}function bh(o,s){return o.type==="delivery"?!o.bonusExpired&&o.bonusTimerSec!==void 0&&s-o.enteredAtMs<=o.bonusTimerSec*1e3?li.delivery:0:o.type==="foodie"?li.foodie:o.type==="blogger"?o.strictOrderBroken?0:li.blogger:o.type==="drunk"&&o.extraItemTriggered?li.drunk:0}function Sf(o,s,u,p){for(const c of o)if(c.status==="board"&&c.coveredBy.length===0&&sr(u,c.foodId,p)!==null)return!0;for(const c of s){if(c.tileUid===null)continue;const f=o.find(h=>h.uid===c.tileUid);if(f&&sr(u,f.foodId,p)!==null)return!0}return!1}function kh(o){return o.filter(s=>!s.locked&&s.tileUid!==null).length}function vh(o){return o.tiles.filter(s=>s.status==="board"&&s.coveredBy.length===0)}function wh(o){return o.activeCustomers.filter(u=>u!==null).length+o.queueCustomers.length}function Zt(o,s){return o.status!=="playing"||o.toolsRemaining[s]<=0?!1:s==="undo"?o.undoStack.length>0:s==="addTray"?o.traySlots.some(u=>u.locked):s==="shuffle"?o.tiles.filter(u=>u.status==="board").length>=2:s==="callNext"?o.queueCustomers.length>0:!0}function Ff(o,s,u,p,c,f){var D;const h=o[u];if(!h)return{completedDelta:0,scoreDelta:0,enteredCustomer:null,extraTriggeredCustomer:null};if(h.type==="drunk"&&h.extraItemOnFinish&&!h.extraItemTriggered){const z=Nt(h);return z.extraItemTriggered=!0,z.items.push({foodId:h.extraItemOnFinish,fulfilled:!1}),z.line=z.extraLine??`太爽了！老板，顺手再给哥加个${((D=lr(h.extraItemOnFinish))==null?void 0:D.shortName)??h.extraItemOnFinish}！`,o[u]=z,f.push({type:"customer_extra_item",customerUid:z.uid,slotIndex:u,foodId:h.extraItemOnFinish}),{completedDelta:0,scoreDelta:0,enteredCustomer:null,extraTriggeredCustomer:z}}const w=Math.max(0,p-h.enteredAtMs),j=bf,v=hh(w),F=bh(h,p),M=j+v+F;c.baseServe+=j,c.speedBonus+=v,c.specialBonus+=F,f.push({type:"customer_completed",customerUid:h.uid,customerType:h.type,slotIndex:u,baseScore:j,speedBonus:v,specialBonus:F,reputationGained:M});const b=s.shift()??null;if(b){const z={...Nt(b),enteredAtMs:p};return o[u]=z,f.push({type:"customer_entered",customerUid:z.uid,customerType:z.type,slotIndex:u}),{completedDelta:1,scoreDelta:M,enteredCustomer:z,extraTriggeredCustomer:null}}return o[u]=null,{completedDelta:1,scoreDelta:M,enteredCustomer:null,extraTriggeredCustomer:null}}function Ef(o,s,u,p,c,f,h,w,j,v){var I,O;let F=f,M=f,b=0,D=0,z=0,B=0,U=v,re=j.length,x=0;const q=()=>{U&&x>0&&j.splice(re,0,{type:"chain_started",customerUid:U,chainCount:x}),x=0,re=j.length};for(;;){let R=null,g=-1,m=null;for(let ae=0;ae<2&&!R;ae+=1)for(const de of s){if(de.tileUid===null)continue;const se=o.findIndex(S=>S.uid===de.tileUid);if(se<0)continue;const T=o[se],$=sr(u,T.foodId,c);if(!$)continue;const Y=!$.customer.orderedStrict||!!$.customer.strictOrderBroken||Dr($.customer)===$.itemIndex;if(!(ae===0&&!Y)){R=de,g=se,m=$;break}}if(!R||g<0||!m)break;const k=R.index,P=o[g],ee=u[m.slotIndex];U!==ee.uid&&(q(),U=ee.uid,re=j.length),F+=1,F>M&&(M=F);const J=La(F);h.comboBonus+=J,z+=J,B+=1,b+=1,x+=1,R.tileUid=null,o[g]={...P,status:"served",trayIndex:void 0,coveredBy:[]},w[P.foodId]=(w[P.foodId]??0)+1;const H=Nt(ee);let oe=!1;if(H.orderedStrict&&!H.strictOrderBroken&&Dr(H)!==m.itemIndex&&(H.strictOrderBroken=!0,oe=!0),H.items[m.itemIndex].fulfilled=!0,u[m.slotIndex]=H,j.push({type:"tile_to_customer",tileUid:P.uid,foodId:P.foodId,customerUid:H.uid,customerSlotIndex:m.slotIndex,itemIndex:m.itemIndex,combo:F,comboBonus:J,isChain:!0,chainStep:B,fromBoard:!1,fromTrayIndex:k}),oe&&j.push({type:"blogger_order_broken",customerUid:H.uid,slotIndex:m.slotIndex}),vo(H)===0){q();const ae=Ff(u,p,m.slotIndex,c,h,j);D+=ae.completedDelta,z+=ae.scoreDelta,U=((I=ae.enteredCustomer)==null?void 0:I.uid)??((O=ae.extraTriggeredCustomer)==null?void 0:O.uid)??null,re=j.length}}return q(),{combo:F,maxComboDelta:M,totalChainRescues:b,completedDelta:D,scoreDelta:z}}function jh(o,s,u){if(o.status!=="playing"&&o.status!=="ready")return o;const p=u!==void 0?Math.max(o.elapsedMs,u):o.elapsedMs,c=o.tiles.findIndex(k=>k.uid===s);if(c<0)return o;const f=o.tiles[c];if(f.status!=="board"||f.coveredBy.length>0)return o;const h=Il(o.activeCustomers,p),w=h.activeCustomers,j=sr(w,f.foodId,p),v=za({...o,activeCustomers:w}),F=[...h.events];let M=o.tiles.map(ko);const b=o.traySlots.map(Ia),D=w.map(k=>k?Nt(k):null),z=o.queueCustomers.map(Nt),B=_l(o.scoreDetails),U={...o.servedCountsByFood};let re=o.combo,x=o.maxCombo,q=0,I=o.maxChainCount,O=o.completedCustomerCount,R=o.score;if(j){re+=1,x=Math.max(x,re);const k=La(re);B.comboBonus+=k,R+=k,M[c]={...M[c],status:"served",trayIndex:void 0,coveredBy:[]},U[f.foodId]=(U[f.foodId]??0)+1;const P=D[j.slotIndex];let ee=!1;P.orderedStrict&&!P.strictOrderBroken&&Dr(P)!==j.itemIndex&&(P.strictOrderBroken=!0,ee=!0),P.items[j.itemIndex].fulfilled=!0,F.push({type:"tile_to_customer",tileUid:f.uid,foodId:f.foodId,customerUid:P.uid,customerSlotIndex:j.slotIndex,itemIndex:j.itemIndex,combo:re,comboBonus:k,isChain:!1,chainStep:0,fromBoard:!0}),ee&&F.push({type:"blogger_order_broken",customerUid:P.uid,slotIndex:j.slotIndex});const J=Rr(M);if(M=J.tiles,J.newlyUncoveredUids.length>0&&F.push({type:"tiles_uncovered",tileUids:J.newlyUncoveredUids}),vo(P)===0){const H=Ff(D,z,j.slotIndex,p,B,F);O+=H.completedDelta,R+=H.scoreDelta;const oe=H.enteredCustomer??H.extraTriggeredCustomer;if(oe){const ae=Ef(M,b,D,z,p,re,B,U,F,oe.uid);re=ae.combo,x=Math.max(x,ae.maxComboDelta),q=ae.totalChainRescues,I=Math.max(I,q),O+=ae.completedDelta,R+=ae.scoreDelta}}}else{const k=b.find(ee=>!ee.locked&&ee.tileUid===null);if(!k)return o;re=0,q=0,k.tileUid=f.uid,M[c]={...M[c],status:"tray",trayIndex:k.index,coveredBy:[]},F.push({type:"tile_to_tray",tileUid:f.uid,foodId:f.foodId,trayIndex:k.index});const P=Rr(M);M=P.tiles,P.newlyUncoveredUids.length>0&&F.push({type:"tiles_uncovered",tileUids:P.newlyUncoveredUids})}let g="playing",m;return O>=o.totalCustomerCount?(g="won",m=jf(B,o.toolsRemaining,o.benchmarkScore,o.config.starThresholds),F.push({type:"game_won",score:m})):b.filter(P=>!P.locked).every(P=>P.tileUid!==null)&&!Sf(M,b,D,p)&&(g="failed",F.push({type:"game_failed",reason:"tray_full"})),{...o,status:g,tiles:M,traySlots:b,activeCustomers:D,queueCustomers:z,completedCustomerCount:O,combo:re,maxCombo:x,chainCount:q,maxChainCount:I,score:R,scoreDetails:B,servedCountsByFood:U,undoStack:[...o.undoStack,v],lastEvents:F,elapsedMs:p,finalScore:m}}function Ch(o){let s=o>>>0;return()=>{s=s+1831565813>>>0;let u=Math.imul(s^s>>>15,1|s);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296}}function Sh(o,s){let u=(o.config.seed^Math.floor(o.elapsedMs)*31^o.completedCustomerCount*131^o.toolsRemaining.shuffle*997^s.length*17)>>>0;for(const p of s){for(let c=0;c<p.uid.length;c+=1)u=Math.imul(u,31)+p.uid.charCodeAt(c)>>>0;for(let c=0;c<p.foodId.length;c+=1)u=Math.imul(u,37)+p.foodId.charCodeAt(c)>>>0}return u}function Fh(o){if(!Zt(o,"shuffle"))return o;const s=za(o),u=o.tiles.map(ko),p=[];for(let g=0;g<u.length;g+=1)u[g].status==="board"&&p.push(g);if(p.length<2)return o;const c=p.map(g=>u[g]),f=Ch(Sh(o,c)),h=11,w=zr-11,j=11,v=Wr-11,F=new Map;for(const g of p){const m=u[g],k=F.get(m.layer)??[];k.push({uid:m.uid,x:m.x,y:m.y}),F.set(m.layer,k)}for(const g of p){const m=u[g],k=(f()*2-1)*3.4,P=(f()*2-1)*2.6,ee=Math.round(Math.max(h,Math.min(w,m.x+k))*10)/10,J=Math.round(Math.max(j,Math.min(v,m.y+P))*10)/10,H=Math.round((f()*60-30)*10)/10,oe=F.get(m.layer)??[];if(!oe.some(de=>de.uid!==m.uid&&Na(de,{x:ee,y:J}))){m.x=ee,m.y=J;const de=oe.find(se=>se.uid===m.uid);de&&(de.x=ee,de.y=J)}m.rotation=H}const M=Rr(u),b=yf(M.tiles),D=[...p].sort((g,m)=>{const k=M.tiles[g],P=M.tiles[m],ee=k.coveredBy.length===0?0:1,J=P.coveredBy.length===0?0:1;if(ee!==J)return ee-J;const H=b.get(k.uid)??0,oe=b.get(P.uid)??0;return H!==oe?H-oe:k.coveredBy.length!==P.coveredBy.length?k.coveredBy.length-P.coveredBy.length:P.layer!==k.layer?P.layer-k.layer:g-m}),z=new Map;for(const g of c)z.set(g.foodId,(z.get(g.foodId)??0)+1);const B=[],U=o.activeCustomers.filter(g=>g!==null).map(g=>{const m=di(g),k=m?Wa(g,o.elapsedMs)??Number.POSITIVE_INFINITY:Number.POSITIVE_INFINITY;return{customer:g,timed:m,remMs:k,remaining:vo(g)}}).sort((g,m)=>g.timed!==m.timed?g.timed?-1:1:g.timed&&m.timed&&g.remMs!==m.remMs?g.remMs-m.remMs:g.remaining-m.remaining);for(const g of U){const m=g.customer;if(m.orderedStrict&&!m.strictOrderBroken){const k=Dr(m);k>=0&&B.push(m.items[k].foodId)}else for(const k of m.items)k.fulfilled||B.push(k.foodId)}const re=[];for(const g of B){const m=z.get(g)??0;m>0&&(re.push(g),z.set(g,m-1))}const x=[],q=[...z.entries()].sort((g,m)=>g[0].localeCompare(m[0]));for(const[g,m]of q)for(let k=0;k<m;k+=1)x.push(g);for(let g=x.length-1;g>0;g-=1){const m=Math.floor(f()*(g+1)),k=x[g];x[g]=x[m],x[m]=k}const I=[...re,...x];for(let g=0;g<D.length;g+=1){const m=D[g];u[m].foodId=I[g]}const{tiles:O}=Rr(u),R=[];for(const g of p){const m=o.tiles[g],k=O[g];(m.x!==k.x||m.y!==k.y||m.rotation!==k.rotation||m.foodId!==k.foodId)&&R.push(k.uid)}return{...o,tiles:O,toolsRemaining:{...o.toolsRemaining,shuffle:o.toolsRemaining.shuffle-1},undoStack:[...o.undoStack,s],lastEvents:[{type:"tiles_shuffled",movedTileUids:R},{type:"tool_used",tool:"shuffle"}]}}function Eh(o,s){const u=new Map(s);let p=0,c=0;if(o.orderedStrict&&!o.strictOrderBroken){const f=Dr(o);if(f>=0){let h=f;for(;h<o.items.length;){const w=o.items[h];if(!w.fulfilled){const j=u.get(w.foodId)??0;if(j>0)u.set(w.foodId,j-1),p+=1,c+=1;else break}h+=1}for(let w=h;w<o.items.length;w+=1){const j=o.items[w];if(!j.fulfilled){const v=u.get(j.foodId)??0;v>0&&(u.set(j.foodId,v-1),c+=1)}}}return{nonBreaking:p,total:c}}for(const f of o.items){if(f.fulfilled)continue;const h=u.get(f.foodId)??0;h>0&&(u.set(f.foodId,h-1),p+=1,c+=1)}return{nonBreaking:p,total:c}}function Mh(o,s){if(!Zt(o,"callNext"))return o;const u=Il(o.activeCustomers,o.elapsedMs),p=u.activeCustomers;let c=-1;if(s!==void 0){if(c=p.findIndex(ae=>ae!==null&&ae.uid===s),c<0)return o}else{const ae=o.tiles.filter(se=>se.status==="board"&&se.coveredBy.length===0),de=[];for(let se=0;se<p.length;se+=1){const T=p[se];if(!T)continue;const $=T.items.filter(S=>S.fulfilled).length;let Y=0;for(const S of ae)Cf(T,S.foodId)>=0&&(Y+=1);de.push({slotIndex:se,fulfilledCount:$,uncoveredMatchCount:Y})}if(de.length===0)return o;de.sort((se,T)=>se.fulfilledCount-T.fulfilledCount||se.uncoveredMatchCount-T.uncoveredMatchCount||se.slotIndex-T.slotIndex),c=de[0].slotIndex}const f=za({...o,activeCustomers:p}),h=o.tiles.map(ko),w=o.traySlots.map(Ia),j=p.map(ae=>ae?Nt(ae):null),v=o.queueCustomers.map(Nt),F=_l(o.scoreDetails),M={...o.servedCountsByFood},b=new Map;for(const ae of w){if(ae.tileUid===null)continue;const de=h.find(se=>se.uid===ae.tileUid);de&&b.set(de.foodId,(b.get(de.foodId)??0)+1)}let D=0,z=-1,B=-1;for(let ae=0;ae<v.length;ae+=1){const de=Eh(v[ae],b);(de.nonBreaking>z||de.nonBreaking===z&&de.total>B)&&(z=de.nonBreaking,B=de.total,D=ae)}const[U]=v.splice(D,1),re={...Nt(U),enteredAtMs:o.elapsedMs},x=j[c],q={...Nt(x),enteredAtMs:0,...x.type==="delivery"?{bonusExpired:!0}:{}};v.push(q),j[c]=re;const I=[...u.events,{type:"customer_called_next",swappedOutCustomerUid:q.uid,swappedInCustomerUid:re.uid,slotIndex:c},{type:"tool_used",tool:"callNext",swappedCustomerUid:q.uid},{type:"customer_entered",customerUid:re.uid,customerType:re.type,slotIndex:c}],O=Ef(h,w,j,v,o.elapsedMs,o.combo,F,M,I,re.uid),R=O.combo,g=Math.max(o.maxCombo,O.maxComboDelta),m=O.totalChainRescues,k=Math.max(o.maxChainCount,m),P=o.completedCustomerCount+O.completedDelta,ee=o.score+O.scoreDelta,J={...o.toolsRemaining,callNext:o.toolsRemaining.callNext-1};let H="playing",oe;return P>=o.totalCustomerCount?(H="won",oe=jf(F,J,o.benchmarkScore,o.config.starThresholds),I.push({type:"game_won",score:oe})):w.filter(de=>!de.locked).every(de=>de.tileUid!==null)&&!Sf(h,w,j,o.elapsedMs)&&(H="failed",I.push({type:"game_failed",reason:"tray_full"})),{...o,status:H,tiles:h,traySlots:w,activeCustomers:j,queueCustomers:v,completedCustomerCount:P,toolsRemaining:J,combo:R,maxCombo:g,chainCount:m,maxChainCount:k,score:ee,scoreDetails:F,servedCountsByFood:M,undoStack:[...o.undoStack,f],lastEvents:I,finalScore:oe}}function Th(o,s,u,p){if(o.status!=="playing"||o.toolsRemaining[s]<=0)return o;if(s==="undo"){if(o.undoStack.length===0)return o;const c=o.undoStack.slice(0,-1),f=o.undoStack[o.undoStack.length-1],h=f.traySlots.map((v,F)=>({...v,locked:v.locked&&o.traySlots[F].locked})),w=f.activeCustomers.map(v=>v?Nt(v):null),j=Il(w,o.elapsedMs);return{...o,status:"playing",tiles:f.tiles.map(ko),traySlots:h,activeCustomers:j.activeCustomers,queueCustomers:f.queueCustomers.map(Nt),completedCustomerCount:f.completedCustomerCount,combo:f.combo,maxCombo:f.maxCombo,chainCount:f.chainCount,maxChainCount:f.maxChainCount,score:f.score,scoreDetails:_l(f.scoreDetails),servedCountsByFood:{...f.servedCountsByFood},toolsRemaining:{...o.toolsRemaining,undo:o.toolsRemaining.undo-1},undoStack:c,lastEvents:[{type:"tool_used",tool:"undo"},...j.events],finalScore:void 0}}if(s==="addTray"){const c=o.traySlots.findIndex(h=>h.locked);if(c<0)return o;const f=o.traySlots.map((h,w)=>w===c?{...h,locked:!1}:{...h});return{...o,traySlots:f,toolsRemaining:{...o.toolsRemaining,addTray:o.toolsRemaining.addTray-1},lastEvents:[{type:"tool_used",tool:"addTray",trayIndex:c}]}}return s==="shuffle"?p!=null&&p.shuffle?p.shuffle(o):Fh(o):s==="callNext"?p!=null&&p.callNext?p.callNext(o,u):Mh(o,u):o}function kd(o,s){const u=Math.max(o.elapsedMs,s);if(u===o.elapsedMs&&o.status!=="playing")return o;if(o.status!=="playing")return{...o,elapsedMs:u,lastEvents:[]};const p=Il(o.activeCustomers,u);return p.changed?{...o,elapsedMs:u,activeCustomers:p.activeCustomers,lastEvents:p.events}:{...o,elapsedMs:u,lastEvents:[]}}function Ir(o,s,u){switch(s.type){case"START_GAME":return o.status!=="ready"?o:{...o,status:"playing",lastEvents:[]};case"CLICK_TILE":return jh(o,s.tileUid,s.elapsedMs);case"TICK_TIME":return kd(o,o.elapsedMs+Math.max(0,s.deltaMs));case"SYNC_TIME":return kd(o,s.elapsedMs);case"USE_TOOL":return Th(o,s.tool,s.targetCustomerUid,u);case"RESET_LEVEL":return El(s.level,{initialStatus:"playing",startMs:s.startMs??0})}}function tt(o,s,u,p){const c=typeof s=="number"?{delivery:s}:s,f=[];for(const j of["delivery","foodie","blogger","drunk"]){const v=c[j]??0;for(let F=0;F<v;F+=1)f.push(j)}const h=Array.from({length:o},(j,v)=>({uid:`preset_${v}`,type:v<f.length?f[v]:"normal",avatarId:"normal_1",line:"",items:[],enteredAtMs:0})),w=vf(h,u,p);return{benchmarkScore:w,starThresholds:wf(w)}}const Mf={undo:2,addTray:0,shuffle:0,callNext:0},vd=tt(15,0,30,Mf),Tf={undo:2,addTray:1,shuffle:0,callNext:0},wd=tt(20,0,40,Tf),Nf={undo:2,addTray:1,shuffle:0,callNext:0},jd=tt(22,2,47,Nf),ho={undo:2,addTray:1,shuffle:1,callNext:0},Je={undo:2,addTray:1,shuffle:1,callNext:1},ir=Je,Cd=tt(18,{},52,ho),Sd=tt(20,{delivery:2},57,ho),Fd=tt(21,{foodie:1,delivery:1},62,ho),Ed=tt(22,{foodie:1,delivery:2},66,ir),Md=tt(23,{foodie:2,delivery:1},70,ir),Td=tt(25,{foodie:2,delivery:2},75,ir),Nd=tt(27,{blogger:2,foodie:1,delivery:2},80,ir),Ld=tt(28,{blogger:2,foodie:1,delivery:2},83,Je),_d=tt(29,{blogger:2,foodie:2,delivery:2},86,Je),Id=tt(30,{blogger:2,foodie:2,delivery:3},89,Je),zd=tt(31,{drunk:2,blogger:1,foodie:1,delivery:2},92,Je),Wd=tt(32,{drunk:2,blogger:2,foodie:1,delivery:2},95,Je),Bd=tt(33,{drunk:2,blogger:2,foodie:2,delivery:2},98,Je),Rd=tt(34,{drunk:2,blogger:2,foodie:2,delivery:3},101,Je),Dd=tt(35,{drunk:3,blogger:2,foodie:2,delivery:2},104,Je),Ad=tt(36,{drunk:3,blogger:2,foodie:2,delivery:3},107,Je),Pd=tt(37,{drunk:3,blogger:3,foodie:2,delivery:3},110,Je),Nh=[{week:1,title:"第1周：初出茅庐",subtitle:"小三轮试摊 · 5格空盘全开教学",phase:"novice",baseTrayCount:5,maxTrayCount:5,activeCustomerSlots:2,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha"],unlockFoods:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha"],targetTileCount:30,layerCount:3,tools:Mf,benchmarkScore:vd.benchmarkScore,starThresholds:vd.starThresholds,seed:1011,implemented:!0},{week:2,title:"第2周：熟客回头",subtitle:"解锁临时加盘 · 三层错位翻找",phase:"novice",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:2,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi"],unlockFoods:["zhajiliu","jianbingguozi"],targetTileCount:40,layerCount:4,tools:Tf,benchmarkScore:wd.benchmarkScore,starThresholds:wd.starThresholds,seed:2022,implemented:!0},{week:3,title:"第3周：外卖爆单",subtitle:"赶时间外卖小哥登场 · 18秒准时彩蛋",phase:"novice",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:2,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen"],unlockFoods:["xiaolongxia","bingfen"],targetTileCount:47,layerCount:5,specialCustomers:{delivery:2},tools:Nf,benchmarkScore:jd.benchmarkScore,starThresholds:jd.starThresholds,seed:3033,implemented:!0}],Lh=[{week:4,title:"第4周：热锅颠勺",subtitle:"3客同时出餐 · 解锁颠勺洗牌",phase:"novice",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu"],unlockFoods:["tiebanyouyu"],targetTileCount:52,layerCount:5,tools:ho,benchmarkScore:Cd.benchmarkScore,starThresholds:Cd.starThresholds,seed:4044,implemented:!0},{week:5,title:"第5周：土豆飘香",subtitle:"双外卖小哥赶单 · 6层错落堆叠",phase:"steady",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou"],unlockFoods:["langyatudou"],targetTileCount:57,layerCount:6,specialCustomers:{delivery:2},tools:ho,benchmarkScore:Sd.benchmarkScore,starThresholds:Sd.starThresholds,seed:5055,implemented:!0},{week:6,title:"第6周：大胃王驾到",subtitle:"深夜大胃王点5样大餐 · +180口碑彩蛋",phase:"steady",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao"],unlockFoods:["kaoshenghao"],targetTileCount:62,layerCount:6,specialCustomers:{foodie:1,delivery:1},tools:ho,benchmarkScore:Fd.benchmarkScore,starThresholds:Fd.starThresholds,seed:6066,implemented:!0},{week:7,title:"第7周：吆喝叫号",subtitle:"解锁吆喝叫号 · 主动换客制造连锁",phase:"steady",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo"],unlockFoods:["roujiamo"],targetTileCount:66,layerCount:7,specialCustomers:{foodie:1,delivery:2},tools:ir,benchmarkScore:Ed.benchmarkScore,starThresholds:Ed.starThresholds,seed:7077,implemented:!0},{week:8,title:"第8周：铁板焦香",subtitle:"双大胃王坐镇 · 7层深堆周转考验",phase:"steady",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang"],unlockFoods:["kaodianfenchang"],targetTileCount:70,layerCount:7,specialCustomers:{foodie:2,delivery:1},tools:ir,benchmarkScore:Md.benchmarkScore,starThresholds:Md.starThresholds,seed:8088,implemented:!0},{week:9,title:"第9周：暖汤关东煮",subtitle:"8层高密食材堆 · 预判解套冲三星",phase:"rising",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu"],unlockFoods:["guandongzhu"],targetTileCount:75,layerCount:8,specialCustomers:{foodie:2,delivery:2},tools:ir,benchmarkScore:Td.benchmarkScore,starThresholds:Td.starThresholds,seed:9099,implemented:!0},{week:10,title:"第10周：探店博主",subtitle:"探店博主①→②→③顺序上菜 · +200彩蛋",phase:"rising",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang"],unlockFoods:["suanmeitang"],targetTileCount:80,layerCount:8,specialCustomers:{blogger:2,foodie:1,delivery:2},tools:ir,benchmarkScore:Nd.benchmarkScore,starThresholds:Nd.starThresholds,seed:10100,implemented:!0}],_h=[{week:11,title:"第11周：蒜香烤茄子",subtitle:"18道菜解锁 · 8层错位翻找",phase:"rising",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang","kaoqiezi"],unlockFoods:["kaoqiezi"],targetTileCount:83,layerCount:8,specialCustomers:{blogger:2,foodie:1,delivery:2},tools:Je,benchmarkScore:Ld.benchmarkScore,starThresholds:Ld.starThresholds,seed:11110,implemented:!0},{week:12,title:"第12周：爆汁生煎包",subtitle:"19道菜解锁 · 双大胃王与博主同行",phase:"rising",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang","kaoqiezi","shengjianbao"],unlockFoods:["shengjianbao"],targetTileCount:86,layerCount:9,specialCustomers:{blogger:2,foodie:2,delivery:2},tools:Je,benchmarkScore:_d.benchmarkScore,starThresholds:_d.starThresholds,seed:12120,implemented:!0},{week:13,title:"第13周：锅气炒河粉",subtitle:"20道菜解锁 · 三外卖小哥齐赶单",phase:"hot",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang","kaoqiezi","shengjianbao","chaohefen"],unlockFoods:["chaohefen"],targetTileCount:89,layerCount:9,specialCustomers:{blogger:2,foodie:2,delivery:3},tools:Je,benchmarkScore:Id.benchmarkScore,starThresholds:Id.starThresholds,seed:13130,implemented:!0},{week:14,title:"第14周：微醺拼单客",subtitle:"微醺拼单大哥登场 · 吃完追单+140",phase:"hot",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang","kaoqiezi","shengjianbao","chaohefen","yanshuimaodou"],unlockFoods:["yanshuimaodou"],targetTileCount:92,layerCount:9,specialCustomers:{drunk:2,blogger:1,foodie:1,delivery:2},tools:Je,benchmarkScore:zd.benchmarkScore,starThresholds:zd.starThresholds,seed:14140,implemented:!0},{week:15,title:"第15周：脆爽拍黄瓜",subtitle:"22道菜解锁 · 10层深堆周转",phase:"hot",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang","kaoqiezi","shengjianbao","chaohefen","yanshuimaodou","paihuanggua"],unlockFoods:["paihuanggua"],targetTileCount:95,layerCount:10,specialCustomers:{drunk:2,blogger:2,foodie:1,delivery:2},tools:Je,benchmarkScore:Wd.benchmarkScore,starThresholds:Wd.starThresholds,seed:15150,implemented:!0},{week:16,title:"第16周：酥脆锅包肉",subtitle:"23道菜解锁 · 四类特殊食客同台",phase:"hot",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang","kaoqiezi","shengjianbao","chaohefen","yanshuimaodou","paihuanggua","guobaorou"],unlockFoods:["guobaorou"],targetTileCount:98,layerCount:10,specialCustomers:{drunk:2,blogger:2,foodie:2,delivery:2},tools:Je,benchmarkScore:Bd.benchmarkScore,starThresholds:Bd.starThresholds,seed:16160,implemented:!0},{week:17,title:"第17周：卤味全图鉴",subtitle:"24道夜市小吃全图鉴集齐 · 巅峰启幕",phase:"peak",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang","kaoqiezi","shengjianbao","chaohefen","yanshuimaodou","paihuanggua","guobaorou","luyabo"],unlockFoods:["luyabo"],targetTileCount:101,layerCount:10,specialCustomers:{drunk:2,blogger:2,foodie:2,delivery:3},tools:Je,benchmarkScore:Rd.benchmarkScore,starThresholds:Rd.starThresholds,seed:17170,implemented:!0},{week:18,title:"第18周：排号不夜城",subtitle:"三微醺大哥拼单 · 11层不夜城",phase:"peak",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang","kaoqiezi","shengjianbao","chaohefen","yanshuimaodou","paihuanggua","guobaorou","luyabo"],unlockFoods:[],targetTileCount:104,layerCount:11,specialCustomers:{drunk:3,blogger:2,foodie:2,delivery:2},tools:Je,benchmarkScore:Dd.benchmarkScore,starThresholds:Dd.starThresholds,seed:18180,implemented:!0},{week:19,title:"第19周：食神前夜祭",subtitle:"107份食材大考 · 食神前夜祭",phase:"peak",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang","kaoqiezi","shengjianbao","chaohefen","yanshuimaodou","paihuanggua","guobaorou","luyabo"],unlockFoods:[],targetTileCount:107,layerCount:11,specialCustomers:{drunk:3,blogger:2,foodie:2,delivery:3},tools:Je,benchmarkScore:Ad.benchmarkScore,starThresholds:Ad.starThresholds,seed:19190,implemented:!0},{week:20,title:"第20周：夜市嘉年华",subtitle:"全24菜×110食材×11层 · 夜市嘉年华收官",phase:"peak",baseTrayCount:4,maxTrayCount:5,activeCustomerSlots:3,foodPool:["yangrouchuan","kaomianjin","choudoufu","kaolengmian","bingpijiu","ningmengcha","zhajiliu","jianbingguozi","xiaolongxia","bingfen","tiebanyouyu","langyatudou","kaoshenghao","roujiamo","kaodianfenchang","guandongzhu","suanmeitang","kaoqiezi","shengjianbao","chaohefen","yanshuimaodou","paihuanggua","guobaorou","luyabo"],unlockFoods:[],targetTileCount:110,layerCount:11,specialCustomers:{drunk:3,blogger:3,foodie:2,delivery:3},tools:Je,benchmarkScore:Pd.benchmarkScore,starThresholds:Pd.starThresholds,seed:20200,implemented:!0}],Lf=[...Nh,...Lh,..._h];function mo(o){return Lf.find(s=>s.week===o)}function Ih(){return Lf.filter(o=>o.implemented!==!1)}function zh(o){const s=o.tiles.map(c=>c.status==="board"?"1":"0").join(""),u=[];for(const c of o.traySlots){if(c.tileUid===null)continue;const f=o.tiles.find(h=>h.uid===c.tileUid);f&&u.push(f.foodId)}u.sort();const p=o.activeCustomers.map(c=>{if(!c)return"_";const f=c.items.filter(h=>!h.fulfilled).map(h=>h.foodId);return c.orderedStrict?`${c.uid}:${c.strictOrderBroken?"B":"S"}:${f.join(",")}`:(f.sort(),c.type==="drunk"?`${c.uid}:${c.extraItemTriggered?"E1":"E0"}:${f.join(",")}`:`${c.uid}:${f.join(",")}`)}).join(";");return`${s}|${u.join(",")}|${p}|${o.queueCustomers.length}`}function _f(o,s){let u=0;for(const p of o.tiles)p.status==="board"&&p.coveredBy.length===1&&p.coveredBy[0]===s&&(u+=1);return u}function Wh(o,s){var c;const u=o.tiles.find(f=>f.uid===s);if(!u)return-1e3;let p=0;for(const f of o.tiles)if(f.status==="board"&&f.coveredBy.length===1&&f.coveredBy[0]===s){const h=sr(o.activeCustomers,f.foodId,o.elapsedMs);if(h){const w=vo(h.customer);p+=w===1?120:65}else(c=o.queueCustomers[0])!=null&&c.items.some(w=>w.foodId===f.foodId)&&(p+=20)}for(let f=0;f<Math.min(3,o.queueCustomers.length);f+=1)if(o.queueCustomers[f].items.some(w=>w.foodId===u.foodId)){p+=f===0?45:f===1?25:10;break}return p+=_f(o,s)*12,p+=u.layer*2,p}function Bh(o,s){const u=o.tiles.find(h=>h.uid===s);if(!u)return-1e3;const p=sr(o.activeCustomers,u.foodId,o.elapsedMs);if(!p)return-1e3;let c=100;if(vo(p.customer)===1){c+=200;const h=o.queueCustomers[0];if(h)for(const w of o.traySlots){if(!w.tileUid)continue;const j=o.tiles.find(v=>v.uid===w.tileUid);j&&h.items.some(v=>v.foodId===j.foodId)&&(c+=50)}}return p.customer.type==="delivery"&&!p.customer.bonusExpired&&(c+=30),p.customer.orderedStrict&&!p.customer.strictOrderBroken&&(p.customer.items.findIndex(w=>!w.fulfilled)===p.itemIndex?c+=60:c-=40),c+=_f(o,s)*8,c+=u.layer,c}function Rh(o,s={}){const u=s.maxNodes??25e3,p=s.stepTimeMs??0,c=s.minPeakTray??0,f=s.minChainRescues??0,h=o.tiles.reduce((z,B)=>Math.max(z,B.layer),0),w=El(o,{initialStatus:"playing",startMs:0}),j=new Set;let v=0,F=null;const M=(z,B,U)=>{if(z.status==="won")return U.peakTrayUsed>=c&&U.totalChainRescues>=f?{moves:B,state:z,metrics:U}:(F||(F={moves:B,state:z,metrics:U}),null);if(z.status!=="playing"||v>=u)return null;const re=zh(z);if(j.has(re))return null;j.add(re),v+=1;const x=vh(z);if(x.length===0)return null;const q=[],I=[];for(const g of x)sr(z.activeCustomers,g.foodId,z.elapsedMs)?q.push({uid:g.uid,priority:Bh(z,g.uid)}):I.push({uid:g.uid,priority:Wh(z,g.uid)});q.sort((g,m)=>m.priority-g.priority||g.uid.localeCompare(m.uid)),I.sort((g,m)=>m.priority-g.priority||g.uid.localeCompare(m.uid));const O=q.length>0&&F===null?[...q,...I]:[...I,...q],R=F===null?O:O.slice(0,Math.min(O.length,4));for(const g of R){const m=Ir(z,{type:"CLICK_TILE",tileUid:g.uid,elapsedMs:z.elapsedMs+p});if(m===z||m.status==="failed")continue;const k=kh(m.traySlots),P={peakTrayUsed:Math.max(U.peakTrayUsed,k),totalChainRescues:U.totalChainRescues+m.chainCount,maxSingleChain:Math.max(U.maxSingleChain,m.chainCount)},ee=M(m,[...B,g.uid],P);if(ee)return ee;if(v>=u)break}return null},D=M(w,[],{peakTrayUsed:0,totalChainRescues:0,maxSingleChain:0})??F;return D?{solved:!0,moves:D.moves,totalTiles:o.tiles.length,layerCount:h,baseTrayCount:o.config.baseTrayCount,peakTrayUsed:D.metrics.peakTrayUsed,totalChainRescues:D.metrics.totalChainRescues,maxSingleChain:D.metrics.maxSingleChain,maxCombo:D.state.maxCombo,finalScore:D.state.finalScore??null,nodesExplored:v}:{solved:!1,moves:[],totalTiles:o.tiles.length,layerCount:h,baseTrayCount:o.config.baseTrayCount,peakTrayUsed:0,totalChainRescues:0,maxSingleChain:0,maxCombo:0,finalScore:null,nodesExplored:v}}const ka=["老板来份夜宵，香迷糊了！","加班刚下班，急需一口热乎的！","别问，问就是碳水配冰饮最快乐！","刚跑完五公里，奖励自己一顿！","多加点辣和孜然，谢谢老板！","闻着味儿就一路寻过来了~","今晚减什么肥，明天再说！","帮我做快点儿，朋友在路边等呢！","这一口下去，灵魂都归位啦！","老板手艺越来越稳了，再点两样！","吹着晚风吃夜宵，神仙日子！"],Od=["老板快点！这单超时要扣钱啦！","哥们儿救急，电梯口还停着车呢！"],Ud=["刚下班饿疯了，给我整顿硬的！","今天胃口大开，这几样全给我来齐！"],$d=["家人们谁懂啊，得按这个顺序吃才正宗！","先拍个开箱，老板按①②③顺序上菜哦~"],Qd=["今晚不醉不归！先来两样下酒菜垫垫肚子！","老板手脚麻利点，兄弟这杯酒正热乎着呢！","夜风一吹就馋这口，先整两道招牌下酒！"],Hd=["normal_1","normal_2","normal_3","normal_4"];function Dh(o){let s=o>>>0;return()=>{s=s+1831565813>>>0;let u=Math.imul(s^s>>>15,1|s);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296}}function ui(o,s){for(let u=o.length-1;u>0;u-=1){const p=Math.floor(s()*(u+1)),c=o[u];o[u]=o[p],o[p]=c}return o}function Ah(o){const s={},u={},p=new Set;for(const h of o.tiles)s[h.foodId]=(s[h.foodId]??0)+1,p.add(h.foodId);for(const h of o.customers){for(const w of h.items)u[w.foodId]=(u[w.foodId]??0)+1,p.add(w.foodId);h.type==="drunk"&&h.extraItemOnFinish&&!h.extraItemTriggered&&(u[h.extraItemOnFinish]=(u[h.extraItemOnFinish]??0)+1,p.add(h.extraItemOnFinish))}const c={};let f=!0;for(const h of p){const w=(s[h]??0)-(u[h]??0);w!==0&&(f=!1,c[h]=w)}return{balanced:f,boardCounts:s,orderCounts:u,diffs:c}}function Ph(o,s,u,p=u,c={minX:11,maxX:zr-11,minY:11,maxY:Wr-11}){const f=[];for(const h of o){const w=Math.round((s()*60-30)*10)/10;let j=Math.max(c.minX,Math.min(c.maxX,h.x)),v=Math.max(c.minY,Math.min(c.maxY,h.y));for(let F=0;F<24;F+=1){const M=Math.round((h.x+(s()*2-1)*u)*10)/10,b=Math.round((h.y+(s()*2-1)*p)*10)/10,D=Math.max(c.minX,Math.min(c.maxX,M)),z=Math.max(c.minY,Math.min(c.maxY,b));if(!f.some(U=>U.layer===h.layer&&Na({x:U.x,y:U.y},{x:D,y:z},Ta+.25))){j=D,v=z;break}}f.push({x:j,y:v,layer:h.layer,rotation:w})}return f}function Xe(o,s){const u=[],p=o.length,c=Ta+.3;for(let f=0;f<p;f+=1){const h=f+1,w=o[f],j=p<=1?0:f/(p-1),v=11+j*4.2,F=11+j*2.4,M=v,b=zr-v,D=F,z=Wr-F,B=[],U=u.filter(I=>I.layer<h),re=new Array(U.length).fill(0);for(let I=0;I<U.length;I+=1){const O=U[I];for(const R of u)R.layer>O.layer&&Math.hypot(R.x-O.x,R.y-O.y)<=13.5&&(re[I]+=1)}const x=(I,O)=>!B.some(R=>Na(R,{x:I,y:O},c)),q=(I,O,R)=>{let g=s()*5.5;for(const m of B){const k=Math.abs(m.x-I),P=Math.abs(m.y-O);k<3.5&&(g-=9),P<3&&(g-=9)}if(h===1){const m=R%4;m===0&&O<D+6.5||m===1&&O>z-6.5?g+=16:m===2&&(I<M+11||I>b-11)&&(g+=10)}else if(U.length>0){let m=-16,k=0,P=0;for(let ee=0;ee<U.length;ee+=1){const J=U[ee],H=Math.hypot(J.x-I,J.y-O);if(H>=4&&H<=12.8){P+=1;const oe=re[ee]===0;oe&&(k+=1);const ae=(oe?18:9)-Math.abs(H-8.2);ae>m&&(m=ae)}else H<4&&(m=Math.max(m,re[ee]===0?8:3))}g+=m+Math.min(k,3)*10+Math.min(P,3)*3}return g};for(let I=0;I<w;I+=1){let O=null;const R=46,g=[];for(let m=0;m<U.length;m+=1)re[m]===0&&g.push(m);for(let m=0;m<R;m+=1){let k,P;if(h>1&&U.length>0&&m<32){const J=g.length>0&&m<24?U[g[Math.floor(s()*g.length)]]:U[Math.floor(s()*U.length)],H=s()*Math.PI*2,oe=4.5+s()*8;k=J.x+Math.cos(H)*oe,P=J.y+Math.sin(H)*oe}else k=M+s()*(b-M),P=D+s()*(z-D);if(k=Math.round(Math.max(M,Math.min(b,k))*10)/10,P=Math.round(Math.max(D,Math.min(z,P))*10)/10,!x(k,P))continue;const ee=q(k,P,I);(!O||ee>O.score)&&(O={x:k,y:P,score:ee})}if(O){const m=Math.round((s()*62-31)*10)/10;B.push({x:O.x,y:O.y,layer:h,rotation:m});for(let k=0;k<U.length;k+=1)Math.hypot(U[k].x-O.x,U[k].y-O.y)<=13&&(re[k]+=1)}}if(B.length<w){const I=p>5||o.some(k=>k>=13),O=w>=13?5:w>=7?4:3,R=Math.ceil(w/O),g=[];for(let k=0;k<R;k+=1){const P=R<=1?(D+z)/2:D+(z-D)/(R-1)*k;for(let ee=0;ee<O;ee+=1){const J=M+(b-M)/(O-1)*ee;g.push({x:J,y:P})}}ui(g,s);const m=I?24:20;for(const k of g){if(B.length>=w)break;for(let P=0;P<m;P+=1){const ee=P===0?(s()*2-1)*4.5:(s()*2-1)*6.5,J=P===0?(s()*2-1)*3.5:(s()*2-1)*5,H=Math.round(Math.max(M,Math.min(b,k.x+ee))*10)/10,oe=Math.round(Math.max(D,Math.min(z,k.y+J))*10)/10;if(x(H,oe)){const ae=Math.round((s()*62-31)*10)/10;B.push({x:H,y:oe,layer:h,rotation:ae});break}}}if(I&&B.length<w){const k=[];for(let P=M;P<=b+.01;P+=2)for(let ee=D;ee<=z+.01;ee+=2)k.push({x:Math.round(Math.min(b,P)*10)/10,y:Math.round(Math.min(z,ee)*10)/10});ui(k,s);for(const P of k){if(B.length>=w)break;if(x(P.x,P.y)){const ee=Math.round((s()*62-31)*10)/10;B.push({x:P.x,y:P.y,layer:h,rotation:ee})}}}if(B.length<w){B.length=0;const k=[];for(let J=0;J<w;J+=1){const H=Math.floor(J/O),oe=J%O,ae=H===R-1?w-H*O:O,de=ae===1?(M+b)/2:M+(b-M)/(ae-1)*oe,se=R===1?(D+z)/2:D+(z-D)/(R-1)*H;k.push({x:I?Math.round(de*10)/10:de,y:I?Math.round(se*10)/10:se,layer:h})}const P=I&&O>=5?.8:I?3.2:3.8,ee=I&&R>=3?2.2:2.8;B.push(...Ph(k,s,P,ee,{minX:M,maxX:b,minY:D,maxY:z}))}}u.push(...B)}return u}function Oh(o,s,u){if(o===30&&s===3)return Xe([12,10,8],u);if(o===40&&s===4)return Xe([12,11,10,7],u);if(o===47&&s===5)return Xe([12,11,10,8,6],u);if(o===52&&s===5)return Xe([13,12,10,9,8],u);if(o===57&&s===6)return Xe([13,11,10,9,8,6],u);if(o===62&&s===6)return Xe([13,12,11,10,9,7],u);if(o===66&&s===7)return Xe([13,11,10,9,9,8,6],u);if(o===70&&s===7)return Xe([13,12,11,10,9,8,7],u);if(o===75&&s===8)return Xe([13,12,11,10,9,8,6,6],u);if(o===80&&s===8)return Xe([13,12,11,10,10,9,8,7],u);if(o===83&&s===8)return Xe([13,12,12,11,10,9,9,7],u);if(o===86&&s===9)return Xe([13,12,11,10,10,9,8,7,6],u);if(o===89&&s===9)return Xe([13,12,11,11,10,9,9,7,7],u);if(o===92&&s===9)return Xe([13,12,12,11,10,10,9,8,7],u);if(o===95&&s===10)return Xe([13,12,11,11,10,10,9,7,6,6],u);if(o===98&&s===10)return Xe([13,12,12,11,10,10,9,8,7,6],u);if(o===101&&s===10)return Xe([13,12,12,11,11,10,9,8,8,7],u);if(o===104&&s===11)return Xe([13,12,11,11,10,10,9,8,8,6,6],u);if(o===107&&s===11)return Xe([13,12,12,11,10,10,9,9,8,7,6],u);if(o===110&&s===11)return Xe([13,12,12,11,11,10,9,9,8,8,7],u);const p=[];let c=o;for(let f=1;f<=s;f+=1){const h=s-f+1,w=f===s?c:Math.min(13,Math.max(1,Math.ceil(c/h+.5)));c-=w,p.push(w)}return Xe(p,u)}function Uh(o,s,u){var U,re,x,q,I,O;const p=o.foodPool&&o.foodPool.length>0?[...o.foodPool]:[...Ll.slice(0,6)],c=[],f=[];if(o.week<=3){if(o.week===1){const m=Math.floor(s/2);for(let k=0;k<m;k+=1)c.push(2);s%2===1&&c.length>0&&(c[c.length-1]+=1)}else if(o.week===2){const m=Math.floor(s/2);for(let k=0;k<m;k+=1)c.push(2);s%2===1&&c.length>0&&(c[c.length-1]+=1)}else if(o.week===3&&s===47)for(let m=0;m<22;m+=1)c.push(m===6||m===13||m===19?3:2);else if(o.week===3&&s===28)for(let m=0;m<13;m+=1)c.push(m===5||m===10?3:2);else{let m=s;for(;m>0;)m===3?(c.push(3),m=0):m>=5&&o.week>=3&&u()<.2?(c.push(3),m-=3):(c.push(Math.min(2,m)),m-=Math.min(2,m))}const R=((U=o.specialCustomers)==null?void 0:U.delivery)??0,g=new Set;if(R>0){const m=[Math.max(2,Math.floor(c.length*.24)),Math.max(4,Math.floor(c.length*.62)),Math.max(3,Math.floor(c.length*.42)),Math.max(5,Math.floor(c.length*.8)),1];for(const k of m){if(g.size>=R)break;k<c.length&&c[k]===2&&g.add(k)}for(let k=0;k<c.length&&g.size<R;k+=1)c[k]===2&&g.add(k)}for(let m=0;m<c.length;m+=1)f.push(g.has(m)?"delivery":"normal")}else{const R=((re=o.specialCustomers)==null?void 0:re.delivery)??0,g=((x=o.specialCustomers)==null?void 0:x.foodie)??0,m=((q=o.specialCustomers)==null?void 0:q.blogger)??0,k=((I=o.specialCustomers)==null?void 0:I.drunk)??0,P=[];let ee=0;for(let le=0;le<g;le+=1){const ue=le%2===0?5:4;P.push(ue),ee+=ue}const J=R*2+ee+m*3+k*3,H=Math.max(0,s-J),oe=H%3===1?2:H%3===2?1:0,de=Math.floor((H-oe*2)/3)+oe,se=R+g+m+k+de;for(let le=0;le<se;le+=1)f.push("normal"),c.push(3);const T=new Set,$=le=>{const ue=Math.max(0,Math.min(se-1,le));for(let Se=0;Se<se;Se+=1){const Me=(ue+Se)%se;if(!T.has(Me))return T.add(Me),Me}return 0},Y=m===1?[.22]:[.15,.56,.78];for(let le=0;le<m;le+=1){const ue=$(Math.floor(se*(Y[le]??.35)));f[ue]="blogger",c[ue]=3}const S=g===1?[.34]:[.28,.7];for(let le=0;le<g;le+=1){const ue=$(Math.floor(se*(S[le]??.5)));f[ue]="foodie",c[ue]=P[le]}const Q=R===1?[.45]:[.24,.64,.84];for(let le=0;le<R;le+=1){const ue=$(Math.floor(se*(Q[le]??.5)));f[ue]="delivery",c[ue]=2}const ye=k===1?[.38]:k===2?[.2,.58]:[.18,.48,.76];for(let le=0;le<k;le+=1){const ue=$(Math.floor(se*(ye[le]??.45)));f[ue]="drunk",c[ue]=3}if(oe>0){const le=[];for(let ue=0;ue<se;ue+=1)f[ue]==="normal"&&le.push(ue);for(let ue=0;ue<oe&&ue<le.length;ue+=1){const Se=le[le.length-1-ue*2]??le[le.length-1-ue];c[Se]=2}}}const h=Math.floor(s/p.length),w=s%p.length,j=new Map;for(let R=0;R<p.length;R+=1){const g=R>=p.length-w?1:0;j.set(p[R],h+g)}const v=[];let F="",M=Math.floor(u()*ka.length),b=0,D=0,z=0,B=0;for(let R=0;R<c.length;R+=1){const g=c[R],m=f[R],k=[];if(m==="foodie"&&g>=4){const J=[...j.entries()].filter(([,H])=>H>=2).sort((H,oe)=>oe[1]-H[1]||u()-.5);if(J.length>0){const H=J[0][0];k.push(H,H),j.set(H,(j.get(H)??2)-2)}}for(;k.length<g;){const J=[...j.entries()].filter(([T,$])=>$>0&&!k.includes(T)).sort((T,$)=>$[1]-T[1]||u()-.5),H=[...j.entries()].filter(([,T])=>T>0).sort((T,$)=>$[1]-T[1]),oe=J.length>0?J:H,ae=oe[0][1],de=oe.filter(([,T])=>T>=ae-1),se=de[Math.floor(u()*de.length)][0];k.push(se),j.set(se,(j.get(se)??1)-1)}const P=[...k].sort().join("+");if(m!=="foodie"&&P===F&&R<c.length-1&&k.length>0){const J=[...j.entries()].find(([H,oe])=>oe>0&&!k.includes(H));if(J){const H=k[k.length-1];j.set(H,(j.get(H)??0)+1),j.set(J[0],J[1]-1),k[k.length-1]=J[0]}}F=[...k].sort().join("+");const ee=`w${o.week}_c${R+1}`;if(m==="delivery")v.push({uid:ee,type:"delivery",avatarId:"delivery_1",displayName:"外卖小哥",line:Od[b%Od.length],items:k.map(J=>({foodId:J,fulfilled:!1})),bonusTimerSec:ch,bonusExpired:!1,enteredAtMs:0}),b+=1;else if(m==="foodie")v.push({uid:ee,type:"foodie",avatarId:"foodie_1",displayName:"深夜大胃王",line:Ud[D%Ud.length],items:k.map(J=>({foodId:J,fulfilled:!1})),enteredAtMs:0}),D+=1;else if(m==="blogger")v.push({uid:ee,type:"blogger",avatarId:"blogger_1",displayName:"探店美食博主",line:$d[z%$d.length],items:k.map((J,H)=>({foodId:J,fulfilled:!1,orderIndex:H+1})),orderedStrict:!0,strictOrderBroken:!1,enteredAtMs:0}),z+=1;else if(m==="drunk"){if(k.findIndex(se=>{var T;return((T=lr(se))==null?void 0:T.category)==="drink"})===2&&k.length===3){const se=k[1];k[1]=k[2],k[2]=se}const H=k.slice(0,2),oe=k[2]??k[0],ae=((O=lr(oe))==null?void 0:O.shortName)??oe,de=B%2===0?`太爽了！老板，顺手再给哥加个${ae}！`:`越吃越上头！老板再来一份${ae}拼个单！`;v.push({uid:ee,type:"drunk",avatarId:"drunk_1",displayName:"微醺拼单大哥",line:Qd[B%Qd.length],extraLine:de,items:H.map(se=>({foodId:se,fulfilled:!1})),extraItemOnFinish:oe,extraItemTriggered:!1,enteredAtMs:0}),B+=1}else v.push({uid:ee,type:"normal",avatarId:Hd[R%Hd.length],line:ka[M%ka.length],items:k.map(J=>({foodId:J,fulfilled:!1})),enteredAtMs:0}),M+=1}return v}function $h(o,s,u,p){const c=o.map((m,k)=>({uid:`w${u.week}_t${k+1}`,foodId:"yangrouchuan",x:m.x,y:m.y,layer:m.layer,rotation:m.rotation,coveredBy:[],status:"board"})),{tiles:f}=Rr(c),h=yf(f),w=f.map((m,k)=>({idx:k,depth:h.get(m.uid)??0,layer:m.layer,tie:p()})).sort((m,k)=>m.depth-k.depth||k.layer-m.layer||m.tie-k.tie).map(m=>m.idx),j=Math.max(1,s.length-1),v=[];s.forEach((m,k)=>{const P=k/j;for(const ee of m.items){const J=u.week===1?.28:.36;v.push({foodId:ee.foodId,customerIdx:k,waveScore:P+(p()-.5)*J})}m.type==="drunk"&&m.extraItemOnFinish&&!m.extraItemTriggered&&v.push({foodId:m.extraItemOnFinish,customerIdx:k,waveScore:Math.max(0,P*.48-.12+(p()-.5)*.14),isDrunkExtra:!0})}),v.sort((m,k)=>m.waveScore-k.waveScore);const F=f.map((m,k)=>m.coveredBy.length===0?k:-1).filter(m=>m>=0),M=new Map;w.forEach((m,k)=>{M.set(m,k)});const b=[];for(const m of F){const k=M.get(m);k!==void 0&&k<v.length&&b.push(k)}ui(b,p);const D=b.filter(m=>v[m].customerIdx<u.activeCustomerSlots),z=u.week===1?2:1,B=Math.max(0,D.length-z),U=u.week===1?Math.min(B,Math.max(2,Math.floor(F.length*.55))):Math.min(B,Math.max(3,Math.floor(F.length*.72))),re=new Set(b),x=new Set;for(let m=0;m<Math.min(u.activeCustomerSlots,s.length);m+=1)for(const k of s[m].items)x.add(k.foodId);const q=[],I=[];for(let m=0;m<v.length;m+=1){if(re.has(m))continue;const k=v[m].customerIdx,P=u.week>=4?u.activeCustomerSlots+6:u.activeCustomerSlots+3;k>=u.activeCustomerSlots&&k<=P&&(u.week>=4&&!x.has(v[m].foodId)?q.push(m):I.push(m))}ui(q,p),ui(I,p);const O=u.week>=4?[...I,...q]:I;let R=0;for(const m of D){if(R>=U||O.length===0)break;const k=O.pop(),P=v[m];v[m]=v[k],v[k]=P,R+=1}if(v.some(m=>m.isDrunkExtra)){const m=u.layerCount??8,k=Math.max(2,Math.ceil(m*.6));for(let P=0;P<v.length;P+=1){if(!v[P].isDrunkExtra||f[w[P]].layer>=k)continue;let H=-1;for(let oe=0;oe<v.length;oe+=1){const ae=v[oe];if(ae.isDrunkExtra||ae.customerIdx<u.activeCustomerSlots)continue;if(f[w[oe]].layer>=k){H=oe;break}}if(H>=0){const oe=v[P];v[P]=v[H],v[H]=oe}}}const g=f.map(m=>({...m,coveredBy:[...m.coveredBy]}));for(let m=0;m<w.length;m+=1){const k=w[m];g[k].foodId=v[m].foodId}return Rr(g).tiles}function Qh(o){const s=o.targetTileCount??18,u=o.layerCount??2,p=o.week===1||o.week===2?2:3,c=o.baseTrayCount,f=o.week===1?1:2;let h=null;const w=120;for(let j=0;j<w;j+=1){const v=o.seed+j*997>>>0,F=Dh(v),M=Uh(o,s,F),b=Oh(s,u,F),D=$h(b,M,o,F),z=o.benchmarkScore??vf(M,D.length,o.tools),B=wf(z),U={config:{...o,tools:{...o.tools},benchmarkScore:z,starThresholds:B},tiles:D,customers:M,benchmarkScore:z,starThresholds:B};if(!Ah(U).balanced)continue;const x=Rh(U,{maxNodes:2e4,...o.week>=4?{stepTimeMs:1200}:{}});if(x.solved&&x.peakTrayUsed<=c){if(x.peakTrayUsed>=p&&x.totalChainRescues>=f)return U;const q=x.peakTrayUsed*10+x.totalChainRescues*15+x.maxSingleChain*8;(!h||q>h.funScore)&&(h={level:U,funScore:q})}}if(h)return h.level;throw new Error(`无法为第 ${o.week} 周（seed=${o.seed}）在限定重试次数内生成零道具可解关卡`)}function Hh(o){const s=mo(o);if(!s)throw new Error(`未找到第 ${o} 周的关卡配置`);return Qh(s)}const Le="#3A2318",qh=`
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
`;let qd=!1;function Gh(){if(qd||typeof document>"u"||(qd=!0,document.getElementById("nm-customer-avatar-styles")))return;const o=document.createElement("style");o.id="nm-customer-avatar-styles",o.textContent=qh,document.head.appendChild(o)}function Vh(o){if(!o)return 0;const s=o.match(/([1-4])$/);if(s)return Number(s[1])-1;let u=0;for(let p=0;p<o.length;p++)u=u*31+o.charCodeAt(p)>>>0;return u%4}const Yh={normal:"夜宵食客",delivery:"赶时间外卖小哥",foodie:"深夜大胃王",blogger:"探店美食博主",drunk:"微醺拼单大哥"};function va({mood:o,mustache:s=!1}){return r.jsxs("g",{strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("ellipse",{cx:"33",cy:"60",rx:"5",ry:"3",fill:"#FF7A8A",opacity:o==="happy"?.72:.42}),r.jsx("ellipse",{cx:"67",cy:"60",rx:"5",ry:"3",fill:"#FF7A8A",opacity:o==="happy"?.72:.42}),o==="waiting"&&r.jsxs("g",{children:[r.jsx("circle",{cx:"40",cy:"54",r:"3.4",fill:Le}),r.jsx("circle",{cx:"60",cy:"54",r:"3.4",fill:Le}),r.jsx("circle",{cx:"38.8",cy:"52.8",r:"1.2",fill:"#FFF"}),r.jsx("circle",{cx:"58.8",cy:"52.8",r:"1.2",fill:"#FFF"}),r.jsx("path",{d:"M45 66 Q50 70.5 55 66",stroke:Le,strokeWidth:"2.6",fill:"none"})]}),o==="happy"&&r.jsxs("g",{children:[r.jsx("path",{d:"M34.5 55 Q40 48.5 45.5 55",stroke:Le,strokeWidth:"3.2",fill:"none"}),r.jsx("path",{d:"M54.5 55 Q60 48.5 65.5 55",stroke:Le,strokeWidth:"3.2",fill:"none"}),r.jsx("path",{d:"M41.5 64 Q50 76 58.5 64 Z",fill:"#E85A5A",stroke:Le,strokeWidth:"2.2"})]}),o==="urgent"&&r.jsxs("g",{children:[r.jsx("path",{d:"M33 48 L45 44 M67 48 L55 44",stroke:Le,strokeWidth:"2.8",fill:"none"}),r.jsx("circle",{cx:"40",cy:"54.5",r:"4",fill:"#FFF",stroke:Le,strokeWidth:"2"}),r.jsx("circle",{cx:"60",cy:"54.5",r:"4",fill:"#FFF",stroke:Le,strokeWidth:"2"}),r.jsx("circle",{cx:"40.5",cy:"54.5",r:"1.8",fill:Le}),r.jsx("circle",{cx:"59.5",cy:"54.5",r:"1.8",fill:Le}),r.jsx("path",{d:"M43 68 Q46.5 64 50 67.5 Q53.5 71 57 66",stroke:Le,strokeWidth:"2.6",fill:"none"})]}),s&&r.jsx("path",{d:"M42 63 Q46 59 50 62 Q54 59 58 63 Q54 64.5 50 63 Q46 64.5 42 63 Z",fill:Le,opacity:"0.78"})]})}function If({type:o,avatarId:s,mood:u="waiting",size:p=56,className:c="",style:f,label:h}){Gh();const j=`nm-av-clip-${A.useId().replace(/[^a-zA-Z0-9_-]/g,"")}`,v=o==="normal"?Jd[Vh(s)]:o==="delivery"?ef:o==="foodie"?tf:o==="blogger"?nf:o==="drunk"?rf:void 0,F=u==="urgent"?"#FF5B6B":u==="happy"?"#5CE69A":o==="delivery"?"#FFD026":o==="foodie"?"#FF8A3D":o==="blogger"?"#FF76A4":o==="drunk"?"#FFC14D":"#FFF8EB",M=u==="urgent"?"nm-avatar-urgent":u==="happy"?"nm-avatar-happy":"",b=o==="foodie"?"#E86F51":o==="blogger"?"#D85B83":"#5D82B0",D={width:p,height:p,display:"inline-flex",alignItems:"center",justifyContent:"center",position:"relative",flexShrink:0,...f},z=u==="happy"?"brightness(1.07) saturate(1.12)":u==="urgent"?"contrast(1.06) saturate(1.08)":void 0;return r.jsx("div",{role:"img","aria-label":h??Yh[o],"data-customer-type":o,"data-avatar-id":s,"data-customer-mood":u,className:`${M} ${c}`.trim(),style:D,children:r.jsxs("svg",{width:p,height:p,viewBox:"0 0 100 100",overflow:"visible","aria-hidden":"true",style:{display:"block",filter:u==="urgent"?"drop-shadow(0 0 7px rgba(255, 91, 107, 0.55)) drop-shadow(0 4px 8px rgba(7, 10, 22, 0.48))":u==="happy"?"drop-shadow(0 0 7px rgba(92, 230, 154, 0.5)) drop-shadow(0 4px 8px rgba(7, 10, 22, 0.45))":"drop-shadow(0 4px 8px rgba(7, 10, 22, 0.45))"},children:[r.jsx("defs",{children:r.jsx("clipPath",{id:j,children:r.jsx("circle",{cx:"50",cy:"50",r:"42"})})}),r.jsx("circle",{cx:"50",cy:"50",r:"45.5",fill:F}),r.jsx("circle",{cx:"50",cy:"50",r:"42",fill:v?"#2B3152":b}),r.jsxs("g",{clipPath:`url(#${j})`,children:[v?r.jsx("image",{href:v,x:"7",y:"7",width:"86",height:"86",preserveAspectRatio:"xMidYMid slice",style:{filter:z}}):r.jsxs("g",{strokeLinejoin:"round",strokeLinecap:"round",children:[o==="foodie"&&r.jsxs("g",{children:[r.jsx("path",{d:"M14 95 Q50 72 86 95 Z",fill:"#E86F51",stroke:Le,strokeWidth:"2.8"}),r.jsx("circle",{cx:"50",cy:"55",r:"25",fill:"#FFDCBD",stroke:Le,strokeWidth:"2.8"}),r.jsx("path",{d:"M25 46 C26 25 74 25 75 46 Z",fill:"#3D2622",stroke:Le,strokeWidth:"2.6"}),r.jsx("path",{d:"M24 38 Q50 31 76 38 L76 45 Q50 38 24 45 Z",fill:"#D9362B",stroke:Le,strokeWidth:"2"}),r.jsx(va,{mood:u})]}),o==="blogger"&&r.jsxs("g",{children:[r.jsx("path",{d:"M20 95 Q50 73 80 95 Z",fill:"#F26B9A",stroke:Le,strokeWidth:"2.8"}),r.jsx("circle",{cx:"50",cy:"56",r:"23",fill:"#FFE7D4",stroke:Le,strokeWidth:"2.8"}),r.jsx("path",{d:"M25 50 C25 27 75 27 75 50 C68 38 32 38 25 50 Z",fill:"#4A2C32",stroke:Le,strokeWidth:"2.6"}),r.jsx("ellipse",{cx:"48",cy:"27",rx:"23",ry:"10",transform:"rotate(-10 48 27)",fill:"#E04365",stroke:Le,strokeWidth:"2.6"}),r.jsx(va,{mood:u})]}),o==="drunk"&&r.jsxs("g",{children:[r.jsx("path",{d:"M18 95 Q50 73 82 95 Z",fill:"#DDE6F2",stroke:Le,strokeWidth:"2.8"}),r.jsx("path",{d:"M47 80 L53 80 L58 95 L44 95 Z",fill:"#D9453B",stroke:Le,strokeWidth:"2"}),r.jsx("circle",{cx:"50",cy:"54",r:"24",fill:"#F8CCB0",stroke:Le,strokeWidth:"2.8"}),r.jsx("path",{d:"M26 48 C27 25 73 25 74 48 C65 37 35 37 26 48 Z",fill:"#3B3135",stroke:Le,strokeWidth:"2.6"}),r.jsx(va,{mood:u,mustache:!0})]})]}),u==="urgent"&&r.jsx("rect",{x:"8",y:"8",width:"84",height:"84",fill:"rgba(255, 70, 88, 0.14)"}),u==="happy"&&r.jsx("rect",{x:"8",y:"8",width:"84",height:"84",fill:"rgba(255, 224, 110, 0.1)"})]}),r.jsx("circle",{cx:"50",cy:"50",r:"42.4",fill:"none",stroke:Le,strokeWidth:"2.6"}),r.jsx("circle",{cx:"50",cy:"50",r:"46",fill:"none",stroke:F,strokeWidth:"3.6"}),o==="delivery"&&r.jsxs("g",{transform:"translate(82, 18)",children:[r.jsx("circle",{r:"11.5",fill:"#FFD026",stroke:Le,strokeWidth:"2.2"}),r.jsx("path",{d:"M1.2 -6.2 L-4.2 1 L0.6 1 L-1.6 6.8 L4.8 -1 L0 -1 Z",fill:"#D9362B"})]}),o==="foodie"&&r.jsxs("g",{transform:"translate(82, 18)",children:[r.jsx("circle",{r:"11.5",fill:"#FF8A3D",stroke:Le,strokeWidth:"2.2"}),r.jsx("path",{d:"M-5.5 -0.5 H5.5 C5.2 3.8 2.8 5.5 0 5.5 C-2.8 5.5 -5.2 3.8 -5.5 -0.5 Z",fill:"#FFF8EB",stroke:Le,strokeWidth:"1.3"}),r.jsx("path",{d:"M-2 -5 L-1 -2 M2 -5 L1 -2",stroke:"#FFF8EB",strokeWidth:"1.5",strokeLinecap:"round"})]}),o==="blogger"&&r.jsxs("g",{transform:"translate(82, 18)",children:[r.jsx("circle",{r:"11.5",fill:"#FF76A4",stroke:Le,strokeWidth:"2.2"}),r.jsx("rect",{x:"-5.8",y:"-3.4",width:"11.6",height:"8",rx:"2",fill:"#FFF8EB",stroke:Le,strokeWidth:"1.2"}),r.jsx("path",{d:"M-2.6 -3.4 L-1.5 -5.4 H1.5 L2.6 -3.4 Z",fill:"#FFF8EB",stroke:Le,strokeWidth:"1.1"}),r.jsx("circle",{cx:"0",cy:"0.6",r:"2.3",fill:"#FF5E7E",stroke:Le,strokeWidth:"1"})]}),o==="drunk"&&r.jsxs("g",{transform:"translate(82, 18)",children:[r.jsx("circle",{r:"11.5",fill:"#FFC14D",stroke:Le,strokeWidth:"2.2"}),r.jsx("path",{d:"M-4.2 -5.2 H4.2 L3.4 -0.4 C3.0 1.9 1.6 3.0 0 3.0 C-1.6 3.0 -3.0 1.9 -3.4 -0.4 Z",fill:"#FFF8EB",stroke:Le,strokeWidth:"1.2",strokeLinejoin:"round"}),r.jsx("path",{d:"M-3.1 -1.8 H3.1 L2.7 -0.3 C2.4 1.3 1.3 2.2 0 2.2 C-1.3 2.2 -2.4 1.3 -2.7 -0.3 Z",fill:"#E86F2C"}),r.jsx("path",{d:"M0 3.0 V6.2 M-3.2 6.2 H3.2",stroke:Le,strokeWidth:"1.5",strokeLinecap:"round"})]}),u==="happy"&&r.jsxs("g",{children:[r.jsxs("g",{transform:"translate(80, 80)",children:[r.jsx("circle",{r:"11.5",fill:"#5CE69A",stroke:Le,strokeWidth:"2.2"}),r.jsx("path",{d:"M0 -5.6 L1.7 -1.7 L5.8 -1.2 L2.8 1.6 L3.6 5.6 L0 3.5 L-3.6 5.6 L-2.8 1.6 L-5.8 -1.2 L-1.7 -1.7 Z",fill:"#FFFDF2"})]}),r.jsx("path",{d:"M17 18 L19.2 12 L21.4 18 L27 20.2 L21.4 22.4 L19.2 28 L17 22.4 L11 20.2 Z",fill:"#FFD54F",stroke:Le,strokeWidth:"1.4"})]}),u==="urgent"&&r.jsxs("g",{children:[r.jsx("path",{d:"M18 16 C23 23 24 28 19 31 C14 28 14 23 18 16 Z",fill:"#63D2FF",stroke:"#1E6091",strokeWidth:"2"}),r.jsxs("g",{transform:"translate(80, 80)",children:[r.jsx("circle",{r:"11.5",fill:"#FF5B6B",stroke:Le,strokeWidth:"2.2"}),r.jsx("rect",{x:"-2",y:"-6",width:"4",height:"7.2",rx:"1.8",fill:"#FFFFFF"}),r.jsx("circle",{cx:"0",cy:"4.4",r:"2.2",fill:"#FFFFFF"})]})]})]})})}const Zh=`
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
`;function Kh({flight:o,onFinished:s}){const u=A.useRef(null),p=A.useRef(o.onLand);p.current=o.onLand;const c=A.useRef(s);return c.current=s,A.useEffect(()=>{var R;const f=u.current;if(!f)return;if(typeof window<"u"&&((R=window.matchMedia)==null?void 0:R.call(window,"(prefers-reduced-motion: reduce)").matches)||typeof f.animate!="function"){const g=window.setTimeout(()=>{var m;(m=p.current)==null||m.call(p),c.current(o.id)},40);return()=>window.clearTimeout(g)}const{from:w,to:j,size:v,durationMs:F,arcHeight:M,startRotation:b}=o,D=v/2,z=(w.x+j.x)/2,B=Math.min(w.y,j.y)-M,U=[],re=8;for(let g=0;g<=re;g+=1){const m=g/re,k=1-m,P=k*k*w.x+2*k*m*z+m*m*j.x-D,ee=k*k*w.y+2*k*m*B+m*m*j.y-D,J=m<.28?.96+m/.28*.22:1.18-(m-.28)/.72*.36,H=b*(1-m),oe=m>.88?1-(m-.88)/.12*.18:1;U.push({transform:`translate3d(${P.toFixed(1)}px, ${ee.toFixed(1)}px, 0) scale(${J.toFixed(3)}) rotate(${H.toFixed(1)}deg)`,opacity:oe,offset:m})}const x=f.animate(U,{duration:F,easing:"cubic-bezier(0.24, 0.72, 0.32, 1)",fill:"forwards"});let q=!1;const I=()=>{var g;q||(q=!0,(g=p.current)==null||g.call(p),c.current(o.id))};x.onfinish=I;const O=window.setTimeout(I,F+60);return()=>{window.clearTimeout(O),x.cancel()}},[o]),r.jsx("div",{ref:u,"data-flying-food-id":o.foodId,className:`nm-fly-item ${o.isChain?"nm-fly-item--chain":""}`,style:{width:o.size,height:o.size,transform:`translate3d(${o.from.x-o.size/2}px, ${o.from.y-o.size/2}px, 0)`},children:r.jsx(Kt,{foodId:o.foodId,size:o.size,compact:!0})})}const Xh=A.forwardRef(function(s,u){const[p,c]=A.useState([]),[f,h]=A.useState([]),[w,j]=A.useState([]),v=A.useRef(1),F=A.useRef(new Set),M=A.useRef(!0),b=A.useCallback((x,q)=>{const I=window.setTimeout(()=>{F.current.delete(I),M.current&&x()},q);return F.current.add(I),I},[]);A.useEffect(()=>(M.current=!0,()=>{M.current=!1;for(const x of F.current)window.clearTimeout(x);F.current.clear()}),[]);const D=A.useCallback(x=>{c(q=>q.filter(I=>I.id!==x))},[]),z=A.useCallback(x=>{const q=()=>{var g;if(!M.current)return;(g=x.onStart)==null||g.call(x);const I=Math.hypot(x.to.x-x.from.x,x.to.y-x.from.y),R={id:v.current++,foodId:x.foodId,from:x.from,to:x.to,size:x.size??54,durationMs:x.durationMs??205,arcHeight:x.arcHeight??Math.min(92,Math.max(38,I*.24)),startRotation:x.startRotation??0,isChain:!!x.isChain,onLand:x.onLand};c(m=>[...m,R])};x.delayMs&&x.delayMs>0?b(q,x.delayMs):q()},[b]),B=A.useCallback(x=>{const q=()=>{var J;if(!M.current)return;const I=v.current++,O=x.durationMs??960,R=typeof document<"u"?(J=document.querySelector(".nm-stage"))==null?void 0:J.getBoundingClientRect():void 0,g=R?R.left:0,m=R?R.right:typeof window<"u"?window.innerWidth:390,k=Math.min(110,Math.max(66,Math.round(x.text.length*9+16))),P=Math.max(g+k,Math.min(m-k,x.x)),ee={id:I,text:x.text,subText:x.subText,x:P,y:x.y,tone:x.tone??"score",durationMs:O};h(H=>[...H,ee]),b(()=>{h(H=>H.filter(oe=>oe.id!==I))},O+60)};x.delayMs&&x.delayMs>0?b(q,x.delayMs):q()},[b]),U=A.useCallback(x=>{const q=()=>{if(!M.current)return;const I=v.current++,O=x.count??8,R=x.color??"#FFD54F",g=[R,"#FFF6DC","#FF8A3D","#4DD0E1"],m=Array.from({length:O},(P,ee)=>({angle:Math.PI*2*ee/O+(ee%2===0?.12:-.1),dist:24+ee%3*12,size:5+ee%2*3,color:g[ee%g.length]})),k={id:I,x:x.x,y:x.y,color:R,particles:m};j(P=>[...P,k]),b(()=>{j(P=>P.filter(ee=>ee.id!==I))},480)};x.delayMs&&x.delayMs>0?b(q,x.delayMs):q()},[b]),re=A.useCallback(()=>{for(const x of F.current)window.clearTimeout(x);F.current.clear(),c([]),h([]),j([])},[]);return A.useImperativeHandle(u,()=>({launchFood:z,spawnToast:B,spawnBurst:U,clear:re}),[z,B,U,re]),r.jsxs("div",{className:"nm-fly-layer","aria-hidden":"true",children:[r.jsx("style",{children:Zh}),w.map(x=>r.jsx("div",{className:"nm-fly-burst",style:{left:x.x,top:x.y},children:x.particles.map((q,I)=>r.jsx("span",{className:"nm-fly-spark",style:{width:q.size,height:q.size,background:q.color,boxShadow:`0 0 8px ${q.color}`,"--nm-sx":`${Math.cos(q.angle)*q.dist}px`,"--nm-sy":`${Math.sin(q.angle)*q.dist}px`}},I))},x.id)),p.map(x=>r.jsx(Kh,{flight:x,onFinished:D},x.id)),f.map(x=>r.jsxs("div",{"data-floating-text":x.text,className:`nm-fly-toast nm-fly-toast--${x.tone}`,style:{left:x.x,top:x.y,"--nm-toast-dur":`${x.durationMs}ms`},children:[r.jsx("span",{className:"nm-fly-toast-main",children:x.text}),x.subText&&r.jsx("span",{className:"nm-fly-toast-sub",children:x.subText})]},x.id))]})}),xo=[{level:1,requiredStars:0,name:"街边小三轮推车",shortName:"小三轮推车",signboardText:"夜宵摊",atmosphereDesc:"昏黄单灯泡、手写硬纸板招牌、安静晚风与蝉鸣",themeColor:"#FFB74D",accentColor:"#8D6E63",visualImplemented:!0},{level:2,requiredStars:5,name:"折叠桌串灯小吃摊",shortName:"串灯小吃摊",signboardText:"热乎夜宵",atmosphereDesc:"暖黄钨丝小灯串、蓝色折叠桌与红色塑料凳，烟火气升起",themeColor:"#FFD54F",accentColor:"#4DD0E1",visualImplemented:!0},{level:3,requiredStars:12,name:"复古铁皮移动餐车",shortName:"移动餐车",signboardText:"深夜餐车",atmosphereDesc:"餐车亮灯窗、铁板飘出滋啦白烟粒子、路人逛夜市剪影",themeColor:"#FF8A3D",accentColor:"#5CE69A",visualImplemented:!0},{level:4,requiredStars:20,name:"霓虹招牌人气档口",shortName:"人气档口",signboardText:"爆单档口",atmosphereDesc:"赛博暖色中式霓虹灯牌、排队小围栏、人声鼎沸热闹氛围",themeColor:"#FF5E7E",accentColor:"#4DD0E1",visualImplemented:!0},{level:5,requiredStars:30,name:"全城爆火网红大排档",shortName:"网红大排档",signboardText:"夜市食神大排档",atmosphereDesc:"巨型发光大排档门头、满桌举杯氛围、庆典烟花与食神徽章",themeColor:"#FFD54F",accentColor:"#FF5E7E",visualImplemented:!0}],Sl=30;function Ml(o){const s=Math.max(0,Math.floor(o));let u=1;for(const p of xo)s>=p.requiredStars&&(u=p.level);return u}function yo(o){return xo[o-1]}function Jh(o){return yo(Ml(o))}function zf(o){return o>=5?null:xo[o]}function Wf(o){const s=Math.max(0,Math.floor(o)),u=Jh(s),p=zf(u.level);if(!p)return{current:u,next:null,totalStars:s,starsToNext:0,progressPercent:100,isMaxLevel:!0};const c=p.requiredStars-u.requiredStars,f=s-u.requiredStars,h=c>0?Math.min(100,Math.max(0,Math.round(f/c*100))):100;return{current:u,next:p,totalStars:s,starsToNext:Math.max(0,p.requiredStars-s),progressPercent:h,isMaxLevel:!1}}const eg=`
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
`;let Gd=!1;function tg(){if(Gd||typeof document>"u"||(Gd=!0,document.getElementById("nm-stall-backdrop-styles")))return;const o=document.createElement("style");o.id="nm-stall-backdrop-styles",o.textContent=eg,document.head.appendChild(o)}function ng({level:o}){return r.jsxs("svg",{viewBox:"0 0 420 220",preserveAspectRatio:"xMidYMid slice","aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:1},children:[r.jsxs("defs",{children:[r.jsxs("radialGradient",{id:"nm-live-warm-glow",cx:"50%",cy:"50%",r:"50%",children:[r.jsx("stop",{offset:"0%",stopColor:"#FFE17D",stopOpacity:"0.62"}),r.jsx("stop",{offset:"50%",stopColor:"#FFB74D",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#FFB74D",stopOpacity:"0"})]}),r.jsxs("radialGradient",{id:"nm-live-cyan-neon",cx:"50%",cy:"50%",r:"50%",children:[r.jsx("stop",{offset:"0%",stopColor:"#4DD0E1",stopOpacity:"0.52"}),r.jsx("stop",{offset:"60%",stopColor:"#4DD0E1",stopOpacity:"0.16"}),r.jsx("stop",{offset:"100%",stopColor:"#4DD0E1",stopOpacity:"0"})]}),r.jsxs("radialGradient",{id:"nm-live-pink-neon",cx:"50%",cy:"50%",r:"50%",children:[r.jsx("stop",{offset:"0%",stopColor:"#FF5E7E",stopOpacity:"0.5"}),r.jsx("stop",{offset:"60%",stopColor:"#FF5E7E",stopOpacity:"0.16"}),r.jsx("stop",{offset:"100%",stopColor:"#FF5E7E",stopOpacity:"0"})]})]}),o===1&&r.jsxs("g",{children:[r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"192",cy:"116",r:"56",fill:"url(#nm-live-warm-glow)"}),r.jsx("circle",{className:"nm-sb-star-1",cx:"72",cy:"30",r:"1.8",fill:"#FFF4C2"}),r.jsx("circle",{className:"nm-sb-star-2",cx:"256",cy:"24",r:"1.6",fill:"#E4ECFF"}),r.jsx("circle",{className:"nm-sb-star-3",cx:"348",cy:"40",r:"1.5",fill:"#FFF3C4"}),r.jsx("circle",{className:"nm-sb-breeze-1",cx:"110",cy:"136",r:"2",fill:"#FFE28A"}),r.jsx("circle",{className:"nm-sb-breeze-2",cx:"290",cy:"128",r:"1.8",fill:"#FFD17A"}),r.jsxs("g",{fill:"none",stroke:"#FFF6E5",strokeWidth:"2.8",strokeLinecap:"round",opacity:"0.55",children:[r.jsx("path",{className:"nm-sb-steam-1",d:"M210 144 Q202 132 211 122"}),r.jsx("path",{className:"nm-sb-steam-2",d:"M222 146 Q230 135 221 124"})]})]}),o===2&&r.jsxs("g",{children:[r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"54",cy:"42",r:"24",fill:"url(#nm-live-warm-glow)"}),r.jsx("circle",{className:"nm-sb-bulb-halo-alt",cx:"128",cy:"24",r:"26",fill:"url(#nm-live-warm-glow)"}),r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"292",cy:"24",r:"26",fill:"url(#nm-live-warm-glow)"}),r.jsx("circle",{className:"nm-sb-bulb-halo-alt",cx:"366",cy:"44",r:"24",fill:"url(#nm-live-warm-glow)"}),r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"210",cy:"138",r:"64",fill:"url(#nm-live-warm-glow)",opacity:"0.5"}),r.jsxs("g",{fill:"none",stroke:"#FFF6E5",strokeWidth:"3",strokeLinecap:"round",opacity:"0.55",children:[r.jsx("path",{className:"nm-sb-steam-1",d:"M206 140 Q198 126 208 114"}),r.jsx("path",{className:"nm-sb-steam-2",d:"M224 142 Q232 128 222 116"}),r.jsx("path",{className:"nm-sb-steam-3",d:"M190 144 Q183 132 192 120",strokeWidth:"2.2"})]}),r.jsx("circle",{className:"nm-sb-breeze-1",cx:"88",cy:"118",r:"2",fill:"#FFE599"}),r.jsx("circle",{className:"nm-sb-breeze-2",cx:"322",cy:"112",r:"2",fill:"#4DD0E1"})]}),o===3&&r.jsxs("g",{children:[r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"218",cy:"122",r:"60",fill:"url(#nm-live-warm-glow)",opacity:"0.55"}),r.jsx("circle",{className:"nm-sb-bulb-halo-alt",cx:"164",cy:"112",r:"22",fill:"url(#nm-live-warm-glow)"}),r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"304",cy:"114",r:"22",fill:"url(#nm-live-warm-glow)"}),r.jsxs("g",{fill:"none",stroke:"#FFF8EA",strokeWidth:"3",strokeLinecap:"round",opacity:"0.62",children:[r.jsx("path",{className:"nm-sb-steam-1",d:"M268 142 Q260 128 270 116"}),r.jsx("path",{className:"nm-sb-steam-2",d:"M282 144 Q290 130 280 118"}),r.jsx("path",{className:"nm-sb-steam-3",d:"M275 136 Q268 122 277 108",strokeWidth:"2.2"})]}),r.jsx("circle",{className:"nm-sb-star-1",cx:"84",cy:"24",r:"1.7",fill:"#FFF3C4"}),r.jsx("circle",{className:"nm-sb-star-2",cx:"332",cy:"28",r:"1.6",fill:"#DCE8FF"}),r.jsx("circle",{className:"nm-sb-breeze-1",cx:"98",cy:"134",r:"2",fill:"#FFD57A"}),r.jsx("circle",{className:"nm-sb-breeze-2",cx:"348",cy:"128",r:"2",fill:"#80DEEA"})]}),o===4&&r.jsxs("g",{children:[r.jsx("circle",{className:"nm-sb-neon-a",cx:"132",cy:"78",r:"34",fill:"url(#nm-live-cyan-neon)"}),r.jsx("circle",{className:"nm-sb-neon-b",cx:"292",cy:"76",r:"36",fill:"url(#nm-live-pink-neon)"}),r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"212",cy:"82",r:"30",fill:"url(#nm-live-warm-glow)",opacity:"0.65"}),r.jsx("circle",{className:"nm-sb-bulb-halo-alt",cx:"68",cy:"34",r:"22",fill:"url(#nm-live-warm-glow)"}),r.jsxs("g",{fill:"none",stroke:"#FFF6E5",strokeWidth:"2.8",strokeLinecap:"round",opacity:"0.58",children:[r.jsx("path",{className:"nm-sb-steam-1",d:"M138 148 Q130 134 140 120"}),r.jsx("path",{className:"nm-sb-steam-2",d:"M158 150 Q166 136 156 122"}),r.jsx("path",{className:"nm-sb-steam-3",d:"M174 148 Q168 135 176 124",strokeWidth:"2.2"})]}),r.jsx("circle",{className:"nm-sb-star-1",cx:"214",cy:"22",r:"1.8",fill:"#FFE699"}),r.jsx("circle",{className:"nm-sb-star-2",cx:"364",cy:"30",r:"1.6",fill:"#FF8DA6"}),r.jsx("circle",{className:"nm-sb-breeze-1",cx:"84",cy:"116",r:"2",fill:"#4DD0E1"}),r.jsx("circle",{className:"nm-sb-breeze-2",cx:"348",cy:"118",r:"2",fill:"#FF5E7E"})]}),o===5&&r.jsxs("g",{children:[r.jsxs("g",{className:"nm-sb-spark-a",children:[r.jsx("circle",{cx:"52",cy:"38",r:"28",fill:"url(#nm-live-warm-glow)",opacity:"0.55"}),r.jsx("circle",{cx:"48",cy:"34",r:"2.2",fill:"#FFE082"}),r.jsx("circle",{cx:"64",cy:"46",r:"1.8",fill:"#FF8A80"}),r.jsx("circle",{cx:"38",cy:"50",r:"1.6",fill:"#FFF3C4"})]}),r.jsxs("g",{className:"nm-sb-spark-b",children:[r.jsx("circle",{cx:"372",cy:"36",r:"30",fill:"url(#nm-live-pink-neon)",opacity:"0.52"}),r.jsx("circle",{cx:"368",cy:"32",r:"2.2",fill:"#FF9EBB"}),r.jsx("circle",{cx:"384",cy:"44",r:"1.8",fill:"#FFE082"}),r.jsx("circle",{cx:"354",cy:"48",r:"1.6",fill:"#FFF3C4"})]}),r.jsx("circle",{className:"nm-sb-bulb-halo",cx:"210",cy:"108",r:"68",fill:"url(#nm-live-warm-glow)",opacity:"0.48"}),r.jsxs("g",{fill:"none",stroke:"#FFF6E5",strokeWidth:"2.8",strokeLinecap:"round",opacity:"0.56",children:[r.jsx("path",{className:"nm-sb-steam-1",d:"M74 156 Q66 142 76 128"}),r.jsx("path",{className:"nm-sb-steam-2",d:"M352 156 Q360 142 350 128"}),r.jsx("path",{className:"nm-sb-steam-3",d:"M112 152 Q105 140 114 128",strokeWidth:"2.2"})]}),r.jsx("circle",{className:"nm-sb-star-1",cx:"152",cy:"24",r:"1.7",fill:"#FFF4C2"}),r.jsx("circle",{className:"nm-sb-star-2",cx:"268",cy:"22",r:"1.7",fill:"#FFD54F"}),r.jsx("circle",{className:"nm-sb-star-3",cx:"210",cy:"16",r:"1.5",fill:"#E4ECFF"})]})]})}function rg({level:o}){const s=yo(o),u=o===3?"#1A243B":o===4?"#1B1530":"#24182F",p=o===3?"#3B2F37":o===4?"#381C3E":"#42252A";return r.jsxs("svg",{viewBox:"0 0 420 220",preserveAspectRatio:"xMidYMax slice","aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"},children:[r.jsxs("defs",{children:[r.jsxs("linearGradient",{id:`nm-lv${o}-sky`,x1:"0%",y1:"0%",x2:"0%",y2:"100%",children:[r.jsx("stop",{offset:"0%",stopColor:u}),r.jsx("stop",{offset:"100%",stopColor:p})]}),r.jsxs("radialGradient",{id:`nm-lv${o}-glow`,cx:"50%",cy:"45%",r:"55%",children:[r.jsx("stop",{offset:"0%",stopColor:s.themeColor,stopOpacity:"0.4"}),r.jsx("stop",{offset:"60%",stopColor:s.accentColor,stopOpacity:"0.14"}),r.jsx("stop",{offset:"100%",stopColor:s.themeColor,stopOpacity:"0"})]})]}),r.jsx("rect",{width:"420",height:"220",fill:`url(#nm-lv${o}-sky)`}),r.jsxs("g",{children:[r.jsx("circle",{className:"nm-sb-star-1",cx:"56",cy:"24",r:"1.8",fill:"#FFE8A3"}),r.jsx("circle",{className:"nm-sb-star-2",cx:"164",cy:"18",r:"1.5",fill:"#DCE4FF"}),r.jsx("circle",{className:"nm-sb-star-3",cx:"318",cy:"26",r:"1.8",fill:"#FFD77A"})]}),r.jsx("rect",{width:"420",height:"220",fill:`url(#nm-lv${o}-glow)`}),r.jsx("rect",{x:"0",y:"180",width:"420",height:"40",fill:"#1D192B"}),r.jsx("path",{d:"M0 180 L420 180",stroke:s.themeColor,strokeWidth:"2",opacity:"0.55"}),o===3&&r.jsxs("g",{transform:"translate(86, 62)",children:[r.jsx("rect",{x:"0",y:"24",width:"248",height:"94",rx:"18",fill:"#3D5263",stroke:"#1E2B38",strokeWidth:"3"}),r.jsx("rect",{x:"18",y:"42",width:"154",height:"46",rx:"8",fill:"#FFE29E",opacity:"0.88",stroke:"#5E3C24",strokeWidth:"2.5"}),r.jsx("rect",{x:"0",y:"76",width:"248",height:"10",fill:s.themeColor,opacity:"0.88"}),r.jsx("circle",{cx:"52",cy:"118",r:"20",fill:"#232533",stroke:"#8C99A8",strokeWidth:"4"}),r.jsx("circle",{cx:"198",cy:"118",r:"20",fill:"#232533",stroke:"#8C99A8",strokeWidth:"4"}),r.jsxs("g",{fill:"none",stroke:"#FFF4DC",strokeWidth:"3",strokeLinecap:"round",children:[r.jsx("path",{className:"nm-sb-steam-1",d:"M62 22 Q54 10 64 0"}),r.jsx("path",{className:"nm-sb-steam-2",d:"M98 20 Q106 8 96 -2"})]})]}),o===4&&r.jsxs("g",{children:[r.jsx("rect",{x:"64",y:"34",width:"292",height:"46",rx:"10",fill:"#261433",stroke:s.themeColor,strokeWidth:"3.5"}),r.jsx("rect",{x:"74",y:"42",width:"272",height:"30",rx:"6",fill:"none",stroke:s.accentColor,strokeWidth:"2",opacity:"0.85"}),r.jsx("circle",{cx:"110",cy:"126",r:"26",fill:s.themeColor,opacity:"0.16"}),r.jsx("circle",{cx:"310",cy:"126",r:"26",fill:s.accentColor,opacity:"0.16"}),r.jsx("path",{d:"M40 162 L380 162",stroke:s.themeColor,strokeWidth:"3",strokeDasharray:"10 8",opacity:"0.65"}),r.jsx("rect",{x:"52",y:"148",width:"6",height:"34",fill:"#6E7A94"}),r.jsx("rect",{x:"208",y:"148",width:"6",height:"34",fill:"#6E7A94"}),r.jsx("rect",{x:"362",y:"148",width:"6",height:"34",fill:"#6E7A94"})]}),o===5&&r.jsxs("g",{children:[r.jsxs("g",{stroke:s.themeColor,strokeWidth:"2.4",strokeLinecap:"round",opacity:"0.85",children:[r.jsx("line",{x1:"76",y1:"36",x2:"76",y2:"18"}),r.jsx("line",{x1:"76",y1:"36",x2:"90",y2:"26"}),r.jsx("line",{x1:"76",y1:"36",x2:"62",y2:"26"}),r.jsx("line",{x1:"76",y1:"36",x2:"88",y2:"48"}),r.jsx("line",{x1:"76",y1:"36",x2:"64",y2:"48"})]}),r.jsxs("g",{stroke:s.accentColor,strokeWidth:"2.4",strokeLinecap:"round",opacity:"0.85",children:[r.jsx("line",{x1:"346",y1:"44",x2:"346",y2:"26"}),r.jsx("line",{x1:"346",y1:"44",x2:"360",y2:"34"}),r.jsx("line",{x1:"346",y1:"44",x2:"332",y2:"34"}),r.jsx("line",{x1:"346",y1:"44",x2:"358",y2:"56"}),r.jsx("line",{x1:"346",y1:"44",x2:"334",y2:"56"})]}),r.jsx("path",{d:"M40 94 Q210 52 380 94 L394 180 L26 180 Z",fill:"#3A1D2E",stroke:s.themeColor,strokeWidth:"3.2"}),r.jsx("rect",{x:"86",y:"76",width:"248",height:"40",rx:"10",fill:"#591C32",stroke:"#FFE082",strokeWidth:"3"}),r.jsx("circle",{cx:"144",cy:"148",r:"20",fill:"#FFD54F",opacity:"0.22"}),r.jsx("circle",{cx:"276",cy:"148",r:"20",fill:"#FF5E7E",opacity:"0.22"})]})]})}function bo({level:o,mode:s="game",celebrate:u=!1,className:p="",style:c,children:f}){tg();const h=yo(o),w=Ma[o],j={position:"relative",width:"100%",height:s==="game"?"100%":void 0,minHeight:s==="preview"?140:s==="home"?176:void 0,borderBottom:`2px solid ${h.themeColor}77`,boxShadow:u?`inset 0 0 42px ${h.themeColor}66`:void 0,overflow:"hidden",backgroundColor:"#14182b",...c};return r.jsxs("div",{"data-stall-level":o,"data-stall-mode":s,className:p,style:j,children:[w?r.jsxs(r.Fragment,{children:[r.jsx("img",{src:w,alt:"","aria-hidden":"true",draggable:!1,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:s==="game"?"center 62%":"center 52%",display:"block",pointerEvents:"none",userSelect:"none"}}),r.jsx(ng,{level:o})]}):r.jsx(rg,{level:o}),u&&r.jsx("div",{"aria-hidden":"true",className:"nm-sb-celebrate-ring",style:{position:"absolute",inset:0,background:`radial-gradient(circle at 50% 45%, ${h.themeColor}4a 0%, transparent 66%)`,pointerEvents:"none",zIndex:1}}),r.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,background:s==="game"?"linear-gradient(180deg, rgba(12,15,29,0.56) 0%, rgba(12,15,29,0.16) 45%, rgba(12,15,29,0.44) 100%)":"linear-gradient(180deg, rgba(12,15,29,0.34) 0%, rgba(12,15,29,0.06) 55%, rgba(12,15,29,0.42) 100%)",pointerEvents:"none",zIndex:1}}),r.jsx("div",{style:{position:"relative",zIndex:2,width:"100%",height:"100%"},children:f})]})}const og=`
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

.nm-gb-comic-bubble--drunk {
  background: #fff6df;
  border-color: #7a4112;
  box-shadow: 0 3px 0 #7a4112, 0 0 14px rgba(255, 193, 77, 0.5);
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

.nm-gb-comic-bubble--drunk .nm-gb-comic-tail-border {
  border-top-color: #7a4112;
}

.nm-gb-comic-bubble--drunk .nm-gb-comic-tail-fill {
  border-top-color: #fff6df;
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

.nm-gb-bubble-badge--drunk {
  background: linear-gradient(135deg, #ffe39b, #ffc14d);
  color: #421f04;
  border-color: #7a4112;
}

.nm-gb-bubble-badge--drunk-extra {
  background: linear-gradient(135deg, #ffbd59, #ff8533);
  color: #2e1102;
  border-color: #7a4112;
  box-shadow: 0 0 8px rgba(255, 165, 64, 0.62), 0 1px 3px rgba(0, 0, 0, 0.35);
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
`;function gn(o){if(!o)return null;const s=o.getBoundingClientRect();return s.width===0&&s.height===0?null:{x:s.left+s.width/2,y:s.top+s.height/2}}const ig=["①","②","③","④","⑤"];function lg(o){return ig[o-1]??String(o)}function sg({week:o,sessionKey:s,stallLevel:u,soundEnabled:p,tutorialSeen:c,onToggleSound:f,onDismissTutorial:h,onBackHome:w,onRestart:j,onGameWon:v,onGameFailed:F}){const M=A.useMemo(()=>Hh(o),[o]),[b,D]=A.useState(()=>El(M,{initialStatus:"playing",startMs:0})),[z,B]=A.useState(!1),[U,re]=A.useState(!1),[x,q]=A.useState({width:380,height:258}),[I,O]=A.useState(!1),[R,g]=A.useState({}),[m,k]=A.useState(null),[P,ee]=A.useState({}),[J,H]=A.useState({}),[oe,ae]=A.useState({}),[de,se]=A.useState({}),[T,$]=A.useState(null),[Y,S]=A.useState({}),[Q,ye]=A.useState(!1),[le,ue]=A.useState(!1),Se=A.useRef(null),Me=A.useRef(null),Z=A.useRef(null),je=A.useRef(new Map),Te=A.useRef(new Map),Xt=A.useRef(new Map),yn=A.useRef(new Map),ur=A.useRef(performance.now()),cr=A.useRef(0),Jt=A.useRef(null),In=A.useRef(null),bn=A.useRef([]),dr=A.useCallback(()=>{for(const L of bn.current)window.clearTimeout(L);bn.current=[]},[]),nt=A.useCallback((L,ne)=>{const pe=window.setTimeout(()=>{bn.current=bn.current.filter(we=>we!==pe),L()},ne);return bn.current.push(pe),pe},[]);A.useEffect(()=>{var L;dr(),(L=Z.current)==null||L.clear(),D(El(M,{initialStatus:"playing",startMs:0})),B(!1),re(!1),O(!1),g({}),k(null),ee({}),H({}),ae({}),se({}),$(null),S({}),ye(!1),ue(!1),ur.current=performance.now(),cr.current=0,Jt.current=null,In.current=null},[M,s,dr]),A.useEffect(()=>()=>{dr()},[dr]),A.useEffect(()=>{const L=Se.current;if(!L)return;const ne=()=>{const we=L.getBoundingClientRect();we.width>0&&we.height>0&&q({width:we.width,height:we.height})};if(ne(),typeof ResizeObserver>"u")return;const pe=new ResizeObserver(ne);return pe.observe(L),()=>pe.disconnect()},[]);const en=A.useCallback(()=>{const L=Jt.current??performance.now();return Math.max(0,Math.round(L-ur.current-cr.current))},[]);A.useEffect(()=>{if(z){Jt.current===null&&(Jt.current=performance.now());return}Jt.current!==null&&(cr.current+=performance.now()-Jt.current,Jt.current=null)},[z]),A.useEffect(()=>{if(z||b.status!=="playing")return;const L=window.setInterval(()=>{const ne=en();D(pe=>pe.status!=="playing"?pe:Ir(pe,{type:"SYNC_TIME",elapsedMs:ne}))},100);return()=>window.clearInterval(L)},[z,b.status,en]);const tn=A.useRef(new Set);A.useEffect(()=>{tn.current.clear()},[M,s]),A.useEffect(()=>{var L;if(b.status==="playing")for(const ne of b.lastEvents){if(ne.type!=="timer_expired"||tn.current.has(ne.customerUid))continue;tn.current.add(ne.customerUid),G.playTimerExpired();const pe=gn(Te.current.get(ne.slotIndex));pe&&((L=Z.current)==null||L.spawnToast({text:"超时啦 · 不扣分不判负",subText:"继续出餐就行~",x:pe.x,y:pe.y+8,tone:"info",durationMs:1200}))}},[b.lastEvents,b.status]);const Bt=A.useCallback(L=>{ee(ne=>({...ne,[L]:!1})),window.requestAnimationFrame(()=>{ee(ne=>({...ne,[L]:!0})),nt(()=>{ee(ne=>{const pe={...ne};return delete pe[L],pe})},290)})},[nt]),fr=Zt(b,"callNext");A.useEffect(()=>{if(!le)return;if(z||!fr){ue(!1);return}const L=ne=>{ne.key==="Escape"&&ue(!1)};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[le,z,fr]);const pr=A.useCallback((L,ne)=>{const pe=new Map;for(let ve=0;ve<5;ve+=1){const Ge=gn(yn.current.get(ve));Ge&&pe.set(ve,Ge)}const we=new Map,We=new Map;for(let ve=0;ve<b.activeCustomers.length;ve+=1){const Ge=gn(Te.current.get(ve));Ge&&we.set(ve,Ge);const Ze=b.activeCustomers[ve];if(Ze)for(let an=0;an<Ze.items.length;an+=1){const Ae=gn(Xt.current.get(`${ve}_${an}`));Ae&&We.set(`${ve}_${an}`,Ae)}}const Ee=gn(Me.current)??{x:window.innerWidth/2,y:window.innerHeight*.45};return{startPt:L,startRotation:ne,trayPoints:pe,customerCardPoints:we,customerItemPoints:We,boardCenter:Ee}},[b.activeCustomers]),mr=A.useCallback((L,ne,pe)=>{var Bn,vn,un,wn,jn;const we=ne.lastEvents,We=pe.startPt??pe.boardCenter,Ee=pe.startRotation??0;let ve=220;for(const ce of we){if(ce.type==="tile_to_customer"&&!ce.isChain){const Ie=`${ce.customerUid}_${ce.itemIndex}`,Fe=`${ce.customerSlotIndex}_${ce.itemIndex}`,Ne=pe.customerItemPoints.get(Fe)??pe.customerCardPoints.get(ce.customerSlotIndex)??{x:window.innerWidth/2,y:120};G.playServe(ce.combo),H(Ve=>({...Ve,[Ie]:!0})),(Bn=Z.current)==null||Bn.launchFood({foodId:ce.foodId,from:We,to:Ne,size:60,durationMs:205,startRotation:Ee,onLand:()=>{var Ve;H(Re=>{const ut={...Re};return delete ut[Ie],ut}),Bt(`cust_${Ie}`),(Ve=Z.current)==null||Ve.spawnBurst({x:Ne.x,y:Ne.y,count:6})}}),ce.combo>=2&&ce.comboBonus>0&&((vn=Z.current)==null||vn.spawnToast({text:`${ce.combo} 连击 +${ce.comboBonus}`,x:Ne.x,y:Ne.y-22,tone:"combo",delayMs:120,durationMs:780})),ve=Math.max(ve,240)}if(ce.type==="tile_to_tray"){const Ie=pe.trayPoints.get(ce.trayIndex)??{x:window.innerWidth/2,y:window.innerHeight-110};G.playToTray(),ae(Fe=>({...Fe,[ce.trayIndex]:!0})),(un=Z.current)==null||un.launchFood({foodId:ce.foodId,from:We,to:Ie,size:56,durationMs:195,startRotation:Ee,onLand:()=>{ae(Fe=>{const Ne={...Fe};return delete Ne[ce.trayIndex],Ne}),Bt(`tray_${ce.trayIndex}`)}}),ve=Math.max(ve,220)}if(ce.type==="tiles_uncovered"&&ce.tileUids.length>0){const Ie={};for(const Fe of ce.tileUids)Ie[Fe]=!0;g(Fe=>({...Fe,...Ie})),nt(()=>{g(Fe=>{const Ne={...Fe};for(const Ve of ce.tileUids)delete Ne[Ve];return Ne})},340)}}const Ge=we.filter(ce=>ce.type==="blogger_order_broken");for(const ce of Ge){const Ie=pe.customerCardPoints.get(ce.slotIndex)??{x:window.innerWidth/2,y:120};(wn=Z.current)==null||wn.spawnToast({text:"乱序啦 · 仍可继续出餐",x:Ie.x,y:Math.max(86,Ie.y-12),tone:"info",delayMs:140,durationMs:1280})}const Ze=we.filter(ce=>ce.type==="tile_to_customer"&&ce.isChain);if(Ze.length>0){const ce={},Ie={};for(const Fe of Ze){Ie[`${Fe.customerUid}_${Fe.itemIndex}`]=!0;const Ne=Fe.fromTrayIndex;if(Ne===void 0)continue;const Ve=L.tiles.find(Re=>Re.uid===Fe.tileUid);Ve&&(ce[Ne]=Ve)}Object.keys(ce).length>0&&se(Fe=>({...Fe,...ce})),Object.keys(Ie).length>0&&H(Fe=>({...Fe,...Ie})),(jn=Z.current)==null||jn.spawnToast({text:`连锁解套 ×${Ze.length}！`,subText:Ze.length>=2?"多米诺爆单爽翻天~":"空盘秒腾位！",x:pe.boardCenter.x,y:pe.boardCenter.y-28,tone:"chain",delayMs:165,durationMs:1080}),Ze.forEach((Fe,Ne)=>{var cn,dn;const Ve=190+Ne*120,Re=Fe.fromTrayIndex??0,ut=`${Fe.customerUid}_${Fe.itemIndex}`,ze=((cn=L.activeCustomers[Fe.customerSlotIndex])==null?void 0:cn.uid)===Fe.customerUid,wt=pe.trayPoints.get(Re)??{x:window.innerWidth/2,y:window.innerHeight-110},yt=(ze?pe.customerItemPoints.get(`${Fe.customerSlotIndex}_${Fe.itemIndex}`):void 0)??pe.customerCardPoints.get(Fe.customerSlotIndex)??{x:window.innerWidth/2,y:120};(dn=Z.current)==null||dn.launchFood({foodId:Fe.foodId,from:wt,to:yt,size:58,durationMs:215,delayMs:Ve,isChain:!0,onStart:()=>{se(jt=>{if(!(Re in jt))return jt;const ft={...jt};return delete ft[Re],ft}),G.playChainServe(Fe.chainStep),S(jt=>({...jt,[Re]:!0})),nt(()=>{S(jt=>{const ft={...jt};return delete ft[Re],ft})},260)},onLand:()=>{var jt,ft;H(Rn=>{if(!(ut in Rn))return Rn;const Cn={...Rn};return delete Cn[ut],Cn}),Bt(`cust_card_${Fe.customerSlotIndex}`),Bt(`cust_${ut}`),(jt=Z.current)==null||jt.spawnBurst({x:yt.x,y:yt.y,color:"#5CE69A",count:9}),Fe.comboBonus>0&&((ft=Z.current)==null||ft.spawnToast({text:`+${Fe.comboBonus}`,x:yt.x+(Ne%2===0?-34:34),y:yt.y+20,tone:"combo",durationMs:680}))}}),ve=Math.max(ve,Ve+250)})}const an=we.filter(ce=>ce.type==="customer_extra_item"),Ae=new Set;an.forEach((ce,Ie)=>{var Re;Ae.add(ce.customerUid);const Fe=we.indexOf(ce);let Ne=205+Ie*120;for(let ut=Fe-1;ut>=0;ut-=1){const ze=we[ut];if(ze.type==="tile_to_customer"&&ze.customerUid===ce.customerUid){if(ze.isChain){const wt=Ze.indexOf(ze);Ne=190+Math.max(0,wt)*120+215}else Ne=205;break}}const Ve=pe.customerCardPoints.get(ce.slotIndex)??{x:window.innerWidth/2,y:120};nt(()=>{G.playDrunkExtra(),Bt(`cust_card_${ce.slotIndex}`)},Ne),(Re=Z.current)==null||Re.spawnToast({text:"老板再来一份！",subText:"微醺追单 · 补齐 +140",x:Ve.x,y:Math.max(76,Ve.y-28),tone:"special",delayMs:Ne,durationMs:1240}),ve=Math.max(ve,Ne+260)}),we.filter(ce=>ce.type==="customer_completed").forEach((ce,Ie)=>{var ut;const Fe=Ae.has(ce.customerUid)?240:0,Ne=240+Ie*140+(Ze.length>0&&Ie>0?180:0)+Fe,Ve=pe.customerCardPoints.get(ce.slotIndex)??{x:window.innerWidth/2,y:120},Re=[];ce.speedBonus>=50?Re.push(`极速+${ce.speedBonus}`):ce.speedBonus>0&&Re.push(`热乎+${ce.speedBonus}`),ce.specialBonus>0&&(ce.customerType==="delivery"?Re.push(`准时达+${ce.specialBonus}`):ce.customerType==="foodie"?Re.push(`大胃王+${ce.specialBonus}`):ce.customerType==="blogger"?Re.push(`完美顺序+${ce.specialBonus}`):ce.customerType==="drunk"?Re.push(`微醺 +${ce.specialBonus}`):Re.push(`彩蛋+${ce.specialBonus}`)),nt(()=>{ce.customerType==="foodie"?G.playFoodieComplete():ce.customerType==="blogger"&&ce.specialBonus>0?G.playBloggerPerfect():ce.customerType==="drunk"?G.playDrunkComplete():G.playCustomerComplete()},Ne),(ut=Z.current)==null||ut.spawnToast({text:`+${ce.reputationGained} 口碑`,subText:Re.length>0?Re.join(" · "):void 0,x:Ve.x,y:Math.max(76,Ve.y-34),tone:ce.specialBonus>0?"special":"score",delayMs:Ne,durationMs:ce.specialBonus>0?1280:980}),ve=Math.max(ve,Ne+220)}),ne.status==="won"&&In.current!==s?(In.current=s,O(!0),nt(()=>{G.playWin(),v(ne)},Math.max(580,ve+220))):ne.status==="failed"&&In.current!==s&&(In.current=s,nt(()=>{G.playFail(),F(ne)},Math.max(420,ve+160)))},[nt,Bt,s,v,F]),Ar=A.useCallback(L=>{if(z||b.status!=="playing")return;if(le&&ue(!1),G.unlock(),L.coveredBy.length>0){G.playClick(),k(null),window.requestAnimationFrame(()=>k(L.uid)),nt(()=>k(Ee=>Ee===L.uid?null:Ee),240);return}const ne=gn(je.current.get(L.uid))??gn(Me.current)??{x:window.innerWidth/2,y:window.innerHeight/2},pe=pr(ne,L.rotation),we=en(),We=Ir(b,{type:"CLICK_TILE",tileUid:L.uid,elapsedMs:we});if(We===b){G.playClick();return}G.playPick(),D(We),o===1&&!c&&!U&&(re(!0),h()),mr(b,We,pe)},[z,b,le,pr,en,o,c,U,h,nt,mr]),Pr=A.useCallback(()=>{var pe;if(z||!Zt(b,"undo"))return;ue(!1),G.unlock();const L=Ir(b,{type:"USE_TOOL",tool:"undo"});if(L===b)return;G.playUndo(),H({}),ae({}),se({}),D(L);const ne=gn(Me.current);ne&&((pe=Z.current)==null||pe.spawnToast({text:"撤回一步啦",x:ne.x,y:ne.y+40,tone:"info",durationMs:700}))},[z,b]),kn=A.useCallback(()=>{var We,Ee;if(z||!Zt(b,"addTray"))return;ue(!1),G.unlock();const L=Ir(b,{type:"USE_TOOL",tool:"addTray"});if(L===b)return;G.playUnlockTray(),D(L);const ne=L.lastEvents.find(ve=>ve.type==="tool_used"),pe=ne&&ne.type==="tool_used"&&ne.trayIndex!==void 0?ne.trayIndex:4;$(pe),nt(()=>$(null),580);const we=gn(yn.current.get(pe));we&&((We=Z.current)==null||We.spawnBurst({x:we.x,y:we.y,color:"#4DD0E1",count:10}),(Ee=Z.current)==null||Ee.spawnToast({text:"第 5 盘已解锁！",x:we.x,y:we.y-36,tone:"unlock",durationMs:1050}))},[z,b,nt]),pi=A.useCallback(()=>{var pe,we;if(z||!Zt(b,"shuffle"))return;ue(!1),G.unlock();const L=Ir(b,{type:"USE_TOOL",tool:"shuffle"});if(L===b)return;G.playShuffle(),D(L),ye(!1),window.requestAnimationFrame(()=>{ye(!0),nt(()=>ye(!1),430)});const ne=gn(Me.current);ne&&((pe=Z.current)==null||pe.spawnBurst({x:ne.x,y:ne.y,color:"#FF9F43",count:10}),(we=Z.current)==null||we.spawnToast({text:"热锅颠一颠！",x:ne.x,y:ne.y-24,tone:"special",durationMs:920}))},[z,b,nt]),nn=A.useCallback(L=>{var ve;if(z||!Zt(b,"callNext")){ue(!1);return}G.unlock();const ne=pr(),pe=Ir(b,{type:"USE_TOOL",tool:"callNext",targetCustomerUid:L});if(ue(!1),pe===b)return;G.playCallNext(),D(pe);const we=pe.lastEvents.find(Ge=>Ge.type==="customer_called_next"),We=(we==null?void 0:we.slotIndex)??0,Ee=ne.customerCardPoints.get(We)??ne.boardCenter;Bt(`cust_card_${We}`),(ve=Z.current)==null||ve.spawnToast({text:"下位先来！",x:Ee.x,y:Math.max(74,Ee.y-24),tone:"unlock",durationMs:900}),mr(b,pe,ne)},[z,b,pr,Bt,mr]),hr=A.useCallback(()=>{if(!(z||!Zt(b,"callNext"))){if(G.unlock(),!le){G.playClick(),ue(!0);return}nn(void 0)}},[z,b,le,nn]),{boardPxWidth:zl,boardPxHeight:mi,tileSize:hi}=A.useMemo(()=>{const L=Math.max(200,x.width-8),ne=Math.max(136,x.height-8),pe=Math.min(L/zr,ne/Wr);return{boardPxWidth:Math.round(pe*zr),boardPxHeight:Math.round(pe*Wr),tileSize:Math.round(pe*or)}},[x.width,x.height]),rn=A.useMemo(()=>b.tiles.filter(L=>L.status==="board").sort((L,ne)=>L.layer-ne.layer||L.uid.localeCompare(ne.uid)),[b.tiles]),Or=A.useCallback((L,ne)=>{const pe=Me.current;if(ne&&pe&&(ne.clientX!==0||ne.clientY!==0)){const we=pe.getBoundingClientRect();if(we.width>0&&we.height>0){const We=(ne.clientX-we.left)/we.width*zr,Ee=(ne.clientY-we.top)/we.height*Wr;if(!ba(L,We,Ee,or,0)){let ve=null;for(let Ge=rn.length-1;Ge>=0;Ge-=1){const Ze=rn[Ge];if(ba(Ze,We,Ee,or,0)){ve=Ze;break}}if(!ve)for(let Ge=rn.length-1;Ge>=0;Ge-=1){const Ze=rn[Ge];if(Ze.coveredBy.length===0&&ba(Ze,We,Ee,or,1)){ve=Ze;break}}if(ve){Ar(ve);return}return}}}Ar(L)},[rn,Ar]),wo=A.useMemo(()=>{if(o!==1||c||U)return null;const L=rn.find(ne=>ne.coveredBy.length===0&&sr(b.activeCustomers,ne.foodId,b.elapsedMs)!==null);return(L==null?void 0:L.uid)??null},[o,c,U,rn,b.activeCustomers,b.elapsedMs]),jo=A.useMemo(()=>{const L=new Map;for(const ne of b.tiles)L.set(ne.uid,ne);return L},[b.tiles]),Co=wh(b),gr=_a(b.toolsRemaining),Lt=b.score+gr,[on,xr]=b.config.starThresholds,zn=Math.max(b.benchmarkScore,xr,Lt,1),gi=Math.min(100,Math.round(b.score/zn*100)),xi=Math.min(100,Math.round(Lt/zn*100)),yi=Math.min(100,Math.round(on/zn*100)),So=Math.min(100,Math.round(xr/zn*100)),Fo=Lt>=xr?3:Lt>=on?2:1,Wn=b.traySlots.filter(L=>!L.locked),yr=Wn.filter(L=>L.tileUid!==null).length>=Math.max(1,Wn.length-1),ki=Zt(b,"undo"),ln=Zt(b,"addTray"),Ur=Zt(b,"shuffle"),sn=b.traySlots.some(L=>L.locked),xt=b.activeCustomers.length>=3,Wl=o>=4||b.config.tools.shuffle>0||b.config.tools.callNext>0,Bl=(L,ne)=>{if(!L)return r.jsx("div",{ref:ze=>{ze?Te.current.set(ne,ze):Te.current.delete(ne)},className:"nm-gb-customer-slot nm-gb-customer-slot--empty","data-customer-slot":ne,children:r.jsx("span",{className:"nm-gb-empty-pill",children:"已结账 · 歇口茶"})},`empty_${ne}`);const pe=L.items.filter(ze=>!ze.fulfilled).length,we=pe===1&&L.items.length>=2,We=di(L),Ee=We?Wa(L,b.elapsedMs):null,ve=Ee!==null?Math.ceil(Ee/1e3):null,Ge=L.bonusTimerSec??18,Ze=Ee!==null?Math.max(0,Math.min(1,Ee/(Ge*1e3))):0,an=ve!==null&&ve<=3?"#ff8a3d":ve!==null&&ve<=6?"#ffd54f":"#5ce69a",Ae=xt?14:17.5,Eo=2*Math.PI*Ae,Bn=Eo*(1-Ze),vn=pe===0?"happy":We&&ve!==null&&ve<=12?"urgent":"waiting",un=uf(L.type,L.avatarId),wn=L.items.length>=4,jn=L.items.length>=3,ce=!!P[`cust_card_${ne}`],Ie=L.type==="blogger",Fe=L.type==="drunk",Ve=Ie&&!!L.orderedStrict&&!L.strictOrderBroken?L.items.findIndex(ze=>!ze.fulfilled):-1,Re=le&&fr,ut=xt?wn?42:jn?44:52:wn?44:jn?50:56;return r.jsxs("div",{ref:ze=>{ze?Te.current.set(ne,ze):Te.current.delete(ne)},role:Re?"button":void 0,tabIndex:Re?0:void 0,"aria-label":Re?`换走 ${L.displayName??"该食客"}`:void 0,"data-customer-slot":ne,"data-customer-uid":L.uid,"data-customer-type":L.type,"data-delivery-expired":L.bonusExpired?"true":"false","data-strict-broken":L.strictOrderBroken?"true":"false","data-extra-triggered":L.extraItemTriggered?"true":"false",className:["nm-gb-customer-slot",ce?"nm-gb-jelly":"",Re?"nm-gb-customer-slot--selectable":""].filter(Boolean).join(" "),onClick:Re?()=>nn(L.uid):void 0,onKeyDown:Re?ze=>{(ze.key==="Enter"||ze.key===" ")&&(ze.preventDefault(),nn(L.uid))}:void 0,children:[Re&&r.jsx("span",{className:"nm-gb-select-prompt-pill","data-testid":`call-next-target-${ne}`,children:"点此换走"}),r.jsx("div",{className:"nm-gb-comic-bubble-wrap",children:r.jsxs("div",{className:["nm-gb-comic-bubble",we?"nm-gb-comic-bubble--almost":"",We?"nm-gb-comic-bubble--delivery":"",L.type==="foodie"?"nm-gb-comic-bubble--foodie":"",Ie?"nm-gb-comic-bubble--blogger":"",Fe?"nm-gb-comic-bubble--drunk":""].filter(Boolean).join(" "),title:L.line,children:[L.type==="delivery"?r.jsx("span",{className:["nm-gb-bubble-badge",We?"nm-gb-bubble-badge--delivery":"nm-gb-bubble-badge--expired"].join(" "),children:We?"准时 +150":"超时不判负"}):L.type==="foodie"?r.jsx("span",{className:"nm-gb-bubble-badge nm-gb-bubble-badge--foodie",children:"大胃王 +180"}):Ie?r.jsx("span",{className:["nm-gb-bubble-badge",L.strictOrderBroken?"nm-gb-bubble-badge--broken":"nm-gb-bubble-badge--blogger"].join(" "),children:L.strictOrderBroken?"已乱序":"顺序 +200"}):Fe?r.jsx("span",{className:["nm-gb-bubble-badge",L.extraItemTriggered?"nm-gb-bubble-badge--drunk-extra":"nm-gb-bubble-badge--drunk"].join(" "),children:L.extraItemTriggered?"加菜 +140":"微醺 +140"}):we?r.jsx("span",{className:"nm-gb-bubble-badge",children:"差 1 样换客"}):null,r.jsx("span",{className:"nm-gb-comic-text",children:L.line}),r.jsx("span",{className:"nm-gb-comic-tail-border","aria-hidden":"true"}),r.jsx("span",{className:"nm-gb-comic-tail-fill","aria-hidden":"true"})]})}),r.jsxs("div",{className:"nm-gb-standee-stage",children:[un?r.jsx("img",{src:un,alt:L.displayName??"夜宵食客",draggable:!1,className:["nm-gb-standee-img",vn==="urgent"?"nm-gb-standee-img--urgent":"",vn==="happy"?"nm-gb-standee-img--happy":""].filter(Boolean).join(" ")}):r.jsx(If,{type:L.type,avatarId:L.avatarId,mood:vn,size:xt?84:104}),We&&ve!==null&&r.jsxs("div",{className:"nm-gb-delivery-ring-badge",children:[r.jsxs("svg",{className:"nm-gb-timer-ring",viewBox:xt?"0 0 34 34":"0 0 42 42","aria-hidden":"true","data-testid":`delivery-ring-${ne}`,children:[r.jsx("circle",{cx:xt?17:21,cy:xt?17:21,r:Ae,fill:"none",stroke:"rgba(255,255,255,0.22)",strokeWidth:xt?"3":"3.5"}),r.jsx("circle",{cx:xt?17:21,cy:xt?17:21,r:Ae,fill:"none",stroke:an,strokeWidth:xt?"3":"3.5",strokeLinecap:"round",strokeDasharray:Eo,strokeDashoffset:Bn,style:{transition:"stroke-dashoffset 100ms linear, stroke 200ms ease"}})]}),r.jsxs("span",{className:["nm-gb-timer-num",ve<=3?"nm-gb-timer-num--crit":ve<=6?"nm-gb-timer-num--warn":""].filter(Boolean).join(" "),"data-testid":`delivery-timer-${ne}`,children:[ve,"s"]})]}),r.jsx("div",{className:["nm-gb-body-orders",wn?"nm-gb-body-orders--multi":""].filter(Boolean).join(" "),"aria-label":"食客订单",children:L.items.map((ze,wt)=>{var vi;const yt=`${ne}_${wt}`,cn=`${L.uid}_${wt}`,dn=ze.fulfilled&&!J[cn],jt=!!P[`cust_${cn}`],ft=wt===Ve&&!dn,Rn=Ie||ze.orderIndex!==void 0,Cn=ze.orderIndex??wt+1,br=((vi=lr(ze.foodId))==null?void 0:vi.shortName)??ze.foodId;return r.jsxs("div",{ref:$r=>{$r?Xt.current.set(yt,$r):Xt.current.delete(yt)},"data-customer-item":yt,"data-food-id":ze.foodId,"data-fulfilled":ze.fulfilled?"true":"false","data-strict-next":ft?"true":"false",title:br,className:["nm-gb-order-slot",wn?"nm-gb-order-slot--multi":jn?"nm-gb-order-slot--compact":"",dn?"nm-gb-order-slot--done":"",ft?"nm-gb-order-slot--strict-next":"",jt?"nm-gb-jelly":""].filter(Boolean).join(" "),children:[Rn&&r.jsx("span",{className:["nm-gb-order-seq",dn?"nm-gb-order-seq--done":L.strictOrderBroken?"nm-gb-order-seq--broken":ft?"nm-gb-order-seq--next":""].filter(Boolean).join(" "),"aria-label":`第 ${Cn} 顺位`,children:lg(Cn)}),r.jsx(Kt,{foodId:ze.foodId,size:ut,compact:!0,style:{width:"96%",height:"96%",opacity:dn?.85:1}}),dn&&r.jsx("span",{className:"nm-gb-check-badge","aria-label":"已上菜",children:"✓"})]},`${L.uid}_${wt}`)})})]})]},L.uid)},Rl=o===1&&!c&&!U&&b.status==="playing";return r.jsxs("div",{className:"nm-gb-root","data-testid":"game-board-view","data-week":o,children:[r.jsx("style",{children:og}),r.jsx("section",{className:"nm-gb-top",children:r.jsx(bo,{level:u,mode:"game",celebrate:I,children:r.jsxs("div",{className:"nm-gb-top-inner",children:[r.jsxs("header",{className:"nm-gb-hud",children:[r.jsxs("div",{className:"nm-gb-score-card",children:[r.jsxs("div",{className:"nm-gb-score-head",children:[r.jsxs("span",{className:"nm-gb-week-label",children:["第 ",o," 周"]}),r.jsxs("span",{className:"nm-gb-score-num","data-testid":"hud-score",children:["口碑 ",b.score,gr>0&&r.jsxs("span",{className:"nm-gb-score-est",children:["(预估",Lt,")"]})]}),r.jsx("span",{className:"nm-gb-preview-stars","aria-label":`预计 ${Fo} 星`,children:[1,2,3].map(L=>r.jsx("span",{className:L<=Fo?"nm-gb-pstar-on":"nm-gb-pstar-off","aria-hidden":"true",children:"★"},L))})]}),r.jsxs("div",{className:"nm-gb-progress-wrap",role:"progressbar","aria-valuenow":Lt,"aria-valuemin":0,"aria-valuemax":zn,"aria-label":"口碑星级实时预览",children:[r.jsx("div",{className:"nm-gb-progress-est",style:{width:`${xi}%`}}),r.jsx("div",{className:"nm-gb-progress-live",style:{width:`${gi}%`}}),r.jsx("span",{className:"nm-gb-tick",style:{left:`${yi}%`},title:`2★ ${on}`}),r.jsx("span",{className:"nm-gb-tick",style:{left:`${So}%`},title:`3★ ${xr}`})]})]}),r.jsxs("div",{className:"nm-gb-hud-right",children:[r.jsxs("div",{className:"nm-gb-queue-pill","data-testid":"hud-remaining-customers",children:[r.jsx("span",{children:"剩"}),r.jsx("span",{children:Co}),r.jsx("span",{children:"位"})]}),r.jsx("button",{type:"button",className:"nm-gb-icon-btn","aria-label":p?"关闭音效":"开启音效",onClick:()=>{G.unlock(),f()},children:p?"🔊":"🔇"}),r.jsx("button",{type:"button",className:"nm-gb-icon-btn","aria-label":"重开本关",title:"重开本关",onClick:()=>{G.unlock(),G.playClick(),j()},children:"↺"}),r.jsx("button",{type:"button",className:"nm-gb-icon-btn","aria-label":"暂停",title:"暂停","data-testid":"hud-pause-btn",onClick:()=>{G.unlock(),G.playClick(),B(!0)},children:"⏸"})]})]}),r.jsx("div",{className:["nm-gb-customers",xt?"nm-gb-customers--triple":""].filter(Boolean).join(" "),style:{gridTemplateColumns:`repeat(${b.activeCustomers.length}, minmax(0, 1fr))`},children:b.activeCustomers.map((L,ne)=>Bl(L,ne))})]})})}),r.jsx("section",{className:"nm-gb-mid","aria-label":"摊位食材盘面",children:r.jsxs("div",{ref:Se,className:["nm-gb-mat",Q?"nm-gb-mat--shuffling":""].filter(Boolean).join(" "),children:[r.jsx("div",{ref:Me,className:["nm-gb-board-layer",Q?"nm-gb-board--shuffling":""].filter(Boolean).join(" "),"data-testid":"game-board-area",style:{width:zl,height:mi},children:rn.map(L=>{const ne=L.coveredBy.length>0,pe=!!R[L.uid],we=m===L.uid,We=L.uid===wo;return r.jsx("div",{ref:Ee=>{Ee?je.current.set(L.uid,Ee):je.current.delete(L.uid)},"data-tile-uid":L.uid,"data-food-id":L.foodId,"data-layer":L.layer,"data-covered":ne?"true":"false",className:"nm-gb-tile-wrap",style:{left:`${L.x/zr*100}%`,top:`${L.y/Wr*100}%`,zIndex:L.layer*10+(pe?5:0)},onClick:ne?Ee=>Or(L,Ee):void 0,children:r.jsx("div",{className:["nm-gb-tile-inner",pe?"nm-gb-tile--uncovered":"",we?"nm-gb-tile--blocked":""].filter(Boolean).join(" "),children:r.jsx(Kt,{foodId:L.foodId,size:hi,covered:ne,rotation:L.rotation,interactive:!ne&&b.status==="playing",highlighted:We,onClick:ne?void 0:Ee=>Or(L,Ee)})})},L.uid)})}),le&&r.jsxs("div",{className:"nm-gb-callnext-banner",role:"status","data-testid":"callnext-select-banner",children:[r.jsx("span",{children:"📣 点上方食客换走，或再点【叫号】自动换"}),r.jsx("button",{type:"button",className:"nm-gb-callnext-cancel",onClick:()=>{G.playClick(),ue(!1)},children:"取消"})]}),Rl&&r.jsxs("div",{className:"nm-gb-tutorial-pill",role:"status","data-testid":"tutorial-bubble",children:[r.jsx("span",{"aria-hidden":"true",children:"💡"}),r.jsx("span",{children:"点亮的食物直接上菜，挡路的会暂存空盘"}),r.jsx("button",{type:"button",className:"nm-gb-tutorial-close","aria-label":"收起提示",onClick:()=>{G.playClick(),re(!0),h()},children:"×"})]})]})}),r.jsxs("section",{className:"nm-gb-bottom","aria-label":"空盘暂存与夜市工具栏",children:[r.jsx("div",{className:"nm-gb-tray-section",children:r.jsx("div",{className:"nm-gb-tray-row","data-testid":"tray-row",children:b.traySlots.map(L=>{const ne=L.tileUid&&!oe[L.index]?jo.get(L.tileUid):de[L.index],pe=!!P[`tray_${L.index}`],we=T===L.index,We=!!Y[L.index];return L.locked?r.jsxs("div",{ref:Ee=>{Ee?yn.current.set(L.index,Ee):yn.current.delete(L.index)},role:"button",tabIndex:ln?0:-1,"aria-label":"锁定空盘位，点击使用临时加盘道具解锁","data-tray-slot":L.index,"data-locked":"true",className:"nm-gb-tray-slot nm-gb-tray-slot--locked",onClick:kn,onKeyDown:Ee=>{(Ee.key==="Enter"||Ee.key===" ")&&(Ee.preventDefault(),kn())},children:[r.jsx("span",{className:"nm-gb-lock-icon","aria-hidden":"true",children:"🔒"}),r.jsx("span",{className:"nm-gb-lock-label",children:ln?"点此加盘":"加盘解锁"})]},L.index):r.jsx("div",{ref:Ee=>{Ee?yn.current.set(L.index,Ee):yn.current.delete(L.index)},"data-tray-slot":L.index,"data-locked":"false","data-occupied":L.tileUid?"true":"false",className:["nm-gb-tray-slot",ne?"nm-gb-tray-slot--occupied":"",pe?"nm-gb-jelly":"",we?"nm-gb-tray-slot--unlock-flash":"",We?"nm-gb-tray-slot--chain-glow":"",!ne&&yr?"nm-gb-tray-slot--danger":""].filter(Boolean).join(" "),children:ne?r.jsx(Kt,{foodId:ne.foodId,size:52,compact:!0,rotation:Math.round(ne.rotation*.35),style:{width:"96%",height:"96%"}}):r.jsx("span",{className:"nm-gb-plate-rim","aria-hidden":"true"})},L.index)})})}),Wl?r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"nm-gb-toolbar nm-gb-toolbar--quad","aria-label":"夜市绝活工具栏",children:[r.jsxs("button",{type:"button",className:"nm-gb-tool-btn",disabled:!ki,"data-testid":"tool-undo-btn",onClick:Pr,children:[r.jsxs("span",{className:"nm-gb-tool-top",children:[r.jsx("span",{className:"nm-gb-tool-icon","aria-hidden":"true",children:"↩"}),r.jsxs("span",{className:`nm-gb-tool-count ${b.toolsRemaining.undo===0?"nm-gb-tool-count--empty":""}`,children:["×",b.toolsRemaining.undo]})]}),r.jsx("span",{className:"nm-gb-tool-name",children:"撤回一步"})]}),r.jsxs("button",{type:"button",className:"nm-gb-tool-btn nm-gb-tool-btn--add",disabled:!ln,"data-testid":"tool-add-tray-btn",onClick:kn,children:[r.jsxs("span",{className:"nm-gb-tool-top",children:[r.jsx("span",{className:"nm-gb-tool-icon","aria-hidden":"true",children:"＋"}),r.jsx("span",{className:["nm-gb-tool-count",sn&&b.toolsRemaining.addTray>0?"nm-gb-tool-count--cyan":"nm-gb-tool-count--empty"].join(" "),children:sn?`×${b.toolsRemaining.addTray}`:"全开"})]}),r.jsx("span",{className:"nm-gb-tool-name",children:"临时加盘"})]}),r.jsxs("button",{type:"button",className:"nm-gb-tool-btn nm-gb-tool-btn--shuffle",disabled:!Ur,"data-testid":"tool-shuffle-btn",onClick:pi,children:[r.jsxs("span",{className:"nm-gb-tool-top",children:[r.jsx("span",{className:"nm-gb-tool-icon","aria-hidden":"true",children:"🍳"}),r.jsxs("span",{className:["nm-gb-tool-count",b.toolsRemaining.shuffle>0?"nm-gb-tool-count--orange":"nm-gb-tool-count--empty"].join(" "),children:["×",b.toolsRemaining.shuffle]})]}),r.jsx("span",{className:"nm-gb-tool-name",children:"颠勺洗牌"})]}),r.jsxs("button",{type:"button",className:["nm-gb-tool-btn nm-gb-tool-btn--callnext",le?"nm-gb-tool-btn--selecting":""].filter(Boolean).join(" "),disabled:!fr,"data-testid":"tool-call-next-btn",onClick:hr,children:[r.jsxs("span",{className:"nm-gb-tool-top",children:[r.jsx("span",{className:"nm-gb-tool-icon","aria-hidden":"true",children:"📣"}),r.jsxs("span",{className:["nm-gb-tool-count",b.toolsRemaining.callNext>0?"nm-gb-tool-count--cyan":"nm-gb-tool-count--empty"].join(" "),children:["×",b.toolsRemaining.callNext]})]}),r.jsx("span",{className:"nm-gb-tool-name",children:le?"再点自动换":"吆喝叫号"})]})]}),r.jsx("div",{className:"nm-gb-bonus-strip",title:`结算时每保留 1 次免费工具 +${si} 口碑`,children:r.jsxs("span",{children:["🧰 每省 1 次免费工具，收摊额外 +",si," 口碑"]})})]}):r.jsxs("div",{className:"nm-gb-toolbar","aria-label":"夜市绝活工具栏",children:[r.jsxs("button",{type:"button",className:"nm-gb-tool-btn",disabled:!ki,"data-testid":"tool-undo-btn",onClick:Pr,children:[r.jsxs("span",{className:"nm-gb-tool-text",children:[r.jsx("span",{className:"nm-gb-tool-name",children:"↩ 撤回一步"}),r.jsx("span",{className:"nm-gb-tool-sub",children:"哎呀拿错了"})]}),r.jsxs("span",{className:`nm-gb-tool-count ${b.toolsRemaining.undo===0?"nm-gb-tool-count--empty":""}`,children:["×",b.toolsRemaining.undo]})]}),r.jsxs("button",{type:"button",className:"nm-gb-tool-btn nm-gb-tool-btn--add",disabled:!ln,"data-testid":"tool-add-tray-btn",onClick:kn,children:[r.jsxs("span",{className:"nm-gb-tool-text",children:[r.jsx("span",{className:"nm-gb-tool-name",children:"＋ 临时加盘"}),r.jsx("span",{className:"nm-gb-tool-sub",children:sn?"解锁第5格":o===1?"教学全开":"已开5格"})]}),r.jsx("span",{className:["nm-gb-tool-count",sn&&b.toolsRemaining.addTray>0?"nm-gb-tool-count--cyan":"nm-gb-tool-count--empty"].join(" "),children:sn?`×${b.toolsRemaining.addTray}`:"全开"})]}),r.jsxs("div",{className:"nm-gb-bonus-chip",title:`结算时每保留 1 次免费工具 +${si} 口碑`,children:["省1次",r.jsx("br",{}),"+",si,"分"]})]})]}),r.jsx(Xh,{ref:Z}),z&&r.jsx("div",{className:"nm-gb-pause-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-pause-title",onClick:()=>B(!1),children:r.jsxs("div",{className:"nm-gb-pause-card nm-anim-pop-in",onClick:L=>L.stopPropagation(),children:[r.jsxs("h2",{id:"nm-pause-title",className:"nm-gb-pause-title",children:["歇口气 · 第 ",o," 周"]}),r.jsxs("div",{className:"nm-gb-pause-stats",children:[r.jsxs("div",{children:[r.jsxs("strong",{children:[b.completedCustomerCount,"/",b.totalCustomerCount]}),"已服务食客"]}),r.jsxs("div",{children:[r.jsx("strong",{children:b.score}),"当前口碑"]}),r.jsxs("div",{children:[r.jsxs("strong",{children:["+",gr]}),"工具结余预估"]})]}),r.jsx("button",{type:"button",className:"nm-gb-pause-btn-primary",onClick:()=>{G.playClick(),B(!1)},children:"继续出摊"}),r.jsx("button",{type:"button",className:"nm-gb-pause-btn-sec",onClick:()=>{G.playClick(),B(!1),j()},children:"重新开始本关"}),r.jsx("button",{type:"button",className:"nm-gb-pause-btn-sec",onClick:()=>{G.playClick(),f()},children:p?"🔊 音效：开启":"🔇 音效：静音"}),r.jsx("button",{type:"button",className:"nm-gb-pause-btn-sec",onClick:()=>{G.playClick(),B(!1),w()},children:"返回主界面"})]})})]})}const Ba="night_market_stall_progress_v1",Bf=1,Tl=new Set(T0);let Nl=null,ai=null;const Ca=new Set;function go(){return{version:Bf,totalStars:0,currentStallLevel:1,weekRecords:{},unlockedFoods:[],soldCounts:{},soundEnabled:!0,musicEnabled:!1,tutorialSeen:!1}}function Ra(){try{return typeof window>"u"||!window.localStorage?null:window.localStorage}catch{return null}}function Rf(o){const s={};for(const[u,p]of Object.entries(o.weekRecords))s[Number(u)]={...p};return{...o,weekRecords:s,unlockedFoods:[...o.unlockedFoods],soldCounts:{...o.soldCounts}}}function ag(o){const s=typeof o=="number"&&Number.isFinite(o)?Math.floor(o):0;return s>=3?3:s===2?2:s===1?1:0}function ci(o){return typeof o!="number"||!Number.isFinite(o)?0:Math.max(0,Math.floor(o))}function Df(o){let s=0;for(const u of Object.values(o))u.cleared&&(s+=u.bestStars);return s}function Af(o){const s=go();if(!o||typeof o!="object")return s;const u=o,p={};if(u.weekRecords&&typeof u.weekRecords=="object")for(const[j,v]of Object.entries(u.weekRecords)){const F=Number(j);if(!Number.isInteger(F)||F<1||F>20||!v||typeof v!="object")continue;const M=v,b=ag(M.bestStars),D=!!M.cleared&&b>=1,z=ci(M.clearCount),B=typeof M.lastClearedAt=="number"&&Number.isFinite(M.lastClearedAt)?M.lastClearedAt:void 0;p[F]={week:F,cleared:D,bestStars:D?b:0,bestScore:ci(M.bestScore),clearCount:D?Math.max(1,z):z,...B!==void 0?{lastClearedAt:B}:{}}}const c=new Set;if(Array.isArray(u.unlockedFoods))for(const j of u.unlockedFoods)typeof j=="string"&&Tl.has(j)&&c.add(j);const f={};if(u.soldCounts&&typeof u.soldCounts=="object")for(const[j,v]of Object.entries(u.soldCounts)){if(!Tl.has(j))continue;const F=ci(v);F>0&&(f[j]=F)}const h=Df(p),w=Ml(h);return{version:Bf,totalStars:h,currentStallLevel:w,weekRecords:p,unlockedFoods:Array.from(c),soldCounts:f,soundEnabled:typeof u.soundEnabled=="boolean"?u.soundEnabled:s.soundEnabled,musicEnabled:typeof u.musicEnabled=="boolean"?u.musicEnabled:s.musicEnabled,tutorialSeen:typeof u.tutorialSeen=="boolean"?u.tutorialSeen:s.tutorialSeen}}function Pf(o){G.setMuted(!o.soundEnabled),G.setMusicEnabled(o.musicEnabled)}function ug(o){ai=o,Nl=o;for(const s of Ca)s()}function cg(){const o=Ra();if(!o)return Nl?Rf(Nl):go();try{const s=o.getItem(Ba);if(!s)return go();const u=JSON.parse(s);return Af(u)}catch{return go()}}function fi(o){const s=Af(o),u=Ra();if(u)try{u.setItem(Ba,JSON.stringify(s))}catch{}return ug(s),Rf(s)}function ar(){return ai||(ai=cg(),Nl=ai),ai}function dg(o){return Ca.add(o),()=>{Ca.delete(o)}}function fg(o){const s=ar(),u=Ml(s.totalStars),p=Math.max(1,Math.min(20,Math.floor(o.week))),c=o.stars>=3?3:o.stars===2?2:1,f=ci(o.score),h=typeof o.clearedAt=="number"&&Number.isFinite(o.clearedAt)?o.clearedAt:Date.now(),w=s.weekRecords[p],j=w!=null&&w.cleared?w.bestStars:0,v=(w==null?void 0:w.bestScore)??0,F=Math.max(j,c),M=Math.max(v,f),b=F>j,D=M>v,z=F-j,B={...s.weekRecords,[p]:{week:p,cleared:!0,bestStars:F,bestScore:M,clearCount:((w==null?void 0:w.clearCount)??0)+1,lastClearedAt:h}},U=new Set(s.unlockedFoods),re=o.unlockFoods!==void 0?o.unlockFoods:L0(p).map(m=>m.id),x=[];for(const m of re)Tl.has(m)&&(U.has(m)||(U.add(m),x.push(m)));const q={...s.soldCounts};if(o.servedCountsByFood)for(const[m,k]of Object.entries(o.servedCountsByFood)){if(!Tl.has(m))continue;const P=ci(k);if(P<=0)continue;const ee=m;q[ee]=(q[ee]??0)+P}const I=Df(B),O=Ml(I),R=O>u;return{progress:fi({...s,weekRecords:B,unlockedFoods:Array.from(U),soldCounts:q}),previousStallLevel:u,newStallLevel:O,stallUpgraded:R,newlyUnlockedFoods:x,isNewBestScore:D,isNewBestStars:b,starsGained:z}}function Of(o){const s=ar(),u=fi({...s,soundEnabled:o});return G.setMuted(!o),u}function pg(){const o=ar();return Of(!o.soundEnabled)}function mg(o){const s=ar(),u=fi({...s,musicEnabled:o});return G.setMusicEnabled(o),u}function hg(o=!0){const s=ar();return fi({...s,tutorialSeen:o})}function gg(o){const s=ar(),u=go();o!=null&&o.preserveAudio&&(u.soundEnabled=s.soundEnabled,u.musicEnabled=s.musicEnabled);const p=Ra();if(p)try{p.removeItem(Ba)}catch{}const c=fi(u);return Pf(c),c}function xg(o,s){return o.weekRecords[s]}function Sa(o,s){if(!Number.isInteger(s)||s<1||s>20)return!1;if(s===1)return!0;const u=o.weekRecords[s-1];return!!(u!=null&&u.cleared&&u.bestStars>=1)}function Uf(o,s=20){var p;const u=Math.max(1,Math.min(20,Math.floor(s)));for(let c=1;c<=u;c+=1)if(!((p=o.weekRecords[c])!=null&&p.cleared))return c;return u}function yg(o){let s=0;for(const u of Object.values(o.soldCounts))typeof u=="number"&&u>0&&(s+=u);return s}function bg(o,s=3){const u=Number.isFinite(s)?Math.floor(s):3;if(u<=0)return[];const p=[];for(let c=0;c<xd.length;c+=1){const f=xd[c],h=o.soldCounts[f],w=typeof h=="number"&&Number.isFinite(h)?Math.floor(h):0;w>0&&p.push({foodId:f,count:w,order:c})}return p.sort((c,f)=>f.count!==c.count?f.count-c.count:c.order-f.order),p.slice(0,u).map(({foodId:c,count:f})=>({foodId:c,count:f}))}function kg(){return{progress:A.useSyncExternalStore(dg,ar,go),recordWeekClear:fg,setSoundEnabled:Of,toggleSoundEnabled:pg,setMusicEnabled:mg,setTutorialSeen:hg,resetProgress:gg}}const vg=[{week:1,title:"第1周：初出茅庐",subtitle:"小三轮试摊 · 5格空盘全开教学",highlightTag:"新手友好",implemented:!0,maxStars:3},{week:2,title:"第2周：熟客回头",subtitle:"解锁临时加盘 · 三层错位翻找",highlightTag:"临时加盘",implemented:!0,maxStars:3},{week:3,title:"第3周：外卖爆单",subtitle:"赶时间外卖小哥登场 · 18秒准时彩蛋",highlightTag:"外卖小哥",implemented:!0,maxStars:3},{week:4,title:"第4周：热锅颠勺",subtitle:"3客并行出餐 · 解锁颠勺洗牌",highlightTag:"颠勺洗牌",implemented:!0,maxStars:3},{week:5,title:"第5周：土豆飘香",subtitle:"6层立体叠放 · 狼牙土豆上新",highlightTag:"6层叠放",implemented:!0,maxStars:3},{week:6,title:"第6周：大胃王驾到",subtitle:"深夜大胃王登场 · 4~5样大餐狂点",highlightTag:"大胃王",implemented:!0,maxStars:3},{week:7,title:"第7周：吆喝叫号",subtitle:"解锁吆喝叫号 · 主动制造连锁解套",highlightTag:"吆喝叫号",implemented:!0,maxStars:3},{week:8,title:"第8周：铁板焦香",subtitle:"7层高密度叠放 · 烤淀粉肠爆火",highlightTag:"7层挑战",implemented:!0,maxStars:3},{week:9,title:"第9周：暖汤关东煮",subtitle:"8层深夜大考 · 暖汤关东煮上新",highlightTag:"8层深叠",implemented:!0,maxStars:3},{week:10,title:"第10周：探店博主",subtitle:"探店博主①②③顺序打卡 · 酸梅汤解锁",highlightTag:"美食博主",implemented:!0,maxStars:3},{week:11,title:"第11周：蒜香烤茄子",subtitle:"8层叠放升级 · 烤茄子上新冲星",highlightTag:"烤茄子",implemented:!0,maxStars:3},{week:12,title:"第12周：爆汁生煎包",subtitle:"9层错落翻找 · 生煎包爆汤登场",highlightTag:"生煎包",implemented:!0,maxStars:3},{week:13,title:"第13周：锅气炒河粉",subtitle:"20种菜品同台 · 猛火锅气炒河粉",highlightTag:"炒河粉",implemented:!0,maxStars:3},{week:14,title:"第14周：微醺拼单客",subtitle:"微醺拼单大哥登场 · 吃完追单 +140",highlightTag:"微醺大哥",implemented:!0,maxStars:3},{week:15,title:"第15周：脆爽拍黄瓜",subtitle:"10层深叠博弈 · 清脆拍黄瓜上新",highlightTag:"10层深叠",implemented:!0,maxStars:3},{week:16,title:"第16周：酥脆锅包肉",subtitle:"全类食客齐聚 · 酸甜锅包肉登场",highlightTag:"锅包肉",implemented:!0,maxStars:3},{week:17,title:"第17周：卤味全图鉴",subtitle:"卤鸭脖上线 · 24道夜市图鉴集齐",highlightTag:"全24道菜",implemented:!0,maxStars:3},{week:18,title:"第18周：排号不夜城",subtitle:"11层极限叠放 · 三位微醺大哥齐发",highlightTag:"11层叠放",implemented:!0,maxStars:3},{week:19,title:"第19周：食神前夜祭",subtitle:"107份食材大考 · 四大特殊客满编",highlightTag:"百份食材",implemented:!0,maxStars:3},{week:20,title:"第20周：夜市嘉年华",subtitle:"全城夜市收官大考 · 37位食客爆单",highlightTag:"终极收官",implemented:!0,maxStars:3}],wg=[{key:"novice",label:"新手出摊",shortLabel:"W1~4 新手",minWeek:1,maxWeek:4,desc:"开摊上手 · 认识空盘连锁与基础工具"},{key:"steady",label:"站稳脚跟",shortLabel:"W5~8 站稳",minWeek:5,maxWeek:8,desc:"大胃王与吆喝叫号登场 · 6~7层深叠周转"},{key:"rising",label:"人气攀升",shortLabel:"W9~12 攀升",minWeek:9,maxWeek:12,desc:"探店博主顺序打卡 · 8~9层预判解套"},{key:"hot",label:"火爆排号",shortLabel:"W13~16 排号",minWeek:13,maxWeek:16,desc:"微醺拼单大哥追单 +140 · 群客同台"},{key:"peak",label:"巅峰大排档",shortLabel:"W17~20 巅峰",minWeek:17,maxWeek:20,desc:"24道菜全图鉴集齐 · 11层嘉年华收官大考"}];function Vd(o){return o<=4?"novice":o<=8?"steady":o<=12?"rising":o<=16?"hot":"peak"}const jg=`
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
  overflow-x: hidden;
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 183, 77, 0.3) transparent;
}

.nm-home-phase-nav {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;
  scrollbar-width: none;
}

.nm-home-phase-nav::-webkit-scrollbar {
  display: none;
}

.nm-home-phase-pill {
  flex: 0 0 auto;
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 248, 235, 0.14);
  background: rgba(30, 36, 61, 0.85);
  color: var(--nm-text-secondary);
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  transition: all 140ms ease;
}

.nm-home-phase-pill--active {
  border-color: rgba(255, 213, 79, 0.72);
  background: rgba(255, 183, 77, 0.22);
  color: #ffe8a3;
  box-shadow: 0 2px 10px rgba(255, 183, 77, 0.22);
}

.nm-home-phase-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nm-home-phase-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 248, 235, 0.08);
}

.nm-home-phase-title-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.nm-home-phase-badge {
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 800;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
}

.nm-home-phase-name {
  font-size: 12.5px;
  font-weight: 800;
  color: var(--nm-text-primary);
  white-space: nowrap;
}

.nm-home-phase-desc {
  font-size: 10.5px;
  color: var(--nm-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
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
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}

.nm-home-action-btn {
  height: 36px;
  min-width: 0;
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
  gap: 5px;
  white-space: nowrap;
  overflow: hidden;
  transition: transform 120ms ease, background 160ms ease;
}

.nm-home-action-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.nm-home-action-btn:active:not(:disabled) {
  transform: scale(0.96);
}

.nm-home-action-btn--codex {
  background: linear-gradient(135deg, rgba(77, 208, 225, 0.2), rgba(40, 48, 82, 0.9));
  border-color: rgba(77, 208, 225, 0.36);
}

.nm-home-action-btn--share {
  background: linear-gradient(135deg, rgba(255, 183, 77, 0.22), rgba(255, 94, 126, 0.16));
  border-color: rgba(255, 213, 79, 0.42);
  color: #ffe8a3;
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
`;function Cg({earned:o,max:s=3}){return r.jsx("span",{className:"nm-home-stars-row","aria-label":`已获得 ${o} 颗星，满分 ${s} 颗星`,children:Array.from({length:s}).map((u,p)=>{const c=p<o;return r.jsx("span",{className:c?"nm-home-star--on":"nm-home-star--off","aria-hidden":"true",children:"★"},p)})})}function Sg({progress:o,weeks:s,initialSelectedWeek:u,onStartWeek:p,onOpenCodex:c,onOpenShareCard:f,onToggleSound:h,onResetProgress:w,requireSequentialUnlock:j=!0,className:v=""}){var se;const F=s&&s.length>0?s:vg,M=F.reduce((T,$)=>$.implemented!==!1?Math.max(T,$.week):T,1),b=Uf(o,M),[D,z]=A.useState(u??b),[B,U]=A.useState(()=>Vd(u??b)),[re,x]=A.useState(!1),q=A.useRef({}),I=A.useMemo(()=>Wf(o.totalStars),[o.totalStars]),O=$t.length,R=A.useMemo(()=>{const T=new Set($t.map($=>$.id));return o.unlockedFoods.filter($=>T.has($)).length},[o.unlockedFoods]),g=T=>j?Sa(o,T):!0,m=F.some(T=>T.week===D&&g(T.week))?D:b,k=A.useMemo(()=>wg.map(T=>({...T,weeks:F.filter($=>$.week>=T.minWeek&&$.week<=T.maxWeek)})).filter(T=>T.weeks.length>0),[F]),P=T=>{G.unlock(),G.playClick(),U(T);const $=q.current[T];$&&typeof $.scrollIntoView=="function"&&$.scrollIntoView({behavior:"smooth",block:"start"})},ee=T=>{g(T)&&(G.unlock(),G.playClick(),z(T),U(Vd(T)))},J=()=>{g(m)&&(G.unlock(),G.playClick(),p(m))},H=()=>{G.unlock(),G.playClick(),c()},oe=()=>{G.unlock(),h()},ae=()=>{G.unlock(),G.playClick(),x(!1),z(1),U("novice"),w()},de=I.next?`${I.totalStars}/${I.next.requiredStars} ★`:`${I.totalStars}/${Sl} ★`;return r.jsxs("div",{className:`nm-home-root ${v}`.trim(),children:[r.jsx("style",{children:jg}),r.jsx("header",{className:"nm-home-header",children:r.jsx(bo,{level:I.current.level,mode:"home",children:r.jsxs("div",{className:"nm-home-header-inner",children:[r.jsxs("div",{className:"nm-home-brand-row",children:[r.jsxs("div",{children:[r.jsx("h1",{className:"nm-home-title",children:"夜宵出摊啦！"}),r.jsx("p",{className:"nm-home-subtitle",children:"按单翻找 · 空盘连锁解套 · 冲星升大排档"})]}),r.jsxs("div",{className:"nm-home-star-pill","data-testid":"home-total-stars",children:[r.jsx("span",{"aria-hidden":"true",children:"★"}),r.jsxs("span",{children:[o.totalStars," 星"]})]})]}),r.jsxs("div",{className:"nm-home-stall-card",children:[r.jsxs("div",{className:"nm-home-stall-top",children:[r.jsxs("div",{className:"nm-home-stall-name-wrap",children:[r.jsxs("span",{className:"nm-home-lv-badge",children:["Lv.",I.current.level]}),r.jsx("span",{className:"nm-home-stall-name",children:I.current.name})]}),r.jsx("span",{className:"nm-home-stall-progress-label",children:de})]}),r.jsx("div",{className:"nm-home-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":((se=I.next)==null?void 0:se.requiredStars)??Sl,"aria-valuenow":I.totalStars,"aria-label":"摊位升级星数进度",children:r.jsx("div",{className:["nm-home-progress-fill",I.isMaxLevel?"nm-home-progress-fill--max":""].filter(Boolean).join(" "),style:{width:`${I.progressPercent}%`}})}),r.jsx("div",{className:"nm-home-stall-hint",children:I.next?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["再攒 ",r.jsxs("strong",{children:[I.starsToNext," ★"]})," 升级「",I.next.shortName,"」"]}),r.jsxs("span",{children:[I.progressPercent,"%"]})]}):r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"nm-home-max-badge","data-testid":"home-max-stall-badge",children:"🏆 满级 · 夜市食神大排档"}),r.jsx("span",{children:"100%"})]})})]})]})})}),r.jsx("main",{className:"nm-home-body",children:r.jsxs("section",{"aria-label":"出摊关卡列表",children:[r.jsxs("div",{className:"nm-home-section-head",children:[r.jsxs("h2",{className:"nm-home-section-title",children:[r.jsx("span",{className:"nm-home-section-dot","aria-hidden":"true"}),"夜市出摊 · W1~W",M]}),r.jsxs("span",{className:"nm-home-section-meta",children:["共 ",F.length," 周 · 满 ",Sl," ★ 升网红大排档"]})]}),r.jsx("nav",{className:"nm-home-phase-nav","aria-label":"出摊阶段快捷跳转","data-testid":"home-phase-nav",children:k.map(T=>r.jsx("button",{type:"button","data-testid":`home-phase-tab-${T.key}`,className:["nm-home-phase-pill",B===T.key?"nm-home-phase-pill--active":""].filter(Boolean).join(" "),onClick:()=>P(T.key),children:T.shortLabel},T.key))}),r.jsx("div",{className:"nm-home-week-list",style:{marginTop:10},children:k.map(T=>r.jsxs("div",{ref:$=>{q.current[T.key]=$},className:"nm-home-phase-group","data-testid":`home-phase-group-${T.key}`,children:[r.jsxs("div",{className:"nm-home-phase-header",children:[r.jsxs("div",{className:"nm-home-phase-title-wrap",children:[r.jsxs("span",{className:"nm-home-phase-badge",children:["W",T.minWeek,"~W",T.maxWeek]}),r.jsx("span",{className:"nm-home-phase-name",children:T.label})]}),r.jsx("span",{className:"nm-home-phase-desc",children:T.desc})]}),T.weeks.map($=>{const Y=xg(o,$.week),S=Y!=null&&Y.cleared?Y.bestStars:0,Q=(Y==null?void 0:Y.bestScore)??0,ye=g($.week),le=m===$.week,ue=!!(Y!=null&&Y.cleared),Se=$.week===b&&!ue;return r.jsxs("button",{type:"button","data-testid":`week-card-${$.week}`,disabled:!ye,onClick:()=>ee($.week),className:["nm-home-week-card",ue?"nm-home-week-card--cleared":"",le?"nm-home-week-card--selected":"",ye?"":"nm-home-week-card--locked"].filter(Boolean).join(" "),children:[r.jsxs("div",{className:"nm-home-week-num",children:[r.jsx("small",{children:"WEEK"}),r.jsx("span",{children:$.week})]}),r.jsxs("div",{className:"nm-home-week-info",children:[r.jsxs("div",{className:"nm-home-week-title-row",children:[r.jsx("span",{className:"nm-home-week-title",children:$.title}),le&&r.jsx("span",{className:"nm-home-tag nm-home-tag--selected",children:"已选中"}),Se?r.jsx("span",{className:"nm-home-tag nm-home-tag--rec",children:"推荐"}):$.highlightTag?r.jsx("span",{className:"nm-home-tag",children:$.highlightTag}):null]}),r.jsx("span",{className:"nm-home-week-sub",children:ye?$.subtitle??"点击选中后开始出摊":`先通关第 ${$.week-1} 周（≥1★）后解锁`})]}),r.jsxs("div",{className:"nm-home-week-score",children:[r.jsx(Cg,{earned:S,max:$.maxStars??3}),r.jsx("span",{className:["nm-home-best-score",Y!=null&&Y.cleared?"nm-home-best-score--cleared":""].filter(Boolean).join(" "),children:ye?Y!=null&&Y.cleared?`口碑 ${Q}`:"待出摊":"🔒 未解锁"})]})]},$.week)})]},T.key))})]})}),r.jsxs("footer",{className:"nm-home-footer",children:[r.jsxs("button",{type:"button",className:"nm-home-cta","data-testid":"home-start-btn",onClick:J,children:[r.jsx("span",{children:"开始出摊"}),r.jsxs("span",{className:"nm-home-cta-sub",children:["第 ",m," 周"]})]}),r.jsxs("div",{className:"nm-home-actions",children:[r.jsxs("button",{type:"button",className:"nm-home-action-btn nm-home-action-btn--codex","data-testid":"home-codex-btn",onClick:H,children:[r.jsx("span",{children:"美食图鉴"}),r.jsxs("span",{className:"nm-home-codex-pill","data-testid":"home-codex-count",children:[R,"/",O]})]}),r.jsxs("button",{type:"button",className:"nm-home-action-btn nm-home-action-btn--share","data-testid":"home-share-btn",disabled:!f,onClick:()=>{f&&(G.unlock(),G.playClick(),f())},children:[r.jsx("span",{"aria-hidden":"true",children:"📸"}),r.jsx("span",{children:"营业战报"})]}),r.jsxs("button",{type:"button",className:["nm-home-action-btn",o.soundEnabled?"":"nm-home-action-btn--muted"].filter(Boolean).join(" "),"data-testid":"home-sound-btn",onClick:oe,"aria-pressed":o.soundEnabled,children:[r.jsx("span",{"aria-hidden":"true",children:o.soundEnabled?"🔊":"🔇"}),r.jsx("span",{children:o.soundEnabled?"音效开":"已静音"})]}),r.jsx("button",{type:"button",className:"nm-home-action-btn nm-home-action-btn--reset","data-testid":"home-reset-btn",onClick:()=>{G.unlock(),G.playClick(),x(!0)},children:r.jsx("span",{children:"重置进度"})})]})]}),re&&r.jsx("div",{className:"nm-home-confirm-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-reset-confirm-title",onClick:()=>x(!1),children:r.jsxs("div",{className:"nm-home-confirm-card nm-anim-pop-in",onClick:T=>T.stopPropagation(),children:[r.jsx("h3",{id:"nm-reset-confirm-title",className:"nm-home-confirm-title",children:"确认清空全部出摊进度？"}),r.jsx("p",{className:"nm-home-confirm-desc",children:"各周星级、最高口碑、摊位升级进度以及已解锁的美食图鉴和售出份数都将被重置为初始状态，无法撤销。"}),r.jsxs("div",{className:"nm-home-confirm-actions",children:[r.jsx("button",{type:"button",className:"nm-home-confirm-cancel",onClick:()=>{G.playClick(),x(!1)},children:"先留着"}),r.jsx("button",{type:"button",className:"nm-home-confirm-danger","data-testid":"home-reset-confirm-btn",onClick:ae,children:"确认重置"})]})]})})]})}const Yd=`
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

.nm-result-finale-pill--grand {
  background: linear-gradient(135deg, #fff3a1 0%, #ffd54f 52%, #ff8a3d 100%);
  box-shadow: 0 0 18px rgba(255, 213, 79, 0.55);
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

.nm-result-btn-share {
  width: 100%;
  height: 40px;
  border-radius: 12px;
  border: 1px solid rgba(77, 208, 225, 0.45);
  background: linear-gradient(135deg, rgba(77, 208, 225, 0.2), rgba(255, 183, 77, 0.16));
  color: #e6fcff;
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.nm-result-btn-share:active {
  transform: scale(0.98);
}
`;function Fg(o){return o===3?"夜市食神！":o===2?"好评如潮！":"顺利收摊！"}function Eg({open:o,status:s,week:u,weekTitle:p,scoreBreakdown:c,newlyUnlockedFoods:f=[],isNewBestScore:h=!1,isNewBestStars:w=!1,servedCustomers:j,totalCustomers:v,currentScore:F,hasNextWeek:M=!1,nextWeek:b,stallUpgraded:D=!1,newStallLevel:z,onNextWeek:B,onRetry:U,onBackHome:re,onViewUpgrade:x,onOpenShareCard:q}){if(!o)return null;const I=b??u+1,O=p??`第 ${u} 周`;if(s==="failed")return r.jsxs("div",{className:"nm-result-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-result-fail-title",children:[r.jsx("style",{children:Yd}),r.jsxs("div",{className:"nm-result-card nm-result-card--failed nm-anim-pop-in",children:[r.jsxs("div",{className:"nm-result-header",children:[r.jsx("span",{className:"nm-result-week-pill",children:O}),r.jsx("div",{className:"nm-result-fail-hero","aria-hidden":"true",children:"🍽️💥"}),r.jsx("h2",{id:"nm-result-fail-title",className:"nm-result-title nm-result-title--failed",children:"盘子堆满啦，差点就爆单！"})]}),r.jsx("p",{className:"nm-result-fail-desc",children:"食客们还在嗷嗷待哺，这波就差临门一脚腾出空盘！"}),(j!==void 0||F!==void 0)&&r.jsxs("div",{className:"nm-result-fail-stats",children:[j!==void 0&&r.jsxs("div",{children:[r.jsxs("span",{className:"nm-result-fail-stat-val",children:[j,v?`/${v}`:""]}),r.jsx("span",{className:"nm-result-fail-stat-label",children:"已服务食客"})]}),F!==void 0&&r.jsxs("div",{children:[r.jsx("span",{className:"nm-result-fail-stat-val",children:F}),r.jsx("span",{className:"nm-result-fail-stat-label",children:"当前口碑"})]})]}),r.jsx("div",{className:"nm-result-fail-tip",children:u>=7?"小贴士：先盯住「只差 1 样」的食客凑单换客，新客进场常能连飞空盘解套；别忘了善用「颠勺洗牌」「吆喝叫号」「临时加盘」与「撤回一步」！":u>=4?"小贴士：先盯住「只差 1 样」的食客凑单换客，新客进场常能连飞空盘解套；关键时刻别忘了用「颠勺洗牌」「临时加盘」和「撤回一步」！":"小贴士：先盯住「只差 1 样」的食客凑单换客，新客进场常能一口气连飞空盘解套；关键时刻别忘了用「临时加盘」和「撤回一步」！"}),r.jsxs("div",{className:"nm-result-actions",children:[r.jsx("button",{type:"button",className:"nm-result-btn-primary","data-testid":"result-retry-btn",onClick:()=>{G.playClick(),U()},children:"一键重开"}),r.jsx("button",{type:"button",className:"nm-result-btn-secondary","data-testid":"result-home-btn",onClick:()=>{G.playClick(),re()},children:"回主界面"})]})]})]});const R=c??{baseServe:0,speedBonus:0,comboBonus:0,specialBonus:0,unusedToolBonus:0,total:0,benchmarkScore:1e3,starThresholds:[650,850],stars:1},[g,m]=R.starThresholds,k=Math.max(R.benchmarkScore,m,R.total,1),P=Math.min(100,Math.max(0,Math.round(R.total/k*100))),ee=Math.min(100,Math.max(0,Math.round(g/k*100))),J=Math.min(100,Math.max(0,Math.round(m/k*100))),H=R.stars===3?"已揽获满分 3 星！":R.stars===2?`距离 3 星还差 ${Math.max(0,m-R.total)} 口碑`:`距离 2 星还差 ${Math.max(0,g-R.total)} 口碑`,oe=[{key:"base",label:"基础出餐分",icon:"🍲",value:R.baseServe},{key:"speed",label:"极速热乎奖",icon:"⚡",value:R.speedBonus,highlight:!0},{key:"combo",label:"连击 / 连锁解套",icon:"🔥",value:R.comboBonus,highlight:!0},{key:"special",label:"彩蛋食客加成",icon:"🎁",value:R.specialBonus,highlight:!0},{key:"unused",label:"未用工具结余分",icon:"🧰",value:R.unusedToolBonus,highlight:!0}],ae=D&&z?yo(z).name:void 0,de=!M&&u>=20,se=!M&&u>=10&&u<20;return r.jsxs("div",{className:"nm-result-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-result-win-title",children:[r.jsx("style",{children:Yd}),r.jsxs("div",{className:"nm-result-card nm-anim-pop-in",children:[r.jsxs("div",{className:"nm-result-header",children:[r.jsx("span",{className:"nm-result-week-pill",children:O}),de&&r.jsx("span",{className:"nm-result-finale-pill nm-result-finale-pill--grand","data-testid":"result-w20-grand-slam",children:"🏆 W1~W20 全城夜市嘉年华 · 大满贯达成！"}),se&&r.jsx("span",{className:"nm-result-finale-pill",children:"🎊 W1~W10 全十周制霸达成！"}),r.jsx("h2",{id:"nm-result-win-title",className:"nm-result-title",children:Fg(R.stars)}),r.jsx("div",{className:"nm-result-stars","aria-label":`获得 ${R.stars} 颗星`,"data-testid":"result-stars",children:[1,2,3].map((T,$)=>{const Y=T<=R.stars,S=T===2;return r.jsx("span",{className:["nm-result-star",S?"nm-result-star--mid":"",Y?"nm-result-star--lit":""].filter(Boolean).join(" "),style:Y?{animationDelay:`${$*220}ms`}:void 0,"aria-hidden":"true",children:"★"},T)})})]}),r.jsxs("div",{className:"nm-result-total-box",children:[r.jsxs("div",{className:"nm-result-total-row",children:[r.jsx("span",{className:"nm-result-total-label",children:"本关最终口碑"}),r.jsxs("span",{className:"nm-result-total-value",children:[r.jsx("span",{children:R.total}),(h||w)&&r.jsx("span",{className:"nm-result-record-tag",children:w?"新星级":"新纪录"})]})]}),r.jsxs("div",{className:"nm-result-threshold-bar",children:[r.jsx("div",{className:"nm-result-threshold-fill",style:{width:`${P}%`}}),r.jsx("span",{className:"nm-result-threshold-tick",style:{left:`${ee}%`},title:`2星线 ${g}`}),r.jsx("span",{className:"nm-result-threshold-tick",style:{left:`${J}%`},title:`3星线 ${m}`})]}),r.jsxs("div",{className:"nm-result-threshold-legend",children:[r.jsxs("span",{children:["2★ ",g]}),r.jsx("span",{children:H}),r.jsxs("span",{children:["3★ ",m]})]})]}),r.jsx("div",{className:"nm-result-breakdown","aria-label":"口碑得分明细",children:oe.map(T=>r.jsxs("div",{children:[r.jsxs("div",{className:"nm-result-row","data-testid":T.key==="special"?"result-special-bonus":void 0,children:[r.jsxs("span",{className:"nm-result-row-label",children:[r.jsx("span",{"aria-hidden":"true",children:T.icon}),r.jsx("span",{children:T.label})]}),r.jsxs("span",{className:["nm-result-row-val",T.value===0?"nm-result-row-val--zero":T.highlight?"nm-result-row-val--bonus":""].filter(Boolean).join(" "),children:["+",T.value]})]}),T.key==="special"&&(u>=3||R.specialBonus>0)&&r.jsxs("div",{className:"nm-result-special-note","data-testid":"result-special-bonus-note",children:[r.jsx("span",{children:"🛵 外卖小哥 +150"}),u>=6&&r.jsx("span",{children:"🍖 大胃王 +180"}),u>=10&&r.jsx("span",{children:"📸 探店博主 +200"}),u>=14&&r.jsx("span",{children:"🍺 微醺大哥 +140"})]})]},T.key))}),f.length>0&&r.jsxs("div",{className:"nm-result-unlock-box","data-testid":"result-new-foods",children:[r.jsxs("h3",{className:"nm-result-unlock-title",children:[r.jsx("span",{"aria-hidden":"true",children:"✨"}),r.jsxs("span",{children:["新解锁美食图鉴（+",f.length,"）"]})]}),r.jsx("div",{className:"nm-result-unlock-list",children:f.map(T=>{const $=lr(T);return r.jsxs("div",{className:"nm-result-unlock-chip",children:[r.jsx(Kt,{foodId:T,size:30,compact:!0}),r.jsx("span",{children:($==null?void 0:$.name)??T})]},T)})})]}),D&&r.jsxs("div",{className:"nm-result-upgrade-banner",children:[r.jsxs("span",{children:["🎉 累计星数达标！",ae?`解锁「${ae}」`:"摊位焕新升级！"]}),x&&r.jsx("button",{type:"button",className:"nm-result-upgrade-btn",onClick:()=>{G.playClick(),x()},children:"看新摊位"})]}),r.jsxs("div",{className:"nm-result-actions",children:[M&&B?r.jsxs(r.Fragment,{children:[r.jsxs("button",{type:"button",className:"nm-result-btn-primary","data-testid":"result-next-btn",onClick:()=>{G.playClick(),B(I)},children:["下一周（第 ",I," 周）"]}),r.jsxs("div",{className:"nm-result-sub-btns",children:[r.jsx("button",{type:"button",className:"nm-result-btn-secondary","data-testid":"result-retry-btn",onClick:()=>{G.playClick(),U()},children:R.stars===3?"再刷口碑":"重玩冲三星"}),r.jsx("button",{type:"button",className:"nm-result-btn-secondary","data-testid":"result-home-btn",onClick:()=>{G.playClick(),re()},children:"回主界面"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx("button",{type:"button",className:"nm-result-btn-primary","data-testid":"result-home-btn",onClick:()=>{G.playClick(),re()},children:de?"W1~W20 完美收官 · 返回主界面":se?"W1~W10 完美收官 · 返回主界面":"回主界面"}),r.jsx("button",{type:"button",className:"nm-result-btn-secondary","data-testid":"result-retry-btn",onClick:()=>{G.playClick(),U()},children:R.stars===3?"再刷口碑":"重玩冲三星"})]}),q&&r.jsxs("button",{type:"button",className:"nm-result-btn-share","data-testid":"result-share-btn",onClick:()=>{G.playClick(),q()},children:[r.jsx("span",{"aria-hidden":"true",children:"📸"}),r.jsx("span",{children:"生成营业战报"})]})]})]})]})}const Br=20,Da=Br*3,at=720,Fl=1280,Mg=`
.nm-share-overlay {
  position: fixed;
  inset: 0;
  z-index: 1050;
  background: rgba(6, 9, 20, 0.86);
  backdrop-filter: blur(7px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
}

.nm-share-panel {
  width: 100%;
  max-width: 412px;
  max-height: min(94dvh, 820px);
  border-radius: 22px;
  background: linear-gradient(180deg, #22294a 0%, #14182d 100%);
  border: 1.5px solid rgba(255, 213, 79, 0.42);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.72);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.nm-share-header {
  flex: 0 0 auto;
  padding: 12px 14px 10px;
  border-bottom: 1px solid rgba(255, 248, 235, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.nm-share-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.nm-share-title {
  margin: 0;
  font-size: 16px;
  font-weight: 900;
  color: #fff6dc;
  display: flex;
  align-items: center;
  gap: 6px;
}

.nm-share-subtitle {
  margin: 0;
  font-size: 11px;
  color: var(--nm-text-secondary);
}

.nm-share-close {
  flex-shrink: 0;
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

.nm-share-preview-area {
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 14px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  overflow-y: auto;
}

.nm-share-canvas-frame {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: min(100%, 272px);
  max-height: min(56dvh, 484px);
  aspect-ratio: 9 / 16;
  border-radius: 16px;
  overflow: hidden;
  border: 1.5px solid rgba(255, 213, 79, 0.45);
  background: #101426;
  box-shadow:
    0 12px 32px rgba(0, 0, 0, 0.55),
    0 0 24px rgba(255, 183, 77, 0.18);
}

.nm-share-canvas {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.nm-share-feedback {
  min-height: 20px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--nm-neon-green);
  text-align: center;
}

.nm-share-feedback--hint {
  color: var(--nm-text-muted);
  font-weight: 600;
}

.nm-share-footer {
  flex: 0 0 auto;
  padding: 10px 14px 14px;
  border-top: 1px solid rgba(255, 248, 235, 0.08);
  background: rgba(14, 17, 32, 0.72);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.nm-share-btn {
  height: 42px;
  padding: 0 10px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  white-space: nowrap;
  transition: transform 120ms ease;
}

.nm-share-btn:active {
  transform: scale(0.97);
}

.nm-share-btn--download {
  border: none;
  background: linear-gradient(135deg, #ff9f43 0%, #ff6b4a 58%, #ff5e7e 100%);
  color: #fff9f0;
  box-shadow:
    0 4px 0 #a3322a,
    0 8px 18px rgba(255, 94, 126, 0.3);
}

.nm-share-btn--copy {
  border: 1px solid rgba(77, 208, 225, 0.45);
  background: linear-gradient(135deg, rgba(77, 208, 225, 0.22), rgba(40, 48, 82, 0.92));
  color: #e6fcff;
}
`;function $f(o,s){const u=Wf(o.totalStars),p=new Set($t.map(w=>w.id));let c=0,f=0;for(const w of Object.values(o.weekRecords))w&&w.cleared&&(c+=1),w&&w.bestScore>f&&(f=w.bestScore);s&&s.score>f&&(f=s.score);const h=o.unlockedFoods.filter(w=>p.has(w)).length;return{stallLevel:u.current.level,stallName:u.current.name,signboardText:u.current.signboardText,atmosphereDesc:u.current.atmosphereDesc,isFoodGod:o.totalStars>=Sl,totalStars:o.totalStars,clearedWeeksCount:c,unlockedFoodsCount:h,totalImplementedFoods:$t.length,totalSold:yg(o),bestWeekScore:f,recommendedWeek:Uf(o,Br),topFoods:bg(o,3)}}function Qf(o){return o.clearedWeeksCount>=Br?"“霓虹不灭、炉火常旺，20 周全城夜市大满贯收官！”":o.isFoodGod?"“全城排号都要等这一口，夜市食神今晚继续爆单！”":o.totalSold>0?"“炭火滋啦响，烦恼全下肚！今晚来我摊上整两串？”":"“小三轮已到位，灯串已亮起，今晚准时开摊迎客！”"}function Tg(o,s){const u=$f(o,s),p=u.isFoodGod?" 🏆【夜市食神】":"",c=["🏮《夜宵出摊啦！》夜宵出摊营业战报",`🛒 摊位等级：Lv.${u.stallLevel} ${u.stallName}${p}`];if(s){const f=s.weekTitle??`第 ${s.week} 周`,h="★".repeat(s.stars)+"☆".repeat(3-s.stars);c.push(`🎯 本关战绩：${f}｜${h}｜${s.score} 口碑`)}if(c.push(`⭐ 累计星数：${u.totalStars}/${Da} ★`,`📅 通关周数：${u.clearedWeeksCount}/${Br} 周`,`🍢 美食图鉴：${u.unlockedFoodsCount}/${u.totalImplementedFoods} 道`,`🔥 累计售出：${u.totalSold} 份`,`🏅 最高单关口碑：${u.bestWeekScore}`),u.topFoods.length>0){const f=u.topFoods.map((h,w)=>{var v;const j=((v=lr(h.foodId))==null?void 0:v.name)??h.foodId;return`${w+1}.${j}(${h.count}份)`}).join(" · ");c.push(`🥢 招牌热卖 TOP3：${f}`)}else c.push("🥢 招牌热卖：锅铲已热，准备开张爆单！");return c.push(Qf(u)),c.join(`
`)}function Zd(o){return!o||typeof Image>"u"?Promise.resolve(null):new Promise(s=>{const u=new Image;u.crossOrigin="anonymous";let p=!1;const c=h=>{p||(p=!0,s(h))},f=window.setTimeout(()=>c(null),4e3);u.onload=()=>{window.clearTimeout(f),c(u)},u.onerror=()=>{window.clearTimeout(f),c(null)},u.src=o})}function xn(o,s,u,p,c,f){const h=Math.min(f,p/2,c/2);o.beginPath(),o.moveTo(s+h,u),o.lineTo(s+p-h,u),o.quadraticCurveTo(s+p,u,s+p,u+h),o.lineTo(s+p,u+c-h),o.quadraticCurveTo(s+p,u+c,s+p-h,u+c),o.lineTo(s+h,u+c),o.quadraticCurveTo(s,u+c,s,u+c-h),o.lineTo(s,u+h),o.quadraticCurveTo(s,u,s+h,u),o.closePath()}function po(o,s,u,p,c){let f=s;if(o.measureText(f).width<=c){o.fillText(f,u,p);return}for(;f.length>1&&o.measureText(`${f}…`).width>c;)f=f.slice(0,-1);o.fillText(`${f}…`,u,p)}function Ng(o,s,u,p,c,f){const h=s.naturalWidth||s.width||c,w=s.naturalHeight||s.height||f,j=Math.max(c/h,f/w),v=c/j,F=f/j,M=(h-v)/2,b=(w-F)/2;o.drawImage(s,M,b,v,F,u,p,c,f)}function Lg(o,s,u,p,c,f){const h=s.naturalWidth||s.width||c,w=s.naturalHeight||s.height||f,j=Math.min(c/h,f/w),v=h*j,F=w*j,M=u+(c-v)/2,b=p+(f-F)/2;o.drawImage(s,M,b,v,F)}function Kd(o,s,u,p){const c='"PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif',f=o.createLinearGradient(0,0,0,Fl);f.addColorStop(0,"#14182b"),f.addColorStop(.45,"#1d2444"),f.addColorStop(1,"#0d1020"),o.fillStyle=f,o.fillRect(0,0,at,Fl);const h=o.createRadialGradient(360,220,20,360,220,380);h.addColorStop(0,"rgba(255, 183, 77, 0.28)"),h.addColorStop(.55,"rgba(255, 94, 126, 0.12)"),h.addColorStop(1,"rgba(20, 24, 43, 0)"),o.fillStyle=h,o.fillRect(0,0,at,620);const w=o.createRadialGradient(360,1080,20,360,1080,340);w.addColorStop(0,"rgba(77, 208, 225, 0.14)"),w.addColorStop(1,"rgba(13, 16, 32, 0)"),o.fillStyle=w,o.fillRect(0,740,at,540),xn(o,18,18,at-36,Fl-36,28),o.strokeStyle="rgba(255, 213, 79, 0.34)",o.lineWidth=2.5,o.stroke(),o.beginPath(),o.moveTo(28,36),o.quadraticCurveTo(360,72,at-28,36),o.strokeStyle="rgba(255, 232, 163, 0.38)",o.lineWidth=2,o.stroke();const j=["#ffd54f","#ff8a3d","#ff5e7e","#4dd0e1"];for(let J=0;J<9;J+=1){const H=(J+1)/10,oe=28+(at-56)*H,ae=(1-H)*(1-H)*36+2*(1-H)*H*72+H*H*36,de=j[J%j.length];o.save(),o.beginPath(),o.arc(oe,ae+6,7,0,Math.PI*2),o.fillStyle=de,o.shadowColor=de,o.shadowBlur=16,o.fill(),o.restore()}o.textAlign="center",o.textBaseline="middle",o.font=`700 20px ${c}`,o.fillStyle="#ffd54f",o.fillText("✦ 暖夜霓虹 · 烟火夜市大排档 ✦",at/2,86),o.save(),o.font=`900 42px ${c}`,o.fillStyle="#fff6dc",o.shadowColor="rgba(255, 183, 77, 0.6)",o.shadowBlur=18,o.fillText("《夜宵出摊啦！》",at/2,134),o.restore(),o.font=`800 24px ${c}`,o.fillStyle="#7eeaf7",o.fillText("夜宵出摊营业战报",at/2,174);const v=40,F=204,M=at-80,b=248;o.save(),xn(o,v,F,M,b,24),o.clip();const D=o.createLinearGradient(v,F,v,F+b);D.addColorStop(0,"#2a335a"),D.addColorStop(1,"#181e36"),o.fillStyle=D,o.fillRect(v,F,M,b),p.stallImg&&(o.save(),o.globalAlpha=.72,Ng(o,p.stallImg,v,F,M,b),o.restore());const z=o.createLinearGradient(v,F,v,F+b);z.addColorStop(0,"rgba(14, 17, 32, 0.25)"),z.addColorStop(.55,"rgba(14, 17, 32, 0.56)"),z.addColorStop(1,"rgba(14, 17, 32, 0.92)"),o.fillStyle=z,o.fillRect(v,F,M,b),o.restore(),xn(o,v,F,M,b,24),o.strokeStyle="rgba(255, 213, 79, 0.6)",o.lineWidth=2.5,o.stroke(),xn(o,v+20,F+20,88,34,17);const B=o.createLinearGradient(v+20,F+20,v+108,F+54);B.addColorStop(0,"#ffe082"),B.addColorStop(1,"#ffb74d"),o.fillStyle=B,o.fill(),o.font=`900 18px ${c}`,o.fillStyle="#2b1608",o.textAlign="center",o.fillText(`Lv.${s.stallLevel}`,v+64,F+37),o.textAlign="left",o.font=`900 28px ${c}`,o.fillStyle="#fff8eb",po(o,s.stallName,v+22,F+186,M-44),o.font=`600 17px ${c}`,o.fillStyle="#ffd59a",po(o,`招牌「${s.signboardText}」· ${s.atmosphereDesc}`,v+22,F+220,M-44),s.isFoodGod&&(o.save(),o.translate(v+M-76,F+64),o.rotate(-.18),o.beginPath(),o.arc(0,0,44,0,Math.PI*2),o.fillStyle="rgba(255, 213, 79, 0.22)",o.fill(),o.lineWidth=3,o.strokeStyle="#ffd54f",o.stroke(),o.beginPath(),o.arc(0,0,36,0,Math.PI*2),o.lineWidth=1.5,o.strokeStyle="rgba(255, 246, 220, 0.85)",o.stroke(),o.textAlign="center",o.font=`900 15px ${c}`,o.fillStyle="#ffe57f",o.fillText("夜市食神",0,-7),o.font=`800 12px ${c}`,o.fillStyle="#fff8eb",o.fillText("30★ 认证",0,13),o.restore());const U=[{label:"累计星数",value:`${s.totalStars}/${Da} ★`,accent:"#ffd54f",sub:s.isFoodGod?"已达满级食神门槛":"全 20 周满星冲刺"},{label:"通关周数",value:`${s.clearedWeeksCount}/${Br} 周`,accent:"#5ce69a",sub:s.clearedWeeksCount>=Br?"全城嘉年华大满贯":`推荐挑战第 ${s.recommendedWeek} 周`},{label:"美食图鉴",value:`${s.unlockedFoodsCount}/${s.totalImplementedFoods} 道`,accent:"#4dd0e1",sub:s.unlockedFoodsCount>=s.totalImplementedFoods?"国民夜市小吃全集齐":"持续出摊解锁新菜"},{label:"总售出份数",value:`${s.totalSold} 份`,accent:"#ff8a3d",sub:"每一份都热乎出锅"}],re=310,x=104,q=20,I=472;U.forEach((J,H)=>{const oe=H%2,ae=Math.floor(H/2),de=40+oe*(re+q),se=I+ae*(x+16);xn(o,de,se,re,x,18),o.fillStyle="rgba(28, 35, 62, 0.92)",o.fill(),o.strokeStyle="rgba(255, 248, 235, 0.14)",o.lineWidth=1.5,o.stroke(),o.textAlign="left",o.font=`700 17px ${c}`,o.fillStyle="#c9cfe8",o.fillText(J.label,de+18,se+28),o.font=`900 30px ${c}`,o.fillStyle=J.accent,o.fillText(J.value,de+18,se+64),o.font=`600 13px ${c}`,o.fillStyle="#8a92b8",po(o,J.sub,de+18,se+89,re-36)});const O=716,R=at-80,g=114;xn(o,40,O,R,g,20);const m=o.createLinearGradient(40,O,40+R,O+g);if(m.addColorStop(0,"rgba(64, 50, 86, 0.92)"),m.addColorStop(1,"rgba(34, 42, 74, 0.92)"),o.fillStyle=m,o.fill(),o.strokeStyle="rgba(255, 183, 77, 0.42)",o.lineWidth=1.5,o.stroke(),u){const J=u.weekTitle??`第 ${u.week} 周`;o.textAlign="left",o.font=`700 16px ${c}`,o.fillStyle="#ffe082",po(o,`🎯 本关战绩 · ${J}`,62,O+32,390);const H="★".repeat(u.stars)+"☆".repeat(3-u.stars);o.font=`900 28px ${c}`,o.fillStyle="#ffd54f",o.fillText(`${H}  ${u.score} 口碑`,62,O+74),o.textAlign="right",o.font=`700 15px ${c}`,o.fillStyle="#c9cfe8",o.fillText("全档最高单关",40+R-22,O+34),o.font=`900 26px ${c}`,o.fillStyle="#5ce69a",o.fillText(`${s.bestWeekScore}`,40+R-22,O+74)}else o.textAlign="left",o.font=`700 17px ${c}`,o.fillStyle="#c9cfe8",o.fillText("🏅 全档最高单关口碑",62,O+34),o.font=`900 34px ${c}`,o.fillStyle="#ffd54f",o.fillText(s.bestWeekScore>0?`${s.bestWeekScore} 口碑`:"待出摊创纪录",62,O+76),o.textAlign="right",o.font=`700 15px ${c}`,o.fillStyle="#8a92b8",o.fillText("当前营业进度",40+R-22,O+34),o.font=`800 22px ${c}`,o.fillStyle="#7eeaf7",o.fillText(s.clearedWeeksCount>=Br?"W1~W20 制霸":`可挑战第 ${s.recommendedWeek} 周`,40+R-22,O+76);const k=852,P=at-80;if(xn(o,40,k,P,278,22),o.fillStyle="rgba(22, 27, 49, 0.92)",o.fill(),o.strokeStyle="rgba(77, 208, 225, 0.34)",o.lineWidth=1.5,o.stroke(),o.textAlign="left",o.font=`800 20px ${c}`,o.fillStyle="#fff8eb",o.fillText("🔥 热卖招牌菜 TOP 3",62,k+34),o.textAlign="right",o.font=`600 15px ${c}`,o.fillStyle="#8a92b8",o.fillText("摊主销量榜",40+P-22,k+34),s.topFoods.length===0)xn(o,64,k+62,P-48,192,16),o.fillStyle="rgba(255, 255, 255, 0.03)",o.fill(),o.save(),o.setLineDash([8,6]),o.strokeStyle="rgba(255, 213, 79, 0.32)",o.lineWidth=1.5,o.stroke(),o.restore(),o.textAlign="center",o.font=`800 24px ${c}`,o.fillStyle="#ffd59a",o.fillText("🍢 招牌热卖榜虚位以待",at/2,k+140),o.font=`600 17px ${c}`,o.fillStyle="#aeb6d8",o.fillText("快去开张出摊，卖出你的第一份国民夜市小吃！",at/2,k+184);else{const oe=(P-44-32)/3,ae=198,de=["🥇 TOP 1","🥈 TOP 2","🥉 TOP 3"],se=["#ffd54f","#d7e3fc","#ffb076"];for(let T=0;T<3;T+=1){const $=62+T*(oe+16),Y=k+60,S=s.topFoods[T];if(xn(o,$,Y,oe,ae,16),o.fillStyle=S?"rgba(38, 46, 80, 0.94)":"rgba(255, 255, 255, 0.03)",o.fill(),o.strokeStyle=S?"rgba(255, 213, 79, 0.28)":"rgba(255, 255, 255, 0.08)",o.lineWidth=1.5,o.stroke(),o.textAlign="center",o.font=`800 15px ${c}`,o.fillStyle=se[T],o.fillText(de[T],$+oe/2,Y+24),!S){o.font=`700 16px ${c}`,o.fillStyle="#6f779e",o.fillText("虚位以待",$+oe/2,Y+112);continue}const Q=lr(S.foodId),ye=p.foodImgs[S.foodId]??null;o.beginPath(),o.arc($+oe/2,Y+88,46,0,Math.PI*2),o.fillStyle="rgba(255, 248, 235, 0.08)",o.fill(),ye?Lg(o,ye,$+oe/2-44,Y+44,88,88):(o.beginPath(),o.arc($+oe/2,Y+88,34,0,Math.PI*2),o.fillStyle=(Q==null?void 0:Q.primaryColor)??"#ffb74d",o.fill(),o.font=`800 15px ${c}`,o.fillStyle="#fff8eb",o.fillText((Q==null?void 0:Q.shortName)??S.foodId,$+oe/2,Y+88)),o.font=`800 19px ${c}`,o.fillStyle="#fff8eb",po(o,(Q==null?void 0:Q.name)??S.foodId,$+oe/2,Y+154,oe-18),o.font=`800 16px ${c}`,o.fillStyle="#5ce69a",o.fillText(`已售 ${S.count} 份`,$+oe/2,Y+180)}}o.textAlign="center",o.font=`700 19px ${c}`,o.fillStyle="#ffe2b3",po(o,Qf(s),at/2,1172,at-88),xn(o,180,1202,360,38,19),o.fillStyle="rgba(255, 213, 79, 0.14)",o.fill(),o.strokeStyle="rgba(255, 213, 79, 0.36)",o.lineWidth=1.5,o.stroke(),o.font=`700 16px ${c}`,o.fillStyle="#ffd54f",o.fillText("夜宵出摊啦 · 9:16 营业纪念战报",at/2,1221)}function _g({open:o,progress:s,latestRun:u,onClose:p}){const c=A.useRef(null),[f,h]=A.useState(""),w=A.useMemo(()=>$f(s,u),[s,u]);if(A.useEffect(()=>{if(!o){h("");return}const M=b=>{b.key==="Escape"&&p()};return window.addEventListener("keydown",M),()=>window.removeEventListener("keydown",M)},[o,p]),A.useEffect(()=>{if(!o)return;const M=c.current;if(!M)return;let b=null;try{b=M.getContext("2d")}catch{b=null}if(!b)return;let D=!1;Kd(b,w,u,{stallImg:null,foodImgs:{}});const B=Ma[w.stallLevel],U=w.topFoods.map(re=>re.foodId);return Promise.all([Zd(B),Promise.all(U.map(async re=>({foodId:re,img:await Zd(Ea[re])})))]).then(([re,x])=>{if(D||!b)return;const q={};for(const I of x)q[I.foodId]=I.img;Kd(b,w,u,{stallImg:re,foodImgs:q})}),()=>{D=!0}},[o,w,u]),!o)return null;const j=()=>{G.playClick(),p()},v=()=>{G.playClick();const M=c.current;if(M)try{const b=M.toDataURL("image/png"),D=document.createElement("a"),z=u?`W${u.week}`:`Lv${w.stallLevel}`;D.download=`夜宵出摊营业战报_${z}.png`,D.href=b,document.body.appendChild(D),D.click(),document.body.removeChild(D),h("战报 PNG 已开始下载！")}catch{h("当前环境不支持直接导出 PNG，可长按或截图保存战报。")}},F=async()=>{G.playClick();const M=Tg(s,u);let b=!1;if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{await navigator.clipboard.writeText(M),b=!0}catch{b=!1}if(!b&&typeof document<"u")try{const D=document.createElement("textarea");D.value=M,D.setAttribute("readonly","true"),D.style.position="fixed",D.style.opacity="0",D.style.left="-9999px",document.body.appendChild(D),D.select(),b=document.execCommand("copy"),document.body.removeChild(D)}catch{b=!1}h(b?"已复制战报文字，快去微信晒出你的夜市战绩！":"未能自动写入剪贴板，请尝试下载战报图片分享。")};return r.jsxs("div",{className:"nm-share-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-share-title",onClick:j,children:[r.jsx("style",{children:Mg}),r.jsxs("div",{className:"nm-share-panel nm-anim-pop-in",onClick:M=>M.stopPropagation(),children:[r.jsxs("header",{className:"nm-share-header",children:[r.jsxs("div",{className:"nm-share-title-wrap",children:[r.jsxs("h2",{id:"nm-share-title",className:"nm-share-title",children:[r.jsx("span",{"aria-hidden":"true",children:"📸"}),r.jsx("span",{children:"夜宵出摊营业战报"})]}),r.jsx("p",{className:"nm-share-subtitle",children:"720×1280 高清竖版海报 · 支持保存图片与复制文字"})]}),r.jsx("button",{type:"button",className:"nm-share-close","aria-label":"关闭营业战报","data-testid":"share-close-btn",onClick:j,children:"×"})]}),r.jsxs("div",{className:"nm-share-preview-area",children:[r.jsx("div",{className:"nm-share-canvas-frame",children:r.jsx("canvas",{ref:c,width:at,height:Fl,className:"nm-share-canvas","data-testid":"share-card-canvas"})}),r.jsx("div",{className:["nm-share-feedback",f?"":"nm-share-feedback--hint"].filter(Boolean).join(" "),"aria-live":"polite",children:f||`Lv.${w.stallLevel} ${w.stallName} · ${w.totalStars}/${Da} ★`})]}),r.jsxs("footer",{className:"nm-share-footer",children:[r.jsxs("button",{type:"button",className:"nm-share-btn nm-share-btn--download","data-testid":"share-download-btn",onClick:v,children:[r.jsx("span",{"aria-hidden":"true",children:"⬇️"}),r.jsx("span",{children:"保存战报 PNG"})]}),r.jsxs("button",{type:"button",className:"nm-share-btn nm-share-btn--copy","data-testid":"share-copy-btn",onClick:()=>{F()},children:[r.jsx("span",{"aria-hidden":"true",children:"📋"}),r.jsx("span",{children:"复制战报文字"})]})]})]})]})}const Ig=[{id:0,left:"6%",color:"#FFD54F",delay:"0s",duration:"2.4s",drift:"18px",width:8,height:14,rotation:24},{id:1,left:"14%",color:"#FF5E7E",delay:"0.18s",duration:"2.7s",drift:"-14px",width:7,height:12,rotation:-32},{id:2,left:"22%",color:"#4DD0E1",delay:"0.32s",duration:"2.5s",drift:"12px",width:9,height:9,rotation:45},{id:3,left:"31%",color:"#5CE69A",delay:"0.1s",duration:"2.9s",drift:"-18px",width:7,height:13,rotation:-18},{id:4,left:"40%",color:"#FFB74D",delay:"0.44s",duration:"2.6s",drift:"10px",width:8,height:12,rotation:28},{id:5,left:"49%",color:"#FFF3C4",delay:"0.06s",duration:"2.3s",drift:"-10px",width:7,height:14,rotation:-40},{id:6,left:"57%",color:"#FF5E7E",delay:"0.28s",duration:"2.8s",drift:"16px",width:8,height:11,rotation:18},{id:7,left:"66%",color:"#FFD54F",delay:"0.14s",duration:"2.45s",drift:"-15px",width:9,height:13,rotation:-22},{id:8,left:"74%",color:"#4DD0E1",delay:"0.38s",duration:"2.65s",drift:"14px",width:7,height:12,rotation:36},{id:9,left:"83%",color:"#5CE69A",delay:"0.22s",duration:"2.55s",drift:"-12px",width:8,height:10,rotation:-16},{id:10,left:"91%",color:"#FF8A3D",delay:"0.08s",duration:"2.85s",drift:"-20px",width:7,height:14,rotation:42},{id:11,left:"18%",color:"#FFE082",delay:"0.7s",duration:"2.5s",drift:"20px",width:6,height:11,rotation:-26},{id:12,left:"36%",color:"#FF85A1",delay:"0.82s",duration:"2.7s",drift:"-12px",width:8,height:12,rotation:30},{id:13,left:"62%",color:"#7AE7F2",delay:"0.64s",duration:"2.4s",drift:"14px",width:7,height:13,rotation:-34},{id:14,left:"79%",color:"#FFB74D",delay:"0.9s",duration:"2.6s",drift:"-16px",width:8,height:11,rotation:22},{id:15,left:"46%",color:"#5CE69A",delay:"0.52s",duration:"2.75s",drift:"12px",width:6,height:12,rotation:14}],zg={1:{subtitle:"初出茅庐",headline:"摊位焕新升级！"},2:{subtitle:"串灯点亮 · 烟火初聚",headline:"小摊升级 · 串灯闪耀！"},3:{subtitle:"铁皮餐车 · 滋啦飘香",headline:"摊位进阶 · 移动餐车开张！"},4:{subtitle:"霓虹招牌 · 排号爆单",headline:"人气飙升 · 霓虹档口亮相！"},5:{subtitle:"巅峰满级 · 夜市食神",headline:"满级封神 · 网红大排档！"}},Wg=[{id:0,left:"14%",top:"16%",color:"#FFD54F",delay:"0s",size:64},{id:1,left:"84%",top:"18%",color:"#FF5E7E",delay:"0.45s",size:58},{id:2,left:"22%",top:"78%",color:"#4DD0E1",delay:"0.9s",size:52},{id:3,left:"82%",top:"76%",color:"#5CE69A",delay:"1.25s",size:60}],Bg=`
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
`;function Rg({open:o,previousLevel:s,newLevel:u,totalStars:p,onClose:c,confirmLabel:f="太棒啦，继续出摊",autoPlaySound:h=!0}){const w=A.useRef(!1);if(A.useEffect(()=>{o&&!w.current&&h&&(G.unlock(),G.playUpgrade()),w.current=o},[o,h]),!o)return null;const j=yo(s),v=yo(u),F=zf(u),M=u>=5,b=Math.max(1,u-s),D=zg[u],z=b>=2?xo.filter(B=>B.level>s&&B.level<u):[];return r.jsxs("div",{className:"nm-upgrade-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"nm-upgrade-title","data-testid":"stall-upgrade-modal",children:[r.jsx("style",{children:Bg}),r.jsxs("div",{className:"nm-upgrade-confetti-layer","aria-hidden":"true",children:[M&&Wg.map(B=>r.jsxs("svg",{viewBox:"0 0 64 64",className:"nm-upgrade-firework",style:{left:B.left,top:B.top,width:B.size,height:B.size,animationDelay:B.delay},children:[r.jsxs("g",{stroke:B.color,strokeWidth:"2.8",strokeLinecap:"round",children:[r.jsx("line",{x1:"32",y1:"6",x2:"32",y2:"18"}),r.jsx("line",{x1:"32",y1:"46",x2:"32",y2:"58"}),r.jsx("line",{x1:"6",y1:"32",x2:"18",y2:"32"}),r.jsx("line",{x1:"46",y1:"32",x2:"58",y2:"32"}),r.jsx("line",{x1:"14",y1:"14",x2:"22",y2:"22"}),r.jsx("line",{x1:"42",y1:"42",x2:"50",y2:"50"}),r.jsx("line",{x1:"50",y1:"14",x2:"42",y2:"22"}),r.jsx("line",{x1:"22",y1:"42",x2:"14",y2:"50"})]}),r.jsx("circle",{cx:"32",cy:"32",r:"4",fill:"#fff8eb"})]},B.id)),Ig.map(B=>r.jsx("span",{className:"nm-upgrade-confetti",style:{left:B.left,width:B.width,height:B.height,background:B.color,animationDelay:B.delay,animationDuration:B.duration,transform:`rotate(${B.rotation}deg)`,"--nm-drift":B.drift}},B.id))]}),r.jsxs("div",{className:["nm-upgrade-card nm-anim-pop-in",M?"nm-upgrade-card--max":""].filter(Boolean).join(" "),children:[r.jsxs("div",{className:"nm-upgrade-header",children:[r.jsxs("span",{className:"nm-upgrade-kicker",children:["累计 ",p," ★ 达成 · ",D.subtitle]}),r.jsx("h2",{id:"nm-upgrade-title",className:"nm-upgrade-title",children:D.headline}),r.jsxs("div",{className:"nm-upgrade-lv-pill",children:[r.jsxs("span",{children:["Lv.",j.level]}),r.jsx("span",{"aria-hidden":"true",children:"→"}),r.jsxs("span",{children:["Lv.",v.level]}),b>=2&&r.jsxs("span",{className:"nm-upgrade-jump-tag","data-testid":"stall-upgrade-jump-badge",children:["连升 ",b," 阶！"]})]})]}),M&&r.jsxs("div",{className:"nm-upgrade-honor-banner","data-testid":"stall-upgrade-max-honor",children:[r.jsx("span",{className:"nm-upgrade-honor-title",children:"🎆 最高荣誉 · 全城爆火网红大排档"}),r.jsx("span",{className:"nm-upgrade-honor-sub",children:"「夜市食神」金字招牌点亮，烟花齐放迎八方食客！"})]}),r.jsxs("div",{className:"nm-upgrade-compare",children:[r.jsxs("div",{className:"nm-upgrade-stage-box",children:[r.jsxs("div",{className:"nm-upgrade-preview-frame nm-upgrade-preview-frame--old",children:[r.jsx("span",{className:"nm-upgrade-preview-tag",children:"旧摊位"}),r.jsx(bo,{level:j.level,mode:"preview",style:{minHeight:102,height:102}}),r.jsx("span",{className:"nm-upgrade-sign",children:j.signboardText})]}),r.jsx("span",{className:"nm-upgrade-stage-name",children:j.shortName})]}),r.jsx("span",{className:"nm-upgrade-arrow","aria-hidden":"true",children:"→"}),r.jsxs("div",{className:"nm-upgrade-stage-box",children:[r.jsxs("div",{className:"nm-upgrade-preview-frame nm-upgrade-preview-frame--new",children:[r.jsx("span",{className:"nm-upgrade-preview-tag nm-upgrade-preview-tag--new",children:"新外观"}),r.jsx(bo,{level:v.level,mode:"preview",celebrate:!0,style:{minHeight:102,height:102}}),r.jsx("span",{className:"nm-upgrade-sign",children:v.signboardText})]}),r.jsx("span",{className:"nm-upgrade-stage-name nm-upgrade-stage-name--new",children:v.shortName})]})]}),r.jsxs("div",{className:"nm-upgrade-desc-box",children:[r.jsx("h3",{className:"nm-upgrade-new-name",children:v.name}),r.jsx("p",{className:"nm-upgrade-desc-text",children:v.atmosphereDesc}),z.length>0&&r.jsxs("p",{className:"nm-upgrade-skipped-note",children:["同步跨级解锁：",z.map(B=>`Lv.${B.level} ${B.shortName}`).join("、")]}),r.jsx("p",{className:"nm-upgrade-next-hint",children:F?`下一站：累计 ${F.requiredStars} ★ 解锁「${F.name}」`:"🎉 已登上「全城爆火网红大排档」巅峰，夜宵街最强招牌非你莫属！"})]}),r.jsx("button",{type:"button",className:"nm-upgrade-confirm","data-testid":"stall-upgrade-close-btn",onClick:()=>{G.playClick(),c()},children:f})]})]})}const Xd=[{uid:"b1",foodId:"yangrouchuan",x:20,y:28,layer:1,rotation:-10},{uid:"b2",foodId:"choudoufu",x:46,y:26,layer:1,rotation:6},{uid:"b3",foodId:"bingpijiu",x:74,y:30,layer:1,rotation:-6},{uid:"b4",foodId:"kaomianjin",x:22,y:64,layer:1,rotation:9},{uid:"b5",foodId:"xiaolongxia",x:50,y:68,layer:1,rotation:-4},{uid:"b6",foodId:"ningmengcha",x:78,y:66,layer:1,rotation:8},{uid:"m1",foodId:"kaolengmian",x:33,y:36,layer:2,rotation:-7},{uid:"m2",foodId:"zhajiliu",x:61,y:38,layer:2,rotation:10},{uid:"m3",foodId:"jianbingguozi",x:37,y:62,layer:2,rotation:5},{uid:"m4",foodId:"bingfen",x:64,y:60,layer:2,rotation:-11},{uid:"t1",foodId:"xiaolongxia",x:49,y:49,layer:3,rotation:-5}],Dg=[{type:"normal",avatarId:"normal_1",label:"加班打工人",note:"普通 · normal_1"},{type:"normal",avatarId:"normal_2",label:"丸子头少女",note:"普通 · normal_2"},{type:"normal",avatarId:"normal_3",label:"胡茬夜市大叔",note:"普通 · normal_3"},{type:"normal",avatarId:"normal_4",label:"渔夫帽小哥",note:"普通 · normal_4"},{type:"delivery",avatarId:"delivery_1",label:"外卖小哥",note:"彩蛋 · W3 解锁"},{type:"foodie",avatarId:"foodie_1",label:"深夜大胃王",note:"彩蛋 · W6 解锁"},{type:"blogger",avatarId:"blogger_1",label:"探店美食博主",note:"彩蛋 · W10 解锁"},{type:"drunk",avatarId:"drunk_1",label:"微醺拼单大哥",note:"彩蛋 · W14 解锁"}],Ag=[{mood:"waiting",label:"等待"},{mood:"happy",label:"开心"},{mood:"urgent",label:"催单"}];function Pg(o,s){const c=s*.68,f=new Set;for(const h of o){const w=h.x/100*352,j=h.y/100*260;for(const v of o){if(v.layer<=h.layer)continue;const F=v.x/100*352,M=v.y/100*260;if(Math.hypot(F-w,M-j)<c){f.add(h.uid);break}}}return f}function Og(){const[o,s]=A.useState(G.isMuted()),[u,p]=A.useState(G.isMusicEnabled()),[c,f]=A.useState(64),[h,w]=A.useState([]),[j,v]=A.useState("preview"),[F,M]=A.useState(!1),[b,D]=A.useState(1),[z,B]=A.useState("点击任意按钮解锁并试听音效"),U=A.useMemo(()=>Xd.filter(g=>!h.includes(g.uid)),[h]),re=A.useMemo(()=>Pg(U,c),[U,c]),x=(g,m)=>{G.unlock(),m(),B(g)},q=()=>{const g=!o;G.setMuted(g),s(g),g?B("已静音"):(G.unlock(),G.playClick(),B("已解除静音"))},I=()=>{const g=!u;G.setMusicEnabled(g),p(g),B(g?"已开启 Lo-Fi 背景节拍":"已关闭 Lo-Fi 背景节拍")},O={background:"rgba(28, 34, 58, 0.92)",border:"1px solid rgba(255, 248, 235, 0.14)",borderRadius:16,padding:16,boxShadow:"0 8px 24px rgba(5, 8, 20, 0.4)"},R=g=>({padding:"6px 12px",borderRadius:999,border:g?"1.5px solid #FFD54F":"1px solid rgba(255,248,235,0.2)",background:g?"rgba(255, 183, 77, 0.22)":"rgba(20, 24, 43, 0.72)",color:g?"#FFE082":"#C9CFE8",fontSize:12,fontWeight:700,cursor:"pointer"});return r.jsx("div",{style:{minHeight:"100dvh",height:"100dvh",overflowY:"auto",background:"linear-gradient(180deg, #101528 0%, #161b32 45%, #121629 100%)",color:"#FFF8EB",padding:"20px 16px 64px",fontFamily:"var(--nm-font-sans)"},children:r.jsxs("div",{style:{maxWidth:960,margin:"0 auto",display:"flex",flexDirection:"column",gap:20},children:[r.jsxs("header",{style:{...O,display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:12,borderColor:"rgba(255, 183, 77, 0.35)"},children:[r.jsxs("div",{children:[r.jsx("h1",{style:{margin:0,fontSize:22,color:"#FFD54F",letterSpacing:1},children:"《夜宵出摊啦！》美术与音效资产预览"}),r.jsxs("p",{style:{margin:"4px 0 0",fontSize:12,color:"#C9CFE8"},children:["第二阶段完整版：",$t.length," 道美食贴纸 · Lv.1~5 全阶手绘摊位 · 8 位食客头像与透明半身立绘 · Web Audio 拟声音效"]})]}),r.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[r.jsx("button",{type:"button",onClick:q,style:R(!o),children:o?"🔇 已静音":"🔊 音效开启"}),r.jsx("button",{type:"button",onClick:I,style:R(u),children:u?"🎵 节拍播放中":"🎵 Lo-Fi 节拍"})]})]}),r.jsxs("section",{style:O,children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",flexWrap:"wrap",gap:8,marginBottom:12},children:[r.jsxs("h2",{style:{margin:0,fontSize:16,color:"#FFB74D"},children:["1. 全部 ",$t.length," 道夜市小吃贴纸（正常态 vs 压盖态 vs 紧凑图标 vs 图鉴剪影）"]}),r.jsx("span",{style:{fontSize:11,color:"#8A92B8"},children:"悬停/点击正常贴纸体验微弹与木质“哒”声"})]}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(172px, 1fr))",gap:12},children:$t.map(g=>r.jsxs("div",{style:{background:"rgba(17, 21, 38, 0.8)",borderRadius:14,padding:12,border:"1px solid rgba(255,248,235,0.1)",display:"flex",flexDirection:"column",gap:10},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[r.jsxs("div",{children:[r.jsx("div",{style:{fontSize:14,fontWeight:800},children:g.shortName}),r.jsxs("div",{style:{fontSize:10,color:"#9DA6CC"},children:[rr[g.category]," · W",g.unlockWeek]})]}),r.jsx("span",{title:g.primaryColor,style:{width:14,height:14,borderRadius:"50%",background:g.primaryColor,border:"2px solid #FFF"}})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-around",background:"radial-gradient(circle, #383340 0%, #26293B 100%)",borderRadius:12,padding:"10px 6px"},children:[r.jsxs("div",{style:{textAlign:"center"},children:[r.jsx(Kt,{foodId:g.id,size:64,interactive:!0,onClick:()=>x(`点选「${g.shortName}」`,()=>G.playPick())}),r.jsx("div",{style:{fontSize:10,color:"#5CE69A",marginTop:4},children:"高亮可点"})]}),r.jsxs("div",{style:{textAlign:"center"},children:[r.jsx(Kt,{foodId:g.id,size:64,covered:!0}),r.jsx("div",{style:{fontSize:10,color:"#8A92B8",marginTop:4},children:"压盖 45%"})]})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 4px"},children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[r.jsx(Kt,{foodId:g.id,size:34,compact:!0}),r.jsx("span",{style:{fontSize:10,color:"#C9CFE8"},children:"托盘 34px"})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[r.jsx(Kt,{foodId:g.id,size:38,silhouette:!0}),r.jsx("span",{style:{fontSize:10,color:"#8A92B8"},children:"剪影"})]})]})]},g.id))})]}),r.jsxs("section",{style:O,children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:12},children:[r.jsxs("div",{children:[r.jsx("h2",{style:{margin:0,fontSize:16,color:"#FFB74D"},children:"2. 手机尺寸密集叠放辨识度测试（含微旋转 -12°~+12°）"}),r.jsxs("p",{style:{margin:"2px 0 0",fontSize:11,color:"#9DA6CC"},children:["点击顶层高亮贴纸可将其移走，测试下层压盖态解锁效果 · 剩余 ",U.length,"/",Xd.length," 个"]})]}),r.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[[56,64,72].map(g=>r.jsxs("button",{type:"button",onClick:()=>f(g),style:R(c===g),children:[g,"px"]},g)),r.jsx("button",{type:"button",onClick:()=>{w([]),x("重置测试盘面",()=>G.playUndo())},style:{...R(!1),borderColor:"#4DD0E1",color:"#4DD0E1"},children:"重置盘面"})]})]}),r.jsxs("div",{style:{width:"100%",maxWidth:380,height:260,margin:"0 auto",position:"relative",borderRadius:18,background:"radial-gradient(circle at 50% 45%, #3C3540 0%, #2B2D3F 72%, #222536 100%)",border:"2px solid rgba(255, 183, 77, 0.22)",boxShadow:"inset 0 6px 18px rgba(0,0,0,0.42)",overflow:"hidden"},children:[[...U].sort((g,m)=>g.layer-m.layer).map(g=>{const m=re.has(g.uid);return r.jsx("div",{style:{position:"absolute",left:`${g.x}%`,top:`${g.y}%`,transform:"translate(-50%, -50%)",zIndex:g.layer*10},children:r.jsx(Kt,{foodId:g.foodId,size:c,covered:m,rotation:g.rotation,interactive:!m,highlighted:g.uid==="t1"&&!m,onClick:()=>{w(k=>[...k,g.uid]),x("移走顶层食材，解锁下层",()=>G.playServe(g.layer))}})},g.uid)}),U.length===0&&r.jsx("div",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#FFD54F",fontSize:15,fontWeight:800},children:"全部清盘啦！点“重置盘面”再试一次"})]})]}),r.jsxs("section",{style:O,children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:12},children:[r.jsx("h2",{style:{margin:0,fontSize:16,color:"#FFB74D"},children:"3. 全 5 阶摊位场景（Lv.1 ~ Lv.5 手绘场景 + 实时动态氛围粒子）"}),r.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[["game","home","preview"].map(g=>r.jsx("button",{type:"button",onClick:()=>v(g),style:R(j===g),children:g},g)),r.jsx("button",{type:"button",onClick:()=>M(g=>!g),style:R(F),children:F?"✨ 庆典开":"✨ 庆典关"})]})]}),r.jsx("div",{style:{borderRadius:16,overflow:"hidden",border:"1px solid rgba(255,248,235,0.16)",marginBottom:12},children:r.jsx(bo,{level:b,mode:j,celebrate:F,style:{height:j==="game"?190:210},children:r.jsx("div",{style:{padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"flex-start"},children:r.jsxs("div",{style:{background:"rgba(15, 19, 36, 0.72)",padding:"4px 10px",borderRadius:999,fontSize:12,fontWeight:700,color:"#FFE082"},children:["Lv.",b," · ",xo[b-1].name]})})})}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(170px, 1fr))",gap:10},children:xo.map(g=>r.jsxs("button",{type:"button",onClick:()=>{D(g.level),x(`切换至 Lv.${g.level} ${g.shortName}`,()=>G.playClick())},style:{padding:0,borderRadius:12,overflow:"hidden",border:b===g.level?"2px solid #FFD54F":"1px solid rgba(255,248,235,0.16)",background:"#161b30",textAlign:"left",cursor:"pointer"},children:[r.jsx(bo,{level:g.level,mode:"preview",style:{minHeight:92}}),r.jsxs("div",{style:{padding:"6px 8px"},children:[r.jsxs("div",{style:{fontSize:12,fontWeight:800,color:"#FFF8EB"},children:["Lv.",g.level," ",g.shortName]}),r.jsxs("div",{style:{fontSize:10,color:"#9DA6CC"},children:[g.requiredStars,"★ 解锁 ",g.visualImplemented?"· 精绘":"· 占位"]})]})]},g.level))})]}),r.jsxs("section",{style:O,children:[r.jsx("h2",{style:{margin:"0 0 12px",fontSize:16,color:"#FFB74D"},children:"4. 食客头像与透明半身立绘对照矩阵（等待 / 开心结账 / 催单焦急 + 档口立绘）"}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(228px, 1fr))",gap:12},children:Dg.map(g=>{const m=uf(g.type,g.avatarId),k=g.type!=="normal";return r.jsxs("div",{style:{background:"rgba(17, 21, 38, 0.82)",borderRadius:14,padding:12,border:k?"1.5px solid rgba(255, 208, 38, 0.55)":"1px solid rgba(255,248,235,0.1)",display:"flex",flexDirection:"column",gap:10},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[r.jsx("span",{style:{fontSize:13,fontWeight:800},children:g.label}),r.jsx("span",{style:{fontSize:10,color:k?"#FFD54F":"#8A92B8"},children:g.note})]}),r.jsx("div",{style:{display:"flex",justifyContent:"space-around",alignItems:"center"},children:Ag.map(P=>r.jsxs("div",{style:{textAlign:"center"},children:[r.jsx(If,{type:g.type,avatarId:g.avatarId,mood:P.mood,size:50}),r.jsx("div",{style:{fontSize:10,color:"#C9CFE8",marginTop:4},children:P.label})]},P.mood))}),r.jsx("div",{style:{height:118,borderRadius:10,background:"radial-gradient(circle at 50% 60%, #2c3558 0%, #171b30 100%)",display:"flex",alignItems:"flex-end",justifyContent:"center",overflow:"hidden",paddingTop:6},children:m?r.jsx("img",{src:m,alt:g.label,draggable:!1,style:{height:110,width:"auto",objectFit:"contain",display:"block"}}):r.jsx("span",{style:{fontSize:11,color:"#8A92B8",alignSelf:"center"},children:"二期下半程立绘预留"})})]},g.avatarId)})})]}),r.jsxs("section",{style:O,children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",flexWrap:"wrap",gap:8,marginBottom:12},children:[r.jsx("h2",{style:{margin:0,fontSize:16,color:"#FFB74D"},children:"5. Web Audio API 零外链拟声音效试听台"}),r.jsxs("span",{style:{fontSize:11,color:"#5CE69A"},children:["最近播放：",z]})]}),r.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12},children:[{label:"UI 轻点",fn:()=>G.playClick()},{label:"点选木“哒”",fn:()=>G.playPick()},{label:"入盘瓷“叮”",fn:()=>G.playToTray()},{label:"食客结账",fn:()=>G.playCustomerComplete()},{label:"解锁第5盘",fn:()=>G.playUnlockTray()},{label:"撤回一步",fn:()=>G.playUndo()},{label:"颠勺洗牌",fn:()=>G.playShuffle()},{label:"吆喝叫号",fn:()=>G.playCallNext()},{label:"大胃王完单",fn:()=>G.playFoodieComplete()},{label:"博主完美打卡",fn:()=>G.playBloggerPerfect()},{label:"微醺追单",fn:()=>G.playDrunkExtra()},{label:"微醺完单",fn:()=>G.playDrunkComplete()},{label:"超时转普通",fn:()=>G.playTimerExpired()},{label:"通关收银+欢呼",fn:()=>G.playWin()},{label:"爆盘遗憾",fn:()=>G.playFail()},{label:"摊位升级庆典",fn:()=>G.playUpgrade()}].map(g=>r.jsxs("button",{type:"button",onClick:()=>x(g.label,g.fn),style:{padding:"8px 14px",borderRadius:10,border:"1px solid rgba(255, 183, 77, 0.35)",background:"rgba(255, 183, 77, 0.14)",color:"#FFF8EB",fontSize:12,fontWeight:700,cursor:"pointer"},children:["▶ ",g.label]},g.label))}),r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",marginBottom:10},children:[r.jsx("span",{style:{fontSize:12,color:"#C9CFE8",minWidth:96},children:"直接上菜 Combo："}),[1,2,3,4,5,6].map(g=>r.jsxs("button",{type:"button",onClick:()=>x(`上菜 Combo ×${g}`,()=>G.playServe(g)),style:R(!1),children:["×",g]},g))]}),r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[r.jsx("span",{style:{fontSize:12,color:"#C9CFE8",minWidth:96},children:"连锁解套五声音阶："}),[1,2,3,4,5].map(g=>r.jsxs("button",{type:"button",onClick:()=>x(`连锁解套第 ${g} 连`,()=>G.playChainServe(g)),style:{...R(!1),borderColor:"rgba(92,230,154,0.45)",color:"#5CE69A"},children:["连击 ",g]},g)),r.jsx("button",{type:"button",onClick:()=>{x("一键试听 4 连连锁解套",()=>{[1,2,3,4].forEach((g,m)=>{window.setTimeout(()=>G.playChainServe(g),m*130)})})},style:{...R(!0),marginLeft:4},children:"▶ 一键 4 连"})]})]})]})})}const Ug={1:"新手友好",2:"临时加盘",3:"外卖小哥",4:"颠勺洗牌",5:"6层叠放",6:"大胃王",7:"吆喝叫号",8:"7层挑战",9:"8层深叠",10:"美食博主",11:"烤茄子",12:"生煎包",13:"炒河粉",14:"微醺大哥",15:"拍黄瓜",16:"锅包肉",17:"全24图鉴",18:"不夜城",19:"食神前夜",20:"嘉年华"};function $g(){return typeof window>"u"?!1:new URLSearchParams(window.location.search).get("dev")==="assets"}function Qg(){var ye,le,ue,Se,Me;const o=A.useMemo(()=>$g(),[]),{progress:s,recordWeekClear:u,toggleSoundEnabled:p,setTutorialSeen:c,resetProgress:f}=kg(),[h,w]=A.useState("home"),[j,v]=A.useState(1),[F,M]=A.useState(1),[b,D]=A.useState(!1),[z,B]=A.useState(!1),[U,re]=A.useState(void 0),[x,q]=A.useState(null),[I,O]=A.useState(null),[R,g]=A.useState(!1);A.useEffect(()=>{Pf(s);const Z=Array.from(new Set([...Object.values(Ea),...Object.values(Ma),...Jd,ef,tf,nf,rf,...Cl,of,lf,sf,af].filter(je=>!!je)));for(const je of Z){const Te=new Image;Te.decoding="async",Te.src=je,typeof Te.decode=="function"&&Te.decode().catch(()=>{})}},[]);const m=A.useMemo(()=>Ih().map(Z=>({week:Z.week,title:Z.title,subtitle:Z.subtitle,highlightTag:Ug[Z.week],implemented:Z.implemented!==!1,maxStars:3})),[]),k=A.useCallback(Z=>{mo(Z)&&Sa(ar(),Z)&&(G.unlock(),v(Z),M(je=>je+1),q(null),O(null),g(!1),D(!1),B(!1),re(void 0),w("game"))},[]),P=A.useCallback(()=>{q(null),O(null),g(!1),B(!1),re(void 0),M(Z=>Z+1)},[]),ee=A.useCallback(()=>{q(null),O(null),g(!1),B(!1),re(void 0),w("home")},[]),J=A.useCallback(Z=>{const je=mo(Z.week),Te=Z.finalScore,Xt=Te?u({week:Z.week,stars:Te.stars,score:Te.total,unlockFoods:je==null?void 0:je.unlockFoods,servedCountsByFood:Z.servedCountsByFood}):void 0;g(!1),q({status:"won",week:Z.week,weekTitle:(je==null?void 0:je.title)??`第 ${Z.week} 周`,scoreBreakdown:Te,servedCustomers:Z.completedCustomerCount,totalCustomers:Z.totalCustomerCount,currentScore:(Te==null?void 0:Te.total)??Z.score,clearResult:Xt})},[u]),H=A.useCallback(Z=>{const je=mo(Z.week);g(!1),q({status:"failed",week:Z.week,weekTitle:(je==null?void 0:je.title)??`第 ${Z.week} 周`,servedCustomers:Z.completedCustomerCount,totalCustomers:Z.totalCustomerCount,currentScore:Z.score})},[]),oe=A.useCallback((Z,je)=>{const Te=x==null?void 0:x.clearResult;return Te!=null&&Te.stallUpgraded&&!R?(g(!0),O({previousLevel:Te.previousStallLevel,newLevel:Te.newStallLevel,totalStars:Te.progress.totalStars,afterAction:Z,nextWeek:je}),!0):!1},[x,R]),ae=A.useCallback(Z=>{oe("next_week",Z)||k(Z)},[oe,k]),de=A.useCallback(()=>{oe("go_home")||ee()},[oe,ee]),se=A.useCallback(()=>{const Z=x==null?void 0:x.clearResult;Z!=null&&Z.stallUpgraded&&(g(!0),O({previousLevel:Z.previousStallLevel,newLevel:Z.newStallLevel,totalStars:Z.progress.totalStars,afterAction:"stay_result"}))},[x]),T=A.useCallback(()=>{const Z=I;O(null),Z&&(Z.afterAction==="next_week"&&Z.nextWeek?k(Z.nextWeek):Z.afterAction==="go_home"&&ee())},[I,k,ee]),$=A.useCallback(Z=>{mo(Z)&&k(Z)},[k]),Y=A.useCallback(()=>{c(!0)},[c]),S=A.useCallback(()=>{p().soundEnabled&&(G.unlock(),G.playClick())},[p]);if(o)return r.jsxs("div",{style:{position:"relative",width:"100%",height:"100%"},children:[r.jsx(Og,{}),r.jsx("a",{href:window.location.pathname,style:{position:"fixed",right:16,bottom:16,zIndex:80,padding:"8px 14px",borderRadius:999,background:"linear-gradient(135deg, #ff9f43, #ff5e7e)",color:"#fff9f0",fontSize:12,fontWeight:800,textDecoration:"none",boxShadow:"0 6px 18px rgba(0, 0, 0, 0.5)"},children:"← 返回游戏"})]});const Q=!!(x&&x.status==="won"&&mo(x.week+1));return r.jsxs("div",{className:"nm-viewport",children:[r.jsx("main",{className:"nm-stage",children:h==="home"?r.jsx(Sg,{progress:s,weeks:m,initialSelectedWeek:j,onStartWeek:k,onOpenCodex:()=>D(!0),onOpenShareCard:()=>{re(void 0),B(!0)},onToggleSound:S,onResetProgress:()=>{f({preserveAudio:!0}),v(1),B(!1),re(void 0)}}):r.jsx(sg,{week:j,sessionKey:F,stallLevel:s.currentStallLevel,soundEnabled:s.soundEnabled,tutorialSeen:s.tutorialSeen,onToggleSound:S,onDismissTutorial:Y,onBackHome:ee,onRestart:P,onGameWon:J,onGameFailed:H})}),r.jsx(K0,{open:b,unlockedFoods:s.unlockedFoods,soldCounts:s.soldCounts,onClose:()=>D(!1),onGoToWeek:$,isWeekUnlocked:Z=>Sa(s,Z)}),r.jsx(Eg,{open:!!x&&!I,status:(x==null?void 0:x.status)??"won",week:(x==null?void 0:x.week)??j,weekTitle:x==null?void 0:x.weekTitle,scoreBreakdown:x==null?void 0:x.scoreBreakdown,newlyUnlockedFoods:(ye=x==null?void 0:x.clearResult)==null?void 0:ye.newlyUnlockedFoods,isNewBestScore:(le=x==null?void 0:x.clearResult)==null?void 0:le.isNewBestScore,isNewBestStars:(ue=x==null?void 0:x.clearResult)==null?void 0:ue.isNewBestStars,servedCustomers:x==null?void 0:x.servedCustomers,totalCustomers:x==null?void 0:x.totalCustomers,currentScore:x==null?void 0:x.currentScore,hasNextWeek:Q,nextWeek:x?x.week+1:void 0,stallUpgraded:(Se=x==null?void 0:x.clearResult)==null?void 0:Se.stallUpgraded,newStallLevel:(Me=x==null?void 0:x.clearResult)==null?void 0:Me.newStallLevel,onNextWeek:ae,onRetry:P,onBackHome:de,onViewUpgrade:se,onOpenShareCard:(x==null?void 0:x.status)==="won"&&x.scoreBreakdown?()=>{re({week:x.week,weekTitle:x.weekTitle,stars:x.scoreBreakdown.stars,score:x.scoreBreakdown.total}),B(!0)}:void 0}),r.jsx(Rg,{open:!!I,previousLevel:(I==null?void 0:I.previousLevel)??1,newLevel:(I==null?void 0:I.newLevel)??2,totalStars:(I==null?void 0:I.totalStars)??s.totalStars,onClose:T,confirmLabel:(I==null?void 0:I.afterAction)==="next_week"?`去第 ${I.nextWeek} 周营业！`:(I==null?void 0:I.afterAction)==="go_home"?"回主界面看看新摊位！":"太棒啦，继续查看结算"}),r.jsx(_g,{open:z,progress:s,latestRun:U,onClose:()=>B(!1)})]})}const Hf=document.getElementById("root");if(!Hf)throw new Error("Root element #root not found");zm.createRoot(Hf).render(r.jsx(A.StrictMode,{children:r.jsx(Qg,{})}));
