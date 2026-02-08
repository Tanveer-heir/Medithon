function J0(e,n){for(var r=0;r<n.length;r++){const t=n[r];if(typeof t!="string"&&!Array.isArray(t)){for(const a in t)if(a!=="default"&&!(a in e)){const l=Object.getOwnPropertyDescriptor(t,a);l&&Object.defineProperty(e,a,l.get?l:{enumerable:!0,get:()=>t[a]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))t(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const m of l.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&t(m)}).observe(document,{childList:!0,subtree:!0});function r(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function t(a){if(a.ep)return;a.ep=!0;const l=r(a);fetch(a.href,l)}})();function eb(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Bo={exports:{}},da={},Io={exports:{}},R={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ot=Symbol.for("react.element"),nb=Symbol.for("react.portal"),rb=Symbol.for("react.fragment"),tb=Symbol.for("react.strict_mode"),ab=Symbol.for("react.profiler"),lb=Symbol.for("react.provider"),mb=Symbol.for("react.context"),ib=Symbol.for("react.forward_ref"),ob=Symbol.for("react.suspense"),gb=Symbol.for("react.memo"),bb=Symbol.for("react.lazy"),ai=Symbol.iterator;function Tb(e){return e===null||typeof e!="object"?null:(e=ai&&e[ai]||e["@@iterator"],typeof e=="function"?e:null)}var jo={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Mo=Object.assign,Po={};function dr(e,n,r){this.props=e,this.context=n,this.refs=Po,this.updater=r||jo}dr.prototype.isReactComponent={};dr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};dr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ko(){}ko.prototype=dr.prototype;function lm(e,n,r){this.props=e,this.context=n,this.refs=Po,this.updater=r||jo}var mm=lm.prototype=new ko;mm.constructor=lm;Mo(mm,dr.prototype);mm.isPureReactComponent=!0;var li=Array.isArray,wo=Object.prototype.hasOwnProperty,im={current:null},Ro={key:!0,ref:!0,__self:!0,__source:!0};function Eo(e,n,r){var t,a={},l=null,m=null;if(n!=null)for(t in n.ref!==void 0&&(m=n.ref),n.key!==void 0&&(l=""+n.key),n)wo.call(n,t)&&!Ro.hasOwnProperty(t)&&(a[t]=n[t]);var i=arguments.length-2;if(i===1)a.children=r;else if(1<i){for(var o=Array(i),g=0;g<i;g++)o[g]=arguments[g+2];a.children=o}if(e&&e.defaultProps)for(t in i=e.defaultProps,i)a[t]===void 0&&(a[t]=i[t]);return{$$typeof:ot,type:e,key:l,ref:m,props:a,_owner:im.current}}function sb(e,n){return{$$typeof:ot,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function om(e){return typeof e=="object"&&e!==null&&e.$$typeof===ot}function cb(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(r){return n[r]})}var mi=/\/+/g;function Ea(e,n){return typeof e=="object"&&e!==null&&e.key!=null?cb(""+e.key):n.toString(36)}function Rt(e,n,r,t,a){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var m=!1;if(e===null)m=!0;else switch(l){case"string":case"number":m=!0;break;case"object":switch(e.$$typeof){case ot:case nb:m=!0}}if(m)return m=e,a=a(m),e=t===""?"."+Ea(m,0):t,li(a)?(r="",e!=null&&(r=e.replace(mi,"$&/")+"/"),Rt(a,n,r,"",function(g){return g})):a!=null&&(om(a)&&(a=sb(a,r+(!a.key||m&&m.key===a.key?"":(""+a.key).replace(mi,"$&/")+"/")+e)),n.push(a)),1;if(m=0,t=t===""?".":t+":",li(e))for(var i=0;i<e.length;i++){l=e[i];var o=t+Ea(l,i);m+=Rt(l,n,r,o,a)}else if(o=Tb(e),typeof o=="function")for(e=o.call(e),i=0;!(l=e.next()).done;)l=l.value,o=t+Ea(l,i++),m+=Rt(l,n,r,o,a);else if(l==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return m}function At(e,n,r){if(e==null)return e;var t=[],a=0;return Rt(e,t,"","",function(l){return n.call(r,l,a++)}),t}function ub(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Ae={current:null},Et={transition:null},pb={ReactCurrentDispatcher:Ae,ReactCurrentBatchConfig:Et,ReactCurrentOwner:im};function Lo(){throw Error("act(...) is not supported in production builds of React.")}R.Children={map:At,forEach:function(e,n,r){At(e,function(){n.apply(this,arguments)},r)},count:function(e){var n=0;return At(e,function(){n++}),n},toArray:function(e){return At(e,function(n){return n})||[]},only:function(e){if(!om(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};R.Component=dr;R.Fragment=rb;R.Profiler=ab;R.PureComponent=lm;R.StrictMode=tb;R.Suspense=ob;R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pb;R.act=Lo;R.cloneElement=function(e,n,r){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var t=Mo({},e.props),a=e.key,l=e.ref,m=e._owner;if(n!=null){if(n.ref!==void 0&&(l=n.ref,m=im.current),n.key!==void 0&&(a=""+n.key),e.type&&e.type.defaultProps)var i=e.type.defaultProps;for(o in n)wo.call(n,o)&&!Ro.hasOwnProperty(o)&&(t[o]=n[o]===void 0&&i!==void 0?i[o]:n[o])}var o=arguments.length-2;if(o===1)t.children=r;else if(1<o){i=Array(o);for(var g=0;g<o;g++)i[g]=arguments[g+2];t.children=i}return{$$typeof:ot,type:e.type,key:a,ref:l,props:t,_owner:m}};R.createContext=function(e){return e={$$typeof:mb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:lb,_context:e},e.Consumer=e};R.createElement=Eo;R.createFactory=function(e){var n=Eo.bind(null,e);return n.type=e,n};R.createRef=function(){return{current:null}};R.forwardRef=function(e){return{$$typeof:ib,render:e}};R.isValidElement=om;R.lazy=function(e){return{$$typeof:bb,_payload:{_status:-1,_result:e},_init:ub}};R.memo=function(e,n){return{$$typeof:gb,type:e,compare:n===void 0?null:n}};R.startTransition=function(e){var n=Et.transition;Et.transition={};try{e()}finally{Et.transition=n}};R.unstable_act=Lo;R.useCallback=function(e,n){return Ae.current.useCallback(e,n)};R.useContext=function(e){return Ae.current.useContext(e)};R.useDebugValue=function(){};R.useDeferredValue=function(e){return Ae.current.useDeferredValue(e)};R.useEffect=function(e,n){return Ae.current.useEffect(e,n)};R.useId=function(){return Ae.current.useId()};R.useImperativeHandle=function(e,n,r){return Ae.current.useImperativeHandle(e,n,r)};R.useInsertionEffect=function(e,n){return Ae.current.useInsertionEffect(e,n)};R.useLayoutEffect=function(e,n){return Ae.current.useLayoutEffect(e,n)};R.useMemo=function(e,n){return Ae.current.useMemo(e,n)};R.useReducer=function(e,n,r){return Ae.current.useReducer(e,n,r)};R.useRef=function(e){return Ae.current.useRef(e)};R.useState=function(e){return Ae.current.useState(e)};R.useSyncExternalStore=function(e,n,r){return Ae.current.useSyncExternalStore(e,n,r)};R.useTransition=function(){return Ae.current.useTransition()};R.version="18.3.1";Io.exports=R;var h=Io.exports;const gm=eb(h),Ab=J0({__proto__:null,default:gm},[h]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var db=h,Cb=Symbol.for("react.element"),Db=Symbol.for("react.fragment"),fb=Object.prototype.hasOwnProperty,yb=db.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,hb={key:!0,ref:!0,__self:!0,__source:!0};function Fo(e,n,r){var t,a={},l=null,m=null;r!==void 0&&(l=""+r),n.key!==void 0&&(l=""+n.key),n.ref!==void 0&&(m=n.ref);for(t in n)fb.call(n,t)&&!hb.hasOwnProperty(t)&&(a[t]=n[t]);if(e&&e.defaultProps)for(t in n=e.defaultProps,n)a[t]===void 0&&(a[t]=n[t]);return{$$typeof:Cb,type:e,key:l,ref:m,props:a,_owner:yb.current}}da.Fragment=Db;da.jsx=Fo;da.jsxs=Fo;Bo.exports=da;var T=Bo.exports,gl={},No={exports:{}},Ie={},Go={exports:{}},Oo={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(j,k){var B=j.length;j.push(k);e:for(;0<B;){var w=B-1>>>1,E=j[w];if(0<a(E,k))j[w]=k,j[B]=E,B=w;else break e}}function r(j){return j.length===0?null:j[0]}function t(j){if(j.length===0)return null;var k=j[0],B=j.pop();if(B!==k){j[0]=B;e:for(var w=0,E=j.length,U=E>>>1;w<U;){var me=2*(w+1)-1,Ra=j[me],In=me+1,pt=j[In];if(0>a(Ra,B))In<E&&0>a(pt,Ra)?(j[w]=pt,j[In]=B,w=In):(j[w]=Ra,j[me]=B,w=me);else if(In<E&&0>a(pt,B))j[w]=pt,j[In]=B,w=In;else break e}}return k}function a(j,k){var B=j.sortIndex-k.sortIndex;return B!==0?B:j.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var m=Date,i=m.now();e.unstable_now=function(){return m.now()-i}}var o=[],g=[],A=1,u=null,p=3,f=!1,y=!1,d=!1,C=typeof setTimeout=="function"?setTimeout:null,s=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function c(j){for(var k=r(g);k!==null;){if(k.callback===null)t(g);else if(k.startTime<=j)t(g),k.sortIndex=k.expirationTime,n(o,k);else break;k=r(g)}}function D(j){if(d=!1,c(j),!y)if(r(o)!==null)y=!0,L(z);else{var k=r(g);k!==null&&Le(D,k.startTime-j)}}function z(j,k){y=!1,d&&(d=!1,s(I),I=-1),f=!0;var B=p;try{for(c(k),u=r(o);u!==null&&(!(u.expirationTime>k)||j&&!J());){var w=u.callback;if(typeof w=="function"){u.callback=null,p=u.priorityLevel;var E=w(u.expirationTime<=k);k=e.unstable_now(),typeof E=="function"?u.callback=E:u===r(o)&&t(o),c(k)}else t(o);u=r(o)}if(u!==null)var U=!0;else{var me=r(g);me!==null&&Le(D,me.startTime-k),U=!1}return U}finally{u=null,p=B,f=!1}}var S=!1,x=null,I=-1,N=5,P=-1;function J(){return!(e.unstable_now()-P<N)}function Ce(){if(x!==null){var j=e.unstable_now();P=j;var k=!0;try{k=x(!0,j)}finally{k?le():(S=!1,x=null)}}else S=!1}var le;if(typeof b=="function")le=function(){b(Ce)};else if(typeof MessageChannel<"u"){var q=new MessageChannel,re=q.port2;q.port1.onmessage=Ce,le=function(){re.postMessage(null)}}else le=function(){C(Ce,0)};function L(j){x=j,S||(S=!0,le())}function Le(j,k){I=C(function(){j(e.unstable_now())},k)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(j){j.callback=null},e.unstable_continueExecution=function(){y||f||(y=!0,L(z))},e.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<j?Math.floor(1e3/j):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return r(o)},e.unstable_next=function(j){switch(p){case 1:case 2:case 3:var k=3;break;default:k=p}var B=p;p=k;try{return j()}finally{p=B}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(j,k){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var B=p;p=j;try{return k()}finally{p=B}},e.unstable_scheduleCallback=function(j,k,B){var w=e.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?w+B:w):B=w,j){case 1:var E=-1;break;case 2:E=250;break;case 5:E=1073741823;break;case 4:E=1e4;break;default:E=5e3}return E=B+E,j={id:A++,callback:k,priorityLevel:j,startTime:B,expirationTime:E,sortIndex:-1},B>w?(j.sortIndex=B,n(g,j),r(o)===null&&j===r(g)&&(d?(s(I),I=-1):d=!0,Le(D,B-w))):(j.sortIndex=E,n(o,j),y||f||(y=!0,L(z))),j},e.unstable_shouldYield=J,e.unstable_wrapCallback=function(j){var k=p;return function(){var B=p;p=k;try{return j.apply(this,arguments)}finally{p=B}}}})(Oo);Go.exports=Oo;var Sb=Go.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vb=h,Be=Sb;function v(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var _o=new Set,Ur={};function _n(e,n){br(e,n),br(e+"Capture",n)}function br(e,n){for(Ur[e]=n,e=0;e<n.length;e++)_o.add(n[e])}var en=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bl=Object.prototype.hasOwnProperty,zb=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ii={},oi={};function xb(e){return bl.call(oi,e)?!0:bl.call(ii,e)?!1:zb.test(e)?oi[e]=!0:(ii[e]=!0,!1)}function Bb(e,n,r,t){if(r!==null&&r.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return t?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Ib(e,n,r,t){if(n===null||typeof n>"u"||Bb(e,n,r,t))return!0;if(t)return!1;if(r!==null)switch(r.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function de(e,n,r,t,a,l,m){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=t,this.attributeNamespace=a,this.mustUseProperty=r,this.propertyName=e,this.type=n,this.sanitizeURL=l,this.removeEmptyString=m}var ge={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ge[e]=new de(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];ge[n]=new de(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ge[e]=new de(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ge[e]=new de(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ge[e]=new de(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ge[e]=new de(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ge[e]=new de(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ge[e]=new de(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ge[e]=new de(e,5,!1,e.toLowerCase(),null,!1,!1)});var bm=/[\-:]([a-z])/g;function Tm(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(bm,Tm);ge[n]=new de(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(bm,Tm);ge[n]=new de(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(bm,Tm);ge[n]=new de(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ge[e]=new de(e,1,!1,e.toLowerCase(),null,!1,!1)});ge.xlinkHref=new de("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ge[e]=new de(e,1,!1,e.toLowerCase(),null,!0,!0)});function sm(e,n,r,t){var a=ge.hasOwnProperty(n)?ge[n]:null;(a!==null?a.type!==0:t||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Ib(n,r,a,t)&&(r=null),t||a===null?xb(n)&&(r===null?e.removeAttribute(n):e.setAttribute(n,""+r)):a.mustUseProperty?e[a.propertyName]=r===null?a.type===3?!1:"":r:(n=a.attributeName,t=a.attributeNamespace,r===null?e.removeAttribute(n):(a=a.type,r=a===3||a===4&&r===!0?"":""+r,t?e.setAttributeNS(t,n,r):e.setAttribute(n,r))))}var an=vb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,dt=Symbol.for("react.element"),Kn=Symbol.for("react.portal"),Zn=Symbol.for("react.fragment"),cm=Symbol.for("react.strict_mode"),Tl=Symbol.for("react.profiler"),Ho=Symbol.for("react.provider"),Uo=Symbol.for("react.context"),um=Symbol.for("react.forward_ref"),sl=Symbol.for("react.suspense"),cl=Symbol.for("react.suspense_list"),pm=Symbol.for("react.memo"),mn=Symbol.for("react.lazy"),Vo=Symbol.for("react.offscreen"),gi=Symbol.iterator;function yr(e){return e===null||typeof e!="object"?null:(e=gi&&e[gi]||e["@@iterator"],typeof e=="function"?e:null)}var Z=Object.assign,La;function jr(e){if(La===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);La=n&&n[1]||""}return`
`+La+e}var Fa=!1;function Na(e,n){if(!e||Fa)return"";Fa=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(g){var t=g}Reflect.construct(e,[],n)}else{try{n.call()}catch(g){t=g}e.call(n.prototype)}else{try{throw Error()}catch(g){t=g}e()}}catch(g){if(g&&t&&typeof g.stack=="string"){for(var a=g.stack.split(`
`),l=t.stack.split(`
`),m=a.length-1,i=l.length-1;1<=m&&0<=i&&a[m]!==l[i];)i--;for(;1<=m&&0<=i;m--,i--)if(a[m]!==l[i]){if(m!==1||i!==1)do if(m--,i--,0>i||a[m]!==l[i]){var o=`
`+a[m].replace(" at new "," at ");return e.displayName&&o.includes("<anonymous>")&&(o=o.replace("<anonymous>",e.displayName)),o}while(1<=m&&0<=i);break}}}finally{Fa=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?jr(e):""}function jb(e){switch(e.tag){case 5:return jr(e.type);case 16:return jr("Lazy");case 13:return jr("Suspense");case 19:return jr("SuspenseList");case 0:case 2:case 15:return e=Na(e.type,!1),e;case 11:return e=Na(e.type.render,!1),e;case 1:return e=Na(e.type,!0),e;default:return""}}function ul(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Zn:return"Fragment";case Kn:return"Portal";case Tl:return"Profiler";case cm:return"StrictMode";case sl:return"Suspense";case cl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Uo:return(e.displayName||"Context")+".Consumer";case Ho:return(e._context.displayName||"Context")+".Provider";case um:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case pm:return n=e.displayName||null,n!==null?n:ul(e.type)||"Memo";case mn:n=e._payload,e=e._init;try{return ul(e(n))}catch{}}return null}function Mb(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ul(n);case 8:return n===cm?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Sn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Xo(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Pb(e){var n=Xo(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),t=""+e[n];if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var a=r.get,l=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return a.call(this)},set:function(m){t=""+m,l.call(this,m)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return t},setValue:function(m){t=""+m},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ct(e){e._valueTracker||(e._valueTracker=Pb(e))}function Ko(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),t="";return e&&(t=Xo(e)?e.checked?"true":"false":e.value),e=t,e!==r?(n.setValue(e),!0):!1}function Kt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function pl(e,n){var r=n.checked;return Z({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function bi(e,n){var r=n.defaultValue==null?"":n.defaultValue,t=n.checked!=null?n.checked:n.defaultChecked;r=Sn(n.value!=null?n.value:r),e._wrapperState={initialChecked:t,initialValue:r,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Zo(e,n){n=n.checked,n!=null&&sm(e,"checked",n,!1)}function Al(e,n){Zo(e,n);var r=Sn(n.value),t=n.type;if(r!=null)t==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(t==="submit"||t==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?dl(e,n.type,r):n.hasOwnProperty("defaultValue")&&dl(e,n.type,Sn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Ti(e,n,r){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var t=n.type;if(!(t!=="submit"&&t!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,r||n===e.value||(e.value=n),e.defaultValue=n}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function dl(e,n,r){(n!=="number"||Kt(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Mr=Array.isArray;function ar(e,n,r,t){if(e=e.options,n){n={};for(var a=0;a<r.length;a++)n["$"+r[a]]=!0;for(r=0;r<e.length;r++)a=n.hasOwnProperty("$"+e[r].value),e[r].selected!==a&&(e[r].selected=a),a&&t&&(e[r].defaultSelected=!0)}else{for(r=""+Sn(r),n=null,a=0;a<e.length;a++){if(e[a].value===r){e[a].selected=!0,t&&(e[a].defaultSelected=!0);return}n!==null||e[a].disabled||(n=e[a])}n!==null&&(n.selected=!0)}}function Cl(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(v(91));return Z({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function si(e,n){var r=n.value;if(r==null){if(r=n.children,n=n.defaultValue,r!=null){if(n!=null)throw Error(v(92));if(Mr(r)){if(1<r.length)throw Error(v(93));r=r[0]}n=r}n==null&&(n=""),r=n}e._wrapperState={initialValue:Sn(r)}}function Wo(e,n){var r=Sn(n.value),t=Sn(n.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),n.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),t!=null&&(e.defaultValue=""+t)}function ci(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function $o(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Dl(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?$o(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Dt,qo=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,r,t,a){MSApp.execUnsafeLocalFunction(function(){return e(n,r,t,a)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Dt=Dt||document.createElement("div"),Dt.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Dt.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Vr(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var Rr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},kb=["Webkit","ms","Moz","O"];Object.keys(Rr).forEach(function(e){kb.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Rr[n]=Rr[e]})});function Qo(e,n,r){return n==null||typeof n=="boolean"||n===""?"":r||typeof n!="number"||n===0||Rr.hasOwnProperty(e)&&Rr[e]?(""+n).trim():n+"px"}function Yo(e,n){e=e.style;for(var r in n)if(n.hasOwnProperty(r)){var t=r.indexOf("--")===0,a=Qo(r,n[r],t);r==="float"&&(r="cssFloat"),t?e.setProperty(r,a):e[r]=a}}var wb=Z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function fl(e,n){if(n){if(wb[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(v(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(v(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(v(61))}if(n.style!=null&&typeof n.style!="object")throw Error(v(62))}}function yl(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hl=null;function Am(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sl=null,lr=null,mr=null;function ui(e){if(e=Tt(e)){if(typeof Sl!="function")throw Error(v(280));var n=e.stateNode;n&&(n=ha(n),Sl(e.stateNode,e.type,n))}}function Jo(e){lr?mr?mr.push(e):mr=[e]:lr=e}function eg(){if(lr){var e=lr,n=mr;if(mr=lr=null,ui(e),n)for(e=0;e<n.length;e++)ui(n[e])}}function ng(e,n){return e(n)}function rg(){}var Ga=!1;function tg(e,n,r){if(Ga)return e(n,r);Ga=!0;try{return ng(e,n,r)}finally{Ga=!1,(lr!==null||mr!==null)&&(rg(),eg())}}function Xr(e,n){var r=e.stateNode;if(r===null)return null;var t=ha(r);if(t===null)return null;r=t[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(t=!t.disabled)||(e=e.type,t=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!t;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(v(231,n,typeof r));return r}var vl=!1;if(en)try{var hr={};Object.defineProperty(hr,"passive",{get:function(){vl=!0}}),window.addEventListener("test",hr,hr),window.removeEventListener("test",hr,hr)}catch{vl=!1}function Rb(e,n,r,t,a,l,m,i,o){var g=Array.prototype.slice.call(arguments,3);try{n.apply(r,g)}catch(A){this.onError(A)}}var Er=!1,Zt=null,Wt=!1,zl=null,Eb={onError:function(e){Er=!0,Zt=e}};function Lb(e,n,r,t,a,l,m,i,o){Er=!1,Zt=null,Rb.apply(Eb,arguments)}function Fb(e,n,r,t,a,l,m,i,o){if(Lb.apply(this,arguments),Er){if(Er){var g=Zt;Er=!1,Zt=null}else throw Error(v(198));Wt||(Wt=!0,zl=g)}}function Hn(e){var n=e,r=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(r=n.return),e=n.return;while(e)}return n.tag===3?r:null}function ag(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function pi(e){if(Hn(e)!==e)throw Error(v(188))}function Nb(e){var n=e.alternate;if(!n){if(n=Hn(e),n===null)throw Error(v(188));return n!==e?null:e}for(var r=e,t=n;;){var a=r.return;if(a===null)break;var l=a.alternate;if(l===null){if(t=a.return,t!==null){r=t;continue}break}if(a.child===l.child){for(l=a.child;l;){if(l===r)return pi(a),e;if(l===t)return pi(a),n;l=l.sibling}throw Error(v(188))}if(r.return!==t.return)r=a,t=l;else{for(var m=!1,i=a.child;i;){if(i===r){m=!0,r=a,t=l;break}if(i===t){m=!0,t=a,r=l;break}i=i.sibling}if(!m){for(i=l.child;i;){if(i===r){m=!0,r=l,t=a;break}if(i===t){m=!0,t=l,r=a;break}i=i.sibling}if(!m)throw Error(v(189))}}if(r.alternate!==t)throw Error(v(190))}if(r.tag!==3)throw Error(v(188));return r.stateNode.current===r?e:n}function lg(e){return e=Nb(e),e!==null?mg(e):null}function mg(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=mg(e);if(n!==null)return n;e=e.sibling}return null}var ig=Be.unstable_scheduleCallback,Ai=Be.unstable_cancelCallback,Gb=Be.unstable_shouldYield,Ob=Be.unstable_requestPaint,$=Be.unstable_now,_b=Be.unstable_getCurrentPriorityLevel,dm=Be.unstable_ImmediatePriority,og=Be.unstable_UserBlockingPriority,$t=Be.unstable_NormalPriority,Hb=Be.unstable_LowPriority,gg=Be.unstable_IdlePriority,Ca=null,Ze=null;function Ub(e){if(Ze&&typeof Ze.onCommitFiberRoot=="function")try{Ze.onCommitFiberRoot(Ca,e,void 0,(e.current.flags&128)===128)}catch{}}var _e=Math.clz32?Math.clz32:Kb,Vb=Math.log,Xb=Math.LN2;function Kb(e){return e>>>=0,e===0?32:31-(Vb(e)/Xb|0)|0}var ft=64,yt=4194304;function Pr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function qt(e,n){var r=e.pendingLanes;if(r===0)return 0;var t=0,a=e.suspendedLanes,l=e.pingedLanes,m=r&268435455;if(m!==0){var i=m&~a;i!==0?t=Pr(i):(l&=m,l!==0&&(t=Pr(l)))}else m=r&~a,m!==0?t=Pr(m):l!==0&&(t=Pr(l));if(t===0)return 0;if(n!==0&&n!==t&&!(n&a)&&(a=t&-t,l=n&-n,a>=l||a===16&&(l&4194240)!==0))return n;if(t&4&&(t|=r&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=t;0<n;)r=31-_e(n),a=1<<r,t|=e[r],n&=~a;return t}function Zb(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wb(e,n){for(var r=e.suspendedLanes,t=e.pingedLanes,a=e.expirationTimes,l=e.pendingLanes;0<l;){var m=31-_e(l),i=1<<m,o=a[m];o===-1?(!(i&r)||i&t)&&(a[m]=Zb(i,n)):o<=n&&(e.expiredLanes|=i),l&=~i}}function xl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function bg(){var e=ft;return ft<<=1,!(ft&4194240)&&(ft=64),e}function Oa(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function gt(e,n,r){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-_e(n),e[n]=r}function $b(e,n){var r=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var t=e.eventTimes;for(e=e.expirationTimes;0<r;){var a=31-_e(r),l=1<<a;n[a]=0,t[a]=-1,e[a]=-1,r&=~l}}function Cm(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var t=31-_e(r),a=1<<t;a&n|e[t]&n&&(e[t]|=n),r&=~a}}var G=0;function Tg(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var sg,Dm,cg,ug,pg,Bl=!1,ht=[],un=null,pn=null,An=null,Kr=new Map,Zr=new Map,gn=[],qb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function di(e,n){switch(e){case"focusin":case"focusout":un=null;break;case"dragenter":case"dragleave":pn=null;break;case"mouseover":case"mouseout":An=null;break;case"pointerover":case"pointerout":Kr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zr.delete(n.pointerId)}}function Sr(e,n,r,t,a,l){return e===null||e.nativeEvent!==l?(e={blockedOn:n,domEventName:r,eventSystemFlags:t,nativeEvent:l,targetContainers:[a]},n!==null&&(n=Tt(n),n!==null&&Dm(n)),e):(e.eventSystemFlags|=t,n=e.targetContainers,a!==null&&n.indexOf(a)===-1&&n.push(a),e)}function Qb(e,n,r,t,a){switch(n){case"focusin":return un=Sr(un,e,n,r,t,a),!0;case"dragenter":return pn=Sr(pn,e,n,r,t,a),!0;case"mouseover":return An=Sr(An,e,n,r,t,a),!0;case"pointerover":var l=a.pointerId;return Kr.set(l,Sr(Kr.get(l)||null,e,n,r,t,a)),!0;case"gotpointercapture":return l=a.pointerId,Zr.set(l,Sr(Zr.get(l)||null,e,n,r,t,a)),!0}return!1}function Ag(e){var n=Pn(e.target);if(n!==null){var r=Hn(n);if(r!==null){if(n=r.tag,n===13){if(n=ag(r),n!==null){e.blockedOn=n,pg(e.priority,function(){cg(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Lt(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=Il(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var t=new r.constructor(r.type,r);hl=t,r.target.dispatchEvent(t),hl=null}else return n=Tt(r),n!==null&&Dm(n),e.blockedOn=r,!1;n.shift()}return!0}function Ci(e,n,r){Lt(e)&&r.delete(n)}function Yb(){Bl=!1,un!==null&&Lt(un)&&(un=null),pn!==null&&Lt(pn)&&(pn=null),An!==null&&Lt(An)&&(An=null),Kr.forEach(Ci),Zr.forEach(Ci)}function vr(e,n){e.blockedOn===n&&(e.blockedOn=null,Bl||(Bl=!0,Be.unstable_scheduleCallback(Be.unstable_NormalPriority,Yb)))}function Wr(e){function n(a){return vr(a,e)}if(0<ht.length){vr(ht[0],e);for(var r=1;r<ht.length;r++){var t=ht[r];t.blockedOn===e&&(t.blockedOn=null)}}for(un!==null&&vr(un,e),pn!==null&&vr(pn,e),An!==null&&vr(An,e),Kr.forEach(n),Zr.forEach(n),r=0;r<gn.length;r++)t=gn[r],t.blockedOn===e&&(t.blockedOn=null);for(;0<gn.length&&(r=gn[0],r.blockedOn===null);)Ag(r),r.blockedOn===null&&gn.shift()}var ir=an.ReactCurrentBatchConfig,Qt=!0;function Jb(e,n,r,t){var a=G,l=ir.transition;ir.transition=null;try{G=1,fm(e,n,r,t)}finally{G=a,ir.transition=l}}function eT(e,n,r,t){var a=G,l=ir.transition;ir.transition=null;try{G=4,fm(e,n,r,t)}finally{G=a,ir.transition=l}}function fm(e,n,r,t){if(Qt){var a=Il(e,n,r,t);if(a===null)qa(e,n,t,Yt,r),di(e,t);else if(Qb(a,e,n,r,t))t.stopPropagation();else if(di(e,t),n&4&&-1<qb.indexOf(e)){for(;a!==null;){var l=Tt(a);if(l!==null&&sg(l),l=Il(e,n,r,t),l===null&&qa(e,n,t,Yt,r),l===a)break;a=l}a!==null&&t.stopPropagation()}else qa(e,n,t,null,r)}}var Yt=null;function Il(e,n,r,t){if(Yt=null,e=Am(t),e=Pn(e),e!==null)if(n=Hn(e),n===null)e=null;else if(r=n.tag,r===13){if(e=ag(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Yt=e,null}function dg(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(_b()){case dm:return 1;case og:return 4;case $t:case Hb:return 16;case gg:return 536870912;default:return 16}default:return 16}}var Tn=null,ym=null,Ft=null;function Cg(){if(Ft)return Ft;var e,n=ym,r=n.length,t,a="value"in Tn?Tn.value:Tn.textContent,l=a.length;for(e=0;e<r&&n[e]===a[e];e++);var m=r-e;for(t=1;t<=m&&n[r-t]===a[l-t];t++);return Ft=a.slice(e,1<t?1-t:void 0)}function Nt(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function St(){return!0}function Di(){return!1}function je(e){function n(r,t,a,l,m){this._reactName=r,this._targetInst=a,this.type=t,this.nativeEvent=l,this.target=m,this.currentTarget=null;for(var i in e)e.hasOwnProperty(i)&&(r=e[i],this[i]=r?r(l):l[i]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?St:Di,this.isPropagationStopped=Di,this}return Z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=St)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=St)},persist:function(){},isPersistent:St}),n}var Cr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hm=je(Cr),bt=Z({},Cr,{view:0,detail:0}),nT=je(bt),_a,Ha,zr,Da=Z({},bt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==zr&&(zr&&e.type==="mousemove"?(_a=e.screenX-zr.screenX,Ha=e.screenY-zr.screenY):Ha=_a=0,zr=e),_a)},movementY:function(e){return"movementY"in e?e.movementY:Ha}}),fi=je(Da),rT=Z({},Da,{dataTransfer:0}),tT=je(rT),aT=Z({},bt,{relatedTarget:0}),Ua=je(aT),lT=Z({},Cr,{animationName:0,elapsedTime:0,pseudoElement:0}),mT=je(lT),iT=Z({},Cr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),oT=je(iT),gT=Z({},Cr,{data:0}),yi=je(gT),bT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},TT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},sT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cT(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=sT[e])?!!n[e]:!1}function Sm(){return cT}var uT=Z({},bt,{key:function(e){if(e.key){var n=bT[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Nt(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?TT[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sm,charCode:function(e){return e.type==="keypress"?Nt(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Nt(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),pT=je(uT),AT=Z({},Da,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hi=je(AT),dT=Z({},bt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sm}),CT=je(dT),DT=Z({},Cr,{propertyName:0,elapsedTime:0,pseudoElement:0}),fT=je(DT),yT=Z({},Da,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),hT=je(yT),ST=[9,13,27,32],vm=en&&"CompositionEvent"in window,Lr=null;en&&"documentMode"in document&&(Lr=document.documentMode);var vT=en&&"TextEvent"in window&&!Lr,Dg=en&&(!vm||Lr&&8<Lr&&11>=Lr),Si=" ",vi=!1;function fg(e,n){switch(e){case"keyup":return ST.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Wn=!1;function zT(e,n){switch(e){case"compositionend":return yg(n);case"keypress":return n.which!==32?null:(vi=!0,Si);case"textInput":return e=n.data,e===Si&&vi?null:e;default:return null}}function xT(e,n){if(Wn)return e==="compositionend"||!vm&&fg(e,n)?(e=Cg(),Ft=ym=Tn=null,Wn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Dg&&n.locale!=="ko"?null:n.data;default:return null}}var BT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zi(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!BT[e.type]:n==="textarea"}function hg(e,n,r,t){Jo(t),n=Jt(n,"onChange"),0<n.length&&(r=new hm("onChange","change",null,r,t),e.push({event:r,listeners:n}))}var Fr=null,$r=null;function IT(e){wg(e,0)}function fa(e){var n=Qn(e);if(Ko(n))return e}function jT(e,n){if(e==="change")return n}var Sg=!1;if(en){var Va;if(en){var Xa="oninput"in document;if(!Xa){var xi=document.createElement("div");xi.setAttribute("oninput","return;"),Xa=typeof xi.oninput=="function"}Va=Xa}else Va=!1;Sg=Va&&(!document.documentMode||9<document.documentMode)}function Bi(){Fr&&(Fr.detachEvent("onpropertychange",vg),$r=Fr=null)}function vg(e){if(e.propertyName==="value"&&fa($r)){var n=[];hg(n,$r,e,Am(e)),tg(IT,n)}}function MT(e,n,r){e==="focusin"?(Bi(),Fr=n,$r=r,Fr.attachEvent("onpropertychange",vg)):e==="focusout"&&Bi()}function PT(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return fa($r)}function kT(e,n){if(e==="click")return fa(n)}function wT(e,n){if(e==="input"||e==="change")return fa(n)}function RT(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ue=typeof Object.is=="function"?Object.is:RT;function qr(e,n){if(Ue(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var r=Object.keys(e),t=Object.keys(n);if(r.length!==t.length)return!1;for(t=0;t<r.length;t++){var a=r[t];if(!bl.call(n,a)||!Ue(e[a],n[a]))return!1}return!0}function Ii(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ji(e,n){var r=Ii(e);e=0;for(var t;r;){if(r.nodeType===3){if(t=e+r.textContent.length,e<=n&&t>=n)return{node:r,offset:n-e};e=t}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Ii(r)}}function zg(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?zg(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function xg(){for(var e=window,n=Kt();n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)e=n.contentWindow;else break;n=Kt(e.document)}return n}function zm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function ET(e){var n=xg(),r=e.focusedElem,t=e.selectionRange;if(n!==r&&r&&r.ownerDocument&&zg(r.ownerDocument.documentElement,r)){if(t!==null&&zm(r)){if(n=t.start,e=t.end,e===void 0&&(e=n),"selectionStart"in r)r.selectionStart=n,r.selectionEnd=Math.min(e,r.value.length);else if(e=(n=r.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var a=r.textContent.length,l=Math.min(t.start,a);t=t.end===void 0?l:Math.min(t.end,a),!e.extend&&l>t&&(a=t,t=l,l=a),a=ji(r,l);var m=ji(r,t);a&&m&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==m.node||e.focusOffset!==m.offset)&&(n=n.createRange(),n.setStart(a.node,a.offset),e.removeAllRanges(),l>t?(e.addRange(n),e.extend(m.node,m.offset)):(n.setEnd(m.node,m.offset),e.addRange(n)))}}for(n=[],e=r;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<n.length;r++)e=n[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var LT=en&&"documentMode"in document&&11>=document.documentMode,$n=null,jl=null,Nr=null,Ml=!1;function Mi(e,n,r){var t=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Ml||$n==null||$n!==Kt(t)||(t=$n,"selectionStart"in t&&zm(t)?t={start:t.selectionStart,end:t.selectionEnd}:(t=(t.ownerDocument&&t.ownerDocument.defaultView||window).getSelection(),t={anchorNode:t.anchorNode,anchorOffset:t.anchorOffset,focusNode:t.focusNode,focusOffset:t.focusOffset}),Nr&&qr(Nr,t)||(Nr=t,t=Jt(jl,"onSelect"),0<t.length&&(n=new hm("onSelect","select",null,n,r),e.push({event:n,listeners:t}),n.target=$n)))}function vt(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r["Webkit"+e]="webkit"+n,r["Moz"+e]="moz"+n,r}var qn={animationend:vt("Animation","AnimationEnd"),animationiteration:vt("Animation","AnimationIteration"),animationstart:vt("Animation","AnimationStart"),transitionend:vt("Transition","TransitionEnd")},Ka={},Bg={};en&&(Bg=document.createElement("div").style,"AnimationEvent"in window||(delete qn.animationend.animation,delete qn.animationiteration.animation,delete qn.animationstart.animation),"TransitionEvent"in window||delete qn.transitionend.transition);function ya(e){if(Ka[e])return Ka[e];if(!qn[e])return e;var n=qn[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in Bg)return Ka[e]=n[r];return e}var Ig=ya("animationend"),jg=ya("animationiteration"),Mg=ya("animationstart"),Pg=ya("transitionend"),kg=new Map,Pi="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function zn(e,n){kg.set(e,n),_n(n,[e])}for(var Za=0;Za<Pi.length;Za++){var Wa=Pi[Za],FT=Wa.toLowerCase(),NT=Wa[0].toUpperCase()+Wa.slice(1);zn(FT,"on"+NT)}zn(Ig,"onAnimationEnd");zn(jg,"onAnimationIteration");zn(Mg,"onAnimationStart");zn("dblclick","onDoubleClick");zn("focusin","onFocus");zn("focusout","onBlur");zn(Pg,"onTransitionEnd");br("onMouseEnter",["mouseout","mouseover"]);br("onMouseLeave",["mouseout","mouseover"]);br("onPointerEnter",["pointerout","pointerover"]);br("onPointerLeave",["pointerout","pointerover"]);_n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_n("onBeforeInput",["compositionend","keypress","textInput","paste"]);_n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var kr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),GT=new Set("cancel close invalid load scroll toggle".split(" ").concat(kr));function ki(e,n,r){var t=e.type||"unknown-event";e.currentTarget=r,Fb(t,n,void 0,e),e.currentTarget=null}function wg(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var t=e[r],a=t.event;t=t.listeners;e:{var l=void 0;if(n)for(var m=t.length-1;0<=m;m--){var i=t[m],o=i.instance,g=i.currentTarget;if(i=i.listener,o!==l&&a.isPropagationStopped())break e;ki(a,i,g),l=o}else for(m=0;m<t.length;m++){if(i=t[m],o=i.instance,g=i.currentTarget,i=i.listener,o!==l&&a.isPropagationStopped())break e;ki(a,i,g),l=o}}}if(Wt)throw e=zl,Wt=!1,zl=null,e}function _(e,n){var r=n[El];r===void 0&&(r=n[El]=new Set);var t=e+"__bubble";r.has(t)||(Rg(n,e,2,!1),r.add(t))}function $a(e,n,r){var t=0;n&&(t|=4),Rg(r,e,t,n)}var zt="_reactListening"+Math.random().toString(36).slice(2);function Qr(e){if(!e[zt]){e[zt]=!0,_o.forEach(function(r){r!=="selectionchange"&&(GT.has(r)||$a(r,!1,e),$a(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[zt]||(n[zt]=!0,$a("selectionchange",!1,n))}}function Rg(e,n,r,t){switch(dg(n)){case 1:var a=Jb;break;case 4:a=eT;break;default:a=fm}r=a.bind(null,n,r,e),a=void 0,!vl||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(a=!0),t?a!==void 0?e.addEventListener(n,r,{capture:!0,passive:a}):e.addEventListener(n,r,!0):a!==void 0?e.addEventListener(n,r,{passive:a}):e.addEventListener(n,r,!1)}function qa(e,n,r,t,a){var l=t;if(!(n&1)&&!(n&2)&&t!==null)e:for(;;){if(t===null)return;var m=t.tag;if(m===3||m===4){var i=t.stateNode.containerInfo;if(i===a||i.nodeType===8&&i.parentNode===a)break;if(m===4)for(m=t.return;m!==null;){var o=m.tag;if((o===3||o===4)&&(o=m.stateNode.containerInfo,o===a||o.nodeType===8&&o.parentNode===a))return;m=m.return}for(;i!==null;){if(m=Pn(i),m===null)return;if(o=m.tag,o===5||o===6){t=l=m;continue e}i=i.parentNode}}t=t.return}tg(function(){var g=l,A=Am(r),u=[];e:{var p=kg.get(e);if(p!==void 0){var f=hm,y=e;switch(e){case"keypress":if(Nt(r)===0)break e;case"keydown":case"keyup":f=pT;break;case"focusin":y="focus",f=Ua;break;case"focusout":y="blur",f=Ua;break;case"beforeblur":case"afterblur":f=Ua;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=fi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=tT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=CT;break;case Ig:case jg:case Mg:f=mT;break;case Pg:f=fT;break;case"scroll":f=nT;break;case"wheel":f=hT;break;case"copy":case"cut":case"paste":f=oT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=hi}var d=(n&4)!==0,C=!d&&e==="scroll",s=d?p!==null?p+"Capture":null:p;d=[];for(var b=g,c;b!==null;){c=b;var D=c.stateNode;if(c.tag===5&&D!==null&&(c=D,s!==null&&(D=Xr(b,s),D!=null&&d.push(Yr(b,D,c)))),C)break;b=b.return}0<d.length&&(p=new f(p,y,null,r,A),u.push({event:p,listeners:d}))}}if(!(n&7)){e:{if(p=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",p&&r!==hl&&(y=r.relatedTarget||r.fromElement)&&(Pn(y)||y[nn]))break e;if((f||p)&&(p=A.window===A?A:(p=A.ownerDocument)?p.defaultView||p.parentWindow:window,f?(y=r.relatedTarget||r.toElement,f=g,y=y?Pn(y):null,y!==null&&(C=Hn(y),y!==C||y.tag!==5&&y.tag!==6)&&(y=null)):(f=null,y=g),f!==y)){if(d=fi,D="onMouseLeave",s="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(d=hi,D="onPointerLeave",s="onPointerEnter",b="pointer"),C=f==null?p:Qn(f),c=y==null?p:Qn(y),p=new d(D,b+"leave",f,r,A),p.target=C,p.relatedTarget=c,D=null,Pn(A)===g&&(d=new d(s,b+"enter",y,r,A),d.target=c,d.relatedTarget=C,D=d),C=D,f&&y)n:{for(d=f,s=y,b=0,c=d;c;c=Xn(c))b++;for(c=0,D=s;D;D=Xn(D))c++;for(;0<b-c;)d=Xn(d),b--;for(;0<c-b;)s=Xn(s),c--;for(;b--;){if(d===s||s!==null&&d===s.alternate)break n;d=Xn(d),s=Xn(s)}d=null}else d=null;f!==null&&wi(u,p,f,d,!1),y!==null&&C!==null&&wi(u,C,y,d,!0)}}e:{if(p=g?Qn(g):window,f=p.nodeName&&p.nodeName.toLowerCase(),f==="select"||f==="input"&&p.type==="file")var z=jT;else if(zi(p))if(Sg)z=wT;else{z=PT;var S=MT}else(f=p.nodeName)&&f.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(z=kT);if(z&&(z=z(e,g))){hg(u,z,r,A);break e}S&&S(e,p,g),e==="focusout"&&(S=p._wrapperState)&&S.controlled&&p.type==="number"&&dl(p,"number",p.value)}switch(S=g?Qn(g):window,e){case"focusin":(zi(S)||S.contentEditable==="true")&&($n=S,jl=g,Nr=null);break;case"focusout":Nr=jl=$n=null;break;case"mousedown":Ml=!0;break;case"contextmenu":case"mouseup":case"dragend":Ml=!1,Mi(u,r,A);break;case"selectionchange":if(LT)break;case"keydown":case"keyup":Mi(u,r,A)}var x;if(vm)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else Wn?fg(e,r)&&(I="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(I="onCompositionStart");I&&(Dg&&r.locale!=="ko"&&(Wn||I!=="onCompositionStart"?I==="onCompositionEnd"&&Wn&&(x=Cg()):(Tn=A,ym="value"in Tn?Tn.value:Tn.textContent,Wn=!0)),S=Jt(g,I),0<S.length&&(I=new yi(I,e,null,r,A),u.push({event:I,listeners:S}),x?I.data=x:(x=yg(r),x!==null&&(I.data=x)))),(x=vT?zT(e,r):xT(e,r))&&(g=Jt(g,"onBeforeInput"),0<g.length&&(A=new yi("onBeforeInput","beforeinput",null,r,A),u.push({event:A,listeners:g}),A.data=x))}wg(u,n)})}function Yr(e,n,r){return{instance:e,listener:n,currentTarget:r}}function Jt(e,n){for(var r=n+"Capture",t=[];e!==null;){var a=e,l=a.stateNode;a.tag===5&&l!==null&&(a=l,l=Xr(e,r),l!=null&&t.unshift(Yr(e,l,a)),l=Xr(e,n),l!=null&&t.push(Yr(e,l,a))),e=e.return}return t}function Xn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function wi(e,n,r,t,a){for(var l=n._reactName,m=[];r!==null&&r!==t;){var i=r,o=i.alternate,g=i.stateNode;if(o!==null&&o===t)break;i.tag===5&&g!==null&&(i=g,a?(o=Xr(r,l),o!=null&&m.unshift(Yr(r,o,i))):a||(o=Xr(r,l),o!=null&&m.push(Yr(r,o,i)))),r=r.return}m.length!==0&&e.push({event:n,listeners:m})}var OT=/\r\n?/g,_T=/\u0000|\uFFFD/g;function Ri(e){return(typeof e=="string"?e:""+e).replace(OT,`
`).replace(_T,"")}function xt(e,n,r){if(n=Ri(n),Ri(e)!==n&&r)throw Error(v(425))}function ea(){}var Pl=null,kl=null;function wl(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Rl=typeof setTimeout=="function"?setTimeout:void 0,HT=typeof clearTimeout=="function"?clearTimeout:void 0,Ei=typeof Promise=="function"?Promise:void 0,UT=typeof queueMicrotask=="function"?queueMicrotask:typeof Ei<"u"?function(e){return Ei.resolve(null).then(e).catch(VT)}:Rl;function VT(e){setTimeout(function(){throw e})}function Qa(e,n){var r=n,t=0;do{var a=r.nextSibling;if(e.removeChild(r),a&&a.nodeType===8)if(r=a.data,r==="/$"){if(t===0){e.removeChild(a),Wr(n);return}t--}else r!=="$"&&r!=="$?"&&r!=="$!"||t++;r=a}while(r);Wr(n)}function dn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function Li(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(n===0)return e;n--}else r==="/$"&&n++}e=e.previousSibling}return null}var Dr=Math.random().toString(36).slice(2),Ke="__reactFiber$"+Dr,Jr="__reactProps$"+Dr,nn="__reactContainer$"+Dr,El="__reactEvents$"+Dr,XT="__reactListeners$"+Dr,KT="__reactHandles$"+Dr;function Pn(e){var n=e[Ke];if(n)return n;for(var r=e.parentNode;r;){if(n=r[nn]||r[Ke]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=Li(e);e!==null;){if(r=e[Ke])return r;e=Li(e)}return n}e=r,r=e.parentNode}return null}function Tt(e){return e=e[Ke]||e[nn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Qn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(v(33))}function ha(e){return e[Jr]||null}var Ll=[],Yn=-1;function xn(e){return{current:e}}function H(e){0>Yn||(e.current=Ll[Yn],Ll[Yn]=null,Yn--)}function O(e,n){Yn++,Ll[Yn]=e.current,e.current=n}var vn={},ce=xn(vn),ye=xn(!1),Ln=vn;function Tr(e,n){var r=e.type.contextTypes;if(!r)return vn;var t=e.stateNode;if(t&&t.__reactInternalMemoizedUnmaskedChildContext===n)return t.__reactInternalMemoizedMaskedChildContext;var a={},l;for(l in r)a[l]=n[l];return t&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=a),a}function he(e){return e=e.childContextTypes,e!=null}function na(){H(ye),H(ce)}function Fi(e,n,r){if(ce.current!==vn)throw Error(v(168));O(ce,n),O(ye,r)}function Eg(e,n,r){var t=e.stateNode;if(n=n.childContextTypes,typeof t.getChildContext!="function")return r;t=t.getChildContext();for(var a in t)if(!(a in n))throw Error(v(108,Mb(e)||"Unknown",a));return Z({},r,t)}function ra(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||vn,Ln=ce.current,O(ce,e),O(ye,ye.current),!0}function Ni(e,n,r){var t=e.stateNode;if(!t)throw Error(v(169));r?(e=Eg(e,n,Ln),t.__reactInternalMemoizedMergedChildContext=e,H(ye),H(ce),O(ce,e)):H(ye),O(ye,r)}var qe=null,Sa=!1,Ya=!1;function Lg(e){qe===null?qe=[e]:qe.push(e)}function ZT(e){Sa=!0,Lg(e)}function Bn(){if(!Ya&&qe!==null){Ya=!0;var e=0,n=G;try{var r=qe;for(G=1;e<r.length;e++){var t=r[e];do t=t(!0);while(t!==null)}qe=null,Sa=!1}catch(a){throw qe!==null&&(qe=qe.slice(e+1)),ig(dm,Bn),a}finally{G=n,Ya=!1}}return null}var Jn=[],er=0,ta=null,aa=0,Me=[],Pe=0,Fn=null,Qe=1,Ye="";function jn(e,n){Jn[er++]=aa,Jn[er++]=ta,ta=e,aa=n}function Fg(e,n,r){Me[Pe++]=Qe,Me[Pe++]=Ye,Me[Pe++]=Fn,Fn=e;var t=Qe;e=Ye;var a=32-_e(t)-1;t&=~(1<<a),r+=1;var l=32-_e(n)+a;if(30<l){var m=a-a%5;l=(t&(1<<m)-1).toString(32),t>>=m,a-=m,Qe=1<<32-_e(n)+a|r<<a|t,Ye=l+e}else Qe=1<<l|r<<a|t,Ye=e}function xm(e){e.return!==null&&(jn(e,1),Fg(e,1,0))}function Bm(e){for(;e===ta;)ta=Jn[--er],Jn[er]=null,aa=Jn[--er],Jn[er]=null;for(;e===Fn;)Fn=Me[--Pe],Me[Pe]=null,Ye=Me[--Pe],Me[Pe]=null,Qe=Me[--Pe],Me[Pe]=null}var xe=null,ze=null,V=!1,Oe=null;function Ng(e,n){var r=ke(5,null,null,0);r.elementType="DELETED",r.stateNode=n,r.return=e,n=e.deletions,n===null?(e.deletions=[r],e.flags|=16):n.push(r)}function Gi(e,n){switch(e.tag){case 5:var r=e.type;return n=n.nodeType!==1||r.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,xe=e,ze=dn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,xe=e,ze=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(r=Fn!==null?{id:Qe,overflow:Ye}:null,e.memoizedState={dehydrated:n,treeContext:r,retryLane:1073741824},r=ke(18,null,null,0),r.stateNode=n,r.return=e,e.child=r,xe=e,ze=null,!0):!1;default:return!1}}function Fl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Nl(e){if(V){var n=ze;if(n){var r=n;if(!Gi(e,n)){if(Fl(e))throw Error(v(418));n=dn(r.nextSibling);var t=xe;n&&Gi(e,n)?Ng(t,r):(e.flags=e.flags&-4097|2,V=!1,xe=e)}}else{if(Fl(e))throw Error(v(418));e.flags=e.flags&-4097|2,V=!1,xe=e}}}function Oi(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;xe=e}function Bt(e){if(e!==xe)return!1;if(!V)return Oi(e),V=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!wl(e.type,e.memoizedProps)),n&&(n=ze)){if(Fl(e))throw Gg(),Error(v(418));for(;n;)Ng(e,n),n=dn(n.nextSibling)}if(Oi(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(n===0){ze=dn(e.nextSibling);break e}n--}else r!=="$"&&r!=="$!"&&r!=="$?"||n++}e=e.nextSibling}ze=null}}else ze=xe?dn(e.stateNode.nextSibling):null;return!0}function Gg(){for(var e=ze;e;)e=dn(e.nextSibling)}function sr(){ze=xe=null,V=!1}function Im(e){Oe===null?Oe=[e]:Oe.push(e)}var WT=an.ReactCurrentBatchConfig;function xr(e,n,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(v(309));var t=r.stateNode}if(!t)throw Error(v(147,e));var a=t,l=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===l?n.ref:(n=function(m){var i=a.refs;m===null?delete i[l]:i[l]=m},n._stringRef=l,n)}if(typeof e!="string")throw Error(v(284));if(!r._owner)throw Error(v(290,e))}return e}function It(e,n){throw e=Object.prototype.toString.call(n),Error(v(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function _i(e){var n=e._init;return n(e._payload)}function Og(e){function n(s,b){if(e){var c=s.deletions;c===null?(s.deletions=[b],s.flags|=16):c.push(b)}}function r(s,b){if(!e)return null;for(;b!==null;)n(s,b),b=b.sibling;return null}function t(s,b){for(s=new Map;b!==null;)b.key!==null?s.set(b.key,b):s.set(b.index,b),b=b.sibling;return s}function a(s,b){return s=yn(s,b),s.index=0,s.sibling=null,s}function l(s,b,c){return s.index=c,e?(c=s.alternate,c!==null?(c=c.index,c<b?(s.flags|=2,b):c):(s.flags|=2,b)):(s.flags|=1048576,b)}function m(s){return e&&s.alternate===null&&(s.flags|=2),s}function i(s,b,c,D){return b===null||b.tag!==6?(b=ll(c,s.mode,D),b.return=s,b):(b=a(b,c),b.return=s,b)}function o(s,b,c,D){var z=c.type;return z===Zn?A(s,b,c.props.children,D,c.key):b!==null&&(b.elementType===z||typeof z=="object"&&z!==null&&z.$$typeof===mn&&_i(z)===b.type)?(D=a(b,c.props),D.ref=xr(s,b,c),D.return=s,D):(D=Xt(c.type,c.key,c.props,null,s.mode,D),D.ref=xr(s,b,c),D.return=s,D)}function g(s,b,c,D){return b===null||b.tag!==4||b.stateNode.containerInfo!==c.containerInfo||b.stateNode.implementation!==c.implementation?(b=ml(c,s.mode,D),b.return=s,b):(b=a(b,c.children||[]),b.return=s,b)}function A(s,b,c,D,z){return b===null||b.tag!==7?(b=En(c,s.mode,D,z),b.return=s,b):(b=a(b,c),b.return=s,b)}function u(s,b,c){if(typeof b=="string"&&b!==""||typeof b=="number")return b=ll(""+b,s.mode,c),b.return=s,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case dt:return c=Xt(b.type,b.key,b.props,null,s.mode,c),c.ref=xr(s,null,b),c.return=s,c;case Kn:return b=ml(b,s.mode,c),b.return=s,b;case mn:var D=b._init;return u(s,D(b._payload),c)}if(Mr(b)||yr(b))return b=En(b,s.mode,c,null),b.return=s,b;It(s,b)}return null}function p(s,b,c,D){var z=b!==null?b.key:null;if(typeof c=="string"&&c!==""||typeof c=="number")return z!==null?null:i(s,b,""+c,D);if(typeof c=="object"&&c!==null){switch(c.$$typeof){case dt:return c.key===z?o(s,b,c,D):null;case Kn:return c.key===z?g(s,b,c,D):null;case mn:return z=c._init,p(s,b,z(c._payload),D)}if(Mr(c)||yr(c))return z!==null?null:A(s,b,c,D,null);It(s,c)}return null}function f(s,b,c,D,z){if(typeof D=="string"&&D!==""||typeof D=="number")return s=s.get(c)||null,i(b,s,""+D,z);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case dt:return s=s.get(D.key===null?c:D.key)||null,o(b,s,D,z);case Kn:return s=s.get(D.key===null?c:D.key)||null,g(b,s,D,z);case mn:var S=D._init;return f(s,b,c,S(D._payload),z)}if(Mr(D)||yr(D))return s=s.get(c)||null,A(b,s,D,z,null);It(b,D)}return null}function y(s,b,c,D){for(var z=null,S=null,x=b,I=b=0,N=null;x!==null&&I<c.length;I++){x.index>I?(N=x,x=null):N=x.sibling;var P=p(s,x,c[I],D);if(P===null){x===null&&(x=N);break}e&&x&&P.alternate===null&&n(s,x),b=l(P,b,I),S===null?z=P:S.sibling=P,S=P,x=N}if(I===c.length)return r(s,x),V&&jn(s,I),z;if(x===null){for(;I<c.length;I++)x=u(s,c[I],D),x!==null&&(b=l(x,b,I),S===null?z=x:S.sibling=x,S=x);return V&&jn(s,I),z}for(x=t(s,x);I<c.length;I++)N=f(x,s,I,c[I],D),N!==null&&(e&&N.alternate!==null&&x.delete(N.key===null?I:N.key),b=l(N,b,I),S===null?z=N:S.sibling=N,S=N);return e&&x.forEach(function(J){return n(s,J)}),V&&jn(s,I),z}function d(s,b,c,D){var z=yr(c);if(typeof z!="function")throw Error(v(150));if(c=z.call(c),c==null)throw Error(v(151));for(var S=z=null,x=b,I=b=0,N=null,P=c.next();x!==null&&!P.done;I++,P=c.next()){x.index>I?(N=x,x=null):N=x.sibling;var J=p(s,x,P.value,D);if(J===null){x===null&&(x=N);break}e&&x&&J.alternate===null&&n(s,x),b=l(J,b,I),S===null?z=J:S.sibling=J,S=J,x=N}if(P.done)return r(s,x),V&&jn(s,I),z;if(x===null){for(;!P.done;I++,P=c.next())P=u(s,P.value,D),P!==null&&(b=l(P,b,I),S===null?z=P:S.sibling=P,S=P);return V&&jn(s,I),z}for(x=t(s,x);!P.done;I++,P=c.next())P=f(x,s,I,P.value,D),P!==null&&(e&&P.alternate!==null&&x.delete(P.key===null?I:P.key),b=l(P,b,I),S===null?z=P:S.sibling=P,S=P);return e&&x.forEach(function(Ce){return n(s,Ce)}),V&&jn(s,I),z}function C(s,b,c,D){if(typeof c=="object"&&c!==null&&c.type===Zn&&c.key===null&&(c=c.props.children),typeof c=="object"&&c!==null){switch(c.$$typeof){case dt:e:{for(var z=c.key,S=b;S!==null;){if(S.key===z){if(z=c.type,z===Zn){if(S.tag===7){r(s,S.sibling),b=a(S,c.props.children),b.return=s,s=b;break e}}else if(S.elementType===z||typeof z=="object"&&z!==null&&z.$$typeof===mn&&_i(z)===S.type){r(s,S.sibling),b=a(S,c.props),b.ref=xr(s,S,c),b.return=s,s=b;break e}r(s,S);break}else n(s,S);S=S.sibling}c.type===Zn?(b=En(c.props.children,s.mode,D,c.key),b.return=s,s=b):(D=Xt(c.type,c.key,c.props,null,s.mode,D),D.ref=xr(s,b,c),D.return=s,s=D)}return m(s);case Kn:e:{for(S=c.key;b!==null;){if(b.key===S)if(b.tag===4&&b.stateNode.containerInfo===c.containerInfo&&b.stateNode.implementation===c.implementation){r(s,b.sibling),b=a(b,c.children||[]),b.return=s,s=b;break e}else{r(s,b);break}else n(s,b);b=b.sibling}b=ml(c,s.mode,D),b.return=s,s=b}return m(s);case mn:return S=c._init,C(s,b,S(c._payload),D)}if(Mr(c))return y(s,b,c,D);if(yr(c))return d(s,b,c,D);It(s,c)}return typeof c=="string"&&c!==""||typeof c=="number"?(c=""+c,b!==null&&b.tag===6?(r(s,b.sibling),b=a(b,c),b.return=s,s=b):(r(s,b),b=ll(c,s.mode,D),b.return=s,s=b),m(s)):r(s,b)}return C}var cr=Og(!0),_g=Og(!1),la=xn(null),ma=null,nr=null,jm=null;function Mm(){jm=nr=ma=null}function Pm(e){var n=la.current;H(la),e._currentValue=n}function Gl(e,n,r){for(;e!==null;){var t=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,t!==null&&(t.childLanes|=n)):t!==null&&(t.childLanes&n)!==n&&(t.childLanes|=n),e===r)break;e=e.return}}function or(e,n){ma=e,jm=nr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(fe=!0),e.firstContext=null)}function Re(e){var n=e._currentValue;if(jm!==e)if(e={context:e,memoizedValue:n,next:null},nr===null){if(ma===null)throw Error(v(308));nr=e,ma.dependencies={lanes:0,firstContext:e}}else nr=nr.next=e;return n}var kn=null;function km(e){kn===null?kn=[e]:kn.push(e)}function Hg(e,n,r,t){var a=n.interleaved;return a===null?(r.next=r,km(n)):(r.next=a.next,a.next=r),n.interleaved=r,rn(e,t)}function rn(e,n){e.lanes|=n;var r=e.alternate;for(r!==null&&(r.lanes|=n),r=e,e=e.return;e!==null;)e.childLanes|=n,r=e.alternate,r!==null&&(r.childLanes|=n),r=e,e=e.return;return r.tag===3?r.stateNode:null}var on=!1;function wm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ug(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Je(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Cn(e,n,r){var t=e.updateQueue;if(t===null)return null;if(t=t.shared,F&2){var a=t.pending;return a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n,rn(e,r)}return a=t.interleaved,a===null?(n.next=n,km(t)):(n.next=a.next,a.next=n),t.interleaved=n,rn(e,r)}function Gt(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194240)!==0)){var t=n.lanes;t&=e.pendingLanes,r|=t,n.lanes=r,Cm(e,r)}}function Hi(e,n){var r=e.updateQueue,t=e.alternate;if(t!==null&&(t=t.updateQueue,r===t)){var a=null,l=null;if(r=r.firstBaseUpdate,r!==null){do{var m={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};l===null?a=l=m:l=l.next=m,r=r.next}while(r!==null);l===null?a=l=n:l=l.next=n}else a=l=n;r={baseState:t.baseState,firstBaseUpdate:a,lastBaseUpdate:l,shared:t.shared,effects:t.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}function ia(e,n,r,t){var a=e.updateQueue;on=!1;var l=a.firstBaseUpdate,m=a.lastBaseUpdate,i=a.shared.pending;if(i!==null){a.shared.pending=null;var o=i,g=o.next;o.next=null,m===null?l=g:m.next=g,m=o;var A=e.alternate;A!==null&&(A=A.updateQueue,i=A.lastBaseUpdate,i!==m&&(i===null?A.firstBaseUpdate=g:i.next=g,A.lastBaseUpdate=o))}if(l!==null){var u=a.baseState;m=0,A=g=o=null,i=l;do{var p=i.lane,f=i.eventTime;if((t&p)===p){A!==null&&(A=A.next={eventTime:f,lane:0,tag:i.tag,payload:i.payload,callback:i.callback,next:null});e:{var y=e,d=i;switch(p=n,f=r,d.tag){case 1:if(y=d.payload,typeof y=="function"){u=y.call(f,u,p);break e}u=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=d.payload,p=typeof y=="function"?y.call(f,u,p):y,p==null)break e;u=Z({},u,p);break e;case 2:on=!0}}i.callback!==null&&i.lane!==0&&(e.flags|=64,p=a.effects,p===null?a.effects=[i]:p.push(i))}else f={eventTime:f,lane:p,tag:i.tag,payload:i.payload,callback:i.callback,next:null},A===null?(g=A=f,o=u):A=A.next=f,m|=p;if(i=i.next,i===null){if(i=a.shared.pending,i===null)break;p=i,i=p.next,p.next=null,a.lastBaseUpdate=p,a.shared.pending=null}}while(!0);if(A===null&&(o=u),a.baseState=o,a.firstBaseUpdate=g,a.lastBaseUpdate=A,n=a.shared.interleaved,n!==null){a=n;do m|=a.lane,a=a.next;while(a!==n)}else l===null&&(a.shared.lanes=0);Gn|=m,e.lanes=m,e.memoizedState=u}}function Ui(e,n,r){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var t=e[n],a=t.callback;if(a!==null){if(t.callback=null,t=r,typeof a!="function")throw Error(v(191,a));a.call(t)}}}var st={},We=xn(st),et=xn(st),nt=xn(st);function wn(e){if(e===st)throw Error(v(174));return e}function Rm(e,n){switch(O(nt,n),O(et,e),O(We,st),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Dl(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Dl(n,e)}H(We),O(We,n)}function ur(){H(We),H(et),H(nt)}function Vg(e){wn(nt.current);var n=wn(We.current),r=Dl(n,e.type);n!==r&&(O(et,e),O(We,r))}function Em(e){et.current===e&&(H(We),H(et))}var X=xn(0);function oa(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ja=[];function Lm(){for(var e=0;e<Ja.length;e++)Ja[e]._workInProgressVersionPrimary=null;Ja.length=0}var Ot=an.ReactCurrentDispatcher,el=an.ReactCurrentBatchConfig,Nn=0,K=null,ee=null,te=null,ga=!1,Gr=!1,rt=0,$T=0;function be(){throw Error(v(321))}function Fm(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!Ue(e[r],n[r]))return!1;return!0}function Nm(e,n,r,t,a,l){if(Nn=l,K=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ot.current=e===null||e.memoizedState===null?JT:es,e=r(t,a),Gr){l=0;do{if(Gr=!1,rt=0,25<=l)throw Error(v(301));l+=1,te=ee=null,n.updateQueue=null,Ot.current=ns,e=r(t,a)}while(Gr)}if(Ot.current=ba,n=ee!==null&&ee.next!==null,Nn=0,te=ee=K=null,ga=!1,n)throw Error(v(300));return e}function Gm(){var e=rt!==0;return rt=0,e}function Xe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return te===null?K.memoizedState=te=e:te=te.next=e,te}function Ee(){if(ee===null){var e=K.alternate;e=e!==null?e.memoizedState:null}else e=ee.next;var n=te===null?K.memoizedState:te.next;if(n!==null)te=n,ee=e;else{if(e===null)throw Error(v(310));ee=e,e={memoizedState:ee.memoizedState,baseState:ee.baseState,baseQueue:ee.baseQueue,queue:ee.queue,next:null},te===null?K.memoizedState=te=e:te=te.next=e}return te}function tt(e,n){return typeof n=="function"?n(e):n}function nl(e){var n=Ee(),r=n.queue;if(r===null)throw Error(v(311));r.lastRenderedReducer=e;var t=ee,a=t.baseQueue,l=r.pending;if(l!==null){if(a!==null){var m=a.next;a.next=l.next,l.next=m}t.baseQueue=a=l,r.pending=null}if(a!==null){l=a.next,t=t.baseState;var i=m=null,o=null,g=l;do{var A=g.lane;if((Nn&A)===A)o!==null&&(o=o.next={lane:0,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),t=g.hasEagerState?g.eagerState:e(t,g.action);else{var u={lane:A,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null};o===null?(i=o=u,m=t):o=o.next=u,K.lanes|=A,Gn|=A}g=g.next}while(g!==null&&g!==l);o===null?m=t:o.next=i,Ue(t,n.memoizedState)||(fe=!0),n.memoizedState=t,n.baseState=m,n.baseQueue=o,r.lastRenderedState=t}if(e=r.interleaved,e!==null){a=e;do l=a.lane,K.lanes|=l,Gn|=l,a=a.next;while(a!==e)}else a===null&&(r.lanes=0);return[n.memoizedState,r.dispatch]}function rl(e){var n=Ee(),r=n.queue;if(r===null)throw Error(v(311));r.lastRenderedReducer=e;var t=r.dispatch,a=r.pending,l=n.memoizedState;if(a!==null){r.pending=null;var m=a=a.next;do l=e(l,m.action),m=m.next;while(m!==a);Ue(l,n.memoizedState)||(fe=!0),n.memoizedState=l,n.baseQueue===null&&(n.baseState=l),r.lastRenderedState=l}return[l,t]}function Xg(){}function Kg(e,n){var r=K,t=Ee(),a=n(),l=!Ue(t.memoizedState,a);if(l&&(t.memoizedState=a,fe=!0),t=t.queue,Om($g.bind(null,r,t,e),[e]),t.getSnapshot!==n||l||te!==null&&te.memoizedState.tag&1){if(r.flags|=2048,at(9,Wg.bind(null,r,t,a,n),void 0,null),ae===null)throw Error(v(349));Nn&30||Zg(r,n,a)}return a}function Zg(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=K.updateQueue,n===null?(n={lastEffect:null,stores:null},K.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function Wg(e,n,r,t){n.value=r,n.getSnapshot=t,qg(n)&&Qg(e)}function $g(e,n,r){return r(function(){qg(n)&&Qg(e)})}function qg(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!Ue(e,r)}catch{return!0}}function Qg(e){var n=rn(e,1);n!==null&&He(n,e,1,-1)}function Vi(e){var n=Xe();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:tt,lastRenderedState:e},n.queue=e,e=e.dispatch=YT.bind(null,K,e),[n.memoizedState,e]}function at(e,n,r,t){return e={tag:e,create:n,destroy:r,deps:t,next:null},n=K.updateQueue,n===null?(n={lastEffect:null,stores:null},K.updateQueue=n,n.lastEffect=e.next=e):(r=n.lastEffect,r===null?n.lastEffect=e.next=e:(t=r.next,r.next=e,e.next=t,n.lastEffect=e)),e}function Yg(){return Ee().memoizedState}function _t(e,n,r,t){var a=Xe();K.flags|=e,a.memoizedState=at(1|n,r,void 0,t===void 0?null:t)}function va(e,n,r,t){var a=Ee();t=t===void 0?null:t;var l=void 0;if(ee!==null){var m=ee.memoizedState;if(l=m.destroy,t!==null&&Fm(t,m.deps)){a.memoizedState=at(n,r,l,t);return}}K.flags|=e,a.memoizedState=at(1|n,r,l,t)}function Xi(e,n){return _t(8390656,8,e,n)}function Om(e,n){return va(2048,8,e,n)}function Jg(e,n){return va(4,2,e,n)}function e0(e,n){return va(4,4,e,n)}function n0(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function r0(e,n,r){return r=r!=null?r.concat([e]):null,va(4,4,n0.bind(null,n,e),r)}function _m(){}function t0(e,n){var r=Ee();n=n===void 0?null:n;var t=r.memoizedState;return t!==null&&n!==null&&Fm(n,t[1])?t[0]:(r.memoizedState=[e,n],e)}function a0(e,n){var r=Ee();n=n===void 0?null:n;var t=r.memoizedState;return t!==null&&n!==null&&Fm(n,t[1])?t[0]:(e=e(),r.memoizedState=[e,n],e)}function l0(e,n,r){return Nn&21?(Ue(r,n)||(r=bg(),K.lanes|=r,Gn|=r,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,fe=!0),e.memoizedState=r)}function qT(e,n){var r=G;G=r!==0&&4>r?r:4,e(!0);var t=el.transition;el.transition={};try{e(!1),n()}finally{G=r,el.transition=t}}function m0(){return Ee().memoizedState}function QT(e,n,r){var t=fn(e);if(r={lane:t,action:r,hasEagerState:!1,eagerState:null,next:null},i0(e))o0(n,r);else if(r=Hg(e,n,r,t),r!==null){var a=pe();He(r,e,t,a),g0(r,n,t)}}function YT(e,n,r){var t=fn(e),a={lane:t,action:r,hasEagerState:!1,eagerState:null,next:null};if(i0(e))o0(n,a);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=n.lastRenderedReducer,l!==null))try{var m=n.lastRenderedState,i=l(m,r);if(a.hasEagerState=!0,a.eagerState=i,Ue(i,m)){var o=n.interleaved;o===null?(a.next=a,km(n)):(a.next=o.next,o.next=a),n.interleaved=a;return}}catch{}finally{}r=Hg(e,n,a,t),r!==null&&(a=pe(),He(r,e,t,a),g0(r,n,t))}}function i0(e){var n=e.alternate;return e===K||n!==null&&n===K}function o0(e,n){Gr=ga=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function g0(e,n,r){if(r&4194240){var t=n.lanes;t&=e.pendingLanes,r|=t,n.lanes=r,Cm(e,r)}}var ba={readContext:Re,useCallback:be,useContext:be,useEffect:be,useImperativeHandle:be,useInsertionEffect:be,useLayoutEffect:be,useMemo:be,useReducer:be,useRef:be,useState:be,useDebugValue:be,useDeferredValue:be,useTransition:be,useMutableSource:be,useSyncExternalStore:be,useId:be,unstable_isNewReconciler:!1},JT={readContext:Re,useCallback:function(e,n){return Xe().memoizedState=[e,n===void 0?null:n],e},useContext:Re,useEffect:Xi,useImperativeHandle:function(e,n,r){return r=r!=null?r.concat([e]):null,_t(4194308,4,n0.bind(null,n,e),r)},useLayoutEffect:function(e,n){return _t(4194308,4,e,n)},useInsertionEffect:function(e,n){return _t(4,2,e,n)},useMemo:function(e,n){var r=Xe();return n=n===void 0?null:n,e=e(),r.memoizedState=[e,n],e},useReducer:function(e,n,r){var t=Xe();return n=r!==void 0?r(n):n,t.memoizedState=t.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},t.queue=e,e=e.dispatch=QT.bind(null,K,e),[t.memoizedState,e]},useRef:function(e){var n=Xe();return e={current:e},n.memoizedState=e},useState:Vi,useDebugValue:_m,useDeferredValue:function(e){return Xe().memoizedState=e},useTransition:function(){var e=Vi(!1),n=e[0];return e=qT.bind(null,e[1]),Xe().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,r){var t=K,a=Xe();if(V){if(r===void 0)throw Error(v(407));r=r()}else{if(r=n(),ae===null)throw Error(v(349));Nn&30||Zg(t,n,r)}a.memoizedState=r;var l={value:r,getSnapshot:n};return a.queue=l,Xi($g.bind(null,t,l,e),[e]),t.flags|=2048,at(9,Wg.bind(null,t,l,r,n),void 0,null),r},useId:function(){var e=Xe(),n=ae.identifierPrefix;if(V){var r=Ye,t=Qe;r=(t&~(1<<32-_e(t)-1)).toString(32)+r,n=":"+n+"R"+r,r=rt++,0<r&&(n+="H"+r.toString(32)),n+=":"}else r=$T++,n=":"+n+"r"+r.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},es={readContext:Re,useCallback:t0,useContext:Re,useEffect:Om,useImperativeHandle:r0,useInsertionEffect:Jg,useLayoutEffect:e0,useMemo:a0,useReducer:nl,useRef:Yg,useState:function(){return nl(tt)},useDebugValue:_m,useDeferredValue:function(e){var n=Ee();return l0(n,ee.memoizedState,e)},useTransition:function(){var e=nl(tt)[0],n=Ee().memoizedState;return[e,n]},useMutableSource:Xg,useSyncExternalStore:Kg,useId:m0,unstable_isNewReconciler:!1},ns={readContext:Re,useCallback:t0,useContext:Re,useEffect:Om,useImperativeHandle:r0,useInsertionEffect:Jg,useLayoutEffect:e0,useMemo:a0,useReducer:rl,useRef:Yg,useState:function(){return rl(tt)},useDebugValue:_m,useDeferredValue:function(e){var n=Ee();return ee===null?n.memoizedState=e:l0(n,ee.memoizedState,e)},useTransition:function(){var e=rl(tt)[0],n=Ee().memoizedState;return[e,n]},useMutableSource:Xg,useSyncExternalStore:Kg,useId:m0,unstable_isNewReconciler:!1};function Ne(e,n){if(e&&e.defaultProps){n=Z({},n),e=e.defaultProps;for(var r in e)n[r]===void 0&&(n[r]=e[r]);return n}return n}function Ol(e,n,r,t){n=e.memoizedState,r=r(t,n),r=r==null?n:Z({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var za={isMounted:function(e){return(e=e._reactInternals)?Hn(e)===e:!1},enqueueSetState:function(e,n,r){e=e._reactInternals;var t=pe(),a=fn(e),l=Je(t,a);l.payload=n,r!=null&&(l.callback=r),n=Cn(e,l,a),n!==null&&(He(n,e,a,t),Gt(n,e,a))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var t=pe(),a=fn(e),l=Je(t,a);l.tag=1,l.payload=n,r!=null&&(l.callback=r),n=Cn(e,l,a),n!==null&&(He(n,e,a,t),Gt(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=pe(),t=fn(e),a=Je(r,t);a.tag=2,n!=null&&(a.callback=n),n=Cn(e,a,t),n!==null&&(He(n,e,t,r),Gt(n,e,t))}};function Ki(e,n,r,t,a,l,m){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(t,l,m):n.prototype&&n.prototype.isPureReactComponent?!qr(r,t)||!qr(a,l):!0}function b0(e,n,r){var t=!1,a=vn,l=n.contextType;return typeof l=="object"&&l!==null?l=Re(l):(a=he(n)?Ln:ce.current,t=n.contextTypes,l=(t=t!=null)?Tr(e,a):vn),n=new n(r,l),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=za,e.stateNode=n,n._reactInternals=e,t&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=l),n}function Zi(e,n,r,t){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,t),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,t),n.state!==e&&za.enqueueReplaceState(n,n.state,null)}function _l(e,n,r,t){var a=e.stateNode;a.props=r,a.state=e.memoizedState,a.refs={},wm(e);var l=n.contextType;typeof l=="object"&&l!==null?a.context=Re(l):(l=he(n)?Ln:ce.current,a.context=Tr(e,l)),a.state=e.memoizedState,l=n.getDerivedStateFromProps,typeof l=="function"&&(Ol(e,n,l,r),a.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(n=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),n!==a.state&&za.enqueueReplaceState(a,a.state,null),ia(e,r,a,t),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function pr(e,n){try{var r="",t=n;do r+=jb(t),t=t.return;while(t);var a=r}catch(l){a=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:n,stack:a,digest:null}}function tl(e,n,r){return{value:e,source:null,stack:r??null,digest:n??null}}function Hl(e,n){try{console.error(n.value)}catch(r){setTimeout(function(){throw r})}}var rs=typeof WeakMap=="function"?WeakMap:Map;function T0(e,n,r){r=Je(-1,r),r.tag=3,r.payload={element:null};var t=n.value;return r.callback=function(){sa||(sa=!0,Yl=t),Hl(e,n)},r}function s0(e,n,r){r=Je(-1,r),r.tag=3;var t=e.type.getDerivedStateFromError;if(typeof t=="function"){var a=n.value;r.payload=function(){return t(a)},r.callback=function(){Hl(e,n)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(r.callback=function(){Hl(e,n),typeof t!="function"&&(Dn===null?Dn=new Set([this]):Dn.add(this));var m=n.stack;this.componentDidCatch(n.value,{componentStack:m!==null?m:""})}),r}function Wi(e,n,r){var t=e.pingCache;if(t===null){t=e.pingCache=new rs;var a=new Set;t.set(n,a)}else a=t.get(n),a===void 0&&(a=new Set,t.set(n,a));a.has(r)||(a.add(r),e=As.bind(null,e,n,r),n.then(e,e))}function $i(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function qi(e,n,r,t,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===n?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(n=Je(-1,1),n.tag=2,Cn(r,n,1))),r.lanes|=1),e)}var ts=an.ReactCurrentOwner,fe=!1;function ue(e,n,r,t){n.child=e===null?_g(n,null,r,t):cr(n,e.child,r,t)}function Qi(e,n,r,t,a){r=r.render;var l=n.ref;return or(n,a),t=Nm(e,n,r,t,l,a),r=Gm(),e!==null&&!fe?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a,tn(e,n,a)):(V&&r&&xm(n),n.flags|=1,ue(e,n,t,a),n.child)}function Yi(e,n,r,t,a){if(e===null){var l=r.type;return typeof l=="function"&&!$m(l)&&l.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(n.tag=15,n.type=l,c0(e,n,l,t,a)):(e=Xt(r.type,null,t,n,n.mode,a),e.ref=n.ref,e.return=n,n.child=e)}if(l=e.child,!(e.lanes&a)){var m=l.memoizedProps;if(r=r.compare,r=r!==null?r:qr,r(m,t)&&e.ref===n.ref)return tn(e,n,a)}return n.flags|=1,e=yn(l,t),e.ref=n.ref,e.return=n,n.child=e}function c0(e,n,r,t,a){if(e!==null){var l=e.memoizedProps;if(qr(l,t)&&e.ref===n.ref)if(fe=!1,n.pendingProps=t=l,(e.lanes&a)!==0)e.flags&131072&&(fe=!0);else return n.lanes=e.lanes,tn(e,n,a)}return Ul(e,n,r,t,a)}function u0(e,n,r){var t=n.pendingProps,a=t.children,l=e!==null?e.memoizedState:null;if(t.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},O(tr,ve),ve|=r;else{if(!(r&1073741824))return e=l!==null?l.baseLanes|r:r,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,O(tr,ve),ve|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},t=l!==null?l.baseLanes:r,O(tr,ve),ve|=t}else l!==null?(t=l.baseLanes|r,n.memoizedState=null):t=r,O(tr,ve),ve|=t;return ue(e,n,a,r),n.child}function p0(e,n){var r=n.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(n.flags|=512,n.flags|=2097152)}function Ul(e,n,r,t,a){var l=he(r)?Ln:ce.current;return l=Tr(n,l),or(n,a),r=Nm(e,n,r,t,l,a),t=Gm(),e!==null&&!fe?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a,tn(e,n,a)):(V&&t&&xm(n),n.flags|=1,ue(e,n,r,a),n.child)}function Ji(e,n,r,t,a){if(he(r)){var l=!0;ra(n)}else l=!1;if(or(n,a),n.stateNode===null)Ht(e,n),b0(n,r,t),_l(n,r,t,a),t=!0;else if(e===null){var m=n.stateNode,i=n.memoizedProps;m.props=i;var o=m.context,g=r.contextType;typeof g=="object"&&g!==null?g=Re(g):(g=he(r)?Ln:ce.current,g=Tr(n,g));var A=r.getDerivedStateFromProps,u=typeof A=="function"||typeof m.getSnapshotBeforeUpdate=="function";u||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(i!==t||o!==g)&&Zi(n,m,t,g),on=!1;var p=n.memoizedState;m.state=p,ia(n,t,m,a),o=n.memoizedState,i!==t||p!==o||ye.current||on?(typeof A=="function"&&(Ol(n,r,A,t),o=n.memoizedState),(i=on||Ki(n,r,i,t,p,o,g))?(u||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(n.flags|=4194308)):(typeof m.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=t,n.memoizedState=o),m.props=t,m.state=o,m.context=g,t=i):(typeof m.componentDidMount=="function"&&(n.flags|=4194308),t=!1)}else{m=n.stateNode,Ug(e,n),i=n.memoizedProps,g=n.type===n.elementType?i:Ne(n.type,i),m.props=g,u=n.pendingProps,p=m.context,o=r.contextType,typeof o=="object"&&o!==null?o=Re(o):(o=he(r)?Ln:ce.current,o=Tr(n,o));var f=r.getDerivedStateFromProps;(A=typeof f=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(i!==u||p!==o)&&Zi(n,m,t,o),on=!1,p=n.memoizedState,m.state=p,ia(n,t,m,a);var y=n.memoizedState;i!==u||p!==y||ye.current||on?(typeof f=="function"&&(Ol(n,r,f,t),y=n.memoizedState),(g=on||Ki(n,r,g,t,p,y,o)||!1)?(A||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(t,y,o),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(t,y,o)),typeof m.componentDidUpdate=="function"&&(n.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof m.componentDidUpdate!="function"||i===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=t,n.memoizedState=y),m.props=t,m.state=y,m.context=o,t=g):(typeof m.componentDidUpdate!="function"||i===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),t=!1)}return Vl(e,n,r,t,l,a)}function Vl(e,n,r,t,a,l){p0(e,n);var m=(n.flags&128)!==0;if(!t&&!m)return a&&Ni(n,r,!1),tn(e,n,l);t=n.stateNode,ts.current=n;var i=m&&typeof r.getDerivedStateFromError!="function"?null:t.render();return n.flags|=1,e!==null&&m?(n.child=cr(n,e.child,null,l),n.child=cr(n,null,i,l)):ue(e,n,i,l),n.memoizedState=t.state,a&&Ni(n,r,!0),n.child}function A0(e){var n=e.stateNode;n.pendingContext?Fi(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Fi(e,n.context,!1),Rm(e,n.containerInfo)}function eo(e,n,r,t,a){return sr(),Im(a),n.flags|=256,ue(e,n,r,t),n.child}var Xl={dehydrated:null,treeContext:null,retryLane:0};function Kl(e){return{baseLanes:e,cachePool:null,transitions:null}}function d0(e,n,r){var t=n.pendingProps,a=X.current,l=!1,m=(n.flags&128)!==0,i;if((i=m)||(i=e!==null&&e.memoizedState===null?!1:(a&2)!==0),i?(l=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),O(X,a&1),e===null)return Nl(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(m=t.children,e=t.fallback,l?(t=n.mode,l=n.child,m={mode:"hidden",children:m},!(t&1)&&l!==null?(l.childLanes=0,l.pendingProps=m):l=Ia(m,t,0,null),e=En(e,t,r,null),l.return=n,e.return=n,l.sibling=e,n.child=l,n.child.memoizedState=Kl(r),n.memoizedState=Xl,e):Hm(n,m));if(a=e.memoizedState,a!==null&&(i=a.dehydrated,i!==null))return as(e,n,m,t,i,a,r);if(l){l=t.fallback,m=n.mode,a=e.child,i=a.sibling;var o={mode:"hidden",children:t.children};return!(m&1)&&n.child!==a?(t=n.child,t.childLanes=0,t.pendingProps=o,n.deletions=null):(t=yn(a,o),t.subtreeFlags=a.subtreeFlags&14680064),i!==null?l=yn(i,l):(l=En(l,m,r,null),l.flags|=2),l.return=n,t.return=n,t.sibling=l,n.child=t,t=l,l=n.child,m=e.child.memoizedState,m=m===null?Kl(r):{baseLanes:m.baseLanes|r,cachePool:null,transitions:m.transitions},l.memoizedState=m,l.childLanes=e.childLanes&~r,n.memoizedState=Xl,t}return l=e.child,e=l.sibling,t=yn(l,{mode:"visible",children:t.children}),!(n.mode&1)&&(t.lanes=r),t.return=n,t.sibling=null,e!==null&&(r=n.deletions,r===null?(n.deletions=[e],n.flags|=16):r.push(e)),n.child=t,n.memoizedState=null,t}function Hm(e,n){return n=Ia({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function jt(e,n,r,t){return t!==null&&Im(t),cr(n,e.child,null,r),e=Hm(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function as(e,n,r,t,a,l,m){if(r)return n.flags&256?(n.flags&=-257,t=tl(Error(v(422))),jt(e,n,m,t)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(l=t.fallback,a=n.mode,t=Ia({mode:"visible",children:t.children},a,0,null),l=En(l,a,m,null),l.flags|=2,t.return=n,l.return=n,t.sibling=l,n.child=t,n.mode&1&&cr(n,e.child,null,m),n.child.memoizedState=Kl(m),n.memoizedState=Xl,l);if(!(n.mode&1))return jt(e,n,m,null);if(a.data==="$!"){if(t=a.nextSibling&&a.nextSibling.dataset,t)var i=t.dgst;return t=i,l=Error(v(419)),t=tl(l,t,void 0),jt(e,n,m,t)}if(i=(m&e.childLanes)!==0,fe||i){if(t=ae,t!==null){switch(m&-m){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(t.suspendedLanes|m)?0:a,a!==0&&a!==l.retryLane&&(l.retryLane=a,rn(e,a),He(t,e,a,-1))}return Wm(),t=tl(Error(v(421))),jt(e,n,m,t)}return a.data==="$?"?(n.flags|=128,n.child=e.child,n=ds.bind(null,e),a._reactRetry=n,null):(e=l.treeContext,ze=dn(a.nextSibling),xe=n,V=!0,Oe=null,e!==null&&(Me[Pe++]=Qe,Me[Pe++]=Ye,Me[Pe++]=Fn,Qe=e.id,Ye=e.overflow,Fn=n),n=Hm(n,t.children),n.flags|=4096,n)}function no(e,n,r){e.lanes|=n;var t=e.alternate;t!==null&&(t.lanes|=n),Gl(e.return,n,r)}function al(e,n,r,t,a){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:t,tail:r,tailMode:a}:(l.isBackwards=n,l.rendering=null,l.renderingStartTime=0,l.last=t,l.tail=r,l.tailMode=a)}function C0(e,n,r){var t=n.pendingProps,a=t.revealOrder,l=t.tail;if(ue(e,n,t.children,r),t=X.current,t&2)t=t&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&no(e,r,n);else if(e.tag===19)no(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}t&=1}if(O(X,t),!(n.mode&1))n.memoizedState=null;else switch(a){case"forwards":for(r=n.child,a=null;r!==null;)e=r.alternate,e!==null&&oa(e)===null&&(a=r),r=r.sibling;r=a,r===null?(a=n.child,n.child=null):(a=r.sibling,r.sibling=null),al(n,!1,a,r,l);break;case"backwards":for(r=null,a=n.child,n.child=null;a!==null;){if(e=a.alternate,e!==null&&oa(e)===null){n.child=a;break}e=a.sibling,a.sibling=r,r=a,a=e}al(n,!0,r,null,l);break;case"together":al(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Ht(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function tn(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),Gn|=n.lanes,!(r&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(v(153));if(n.child!==null){for(e=n.child,r=yn(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=yn(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function ls(e,n,r){switch(n.tag){case 3:A0(n),sr();break;case 5:Vg(n);break;case 1:he(n.type)&&ra(n);break;case 4:Rm(n,n.stateNode.containerInfo);break;case 10:var t=n.type._context,a=n.memoizedProps.value;O(la,t._currentValue),t._currentValue=a;break;case 13:if(t=n.memoizedState,t!==null)return t.dehydrated!==null?(O(X,X.current&1),n.flags|=128,null):r&n.child.childLanes?d0(e,n,r):(O(X,X.current&1),e=tn(e,n,r),e!==null?e.sibling:null);O(X,X.current&1);break;case 19:if(t=(r&n.childLanes)!==0,e.flags&128){if(t)return C0(e,n,r);n.flags|=128}if(a=n.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),O(X,X.current),t)break;return null;case 22:case 23:return n.lanes=0,u0(e,n,r)}return tn(e,n,r)}var D0,Zl,f0,y0;D0=function(e,n){for(var r=n.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return;r=r.return}r.sibling.return=r.return,r=r.sibling}};Zl=function(){};f0=function(e,n,r,t){var a=e.memoizedProps;if(a!==t){e=n.stateNode,wn(We.current);var l=null;switch(r){case"input":a=pl(e,a),t=pl(e,t),l=[];break;case"select":a=Z({},a,{value:void 0}),t=Z({},t,{value:void 0}),l=[];break;case"textarea":a=Cl(e,a),t=Cl(e,t),l=[];break;default:typeof a.onClick!="function"&&typeof t.onClick=="function"&&(e.onclick=ea)}fl(r,t);var m;r=null;for(g in a)if(!t.hasOwnProperty(g)&&a.hasOwnProperty(g)&&a[g]!=null)if(g==="style"){var i=a[g];for(m in i)i.hasOwnProperty(m)&&(r||(r={}),r[m]="")}else g!=="dangerouslySetInnerHTML"&&g!=="children"&&g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(Ur.hasOwnProperty(g)?l||(l=[]):(l=l||[]).push(g,null));for(g in t){var o=t[g];if(i=a!=null?a[g]:void 0,t.hasOwnProperty(g)&&o!==i&&(o!=null||i!=null))if(g==="style")if(i){for(m in i)!i.hasOwnProperty(m)||o&&o.hasOwnProperty(m)||(r||(r={}),r[m]="");for(m in o)o.hasOwnProperty(m)&&i[m]!==o[m]&&(r||(r={}),r[m]=o[m])}else r||(l||(l=[]),l.push(g,r)),r=o;else g==="dangerouslySetInnerHTML"?(o=o?o.__html:void 0,i=i?i.__html:void 0,o!=null&&i!==o&&(l=l||[]).push(g,o)):g==="children"?typeof o!="string"&&typeof o!="number"||(l=l||[]).push(g,""+o):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&(Ur.hasOwnProperty(g)?(o!=null&&g==="onScroll"&&_("scroll",e),l||i===o||(l=[])):(l=l||[]).push(g,o))}r&&(l=l||[]).push("style",r);var g=l;(n.updateQueue=g)&&(n.flags|=4)}};y0=function(e,n,r,t){r!==t&&(n.flags|=4)};function Br(e,n){if(!V)switch(e.tailMode){case"hidden":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var t=null;r!==null;)r.alternate!==null&&(t=r),r=r.sibling;t===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:t.sibling=null}}function Te(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,t=0;if(n)for(var a=e.child;a!==null;)r|=a.lanes|a.childLanes,t|=a.subtreeFlags&14680064,t|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)r|=a.lanes|a.childLanes,t|=a.subtreeFlags,t|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=t,e.childLanes=r,n}function ms(e,n,r){var t=n.pendingProps;switch(Bm(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Te(n),null;case 1:return he(n.type)&&na(),Te(n),null;case 3:return t=n.stateNode,ur(),H(ye),H(ce),Lm(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Bt(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Oe!==null&&(nm(Oe),Oe=null))),Zl(e,n),Te(n),null;case 5:Em(n);var a=wn(nt.current);if(r=n.type,e!==null&&n.stateNode!=null)f0(e,n,r,t,a),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!t){if(n.stateNode===null)throw Error(v(166));return Te(n),null}if(e=wn(We.current),Bt(n)){t=n.stateNode,r=n.type;var l=n.memoizedProps;switch(t[Ke]=n,t[Jr]=l,e=(n.mode&1)!==0,r){case"dialog":_("cancel",t),_("close",t);break;case"iframe":case"object":case"embed":_("load",t);break;case"video":case"audio":for(a=0;a<kr.length;a++)_(kr[a],t);break;case"source":_("error",t);break;case"img":case"image":case"link":_("error",t),_("load",t);break;case"details":_("toggle",t);break;case"input":bi(t,l),_("invalid",t);break;case"select":t._wrapperState={wasMultiple:!!l.multiple},_("invalid",t);break;case"textarea":si(t,l),_("invalid",t)}fl(r,l),a=null;for(var m in l)if(l.hasOwnProperty(m)){var i=l[m];m==="children"?typeof i=="string"?t.textContent!==i&&(l.suppressHydrationWarning!==!0&&xt(t.textContent,i,e),a=["children",i]):typeof i=="number"&&t.textContent!==""+i&&(l.suppressHydrationWarning!==!0&&xt(t.textContent,i,e),a=["children",""+i]):Ur.hasOwnProperty(m)&&i!=null&&m==="onScroll"&&_("scroll",t)}switch(r){case"input":Ct(t),Ti(t,l,!0);break;case"textarea":Ct(t),ci(t);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(t.onclick=ea)}t=a,n.updateQueue=t,t!==null&&(n.flags|=4)}else{m=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=$o(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=m.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof t.is=="string"?e=m.createElement(r,{is:t.is}):(e=m.createElement(r),r==="select"&&(m=e,t.multiple?m.multiple=!0:t.size&&(m.size=t.size))):e=m.createElementNS(e,r),e[Ke]=n,e[Jr]=t,D0(e,n,!1,!1),n.stateNode=e;e:{switch(m=yl(r,t),r){case"dialog":_("cancel",e),_("close",e),a=t;break;case"iframe":case"object":case"embed":_("load",e),a=t;break;case"video":case"audio":for(a=0;a<kr.length;a++)_(kr[a],e);a=t;break;case"source":_("error",e),a=t;break;case"img":case"image":case"link":_("error",e),_("load",e),a=t;break;case"details":_("toggle",e),a=t;break;case"input":bi(e,t),a=pl(e,t),_("invalid",e);break;case"option":a=t;break;case"select":e._wrapperState={wasMultiple:!!t.multiple},a=Z({},t,{value:void 0}),_("invalid",e);break;case"textarea":si(e,t),a=Cl(e,t),_("invalid",e);break;default:a=t}fl(r,a),i=a;for(l in i)if(i.hasOwnProperty(l)){var o=i[l];l==="style"?Yo(e,o):l==="dangerouslySetInnerHTML"?(o=o?o.__html:void 0,o!=null&&qo(e,o)):l==="children"?typeof o=="string"?(r!=="textarea"||o!=="")&&Vr(e,o):typeof o=="number"&&Vr(e,""+o):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(Ur.hasOwnProperty(l)?o!=null&&l==="onScroll"&&_("scroll",e):o!=null&&sm(e,l,o,m))}switch(r){case"input":Ct(e),Ti(e,t,!1);break;case"textarea":Ct(e),ci(e);break;case"option":t.value!=null&&e.setAttribute("value",""+Sn(t.value));break;case"select":e.multiple=!!t.multiple,l=t.value,l!=null?ar(e,!!t.multiple,l,!1):t.defaultValue!=null&&ar(e,!!t.multiple,t.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=ea)}switch(r){case"button":case"input":case"select":case"textarea":t=!!t.autoFocus;break e;case"img":t=!0;break e;default:t=!1}}t&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Te(n),null;case 6:if(e&&n.stateNode!=null)y0(e,n,e.memoizedProps,t);else{if(typeof t!="string"&&n.stateNode===null)throw Error(v(166));if(r=wn(nt.current),wn(We.current),Bt(n)){if(t=n.stateNode,r=n.memoizedProps,t[Ke]=n,(l=t.nodeValue!==r)&&(e=xe,e!==null))switch(e.tag){case 3:xt(t.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&xt(t.nodeValue,r,(e.mode&1)!==0)}l&&(n.flags|=4)}else t=(r.nodeType===9?r:r.ownerDocument).createTextNode(t),t[Ke]=n,n.stateNode=t}return Te(n),null;case 13:if(H(X),t=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(V&&ze!==null&&n.mode&1&&!(n.flags&128))Gg(),sr(),n.flags|=98560,l=!1;else if(l=Bt(n),t!==null&&t.dehydrated!==null){if(e===null){if(!l)throw Error(v(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(v(317));l[Ke]=n}else sr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Te(n),l=!1}else Oe!==null&&(nm(Oe),Oe=null),l=!0;if(!l)return n.flags&65536?n:null}return n.flags&128?(n.lanes=r,n):(t=t!==null,t!==(e!==null&&e.memoizedState!==null)&&t&&(n.child.flags|=8192,n.mode&1&&(e===null||X.current&1?ne===0&&(ne=3):Wm())),n.updateQueue!==null&&(n.flags|=4),Te(n),null);case 4:return ur(),Zl(e,n),e===null&&Qr(n.stateNode.containerInfo),Te(n),null;case 10:return Pm(n.type._context),Te(n),null;case 17:return he(n.type)&&na(),Te(n),null;case 19:if(H(X),l=n.memoizedState,l===null)return Te(n),null;if(t=(n.flags&128)!==0,m=l.rendering,m===null)if(t)Br(l,!1);else{if(ne!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(m=oa(e),m!==null){for(n.flags|=128,Br(l,!1),t=m.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),n.subtreeFlags=0,t=r,r=n.child;r!==null;)l=r,e=t,l.flags&=14680066,m=l.alternate,m===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=m.childLanes,l.lanes=m.lanes,l.child=m.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=m.memoizedProps,l.memoizedState=m.memoizedState,l.updateQueue=m.updateQueue,l.type=m.type,e=m.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return O(X,X.current&1|2),n.child}e=e.sibling}l.tail!==null&&$()>Ar&&(n.flags|=128,t=!0,Br(l,!1),n.lanes=4194304)}else{if(!t)if(e=oa(m),e!==null){if(n.flags|=128,t=!0,r=e.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),Br(l,!0),l.tail===null&&l.tailMode==="hidden"&&!m.alternate&&!V)return Te(n),null}else 2*$()-l.renderingStartTime>Ar&&r!==1073741824&&(n.flags|=128,t=!0,Br(l,!1),n.lanes=4194304);l.isBackwards?(m.sibling=n.child,n.child=m):(r=l.last,r!==null?r.sibling=m:n.child=m,l.last=m)}return l.tail!==null?(n=l.tail,l.rendering=n,l.tail=n.sibling,l.renderingStartTime=$(),n.sibling=null,r=X.current,O(X,t?r&1|2:r&1),n):(Te(n),null);case 22:case 23:return Zm(),t=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==t&&(n.flags|=8192),t&&n.mode&1?ve&1073741824&&(Te(n),n.subtreeFlags&6&&(n.flags|=8192)):Te(n),null;case 24:return null;case 25:return null}throw Error(v(156,n.tag))}function is(e,n){switch(Bm(n),n.tag){case 1:return he(n.type)&&na(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ur(),H(ye),H(ce),Lm(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return Em(n),null;case 13:if(H(X),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(v(340));sr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return H(X),null;case 4:return ur(),null;case 10:return Pm(n.type._context),null;case 22:case 23:return Zm(),null;case 24:return null;default:return null}}var Mt=!1,se=!1,os=typeof WeakSet=="function"?WeakSet:Set,M=null;function rr(e,n){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(t){W(e,n,t)}else r.current=null}function Wl(e,n,r){try{r()}catch(t){W(e,n,t)}}var ro=!1;function gs(e,n){if(Pl=Qt,e=xg(),zm(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var t=r.getSelection&&r.getSelection();if(t&&t.rangeCount!==0){r=t.anchorNode;var a=t.anchorOffset,l=t.focusNode;t=t.focusOffset;try{r.nodeType,l.nodeType}catch{r=null;break e}var m=0,i=-1,o=-1,g=0,A=0,u=e,p=null;n:for(;;){for(var f;u!==r||a!==0&&u.nodeType!==3||(i=m+a),u!==l||t!==0&&u.nodeType!==3||(o=m+t),u.nodeType===3&&(m+=u.nodeValue.length),(f=u.firstChild)!==null;)p=u,u=f;for(;;){if(u===e)break n;if(p===r&&++g===a&&(i=m),p===l&&++A===t&&(o=m),(f=u.nextSibling)!==null)break;u=p,p=u.parentNode}u=f}r=i===-1||o===-1?null:{start:i,end:o}}else r=null}r=r||{start:0,end:0}}else r=null;for(kl={focusedElem:e,selectionRange:r},Qt=!1,M=n;M!==null;)if(n=M,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,M=e;else for(;M!==null;){n=M;try{var y=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var d=y.memoizedProps,C=y.memoizedState,s=n.stateNode,b=s.getSnapshotBeforeUpdate(n.elementType===n.type?d:Ne(n.type,d),C);s.__reactInternalSnapshotBeforeUpdate=b}break;case 3:var c=n.stateNode.containerInfo;c.nodeType===1?c.textContent="":c.nodeType===9&&c.documentElement&&c.removeChild(c.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(v(163))}}catch(D){W(n,n.return,D)}if(e=n.sibling,e!==null){e.return=n.return,M=e;break}M=n.return}return y=ro,ro=!1,y}function Or(e,n,r){var t=n.updateQueue;if(t=t!==null?t.lastEffect:null,t!==null){var a=t=t.next;do{if((a.tag&e)===e){var l=a.destroy;a.destroy=void 0,l!==void 0&&Wl(n,r,l)}a=a.next}while(a!==t)}}function xa(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var t=r.create;r.destroy=t()}r=r.next}while(r!==n)}}function $l(e){var n=e.ref;if(n!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof n=="function"?n(e):n.current=e}}function h0(e){var n=e.alternate;n!==null&&(e.alternate=null,h0(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Ke],delete n[Jr],delete n[El],delete n[XT],delete n[KT])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function S0(e){return e.tag===5||e.tag===3||e.tag===4}function to(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||S0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ql(e,n,r){var t=e.tag;if(t===5||t===6)e=e.stateNode,n?r.nodeType===8?r.parentNode.insertBefore(e,n):r.insertBefore(e,n):(r.nodeType===8?(n=r.parentNode,n.insertBefore(e,r)):(n=r,n.appendChild(e)),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=ea));else if(t!==4&&(e=e.child,e!==null))for(ql(e,n,r),e=e.sibling;e!==null;)ql(e,n,r),e=e.sibling}function Ql(e,n,r){var t=e.tag;if(t===5||t===6)e=e.stateNode,n?r.insertBefore(e,n):r.appendChild(e);else if(t!==4&&(e=e.child,e!==null))for(Ql(e,n,r),e=e.sibling;e!==null;)Ql(e,n,r),e=e.sibling}var ie=null,Ge=!1;function ln(e,n,r){for(r=r.child;r!==null;)v0(e,n,r),r=r.sibling}function v0(e,n,r){if(Ze&&typeof Ze.onCommitFiberUnmount=="function")try{Ze.onCommitFiberUnmount(Ca,r)}catch{}switch(r.tag){case 5:se||rr(r,n);case 6:var t=ie,a=Ge;ie=null,ln(e,n,r),ie=t,Ge=a,ie!==null&&(Ge?(e=ie,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):ie.removeChild(r.stateNode));break;case 18:ie!==null&&(Ge?(e=ie,r=r.stateNode,e.nodeType===8?Qa(e.parentNode,r):e.nodeType===1&&Qa(e,r),Wr(e)):Qa(ie,r.stateNode));break;case 4:t=ie,a=Ge,ie=r.stateNode.containerInfo,Ge=!0,ln(e,n,r),ie=t,Ge=a;break;case 0:case 11:case 14:case 15:if(!se&&(t=r.updateQueue,t!==null&&(t=t.lastEffect,t!==null))){a=t=t.next;do{var l=a,m=l.destroy;l=l.tag,m!==void 0&&(l&2||l&4)&&Wl(r,n,m),a=a.next}while(a!==t)}ln(e,n,r);break;case 1:if(!se&&(rr(r,n),t=r.stateNode,typeof t.componentWillUnmount=="function"))try{t.props=r.memoizedProps,t.state=r.memoizedState,t.componentWillUnmount()}catch(i){W(r,n,i)}ln(e,n,r);break;case 21:ln(e,n,r);break;case 22:r.mode&1?(se=(t=se)||r.memoizedState!==null,ln(e,n,r),se=t):ln(e,n,r);break;default:ln(e,n,r)}}function ao(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new os),n.forEach(function(t){var a=Cs.bind(null,e,t);r.has(t)||(r.add(t),t.then(a,a))})}}function Fe(e,n){var r=n.deletions;if(r!==null)for(var t=0;t<r.length;t++){var a=r[t];try{var l=e,m=n,i=m;e:for(;i!==null;){switch(i.tag){case 5:ie=i.stateNode,Ge=!1;break e;case 3:ie=i.stateNode.containerInfo,Ge=!0;break e;case 4:ie=i.stateNode.containerInfo,Ge=!0;break e}i=i.return}if(ie===null)throw Error(v(160));v0(l,m,a),ie=null,Ge=!1;var o=a.alternate;o!==null&&(o.return=null),a.return=null}catch(g){W(a,n,g)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)z0(n,e),n=n.sibling}function z0(e,n){var r=e.alternate,t=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Fe(n,e),Ve(e),t&4){try{Or(3,e,e.return),xa(3,e)}catch(d){W(e,e.return,d)}try{Or(5,e,e.return)}catch(d){W(e,e.return,d)}}break;case 1:Fe(n,e),Ve(e),t&512&&r!==null&&rr(r,r.return);break;case 5:if(Fe(n,e),Ve(e),t&512&&r!==null&&rr(r,r.return),e.flags&32){var a=e.stateNode;try{Vr(a,"")}catch(d){W(e,e.return,d)}}if(t&4&&(a=e.stateNode,a!=null)){var l=e.memoizedProps,m=r!==null?r.memoizedProps:l,i=e.type,o=e.updateQueue;if(e.updateQueue=null,o!==null)try{i==="input"&&l.type==="radio"&&l.name!=null&&Zo(a,l),yl(i,m);var g=yl(i,l);for(m=0;m<o.length;m+=2){var A=o[m],u=o[m+1];A==="style"?Yo(a,u):A==="dangerouslySetInnerHTML"?qo(a,u):A==="children"?Vr(a,u):sm(a,A,u,g)}switch(i){case"input":Al(a,l);break;case"textarea":Wo(a,l);break;case"select":var p=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!l.multiple;var f=l.value;f!=null?ar(a,!!l.multiple,f,!1):p!==!!l.multiple&&(l.defaultValue!=null?ar(a,!!l.multiple,l.defaultValue,!0):ar(a,!!l.multiple,l.multiple?[]:"",!1))}a[Jr]=l}catch(d){W(e,e.return,d)}}break;case 6:if(Fe(n,e),Ve(e),t&4){if(e.stateNode===null)throw Error(v(162));a=e.stateNode,l=e.memoizedProps;try{a.nodeValue=l}catch(d){W(e,e.return,d)}}break;case 3:if(Fe(n,e),Ve(e),t&4&&r!==null&&r.memoizedState.isDehydrated)try{Wr(n.containerInfo)}catch(d){W(e,e.return,d)}break;case 4:Fe(n,e),Ve(e);break;case 13:Fe(n,e),Ve(e),a=e.child,a.flags&8192&&(l=a.memoizedState!==null,a.stateNode.isHidden=l,!l||a.alternate!==null&&a.alternate.memoizedState!==null||(Xm=$())),t&4&&ao(e);break;case 22:if(A=r!==null&&r.memoizedState!==null,e.mode&1?(se=(g=se)||A,Fe(n,e),se=g):Fe(n,e),Ve(e),t&8192){if(g=e.memoizedState!==null,(e.stateNode.isHidden=g)&&!A&&e.mode&1)for(M=e,A=e.child;A!==null;){for(u=M=A;M!==null;){switch(p=M,f=p.child,p.tag){case 0:case 11:case 14:case 15:Or(4,p,p.return);break;case 1:rr(p,p.return);var y=p.stateNode;if(typeof y.componentWillUnmount=="function"){t=p,r=p.return;try{n=t,y.props=n.memoizedProps,y.state=n.memoizedState,y.componentWillUnmount()}catch(d){W(t,r,d)}}break;case 5:rr(p,p.return);break;case 22:if(p.memoizedState!==null){mo(u);continue}}f!==null?(f.return=p,M=f):mo(u)}A=A.sibling}e:for(A=null,u=e;;){if(u.tag===5){if(A===null){A=u;try{a=u.stateNode,g?(l=a.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(i=u.stateNode,o=u.memoizedProps.style,m=o!=null&&o.hasOwnProperty("display")?o.display:null,i.style.display=Qo("display",m))}catch(d){W(e,e.return,d)}}}else if(u.tag===6){if(A===null)try{u.stateNode.nodeValue=g?"":u.memoizedProps}catch(d){W(e,e.return,d)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;A===u&&(A=null),u=u.return}A===u&&(A=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:Fe(n,e),Ve(e),t&4&&ao(e);break;case 21:break;default:Fe(n,e),Ve(e)}}function Ve(e){var n=e.flags;if(n&2){try{e:{for(var r=e.return;r!==null;){if(S0(r)){var t=r;break e}r=r.return}throw Error(v(160))}switch(t.tag){case 5:var a=t.stateNode;t.flags&32&&(Vr(a,""),t.flags&=-33);var l=to(e);Ql(e,l,a);break;case 3:case 4:var m=t.stateNode.containerInfo,i=to(e);ql(e,i,m);break;default:throw Error(v(161))}}catch(o){W(e,e.return,o)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function bs(e,n,r){M=e,x0(e)}function x0(e,n,r){for(var t=(e.mode&1)!==0;M!==null;){var a=M,l=a.child;if(a.tag===22&&t){var m=a.memoizedState!==null||Mt;if(!m){var i=a.alternate,o=i!==null&&i.memoizedState!==null||se;i=Mt;var g=se;if(Mt=m,(se=o)&&!g)for(M=a;M!==null;)m=M,o=m.child,m.tag===22&&m.memoizedState!==null?io(a):o!==null?(o.return=m,M=o):io(a);for(;l!==null;)M=l,x0(l),l=l.sibling;M=a,Mt=i,se=g}lo(e)}else a.subtreeFlags&8772&&l!==null?(l.return=a,M=l):lo(e)}}function lo(e){for(;M!==null;){var n=M;if(n.flags&8772){var r=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:se||xa(5,n);break;case 1:var t=n.stateNode;if(n.flags&4&&!se)if(r===null)t.componentDidMount();else{var a=n.elementType===n.type?r.memoizedProps:Ne(n.type,r.memoizedProps);t.componentDidUpdate(a,r.memoizedState,t.__reactInternalSnapshotBeforeUpdate)}var l=n.updateQueue;l!==null&&Ui(n,l,t);break;case 3:var m=n.updateQueue;if(m!==null){if(r=null,n.child!==null)switch(n.child.tag){case 5:r=n.child.stateNode;break;case 1:r=n.child.stateNode}Ui(n,m,r)}break;case 5:var i=n.stateNode;if(r===null&&n.flags&4){r=i;var o=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":o.autoFocus&&r.focus();break;case"img":o.src&&(r.src=o.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var g=n.alternate;if(g!==null){var A=g.memoizedState;if(A!==null){var u=A.dehydrated;u!==null&&Wr(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(v(163))}se||n.flags&512&&$l(n)}catch(p){W(n,n.return,p)}}if(n===e){M=null;break}if(r=n.sibling,r!==null){r.return=n.return,M=r;break}M=n.return}}function mo(e){for(;M!==null;){var n=M;if(n===e){M=null;break}var r=n.sibling;if(r!==null){r.return=n.return,M=r;break}M=n.return}}function io(e){for(;M!==null;){var n=M;try{switch(n.tag){case 0:case 11:case 15:var r=n.return;try{xa(4,n)}catch(o){W(n,r,o)}break;case 1:var t=n.stateNode;if(typeof t.componentDidMount=="function"){var a=n.return;try{t.componentDidMount()}catch(o){W(n,a,o)}}var l=n.return;try{$l(n)}catch(o){W(n,l,o)}break;case 5:var m=n.return;try{$l(n)}catch(o){W(n,m,o)}}}catch(o){W(n,n.return,o)}if(n===e){M=null;break}var i=n.sibling;if(i!==null){i.return=n.return,M=i;break}M=n.return}}var Ts=Math.ceil,Ta=an.ReactCurrentDispatcher,Um=an.ReactCurrentOwner,we=an.ReactCurrentBatchConfig,F=0,ae=null,Q=null,oe=0,ve=0,tr=xn(0),ne=0,lt=null,Gn=0,Ba=0,Vm=0,_r=null,De=null,Xm=0,Ar=1/0,$e=null,sa=!1,Yl=null,Dn=null,Pt=!1,sn=null,ca=0,Hr=0,Jl=null,Ut=-1,Vt=0;function pe(){return F&6?$():Ut!==-1?Ut:Ut=$()}function fn(e){return e.mode&1?F&2&&oe!==0?oe&-oe:WT.transition!==null?(Vt===0&&(Vt=bg()),Vt):(e=G,e!==0||(e=window.event,e=e===void 0?16:dg(e.type)),e):1}function He(e,n,r,t){if(50<Hr)throw Hr=0,Jl=null,Error(v(185));gt(e,r,t),(!(F&2)||e!==ae)&&(e===ae&&(!(F&2)&&(Ba|=r),ne===4&&bn(e,oe)),Se(e,t),r===1&&F===0&&!(n.mode&1)&&(Ar=$()+500,Sa&&Bn()))}function Se(e,n){var r=e.callbackNode;Wb(e,n);var t=qt(e,e===ae?oe:0);if(t===0)r!==null&&Ai(r),e.callbackNode=null,e.callbackPriority=0;else if(n=t&-t,e.callbackPriority!==n){if(r!=null&&Ai(r),n===1)e.tag===0?ZT(oo.bind(null,e)):Lg(oo.bind(null,e)),UT(function(){!(F&6)&&Bn()}),r=null;else{switch(Tg(t)){case 1:r=dm;break;case 4:r=og;break;case 16:r=$t;break;case 536870912:r=gg;break;default:r=$t}r=R0(r,B0.bind(null,e))}e.callbackPriority=n,e.callbackNode=r}}function B0(e,n){if(Ut=-1,Vt=0,F&6)throw Error(v(327));var r=e.callbackNode;if(gr()&&e.callbackNode!==r)return null;var t=qt(e,e===ae?oe:0);if(t===0)return null;if(t&30||t&e.expiredLanes||n)n=ua(e,t);else{n=t;var a=F;F|=2;var l=j0();(ae!==e||oe!==n)&&($e=null,Ar=$()+500,Rn(e,n));do try{us();break}catch(i){I0(e,i)}while(!0);Mm(),Ta.current=l,F=a,Q!==null?n=0:(ae=null,oe=0,n=ne)}if(n!==0){if(n===2&&(a=xl(e),a!==0&&(t=a,n=em(e,a))),n===1)throw r=lt,Rn(e,0),bn(e,t),Se(e,$()),r;if(n===6)bn(e,t);else{if(a=e.current.alternate,!(t&30)&&!ss(a)&&(n=ua(e,t),n===2&&(l=xl(e),l!==0&&(t=l,n=em(e,l))),n===1))throw r=lt,Rn(e,0),bn(e,t),Se(e,$()),r;switch(e.finishedWork=a,e.finishedLanes=t,n){case 0:case 1:throw Error(v(345));case 2:Mn(e,De,$e);break;case 3:if(bn(e,t),(t&130023424)===t&&(n=Xm+500-$(),10<n)){if(qt(e,0)!==0)break;if(a=e.suspendedLanes,(a&t)!==t){pe(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Rl(Mn.bind(null,e,De,$e),n);break}Mn(e,De,$e);break;case 4:if(bn(e,t),(t&4194240)===t)break;for(n=e.eventTimes,a=-1;0<t;){var m=31-_e(t);l=1<<m,m=n[m],m>a&&(a=m),t&=~l}if(t=a,t=$()-t,t=(120>t?120:480>t?480:1080>t?1080:1920>t?1920:3e3>t?3e3:4320>t?4320:1960*Ts(t/1960))-t,10<t){e.timeoutHandle=Rl(Mn.bind(null,e,De,$e),t);break}Mn(e,De,$e);break;case 5:Mn(e,De,$e);break;default:throw Error(v(329))}}}return Se(e,$()),e.callbackNode===r?B0.bind(null,e):null}function em(e,n){var r=_r;return e.current.memoizedState.isDehydrated&&(Rn(e,n).flags|=256),e=ua(e,n),e!==2&&(n=De,De=r,n!==null&&nm(n)),e}function nm(e){De===null?De=e:De.push.apply(De,e)}function ss(e){for(var n=e;;){if(n.flags&16384){var r=n.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var t=0;t<r.length;t++){var a=r[t],l=a.getSnapshot;a=a.value;try{if(!Ue(l(),a))return!1}catch{return!1}}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function bn(e,n){for(n&=~Vm,n&=~Ba,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var r=31-_e(n),t=1<<r;e[r]=-1,n&=~t}}function oo(e){if(F&6)throw Error(v(327));gr();var n=qt(e,0);if(!(n&1))return Se(e,$()),null;var r=ua(e,n);if(e.tag!==0&&r===2){var t=xl(e);t!==0&&(n=t,r=em(e,t))}if(r===1)throw r=lt,Rn(e,0),bn(e,n),Se(e,$()),r;if(r===6)throw Error(v(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Mn(e,De,$e),Se(e,$()),null}function Km(e,n){var r=F;F|=1;try{return e(n)}finally{F=r,F===0&&(Ar=$()+500,Sa&&Bn())}}function On(e){sn!==null&&sn.tag===0&&!(F&6)&&gr();var n=F;F|=1;var r=we.transition,t=G;try{if(we.transition=null,G=1,e)return e()}finally{G=t,we.transition=r,F=n,!(F&6)&&Bn()}}function Zm(){ve=tr.current,H(tr)}function Rn(e,n){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,HT(r)),Q!==null)for(r=Q.return;r!==null;){var t=r;switch(Bm(t),t.tag){case 1:t=t.type.childContextTypes,t!=null&&na();break;case 3:ur(),H(ye),H(ce),Lm();break;case 5:Em(t);break;case 4:ur();break;case 13:H(X);break;case 19:H(X);break;case 10:Pm(t.type._context);break;case 22:case 23:Zm()}r=r.return}if(ae=e,Q=e=yn(e.current,null),oe=ve=n,ne=0,lt=null,Vm=Ba=Gn=0,De=_r=null,kn!==null){for(n=0;n<kn.length;n++)if(r=kn[n],t=r.interleaved,t!==null){r.interleaved=null;var a=t.next,l=r.pending;if(l!==null){var m=l.next;l.next=a,t.next=m}r.pending=t}kn=null}return e}function I0(e,n){do{var r=Q;try{if(Mm(),Ot.current=ba,ga){for(var t=K.memoizedState;t!==null;){var a=t.queue;a!==null&&(a.pending=null),t=t.next}ga=!1}if(Nn=0,te=ee=K=null,Gr=!1,rt=0,Um.current=null,r===null||r.return===null){ne=1,lt=n,Q=null;break}e:{var l=e,m=r.return,i=r,o=n;if(n=oe,i.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){var g=o,A=i,u=A.tag;if(!(A.mode&1)&&(u===0||u===11||u===15)){var p=A.alternate;p?(A.updateQueue=p.updateQueue,A.memoizedState=p.memoizedState,A.lanes=p.lanes):(A.updateQueue=null,A.memoizedState=null)}var f=$i(m);if(f!==null){f.flags&=-257,qi(f,m,i,l,n),f.mode&1&&Wi(l,g,n),n=f,o=g;var y=n.updateQueue;if(y===null){var d=new Set;d.add(o),n.updateQueue=d}else y.add(o);break e}else{if(!(n&1)){Wi(l,g,n),Wm();break e}o=Error(v(426))}}else if(V&&i.mode&1){var C=$i(m);if(C!==null){!(C.flags&65536)&&(C.flags|=256),qi(C,m,i,l,n),Im(pr(o,i));break e}}l=o=pr(o,i),ne!==4&&(ne=2),_r===null?_r=[l]:_r.push(l),l=m;do{switch(l.tag){case 3:l.flags|=65536,n&=-n,l.lanes|=n;var s=T0(l,o,n);Hi(l,s);break e;case 1:i=o;var b=l.type,c=l.stateNode;if(!(l.flags&128)&&(typeof b.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Dn===null||!Dn.has(c)))){l.flags|=65536,n&=-n,l.lanes|=n;var D=s0(l,i,n);Hi(l,D);break e}}l=l.return}while(l!==null)}P0(r)}catch(z){n=z,Q===r&&r!==null&&(Q=r=r.return);continue}break}while(!0)}function j0(){var e=Ta.current;return Ta.current=ba,e===null?ba:e}function Wm(){(ne===0||ne===3||ne===2)&&(ne=4),ae===null||!(Gn&268435455)&&!(Ba&268435455)||bn(ae,oe)}function ua(e,n){var r=F;F|=2;var t=j0();(ae!==e||oe!==n)&&($e=null,Rn(e,n));do try{cs();break}catch(a){I0(e,a)}while(!0);if(Mm(),F=r,Ta.current=t,Q!==null)throw Error(v(261));return ae=null,oe=0,ne}function cs(){for(;Q!==null;)M0(Q)}function us(){for(;Q!==null&&!Gb();)M0(Q)}function M0(e){var n=w0(e.alternate,e,ve);e.memoizedProps=e.pendingProps,n===null?P0(e):Q=n,Um.current=null}function P0(e){var n=e;do{var r=n.alternate;if(e=n.return,n.flags&32768){if(r=is(r,n),r!==null){r.flags&=32767,Q=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ne=6,Q=null;return}}else if(r=ms(r,n,ve),r!==null){Q=r;return}if(n=n.sibling,n!==null){Q=n;return}Q=n=e}while(n!==null);ne===0&&(ne=5)}function Mn(e,n,r){var t=G,a=we.transition;try{we.transition=null,G=1,ps(e,n,r,t)}finally{we.transition=a,G=t}return null}function ps(e,n,r,t){do gr();while(sn!==null);if(F&6)throw Error(v(327));r=e.finishedWork;var a=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(v(177));e.callbackNode=null,e.callbackPriority=0;var l=r.lanes|r.childLanes;if($b(e,l),e===ae&&(Q=ae=null,oe=0),!(r.subtreeFlags&2064)&&!(r.flags&2064)||Pt||(Pt=!0,R0($t,function(){return gr(),null})),l=(r.flags&15990)!==0,r.subtreeFlags&15990||l){l=we.transition,we.transition=null;var m=G;G=1;var i=F;F|=4,Um.current=null,gs(e,r),z0(r,e),ET(kl),Qt=!!Pl,kl=Pl=null,e.current=r,bs(r),Ob(),F=i,G=m,we.transition=l}else e.current=r;if(Pt&&(Pt=!1,sn=e,ca=a),l=e.pendingLanes,l===0&&(Dn=null),Ub(r.stateNode),Se(e,$()),n!==null)for(t=e.onRecoverableError,r=0;r<n.length;r++)a=n[r],t(a.value,{componentStack:a.stack,digest:a.digest});if(sa)throw sa=!1,e=Yl,Yl=null,e;return ca&1&&e.tag!==0&&gr(),l=e.pendingLanes,l&1?e===Jl?Hr++:(Hr=0,Jl=e):Hr=0,Bn(),null}function gr(){if(sn!==null){var e=Tg(ca),n=we.transition,r=G;try{if(we.transition=null,G=16>e?16:e,sn===null)var t=!1;else{if(e=sn,sn=null,ca=0,F&6)throw Error(v(331));var a=F;for(F|=4,M=e.current;M!==null;){var l=M,m=l.child;if(M.flags&16){var i=l.deletions;if(i!==null){for(var o=0;o<i.length;o++){var g=i[o];for(M=g;M!==null;){var A=M;switch(A.tag){case 0:case 11:case 15:Or(8,A,l)}var u=A.child;if(u!==null)u.return=A,M=u;else for(;M!==null;){A=M;var p=A.sibling,f=A.return;if(h0(A),A===g){M=null;break}if(p!==null){p.return=f,M=p;break}M=f}}}var y=l.alternate;if(y!==null){var d=y.child;if(d!==null){y.child=null;do{var C=d.sibling;d.sibling=null,d=C}while(d!==null)}}M=l}}if(l.subtreeFlags&2064&&m!==null)m.return=l,M=m;else e:for(;M!==null;){if(l=M,l.flags&2048)switch(l.tag){case 0:case 11:case 15:Or(9,l,l.return)}var s=l.sibling;if(s!==null){s.return=l.return,M=s;break e}M=l.return}}var b=e.current;for(M=b;M!==null;){m=M;var c=m.child;if(m.subtreeFlags&2064&&c!==null)c.return=m,M=c;else e:for(m=b;M!==null;){if(i=M,i.flags&2048)try{switch(i.tag){case 0:case 11:case 15:xa(9,i)}}catch(z){W(i,i.return,z)}if(i===m){M=null;break e}var D=i.sibling;if(D!==null){D.return=i.return,M=D;break e}M=i.return}}if(F=a,Bn(),Ze&&typeof Ze.onPostCommitFiberRoot=="function")try{Ze.onPostCommitFiberRoot(Ca,e)}catch{}t=!0}return t}finally{G=r,we.transition=n}}return!1}function go(e,n,r){n=pr(r,n),n=T0(e,n,1),e=Cn(e,n,1),n=pe(),e!==null&&(gt(e,1,n),Se(e,n))}function W(e,n,r){if(e.tag===3)go(e,e,r);else for(;n!==null;){if(n.tag===3){go(n,e,r);break}else if(n.tag===1){var t=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof t.componentDidCatch=="function"&&(Dn===null||!Dn.has(t))){e=pr(r,e),e=s0(n,e,1),n=Cn(n,e,1),e=pe(),n!==null&&(gt(n,1,e),Se(n,e));break}}n=n.return}}function As(e,n,r){var t=e.pingCache;t!==null&&t.delete(n),n=pe(),e.pingedLanes|=e.suspendedLanes&r,ae===e&&(oe&r)===r&&(ne===4||ne===3&&(oe&130023424)===oe&&500>$()-Xm?Rn(e,0):Vm|=r),Se(e,n)}function k0(e,n){n===0&&(e.mode&1?(n=yt,yt<<=1,!(yt&130023424)&&(yt=4194304)):n=1);var r=pe();e=rn(e,n),e!==null&&(gt(e,n,r),Se(e,r))}function ds(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),k0(e,r)}function Cs(e,n){var r=0;switch(e.tag){case 13:var t=e.stateNode,a=e.memoizedState;a!==null&&(r=a.retryLane);break;case 19:t=e.stateNode;break;default:throw Error(v(314))}t!==null&&t.delete(n),k0(e,r)}var w0;w0=function(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps||ye.current)fe=!0;else{if(!(e.lanes&r)&&!(n.flags&128))return fe=!1,ls(e,n,r);fe=!!(e.flags&131072)}else fe=!1,V&&n.flags&1048576&&Fg(n,aa,n.index);switch(n.lanes=0,n.tag){case 2:var t=n.type;Ht(e,n),e=n.pendingProps;var a=Tr(n,ce.current);or(n,r),a=Nm(null,n,t,e,a,r);var l=Gm();return n.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,he(t)?(l=!0,ra(n)):l=!1,n.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,wm(n),a.updater=za,n.stateNode=a,a._reactInternals=n,_l(n,t,e,r),n=Vl(null,n,t,!0,l,r)):(n.tag=0,V&&l&&xm(n),ue(null,n,a,r),n=n.child),n;case 16:t=n.elementType;e:{switch(Ht(e,n),e=n.pendingProps,a=t._init,t=a(t._payload),n.type=t,a=n.tag=fs(t),e=Ne(t,e),a){case 0:n=Ul(null,n,t,e,r);break e;case 1:n=Ji(null,n,t,e,r);break e;case 11:n=Qi(null,n,t,e,r);break e;case 14:n=Yi(null,n,t,Ne(t.type,e),r);break e}throw Error(v(306,t,""))}return n;case 0:return t=n.type,a=n.pendingProps,a=n.elementType===t?a:Ne(t,a),Ul(e,n,t,a,r);case 1:return t=n.type,a=n.pendingProps,a=n.elementType===t?a:Ne(t,a),Ji(e,n,t,a,r);case 3:e:{if(A0(n),e===null)throw Error(v(387));t=n.pendingProps,l=n.memoizedState,a=l.element,Ug(e,n),ia(n,t,null,r);var m=n.memoizedState;if(t=m.element,l.isDehydrated)if(l={element:t,isDehydrated:!1,cache:m.cache,pendingSuspenseBoundaries:m.pendingSuspenseBoundaries,transitions:m.transitions},n.updateQueue.baseState=l,n.memoizedState=l,n.flags&256){a=pr(Error(v(423)),n),n=eo(e,n,t,r,a);break e}else if(t!==a){a=pr(Error(v(424)),n),n=eo(e,n,t,r,a);break e}else for(ze=dn(n.stateNode.containerInfo.firstChild),xe=n,V=!0,Oe=null,r=_g(n,null,t,r),n.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(sr(),t===a){n=tn(e,n,r);break e}ue(e,n,t,r)}n=n.child}return n;case 5:return Vg(n),e===null&&Nl(n),t=n.type,a=n.pendingProps,l=e!==null?e.memoizedProps:null,m=a.children,wl(t,a)?m=null:l!==null&&wl(t,l)&&(n.flags|=32),p0(e,n),ue(e,n,m,r),n.child;case 6:return e===null&&Nl(n),null;case 13:return d0(e,n,r);case 4:return Rm(n,n.stateNode.containerInfo),t=n.pendingProps,e===null?n.child=cr(n,null,t,r):ue(e,n,t,r),n.child;case 11:return t=n.type,a=n.pendingProps,a=n.elementType===t?a:Ne(t,a),Qi(e,n,t,a,r);case 7:return ue(e,n,n.pendingProps,r),n.child;case 8:return ue(e,n,n.pendingProps.children,r),n.child;case 12:return ue(e,n,n.pendingProps.children,r),n.child;case 10:e:{if(t=n.type._context,a=n.pendingProps,l=n.memoizedProps,m=a.value,O(la,t._currentValue),t._currentValue=m,l!==null)if(Ue(l.value,m)){if(l.children===a.children&&!ye.current){n=tn(e,n,r);break e}}else for(l=n.child,l!==null&&(l.return=n);l!==null;){var i=l.dependencies;if(i!==null){m=l.child;for(var o=i.firstContext;o!==null;){if(o.context===t){if(l.tag===1){o=Je(-1,r&-r),o.tag=2;var g=l.updateQueue;if(g!==null){g=g.shared;var A=g.pending;A===null?o.next=o:(o.next=A.next,A.next=o),g.pending=o}}l.lanes|=r,o=l.alternate,o!==null&&(o.lanes|=r),Gl(l.return,r,n),i.lanes|=r;break}o=o.next}}else if(l.tag===10)m=l.type===n.type?null:l.child;else if(l.tag===18){if(m=l.return,m===null)throw Error(v(341));m.lanes|=r,i=m.alternate,i!==null&&(i.lanes|=r),Gl(m,r,n),m=l.sibling}else m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===n){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}ue(e,n,a.children,r),n=n.child}return n;case 9:return a=n.type,t=n.pendingProps.children,or(n,r),a=Re(a),t=t(a),n.flags|=1,ue(e,n,t,r),n.child;case 14:return t=n.type,a=Ne(t,n.pendingProps),a=Ne(t.type,a),Yi(e,n,t,a,r);case 15:return c0(e,n,n.type,n.pendingProps,r);case 17:return t=n.type,a=n.pendingProps,a=n.elementType===t?a:Ne(t,a),Ht(e,n),n.tag=1,he(t)?(e=!0,ra(n)):e=!1,or(n,r),b0(n,t,a),_l(n,t,a,r),Vl(null,n,t,!0,e,r);case 19:return C0(e,n,r);case 22:return u0(e,n,r)}throw Error(v(156,n.tag))};function R0(e,n){return ig(e,n)}function Ds(e,n,r,t){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=t,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ke(e,n,r,t){return new Ds(e,n,r,t)}function $m(e){return e=e.prototype,!(!e||!e.isReactComponent)}function fs(e){if(typeof e=="function")return $m(e)?1:0;if(e!=null){if(e=e.$$typeof,e===um)return 11;if(e===pm)return 14}return 2}function yn(e,n){var r=e.alternate;return r===null?(r=ke(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Xt(e,n,r,t,a,l){var m=2;if(t=e,typeof e=="function")$m(e)&&(m=1);else if(typeof e=="string")m=5;else e:switch(e){case Zn:return En(r.children,a,l,n);case cm:m=8,a|=8;break;case Tl:return e=ke(12,r,n,a|2),e.elementType=Tl,e.lanes=l,e;case sl:return e=ke(13,r,n,a),e.elementType=sl,e.lanes=l,e;case cl:return e=ke(19,r,n,a),e.elementType=cl,e.lanes=l,e;case Vo:return Ia(r,a,l,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ho:m=10;break e;case Uo:m=9;break e;case um:m=11;break e;case pm:m=14;break e;case mn:m=16,t=null;break e}throw Error(v(130,e==null?e:typeof e,""))}return n=ke(m,r,n,a),n.elementType=e,n.type=t,n.lanes=l,n}function En(e,n,r,t){return e=ke(7,e,t,n),e.lanes=r,e}function Ia(e,n,r,t){return e=ke(22,e,t,n),e.elementType=Vo,e.lanes=r,e.stateNode={isHidden:!1},e}function ll(e,n,r){return e=ke(6,e,null,n),e.lanes=r,e}function ml(e,n,r){return n=ke(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function ys(e,n,r,t,a){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Oa(0),this.expirationTimes=Oa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Oa(0),this.identifierPrefix=t,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function qm(e,n,r,t,a,l,m,i,o){return e=new ys(e,n,r,i,o),n===1?(n=1,l===!0&&(n|=8)):n=0,l=ke(3,null,null,n),e.current=l,l.stateNode=e,l.memoizedState={element:t,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},wm(l),e}function hs(e,n,r){var t=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Kn,key:t==null?null:""+t,children:e,containerInfo:n,implementation:r}}function E0(e){if(!e)return vn;e=e._reactInternals;e:{if(Hn(e)!==e||e.tag!==1)throw Error(v(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(he(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(v(171))}if(e.tag===1){var r=e.type;if(he(r))return Eg(e,r,n)}return n}function L0(e,n,r,t,a,l,m,i,o){return e=qm(r,t,!0,e,a,l,m,i,o),e.context=E0(null),r=e.current,t=pe(),a=fn(r),l=Je(t,a),l.callback=n??null,Cn(r,l,a),e.current.lanes=a,gt(e,a,t),Se(e,t),e}function ja(e,n,r,t){var a=n.current,l=pe(),m=fn(a);return r=E0(r),n.context===null?n.context=r:n.pendingContext=r,n=Je(l,m),n.payload={element:e},t=t===void 0?null:t,t!==null&&(n.callback=t),e=Cn(a,n,m),e!==null&&(He(e,a,m,l),Gt(e,a,m)),m}function pa(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function bo(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function Qm(e,n){bo(e,n),(e=e.alternate)&&bo(e,n)}function Ss(){return null}var F0=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ym(e){this._internalRoot=e}Ma.prototype.render=Ym.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(v(409));ja(e,n,null,null)};Ma.prototype.unmount=Ym.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;On(function(){ja(null,e,null,null)}),n[nn]=null}};function Ma(e){this._internalRoot=e}Ma.prototype.unstable_scheduleHydration=function(e){if(e){var n=ug();e={blockedOn:null,target:e,priority:n};for(var r=0;r<gn.length&&n!==0&&n<gn[r].priority;r++);gn.splice(r,0,e),r===0&&Ag(e)}};function Jm(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Pa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function To(){}function vs(e,n,r,t,a){if(a){if(typeof t=="function"){var l=t;t=function(){var g=pa(m);l.call(g)}}var m=L0(n,t,e,0,null,!1,!1,"",To);return e._reactRootContainer=m,e[nn]=m.current,Qr(e.nodeType===8?e.parentNode:e),On(),m}for(;a=e.lastChild;)e.removeChild(a);if(typeof t=="function"){var i=t;t=function(){var g=pa(o);i.call(g)}}var o=qm(e,0,!1,null,null,!1,!1,"",To);return e._reactRootContainer=o,e[nn]=o.current,Qr(e.nodeType===8?e.parentNode:e),On(function(){ja(n,o,r,t)}),o}function ka(e,n,r,t,a){var l=r._reactRootContainer;if(l){var m=l;if(typeof a=="function"){var i=a;a=function(){var o=pa(m);i.call(o)}}ja(n,m,e,a)}else m=vs(r,n,e,a,t);return pa(m)}sg=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var r=Pr(n.pendingLanes);r!==0&&(Cm(n,r|1),Se(n,$()),!(F&6)&&(Ar=$()+500,Bn()))}break;case 13:On(function(){var t=rn(e,1);if(t!==null){var a=pe();He(t,e,1,a)}}),Qm(e,1)}};Dm=function(e){if(e.tag===13){var n=rn(e,134217728);if(n!==null){var r=pe();He(n,e,134217728,r)}Qm(e,134217728)}};cg=function(e){if(e.tag===13){var n=fn(e),r=rn(e,n);if(r!==null){var t=pe();He(r,e,n,t)}Qm(e,n)}};ug=function(){return G};pg=function(e,n){var r=G;try{return G=e,n()}finally{G=r}};Sl=function(e,n,r){switch(n){case"input":if(Al(e,r),n=r.name,r.type==="radio"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<r.length;n++){var t=r[n];if(t!==e&&t.form===e.form){var a=ha(t);if(!a)throw Error(v(90));Ko(t),Al(t,a)}}}break;case"textarea":Wo(e,r);break;case"select":n=r.value,n!=null&&ar(e,!!r.multiple,n,!1)}};ng=Km;rg=On;var zs={usingClientEntryPoint:!1,Events:[Tt,Qn,ha,Jo,eg,Km]},Ir={findFiberByHostInstance:Pn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},xs={bundleType:Ir.bundleType,version:Ir.version,rendererPackageName:Ir.rendererPackageName,rendererConfig:Ir.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:an.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=lg(e),e===null?null:e.stateNode},findFiberByHostInstance:Ir.findFiberByHostInstance||Ss,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var kt=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!kt.isDisabled&&kt.supportsFiber)try{Ca=kt.inject(xs),Ze=kt}catch{}}Ie.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=zs;Ie.createPortal=function(e,n){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Jm(n))throw Error(v(200));return hs(e,n,null,r)};Ie.createRoot=function(e,n){if(!Jm(e))throw Error(v(299));var r=!1,t="",a=F0;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(t=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),n=qm(e,1,!1,null,null,r,!1,t,a),e[nn]=n.current,Qr(e.nodeType===8?e.parentNode:e),new Ym(n)};Ie.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(v(188)):(e=Object.keys(e).join(","),Error(v(268,e)));return e=lg(n),e=e===null?null:e.stateNode,e};Ie.flushSync=function(e){return On(e)};Ie.hydrate=function(e,n,r){if(!Pa(n))throw Error(v(200));return ka(null,e,n,!0,r)};Ie.hydrateRoot=function(e,n,r){if(!Jm(e))throw Error(v(405));var t=r!=null&&r.hydratedSources||null,a=!1,l="",m=F0;if(r!=null&&(r.unstable_strictMode===!0&&(a=!0),r.identifierPrefix!==void 0&&(l=r.identifierPrefix),r.onRecoverableError!==void 0&&(m=r.onRecoverableError)),n=L0(n,null,e,1,r??null,a,!1,l,m),e[nn]=n.current,Qr(e),t)for(e=0;e<t.length;e++)r=t[e],a=r._getVersion,a=a(r._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[r,a]:n.mutableSourceEagerHydrationData.push(r,a);return new Ma(n)};Ie.render=function(e,n,r){if(!Pa(n))throw Error(v(200));return ka(null,e,n,!1,r)};Ie.unmountComponentAtNode=function(e){if(!Pa(e))throw Error(v(40));return e._reactRootContainer?(On(function(){ka(null,null,e,!1,function(){e._reactRootContainer=null,e[nn]=null})}),!0):!1};Ie.unstable_batchedUpdates=Km;Ie.unstable_renderSubtreeIntoContainer=function(e,n,r,t){if(!Pa(r))throw Error(v(200));if(e==null||e._reactInternals===void 0)throw Error(v(38));return ka(e,n,r,!1,t)};Ie.version="18.3.1-next-f1338f8080-20240426";function N0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N0)}catch(e){console.error(e)}}N0(),No.exports=Ie;var G0=No.exports,so=G0;gl.createRoot=so.createRoot,gl.hydrateRoot=so.hydrateRoot;/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function mt(){return mt=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var r=arguments[n];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(e[t]=r[t])}return e},mt.apply(this,arguments)}var cn;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(cn||(cn={}));const co="popstate";function Bs(e){e===void 0&&(e={});function n(t,a){let{pathname:l,search:m,hash:i}=t.location;return rm("",{pathname:l,search:m,hash:i},a.state&&a.state.usr||null,a.state&&a.state.key||"default")}function r(t,a){return typeof a=="string"?a:Aa(a)}return js(n,r,null,e)}function Y(e,n){if(e===!1||e===null||typeof e>"u")throw new Error(n)}function ei(e,n){if(!e){typeof console<"u"&&console.warn(n);try{throw new Error(n)}catch{}}}function Is(){return Math.random().toString(36).substr(2,8)}function uo(e,n){return{usr:e.state,key:e.key,idx:n}}function rm(e,n,r,t){return r===void 0&&(r=null),mt({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof n=="string"?fr(n):n,{state:r,key:n&&n.key||t||Is()})}function Aa(e){let{pathname:n="/",search:r="",hash:t=""}=e;return r&&r!=="?"&&(n+=r.charAt(0)==="?"?r:"?"+r),t&&t!=="#"&&(n+=t.charAt(0)==="#"?t:"#"+t),n}function fr(e){let n={};if(e){let r=e.indexOf("#");r>=0&&(n.hash=e.substr(r),e=e.substr(0,r));let t=e.indexOf("?");t>=0&&(n.search=e.substr(t),e=e.substr(0,t)),e&&(n.pathname=e)}return n}function js(e,n,r,t){t===void 0&&(t={});let{window:a=document.defaultView,v5Compat:l=!1}=t,m=a.history,i=cn.Pop,o=null,g=A();g==null&&(g=0,m.replaceState(mt({},m.state,{idx:g}),""));function A(){return(m.state||{idx:null}).idx}function u(){i=cn.Pop;let C=A(),s=C==null?null:C-g;g=C,o&&o({action:i,location:d.location,delta:s})}function p(C,s){i=cn.Push;let b=rm(d.location,C,s);g=A()+1;let c=uo(b,g),D=d.createHref(b);try{m.pushState(c,"",D)}catch(z){if(z instanceof DOMException&&z.name==="DataCloneError")throw z;a.location.assign(D)}l&&o&&o({action:i,location:d.location,delta:1})}function f(C,s){i=cn.Replace;let b=rm(d.location,C,s);g=A();let c=uo(b,g),D=d.createHref(b);m.replaceState(c,"",D),l&&o&&o({action:i,location:d.location,delta:0})}function y(C){let s=a.location.origin!=="null"?a.location.origin:a.location.href,b=typeof C=="string"?C:Aa(C);return b=b.replace(/ $/,"%20"),Y(s,"No window.location.(origin|href) available to create URL for href: "+b),new URL(b,s)}let d={get action(){return i},get location(){return e(a,m)},listen(C){if(o)throw new Error("A history only accepts one active listener");return a.addEventListener(co,u),o=C,()=>{a.removeEventListener(co,u),o=null}},createHref(C){return n(a,C)},createURL:y,encodeLocation(C){let s=y(C);return{pathname:s.pathname,search:s.search,hash:s.hash}},push:p,replace:f,go(C){return m.go(C)}};return d}var po;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(po||(po={}));function Ms(e,n,r){return r===void 0&&(r="/"),Ps(e,n,r)}function Ps(e,n,r,t){let a=typeof n=="string"?fr(n):n,l=ni(a.pathname||"/",r);if(l==null)return null;let m=O0(e);ks(m);let i=null;for(let o=0;i==null&&o<m.length;++o){let g=Vs(l);i=_s(m[o],g)}return i}function O0(e,n,r,t){n===void 0&&(n=[]),r===void 0&&(r=[]),t===void 0&&(t="");let a=(l,m,i)=>{let o={relativePath:i===void 0?l.path||"":i,caseSensitive:l.caseSensitive===!0,childrenIndex:m,route:l};o.relativePath.startsWith("/")&&(Y(o.relativePath.startsWith(t),'Absolute route path "'+o.relativePath+'" nested under path '+('"'+t+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),o.relativePath=o.relativePath.slice(t.length));let g=hn([t,o.relativePath]),A=r.concat(o);l.children&&l.children.length>0&&(Y(l.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+g+'".')),O0(l.children,n,A,g)),!(l.path==null&&!l.index)&&n.push({path:g,score:Gs(g,l.index),routesMeta:A})};return e.forEach((l,m)=>{var i;if(l.path===""||!((i=l.path)!=null&&i.includes("?")))a(l,m);else for(let o of _0(l.path))a(l,m,o)}),n}function _0(e){let n=e.split("/");if(n.length===0)return[];let[r,...t]=n,a=r.endsWith("?"),l=r.replace(/\?$/,"");if(t.length===0)return a?[l,""]:[l];let m=_0(t.join("/")),i=[];return i.push(...m.map(o=>o===""?l:[l,o].join("/"))),a&&i.push(...m),i.map(o=>e.startsWith("/")&&o===""?"/":o)}function ks(e){e.sort((n,r)=>n.score!==r.score?r.score-n.score:Os(n.routesMeta.map(t=>t.childrenIndex),r.routesMeta.map(t=>t.childrenIndex)))}const ws=/^:[\w-]+$/,Rs=3,Es=2,Ls=1,Fs=10,Ns=-2,Ao=e=>e==="*";function Gs(e,n){let r=e.split("/"),t=r.length;return r.some(Ao)&&(t+=Ns),n&&(t+=Es),r.filter(a=>!Ao(a)).reduce((a,l)=>a+(ws.test(l)?Rs:l===""?Ls:Fs),t)}function Os(e,n){return e.length===n.length&&e.slice(0,-1).every((t,a)=>t===n[a])?e[e.length-1]-n[n.length-1]:0}function _s(e,n,r){let{routesMeta:t}=e,a={},l="/",m=[];for(let i=0;i<t.length;++i){let o=t[i],g=i===t.length-1,A=l==="/"?n:n.slice(l.length)||"/",u=Hs({path:o.relativePath,caseSensitive:o.caseSensitive,end:g},A),p=o.route;if(!u)return null;Object.assign(a,u.params),m.push({params:a,pathname:hn([l,u.pathname]),pathnameBase:$s(hn([l,u.pathnameBase])),route:p}),u.pathnameBase!=="/"&&(l=hn([l,u.pathnameBase]))}return m}function Hs(e,n){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[r,t]=Us(e.path,e.caseSensitive,e.end),a=n.match(r);if(!a)return null;let l=a[0],m=l.replace(/(.)\/+$/,"$1"),i=a.slice(1);return{params:t.reduce((g,A,u)=>{let{paramName:p,isOptional:f}=A;if(p==="*"){let d=i[u]||"";m=l.slice(0,l.length-d.length).replace(/(.)\/+$/,"$1")}const y=i[u];return f&&!y?g[p]=void 0:g[p]=(y||"").replace(/%2F/g,"/"),g},{}),pathname:l,pathnameBase:m,pattern:e}}function Us(e,n,r){n===void 0&&(n=!1),r===void 0&&(r=!0),ei(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let t=[],a="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(m,i,o)=>(t.push({paramName:i,isOptional:o!=null}),o?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(t.push({paramName:"*"}),a+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?a+="\\/*$":e!==""&&e!=="/"&&(a+="(?:(?=\\/|$))"),[new RegExp(a,n?void 0:"i"),t]}function Vs(e){try{return e.split("/").map(n=>decodeURIComponent(n).replace(/\//g,"%2F")).join("/")}catch(n){return ei(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+n+").")),e}}function ni(e,n){if(n==="/")return e;if(!e.toLowerCase().startsWith(n.toLowerCase()))return null;let r=n.endsWith("/")?n.length-1:n.length,t=e.charAt(r);return t&&t!=="/"?null:e.slice(r)||"/"}const Xs=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Ks=e=>Xs.test(e);function Zs(e,n){n===void 0&&(n="/");let{pathname:r,search:t="",hash:a=""}=typeof e=="string"?fr(e):e,l;if(r)if(Ks(r))l=r;else{if(r.includes("//")){let m=r;r=r.replace(/\/\/+/g,"/"),ei(!1,"Pathnames cannot have embedded double slashes - normalizing "+(m+" -> "+r))}r.startsWith("/")?l=Co(r.substring(1),"/"):l=Co(r,n)}else l=n;return{pathname:l,search:qs(t),hash:Qs(a)}}function Co(e,n){let r=n.replace(/\/+$/,"").split("/");return e.split("/").forEach(a=>{a===".."?r.length>1&&r.pop():a!=="."&&r.push(a)}),r.length>1?r.join("/"):"/"}function il(e,n,r,t){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+n+"` field ["+JSON.stringify(t)+"].  Please separate it out to the ")+("`to."+r+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Ws(e){return e.filter((n,r)=>r===0||n.route.path&&n.route.path.length>0)}function H0(e,n){let r=Ws(e);return n?r.map((t,a)=>a===r.length-1?t.pathname:t.pathnameBase):r.map(t=>t.pathnameBase)}function U0(e,n,r,t){t===void 0&&(t=!1);let a;typeof e=="string"?a=fr(e):(a=mt({},e),Y(!a.pathname||!a.pathname.includes("?"),il("?","pathname","search",a)),Y(!a.pathname||!a.pathname.includes("#"),il("#","pathname","hash",a)),Y(!a.search||!a.search.includes("#"),il("#","search","hash",a)));let l=e===""||a.pathname==="",m=l?"/":a.pathname,i;if(m==null)i=r;else{let u=n.length-1;if(!t&&m.startsWith("..")){let p=m.split("/");for(;p[0]==="..";)p.shift(),u-=1;a.pathname=p.join("/")}i=u>=0?n[u]:"/"}let o=Zs(a,i),g=m&&m!=="/"&&m.endsWith("/"),A=(l||m===".")&&r.endsWith("/");return!o.pathname.endsWith("/")&&(g||A)&&(o.pathname+="/"),o}const hn=e=>e.join("/").replace(/\/\/+/g,"/"),$s=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),qs=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,Qs=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function Ys(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const V0=["post","put","patch","delete"];new Set(V0);const Js=["get",...V0];new Set(Js);/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function it(){return it=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var r=arguments[n];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(e[t]=r[t])}return e},it.apply(this,arguments)}const ri=h.createContext(null),ec=h.createContext(null),Un=h.createContext(null),wa=h.createContext(null),Vn=h.createContext({outlet:null,matches:[],isDataRoute:!1}),X0=h.createContext(null);function nc(e,n){let{relative:r}=n===void 0?{}:n;ct()||Y(!1);let{basename:t,navigator:a}=h.useContext(Un),{hash:l,pathname:m,search:i}=Z0(e,{relative:r}),o=m;return t!=="/"&&(o=m==="/"?t:hn([t,m])),a.createHref({pathname:o,search:i,hash:l})}function ct(){return h.useContext(wa)!=null}function ut(){return ct()||Y(!1),h.useContext(wa).location}function K0(e){h.useContext(Un).static||h.useLayoutEffect(e)}function rc(){let{isDataRoute:e}=h.useContext(Vn);return e?pc():tc()}function tc(){ct()||Y(!1);let e=h.useContext(ri),{basename:n,future:r,navigator:t}=h.useContext(Un),{matches:a}=h.useContext(Vn),{pathname:l}=ut(),m=JSON.stringify(H0(a,r.v7_relativeSplatPath)),i=h.useRef(!1);return K0(()=>{i.current=!0}),h.useCallback(function(g,A){if(A===void 0&&(A={}),!i.current)return;if(typeof g=="number"){t.go(g);return}let u=U0(g,JSON.parse(m),l,A.relative==="path");e==null&&n!=="/"&&(u.pathname=u.pathname==="/"?n:hn([n,u.pathname])),(A.replace?t.replace:t.push)(u,A.state,A)},[n,t,m,l,e])}function Z0(e,n){let{relative:r}=n===void 0?{}:n,{future:t}=h.useContext(Un),{matches:a}=h.useContext(Vn),{pathname:l}=ut(),m=JSON.stringify(H0(a,t.v7_relativeSplatPath));return h.useMemo(()=>U0(e,JSON.parse(m),l,r==="path"),[e,m,l,r])}function ac(e,n){return lc(e,n)}function lc(e,n,r,t){ct()||Y(!1);let{navigator:a}=h.useContext(Un),{matches:l}=h.useContext(Vn),m=l[l.length-1],i=m?m.params:{};m&&m.pathname;let o=m?m.pathnameBase:"/";m&&m.route;let g=ut(),A;if(n){var u;let C=typeof n=="string"?fr(n):n;o==="/"||(u=C.pathname)!=null&&u.startsWith(o)||Y(!1),A=C}else A=g;let p=A.pathname||"/",f=p;if(o!=="/"){let C=o.replace(/^\//,"").split("/");f="/"+p.replace(/^\//,"").split("/").slice(C.length).join("/")}let y=Ms(e,{pathname:f}),d=bc(y&&y.map(C=>Object.assign({},C,{params:Object.assign({},i,C.params),pathname:hn([o,a.encodeLocation?a.encodeLocation(C.pathname).pathname:C.pathname]),pathnameBase:C.pathnameBase==="/"?o:hn([o,a.encodeLocation?a.encodeLocation(C.pathnameBase).pathname:C.pathnameBase])})),l,r,t);return n&&d?h.createElement(wa.Provider,{value:{location:it({pathname:"/",search:"",hash:"",state:null,key:"default"},A),navigationType:cn.Pop}},d):d}function mc(){let e=uc(),n=Ys(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),r=e instanceof Error?e.stack:null,a={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return h.createElement(h.Fragment,null,h.createElement("h2",null,"Unexpected Application Error!"),h.createElement("h3",{style:{fontStyle:"italic"}},n),r?h.createElement("pre",{style:a},r):null,null)}const ic=h.createElement(mc,null);class oc extends h.Component{constructor(n){super(n),this.state={location:n.location,revalidation:n.revalidation,error:n.error}}static getDerivedStateFromError(n){return{error:n}}static getDerivedStateFromProps(n,r){return r.location!==n.location||r.revalidation!=="idle"&&n.revalidation==="idle"?{error:n.error,location:n.location,revalidation:n.revalidation}:{error:n.error!==void 0?n.error:r.error,location:r.location,revalidation:n.revalidation||r.revalidation}}componentDidCatch(n,r){console.error("React Router caught the following error during render",n,r)}render(){return this.state.error!==void 0?h.createElement(Vn.Provider,{value:this.props.routeContext},h.createElement(X0.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function gc(e){let{routeContext:n,match:r,children:t}=e,a=h.useContext(ri);return a&&a.static&&a.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=r.route.id),h.createElement(Vn.Provider,{value:n},t)}function bc(e,n,r,t){var a;if(n===void 0&&(n=[]),r===void 0&&(r=null),t===void 0&&(t=null),e==null){var l;if(!r)return null;if(r.errors)e=r.matches;else if((l=t)!=null&&l.v7_partialHydration&&n.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let m=e,i=(a=r)==null?void 0:a.errors;if(i!=null){let A=m.findIndex(u=>u.route.id&&(i==null?void 0:i[u.route.id])!==void 0);A>=0||Y(!1),m=m.slice(0,Math.min(m.length,A+1))}let o=!1,g=-1;if(r&&t&&t.v7_partialHydration)for(let A=0;A<m.length;A++){let u=m[A];if((u.route.HydrateFallback||u.route.hydrateFallbackElement)&&(g=A),u.route.id){let{loaderData:p,errors:f}=r,y=u.route.loader&&p[u.route.id]===void 0&&(!f||f[u.route.id]===void 0);if(u.route.lazy||y){o=!0,g>=0?m=m.slice(0,g+1):m=[m[0]];break}}}return m.reduceRight((A,u,p)=>{let f,y=!1,d=null,C=null;r&&(f=i&&u.route.id?i[u.route.id]:void 0,d=u.route.errorElement||ic,o&&(g<0&&p===0?(Ac("route-fallback"),y=!0,C=null):g===p&&(y=!0,C=u.route.hydrateFallbackElement||null)));let s=n.concat(m.slice(0,p+1)),b=()=>{let c;return f?c=d:y?c=C:u.route.Component?c=h.createElement(u.route.Component,null):u.route.element?c=u.route.element:c=A,h.createElement(gc,{match:u,routeContext:{outlet:A,matches:s,isDataRoute:r!=null},children:c})};return r&&(u.route.ErrorBoundary||u.route.errorElement||p===0)?h.createElement(oc,{location:r.location,revalidation:r.revalidation,component:d,error:f,children:b(),routeContext:{outlet:null,matches:s,isDataRoute:!0}}):b()},null)}var W0=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(W0||{}),$0=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}($0||{});function Tc(e){let n=h.useContext(ri);return n||Y(!1),n}function sc(e){let n=h.useContext(ec);return n||Y(!1),n}function cc(e){let n=h.useContext(Vn);return n||Y(!1),n}function q0(e){let n=cc(),r=n.matches[n.matches.length-1];return r.route.id||Y(!1),r.route.id}function uc(){var e;let n=h.useContext(X0),r=sc(),t=q0();return n!==void 0?n:(e=r.errors)==null?void 0:e[t]}function pc(){let{router:e}=Tc(W0.UseNavigateStable),n=q0($0.UseNavigateStable),r=h.useRef(!1);return K0(()=>{r.current=!0}),h.useCallback(function(a,l){l===void 0&&(l={}),r.current&&(typeof a=="number"?e.navigate(a):e.navigate(a,it({fromRouteId:n},l)))},[e,n])}const Do={};function Ac(e,n,r){Do[e]||(Do[e]=!0)}function dc(e,n){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function wr(e){Y(!1)}function Cc(e){let{basename:n="/",children:r=null,location:t,navigationType:a=cn.Pop,navigator:l,static:m=!1,future:i}=e;ct()&&Y(!1);let o=n.replace(/^\/*/,"/"),g=h.useMemo(()=>({basename:o,navigator:l,static:m,future:it({v7_relativeSplatPath:!1},i)}),[o,i,l,m]);typeof t=="string"&&(t=fr(t));let{pathname:A="/",search:u="",hash:p="",state:f=null,key:y="default"}=t,d=h.useMemo(()=>{let C=ni(A,o);return C==null?null:{location:{pathname:C,search:u,hash:p,state:f,key:y},navigationType:a}},[o,A,u,p,f,y,a]);return d==null?null:h.createElement(Un.Provider,{value:g},h.createElement(wa.Provider,{children:r,value:d}))}function Dc(e){let{children:n,location:r}=e;return ac(tm(n),r)}new Promise(()=>{});function tm(e,n){n===void 0&&(n=[]);let r=[];return h.Children.forEach(e,(t,a)=>{if(!h.isValidElement(t))return;let l=[...n,a];if(t.type===h.Fragment){r.push.apply(r,tm(t.props.children,l));return}t.type!==wr&&Y(!1),!t.props.index||!t.props.children||Y(!1);let m={id:t.props.id||l.join("-"),caseSensitive:t.props.caseSensitive,element:t.props.element,Component:t.props.Component,index:t.props.index,path:t.props.path,loader:t.props.loader,action:t.props.action,errorElement:t.props.errorElement,ErrorBoundary:t.props.ErrorBoundary,hasErrorBoundary:t.props.ErrorBoundary!=null||t.props.errorElement!=null,shouldRevalidate:t.props.shouldRevalidate,handle:t.props.handle,lazy:t.props.lazy};t.props.children&&(m.children=tm(t.props.children,l)),r.push(m)}),r}/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function am(){return am=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var r=arguments[n];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(e[t]=r[t])}return e},am.apply(this,arguments)}function fc(e,n){if(e==null)return{};var r={},t=Object.keys(e),a,l;for(l=0;l<t.length;l++)a=t[l],!(n.indexOf(a)>=0)&&(r[a]=e[a]);return r}function yc(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function hc(e,n){return e.button===0&&(!n||n==="_self")&&!yc(e)}const Sc=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],vc="6";try{window.__reactRouterVersion=vc}catch{}const zc="startTransition",fo=Ab[zc];function xc(e){let{basename:n,children:r,future:t,window:a}=e,l=h.useRef();l.current==null&&(l.current=Bs({window:a,v5Compat:!0}));let m=l.current,[i,o]=h.useState({action:m.action,location:m.location}),{v7_startTransition:g}=t||{},A=h.useCallback(u=>{g&&fo?fo(()=>o(u)):o(u)},[o,g]);return h.useLayoutEffect(()=>m.listen(A),[m,A]),h.useEffect(()=>dc(t),[t]),h.createElement(Cc,{basename:n,children:r,location:i.location,navigationType:i.action,navigator:m,future:t})}const Bc=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Ic=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,yo=h.forwardRef(function(n,r){let{onClick:t,relative:a,reloadDocument:l,replace:m,state:i,target:o,to:g,preventScrollReset:A,viewTransition:u}=n,p=fc(n,Sc),{basename:f}=h.useContext(Un),y,d=!1;if(typeof g=="string"&&Ic.test(g)&&(y=g,Bc))try{let c=new URL(window.location.href),D=g.startsWith("//")?new URL(c.protocol+g):new URL(g),z=ni(D.pathname,f);D.origin===c.origin&&z!=null?g=z+D.search+D.hash:d=!0}catch{}let C=nc(g,{relative:a}),s=jc(g,{replace:m,state:i,target:o,preventScrollReset:A,relative:a,viewTransition:u});function b(c){t&&t(c),c.defaultPrevented||s(c)}return h.createElement("a",am({},p,{href:y||C,onClick:d||l?t:b,ref:r,target:o}))});var ho;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(ho||(ho={}));var So;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(So||(So={}));function jc(e,n){let{target:r,replace:t,state:a,preventScrollReset:l,relative:m,viewTransition:i}=n===void 0?{}:n,o=rc(),g=ut(),A=Z0(e,{relative:m});return h.useCallback(u=>{if(hc(u,r)){u.preventDefault();let p=t!==void 0?t:Aa(g)===Aa(A);o(e,{replace:p,state:a,preventScrollReset:l,relative:m,viewTransition:i})}},[g,o,A,t,a,r,e,l,m,i])}const Mc=[{path:"/",label:"Home"},{path:"/recommendations",label:"Drug Recommendations"},{path:"/explorer",label:"Drug Explorer"},{path:"/prescription",label:"Prescription OCR"}];function ol({children:e}){const n=ut();return T.jsxs("div",{className:"layout",children:[T.jsxs("header",{className:"header",children:[T.jsx(yo,{to:"/",className:"brand",children:"YourPharma"}),T.jsx("p",{className:"tagline",children:"Drug & Reimbursement Intelligence"}),T.jsx("nav",{className:"nav",children:Mc.map(({path:r,label:t})=>T.jsx(yo,{to:r,className:n.pathname===r?"nav-link active":"nav-link",children:t},r))})]}),T.jsx("main",{className:"main",children:e})]})}function Pc(){return T.jsx("header",{className:"w-full bg-dark-bg/95 backdrop-blur-sm border-b border-dark-border/50 relative z-30",children:T.jsxs("div",{className:"relative flex items-center justify-center gap-3 px-6 py-4 max-w-[1400px] mx-auto",children:[T.jsx("img",{src:"/logo.png",alt:"YourPharma",className:"h-10 w-auto object-contain object-center flex-shrink-0"}),T.jsx("span",{className:"text-2xl font-semibold text-slate-200 tracking-tight",children:"YourPharma"}),T.jsx("div",{className:"ml-4 text-xs text-slate-400 font-medium tracking-wider uppercase",children:"Drug Intelligence Platform"})]})})}const Q0=`Azithral 500 Tablet\r
Allegra 120mg Tablet\r
Avil 25 Tablet\r
Allegra-M Tablet\r
Azee 500 Tablet\r
Atarax 25mg Tablet\r
Ascoril D Plus Syrup Sugar Free\r
Aciloc 150 Tablet\r
Alex Syrup\r
Anovate Cream\r
Arkamin Tablet\r
Avomine Tablet\r
Asthakind-DX Syrup Sugar Free\r
Asthalin Syrup\r
Ativan 2mg Tablet\r
Aciloc RD 20 Tablet\r
Aldactone Tablet\r
Amlokind-AT Tablet\r
Azithral 200 Liquid\r
Azicip 500 Tablet\r
Asthakind Expectorant Sugar Free\r
Acemiz Plus Tablet\r
Anobliss Cream\r
Azee 200mg Dry Syrup\r
Atorva Tablet\r
Amixide-H Tablet\r
AF Kit Tablet\r
Amlokind 5 Tablet\r
Amlong Tablet\r
Ascoril D Junior Cough Syrup\r
Amitone 10mg Tablet\r
Aulin 100mg Tablet\r
Aquasol A Capsule\r
Amaryl 1mg Tablet\r
Aztor 10 Tablet\r
Azax 500 Tablet\r
Anxit 0.5 Tablet\r
Acitrom 2 Tablet\r
Angispan - TR 2.5mg Capsule\r
Acivir 400 DT Tablet\r
Aptimust Syrup\r
Amlip 5 Tablet\r
Alerid Syrup\r
Amifru 40 Tablet\r
Ano Metrogyl Cream\r
Admenta 5 Tablet\r
Aztolet  10 Tablet\r
Ajaduo 25mg/5mg Tablet\r
Avanair 100 Tablet\r
Acton-OR Tablet SR\r
Aquazide 12.5 Tablet\r
Azikem 500mg Tablet\r
Amlovas 5 Tablet\r
Ascoril SF Expectorant\r
Amantrel Tablet\r
Azoran Tablet\r
Adrenaline Tartrate Injection\r
Acuvin Tablet\r
Air-M Tablet\r
Atorlip-F Tablet\r
Amlodac 5 Tablet\r
Amlip AT Tablet\r
Addnok 0.2mg Tablet\r
Aquaviron Injection 1ml\r
Aciclovir 400 Tablet\r
ATM 500 Tablet\r
Ambrolite D Syrup\r
Actrapid HM 100IU/ml Penfill\r
Aten 50 Tablet\r
Alzolam 0.5mg Tablet\r
A Kare Combipack\r
Ambulax Tablet\r
Amlovas-AT Tablet\r
Aziwok 500 Tablet\r
Apidra 100IU Cartridge\r
Andial 2mg Tablet\r
Acnesol A Nano Gel\r
Asomex 2.5 Tablet\r
Angiplat 2.5 Capsule TR\r
Alkof Cofgel  Tablet\r
Alsita M 50mg/500mg Tablet\r
Amaryl MV 2mg Tablet SR\r
Azibact 500 Tablet\r
Alkof Syrup\r
Atorfit CV 10 Capsule\r
Amtas 5 Tablet\r
Alrgee 120mg Tablet\r
Arip MT 5 Tablet\r
Apdrops LP  Eye Drop BAK Free\r
Altonil 3mg Tablet\r
Atorlip 10 Tablet\r
Aztor Asp 75 Capsule\r
Adalene Nanogel Gel\r
Apigat 2.5 Tablet\r
Atormac CV10 Capsule\r
Amnurite  10 Tablet SR\r
Atonide Gel\r
Amlong-A Tablet\r
Acivir 500 Infusion\r
Azithro 250mg Tablet\r
Azimax 500 Tablet\r
Air 180 Tablet\r
Adilip 135 Tablet DR\r
Amlogard 5mg Tablet\r
AZR Tablet\r
Angicam-Beta Tablet\r
Amicobal 10mg/1500mcg Tablet\r
Actibile 300 Tablet\r
Alsita 100mg Tablet\r
Airz Capsule\r
Addwize 10mg Tablet\r
Allercet-M Tablet\r
Atchol-F Tablet\r
Alensol-D Tablet\r
Acivir Eye Ointment\r
Actrapid 100 IU/ml Flexpen\r
Aculip H 12.5 mg/5 mg Tablet\r
Amlopin 5 Tablet\r
Alzil-M 5 Tablet\r
Aceclo Spas Tablet\r
Alphadol 0.25mcg Capsule\r
Anabel Liquid Gel\r
Aricep 5 Tablet\r
Amlosafe-AT Tablet\r
Azopt Opthalmic Suspension\r
Amitop 10 Tablet\r
Ambulax M Tablet\r
Assurans Tablet\r
Angiwell 2.6mg Tablet\r
Anaflam TH  4  Tablet\r
Alzil 5 Tablet\r
Amlo 5mg Tablet\r
Atchol 40 Tablet\r
Amlong-H Tablet\r
Airz-FF Capsule\r
Amixide 10mg Tablet\r
Arpizol 2mg Tablet\r
Atorva Asp 75 Capsule\r
Azivent 500 Tablet\r
Azithral Eye Ointment\r
Acutret 10 Capsule\r
Amitryn 10 Tablet\r
Amtas-AT Tablet\r
Aztogold 20 Capsule\r
Avas CV 10 Capsule\r
Actilyse 50mg Injection\r
Anxipan Capsule\r
Anosum Cream\r
Amlovas-M 5/50 Tablet PR\r
Amlosafe TM 40 Tablet\r
Apetamin Syrup\r
Atropine 1% Eye Drop\r
Arbitel-AM Tablet\r
Acimol MR 100mg/325mg/250mg Tablet\r
Asthakind Tablet\r
Aginal-AT Tablet\r
Alcet 5mg Tablet\r
Amicon 10 Tablet\r
Acivir IV Injection\r
Apidra Solostar 100IU/ml Injection\r
Amlozaar Tablet\r
Abel 40 Tablet\r
Acolate Plus Tablet\r
Asthalin DX Syrup\r
Asthalin Rotacaps\r
Axogurd NT Tablet SR\r
Anxiset 0.5 Tablet\r
Atonide-H Cream\r
Azibest 500mg Tablet\r
A-Ret 0.05% Gel\r
Adenosine 3mg Injection\r
Amlokind-H Tablet\r
Amlopin-M Tablet PR\r
Ascodex Junior Syrup\r
Amitriptyline Hcl 25mg Tablet\r
Amicet 5 mg/60 mg Tablet\r
Anawin Heavy 5mg Injection\r
Adaple-C Gel\r
Amlozaar-H Tablet\r
Alight Plus Gel\r
Azibact LR 100 Readymix\r
Arvast 10 Tablet\r
Ata Mont 20mg/10mg Tablet\r
Antidep 25mg Tablet\r
Anfoe 10000IU Injection\r
Acnovate Gel\r
Avanext 100mg Tablet\r
Anti-Thyrox 10 Tablet\r
Akair LC Tablet\r
Azulix 1 Tablet\r
Astymin-SN Infusion\r
Asomex-AT Tablet\r
Anabel-CT Gel\r
Amlovas H  Tablet\r
Acidose 500mg Tablet\r
AB-Next Gel\r
Avas 20 Tablet\r
Aqua Ear Drop\r
Asiclopam Tablet\r
Atorlip Gold 20 Capsule\r
Amantex Tablet\r
Adapen Gel\r
Almefkem Spas 10mg/250mg Tablet\r
Amcard 5 Tablet\r
Atchol-ASP Capsule\r
Arbitel-H Tablet\r
Armotraz Tablet\r
Amiject 500mg Injection\r
Aten-D Tablet\r
Alkof LS Syrup\r
Apdrops KT 0.4 Eye Drops BAK Free\r
Acnetor AD Gel\r
Atocor 40 Tablet\r
Angicam 5mg Tablet\r
Amitax 500mg Injection\r
Atorva Gold 20 Capsule\r
Aloja 25 Tablet\r
Arbitel-CT 40 Tablet\r
Anthocyn-TX Tablet\r
Actoid 25mg Capsule\r
Avastin 100mg Injection\r
Antiblue 10mg Tablet\r
Arpimune ME 50mg Capsule\r
Analiv 500 Tablet\r
Aminophylline 250mg Injection\r
Ambrican 5 Tablet\r
Arkamin H Tablet\r
Atorfit 10 Tablet\r
Alphagan P Eye Drop\r
Alcoban 500mg Tablet\r
Arvast-A 75 Capsule\r
Amlopin-AT Tablet\r
Azilab 500mg Tablet\r
Amnuring 10 Tablet SR\r
Acegaba NT 400mg/10mg Tablet\r
Antoxid E Softgel Capsule\r
Alkem Piroxicam Injection\r
Azithral Junior 200mg/5ml Drop\r
Alaspan AG Syrup\r
Aceret 25 Capsule\r
Atraxin 25 Tablet\r
Amlong-TL 40 Tablet\r
Aspirin 300mg Tablet\r
Agna 10000 Capsule DR\r
Atormac Gold 10 Capsule\r
Airtec FB 400 Instacap\r
Armod 50 Tablet\r
Alkem Cold 5 mg/500 mg/5 mg Tablet\r
Azovas T 40 Tablet\r
Asomex-TM Tablet\r
Agycin 500mg Tablet\r
Alconol 500mg Tablet\r
Atchol CV Capsule\r
Ampanel 4 Tablet\r
Albutamol Syrup\r
Aztor EZ Tablet\r
Azi 500mg Tablet\r
Amlodac T 40 mg/5 mg Tablet\r
Azikind 500mg Tablet\r
Arbitel-AV Tablet\r
Androgel\r
Atocor-CV 10 Capsule\r
Aldactone T 10 Tablet\r
Aggribloc 5mg Infusion\r
Atorlip-ASP 20 Capsule\r
Acutrol C 400 Tablet\r
Almefkem-D Tablet\r
Ata Tablet\r
Amisant 200 Tablet\r
Arbitel 20 Tablet\r
Aginal 5 Tablet\r
Astin CV 10 Capsule\r
Amodep 5 Tablet\r
Arifine 2.5 Tablet\r
Apilysin Syrup\r
Acetik-HC Ear Drop\r
Aricep-M  Tablet\r
Alorti Tablet\r
App.UP Plus Syrup\r
Atormac TG Tablet\r
Anti Cold Syrup\r
Alkof Syrup Orange\r
Azulix MV 2mg/500mg/0.3mg Tablet SR\r
Angistat 2.5 Capsule TR\r
Anafortan N 100 mg/50 mg Tablet\r
Atorlip CV Capsule\r
Anozest Cream\r
Anleo-DSR Capsule\r
Aladrine 2.5mg Tablet\r
Azarga Eye Drop\r
Anomed L Cream\r
Azilide 250 Tablet\r
Androtas Gel\r
Atorec-ASP Capsule\r
Aziwok 100 Liquid\r
Amitryn-C Tablet\r
Adefresh 400 Tablet\r
Adriamycin 50mg Injection\r
Adiff Gel\r
Augplat 250mcg Injection\r
Adalipca 40mg Injection\r
ANALGIN 500MG TABLET\r
Atrest 25 Tablet\r
Amicin 500mg Injection\r
Atocor Gold 20 Capsule\r
Arigaba NT Tablet\r
Amlomed AT 5mg/50mg Tablet\r
Azusa T 8/40 Tablet\r
Azomycin 500 Tablet\r
Abortab 200mg Tablet\r
Aldryl Syrup\r
Attentrol 10mg Capsule\r
Amace Tablet\r
Aciloc-S Suspension Sugar Free\r
Aim7 60 XR Tablet\r
Atchol Gold 10 Capsule\r
Aldep 10 Tablet\r
AT SP Tablet\r
Anxol Tablet\r
Addwize OD 18mg Tablet\r
Amipride 50 Tablet\r
Altiva 120mg Tablet\r
Atrovas 40mg Tablet\r
Alpostin 500mcg Injection\r
Afogatran 110 Capsule\r
Auradex 4mg Tablet\r
Ancool  SF Suspension\r
Aggramed 5mg Infusion\r
Acetamide 250mg Tablet\r
Agmacet 10mg Tablet\r
Amloz AT Tablet\r
Ace Plus Tablet\r
Alides 5mg Tablet\r
Ascodex SF Syrup Sugar Free\r
Amiline 10mg Tablet\r
Arvast F 10 Tablet\r
Amloz 5 Tablet\r
Arophyll HD 10mg/120mg/200mg Tablet\r
Asar 40 Tablet\r
Arvast-CF 10 Capsule DR\r
Adiflam Plus 400 mg/500 mg Tablet\r
Amitop M 5mg/1500mcg Tablet\r
Asomex-D Tablet\r
Azro 500 Tablet\r
Answell 400 mg/325 mg Tablet\r
ACTION OR 1000mg Tablet\r
Azifast Gel\r
Amlovas-L Tablet\r
Atorsave D 10 Tablet\r
Azapure Tablet\r
Akme-Entoquol Tablet\r
Axepta 18mg Tablet\r
Alconil 500mg Tablet\r
Ascodex D Syrup\r
Adfrar Injection\r
Aciloc Only Oral Liquid\r
Amikacin 250mg Injection\r
Azirin 500mg Tablet\r
Amlodac CH Tablet\r
Atorec 10 Tablet\r
Abvida 50mg Tablet\r
Amiodar 200 Tablet\r
Amazeo OD 100 Tablet SR\r
Alphacept 8 Tablet\r
Altime CF Syrup\r
Asolt-AT Tablet\r
Advastat 10 Tablet\r
Arzu 10 Tablet\r
Alenix 5 Tablet\r
Atorbest 10 Tablet\r
Amide 25 Tablet\r
Aleva 5mg Tablet\r
Alkem Nandrolone 50mg Injection\r
Alcof D Syrup\r
Alerfix Tablet\r
Admol 650mg Tablet\r
Arip 5mg Tablet\r
Anawin 0.5% Injection\r
Atorsave CV 10 Capsule\r
Amitril 10mg Tablet\r
Azintas 500mg Tablet\r
Amt 25mg Tablet\r
Adgaba Gel\r
Aculip 25 mg/10 mg Tablet\r
Aplev M 5mg/10mg Tablet\r
Apigy 2.5 Tablet\r
Acivir Eye Drop\r
Atrodex-C Eye Drop\r
Altoran 40 Tablet\r
Alpalide 100mg Tablet\r
Alday Kid 5mg/5ml Syrup\r
Amitrip 10mg Tablet\r
Anxozap 15 Tablet\r
Amlo AT 5 mg/50 mg Tablet\r
Amazeo 50 Tablet\r
Airtec SF 250 Instacap\r
Atropine Eye Ointment\r
Amlosafe H Tablet\r
Avacard-AT Tablet\r
Aldo 5mg Tablet\r
Azadine Injection\r
Aztric 40 Tablet\r
Atorva E 40 Tablet\r
Aquagest 25mg Injection\r
Atazis 10mg Tablet\r
Aciban 40 Tablet\r
Altam 25mg Tablet\r
Alphacept-D 8 Capsule Combipack\r
Asomex-LT Tablet\r
Adcef Insta Use Syrup\r
Arorab HD 30mg/40mg Capsule SR\r
Atorsave 40 Tablet\r
ANZILUM 0.25 MG TABLET\r
Amodep-TMH Tablet\r
Aziwin 500 Tablet\r
Amchek 5 Tablet\r
Arbitel-AMH Tablet\r
Atropine Sulphate 1% Eye Ointment\r
Actorise 25 Injection\r
Alizap 30mg Tablet\r
Aretha Tablet\r
Amigaba LS Tablet\r
Alkof AP Plus Syrup\r
Astharid T Tablet\r
Anadrol 50mg Injection\r
Angicam LT 50 mg/5 mg Tablet\r
Azileb 500mg Tablet\r
Aptiquik Syrup\r
Aloja-M Tablet\r
Aditop C Gel\r
Anasure 2% Solution\r
Anomex Suppository\r
Alkem Ketorolac 100mg Injection\r
Alcon Brimo Eye Drop\r
Ambulax-FM Tablet\r
Alkof Q Tablet\r
Apitone Plus Syrup\r
Amchek-AT Tablet\r
Agra 100mg Tablet\r
Apixator 2.5 Tablet\r
Auxisoda-EC 500 Tablet\r
Amlor 5mg Tablet\r
Azrolid 500mg Tablet\r
Alinol 10 Tablet\r
Amnurite P 10mg/75mg Tablet\r
Amiwel 10 Tablet\r
Azilide -XL Redimed\r
Avas Gold 75mg/20mg/75mg Capsule\r
Actinin O 20mg Soft Gelatin Capsule\r
Azy 500mg Tablet\r
Aciloc D 10 mg/150 mg Tablet\r
Angizaar-H Tablet\r
Alsartan-H Tablet\r
Abvida-M 50/500 Eazy Glide Tablet SR\r
Acipsor 25mg Capsule\r
Asunra 400mg Tablet\r
Alka KCL Syrup\r
Agmamol 500mg Tablet\r
Amintoz Injection\r
Atorfit CV Gold 20 Capsule\r
Azitro 500mg Tablet\r
Act Nvp Tablet\r
Apxenta 30mg Tablet\r
Almotan 6.25 Tablet\r
Atropin Injection\r
Atrolet 10 Tablet\r
Algest SR 200 Tablet\r
Aldopam 500mg Injection\r
Amlosafe-LS 5/5 Tablet\r
Acetyl Salicylic Acid 50mg Tablet\r
Astharid Plus Tablet\r
Angizaar 50 Tablet\r
Auxen D 500mg/10mg Tablet\r
Apetox Syrup\r
Artamin 250mg Capsule\r
Amigold 50 Tablet\r
Atormac 20 Tablet\r
Aspisol 150 Tablet\r
Atorsave F Tablet\r
Actv 24 Tablet\r
Alene Gel\r
Advastat CV 10 Capsule\r
Amtas-E Tablet\r
Alphadol 0.5mcg Soft Gelatin Capsule\r
Arimidex 1mg Tablet\r
Anafranil 25mg Tablet\r
Arigaba 100 Tablet\r
ATZ 50 Tablet\r
Anadom 10mg/500mg Tablet\r
Allrite Tablet\r
Alakast FA 10mg/120mg/200mg Tablet\r
Azuvas 20-Gold Capsule\r
Atp 0.6mg Injection\r
Azitreat 500mg Tablet\r
Azuvas 10 Tablet\r
Adine-Plus Tablet\r
Atorin 10 Tablet\r
Amlace Tablet\r
Azento 500mg Tablet\r
Aldactone F Tablet\r
Aziagma 500mg Tablet\r
Adrenor 4mg Injection\r
Allerone-M Tablet\r
Azithral Eye Drop\r
Alfugress-D  Tablet SR\r
Azimac 500mg Tablet\r
Aldigesic Spas 80mg/100mg Tablet\r
Anneal 60mg/800mg/5mg Tablet\r
Arostat 10mg Tablet\r
Azitus XL 200  Suspension\r
Avessa 250 Inhaler\r
Amika 500mg Injection\r
Allerduo 20mg/10mg Tablet\r
Asar-CT 40/12.5 Tablet\r
Azithral 200mg/5ml Stat Liquid\r
Atorec-F Tablet\r
Avort Kit\r
Azuvas-F 20 Tablet\r
Almont LC 5mg/10mg Tablet\r
Atroped 0.01% Eye Drop\r
Adnurve SR Tablet\r
Adneon 6mg Injection\r
Algina 650 Tablet\r
Akme CT 10 Tablet\r
Alphacept-D 8 Tablet\r
Airwin-BF 400 Capsule\r
Altriz-M Tablet\r
Add App 2mg/5ml Syrup\r
Actiful 2.5mg Tablet\r
Ambrohist Plus Syrup\r
Amlibon 5mg Tablet\r
Almizol Cream\r
Aquadol Spas 20mg/50mg Injection\r
Adlene 0.1% Gel\r
Amlovas LS Tablet\r
Amlenox Oral Paste\r
Actin Tablet\r
Acenomac 2 Tablet\r
Anort 30 Tablet\r
ASA 50mg Tablet\r
Aclair Gel\r
Atecard D Tablet\r
Arden 500mg Tablet\r
Acer Plus Tablet\r
Aziford 250mg Tablet\r
Avva 250mg Tablet\r
Arava 10mg Tablet\r
Airtec FB 400 Inhaler\r
Anaflam 400mg/325mg Tablet\r
Antegy M 20mg/10mg Tablet\r
Acnex 20 Capsule\r
Amlosafe 2.5 Tablet\r
Azilide 200mg/5ml Dry Syrup\r
Amlokind TM 40mg/5mg Tablet\r
Amilab 500mg Injection\r
Atrolet F 10 Tablet\r
ATR-F Tablet\r
Amlong-Trio Tablet\r
Astin 10 Tablet\r
Atorfen 10 Tablet\r
Adapure Gel\r
Antegy Tablet\r
Amizen 10mg Tablet\r
Aldo TL 40 mg/5 mg Tablet\r
Azinix 500mg Tablet\r
Azivista 500mg Tablet\r
Azel 80 Capsule\r
Aspirin  50mg Tablet DR\r
Appe Eye Drop\r
Amcold 5 mg/60 mg Tablet\r
Azithral Pulse Tablet\r
Azpil 250mg Tablet\r
Acnovate-Trio Gel\r
Ascodex BR Syrup\r
Aldo AT 50 Tablet\r
AP 100mg/325mg Tablet\r
Albium 10mg Tablet\r
Adrelin Injection\r
Azidoq 500 Tablet\r
Acticort 10mg Tablet\r
Ambival 10mg Tablet\r
Aroxyl Syrup\r
Actv 24 M Tablet\r
Acucort 100mg Injection\r
Almolet Tablet\r
Azilide 200 Redimix\r
Algrot 120mg Tablet\r
Alsartan AM Tablet\r
Aline 10mg Tablet\r
Advastat Gold 75mg/10mg/75mg Capsule\r
Asthamon-L Tablet\r
Azimax 100 Dry Syrup\r
Ananda GB 400mg/10mg Tablet\r
Atorec CV 10 Capsule\r
Abdospas 20mg/500mg Tablet\r
Atropine Sulphate 0.6mg Infusion\r
Amity 10mg Tablet\r
Apticyp Syrup\r
Asporelix 0.25mg Injection\r
Alsar D 10mg/20mg Tablet\r
Azin 500mg Tablet\r
App L Syrup\r
Azivent 200mg Rediuse Suspension\r
Adabor Gel\r
ACT 500mg Tablet\r
Aziclass 200mg Syrup\r
Amitryptyline 10mg Tablet\r
Apotab 2 Sublingual tablet\r
Adbrom Free Eye Drop\r
Arvast CV 10 Capsule\r
Arthopan 250mg Tablet\r
Aeknil Injection\r
Ache X Tablet\r
Alday AM Tablet SR\r
Acegaba 100 Capsule\r
Akynzeo 300mg/0.5mg Capsule\r
Aldep H Tablet\r
Aromita Tablet\r
Abitol Tablet\r
Ambolev 5mg Tablet\r
Amikamac 500mg Injection\r
Actigaba NT 400mg/10mg Tablet\r
Adcapone Tablet\r
Artilage  Tablet\r
Azitough 500mg Tablet\r
Azicare 500mg Tablet\r
Advastat F 160mg/10mg Tablet\r
Actidol-DP Tablet\r
Alsartan 50 Tablet\r
Adaple 0.1% Gel\r
Atova 10mg Tablet\r
Apetiz Syrup\r
Aneket 10mg Injection\r
Alcinac Spas 80mg/100mg Tablet\r
Avas-EZ Tablet\r
Atlura 40 Tablet\r
Alrgee M 10mg/120mg Tablet\r
Atm-A Gel\r
AFM Tablet\r
Azysafe 500mg Tablet\r
Azacort 6 Tablet\r
Avemome 0.1% Cream\r
Antic 25mg Tablet\r
Arvast Gold 75mg/20mg/75mg Capsule\r
Alocet-M Tablet\r
Amis 100mg Tablet\r
Acnechio-M Tablet\r
Amigaba 300 mg/10 mg Tablet\r
Azeetop 500mg Tablet\r
Asacus Sachet\r
A2  Tablet\r
Admont-LC Tablet\r
Auxisoda-DS Tablet\r
Avinova 20mg Capsule\r
Arnold 250mg Injection\r
Atrovin Nasal Drops\r
Aminogen Eye Drop\r
Atocare 10mg Tablet\r
Ascoril Plus Tablet\r
Amlocard 5 Tablet\r
Altram Tablet\r
Azirox 500mg Tablet\r
Alfagaba 100 Tablet\r
Atarise 25mg Tablet\r
Amitin 10mg Tablet\r
Actide 0.1mg Injection\r
Alday Active 5mg Tablet\r
Alrax 25mg Tablet\r
Alorti-M Tablet\r
Avil NU 10mg Tablet\r
Altoran-CH 12.5 Tablet\r
Amizep H 12.5 mg/5 mg Tablet\r
Arorab 40mg Tablet\r
Ambcet Syrup\r
Aquadol 75mg Injection\r
Azilac 500mg Tablet\r
Adlumab 40mg Injection\r
Albical Plus Tablet\r
Anas Dee Gel\r
Alparazole 0.5mg Tablet\r
Amvasc 5mg Tablet\r
Avonza Tablet\r
Anafast TH 4mg/100mg/325mg Tablet\r
Androfil Gel\r
Abel-CT 40mg/12.5mg Tablet\r
Alfuzosin Tablet\r
Azukon-M  Tablet\r
Amenor 5mg Tablet\r
Axegliptin M 500mg/20mg Tablet SR\r
Avas Asp 10mg/75mg Capsule\r
Actame 20mg Tablet\r
Amloz TS Tablet\r
Acutrol 400 Tablet\r
Acid 20 Capsule\r
Allerone 5mg Tablet\r
Anxi FM Tablet\r
Ampause Tablet\r
Atosky Gold 20 Capsule\r
Azirest Tablet\r
Alten 10 Tablet\r
Awarene PF Eye Drop\r
Amilift 10mg Tablet\r
Alendate 70 Tablet\r
Acolate LP 2.5mg/10mg Tablet\r
Ariday 2.5 Tablet\r
Atecard 50 Tablet\r
Adgaba-NT Tablet\r
Azole 20mg Capsule\r
Azilin 500mg Tablet\r
Abamune Tablet\r
Anti CC Tablet\r
Amol 500mg Tablet\r
Andriol 40mg Capsule\r
Alocet XL Tablet\r
Aclasta 5mg/100ml Infusion\r
Abiratas 500mg Tablet\r
Acolate M Tablet\r
Alfunol 10mg Tablet\r
Angel S Syrup\r
Anxit Fort 0.5 mg/25 mg Tablet\r
Apitop Syrup\r
Atorsave Gold 20 Capsule\r
AT 10 Tablet\r
Atenex 50 Tablet\r
Aceron MR 100 mg/4 mg Tablet\r
Advog M 0.3 Plus Tablet\r
Andol 5mg Tablet\r
Addtrex Tablet\r
Azito 500mg Tablet\r
ATryp Plus Tablet\r
Azonate G Cream\r
Alzero Tablet\r
Azjoy Plus 0.5mg/10mg Tablet\r
Azivo 500mg Tablet\r
Alltop 0.25mg Tablet\r
Asta-4 Syrup\r
Agenon Softgel Capsule\r
Alviroz 10 Tablet\r
Advacan 0.5mg Tablet\r
Atorastin 40 Tablet\r
Alora 0.25mg Tablet\r
Azilup 250mg Tablet\r
Adol 200mg Tablet\r
Amolife 50mg Tablet\r
Acnezac 20mg Capsule\r
Adenocor 6mg Injection\r
A Mol 650mg Tablet\r
AD 10mg Tablet DT\r
Axonrich Tablet\r
Apnicid 40mg Tablet\r
Acuzith 500mg Tablet\r
ANAZOL 1 MG TABLET\r
Alcid Tablet\r
Azim 500mg Tablet\r
Ark 75mg Tablet SR\r
Amcard-LP Tablet\r
Azitex 500mg Tablet\r
Aptivin Syrup\r
Anglocet Tablet\r
Azifine 200mg/5ml Suspension\r
Avonir 300 Capsule\r
Azelast Eye Drop\r
ATV 10mg Tablet\r
Actiglipt M 500mg/20mg Tablet\r
Apivas 2.5 Tablet\r
Aplev 5mg Tablet\r
Aztel Trio 40mg/5mg/12.5mg Tablet\r
Admol Drop\r
Acefenac SP Tablet\r
Altuss DM Liquid\r
Acartex 50 Tablet\r
Aten-H 25 Tablet\r
Agidol Plus 5mg Tablet\r
Anxipose 2mg Tablet\r
Acegaba ME 100mg/500mcg Tablet\r
Alsore Gel\r
Azylaj 500mg Tablet\r
Aumento Injection\r
Alnacet M 5mg/10mg Tablet\r
Amitor 10mg Tablet\r
Applevit NPM Tablet SR\r
Advog 0.3 Tablet\r
Alcet M 5mg/10mg Tablet\r
Alfman 10mg Tablet\r
Alenix-M Tablet\r
Anetol 1000mg Infusion\r
Adrim 50mg Injection\r
Apeton Plus Syrup\r
Aptirich Syrup\r
Alwiz 40 Tablet\r
Azicold Plus Tablet\r
Adcef 300mg Capsule\r
Accurate 10 mg/150 mg Tablet\r
Acicaine Oral Gel\r
Amitop Plus H Tablet\r
Appet Syrup\r
Aptiwell Syrup\r
Amifru-S Tablet\r
Aaram Tablet\r
Anxil 0.25mg Tablet\r
Actiliv Syrup\r
Atorvatin AP 10/75 Capsule\r
Ancet 10mg Tablet\r
Aziron 500mg Tablet\r
Azix 500mg Tablet\r
Adapnil 0.1% Gel\r
Avical Softgel Capsule\r
Alphadol-C Soft Gelatin Capsule\r
Arropan 40mg Tablet\r
Aplaz 0.5mg Tablet\r
Alto 100mg Tablet\r
Arumin 50 mg/500 mg Tablet\r
Alten F 10/80 Tablet\r
Atozet 10 mg/10 mg Tablet\r
Accufine 20mg Softgel Capsule\r
Atro Eye Drop\r
Atheart 10 Tablet\r
Amoline 5mg Tablet\r
Alp 0.25mg Tablet\r
Allcet 5mg Tablet\r
Acutus-D Syrup\r
Azinol 500mg Tablet\r
Aramol AM 10mg/120mg/200mg Tablet SR\r
Antadict 250mg Tablet\r
Angizem DP 90 Capsule MR\r
Aspan-DSR Capsule\r
Abamune L 600 mg/300 mg Tablet\r
Antrenyl 5mg Tablet\r
Adglim M 2mg/500mg Tablet PR\r
Activa 50mg Tablet\r
Atrovast 40mg Tablet\r
Aquim 0.18% Eye Gel\r
Alikast L 5mg/10mg Tablet\r
Azonate GC Cream\r
Avillin 25mg Injection\r
Anikast L 5mg/10mg Tablet\r
Action 50mg/500mg Tablet\r
Alcort 6mg Tablet\r
Afineday Tablet\r
Acipan 40mg Tablet\r
Anoliv 300mg Tablet\r
Atorec EZ Tablet\r
Amtas HT Tablet\r
Ator 10mg Tablet\r
Atpark 50 Tablet\r
Atorin F Tablet\r
Alexcet 10mg Tablet\r
Antax 0.5mg Tablet\r
Atrosun Eye Drop\r
Asmita Tablet\r
All-Stat 40 Tablet\r
Angidil 500mg Tablet SR\r
Azitop 500mg Tablet\r
Azildac 80 Tablet\r
Aaramine 250 Capsule\r
Arrow 500 Tablet\r
Alzin 0.5mg Tablet\r
Appiliv Syrup\r
Aqueous Ultra Eye Drop\r
Avacard 5mg Tablet\r
Alvizine 10mg Tablet\r
Amenova 5mg Tablet\r
Adalirel 40mg Injection\r
ADC Gel\r
Atorvakind F 10mg/160mg Tablet\r
Acura Gel\r
Acicon 40mg Tablet\r
Amore 20mg Tablet\r
Actigaba 100mg Tablet\r
Azicure 500mg Tablet\r
Amtas LP Tablet\r
Audotic Ear Drop\r
Acebronk MFX 10mg/120mg/200mg Tablet\r
Airmont-L Tablet\r
Arsenox 10mg Injection\r
Aziken 500mg Tablet\r
Astibet Cream\r
Amicobal PG 10mg/75mg Tablet\r
Amlobet Tablet\r
Alfakim 500mg Injection\r
Amiva 500mg Injection\r
Adp 5mg Tablet\r
Alpus Syrup\r
Aptsure Syrup\r
Acnetoin Soft Gelatin Capsule\r
Azildac CT Tablet\r
Alz Plus  Tablet\r
Actorab-D Capsule SR\r
Alde 5mg Tablet\r
Afinitor 5mg Tablet\r
Aquasol C Oral Drops\r
AGA Tablet\r
Art Tablet\r
Aziom 500mg Tablet\r
Azil 500 Tablet\r
Atorec Gold 20 Capsule\r
AB Liv 300mg Tablet\r
Amitar 10mg Tablet\r
Apetone Syrup\r
Amizu 10mg Tablet\r
Aptiz Syrup\r
Amset 5mg Tablet\r
Apigrow Syrup\r
Aziz 500mg Tablet\r
Azith 500mg Tablet\r
Adina C Gel\r
Alzex 0.25mg Tablet\r
Axokine Injection\r
Atornet F 10mg/145mg Tablet\r
Amlod L 5 mg/5 mg Tablet\r
Azita 500mg Tablet\r
Abolish M Tablet\r
Adjoint gm Tablet\r
Actihair 5mg/5mg Tablet\r
Azidac 500mg Tablet\r
Artiflo 2 Tablet\r
Amchek-Z Tablet\r
Arirazo 5mg Tablet MD\r
Aldase-D 50mg/10mg Tablet\r
ASP 100mg/325mg/15mg Tablet\r
Amipace 100 Tablet\r
Amleod 5mg Tablet\r
Aurinorm 5 mg/2.5 mg Tablet\r
Azex 500mg Tablet\r
Alnacort 6mg Tablet\r
Auriase 5mg Tablet\r
Azcor 500mg Tablet\r
Amilip 5mg Tablet\r
Awarene T PF Eye Drop\r
Azure 500mg Tablet\r
Alidil M 5 mg/10 mg Tablet\r
Acdap Duo Gel\r
Amipox-H Tablet\r
Antigrain Tablet\r
Appamide Plus Eye Drop\r
Azobat 500mg Tablet\r
Alphadopa L Tablet\r
Azital-LB 500 Tablet\r
Atorem 20mg Tablet\r
Ambulex M Tablet\r
Affocal-CT Softgel\r
Azolet 50mg Tablet\r
Axn 500mg Tablet\r
Azid 250mg Tablet\r
Ablu 50mg Tablet\r
Altonil LS 5 Tablet\r
Alzam 0.5mg Tablet\r
Amul 50mg Tablet\r
Amitag 10mg Tablet\r
Anshicet M 5mg/10mg Tablet\r
Azfex M 120mg/10mg Tablet\r
Atorstin 10mg Tablet\r
Aspirose 10mg/75mg Capsule\r
Adaqueen 0.1% Gel\r
AL 5mg Tablet\r
Adcyclo Tablet\r
Azilet 500mg Tablet\r
Airflow HD Tablet\r
Amlong CT Tablet\r
Amlovas S 2.5mg Tablet\r
Almetfor 500mg Tablet\r
Alfence Tablet\r
Aldol Tablet\r
Atorsave EZ 10 Tablet\r
Acidcure Syrup\r
Alcure FM 10mg/120mg Tablet\r
Azolam 0.5mg Tablet\r
Amlopen 5mg Tablet\r
Azilura 40 Tablet\r
Amijoy 50 Tablet\r
Aminodrip Infusion\r
Alfagaba NT 300 mg/10 mg Tablet\r
Amitreat 10mg Tablet\r
Avocort 6mg Tablet\r
Alenost 70mg Tablet\r
AA 5 Tablet\r
Aquashine 24 Tablet\r
Almont FX 10mg/120mg Tablet\r
AZT 500 Tablet\r
Amidep 25mg Tablet\r
Albrim Lst Eye Drop\r
Aquamide 20 mg/50 mg Tablet\r
Arcopan D 10mg/40mg Tablet\r
Atrmin 250mg Capsule\r
Azo 500mg Tablet\r
Aziforce 500mg Tablet\r
Angirex Tablet\r
Amtiva AT 5mg/50mg Tablet\r
Abmont LC 5mg/10mg Tablet\r
Almokast 5mg/10mg Tablet\r
Alwax Ear Drop\r
Azam 500mg Tablet\r
Artagen 250mg Tablet\r
Anxifly Tablet\r
Alock E TH 60mg/4mg Tablet\r
Ambulax-HD Tablet\r
Airmont LC 5mg/10mg Tablet\r
Azonate Cream\r
Ampine 5mg Tablet\r
Acytine Tablet\r
Amlodac-H Tablet\r
Adylin-PGN Tablet SR\r
Azilear 500mg Tablet\r
Acarcip 50 Tablet\r
Alt-FM Tablet\r
Agical-SG Softgel Capsule\r
Androz 25mg Tablet\r
Amlod 5mg Tablet\r
Acdof 40mg Injection\r
Albamine 100mcg Tablet\r
Ahabir Tablet\r
Aricof-D Syrup\r
Acmacal 333mg Tablet\r
Alporate Syrup\r
Azicof Syrup\r
Amlokem AT 5 mg/50 mg Tablet\r
Abituss DX Syrup\r
Atcor 20mg Tablet\r
AP-Fast Syrup\r
Altrox 0.5mg Tablet\r
Azijet 500 Tablet\r
Acidip S Syrup\r
Atorica 10 Tablet\r
Atril 10mg Tablet\r
Azarid 50mg Tablet\r
Astharid Expectorant\r
Aziliz 500mg Tablet\r
Arthocare 250mg/200mg Capsule\r
Aclotil 75mg Tablet\r
Azinet 500mg Tablet\r
Azincure 500 Tablet\r
Amital 10mg Tablet\r
Abura 500 Tablet\r
Almitak 10mg Tablet\r
Aztric CT 12.5 Tablet\r
Amlopen AT 5 mg/50 mg Tablet\r
Arimip 25mg Tablet\r
Alinfec 500mg Injection\r
Actizer Syrup\r
Alleviate Tablet\r
Altime CF Jr Syrup\r
Aritop MS Aqeous Gel\r
Alnex NT 75mg/10mg Tablet\r
Anto 40mg Tablet\r
Ameto-G2 Tablet PR\r
Acugesic 50mg Injection\r
Advin Tablet\r
Akroz Tablet\r
Acefen 100 mg/125 mg Tablet\r
AM Dopa 250mg Tablet\r
Arkocet 5 Tablet\r
Anxisure 0.5mg/10mg Tablet\r
Azispan 500mg Tablet\r
Abicet-M Tablet\r
Amoline-AT Tablet\r
Albicet M 5mg/10mg Tablet\r
Apimax Syrup\r
Amcet 5mg Tablet\r
Anaflam P 100 mg/125 mg Suspension\r
Adraclor Injection\r
Apel G 2 mg/275 mg Syrup\r
Arpan 40mg Tablet\r
Azukon Tablet\r
Amlode 5 Tablet\r
Aminophylin Injection\r
Azitec 500mg Tablet\r
Aclizac 75mg Tablet\r
Anxiwill 0.5mg Tablet\r
Aztec 500mg Tablet\r
Aboros 20mg Tablet\r
Amodip-AT Tablet\r
Atovas 20mg Tablet\r
Alpaz 0.5mg Tablet\r
Arocort 6mg Tablet\r
Aspa 500mg/250mg Tablet\r
Astawin 10mg Tablet\r
And 25mg Injection\r
Ann 40mg Tablet\r
Allermet 120mg Tablet\r
Ace-Coxib 90 Tablet\r
A Rex 25mg Tablet\r
AIG D 10mg/20mg Capsule\r
Apetite Syrup\r
Alphadopa 500 Tablet\r
Agonil 5mg Tablet\r
Aziter 500mg Tablet\r
Amalzol-DSR Capsule\r
Actamid 250mg Tablet\r
Alastin AG Syrup\r
Aldryl Soft Gelatin Capsule\r
Admark Gel\r
Actowin 0.05% Nasal Drops\r
Akukold Tablet\r
Apxaban 2.5 Tablet\r
Almag O Oral Gel\r
Alcysta 500mg/150mg Tablet\r
Ambrotus C Syrup\r
Anxicalm 0.5mg Tablet\r
Azizoom 500mg Tablet\r
Anocream Cream\r
Anadecon Tablet\r
Azimol 500 Tablet\r
Apolar NT 75 Tablet\r
Arotex 25mg Tablet\r
Amazil 10mg Tablet\r
Atosky 10mg Tablet\r
Almazine 2.5mg Tablet\r
Anacort 1% Cream\r
Alkem Plus Syrup\r
AZ 250mg Tablet\r
Alten A 10 Capsule\r
Amp 100mg Tablet\r
Anglopar 500mg Tablet\r
Absopan 40mg Tablet\r
Adbpo Gel\r
Alcoxib 90mg Tablet\r
Azomarc 500mg Tablet\r
Anxicure 0.5mg Tablet\r
Azitheo 500 Tablet\r
Alvocet M 5mg/10mg Tablet\r
Auriase M 5mg/10mg Tablet\r
Arasid 100mg Injection\r
Alpanol 0.25 mg/20 mg Tablet\r
Acarboz 50mg Tablet\r
Aceford Max Tablet\r
Almax 0.25mg Tablet\r
Alfex 180mg Tablet\r
Aceto Plus  100 mg/500 mg Tablet\r
Apicare Syrup\r
Amlostar A Tablet\r
Acicheck D Capsule SR\r
Actopan D 30mg/40mg Capsule SR\r
AB-Rozu 10 Tablet\r
Amaday 10mg Tablet\r
Antab Tablet\r
Above 5 Tablet\r
Atorvafine TG 10mg/160mg Tablet\r
Arokast L 5mg/10mg Tablet\r
Anxifit AM 50mg/10mg Tablet\r
ARTHEAL 750MG/50MG/250MG TABLET\r
Azital 500mg Tablet\r
ACTAMIDE 250MG TABLET\r
Aeocal Max Softgel Capsule\r
AMC 500 Tablet\r
Azithrin 500mg Tablet\r
Atortrue F 10mg/145mg Tablet\r
Acidom 10 mg/150 mg Tablet\r
Azotas 50mg Tablet\r
Angivex 2.6 SR Tablet\r
Artigesic 100 mg/162.5 mg Suspension\r
Aquapam Injection\r
Apnicid D 30mg/40mg Capsule SR\r
Amlovent AT 5mg/50mg Tablet\r
Avmont L 5mg/10mg Tablet\r
Atorvatin Gold 20/75/75 Capsule\r
Apitane Syrup\r
Ascodex Mintz Ctz Syrup\r
Apyridine P 100mg/325mg Tablet\r
Actigaba M 100mg/1500mcg Tablet\r
Acicare 40mg Tablet\r
Advance Lube Eye Drop\r
Actimol 50 mg/500 mg Tablet\r
Aurofort Opthalmic Suspension\r
Anxynil M 0.5mg/10mg Tablet\r
Azigard 500mg Tablet\r
Atos Cv 10mg/75mg Tablet\r
Alencuf DX Syrup\r
Avosic 10mg/10mg/2.5mg Tablet\r
Azithral Stat  100mg Tablet\r
Atvas 10mg Tablet\r
Azitis 500 Tablet\r
Adenoz 6mg Injection\r
AIG 20mg Capsule\r
Anemol 1000mg Infusion\r
Adapic C Gel\r
Alnamet Myo 500mg/600mg Tablet\r
Acephyl-FM Tablet\r
Actimin 1000mg Tablet\r
Adp AT 5mg/50mg Tablet\r
Av Force 100mg Tablet\r
Adhestop 25000IU Injection\r
Astifine 1mg Tablet\r
Appcyp Syrup\r
Alenfast 50mg Tablet\r
Amotus Syrup\r
Arixtra 7.5mg Injection\r
ATR 40mg Tablet\r
Aztel 40mg Tablet\r
Apiz 5mg Tablet MD\r
Almet 10mg Tablet\r
Amlokem 5mg Tablet\r
Acetol 200mg Tablet\r
Axant 50mg/400mg Tablet\r
Active Cold M 5mg/10mg Tablet\r
Adblock AT 5 mg/50 mg Tablet\r
Amizep 25 mg/10 mg Tablet\r
Acelife Plus 500 mg/15 mg Tablet\r
Amica 500mg Injection\r
Andreva 75mg Tablet SR\r
Alfil 5mg Tablet\r
Aldosin Capsule\r
Arminol 20mg Tablet\r
Azek 500mg Tablet\r
Anxirid 10mg Tablet\r
Alcocet-M Tablet\r
Aztel MT 40mg/25mg Tablet\r
Acugesic T 500 mg/37.5 mg Tablet\r
Amo-Mip 10 Tablet\r
Azires 500mg Tablet\r
Axitan 2 Tablet\r
Adblock 5mg Tablet\r
Ampril 5mg/5mg Tablet\r
Amihope 10mg Tablet\r
Abcixirel 10mg Injection\r
Azmet-VG 2mg/500mg/0.2mg Tablet\r
Albaquin 20% Cream\r
Alzym Oral Gel Sugar Free\r
Adamycin Gel\r
Anucort 6mg Tablet\r
Axovir 500mg Injection\r
Anximat 0.5mg/10mg Tablet\r
Azasis 50mg Tablet\r
Alexo 180mg Tablet\r
Azomag-O Oral Gel Sugar Free\r
Arbazeal-ES 40 Tablet\r
Alonxit 0.5mg/10mg Tablet\r
Aricet L 5mg Tablet\r
Amsha 10mg Tablet\r
Atroplen 10mg Tablet\r
Arixib 90 Tablet\r
Abiron 250mg Tablet\r
Azonate C Cream\r
Azithcin 250 Tablet\r
AX Cold Syrup\r
Asmygaba-NT Tablet\r
Axatol 20IU Infusion\r
Avobi 50mg Tablet\r
Anzavir-R Tablet\r
Azidos 500mg Tablet\r
Above 5-D Capsule\r
Acethama-FM Tablet SR\r
Atorday 10mg Tablet\r
Alace 600mg Tablet\r
Aricam 20mg Tablet\r
Alnol 100mg Tablet\r
Azirite 500mg Tablet\r
Abclopid A 75 Capsule\r
Antichol 2mg Tablet\r
Anosam 1mg Tablet\r
Alde Plus CX Tablet\r
Atorvee 10mg Tablet\r
Abdocool Tablet\r
Anglospas 10 mg/250 mg Tablet\r
Amlomed 5mg Tablet\r
Azirol 500mg Tablet\r
Azik 500mg Tablet\r
Apitol 4mg Tablet\r
Alidil 5mg Tablet\r
Antiflux-D Capsule SR\r
Actopan 40mg Tablet\r
Allopurizol 300 Tablet\r
Aspo 75 Tablet\r
Adequet 25 Tablet\r
Amloz L  Tablet\r
Azal 500 Tablet\r
Atro Injection\r
Alvokast LC 5mg/10mg Tablet\r
Anxifree Tablet\r
Anxizide 10mg Tablet\r
Aknea 20 Softgel Capsule\r
Apcyp-T Syrup\r
Asthacold Tablet\r
Anmol 50mg/500mg Tablet\r
Amino 500 Injection\r
Amanza M 1mg/500mg Tablet\r
Aqua Ultra Eye Drop\r
Aptifresh 0.5 mg/10 mg Tablet\r
Apz 10 Tablet\r
Alfabet PF Eye Drop\r
Azimin 500mg Tablet\r
Azafly 50mg Tablet\r
Asthesia Cream\r
Avitla 500mg Tablet\r
Atrop Eye Drop\r
Acmeglim-MV 2 Tablet SR\r
Ameox 10mg Tablet\r
Actodol-P Tablet\r
Alleto-LM Tablet\r
Admetral 400mg Tablet\r
Alecloz 180 Tablet\r
Alfustat 10mg Tablet\r
Amlodose 5 Tablet\r
Amiford 10mg Tablet\r
Alsatinib Tablet\r
Amiz 500mg Injection\r
Axipan 40mg Tablet\r
Aziro 500mg Tablet\r
Alcid S Syrup\r
Antiplar 75mg Tablet\r
Afdiz 500mg Tablet\r
Abraxane 100mg Injection\r
Aidpan-D Tablet\r
Ascotus Syrup\r
Amaze 20mg Capsule\r
Anxidol 25mg Tablet\r
Aziresp 250 Tablet\r
Angicam-H 5mg/12.5mg Tablet\r
Acitec D 10mg/20mg Capsule\r
Azipen 500mg Tablet\r
Azbact 500mg Tablet\r
Alkali-P Tablet\r
Aziboom 500mg Tablet\r
Abevmy 400mg Injection\r
Azic 500 Tablet\r
Apit Syrup\r
Azad 500mg Tablet\r
Adwin 500mg Tablet\r
A Tret 10mg Capsule\r
Alrega-NT Tablet\r
Atenova 50mg Tablet\r
Acirab-DSR Capsule\r
Aequimycin 500mg Tablet\r
Artelube Eye Drop\r
Apitus Syrup\r
Alnagest 200 SR Tablet\r
Albavir Tablet\r
Arya Liv 300mg Tablet\r
Atekind 50mg Tablet\r
Axepine 50mg Tablet\r
Azitar 500mg Tablet\r
Azidoc 500mg Tablet\r
Acupain 50mg Capsule\r
Atokem 10mg Tablet\r
Atecard-AM Tablet\r
Afo Kit 1000 mg/750 mg/150 mg Tablet\r
Anzocalm 0.25 mg/20 mg Tablet\r
Anzy 500mg Tablet\r
Aspivas 10 mg/75 mg Capsule\r
Acestine T Tablet\r
Argex 500mg Capsule\r
Apnicaf Injection\r
Azinova 500mg Tablet\r
Ambrolite St 100 mg/30 mg/2 mg Tablet\r
Anspas 20mg/500mg Tablet\r
Alevict Plus Tablet\r
Amtop 25mg Tablet\r
Amgro Syrup\r
Agafin Tablet\r
Azidol 500mg Tablet\r
Azicon 500mg Tablet\r
Amitide Tablet\r
Acosil-D Tablet\r
Astegra 180mg Tablet\r
Abtelmi 40mg Tablet\r
AB 500mg Tablet\r
Alentra 40mg Tablet\r
Ancolam 0.25mg Tablet\r
Aztic 250mg Tablet\r
Acetam 650mg Tablet\r
Atormed 10mg Tablet\r
Antel 40mg Tablet\r
Aladin 120mg Tablet\r
Acefil BD 150mg/5mg Tablet\r
Alltide D 5mg Tablet\r
Alnamax GM 750mg/50mg/250mg Tablet\r
Aparin Cream\r
Apitone Plus Oral Drops\r
Axid Capsule\r
Astha Paed Syrup\r
Algirest M Syrup\r
Amiur 5mg Tablet\r
Albipin AT 5mg/50mg Tablet\r
Acidoseal D 30mg/40mg Capsule\r
Auribact Ear Drop\r
Aldef 6mg Tablet\r
Atrocin Eye Ointment\r
A Cold 5mg/500mg/30mg Tablet\r
Azinetra 500mg Tablet\r
Atret 0.05% Cream\r
Axid O Suspension\r
Aciraz-DSR Capsule\r
Alpan 40mg Tablet\r
Adoclin Gel\r
Aboliv UD 300mg Tablet\r
Avnext 500 Tablet\r
Armom F Cream\r
Amtipax 10mg Tablet\r
Apliff Syrup\r
Amidol Tablet\r
Alcoxia-P Tablet\r
Audi 250 Tablet\r
Alfunol D 10mg/0.5mg Tablet\r
Amlowel AT 5mg/50mg Tablet\r
Alrest 0.5mg Tablet\r
Actinocin 0.5mg Injection\r
Amitias Plus 12.5mg/5mg Tablet\r
Azipac 500mg Tablet\r
Arsulide P 100 mg/350 mg Tablet\r
AMIN-A 5MG/50MG TABLET\r
Adyom 40mg Tablet\r
Acetec 25mg Capsule\r
Azzen 500 Tablet\r
Artisid 25mg Capsule\r
Amtrex 10mg Tablet\r
Amiset 50mg Tablet\r
AVN Plus Tablet\r
Adebile 300 Tablet\r
A Vin 10mg Tablet\r
Avopan-D 10mg/40mg Tablet\r
Allord M 5mg/10mg Tablet\r
Amize 12.5 mg/5 mg Tablet\r
Azimycin 500mg Tablet\r
Athrovas ASP 10mg/75mg Capsule\r
Antispas-K 20mg/50mg Tablet\r
Azni 500mg Tablet\r
Acecort 40mg Injection\r
Azitrex 500 Tablet\r
Anarzole 1mg Tablet\r
Atrosure 10mg Tablet\r
Advamab 100mg Injection\r
Apion Syrup\r
Aldrosis Tablet\r
Astat 10mg Tablet\r
Antispasmin DS 80mg Tablet\r
Abcid 20mg Capsule\r
Alveocic-FT Rotacap\r
Azitech 500mg Tablet\r
Atazor-R 300mg/100mg Tablet\r
Atopil 10mg Tablet\r
Astepan-DSR Capsule\r
Azitek 500mg Tablet\r
Agicet LC 5mg/10mg Tablet\r
Abatitor 250mg Tablet\r
Abetorox 90 Tablet\r
Alfexo M 10mg/120mg Tablet\r
Apolar 75mg Capsule\r
Ambrohist S Syrup\r
Azacytin Injection\r
Aramol-M Tablet\r
Aripant 40mg Tablet\r
Alvocet 5mg Tablet\r
Azicel 500mg Tablet\r
Aldotone 50mg Tablet\r
Alexza Tablet\r
Alltop P 0.25mg/20mg Tablet\r
Aptimust Oral Drops\r
Actinorm 10mg Tablet\r
Airvoiz M 5mg/10mg Tablet\r
Ascort 6mg Tablet\r
Alnil Tablet\r
Altra P 4mg/325mg Tablet\r
Ancerin 50mg Capsule\r
Atosta 10 Tablet\r
Almantin 5mg Tablet\r
Alspas Tablet\r
Abtorsmed 10 Tablet\r
Acampcon 333 Tablet\r
Amnuring P Tablet SR\r
Albicaine Syrup\r
Algo 10mg Tablet\r
Aziros 500mg Tablet\r
Arokast 5mg/10mg Tablet\r
Arocin 500mg Tablet\r
Azibrand 500mg Tablet\r
Aropat Eye Drop\r
Alten C 10 Capsule\r
A Clin Gel\r
Amiur H 2.5mg/25mg Tablet\r
Alimta 500mg Injection\r
Amlotel-AT Tablet\r
Apifil M 0.1% Cream\r
Andial Liquid\r
Adecort 6mg Tablet\r
Addurso 300 Tablet\r
Apgest Syrup\r
Apiron Syrup\r
Abokit Tablet\r
Acemont Tablet\r
Azen P Tablet\r
Asnim-P Tablet\r
Atosmec PGN 75mg/10mg/1500mcg Tablet\r
Androl 16mg Tablet\r
Adalimac 40mg Injection\r
Alday Cold Tablet\r
Actmin 1000mg Tablet\r
Alve LC 5mg/10mg Tablet\r
Ali M 500mg Tablet\r
Acneof 20 Soft Gelatin Capsule\r
Aziflex 500mg Tablet\r
Atosol Gold 75mg/20mg/75mg Capsule\r
Algic LS Eye Drop\r
Amilite H 12.5mg/5mg Tablet\r
Adabest Gel\r
Adenoject 3mg Injection\r
Agirest 500 Tablet\r
Amlonova 5mg/50mg Tablet\r
Anticlot 75 Tablet\r
Azomax 250mg Capsule\r
Aclon-TP Tablet\r
Axocobal NP Tablet SR\r
Alfapsin D 50mg/50000IU Tablet\r
Avosun Tablet\r
Amifull 10 Tablet\r
Amacot 6mg Tablet\r
Acebrel FM 10mg/120mg/200mg Tablet\r
Adorg C Gel\r
Azilta T 40 Tablet\r
Aram 100mg/500mg Tablet\r
Agivog M 0.3 Tablet SR\r
Azithron 500mg Tablet\r
Axcet M Tablet\r
Abllin-LC Tablet\r
Ashmont-M Tablet\r
Ardome.SR Capsule\r
Anxon 10mg Tablet\r
Amilia 10mg Tablet\r
Alzine L Tablet\r
Azicor 500mg Tablet\r
Alicin 500mg Tablet\r
Azopil 500mg Tablet\r
Adclin Gel\r
Acizole D 10mg/20mg Capsule\r
Altriz 5 Tablet\r
Axonorm NP 75mg/10mg/1500mcg Tablet SR\r
Arigaba ME 100mg/500mcg Tablet\r
Atorwin 10mg Tablet\r
AMINOL 5MG/50MG TABLET\r
Azithra 100mg Oral Drops\r
Anxilor 2mg Tablet\r
Azidel 500mg Tablet\r
Ambrowin-DX Expectorant\r
Alnase-TP Tablet\r
Acetynet 600 Tablet\r
Azone 500mg Tablet\r
Afqure Ear Drop\r
Acnon 0.025% Gel\r
Angelova 100 Tablet\r
Auxib 90mg Tablet\r
Amlin 5mg Tablet\r
Anadol P 37.5mg/325mg Tablet\r
Artisone M 4mg Tablet\r
Addcure Cream\r
Amitrend 200mg Tablet\r
Arpidon 10mg Tablet\r
Acitinext 25 Capsule\r
Axofit-GNT Tablet\r
Aripiren 10mg Tablet\r
Atovin 10mg Tablet\r
Adorg B Gel\r
Alcoxia-MR Tablet\r
Azirab 20mg Tablet\r
Atazest 25mg Tablet\r
Atiza M Syrup\r
Azimox 500mg Capsule\r
Aptic Syrup\r
Aximol-M Suspension\r
Astadin 10mg Tablet\r
Apticare Oral Drop\r
Acfree 10mg Tablet\r
Avenor-P Tablet\r
Airkast-FX Tablet\r
Atpent-DSR Capsule\r
Apitise Syrup\r
Azar 500mg Tablet\r
Adrole 0.5mg Tablet\r
Asmotone Liquid\r
Atorwal 10mg Tablet\r
Azipos 500 Tablet\r
Acticin 500mg Tablet\r
Ataxia-G 400 Tablet\r
Azicin 250mg Tablet\r
Amlodip 5mg Tablet\r
Acicod 10mg Tablet\r
Alzitin 5 Tablet\r
Ananda Tablet\r
Amipox 25 mg/10 mg Tablet\r
Aziquest 500mg Tablet\r
Adrovit Z Syrup\r
Anxital M 0.5mg/10mg Tablet\r
Amilite Plus 25mg/10mg Tablet\r
Aflur Eye Drop\r
Apijen Syrup\r
Arsulide D 20 mg/100 mg Tablet\r
Acnemac 500mg Tablet\r
Alokoff Syrup\r
Ancept-S Tablet DR\r
Azitom 500mg Tablet\r
Anxibrium T Tablet\r
Atorise Asp 20mg/75mg Capsule\r
Abetrol D 10mg/20mg Tablet\r
Ampine AT 5mg/50mg Tablet\r
Aziton 500mg Tablet\r
Anacin Multipain 400 mg/40 mg Tablet\r
Alispan 10mg Tablet\r
Adsleep 10mg Tablet\r
Alviroz F 145mg/10mg Tablet\r
Aptitrust Syrup\r
Aziser Plus 200mg/250mg Tablet\r
Ankon 90 Tablet\r
Angiografin 65% Injection\r
Awtor 20mg Tablet\r
AM-Urs 150 Tablet\r
Azidon 500mg Tablet\r
Amlovas CH 5 mg/12.5 mg Tablet\r
Amloten 5 mg/50 mg Tablet\r
Arpin 25mg Tablet\r
Azox P 0.25mg/10mg Tablet\r
Atortin 10mg Tablet\r
Azigood 500mg Tablet\r
Alvikoff DX Syrup\r
Activa P Tablet\r
Asicold Plus 10mg/500mg/30mg Tablet\r
Amlovin 5mg Tablet\r
Apgesic-S Tablet\r
AB Cort 6mg Tablet\r
Acefan TH 4mg/100mg/325mg Tablet\r
Auromide Plus Eye Drop\r
Azibit 500 Tablet\r
Arpimune-O 100mg Capsule\r
Angitor 10mg Tablet\r
Ascam D Syrup\r
Amlot 5mg Tablet\r
Afdiloc 300mg Tablet\r
Analar Gold 1.5% Eye Drop\r
Amitryplin 10 Tablet\r
Arpit 10 Tablet\r
Ayzeecon Eye Ointment\r
Atzine 10mg Tablet\r
Aciv 800mg Tablet\r
Aceten 25mg Tablet\r
Asivol A 5mg/2.5mg Tablet\r
Acidoseal 40mg Tablet\r
Alfree Tablet\r
Albimol 650mg Tablet\r
Azostar 500mg Tablet\r
Azipan 500mg Tablet\r
Acirab 20mg Tablet\r
Acipro 500mg Tablet\r
Alvis 500 Tablet\r
Apipure Syrup\r
Apentral-D 10mg/40mg Tablet\r
Apeat 4mg Tablet\r
Aquiti 50mg Tablet\r
Ambrocet 5mg/60mg Tablet\r
Azimune 50mg Tablet\r
Alnacet 5mg Tablet\r
Aflar 500mg/250mg Tablet\r
Abgates D 10mg/20mg Tablet\r
Amimind 100 Tablet\r
Azikaa DS Syrup\r
Alcocid 1000mg/20mg Syrup\r
Atorget 10 Tablet\r
Azpar 100mg/325mg Tablet\r
Aztel AM 40mg/5mg Tablet\r
Apizen Syrup\r
Asloc Tablet\r
Apisure 2mg/275mg Syrup\r
Atfour 40mg Tablet\r
Astro 10mg Tablet\r
Airovis L 5mg/10mg Tablet\r
Amlomark 5mg Tablet\r
Algicure-M Tablet\r
Amlovas SN 5 mg/2.5 mg Tablet\r
Azilite 500mg Tablet\r
Amifree 10 Tablet\r
Aconreb-DSR Capsule\r
Aspo AV 75 Capsule\r
Atol AM Tablet\r
Anvitop-DSR Capsule\r
Anim P 100mg/500mg Tablet\r
Atolife F 10mg/160mg Tablet\r
Apitize Syrup Sugar Free\r
Atora 10mg Tablet\r
Afra Z Syrup\r
Abolish-FX 120 Tablet\r
Artaz 15mg Tablet\r
Accare Gel\r
Aurocaine Eye Drop\r
Akuminic Tablet\r
Azizen 500mg Tablet\r
Azinex 500mg Tablet\r
Atorest 10mg Tablet\r
Adicid 40 Tablet\r
Androrise Gel\r
Atomus Ointment\r
Alcob CZ Soft Gelatin Capsule\r
Api On Syrup\r
Aldetel 40mg Tablet\r
Apewin LT 2 mg/275 mg Syrup\r
Asthamax AX 400mg/30mg Tablet\r
Abdocin DS 80mg/250mg Tablet\r
Arropan D 30mg/40mg Capsule SR\r
Ampiliv M Tablet\r
Azilife 500mg Tablet\r
Azitron 500mg Tablet\r
Acicet 400mg Tablet\r
AC Z Tablet\r
Asic 50mg Tablet\r
Atoran CV 10mg/75mg Tablet\r
Azustan 500 Tablet\r
Allegix 120mg Tablet\r
Apitase Syrup\r
Ampicon 50mg Tablet\r
Alive 20mg Tablet\r
Alegrid M 10mg/120mg Tablet\r
Anxozeal 10mg Tablet\r
Asidrop D 10 mg/20 mg Tablet\r
Azigo 500 Tablet\r
Almefkem 250 DT Tablet\r
Azicom 500mg Tablet\r
Artisol 10mg Tablet\r
Azqure 1% Eye Ointment\r
Amisure 100mg Tablet\r
Atr AP 10mg/75mg Capsule\r
Amlomore AT 5mg/50mg Tablet\r
Atorniz 20mg Tablet\r
Azistar 500mg Tablet\r
Albiflam SP Tablet\r
Adblock MT 5mg/50mg Tablet\r
Aardex 4mg Injection\r
Aziqub 500mg Tablet\r
Azitas 500mg Tablet\r
Aciden 40mg Tablet\r
Azot 6mg Tablet\r
Acirax Cream\r
Adrena 2mg Injection\r
Acodac 20 Capsule\r
Ancept Tablet\r
Azetor 500mg Tablet\r
Avocold Tablet\r
Ancolol 0.25 mg/10 mg Tablet\r
Ace TP 4mg/100mg/325mg Tablet\r
Alspas-D Tablet\r
Anoxilin 40mg Injection\r
Atorniz-C Capsule\r
Adfil 6mg Injection\r
Analog P 37.5mg/325mg Tablet\r
Avrax 25mg Tablet\r
Alfunex 10mg Tablet\r
Ascovit C 1500mg Injection\r
Asmabron-N Tablet\r
Aldo L Tablet\r
Aptidor Syrup Pineapple\r
Aptine Syrup\r
Amlokem M 5/50 Tablet\r
Acu Plus 100mg/325mg Tablet\r
Acidlow D 30mg/20mg Capsule SR\r
Anto D 10mg/40mg Tablet\r
Abanor Plus Tablet\r
Azox 0.25mg Tablet\r
Atroven 20mg Tablet\r
Arileev-M 5mg/10mg Tablet\r
Azimira 500mg Tablet\r
AH Plus Tablet\r
Abdotic Plus Tablet\r
Amitryp 10 Tablet\r
Amalt 50 Tablet\r
Aldep C Tablet\r
Atriz 10mg Tablet\r
Alkof SF Syrup\r
Azithro Max 500mg Tablet\r
Adams Delight 100mg Tablet\r
A-Bec Tablet\r
Adcin Gel\r
Ataron Eye Drop\r
Abex-DSR 30mg/20mg Capsule\r
Andom 10mg/150mg Tablet\r
Alvipan-DSR Capsule\r
Amival 50 Tablet\r
Azupan 40mg Tablet\r
Anical D Tablet\r
Alercold-Plus Tablet\r
Allocid 20 Tablet\r
Aziriv 500mg Tablet\r
Alcofen 10 Tablet\r
Atipam 2mg Tablet\r
Aridef 6 mg Tablet\r
Atorstin CV 20mg/75mg Capsule\r
Afocoxib MR 60mg/4mg Tablet\r
Alphasan-Trio Tablet\r
Algine 10mg Tablet\r
Adsure Gel\r
Arizine 10mg Tablet\r
Acidcut Tablet\r
Atrisol Eye Drop\r
Alphalan 5mg Tablet\r
Amigo 500mg Injection\r
Aaiso 20mg Soft Gelatin Capsule\r
Alcast M 5mg/10mg Tablet\r
Alveotio 9 Inhaler\r
Akubliss Tablet\r
Azthris 500 Tablet\r
Anset OR 4mg/150mg Tablet\r
Azmi 500 Tablet\r
Amiodon 100mg Tablet\r
Aquatel 40 Tablet\r
Amijet 500mg Injection\r
Alexo M 10mg/120mg Tablet\r
Apitaz Syrup\r
Altracid 40mg Tablet\r
Axzyb Tablet\r
Anastra 1mg Tablet\r
Amidase D 50mg/10mg Tablet\r
Atril-H Tablet\r
Arolem 5mg Tablet\r
Azibon 500mg Tablet\r
Azoo 500 Tablet\r
Arthlast Tablet\r
Axinac Nano Gel\r
Actorab 20 Tablet\r
Alrin Plus Tablet\r
Avril-D Syrup\r
Aspidol Tablet\r
Angiblock 5mg Capsule\r
Atarp 10mg Tablet\r
Antiflam 400 mg/650 mg Tablet\r
Arniwax Ear Drop\r
Alfresh 0.5mg Tablet\r
Amirex 200mg Tablet\r
Atorkas 10mg Tablet\r
Analtra P Tablet\r
Alfastat Gold 20 Capsule\r
Azica 500mg Tablet\r
Algic Plus Eye Drop\r
Aviglen MF Tablet\r
Acnetreat 0.05% Cream\r
Azimuth 500mg Tablet\r
Adetor 90mg Tablet\r
Anziolet 75mg Tablet\r
Atrostat 10mg Tablet\r
Asthacure Plus Syrup\r
Alecta 100mg/325mg Tablet\r
Actinac TH 4mg/100mg/325mg Tablet\r
Altaxel 100mg Injection\r
Amicaba 125mg Injection\r
Aritel-H 40mg/12.5mg Tablet\r
Aldetel H 40mg/12.5mg Tablet\r
Azithoril AP 4mg/100mg/325mg Tablet\r
Antiban Asp 75 mg/75 mg Capsule\r
Azicox 500mg Tablet\r
Amine 500mg Injection\r
Aceno 1mg Tablet\r
Azifem 500mg Tablet\r
Allrite D 5mg/120mg Tablet\r
Alcimo 5mg/10mg Tablet\r
Allofine 100 Tablet\r
Atronir Injection\r
Arpitor 10mg Tablet\r
Aurosporine Eye Drop\r
Amlojack 5mg Tablet\r
Acprex Plus Tablet\r
Alviroz CV 10mg/75mg Capsule\r
Adipan D 20mg/40mg Tablet\r
Azispas Suspension\r
Acolate-L 5mg Tablet\r
Apizine Syrup\r
Adobe 10mg Tablet\r
Actsone F Cream\r
Atroval 10mg Tablet\r
Arotin 16mg Tablet\r
Actiflam Plus Tablet\r
Alcimo FX 10mg/120mg Tablet\r
Avi 40mg Tablet\r
Asart 50mg Tablet\r
Alecet 10mg Tablet\r
Acetroin 25mg Tablet\r
Anaday Tablet\r
Arblock 40mg Tablet\r
Alkacel 50 Injection\r
Angilo 50 Tablet\r
Acip-TH Tablet\r
Amlodac L 5 mg/5 mg Tablet\r
Azion 500mg Tablet\r
Askafex TR Suspension\r
Alone 400mg Tablet\r
Antel H 40mg/12.5mg Tablet\r
Albadin 5mg Tablet\r
Albalon Liquifilm\r
Acipep 40mg Tablet\r
Aclovir 200mg Tablet\r
Aspan 40mg Tablet\r
Amitrocalm 10mg Tablet\r
Apibest Syrup\r
Aceta N 500mg/150mg Tablet\r
Arobit 2.5mg Tablet\r
Atosta F Tablet\r
Aquiris 12.5mg Tablet\r
Abdrot Plus  Tablet\r
A Cort 0.5mg Tablet\r
Astrapan 40 Tablet\r
Aslevo-M 5mg/10mg Tablet\r
Albicet 5mg Tablet\r
Amlod AT 5mg Tablet\r
Airway 5mg/60mg Tablet\r
Astorvas 20mg Tablet\r
Azigal 500mg Tablet\r
Atmosril 10mg Tablet\r
Azisite 1% Eye Ointment\r
Astorvas F 10mg/145mg Tablet\r
Airsurge Syrup\r
Argical HD Tablet\r
Atorica F Tablet\r
Atmont 20mg Tablet\r
Acid D 30mg/20mg Capsule SR\r
Atdox 200 Tablet\r
Atlodol-P Tablet\r
Asolt Tablet\r
Actifed Plus Suspension\r
Agile 50 mg/500 mg Tablet\r
Antorex 40mg Tablet\r
Alnim P Tablet\r
Acebran BR Syrup\r
Azeon 500mg Tablet\r
Alzocept-5 M Tablet\r
Alvicort 6mg Tablet\r
Acarsafe 50 Tablet\r
Atorfirst 10mg Tablet\r
Aczit 20mg Capsule\r
Akof-D Syrup Sugar Free\r
Auctista M 500mg/20mg Tablet\r
Aquatel CH 40mg/12.5mg Tablet\r
Alfufast 10mg Tablet\r
Aldase OD 100 mg/30 mg Tablet\r
Acintaz 500mg Tablet\r
Amira P 0.25mg/20mg Tablet\r
Alsigra 50mg Tablet\r
Arinex 10mg Tablet\r
Ambolev AM 5mg/75mg Tablet\r
Acebrel Plus Syrup\r
Acnemend-BPO Gel\r
Apter Syrup\r
AX Cool Syrup\r
Asset 250mg Injection\r
Asopan 40 Tablet\r
Alupure 100 Tablet\r
Azol 20 Capsule\r
Androsure 1000mg Injection\r
Astarest Syrup\r
Aekil Plus Tablet\r
Allegratune 120 Tablet\r
Arcmont LC Oral Drops\r
Agyvit-G Tablet\r
Anti Spas 10mg/250mg Tablet\r
Afex Tablet\r
Ayaneuaron-NT Tablet SR\r
Alendros 70mg Tablet\r
Avanxit-FN Tablet\r
Artin 150mg Capsule\r
Alfuzin 10mg Tablet\r
Azumin 500mg Tablet\r
Azithrorite 500mg Tablet\r
Alzepam 10mg Tablet\r
Arvat CV 10mg/75mg Tablet\r
Akralic 6% Ointment\r
Atrowok 0.6mg Injection\r
Asart HT 50 mg/12.5 mg Tablet\r
Acicool-RD Capsule SR\r
Abcof D Syrup\r
Abtel 40 Tablet\r
Amitrip AZ Tablet\r
AD Q Plus Gel\r
Astrotin 20mg Tablet\r
Anna 2.5mg Tablet\r
Axdil DX Syrup\r
AB-Pacli 100mg Injection\r
Atorfit Max Tablet\r
Aride 50mg Tablet\r
Amlan 10mg Tablet\r
Alcid O Syrup\r
Adozyme Syrup\r
Aloxy Tablet\r
Alset 4mg Tablet\r
Amidon-H Tablet\r
Aid-Air-AB Tablet\r
Arexol Syrup\r
Arorab IT 20mg/150mg Capsule SR\r
Artazin 10 Tablet\r
Astnim 100mg Tablet\r
Amlorace 5mg Tablet\r
Ambro S Tablet\r
Azib 500 Tablet\r
Amlogic-AT Tablet\r
Anatec Hot Gel\r
Acevilda 50mg Tablet\r
Aziruth  500 Tablet\r
Adglim MP 2mg/500mg/15mg Tablet\r
Azidus 100mg Oral Drops\r
Anzipan 40mg Tablet\r
Anashil 1mg Tablet\r
Anept 12.5mg Tablet\r
Anxi F 0.5 Tablet\r
Apfit Syrup\r
Anazine 5mg Tablet\r
Am Dot 5mg Tablet\r
Asviia Injection\r
Aloric 300mg Tablet\r
Alarm 0.5mg Tablet\r
Atr EZ 10mg/10mg Tablet\r
Ab Cold Tablet\r
Almogril 12.5mg Tablet\r
Atorvance CV 10mg/75mg Tablet\r
Aripaxe 5 Tablet\r
Amicure 500mg Injection\r
Antaxid Tablet\r
Appegain Syrup\r
Actol 800mg Tablet\r
Adom 10 mg/20 mg Tablet\r
Azovid 500mg Tablet\r
Amlozen AT 5mg/50mg Tablet\r
Allenil 5mg Tablet\r
Adipin Plus 5mg/50mg Tablet\r
Auxib P 60mg/325mg Tablet\r
Azican LB 500 Tablet\r
Atomox 10 Tablet\r
Amtel 40mg Tablet\r
Arloc 40mg Tablet\r
Aquadol Tpm Gel\r
Atiline A 5mg/50mg Tablet\r
Antixa 300mg Injection\r
Acuflu Syrup\r
Amidase DP Tablet\r
Actigrain P 40mg/10mg Capsule SR\r
Amloheart 5mg Tablet\r
Amlogold AT 5 mg/50 mg Tablet\r
Atolife 10 Tablet\r
Apan 40mg Tablet\r
Athro 500 Tablet\r
Adinep 10mg Tablet\r
Arena 750mcg/75mg Tablet\r
Amizest 200mg Tablet\r
Amifrus 20mg/50mg Tablet\r
Altin 0.25mg/20mg Tablet\r
Acmoxia 90 Tablet\r
Aurnac TP 37.5mg/325mg Tablet\r
Aziden 500mg Tablet\r
Arthorid 100mg Tablet\r
Accurate 20mg Soft Gelatin Capsule\r
Arth 500 mg/400 mg Tablet\r
Actocet Tablet\r
Aziscot 500mg Tablet\r
Atric Plus Syrup\r
Alto-Cartil 500mg Tablet\r
Azlin 500 Tablet\r
Aptibrex Syrup\r
Atorstin F 10mg/160mg Tablet\r
Ariphrenz 10mg Tablet\r
Alice 650mg Tablet\r
Azileo 500mg Tablet\r
Altron 5mg Tablet\r
Altrafiz 37.5mg/325mg Tablet\r
Aripicon 10mg Tablet\r
Alpa 0.5mg Tablet\r
Aliza 80mg Tablet\r
Amilot 10 Tablet\r
Anxiless 0.5mg Tablet\r
Azest 500mg Tablet\r
Atazor 200mg Capsule\r
Alcicold-Plus Tablet\r
Arize 10mg Tablet\r
Agrifib 5mg Infusion\r
Afidox Tablet\r
Abtelmi-Amh Tablet\r
Amlosun 5 Tablet\r
Amigatin 300 mg/10 mg Tablet\r
Azisun 500mg Tablet\r
AGA Lotion\r
Adnoliv 300mg Tablet\r
Atorzyn 40mg Tablet\r
Adelphane 0.1mg/10mg Tablet\r
Atropin Infusion\r
Amal T 25mg Tablet\r
Alciz M 5mg/10mg Tablet\r
Alcast 5mg Tablet\r
Ansaid DP Tablet\r
Azisal 500 Tablet\r
Anximac M 0.5mg/10mg Tablet\r
Asthelite PD Syrup\r
Anxibrium 10mg Tablet\r
Arnim SP 100mg/15mg Capsule\r
AM 5mg Tablet\r
Atahist 10mg Syrup\r
Azetac 500 Tablet\r
Apilex Syrup\r
Aldon 2mg Oral Drops\r
Amlogift 5mg Tablet\r
Acicurb 40mg Tablet\r
Active DM Expectorant\r
Atostar 10mg Tablet\r
Ambiflam 400mg/500mg Tablet\r
Antivom 10mg/10mg Tablet\r
Adlof 10mg Tablet\r
Aterix 500mg Tablet\r
Almep 4mg Tablet\r
Adroglare 1mg Injection\r
Apivin Syrup\r
Atorwal AS 10mg/75mg Capsule\r
Altocet 5mg Tablet\r
Agelite-DX Syrup\r
Amoril-L Tablet\r
ALFAM 400MG TABLET\r
Adina 0.1% Gel\r
Acifit-DSR Capsule\r
Amitag-H Tablet\r
Arizex-Plus Tablet\r
Abicold Tablet\r
Admira 40mg/0.8ml Injection\r
Algineuron 75mg/10mg Tablet\r
Amodin AT 5mg/50mg Tablet\r
Atorniz-FB Tablet\r
Aclene 0.10% Gel\r
Abvoge GM 2 Tablet SR\r
Anticet Tablet\r
Althro 500mg Tablet\r
Aztatin 10mg Tablet\r
Asthamon 4mg Tablet\r
Allset 10mg Tablet\r
Acemol MF Syrup\r
Amoline H 5mg/12.5mg Tablet\r
Arsodoc 300mg Tablet\r
Arend 5mg/10mg Tablet\r
Adina-B Gel\r
Agelite-D Syrup Sugar Free\r
Azisure 500mg Tablet\r
Abrozu Gold 75mg/20mg/75mg Capsule\r
Aldace 25mg Tablet\r
Antiflame Tablet\r
Atydep 150mg Tablet SR\r
Atorlife 10 Tablet\r
Aptigreat Syrup\r
Avkof Syrup\r
Amloc 5mg Tablet\r
Atorlip EZ 10mg/10mg Tablet\r
Among 6 Tablet\r
Alivate 20mg Tablet\r
Adit 0.05% Cream\r
Alock E 90mg Tablet\r
Alcivo M 5mg/10mg Tablet\r
Azythrox 250mg Tablet\r
Anadryl Syrup\r
Adimont-L Tablet\r
Acipause 20mg Tablet\r
Apecyp Syrup\r
Arrestin PT 4mg/100mg/325mg Tablet\r
Atonext 18 Tablet\r
Axentri 150mg Tablet\r
Alpha Dip Tablet\r
Azeloc 500mg Tablet\r
Anilide P 100mg/500mg Tablet\r
Arcet M 5mg/60mg Tablet\r
Azineel 500mg Tablet\r
Azthrocin 500 Tablet\r
Altocid-D Capsule\r
Ales M 5mg/10mg Tablet\r
Ato 10mg Tablet\r
Amedron 200 Tablet\r
Agatril 0.5mg Tablet\r
Alien 150 Tablet\r
Aziflo 500mg Tablet\r
Azinem 500mg Tablet\r
Atrocord F 10mg/160mg Tablet\r
Abex 20mg Tablet\r
Aluxo 40mg Tablet\r
Atoxcare ASP 10mg/75mg Capsule\r
Amicor 100mg Injection\r
Axamont-L Tablet\r
Angifine 20mg Tablet SR\r
Arzin 10mg Tablet\r
Arpidox 10mg Tablet\r
Albrim LS Eye Drop\r
Acispas 10 mg/150 mg Tablet\r
Algiril 100 mg/500 mg Tablet\r
Acicure 20mg Capsule\r
Alvikof Plus Tablet\r
Adsunib 50 Capsule\r
Aapi Syrup Sugar Free\r
Amlocor 5mg Tablet\r
Alicare 5mg Tablet\r
Aciflux D 30mg/40mg Capsule SR\r
Asthabon 2mg Syrup\r
Acmetel 40 Tablet\r
Amlos 5mg Tablet\r
Azatend Injection\r
Alriza 10 Tablet\r
Alendix 70mg Tablet\r
Acestine 600 Tablet\r
Altradol Tablet\r
Anicort 6mg Tablet\r
AA-M Tablet\r
Aldic 50mg/325mg Tablet\r
Actsone T Cream\r
Amvio 5mg Tablet\r
Atrowell F 10mg/145mg Tablet\r
Antop-DSR Capsule\r
Atrona 10mg Tablet\r
Asvoxia-P Tablet\r
Alvaxia-M Tablet\r
Azicepta 500mg Tablet\r
Azibris 500mg Tablet\r
Amlochem 5mg Tablet\r
Anzicyp Syrup\r
Amicip 500mg Injection\r
Azoking 500mg Tablet\r
Algitab Tablet\r
Azigold 500mg Tablet\r
Angionox 60mg Injection\r
Appedine Syrup\r
Alnacob G Capsule\r
Alcoxib TH 60mg/4mg Tablet\r
Azimont-L Tablet\r
Atorfirst-F Tablet\r
Atrocord 40mg Tablet\r
Antidol 100 mg/125 mg Tablet\r
Acemin Tablet\r
Alevict M 5mg/10mg Tablet\r
Abalam Tablet\r
Aciday Suspension\r
Amtol 5mg/50mg Tablet\r
Astem 10mg Tablet\r
Absopan D 30mg/40mg Capsule SR\r
Accuglim M  2 Tablet SR\r
Altranova Tablet\r
Alzic 4mg Injection\r
Acfast Dpm  50 mg/500 mg/10 mg Tablet\r
Alego L Tablet\r
Atorix 10mg Tablet\r
Aurotim Eye Drop\r
Acbrite C Gel\r
Atorpil 10mg Tablet\r
Alrand 10mg/20mg Tablet\r
Athi 5mg Tablet\r
AMLODIL-L 5MG/5MG TABLET\r
Arvisone 100mg Injection\r
AT P Tablet\r
Apkocid 40mg Tablet\r
Alviroz Asp 75mg/10mg Capsule\r
Athzol 40 Tablet\r
Agin 5mg Tablet\r
Arbitel R 40 mg/5 mg Tablet\r
Amuscar 80mg Tablet\r
Autotek NT 75mg/10mg Tablet\r
Adcarb 450mg Injection\r
Aripan 40mg Tablet\r
Apiglow Syrup\r
Aperia Syrup\r
Atorvakind 20mg Tablet\r
Anzatric 5mg Tablet\r
Acne Rob 20mg Capsule\r
Astelong 10mg Tablet\r
Atom 25mg Tablet\r
Aldol P 325mg/50mg Tablet\r
Accept-TH Tablet\r
Ativas 10mg Tablet\r
Allemed M 5mg/10mg Tablet\r
Apenta 40mg Tablet\r
Acnehit Gel\r
Adp H 5 mg/12.5 mg Tablet\r
Alrubicin 100mg Injection\r
Aridol P Tablet\r
Azolid 500mg Tablet\r
Arotone Syrup\r
Anzo-P Tablet\r
Abimome-C Cream\r
Abivela 1000mg Tablet\r
Alfastat-F Tablet\r
Acicool P 40mg Tablet\r
Acnova 20mg Capsule\r
Aptizeg Syrup Orange Sugar Free\r
Accunac-TH Tablet\r
Adpan 40mg Tablet\r
Axtra 200mg Capsule\r
Asenapt 10 Sublingual tablet\r
Abipan-DM Tablet\r
Amloss 5 Tablet\r
Azocin 1% Eye Ointment\r
Agmator 40mg Tablet\r
Altas M 5mg/10mg Tablet\r
Alofen M 10mg/120mg Tablet\r
Acontop D 30mg/40mg Capsule SR\r
At Cold 5mg/325mg/10mg Tablet\r
Avcet 10mg Tablet\r
Alpan D 10mg/40mg Tablet\r
Alles 5mg Tablet\r
Azisafe 250mg Tablet\r
Apsy Syrup\r
Aceleo-TH Tablet\r
Axishil 5mg Tablet\r
Azidoz 500mg Tablet\r
Atodin-ASP 75 Capsule\r
Algesic DS 250mg Syrup\r
Arijoy 15 Tablet\r
Acizole 40mg Tablet\r
Albicold N Tablet\r
Asthamax 400mg Tablet\r
Acicold Tablet\r
Avencid 40mg Tablet\r
Azican 500mg Tablet\r
Aknegate Bpo Gel\r
Appsure Syrup\r
Azichem 500mg Tablet\r
Azitaz 500 Tablet\r
Anabol Syrup\r
Alcyp Plus Syrup\r
Antoine 500mg Tablet\r
Acicot O Suspension\r
Astepan 40 Tablet\r
Azorex 500mg Tablet\r
Amwin's Freshika-Z 10 Tablet\r
Aclomet T 40mg/25mg Tablet\r
Amoline-NB Tablet\r
Aldo H 5mg/12.5mg Tablet\r
Anbrol SP 325 mg/37.5 mg Tablet\r
Auxitop 40mg Tablet\r
Azact 500mg Tablet\r
Aclodase 100 mg/500 mg/15 mg Tablet\r
Appydone Syrup\r
Atd 40 Injection\r
Adcox-P Tablet\r
Abaxp-SR 12.5 Tablet\r
Aminex AT 5mg/50mg Tablet\r
Altireb-DSR Capsule\r
Acvilda-M 500mg/50mg Tablet\r
Ajee 500mg Tablet\r
Aabaz 500mg Tablet\r
Azimak 500mg Tablet\r
Arzepam 0.5mg Tablet\r
Amantide Capsule\r
Amican 500mg Injection\r
Amidone 100 Tablet\r
Alce 5mg Tablet\r
Atast 10mg Tablet\r
Anset G 1mg Tablet MD\r
Allelin 10mg Tablet\r
Azitrovin 500 Tablet\r
Astrizine M 5mg/10mg Tablet\r
Acipan D 30mg/40mg Tablet SR\r
Alestol 10mg Tablet\r
Agrus NS Syrup\r
Azanol Tablet\r
Arispas 500 Tablet\r
Albidex Syrup\r
Acfylin FM 10mg/120mg/200mg Tablet SR\r
Alphadex 100mcg Injection\r
Atelol D 50mg/2.5mg Tablet\r
Andep 10 mg/1 mg Tablet\r
A Rex Drop\r
Arouse 100mg Tablet\r
Ascodil BD Syrup\r
Arthadol 600mg Tablet\r
Avspas Oral Drop\r
Atropa 0.6mg Injection\r
Aplaz D 0.25mg Tablet\r
Ariba 20mg Tablet\r
Advomont-L Tablet\r
Adiflam Compound 50 mg/500 mg Tablet\r
Agipine 7.5mg Tablet\r
Acicare D 10mg/20mg Capsule\r
Auranil 10mg Tablet\r
Azom 0.25mg Tablet\r
Amlo CB 5mg Tablet\r
Adfoj 6mg Tablet\r
Asomex CV 5 mg/10 mg Tablet\r
Anidox 200mg Tablet\r
Av Cid 500mg Tablet\r
Amlotis AT 5mg/50mg Tablet\r
Azino 500mg Tablet\r
Activo Tablet\r
Amivane 10mg Tablet\r
Aripant D 10mg/40mg Tablet\r
Azomaxx 500mg Tablet\r
Actozinc Syrup\r
Atv F 10mg/160mg Tablet\r
Amloheart AT 5mg/50mg Tablet\r
ANZIDIN 5MG TABLET\r
Angiotensin 2.5mg Tablet\r
Ana P 100mg/500mg Tablet\r
Aktilor 5mg Tablet\r
Arviclo 800mg Tablet\r
Aknea C Gel\r
Amicit 10mg Tablet\r
Astus DX Expectorant\r
Anlevo M 5mg/10mg Tablet\r
Axicold L Tablet\r
Aptel 40 Tablet\r
Alvitel 40mg Tablet\r
Abamlo 5 Tablet\r
Amisol 500mg Injection\r
Alzepil 5mg Tablet\r
Avelife 200mg Soft Gelatin Capsule\r
Arcure 400mg/500mg Tablet\r
Azinkya 500mg Tablet\r
Acecaine Oral Gel\r
Arconyx MR Tablet\r
Agthro 500mg Tablet\r
Aldoloc 20 mg/50 mg Tablet\r
Avrax D Syrup\r
Astharil Tablet\r
Azathine 500mg Tablet\r
Abanor-NP Tablet\r
Anrox Injection\r
Azimix 500mg Tablet\r
Afrelect 0.5mg Tablet\r
Aptil 10mg Tablet\r
Aarcid Syrup\r
Anitus D Syrup\r
Abra-DSR Capsule\r
Ascovar Injection\r
Aquashot Injection\r
Acidez-P 40mg Tablet\r
Apiboom Syrup\r
Azenap 10 Tablet\r
Alflaz 6 Tablet\r
Atosol 20mg Tablet\r
Atorniz-A Capsule\r
Ancold Syrup\r
Amirox 500mg Tablet\r
Atamax 10mg Tablet\r
Appimet Syrup\r
Amol SP 50mg/325mg/15mg Tablet\r
Adipostat 10 Tablet\r
Admon LC 5mg/10mg Tablet\r
Akogra-M 10mg/120mg Tablet\r
Astefin 1mg Tablet\r
Affitor 5mg Tablet\r
Agivog 0.3 Tablet\r
Amfast AT 5 mg/50 mg Tablet\r
Azsuch 500mg Tablet\r
Adrenocort 30mg Tablet\r
Aspidot 75mg Tablet\r
Ambiac N 300mg/30mg Tablet\r
Altodin 10mg Tablet\r
Atotin 10mg Tablet\r
Arifril 10mg Tablet\r
Adzin 25mg Tablet\r
Atraz 1mg Tablet\r
APD Capsule\r
Azforac 500 Tablet\r
Arident 5mg Tablet\r
Amimed 500mg Injection\r
Azza 500mg Tablet\r
Aarpik 10mg Tablet\r
Aritel M 40mg/25mg Tablet\r
Amalzol 40 Tablet\r
Adbiron 250mg Tablet\r
Athzol-DM Tablet\r
Anzal Plus -H 0.25mg/10mg Tablet\r
ATZEE-AM 5MG/50MG TABLET\r
Adzole DM 10mg/20mg Capsule\r
Aridom C 10mg/20mg Tablet\r
Ambro PD Syrup\r
Azibac 250mg Tablet\r
Azole D 10mg/20mg Capsule\r
Amlosar H 50mg/5mg/12.5mg Tablet\r
All GO-M Tablet\r
AMF 40MG/5MG TABLET\r
Amnol 5 mg/50 mg Tablet\r
Amcid Syrup\r
Allexa-M Tablet\r
Anuf 500mg Tablet\r
Amisant OD 400mg Tablet\r
Aamin 5mg Tablet\r
Astel 40mg Tablet\r
Atral 500mg Tablet\r
Asthacip 2mg Tablet\r
Azexia 500mg Tablet\r
Appemor Syrup\r
Aqbrat 3 Tablet\r
AMAT 5MG/10MG TABLET\r
AM Slim 120mg Capsule\r
Aqualac Syrup\r
Asthavent-BR Syrup\r
Amcet Cold 5 mg/60 mg Tablet\r
Anidil Expectorant\r
Azishine 500mg Tablet\r
Allefast 180mg Tablet\r
Anastronat 1mg Tablet\r
Actsone 0.1% Cream\r
Axaril-DX Syrup\r
Ampar Tablet\r
Azadual 100mg Injection\r
Amlonis H Tablet\r
Avicus 40mg Tablet\r
Arzee 500mg Tablet\r
Acifate O Suspension\r
AM AT 5 mg/50 mg Tablet\r
Aziral 500mg Tablet\r
Adpaxil 260mg/43.4ml Injection\r
Ainavent PD Syrup\r
Atormax 10mg Tablet\r
Amlogard Met 2.5mg/25mg Tablet\r
Atria 10mg Tablet\r
Anten 50mg Tablet\r
Azinext 500mg Tablet\r
Aktizine 25mg Tablet\r
Azitom 100mg Oral Drops\r
Azvas CV 10mg/75mg Capsule\r
Alzox MR 250mg/50mg/500mg Tablet\r
Anxirid-T Tablet\r
Api 20mg Tablet\r
Azawan Tablet\r
Amlogold 5mg Tablet\r
Andropil-Plus Tablet\r
Acgel-CL Nano Gel\r
Afexdine 120mg Tablet\r
Amoten 25mg Tablet\r
Anxitol 0.5mg Tablet\r
Afcid-SR Capsule\r
Abijem-DSR Capsule\r
Atspas Tablet\r
Azilid 500mg Tablet\r
Aziyug 500 Tablet\r
Arbozil 40 Tablet\r
Azirocin 250 Tablet\r
Adc Eye Drop\r
Acecold Syrup\r
Ausric 100 Tablet\r
Amlo L 5 mg/5 mg Tablet\r
Alikast FX 10mg/120mg Tablet\r
Actfast SP Tablet\r
Actlm Tablet\r
Acnec Zen 50 mg/10 mg Tablet\r
Axocare Tablet\r
Atvast 10mg Tablet\r
Abritiga 250mg Tablet\r
Acelic-TH4 Tablet\r
Amirise 10mg Tablet\r
Amitwix 10mg Tablet\r
Anziolet A 75mg/75mg Tablet\r
Anatensol Decanoate 25mg Injection\r
Acwis 10mg Tablet\r
Alzocept 5mg Tablet\r
Apicyp Syrup\r
Aptimat Syrup\r
Atoril 10mg Tablet\r
Azistatic 500mg Tablet\r
Atenrite AD 5mg/50mg Tablet\r
Antagon D 10mg/40mg Tablet\r
Azitox 250 Tablet\r
Appicet Syrup\r
Astopan D 30mg/40mg Capsule SR\r
Anhist Tablet\r
Agclo-AC Ear Drop\r
Aslor 16mg Tablet SR\r
Alleto-FM Tablet\r
Azeewah XL 250mg/200mg Tablet\r
Ampine TMT Tablet\r
Astrizine 5mg Tablet\r
Alle 5mg Tablet\r
Acutap 50mg Tablet\r
Azipire 500mg Tablet\r
Atoran 10mg Tablet\r
Actispas Plus Tablet\r
Aziman 500mg Tablet\r
Acmetel-AMH Tablet\r
Apmol 650mg Tablet\r
Azagraf 50mg Tablet\r
Appe Syrup\r
Astin D 10 Tablet\r
Albicobal G 300mg/500mcg Tablet\r
Azimo 500mg Tablet\r
Amlomet 5mg/50mg Tablet\r
Anshicet 5mg Tablet\r
Aziliv 250mg/250mg Tablet\r
Aureum Tablet\r
Atorvafine 20mg Tablet\r
Abizole-D Capsule\r
Azm 500mg Tablet\r
Azibig 500mg Tablet\r
Aziphar 500mg Tablet\r
Amifine 10mg Tablet\r
Aciflam 400mg/325mg Tablet\r
Allezo 5mg Tablet\r
Atiza 10mg Tablet\r
Aptihigh Syrup\r
Azitoss 500mg Tablet\r
Azocin 500mg Injection\r
Ambose 0.2mg Tablet\r
Amsol 200 Tablet\r
Adside Injection\r
Anuclo TH 4mg/100mg/325mg Tablet\r
Azofen 1mg Tablet\r
Arvilet 2.5mg Tablet\r
Anmol D 10mg/325mg Tablet\r
Azides 500mg Tablet\r
Amicon Eye Drop\r
Atcid DSR 20 mg/40 mg Tablet\r
Atazis 6mg/ml Oral Drops\r
Anxirance 0.5mg/10mg Tablet\r
Anti CC Drop\r
Azlo 500mg Tablet\r
Alviroz-Trio Capsule\r
Avcyp T Syrup\r
Alap 0.5mg Tablet\r
Apectin 4mg Tablet\r
Aarsil Syrup\r
Alietop DSR Capsule\r
Azythr 500mg Tablet\r
Algos Spas Tablet\r
Alzigo M 5mg/10mg Tablet\r
Azytime 500mg Tablet\r
Alday RD 5 mg/20 mg Tablet\r
Airway L Capsule\r
Admagel Suspension\r
Acitec 20mg Capsule\r
Antac 150mg Tablet\r
Apgain Syrup\r
Acethromb 3mg Tablet\r
Avis Tablet\r
Allut N 5mg Tablet\r
Aronim P 100mg/325mg Tablet\r
Amitrol 12.5mg/5mg Tablet\r
Atvaroz 20mg Tablet\r
Aliveon 300mg Tablet\r
A Bec L 600mg/300mg Tablet\r
Anset CD 20mg/40mg Tablet\r
Azitest 500mg Tablet\r
Azona 40mg Capsule\r
Azemo 1% Eye Drop\r
Acil 500mg Injection\r
Antica 20 mg/100 mg Drop\r
Anxiflu 0.25 mg/20 mg Tablet\r
Atorcia Gold Tablet\r
Abidrox 25 Tablet\r
Atorace 20 Tablet\r
Azard 500mg Tablet\r
Azimel 500mg Tablet\r
Arwin 5mg/2.5mg Tablet\r
Astawin H 0.25mg/5mg Tablet\r
Amitocare 10mg Tablet\r
Atrosulph Eye Drop\r
Assuag D Capsule SR\r
Azirom 250mg Tablet\r
Antik Syrup\r
AB Vas 10mg Tablet\r
Amazeen 500 Tablet\r
Aricet 10mg Tablet\r
Aldom Capsule\r
Acmetel MT Tablet\r
Atstat 20mg Tablet\r
Amiwave 50 Tablet\r
Aminophyllin 250mg Injection\r
Azist 500 Tablet\r
Avas 20 D Tablet\r
AC Mox Tablet\r
Adglim P 15mg Tablet\r
Armet G 300mg/500mcg Tablet\r
Avarux 20mg Tablet\r
Alvirab 20mg Tablet\r
Ab-Taxomed Injection\r
Anol Plus 5 mg/50 mg Tablet\r
Agicof Syrup\r
Ampine Mpl Tablet\r
Amo 5 Tablet\r
Auropent Eye Drop\r
Arovas Tablet\r
Amboxy Tablet\r
Altrom 1mg Tablet\r
Alafex 120mg Tablet\r
Appitone Syrup\r
Astron 2mg Oral Drops\r
Adblock LH 50mg/5mg/12.5mg Tablet\r
Amitas 500mg Injection\r
Asidita 30mg/20mg Capsule SR\r
Anxidep Tablet\r
Alcit 5mg Tablet\r
Alpha Zedex  Syrup 50mg/1.25mg/4mg\r
AZN 500mg Tablet\r
Anowill Cream\r
Atorgard 10mg Tablet\r
Aurolube Eye Drop\r
Alvotin 10mg Tablet\r
Acybronk Tablet\r
Albidom D 30mg/40mg Capsule SR\r
Anxozeal Lite 0.25mg/10mg Tablet\r
Aziday 500mg Tablet\r
Adpep D Tablet\r
Azio 250mg Tablet\r
Azathiol 50mg Tablet\r
Azinate 500mg Tablet\r
Alconix 500mg Tablet\r
Angest 200mg Soft Gelatin Capsule\r
Azitma 500mg Tablet\r
Ageflux Junior Orally Disintegrating Tablet\r
Angizaar AT Tablet\r
Athrovas 40mg Tablet\r
Arotex 10mg Drop\r
Atromet Eye Drop\r
Azipar 500mg Tablet\r
Acnec PT 50 mg/500 mg Tablet\r
Azitac 500mg Tablet\r
Abmef-DS 500mg/325mg Tablet\r
Arzyt 10mg Tablet\r
Amisyt 200mg Tablet\r
Amika M 500mg Injection\r
Acitram 100mg Injection\r
Amanza MV 1mg/500mg/0.2mg Tablet\r
Acmon-FX Tablet\r
Actiflu Syrup\r
Aziblue 500 Tablet\r
Aziwok 100mg/5ml Dry Syrup\r
Antica 20 mg/100 mg Tablet\r
Askalide Plus Tablet\r
Ayracet M 5mg/10mg Tablet\r
Arexol P 30mg/4mg/500mg/5mg Tablet\r
Alcare 10mg Tablet\r
Aptee Syrup\r
Azipalm-LB 500 Tablet\r
Akcid Syrup Elaichi Sugar Free\r
Ambitus Syrup\r
Alneevo 500mg Tablet\r
Apkos 40 Tablet\r
Adimont-LC Tablet\r
Arpilex MT 10mg Tablet\r
Acedip Tablet\r
Acitrin 20mg Capsule\r
Amvio TS Tablet\r
Acevilda M 500mg/50mg Tablet\r
Albiflam D 80mg/100mg Tablet\r
Alam OD 12.5mg Capsule\r
Azomid 250 Tablet\r
Ajar 500mg Tablet\r
Aldbest-M Tablet\r
Arpzin M Tablet\r
Avadase Forte 10mg Tablet\r
Abacus 50mg Tablet\r
Anastron 1mg Tablet\r
Abis 16mg Tablet\r
Ancort 6mg Tablet\r
Alcopan D 30mg/40mg Capsule SR\r
Axicort 6mg Tablet\r
Among 6-DSR 30mg/40mg Tablet\r
Artica 750mg Capsule\r
Azisol 500mg Tablet\r
Adglim 1mg Tablet\r
Aclozest PT 8mg/100mg/325mg Tablet\r
Azivib 500 Tablet\r
Apen 40mg Tablet\r
Alfustat D 10mg/0.5mg Tablet\r
Azeo 500mg Tablet\r
Amtilin 10mg Tablet\r
Anaridex 1mg Tablet\r
Acease 20mg Tablet\r
Accelovance-NT Tablet SR\r
Azenas 500mg Tablet\r
Amgrace 50mg Tablet\r
Aptirez Syrup\r
Arkane 2mg Tablet\r
Abonex 300mg/500mcg Tablet\r
Arripan-DSR 30mg/40mg Capsule\r
Ace AZ 500mg Tablet\r
Alfuin 10mg Tablet\r
Atol L 50mg/50mg Tablet\r
Auroflur Eye Drop\r
Amit 10mg Tablet\r
Aramol 120mg Tablet\r
Azeedaz 500mg Tablet\r
Astharob L 5mg/10mg Tablet\r
Azidep 250mg Tablet\r
Aciflux 20 mg/150 mg Capsule\r
Amlorite 5mg Tablet\r
Autorin 50mg Tablet\r
Azicar 500mg Tablet\r
Alnavas 10mg Tablet\r
Angil 5mg Tablet\r
Asque  Tablet\r
Apistorm Syrup\r
Adyom D 30mg/40mg Capsule SR\r
Azithromat 500 Tablet\r
Axmol 650mg Tablet\r
Aplex Kit\r
Astomont LC 5mg/10mg Tablet\r
Alenev 5mg Tablet\r
Atalid 25mg Tablet\r
Asibloc Syrup\r
Atanec 10mg Syrup\r
Amlovel 5mg Tablet\r
Adsay M 20mg/10mg Tablet\r
Apetron Syrup\r
Abirat Tablet\r
Alphavog 0.3mg Tablet\r
Anamox KT Eye Drop\r
Abcet 5mg/60mg Tablet\r
Aro 500mg Tablet\r
Axpas M Tablet\r
A-Od 500mg Tablet\r
Alexsia DX Syrup\r
Attentin 25mg Tablet\r
Aziheal 500mg Tablet\r
Azifred 500 Tablet\r
Abpent D 10mg/40mg Tablet\r
Apel G 1.5mg/55mg Drop\r
Alkof A  Syrup\r
Azitras 500mg Tablet\r
Alnamet-GSR 2mg/500mg Tablet\r
Av Cold Plus Tablet\r
Atodin FB 10mg/160mg Tablet\r
Amitel 40mg Tablet\r
Atek 40mg Tablet\r
Atgesic 100mg/325mg Tablet\r
Axiotem 100 Capsule\r
Azindica 500mg Tablet\r
Acicheck 20mg Tablet\r
Amcalm 200 Tablet\r
Azelac 500mg Tablet\r
Amilift DX 12.5 mg/5 mg Tablet\r
Aricort M 4mg Tablet\r
Atorix-TH 4 Tablet\r
Adliz M 5mg/10mg Tablet\r
Allariz M 10mg/120mg Tablet\r
Althor 500mg Tablet\r
Atorapid 40mg Tablet\r
Agedryl Syrup\r
Akticet L 5mg Tablet\r
Airkast 10mg Tablet\r
Adplatin 100mg Injection\r
Apeline 2mg Syrup\r
Athrab 20mg Tablet\r
Atorxam 40mg Tablet\r
Azinac 500mg Tablet\r
Aziwar 250mg Tablet\r
Arcin 250mg Tablet\r
Agipam 1mg Tablet\r
Acarex 25mg Tablet\r
Acimar OX Oral Gel\r
Alcam Plus 0.5mg/10mg Tablet\r
Arozy 500mg Tablet\r
Aana 2.5mg Tablet\r
Atarap 4mg Tablet\r
Ambidext 20 Tablet\r
Alopur 100mg Tablet\r
Azivin 500mg Tablet\r
Apex 2mg Tablet\r
Agaba-N 300mg/500mcg Tablet\r
Aztel CT 40mg/12.5mg Tablet\r
Aglorab D 30mg/20mg Capsule SR\r
Allekast-L Syrup\r
Amirio 100mg Tablet\r
Atnol 50mg Tablet\r
Aviglic MF 80 mg/500 mg Tablet\r
Alzy 0.5mg Tablet\r
Avespas 10mg/40mg Drop\r
Alzonex Plus 0.25 mg/20 mg Tablet\r
Azigreen 250mg Tablet\r
Aripzole 15mg Tablet\r
Anitryp 10mg Tablet\r
Aplos Suspension\r
Apcold Tablet\r
Amizole 20 Capsule\r
Amloset-AT Tablet\r
Azyshot 500 Tablet\r
Altaxel Nova 100mg Injection\r
Aridix 10 Tablet\r
Acetobest-SP Tablet\r
Azidraw 250mg Tablet\r
Altidol Plus 50mg/500mg Tablet\r
Acnechio-BP Gel\r
Azi Smyle 500mg Tablet\r
Avancin 250mg Tablet\r
Amolin AT 5mg/50mg Tablet\r
Axa 100 Tablet\r
Amlostat-AT Tablet\r
Alloric 300mg Tablet\r
Angiosart 40mg Tablet\r
Afthus Gel\r
Arive 10mg Tablet\r
Anazac-P 500mg/37.5mg Tablet\r
Anastroz 1mg Tablet\r
Avspas 20mg/250mg Tablet\r
Asmygaba Tablet\r
Arab D 20mg/20mg Tablet SR\r
Alvitel H 40mg/12.5mg Tablet\r
Arothro 250mg Tablet\r
Alrzin-M Tablet\r
Artil 500mg Tablet\r
Acvilda 50mg Tablet\r
Asorin MV 2mg/500mg/0.3mg Tablet SR\r
Alnahist 16mg Tablet\r
Acistal D 30mg/20mg Tablet\r
Artzen 10mg Tablet\r
Aritina 5mg Tablet\r
Azoact 500 Tablet\r
Acetazide 250mg Tablet\r
Azigrand 500mg Tablet\r
Atodin 10mg Tablet\r
Asidrop 20mg Tablet\r
Arsulide S Tablet\r
Azeclean 500mg Tablet\r
Adapan Gel\r
Axedol-P 50mg/500mg Tablet\r
Aritoz Tablet\r
Avopan 40mg Tablet\r
Alpron 0.25mg Tablet\r
Alflam P 100mg/325mg Tablet\r
Apcort 6mg Tablet\r
Arkox MR 60mg/4mg Tablet\r
Acetynet-T Tablet\r
Apectin T Syrup\r
AB Vas F 10mg/160mg Tablet\r
Astromet G2 Tablet SR\r
Azifile LB 500mg Tablet\r
Acmetel-LN Tablet\r
Agcof D Syrup\r
Arkavoxin 100mg Tablet\r
Azi Q 500mg Tablet\r
Anarex DX Syrup\r
Amiking 50mg Tablet\r
Aha-Lax Oral Emulsion Mixed Fruit Sugar Free\r
Abf Injection\r
Azisam 500 Tablet\r
Adilid Plus 100mg/325mg Tablet\r
Ancount Injection\r
Amlorine 5mg Tablet\r
Azax Liquid\r
Aktilax Syrup\r
Anzal Plus 0.25mg/20mg Tablet\r
Allfit Tablet\r
Azisoft 250mg Tablet\r
Actispas-R Tablet\r
Azifix 250mg Tablet\r
Azura 200mg Suspension\r
Agilax Syrup\r
ACN 500mg Tablet\r
Arma MF Tablet\r
Aciglow A Gel\r
Alfastat 10mg Tablet\r
Arokast LC 5mg/10mg Tablet\r
Adred 20mg Tablet\r
Areflux-IT 20mg/150mg Capsule\r
Abzit Gel\r
Antorex D 10mg/40mg Tablet\r
Anigest 200mg Tablet\r
Atronex 0.6mg Injection\r
Abetrol 20mg Tablet\r
Antimol 650 Tablet DT\r
Azibru 500mg Tablet\r
AM-T Tablet\r
Autic 400mg Tablet\r
Antoz DMF Tablet\r
Albiotic Ear Drop\r
Azoxyn 500mg Tablet\r
Aziva 500mg Tablet\r
Azilsmart 40mg Tablet\r
Appetidin Syrup\r
Atrolet EZ F Tablet\r
Acicol Syrup\r
Acitech 150mg Tablet\r
Apin 5mg Tablet\r
Asta Q 50mg/1.25mg/4mg Syrup\r
Amilide P 100mg/500mg Tablet\r
Antizine 10mg Tablet\r
Acicap 30mg/20mg Capsule SR\r
Asthavent DP 4mg Capsule\r
Azkacid D 30mg/20mg Capsule\r
Alcoford 500mg Tablet\r
Axtor 10mg Tablet\r
Atrocard 40mg Tablet\r
Amee 250mg Injection\r
Anamax 250 mg/50 mg/325 mg Tablet\r
Angel Oral Gel\r
Atornic 10mg Tablet\r
Amlona 5mg Tablet\r
Amvus DX Syrup\r
Aricet LA 5mg/60mg Tablet\r
Acinill D Capsule SR\r
Actilist Syrup\r
Alleset M 5mg/10mg Tablet\r
Atomoxet 25mg Tablet\r
Anxilam Plus 0.25 mg/20 mg Tablet\r
Amicalm 200mg Tablet\r
Aspisol AV 10mg/75mg Capsule\r
Altogest 200 SR Tablet\r
Agaplene-C Gel\r
Atal 10mg Tablet\r
Actual Syrup\r
Azirop 500 Tablet\r
Azinil 500 Tablet\r
Aceclean Ear Wax Drop\r
Arobrim T Eye Drop\r
Acipause D 10mg/20mg Tablet\r
Afrax 0.5 Tablet\r
Akuday Eye Drop\r
Aiim 500mg Tablet\r
Aviglip MF Tablet\r
Ancid 150mg Tablet\r
Azadi 500mg Tablet\r
Azirop-LB Tablet\r
Actram P 37.5mg/500mg Tablet\r
Apygain Syrup\r
Aretus-D Syrup\r
Apzyth 500 Tablet\r
Apedin N Syrup\r
Amgicin 1000 Injection\r
Acizo 20mg Tablet\r
Atorvan F 10mg/160mg Tablet\r
Aroxib 90mg Tablet\r
Amiron 500mg Injection\r
Agicold Tablet\r
Acivex 400mg Tablet DT\r
Alcin 500mg Injection\r
Avcort 6mg Tablet\r
Anzop 40mg Tablet\r
Acu-Spas Tablet\r
Avcaine Oral Gel\r
Alfro-M Tablet\r
Acnoton 30mg Soft Gelatin Capsule\r
Ascad 150mg Tablet\r
Azitrin 500mg Tablet\r
Amsyc 100mg Tablet\r
Activa S 50mg/10mg Tablet\r
Alext 5mg Tablet\r
Azipal 250 Tablet\r
Azosis 500mg Tablet\r
Acfoe-AZ Tablet\r
Acioff 40mg Tablet\r
Amlogod 5mg Tablet\r
Azitres 500 Tablet\r
Aroflur Eye Drop\r
Avtop 40 Tablet\r
Amopin 5mg Tablet\r
Arzur 15 Tablet\r
Azithrov 500 Tablet\r
Abtmed 250mg Tablet\r
Anxipar 0.5mg Tablet\r
Atranza Capsule\r
AT M 5 mg/50 mg Tablet\r
Autadol 50mg/325mg Tablet\r
Axipin 5mg Tablet\r
Aziset 500mg Tablet\r
Apentral 40mg Tablet\r
Arimol Suspension\r
Angilol 20mg Tablet\r
Atilor 1mg Tablet\r
Axofit-G 300 Tablet\r
Acmetel-AM Tablet\r
Amzole 20mg Capsule\r
Alciz AC Tablet\r
Albumaps 100mg Injection\r
Aconmyth G 300mg/500mcg Tablet\r
ALTAS-AT 5MG/50MG TABLET\r
Amitant Kit\r
Acfast D 50 mg/10 mg Tablet\r
Altuss 10 mg/2 mg/10 mg Syrup\r
Armez 20mg Capsule\r
Amloz H  Tablet\r
Azu OD 100mg/5ml Syrup\r
Agrus Syrup\r
All Natural D Capsule\r
Axclopain-TP Tablet\r
Amyrab 20mg Tablet\r
Asrapan 40 Tablet\r
Adgram 3mg Injection\r
Acipax 10mg Tablet\r
Anurab IT 20mg/150mg Tablet\r
Atitone Syrup\r
Acezon MR 100mg/325mg/250mg Tablet\r
Abides Tablet\r
Aziwave 500 Tablet\r
Atik-MR Tablet\r
Atorgem 10mg Tablet\r
Azipic 500mg Tablet\r
Adcef LB Tablet\r
Apiup 2mg/275mg Syrup\r
Acneone 20mg Capsule\r
Animol 500mg Tablet\r
Acetramol Tablet\r
Alefen-M Tablet\r
Azovis 500 Tablet\r
Asetamole 650mg Tablet\r
Alleto-L Tablet\r
Astovas 10 Tablet\r
Aztrin 500mg Tablet\r
Azom Dry Syrup\r
Antesvel 250mg Tablet\r
Alvitel CH 40mg/12.5mg Tablet\r
Acticod Syrup\r
Azilo 500mg Tablet\r
Azthro 500 Tablet\r
Atloma 5mg/50mg Tablet\r
Atromend-Gold-Forte Capsule\r
Aviglic 80mg Tablet\r
Aova-F 10mg/160mg Tablet\r
Amlocard-S 2.5 Tablet\r
Acicol O Syrup\r
Andypine MT 5mg/50mg Tablet\r
Alzigo 10mg Tablet\r
Advin M 18.75mg/162.5mg Tablet\r
Amist L 5mg/10mg Tablet\r
Apetin Drop\r
Ambiz 10mg Tablet\r
AMI 500mg Injection\r
Acufight 20mg Soft Gelatin Capsule\r
Azmino Plus Tablet\r
Acilo 20mg Tablet\r
Astronex 1mg Tablet\r
Atorvan 10mg Tablet\r
Amlodpin 5mg Tablet\r
Atopin 5mg Tablet\r
Andeson 4mg Tablet\r
Azoth 50 Tablet\r
Aldrone 50mg Injection\r
Apty Syrup\r
Azigon 500mg Tablet\r
Atostat 20mg Tablet\r
Astham 10mg Tablet\r
Aady 100mg Tablet DT\r
Actimol F Tablet\r
Appitro Syrup\r
Albicold Syrup\r
Ajit 500mg Tablet\r
Atrisolon Eye Drop\r
Arsikem 10mg Injection\r
Anvase 1500IU Injection\r
Axcet Tablet\r
Airet HC Cream\r
Azo-P 0.25mg/20mg Tablet\r
Apediol 2mg Tablet\r
Acin 500mg Tablet\r
Azigail B 500mg Tablet\r
Axen 500mg Tablet\r
Atavir 300mg Capsule\r
Anorexin Plus 2mg/5ml Syrup\r
Actinex 30mg Tablet\r
Amcort 40mg Injection\r
Azirith 500mg Tablet\r
Airlung FX 10mg/120mg Tablet\r
Asma OD 400mg Tablet\r
Amanat 5mg Tablet\r
Astexit Tablet\r
Azecade 500 Tablet\r
Ambivox 100mg Tablet\r
Adicold 5mg/325mg/5mg Tablet\r
AMLODIL-AT 5MG/50MG TABLET\r
ALDACTIDE 25MG/25MG TABLET\r
Antem 10mg Tablet\r
Azisil 500mg Tablet\r
Adom P 10mg/500mg Tablet\r
Azetro 500mg Tablet\r
Amtor 5 mg/10 mg Tablet\r
Ambulax Z 10mg Tablet\r
Amtramont-L Tablet\r
Anginil 2.6mg Tablet\r
Art-X Tablet\r
Algnil CF Syrup\r
Aspeeday 75mg Tablet\r
Axces TH Tablet\r
Anquil 0.25mg Tablet\r
Alizet 5mg Tablet\r
Apoxib 90 Tablet\r
Altiazem 30mg Tablet\r
Allflam 400 mg/500 mg Tablet\r
Aplavia 30mg Tablet\r
Amzen LP 50mg/5mg Tablet\r
Anxo 0.5mg Tablet\r
Atek D 30mg/40mg Capsule SR\r
Arsitri 10mg Injection\r
Atromend-AS 20/75 Capsule\r
Amcee 500mg Injection\r
Azinis 500mg Tablet\r
Acmetin Suspension\r
Atorindia- TG Tablet\r
Arogra-M 10mg/120mg Tablet\r
Alip 10mg Tablet\r
Azithom 500mg Tablet\r
Avcaine Syrup\r
Azifort 500 Tablet\r
Alkorik- Forte Tablet\r
Alopine 10mg Tablet\r
Ardin Syrup\r
Azidex 500 Tablet\r
Azilip 500 Tablet\r
Azee AX 500mg/75mg Tablet\r
Aritel-A 40mg/5mg Tablet\r
Alcicort 40mg Injection\r
Alide 100mg/500mg Tablet\r
Adclin 10mg Soft Gelatin Capsule\r
Amanza 1mg Tablet\r
Arofen S 50 mg/10 mg Tablet\r
Acetus-TH Tablet\r
Alciz 5mg Tablet\r
Apinez Syrup\r
Allegcure LC 5mg/10mg Tablet\r
Abotic AC Ear Drop\r
Abtelmi AM 40mg/5mg Tablet\r
Altrip 10mg Tablet\r
Aminol Drop\r
Atazor-R 300mg/100mg Kit\r
Atorfirst EZ 10mg/10mg Tablet\r
Astzin 25mg Tablet\r
Avlinctus Syrup\r
Anvitop 40 Tablet\r
Abitate 250mg Tablet\r
Atorsim ASP 10mg/75mg Capsule\r
Awaydol-SP Tablet\r
Avizox Tablet\r
Aziltrend 40 Tablet\r
Alfate 1000mg Suspension\r
Azile 100mg/5ml Syrup\r
Ampin Plus 250mg/250mg Capsule\r
Avtel AM 40mg/5mg Tablet\r
Anzispas D 80mg/250mg Tablet\r
Acenip-TH 4 Tablet\r
Apabol 25mg Injection\r
Azpar IV Infusion\r
Arobrim Eye Drop\r
Anthro Spas Tablet\r
Aas 10mg Tablet\r
Aimfopan D Capsule SR\r
Afliv Syrup\r
Amlevo 5mg Tablet\r
Azilmac 40 Tablet\r
Allgy Tablet\r
Alpa Dex 4mg Injection\r
Anax 0.25mg Tablet\r
Airomol PD 2 mg/50 mg Liquid\r
Alopec Lotion\r
Alvikof D Syrup\r
Ambicof D Syrup\r
Acgel Nano Gel\r
Alpose 0.5mg Tablet\r
Alext AM 5mg/60mg Tablet\r
Arazin 75mg Tablet\r
Azeemust 500mg Tablet\r
Accure 20mg Tablet\r
Amslide P 100mg/325mg Tablet\r
Atht-LM 5mg/10mg Tablet\r
AMARK 5MG TABLET\r
Alovir 800mg Tablet\r
Asat 10 Tablet\r
Arodase-D 50mg/10mg Tablet\r
Azmo 500mg Tablet\r
Amicest 200mg Tablet\r
Atopin A 5mg/50mg Tablet\r
Accmethyl 4 Tablet\r
Adwin P 125mg/5ml/5mg/5ml Syrup\r
Agraban 5mg Infusion\r
Arkapam 2mg Tablet\r
Ancofex 180mg Tablet\r
Atrovarit 10mg Tablet\r
Alom 20mg Capsule\r
Amlotan 6.25mg Tablet\r
Amleod H 5mg/12.5mg Tablet\r
Azilas 500 Tablet\r
Auditone 4mg Tablet MD\r
Asthim 50mg Injection\r
Akglim-MV 2 Tablet SR\r
Aleez 0.25mg Tablet\r
Atorgen 40 Tablet\r
Aziget 500mg Tablet\r
Azimits 500mg Tablet\r
Adriamycin RTU 50mg Injection\r
Audosis Tablet\r
Acired D 30mg/20mg Capsule SR\r
Aux Tol 300mg Tablet\r
Addira 8 Capsule\r
Absoz 40 Tablet\r
Arthorace Plus Tablet\r
Avdol P 325mg/37.5mg Tablet\r
Arina-D Tablet\r
Alovoxa 100mg Tablet\r
Avogest 300 Softgel Capsule\r
Amibiotic 500mg Injection\r
Aditop Gel\r
Airomol 100 mg/2 mg Tablet\r
Azithree 500mg Tablet\r
Abmef Spas 10mg/250mg Tablet\r
Alpink 100mg Tablet\r
Azilan 500mg Tablet\r
Ase 10mg Tablet\r
Atrocard AC 75mg/10mg/75mg Capsule\r
Acent D 80mg/100mg Tablet\r
Avithro 500 Tablet\r
Aleva A Syrup\r
Arzole-DSR Capsule\r
Adakem 0.1% Gel\r
Anrab D 30mg/20mg Capsule SR\r
Allpan 40 Tablet\r
Aspent 60mg Tablet\r
Azinik 500mg Tablet\r
Angio 25mg Tablet\r
Aquamone Cream\r
Amon 500mg Injection\r
Alropan 40mg Tablet\r
Azilius 500mg Tablet\r
Alenost D Tablet\r
Arkpine-D Tablet\r
Alamin SE 410 mg/100 mg/290 mg/130 mg Infusion\r
Aziglow 250mg Tablet\r
Avdec SP 50mg/325mg/10mg Tablet\r
Ampen 40mg Tablet\r
Anol-Ad 50 Tablet\r
Amixon 500mg Injection\r
Azmafree 5mg/10mg Tablet\r
Acontop 40mg Tablet\r
Amess Eye Drop\r
Aceclonec TH 4mg/100mg/325mg Tablet\r
Abidap Gel\r
Axodigex Gel Mint Sugar Free\r
Atorastin F 10mg/160mg Tablet\r
Aclotem-T4 Tablet\r
Azif 250mg Tablet\r
Azegud 500mg Tablet\r
Amitral 100mg Injection\r
Avandia 4mg Tablet\r
Antol 150mg Tablet\r
Azith 100mg/5ml Oral Liquid\r
Amic 250mg Injection\r
Ambose M 500mg/0.2mg Tablet\r
Acimar Syrup\r
Azukind 500mg Tablet\r
Analgiawin S 50mg/325mg/10mg Tablet\r
Abrizol-DSR Capsule\r
Anutus D Syrup\r
Atorma 20 Tablet\r
Atol 50mg Tablet\r
Aciraz IT 20mg/150mg Capsule\r
Acemak TH 4mg/100mg/325mg Tablet\r
Allrelief LM Tablet\r
Aldosin D 8mg/0.5mg Capsule\r
Azifeel 250mg Tablet\r
Alizol 40 Tablet\r
Aziwell 500mg Tablet\r
Apel 2mg/5ml Syrup\r
Arilam 5mg Tablet\r
Arisun 30mg Tablet\r
Azitic 500mg Tablet\r
Amadol 50mg Injection\r
Adoxi 120mg Injection Combipack\r
Azigrand LB 500 Tablet\r
Azitouch 500 Tablet\r
Aricalm Tablet\r
Alkadryl Syrup\r
Allefine FX 10mg/120mg Tablet\r
Ashmik 500mg Injection\r
AB Rozu F 160mg/10mg Tablet\r
Atorcaid CV 20 Capsule\r
Azivox 500mg Tablet\r
Airway-FX 10mg/120mg Tablet\r
AzatiRel Injection\r
Antram Injection\r
Alnamet GP Tablet\r
Alsolide MR Tablet\r
Azifran 500mg Tablet\r
Ana 200mg Tablet\r
Atohyl 10 Tablet\r
Azbil 500mg Tablet\r
Azibet 200mg Oral Suspension\r
Adrib 10mg Injection\r
Alzet 0.25 Tablet\r
Aridone 2mg Tablet\r
Ahalac Liquid Laxative\r
Ascochew Chewable Tablet Orange\r
Atorgift 10mg Tablet\r
Acnebet-N Cream\r
Apenorm 2mg Syrup\r
Afdicold Drop\r
Atc 800mg Tablet\r
Autidine 40mg Tablet\r
Atelol 50mg Tablet\r
Aldogest 300 SR Tablet\r
Agrolac Suspension\r
Admitine 10mg Tablet\r
Amnorm 5mg Tablet\r
Alvicet 5mg Tablet\r
Azimet 250mg Capsule\r
Aina 500mg Tablet\r
Alevo M 5mg/10mg Tablet\r
Amigatin LS 100mg/10mg Tablet\r
Azinip 500mg Tablet\r
Abimome Cream\r
Abozith 500mg Tablet\r
Alcitra 10mg Tablet\r
Azire 500mg Tablet\r
Asolor  10 Tablet\r
Aclomax 75mg Injection\r
Anzol DP 10mg/20mg Tablet\r
AFF 10mg/160mg/5mg Tablet\r
Anbrol 50mg/500mg Tablet\r
Asthro 250mg Tablet\r
Atcasia 10 Tablet\r
Alevac-M Tablet\r
Amlosat M 5mg/25mg Tablet\r
Azilay 500 Tablet\r
Angiosar 40mg Tablet\r
Ateez 0.5mg Tablet\r
AMTEK-AT 5MG/50MG TABLET\r
Alpenta D 30mg/40mg Capsule SR\r
Alwid 250mg Tablet\r
Agidril Syrup\r
Asmazed 50 mg/1.25 mg/2 mg Syrup\r
Aziway 500mg Tablet\r
Azrol 25mcg Inhaler\r
Azitrac 500mg Tablet\r
Anaball 25mg Injection\r
Azwel 500mg Tablet\r
Alcetra Syrup\r
Assuag 40mg Tablet\r
Atoclop 10 Tablet\r
Acelide 100mg/500mg Tablet\r
Adituss D Syrup\r
Abira 250mg Tablet\r
Arcmont LC 5mg/10mg Tablet\r
Athrovas Gold 75mg/20mg/75mg Capsule\r
Aso LM 5mg/10mg Tablet\r
Axen 500 LB Tablet\r
Adoloc 20mg Capsule\r
Avovas 20 Tablet\r
Azolip 500 Tablet\r
Axefire DM 10 mg/20 mg Capsule\r
Arolet Tablet\r
Anthracin 50mg Injection\r
A Pine 50mg Tablet\r
Anxionil 1mg Tablet\r
Amlogen 2.5mg Tablet\r
Apkos-DSR Capsule\r
Atorset 20mg Tablet\r
Axicold NL Tablet\r
Acicure D 10mg/20mg Capsule\r
Azison 500mg Tablet\r
Atorcin-F 10 Tablet\r
Alzidoc 5mg Tablet\r
Acetanov-N Tablet\r
Anazine-M Tablet\r
Agretax MF 500 mg/250 mg Tablet\r
Atodac-P 300mg/325mg Tablet\r
Azisur 500mg Tablet\r
AMZEL 5MG TABLET\r
Angitol Plus 5 mg/50 mg Tablet\r
Azigold 200mg/5ml REDIMIX\r
Aptacid Tablet\r
Amipic 500mg Injection\r
Amvio H 5 mg/12.5 mg Tablet\r
Aishtel 40mg Tablet\r
Aishtel H 40mg/12.5mg Tablet\r
Aptirize CT Syrup\r
Azirob 500mg Tablet\r
Alnaros F 160mg/10mg Tablet\r
Acmetel-CH Tablet\r
Avantaz Tablet\r
Atodin CV 10mg/75mg Tablet\r
Aldetel AM 40mg/5mg Tablet\r
Alefex 120mg Tablet\r
Arpie 15mg Tablet\r
Almon M 5mg/10mg Tablet\r
Arodec 25mg Injection\r
Azitim 100 Liquid\r
Allekast-M Tablet\r
Ahlmide P Eye Drop\r
Atoritic 10mg Tablet\r
Antilep 200mg Tablet\r
Alom Mps Suspension\r
Azowin 500mg Tablet\r
Arrest 500mg/12.5mg/10mg Tablet\r
Amitrilix 10mg Tablet\r
Acquin 20 Capsule\r
Azipen 100mg Readymix\r
Atorniz 10 Gold Capsule\r
Abetin-NT 200 Tablet\r
Acitreat Tablet\r
Amfexo-M Tablet\r
Atormac D 10 Tablet\r
Atpure 50mg Tablet\r
Alitop 80 Injection\r
Acizap-DSR 30mg/40mg Tablet\r
Alrif 0.5mg Tablet\r
Azromi 500mg Tablet\r
Acixx Syrup Saunf\r
Azirock 500mg Tablet\r
Anicin 500mg Injection\r
Adulax Tablet\r
Afzole D 10mg/20mg Capsule\r
Aegamox-KT Eye Drop\r
Amline 5 Tablet\r
Azitez 500mg Tablet\r
Adcospas Tablet\r
Amilab Eye Drop\r
Audon 4mg Tablet\r
Actodol Injection\r
Acenil-T Tablet\r
Appetime Drops\r
Aamin L 5mg/5mg Tablet\r
Arthophen 500mg/50mg/500mg Tablet MR\r
Alarrest 120mg Tablet\r
Axylim 2mg Tablet\r
Arnikof D Syrup\r
Amlocard AT 5mg/50mg Tablet\r
Alton F 0.25mg/20mg Tablet\r
Aifenac SP 50mg/325mg/10mg Tablet\r
Andomax 25mg Injection\r
Amleod-AT Tablet\r
Adoxo M 400mg/10mg Tablet\r
Atortrue 10mg Tablet\r
Alidec 100 Injection\r
Amistride 50mg Tablet\r
Aronac Tablet\r
Adidase Tablet\r
Aturis EZ 10mg/10mg Tablet\r
Ampiliv 10 Tablet\r
Avilonac 50mg Tablet\r
Arity 10mg Tablet\r
Ada Clyne Gel\r
Astovin 10mg/160mg Tablet\r
Anupan 40mg Tablet\r
Aspine AT 5mg/50mg Tablet\r
Abtolol 50mg Tablet\r
Aridus 10mg Tablet\r
Arydomp 30mg/40mg Capsule SR\r
Arthorid P 100 mg/500 mg Tablet\r
Azicid 250mg Syrup\r
Alcare-CC Tablet\r
Amycin 50mg Injection\r
Acetazone 250mg Tablet\r
Allezo M 5mg/10mg Tablet\r
Atordin 10mg Tablet\r
Amlomark AT 5mg/50mg Tablet\r
Azizap Tablet\r
Aticort 6mg Tablet\r
Arifive 20mg Tablet\r
Alcohist 16 Tablet\r
Aiopan 40mg Tablet\r
Adplatt 75mg Tablet\r
Adgril A Tablet\r
Azylin 500mg Tablet\r
Adipam 25mg Injection\r
Alzom 0.5mg Tablet\r
Atorlive 10mg Tablet\r
Amotic Tablet\r
Alflux 0.25mg/20mg Tablet\r
A Tide 50mg Injection\r
Arkaglip M 500mg/50mg Tablet\r
Amlode-H Tablet\r
Amtas AT F 5 mg/50 mg Tablet\r
Amisac 250mg Injection\r
Amikas 250mg Injection\r
Amcardia AT 2.5 mg/50 mg Tablet\r
Agile S 50 mg/325 mg/10 mg Tablet\r
Alfutrol D Tablet\r
Amlo-Dalcare T 40 Tablet\r
Aamin A 5mg/50mg Tablet\r
Anapol 650mg Tablet\r
Azithox 500mg Tablet\r
Atorvasia 10mg Tablet\r
Azimid 250mg Tablet\r
Acvom 10mg/20mg Tablet\r
Azeemac 500mg Tablet\r
Anmol Infusion\r
A-Mycin Tablet\r
Acmetel-H Tablet\r
Azitha 500mg Tablet\r
Allitocort 6mg Tablet\r
Alfabet Eye Drop\r
Acilet 1000mg Tablet\r
Amicos 250mg Injection\r
Albicet AM Plus 75mg/5mg/10mg Tablet SR\r
Aziran 500mg Tablet\r
Adiglipt M 500mg/20mg Tablet\r
Arkazid 2mg Tablet\r
Azon 6mg Drop\r
Azikam 250mg Tablet\r
Argesic Plus 50 mg/500 mg Tablet\r
Arz 20mg Tablet\r
Amlan S 2.5mg  Tablet\r
Atcid 40mg Tablet\r
A Pin 50mg Tablet\r
Azzure 100mg Injection\r
Anastar 1mg Tablet\r
Azitrop Oral Drops\r
Ambiocin 500mg Injection\r
Amlok AT 5mg/50mg Tablet\r
Azithar 500mg Tablet\r
Alkagel Oral Gel Mint Sugar Free\r
Allariz 180mg Tablet\r
Amlic 500 Injection\r
AT-Click 10 Tablet\r
Azikap 250mg Tablet\r
Amigal 200mg Tablet\r
Adosice-DS Tablet\r
Arokast FX 10mg/120mg Tablet\r
Antiplatt Plus 75 mg/75 mg Tablet\r
Anexidep 5 mg/25 mg Tablet\r
Acithroc 500mg Tablet\r
AMNEXT-AT 5MG/50MG TABLET\r
Atpram 10mg Tablet\r
Astrotel 40mg Tablet\r
Aarpen D 10mg/40mg Tablet\r
Amanza MP 1mg/500mg/15mg Tablet\r
Adle Eye Drop\r
Azrocin 500mg Tablet\r
Auzpep D 50mg/10mg Tablet\r
Abvida M 850mg/50mg Tablet\r
Agrocet 10mg Tablet\r
Appatim Eye Drop\r
Amlochem AT 5 mg/50 mg Tablet\r
Amedil 4mg Tablet\r
AURLIP 5MG TABLET\r
Azearly 40 Tablet\r
Altirab-D 10mg/20mg Tablet\r
Angibrad 5mg Tablet\r
Aziact 500mg Tablet\r
Asuc 500mg Suspension\r
Arnet Plus Tablet\r
Asmide 100mg Capsule\r
Amvik 5mg Tablet\r
Avokold Tablet\r
Affinus Tablet\r
Anz 500mg Tablet\r
Amyvit Plus Injection\r
AG 5mg Tablet\r
Adnast Tablet\r
Amoly Tablet\r
Anzole 20 Capsule\r
Azisef 500mg Tablet\r
Alfutrol 10mg Tablet\r
Amlodus AT 5 mg/50 mg Tablet\r
Azitru 100mg/5ml Dry Syrup\r
Alistor 10mg Tablet\r
Asitor C 20mg/75mg Tablet\r
Arthrodac 20mg Tablet\r
Acort 10mg Injection\r
Axiglim M 1mg Tablet\r
Arilan 10mg Tablet\r
Avicus F 10mg/145mg Tablet\r
Analgiawin Plus 50mg/100mg/325mg Tablet\r
Amlotic T 40mg/5mg Tablet\r
Aborax Tablet\r
Atenom AM 5mg/50mg Tablet\r
Avolide P DS Syrup\r
Aziel 500 Tablet\r
Amikanex 500mg Injection\r
Azycin 200mg/5ml Rediuse\r
Abstet Tablet\r
Adadis Cream\r
Aripamat 10mg Tablet\r
Adene C Gel\r
Acekyor-D 80mg/100mg Tablet\r
Azonic 500 Tablet\r
Aptijem Syrup\r
Amab Injection\r
Anupan D 10mg/40mg Tablet\r
Azirak 500mg Tablet\r
Azikast-L Tablet\r
Axovol 200mg Tablet\r
Abrozine-D Tablet\r
Amstat 20mg Tablet\r
Azactiv 100mg Injection\r
Azeeta 100mg Tablet DT\r
Asmygaba-M Tablet\r
Acord A Tablet\r
Afdicold Tablet\r
Azinorm-O 10mg/20mg Capsule\r
Arpicin 30mg Tablet\r
Aplet 75mg Tablet\r
Acitros 25mg Capsule\r
Ageliv 300mg Tablet\r
Apletro 5mg Tablet\r
Actimet 1mg/500mg Tablet SR\r
Atorfit D 20mg/1000IU Tablet\r
Aziril 250 Tablet\r
Amli AT 5mg/50mg Tablet\r
Acnowin 20mg Capsule\r
Asformin GV 1mg/500mg/0.2mg Tablet\r
Ataqued Syrup\r
Azipeg 250mg Tablet\r
Acefate Syrup\r
Alci 5mg Tablet\r
Arkaflam Tablet\r
Anxizam Plus 0.5 mg/25 mg Tablet\r
Apicord 10mg Tablet\r
Abitate U Tablet\r
Actfit 100mg Tablet SR\r
Atormex 10mg Tablet\r
Atdol Plus 50mg/325mg Tablet\r
Azmod 500mg Tablet\r
Acobal G 300mg/500mcg Capsule\r
Amsafe 50mg/10mg Tablet\r
Atostatin 20mg Tablet\r
Azilux Suspension\r
Aretop-DSR Capsule\r
Atyline 25mg Tablet\r
Azisan 500mg Tablet\r
Azlemon Tablet\r
Andelet LC 5mg/10mg Tablet\r
Asmitel AM 40mg/5mg Tablet\r
Amlobid 5 mg/50 mg Tablet\r
Amlotus 10mg Tablet\r
Atroset 10mg Tablet\r
Acidof 20mg Capsule\r
Actfit-P 50mg/500mg Tablet\r
Amlotec-AT 5mg/50mg Tablet\r
Asdox 200 Tablet DT\r
Asthamon BL 10mg/10mg Tablet\r
Arol 10mg Tablet\r
Abex-IT 20mg/150mg Tablet\r
Absull 200 Tablet SR\r
Antigus D 30mg/40mg Capsule\r
Atorvacare 40mg Tablet\r
Aciright 40mg Tablet\r
Amsus Forte 0.4mg/0.5mg Tablet\r
Azeemune 250mg Tablet\r
AMENA 5MG/5MG TABLET\r
Adgril Tablet\r
Azivital 250mg Tablet\r
Amlyzo ES 30mg/40mg Capsule\r
Alodryl Syrup\r
Atop 50mg Tablet\r
Amopine 5mg Tablet\r
Acidrim Tablet\r
Adnet 3mg Injection\r
Alles D Tablet\r
Amlopil 5mg Tablet\r
Adopin 10mg Tablet\r
Atorrex 20 Tablet\r
Atcox 90mg Tablet\r
Axitaxel 100 Injection\r
Agt-DC Syrup\r
Azibloc 500mg Tablet\r
Aimez D 10mg/20mg Capsule\r
Angifree 30mg Tablet\r
Aggritor 5mg Infusion\r
Angiguard 10mg Tablet\r
Aziwis 500mg Tablet\r
Azrade 500mg Tablet\r
Azitag Tablet\r
Angenim P Suspension\r
Azimount 500mg Tablet\r
Atvel 10mg Tablet\r
Assipan 40mg Tablet\r
An Tricip Syrup\r
Azeetee 250mg Tablet\r
Actidex Syrup\r
Arocoxia 90mg Tablet\r
Aziglo 500 Tablet\r
Astawin LS 0.25mg/10mg Tablet\r
Apgab 300mg/500mcg Tablet\r
Amcodex AP Syrup\r
Alfexo 120 Tablet\r
Asticid Gel\r
Akucort 6mg Tablet\r
Avazide 60mg Tablet XR\r
Amislor 200mg Tablet\r
Azin D 20mg/15mg Tablet\r
Amet 500mg Tablet SR\r
Aripicad 15mg Tablet\r
Acilanz 30mg Capsule\r
Atorivas EZ 10 mg/10 mg Tablet\r
Aznee 250mg Tablet\r
Anze 5mg Tablet\r
Acicul Syrup\r
Axypent 40mg Tablet\r
Astrapan-DSR 30mg/40mg Tablet\r
Anoril 500mg/25mg/5mg Tablet\r
Avispas 20mg/500mg Tablet\r
Amnorm-A 5mg/50mg Tablet\r
Arycin 500mg Tablet\r
Ani Spa 10mg/150mg Tablet\r
Atovis 10mg Tablet\r
Avotor 10mg Tablet\r
Apine-AT 5mg/50mg Tablet\r
Astomont FF 10mg/120mg Tablet\r
Amjoy 30mg Tablet\r
Acmanet 333mg Tablet\r
Amol P 50mg/325mg Tablet\r
Antized 5mg/5ml Syrup\r
Azithrot 500mg Tablet\r
Azinok 500mg Tablet\r
Amezole 20mg Capsule\r
Arm Q Injection\r
Azebid 500mg Tablet\r
Aldom 1mg/ml Drop\r
Angiosar-H 40mg/12.5mg Tablet\r
Agpanta Plus 30mg/40mg Capsule\r
Aptan Syrup\r
Atakare 5 mg/50 mg Tablet\r
Avacan 80mg Tablet\r
Abcid D 10mg/20mg Capsule\r
Azidil 500mg Tablet\r
Avmol 650 Tablet\r
Amozith 500 Tablet\r
Amtron 4mg Tablet\r
Asmanixt-FB 200 Capsule\r
Acetel 600mg Tablet\r
Azafab 100mg Injection\r
Ateloc 50mg Tablet\r
Atorvil 40mg Tablet\r
Albicinn D 15mg/20mg Tablet\r
Aziff 250mg Tablet\r
Atorvaliz 10mg Tablet\r
Acobose 25mg Tablet\r
Actimycin 500mg Tablet\r
Anafil 600mg Tablet\r
Atrolet EZ Tablet\r
A Kort 40mg Injection\r
Apzin 5mg Tablet\r
Aztra 500mg Tablet\r
Abicet-L 5mg Tablet\r
Atrapar Eye Drop\r
Alirab 20mg Tablet\r
Azcal 1250mg/250IU Tablet\r
Anilide Suspension\r
Azilix 500mg Tablet\r
Adrizen-M Tablet\r
Amimac 500mg Injection\r
Asvsartan 40mg Tablet\r
Armez D 10mg/20mg Capsule\r
Appirad Syrup\r
Atozit 10mg Tablet\r
Atoxy 25mg Tablet\r
Amiliv 200 Tablet\r
Aimfokast L Syrup\r
Azmox 500mg Capsule\r
Azyn 250mg Tablet\r
Aziyo 500mg Tablet\r
Abloric 100mg Tablet\r
Amal 150mg Injection\r
Azimick 500mg Tablet\r
Angil AT 5mg/50mg Tablet\r
Alvastin 10mg Tablet\r
Aova-EZ 10mg/10mg Tablet\r
Atofast 10mg Tablet\r
Apojem Th 4mg/100mg/325mg Tablet\r
Azicen 250mg Tablet\r
Adlevo 10mg Tablet\r
Adzo-D Syrup Sugar Free\r
Amic T 500mg/250mg Tablet\r
Alcyone 20mg Tablet\r
Auctimet G 1mg/500mg Tablet SR\r
Alcod Tablet\r
Avmet 500mg Tablet SR\r
Amlochest AT 5mg/50mg Tablet\r
Atorcaid-F Tablet\r
Amrocin Ointment\r
Axtel AM 40mg/5mg Tablet\r
Auronim 100mg Tablet\r
Admadol-P 325mg/37.5mg Tablet\r
Apanta 40mg Tablet\r
Acedome 10mg/500mg Tablet\r
Axitel 40mg Tablet\r
Azonim P 100mg/325mg Tablet\r
Amlozone 5mg Tablet\r
Atorsis-F Tablet\r
Allorid M 5mg/10mg Tablet\r
Alnaparin 60mg Injection\r
Amalgard 20mg Injection\r
Avidip 2.5mg/5mg/10mg Tablet\r
Arbetol 200mg Tablet\r
Azifam 250mg Tablet\r
Adimont-FX Tablet\r
Adzith 500 Tablet\r
Azides 200mg Oral Drops\r
Accip Plus 4mg/100mg/325mg Tablet\r
Alvitel LN 10mg/40mg Tablet\r
Avtop D 30mg/40mg Capsule SR\r
Azipoz 250mg Tablet\r
Aspicet 5mg Tablet\r
Axospin 16 Tablet\r
Atmost 25mg Tablet\r
Allofex 180mg Tablet\r
Azal SL 250mg Tablet\r
Acord L 50mg/5mg Tablet\r
Ambocuf Syrup\r
Asvogli 0.3mg Tablet\r
Ase DP Tablet\r
Azisco 500mg Tablet\r
Alticet 5mg Tablet\r
Abra 20mg Tablet\r
Alurid 300mg Tablet\r
Anzy 100mg Dry Syrup\r
Aldust M 5mg/10mg Tablet\r
Actilop 50mg Tablet\r
Aurocitine 10mg Tablet\r
Agikuff Syrup\r
Adpanta 40mg Tablet\r
Amlo E 5 mg/5 mg Tablet\r
Amstar 5mg Tablet\r
Aridic Plus 50mg/325mg Tablet\r
Appetin Syrup\r
Afdiex 5mg Tablet\r
Atorpac 20 Tablet\r
Acitreat-D Tablet\r
Amlodose-AT Tablet\r
Azidus 250mg Tablet\r
Airovas 10 Tablet\r
Alokem M 5mg/50mg Tablet\r
Azathis 500mg Tablet\r
Atosh 10mg Tablet\r
Aciright D 30mg/40mg Capsule SR\r
Aith 500mg Tablet\r
Alis AT 2.5mg/50mg Tablet\r
Angip Plus Tablet\r
Axcold Tablet\r
Ampant-D SR 30mg/40mg Capsule\r
Aldinir Suspension\r
Abamax 25mg Tablet\r
Azilox 500mg Tablet\r
Alnice P 100mg/500mg Tablet\r
Amset XT 5 mg/50 mg Tablet\r
Angitel 80mg Tablet\r
Antrozin Tablet\r
Apewin 4mg Tablet\r
Amlochol 5 mg/10 mg Tablet\r
Anzithro Oral Drops\r
Aret 0.025 Gel\r
Akcet-M Tablet\r
Azitin 500mg Tablet\r
Acefem Fort 80mg/100mg Tablet\r
Ayatel Beta 40mg/25mg Tablet\r
Addie Cold Tablet\r
Atada 20mg Tablet\r
Amiport 200 Tablet\r
Amikem 500mg Injection\r
Athocon Cream\r
Amikafine 500mg Injection\r
Asginase 10000IU Injection\r
Aviglen Forte Tablet\r
Azirun 500mg Tablet\r
Akmiret Soft Gelatin Capsule\r
Apzole 40mg Tablet\r
Aldrofem 80mg/250mg Tablet\r
Azidro 500 Tablet\r
Ace Plus Oral Suspension\r
Alevac 5 Tablet\r
Azecas LB 500mg Tablet\r
Azioth 500mg Tablet\r
AIWO NAC+ 800mg Tablet\r
Amlofit-AT Tablet\r
Aardom 40mg Tablet\r
Ampi AT 5mg/50mg Tablet\r
Akmol 650 Tablet\r
Actspas DM 80mg/250mg Tablet\r
Adride 1mg Tablet\r
Atorkem 20mg Tablet\r
AGRETAX 500MG TABLET\r
Abingem 200mg Injection\r
Ancel 500mg Injection\r
Ami Tel 50mg Injection\r
Ariwa Syrup\r
Alfugud-D Tablet\r
Azipl 500mg Tablet\r
Alietop 40mg Tablet\r
Adzovit 12 Combipack Injection\r
Aimfoheal DP Tablet\r
Affovog-M3 Tablet SR\r
Affycet 10mg Tablet\r
Alstar 1mg Tablet\r
Albolin 50mg Injection\r
Adnim P 100mg/500mg Tablet\r
Alvicet-M 5mg/60mg Tablet\r
Accuglim 2mg Tablet\r
Apikast L 5mg/10mg Tablet\r
Amloviz AT 5mg/50mg Tablet\r
Arkox P 60mg/325mg Tablet\r
Atorchek 10mg Tablet\r
Aripiz 15mg Tablet\r
Alto DX Syrup\r
Anax-SP Tablet\r
Abitor F 10mg/160mg Tablet\r
Aboflam-Plus Tablet\r
Angidec 50mg Injection\r
Astraparin 60mg Injection\r
Arabe 20mg Tablet\r
Anoxib 60mg/4mg Tablet\r
Asteride 120mg Tablet\r
Anxorax 10mg Tablet\r
Alp X 0.5mg Tablet\r
Azizom 500mg Tablet\r
Adnil 5mg Tablet\r
AT Beta Tablet\r
Argella 5mg Tablet\r
Algesin 8mg Tablet\r
Alirab IT 20mg/150mg Capsule\r
Atorvest 20mg Tablet\r
Achicid-D 30mg/20mg Capsule\r
Atovib F Tablet\r
Azywell 200mg Syrup\r
Adodase K 50mg/10mg Tablet\r
Aricoff Junior Syrup\r
Acit Gel\r
Anxitab 25mg/10mg Tablet\r
Azmust 500 Tablet\r
Airvoiz 5mg Tablet\r
Alopam 0.5mg Tablet\r
Acehike TH 4mg/100mg/325mg Tablet\r
Azilee 500mg Tablet\r
Angioblok 5mg Tablet\r
Atenowal 25mg Tablet\r
Aldodec 50mg Injection\r
Avastral 10mg Tablet\r
Amigraf 0.5 Capsule\r
Amichlor 12.5 mg/5 mg Tablet\r
Alfio 5mg/10mg Tablet\r
Azibrite 500mg Tablet\r
Almizol F Cream\r
Amikatil 100mg Injection\r
Atorin N 10 mg/375 mg Tablet\r
Acigrip 20 mg/40 mg Tablet\r
Amlarex AT 5mg/50mg Tablet\r
Akomin 500mg Tablet\r
Azisung 500 Tablet\r
Amlimo MP 2mg/500mg/15mg Tablet\r
Appyvate Syrup\r
Amiojust 200mg Tablet\r
Abihalo Ointment\r
Acmeto AM 5mg/50mg Tablet\r
Arole 5mg Tablet\r
Asv-Zol 20 Tablet\r
Adirab D 30mg/20mg Capsule SR\r
Amnip A 5mg/50mg Tablet\r
Azophar 250 Tablet\r
Amlohil 5mg Tablet\r
Amlode-AT Tablet\r
Azimor 500mg Tablet\r
Antico Plus Tablet\r
Azinew 500mg Tablet\r
Abetus LS Syrup\r
Autotron-G 300mg/500mcg Capsule\r
Amlica 5mg Tablet\r
Azatoz 50mg Tablet\r
Abidic Tablet\r
Astipan D 10mg/40mg Tablet\r
Azestar 250mg Tablet\r
Amikon 500mg Injection\r
Amiway 500mg Injection\r
Amtel AM 40mg/5mg Tablet\r
Aspicet M Syrup\r
Atful 10mg Tablet\r
Airlung AB Tablet\r
Azoalfa 50 Tablet\r
Axroz 10mg Tablet\r
Atorzap 10mg Tablet\r
Angiografin Infusion\r
Awnaron 4mg Tablet\r
Azide-M Tablet\r
Agem 500mg Tablet\r
Asozole D 10mg/20mg Capsule\r
Azivio 500mg Tablet\r
Aminemeg 100mg Injection\r
Atrodac 10 Tablet\r
Aomiz 20mg Capsule\r
Acebust-Cold Tablet\r
Aedicold-D Tablet\r
Amsort 5 Tablet\r
Antoxib 90mg Tablet\r
Apimont-L Kid Syrup\r
Amineg 500mg Injection\r
Aeldox 20mg/20mg/5mg Tablet\r
Azia 250mg Tablet\r
Aziscan 500mg Tablet\r
Aplomin AT 5mg/50mg Tablet\r
Azobe 500mg Tablet\r
Amloheal 5mg Tablet\r
Azilad 250 LB Tablet\r
Azan 500mg Tablet\r
Aptital Syrup Sugar Free\r
Arlocet-M Tablet\r
ALVEX BR SYRUP\r
Azimist 500mg Tablet\r
Amfirst AT 5mg/50mg Tablet\r
Asthelite Forte 2 mg/100 mg Tablet\r
Axid IT 20mg/150mg Capsule\r
Alihist 8mg Tablet\r
Alp FTD 0.5mg/20mg Tablet\r
Altole 40mg Tablet\r
Ancolin 2mg Tablet\r
Arzola 20mg Tablet\r
Avecet 5mg Tablet\r
Alvitel AM 40mg/5mg Tablet\r
Amlofar 5mg Tablet\r
Acedom 30mg/20mg Capsule SR\r
Alvomat M 5mg/10mg Tablet\r
Anarizin 75mg Tablet\r
Alleset 5mg Tablet\r
Alflam Kold Tablet\r
Atorford 10 Tablet\r
Atoran F 10mg/160mg Tablet\r
Appitime Syrup\r
Artan H 50mg/12.5mg Tablet\r
Azeo 200mg Dry Syrup\r
Ascotus CF Syrup\r
Adpar 10 mg/500 mg Tablet\r
AB-Lol 50mg Tablet\r
Alzep 0.25mg Tablet\r
Axetel CH Tablet\r
Aziagio 250mg Tablet\r
Avistep 2mg/100mg Capsule\r
Atevan 20mg Tablet\r
Atorless 10mg Tablet\r
Amitstress Tablet\r
Atzaar 50mg Tablet\r
Acetine 1000mg Injection\r
Azikyor 500mg Tablet\r
Alezol D 10mg/20mg Capsule\r
Actirax 0.25mg Tablet\r
Aclozest-D Tablet\r
Anibutol 1000mg Tablet\r
Atochol 10mg Tablet\r
Advo-Lcet Tablet\r
Abcof DX Syrup\r
Auxigin 150 SR Tablet\r
Alfine 120mg Tablet\r
Abcort 6 Tablet\r
Aceclotrue Spas 80mg/100mg Tablet\r
Atortek 10mg Tablet\r
Atromend 20 Tablet\r
Alticort 4mg Tablet\r
Athin 40mg Tablet\r
Azilma 40 Tablet\r
Asodef 6mg Tablet\r
Aptric 12.5mg/5mg Tablet\r
Atordil 40mg Tablet\r
Anzo D 10mg/20mg Tablet\r
Arflur-MX Tablet\r
Atormat 20mg Tablet\r
Ariom D 10mg/20mg Capsule\r
Amitel AM 40mg/5mg Tablet\r
Azidrive 500mg Tablet\r
Adgef 250 Tablet\r
Advocet-M Tablet\r
Azikia 500 LB Tablet\r
Ambicet 5 mg/30 mg Syrup\r
Acord 5mg Tablet\r
Amibet 100 SR Tablet\r
Adgest 100 Capsule\r
Anispas 20mg/100mg Tablet\r
AMBROCARD 2.5MG TABLET\r
Algor 100mg Tablet\r
Azidish 500mg Tablet\r
Angi 5mg Tablet\r
Aziklin 100mg/5ml Suspension\r
Atorhil 10 Tablet\r
Atrosun Eye Ointment\r
Anafebrin 100mg Tablet\r
Azitome 250mg Tablet\r
Allexit 2mg Tablet\r
Azisten 250 Tablet\r
Axazi 500 Tablet\r
Aslide-P 100mg/500mg Tablet\r
Abice- M Tablet\r
Arotim-LA Eye Drop\r
Adlee 5 Tablet\r
Atogold 10mg Tablet\r
Abra Bound Suspension for Injection\r
Aelmont L 5mg/10mg Tablet\r
Azante Kid 100mg Tablet DT\r
Atorvamax 40mg Tablet\r
Atroton 10mg Tablet\r
Azinij 250mg Tablet\r
Ascend 20mg Tablet\r
ALBUTOL 400MG TABLET\r
Aiday 10mg Tablet\r
Astobone Tablet\r
A Tron 4mg Tablet MD\r
Azisym 250mg Tablet\r
Adpep N Tablet\r
Adithro 500mg Tablet\r
Acil OD 500mg Tablet\r
Abrelif Tablet\r
Amikin 500mg Injection\r
Anxiblok TR 40mg Capsule\r
Autcort 6mg Tablet\r
Axiset 4mg Tablet\r
Atorinn CV 10mg/75mg Capsule\r
Amloamp-AT Tablet\r
Avokold N Tablet\r
Aniloc 50mg Tablet\r
Alom D 10mg/20mg Capsule\r
Atorbia 10mg Tablet\r
Azotik 500mg Tablet\r
Advacort 18mg Tablet\r
Astatin CV 10mg/75mg Capsule\r
Alphator 10mg Tablet\r
Alldase 1500IU Injection\r
Acogesic 650 Tablet\r
ABITEL-AM 40MG/5MG TABLET\r
AT Zol 250mg Tablet\r
Azauk 500mg Tablet\r
Aminat 250mg Injection\r
Appetin PL Syrup\r
Agress Plus 5mg/2mg Tablet\r
Asalite 150mg Tablet\r
Azidale 500mg Tablet\r
Azithas 250mg Tablet\r
Ala QR 5mg/10mg Tablet\r
Amlob 5mg Tablet\r
Abitac 1% Ointment\r
Atorsam 20 Tablet\r
Aciclofit 500 Injection\r
Alphadec 50mg Injection\r
Azniw 250mg Tablet\r
Azipolis 500mg Tablet\r
Aziuse 250 Tablet\r
Abione 500 Tablet\r
Anvast 10 Tablet\r
Azdoc 250 Tablet\r
Arkadep 20mg Tablet\r
Azitru 500mg Tablet\r
Aziline JR 40mg Suspension\r
Aekil Cold Tablet\r
Atornet 20mg Tablet\r
Appecare Syrup\r
A Ret TZ Gel\r
Amid 100mg Injection\r
Amlosure AT 5mg/50mg Tablet\r
Azeeb 500mg Tablet\r
Alvastatin 10mg Tablet\r
Amisulide 100mg Tablet\r
Aurizol R 20mg Tablet\r
Amlovin H 2.5mg/12.5mg Tablet\r
Azvel 250mg Tablet\r
Aziashul 500mg Tablet\r
Abfex-M Tablet SR\r
Anikuf D Syrup\r
Anapine AT 5mg/50mg Tablet\r
Azirax 500mg Tablet\r
Amiard 200mg Tablet\r
Azidix 200mg Syrup\r
Azlice 500 Tablet\r
Atospenn 10 Tablet\r
Atavale 25mg Tablet\r
Arilep 300mg Tablet SR\r
Amizin M 5mg/10mg Tablet\r
Amlotica-AT Tablet\r
Arecort 6mg Tablet\r
Azap 50 Tablet\r
Aova 10mg Tablet\r
Anxolep 0.5mg Tablet\r
Arloc-D 10mg/40mg Tablet\r
A-Card-AM 5mg/50mg Tablet\r
Adipas Tablet\r
Atrapar 0.6mg Injection\r
Azibion 250mg Tablet\r
A-Cet 5mg Syrup\r
Algestrone 200mg Capsule\r
Azispa 250mg Tablet\r
Azintra 500mg Tablet\r
Arivog M 500mg/0.3mg Tablet\r
Aquatel AM 40 Tablet\r
Althral 500mg Tablet\r
Apyhelp Oral Drops\r
Acilowir 400mg Tablet\r
Azemycin 250 Tablet\r
Azivil 500 Tablet\r
AC-Mol Syrup\r
Azitwell 500 Tablet\r
Atorts 40mg Tablet\r
Actros 10mg Tablet\r
Ambrocof S Syrup\r
Absodith 75 Tablet\r
Arizenno 10 Tablet\r
Atorcaid 10 Tablet\r
Abnib 250mg Tablet\r
Atodin Gold 75mg/10mg/75mg Tablet\r
Actkul 20mg Tablet\r
Azocor 500mg Tablet\r
Aciril Pth 4mg/100mg/325mg Tablet\r
Agex Cold Tablet\r
Abtel-AM Tablet\r
Aspidel 150 Capsule\r
Assin 250mg Tablet\r
Amicus 100mg Injection\r
AP Cobal 0.25mg/10mg Tablet\r
Atext-F 25mg/0.5mg Tablet\r
Armilon 1mg Tablet\r
Admox Plus Eye Drop\r
Aziley 500mg Tablet\r
Atenij 50mg Tablet\r
Alzine-D 15mg/20mg Tablet\r
Avenliv 300mg Tablet\r
Azinorm 10mg Tablet DT\r
Aripitex 20 Tablet\r
Ambro TS Tablet\r
Atlip 10mg Tablet\r
Azaus 500mg Tablet\r
Armef Spas 10mg/250mg Tablet\r
Amlotus D Syrup\r
Altamine 5mg Tablet\r
Atofast-F Tablet\r
Adrisome 20mg Injection\r
Atocan 10mg Tablet\r
Aspide 200 Tablet\r
Astodefza 6mg Tablet\r
Adxol 400mg/30mg Tablet\r
Alorid 2mg Tablet\r
Astecort 16 Tablet\r
Acon-T Tablet\r
Anriz M Syrup\r
Adnilon 4mg Tablet\r
Anthacain Gel\r
Avical 625mg/125IU Tablet\r
Atorsim 10mg Tablet\r
Arigest 100mg Capsule\r
Antiban 75 Tablet\r
Ampace 5mg Tablet\r
Alzopax 0.25mg Tablet\r
Alizole Injection\r
Amlion 5mg Tablet\r
Abirakast 250mg Tablet\r
Atorvance 10mg Tablet\r
Alicort 6mg Tablet\r
Azacin-LB 500 Tablet\r
Atorgen-F Tablet\r
Acepar D 80mg/100mg Tablet\r
Arisartan TC 40mg/12.5mg Tablet\r
Azibeta 500mg Tablet\r
Alluton 300mg Tablet\r
Avcet-MK Syrup\r
Azirio 500mg Tablet\r
Azynex 250mg Tablet\r
Amcil A 250mg Injection\r
Acevas 20 Tablet\r
Aedig 0.3mg Tablet\r
Amith 500mg Tablet\r
Acobose M 50mg/500mg Tablet\r
Ambroxen-D Syrup\r
Atorkare 10mg Tablet\r
Azibond 500 Tablet\r
Azibin 250mg Tablet\r
Azme 500mg Tablet\r
Axithro 250mg Tablet\r
Amitrust 250mg Injection\r
Ampty 50mg Tablet\r
Azbci 200mg Syrup\r
Atozol 20mg Tablet\r
Alcoza 6mg Syrup\r
Amalgard D 30mg/20mg Capsule SR\r
Alfunex D 10mg/0.5mg Tablet\r
Atoriq 10mg Tablet\r
Airpan 40mg Tablet\r
Atpan 40mg Tablet\r
Aquaforce 100mg Tablet\r
Aquacin 500mg Injection\r
Ameza 500mg Injection\r
Alpacoff Syrup\r
Altriz-A Tablet\r
Astodol S 50mg/10mg Tablet\r
Abinac-P Tablet\r
Asomole-DP Capsule SR\r
Acinix RD 30mg/20mg Capsule SR\r
Alphavog GM 2mg/500mg/0.3mg Tablet\r
Astorglip M 1000mg/50mg Tablet\r
Atvin 40mg Tablet\r
Amicid 100mg Injection\r
Ampine RL 5 mg/2.5 mg Tablet\r
Anacold Syrup\r
Aldicord 8mg Tablet\r
Axid D 10mg/20mg Tablet\r
Axformin 1000mg Tablet SR\r
Actolin 400mg Tablet\r
Azodis 500mg Tablet\r
Acudol D Tablet\r
Acidion 16mg Tablet\r
Acvirax 400mg Tablet DT\r
Azotel 500mg Tablet\r
Azinolix 250mg Tablet\r
Atolab 20mg Tablet\r
Alotop 25 Tablet\r
Amidine 5 Tablet\r
Akuminic Cold Tablet\r
Auctiz 500mg Tablet\r
Adicof Syrup\r
Acnisil 20mg Tablet\r
Ancort-D Tablet\r
Azipoint 500mg Tablet\r
Amisurge 500 Injection\r
Anisone 0.1% Cream\r
Aicaine Gel\r
Aipara 650mg Tablet\r
Amlat 10mg Tablet\r
Aceclosafe PTH 4mg/100mg/325mg Tablet\r
Atocard 10mg Tablet\r
Atorness 10mg Tablet\r
Axpas Tablet\r
Anamid 25mg Injection\r
Affovog 0.3mg Tablet\r
Arz-D 10mg/20mg Tablet\r
Ambicort 6mg Tablet\r
Avinim Suspension\r
Azithrom 250mg Tablet\r
Acema P 37.5mg/325mg Tablet\r
Artilov 50mg Tablet\r
Anzi 0.5mg Tablet SR\r
Aziport 250mg Tablet\r
Acidom O 4 mg/150 mg Tablet\r
Antiflam AQ 75mg Injection\r
Autkast 5mg/10mg Tablet\r
Asimol-DC 20mg/500mg Tablet\r
Autzib 90mg Tablet\r
Azimik 500mg Tablet\r
Aedimef A 80mg/100mg Tablet\r
Avigest 200 Soft Gelatin Capsule\r
Atnonim 100mg/325mg Tablet\r
Atorway 10mg Tablet\r
Altracuf DX Syrup\r
Auditone 2mg Oral Drops\r
Amfag-AT Tablet\r
Aroxib P 60mg/325mg Tablet\r
Alor 10mg Tablet\r
Avostat 10 Tablet\r
Accumet 500mg Tablet SR\r
Acylab 5% Cream\r
Atorsis 20 Tablet\r
Atora EZ Tablet\r
Azo-F 0.25mg/20mg Tablet\r
Aditel 40mg Tablet\r
Actiffit 500mg/32mg/25mg Tablet\r
Alamflu 0.25mg/20mg Tablet\r
Atortest 20mg Tablet\r
Almin Syrup\r
Aminak Injection\r
Azalfed 6mg Tablet\r
Allvir 250mg Injection\r
Aziram 500mg Tablet\r
Azirem 500 Tablet\r
Atorvadoc 40mg Tablet\r
Acarjohn M Tablet\r
Azzy 500mg Tablet\r
Ambrokam Syrup\r
Asalt 20mg Tablet\r
Azimore 500mg Tablet\r
Amikanit 500mg Injection\r
Ariza 10mg Tablet\r
Alphavog M 0.2 mg Tablet\r
Azi OD 500mg Tablet\r
Angiotel 40mg Tablet\r
Alzolite 0.25mg Tablet\r
Acetox Syrup\r
Adyl Expectorant\r
Avokold D 5mg/2mg/10mg Tablet\r
Amlosov-AT 5mg/50mg Tablet\r
Asilid 100mg Tablet\r
Altirab 20mg Tablet\r
A Pandom 30mg/40mg Tablet SR\r
Azacite 500mg Tablet\r
Anedec 50mg Injection\r
Azodem 10mg Tablet\r
Azidor 500 LB Tablet\r
Adzomet PG 2 Tablet SR\r
Achilles 0.10% Gel\r
Asthavil Tablet\r
Avipanta 40mg Tablet\r
Amlolife Plus 5mg/50mg Tablet\r
Azibus 500mg Tablet\r
Anzo 20mg Capsule\r
Avirab DSR 30mg/20mg Capsule\r
Apocin 500mg Tablet\r
Arbozil-CT 40/12.5 Tablet\r
Acepam Syrup\r
Arotone TCL Syrup\r
Amlovil 5mg Tablet\r
Aretop 40 Tablet\r
Arepar 650mg Tablet\r
Azidin 500mg Tablet\r
Adlipan 40mg Tablet\r
Atolin AT 5mg/50mg Tablet\r
Aceford TP 4mg/100mg/325mg Tablet\r
Atpent 40 Tablet\r
Atetor 20 Tablet\r
Ayufen P Injection\r
Astiflam Fast 75mg Injection\r
Atorpac-C 20/75 Capsule\r
Aamcart 100mg Injection\r
Ateset 20mg Tablet\r
Apagrel 10mg Tablet\r
Aurodec 50mg Injection\r
AZIKAB 200MG/5ML ORAL LIQUID\r
Atpine Tablet\r
Atorise 10mg Tablet\r
Anxon H 10mg Tablet\r
Atorivas 10mg Tablet\r
Acmacin 500mg Injection\r
Amvio AT Tablet\r
Abicort 6mg Tablet\r
Angipin 50mg/5mg Tablet\r
Artid 75mg Capsule SR\r
Amoril AT 5mg/50mg Tablet\r
Alcare L 5mg Tablet\r
Aziwawe 250 Tablet\r
Avlor P 8mg/325mg Tablet\r
Amlodpin AT 5mg/50mg Tablet\r
Axcept-Spas Tablet\r
Apon Syrup\r
Adicin 250 Tablet\r
Acepan D 30mg/40mg Capsule SR\r
Acitryp-DP Tablet\r
Astiride-M 1mg/500mg Tablet SR\r
Adoline Gel\r
Aziflok 250mg Tablet\r
Axocold 5mg/325mg/5mg Tablet\r
Amiscape 10mg Tablet\r
Amlocip-AT 5mg/50mg Tablet\r
Acigrip P 40mg Tablet\r
Acugrel AS 75mg/75mg Tablet\r
A Zol 40mg Tablet\r
Alur 100mg Tablet\r
Avmet G 2mg/500mg Tablet SR\r
Atorlive CV 10mg/75mg Capsule\r
Amlonite 5mg Tablet\r
Alzort 6 Tablet\r
Alvotin F 10mg/160mg Tablet\r
All Mac 8mg Tablet\r
Amlan AT 5mg/50mg Tablet\r
Acnedoq 10 Soft Gelatin Capsule\r
Avokast-M Tablet\r
Acvlglip-M Tablet\r
Almethyl 8 Tablet\r
Alrik 100mg Tablet\r
Apisovia Syrup\r
Acirex 5mg/2.5mg Tablet\r
Anzi-P 0.25mg/20mg Tablet\r
Atmen 10mg Tablet\r
Alovix 800mg Tablet\r
Ardec 50mg Injection\r
Attor 20 Tablet\r
Ator-UP 20 Tablet\r
Aminodec 50mg Injection\r
Amico 500mg Injection\r
Axpogest 200 Soft Gelatin Capsule\r
Azotox 250mg Tablet\r
Acican D 10mg/20mg Tablet\r
Abmol 250mg Suspension\r
Acmezid-M Tablet\r
Appelite Syrup\r
Asdec SP 50mg/325mg/10mg Tablet\r
Acidrab 20mg Tablet\r
Antigest-IV Injection\r
Avaslip 10mg Tablet\r
Amvik L 5mg/5mg Tablet\r
Acefon Plus Tablet\r
Allstate MF 500mg/250mg Tablet\r
Akutop 40 Tablet\r
Aquaril 75mg Injection\r
Azimok 250mg Tablet\r
Amloride AT 5mg/50mg Tablet\r
Azinish 250mg Tablet\r
Amcin 500mg Injection\r
Atorec-D 3 Tablet\r
Azaplast Injection\r
Ambsone 4mg Tablet\r
Arudol 40mg Tablet\r
Alol 50mg Tablet\r
Azidine 500mg Tablet\r
Alego 10mg Tablet\r
Amitrac 25mg Tablet\r
Amin-L 5mg/5mg Tablet\r
Atoroll 10mg Tablet\r
Amlotal AT 5mg/50mg Tablet\r
Anscot 6mg Tablet\r
Amlotrust 2.5mg Tablet\r
Azicod 500mg Tablet\r
Actiz T 4mg/100mg/325mg Tablet\r
Amisal 250 Injection\r
Azefil 500mg Tablet\r
Arizithro 500mg Tablet\r
Amitrific 25mg Tablet\r
Anvocold Tablet\r
Azilcad 40mg Tablet\r
ATSA Injection\r
Azisur AX 500mg Tablet\r
Atolac 400mg Tablet\r
Azitak 500 Tablet\r
Asom 20mg Capsule\r
Altome 0.5mg Tablet\r
Adorant 5mg/50mg Tablet\r
Adunile Suspension\r
Avomits 4mg Tablet\r
Acyclomax 400mg Tablet\r
Amiton 500mg Injection\r
Aece-SR Tablet\r
Aledip Gel\r
Adcool-OM Gel Mint Sugar Free\r
Azzicin 500mg Tablet\r
Appihike Syrup\r
Antap 100mg Tablet\r
Aripzo 10mg Tablet\r
Assokast L 5mg/10mg Tablet\r
Azido 500 LB Tablet\r
Atoraj F 10mg/160mg Tablet\r
Anshicet A 5mg/60mg Tablet\r
Atrone 1% Eye Drop\r
Astadine Syrup\r
Acizoom D 30mg/20mg Capsule SR\r
Anticlot-AP 75 Tablet\r
Amistar 500mg Injection\r
Alonz 2.5mg Tablet\r
Amlibon AT 5 mg/50 mg Tablet\r
Avindo 500mg Tablet\r
Acudep 15mg Tablet\r
Amijos 10mg Tablet\r
Aurotic Ear Drop\r
Alcoba GM 300mg/500mcg Tablet\r
Apihill Syrup\r
Avastimab 400mg Injection\r
Aptin M 500mg/20mg Tablet SR\r
Arodor-T Eye Drop\r
Ativak 500mg Injection\r
Azytic 500 Tablet\r
Amcuff D Syrup\r
Abnim Cold & Flu Tablet\r
Akudol 650 Tablet\r
Acmeglim-MP 1 Tablet SR\r
Amizole-D Capsule\r
Azistic 200 Syrup\r
Aznosis 500mg Tablet\r
Azimjoy 500mg Tablet\r
Acucet 5mg Tablet\r
Alecox T 60mg/4mg Tablet\r
Astinol Inhaler\r
Alcotin Syrup\r
Atpine Eye Drop\r
Adiphylin 400mg Tablet\r
Ambodex TR Syrup\r
Andysan 25mg Injection\r
Ambifast Syrup\r
Actkul D 30mg/20mg Capsule\r
Airabzo 20mg Injection\r
Atorkaa 20mg Tablet\r
Abimonte Tablet\r
Acezol T 4mg/100mg/325mg Tablet\r
Aziful 500mg Tablet\r
Aziboss 250mg Tablet\r
Acarb 25mg Tablet\r
Alsulide 100mg Tablet\r
Acidpure MPS Syrup\r
Abgood D 30mg/20mg Capsule SR\r
Aginac-TH Tablet\r
Asorib 90 Tablet\r
Alvisafe Tablet\r
Adcid 30mg/40mg Capsule SR\r
Alivum Spas 80mg/250mg Tablet\r
Abipan Tablet\r
Astin EZ Tablet\r
Azlore P 4mg/325mg Tablet\r
Arocet 5mg Tablet\r
Antgaba NT 100 Tablet\r
Atenofine 50mg Tablet\r
Atline-P 12.5mg/5mg Tablet\r
Adlena-C Ointment\r
Adriblastina Injection\r
Azithroton 500mg Tablet\r
Astesin 0.4mg/5mg Tablet\r
Amikos 500mg Injection\r
Ansimo 1000mg Infusion\r
Axinor 5mg Tablet\r
Ambrolax-PD Syrup\r
Atemos AT 5 mg/50 mg Tablet\r
Analar Tablet\r
Azenas 200mg/5ml Dry Syrup\r
Aldec 50mg Injection\r
Amiget 500mg Injection\r
Atpan D 30mg/40mg Capsule SR\r
Acomuskin 1 Capsule\r
Ancoxib 60mg Tablet\r
Amzee H 12.5mg/5mg Tablet\r
Aziviz 500 Tablet\r
Atnemol MF 250mg/325mg Tablet\r
Alzcort 30mg Tablet\r
Abirose 10mg Tablet\r
Adicort 6mg Tablet\r
Amwin's Hysure 10 Tablet\r
Alimed 8mg Tablet\r
Aptitry Syrup\r
Amlodil 5mg Tablet\r
Alzosin 10mg Tablet PR\r
AC-Breathe-Plus Tablet SR\r
Amfirst 5mg Tablet\r
Amicom 500mg Injection\r
Alnamik 500mg Injection\r
Anxigo 0.125mg Tablet\r
Alfutag D 10mg/0.5mg Tablet\r
Ans Acid 30mg Tablet\r
Astwin 1mg Injection\r
Asogrel 75mg Tablet\r
Azispark 250mg Tablet\r
Ado 10mg/20mg Tablet\r
Acondine 200 Syrup\r
Aluzit 300 Tablet\r
Avimol D 20mg/325mg Tablet\r
Atorseil 10mg Tablet\r
Azivia 250mg Tablet\r
Acu ND 50mg Injection\r
Azcov 250mg Tablet\r
Addegra 120mg Tablet\r
Avozet 500mg Tablet\r
Apiyest Oral Suspension\r
Atocor N 10mg/375mg Tablet\r
A Lith 450mg Tablet SR\r
Amlocal-AT 5mg/50mg Tablet\r
Alevoz 5mg Tablet\r
Alfolic 5mg Tablet\r
Alpviram Plus 0.25 mg/20 mg Tablet\r
Azrea 500mg Tablet\r
AC Bose 25 Tablet\r
Allord CF Tablet\r
Apikast FM 10mg/120mg Tablet\r
Ayunac SP 50mg/325mg/10mg Tablet\r
Atorbloc F 160 Tablet\r
Amicardia 5mg Tablet\r
Abzine Tablet\r
Amiquel 200mg Tablet\r
Achidol 37.5mg/325mg Tablet\r
Awaydol-Aqua Injection\r
Aldine Plus Syrup\r
Avgra 50mg Tablet\r
Ainimo 100mg Tablet\r
Azicot 500mg Tablet\r
Alza 6mg Tablet\r
Almik M 5mg/10mg Tablet\r
Aziotic 500mg Tablet\r
Amichem 500mg Injection\r
Azixcel 250mg Tablet\r
Acarjohn 25 Tablet\r
Aztan 10mg Tablet\r
Atorsim F 10mg/160mg Tablet\r
Alin Gel\r
Azigreat 250mg Tablet\r
Azotis 500mg Tablet\r
Allegone 5mg Tablet\r
Avibose MF 500 mg/0.3 mg Tablet\r
Arid 10 mg/60 mg Tablet\r
Azothron 50mg Tablet\r
Alkacin 500mg Injection\r
Aldrofos 70mg Tablet\r
Amlobact AT 5mg/50mg Tablet\r
Azesar 500mg Tablet\r
Avencid D 30mg/40mg Capsule SR\r
Ayatel-AH Tablet\r
Alvipan 40mg Tablet\r
Ayubact 500mg Tablet\r
Ambol D 50mg Injection\r
Azicyn 500mg Tablet\r
Astrotel AM 80mg/5mg Tablet\r
Ariba IT 20mg/150mg Capsule SR\r
Atorvee EZ 10mg/10mg Tablet\r
Azcold Syrup\r
Alzocin D 10mg/0.5mg Tablet\r
Azibrik 500mg Tablet\r
Amtoril 600mg Tablet\r
Amikab 250mg Injection\r
Amikoside 100mg Injection\r
Adinim Plus 100 mg/500 mg Tablet\r
Anescaine 5% Injection\r
Afdol Injection\r
Anxigon 0.5mg Tablet\r
Axynol-AM 5mg/50mg Tablet\r
Ampant 40mg Tablet\r
Azifid 500mg Tablet\r
Angit 30mg Tablet\r
Amlop-AT 5mg/50mg Tablet\r
A Quin 300mg Tablet\r
Abflam TH 4mg/100mg/325mg Tablet\r
Ansilumirm 1mg Tablet SR\r
Avtel H 40mg/12.5mg Tablet\r
Amomol Plus Tablet\r
Angilos H 50mg/12.5mg Tablet\r
Azimcin 500 Tablet\r
Adacare Gel\r
Azikan 500 Tablet\r
Atnemol 650mg Tablet\r
Aziwo 500mg Tablet\r
Azigaur 500mg Tablet\r
Aziltensin 40 Tablet\r
Amk 100mg Injection\r
Auctelmi H 40mg/12.5mg Tablet\r
Altireb 20mg Tablet\r
Adnexa 10mg Injection\r
Atoxib 120mg Tablet\r
Arispas Oral Drops\r
Azilok 250 Tablet\r
Acloplus TH 4mg/100mg/325mg Tablet\r
Alecin 250mg Tablet\r
Arstatin 10mg Tablet\r
Azicore 500mg Tablet\r
Auxipar 650mg Tablet\r
Acenim  Suspension\r
Alkof Liquid\r
Apizam 5 Tablet\r
Amione 200mg Tablet\r
Appin D 10mg/20mg Tablet\r
Azithrovan 500mg Tablet\r
Albesom 40mg Tablet\r
Auctimet PG 2mg/500mg/15mg Tablet SR\r
Allekast Tablet\r
Albrim 2% Eye Drop\r
Anzine 10mg Syrup\r
Azicus 500mg Tablet\r
Abitra Tablet\r
Amco G 300mg/500mcg Tablet\r
Artival 10mg Tablet\r
Alpkair 0.25mg Tablet\r
Amytus 10mg Tablet\r
ACHOPHEN 400MG/325MG TABLET\r
All Klear Granules\r
Aridipine AT 5 mg/50 mg Tablet\r
Atiday 25mg Tablet\r
Amsartan 50 mg/5 mg Tablet\r
Avino AM 5mg/50mg Tablet\r
Altrol 1mg Tablet\r
Alvaxia 5 Tablet\r
Arpitor Cvd 10mg/75mg Tablet\r
Azcort 30 Tablet\r
Atinax F 10mg/160mg Tablet\r
Azvas CV Gold 75mg/20mg/75mg Capsule\r
Alrzin 5mg Tablet\r
Aenest 100mg Injection\r
Avimont FX 10mg/120mg Tablet\r
Alvotin 10 CP Capsule\r
Antoz 40mg Tablet\r
Aptonac-PT 4 Tablet\r
Azilig 250 Tablet\r
Almod 5mg Tablet\r
Arbt 40mg Tablet\r
Atornetra 20mg Tablet\r
Anxotica Tablet\r
Astiflam SP 50mg/325mg/15mg Tablet\r
Aziloco 500mg Tablet\r
Acarbia 25mg Tablet\r
Abzith 500 Tablet\r
Atq Tablet\r
Aspitrate G 60 mg/150 mg Capsule\r
Acillect Tablet\r
Azimint 500mg Tablet\r
Albeta 40mg Tablet SR\r
Alizol-IP 40mg/150mg Capsule SR\r
Adliz 5mg Tablet\r
Autonec Gel\r
Azilsyn 40mg Tablet\r
Axnil 0.5mg Tablet\r
Abpent 40mg Tablet\r
Azalide 250mg Tablet\r
Avecid OS Syrup\r
Avicin 500mg Injection\r
Afeb 100mg Infusion\r
Avtram 50mg Injection\r
Alvofast-SP Tablet\r
Atmika 100mg Injection\r
Aenzo 0.25mg Tablet\r
Azobat AX 500mg/60mg Tablet\r
Abizith 250mg Tablet\r
Appehill Syrup\r
Azidobid 500mg Injection\r
Alcyone D 30mg/20mg Capsule SR\r
Anzotel 40 Tablet\r
Azlay 250 Tablet\r
Anvocet-M Tablet\r
Acd Rab 30mg/20mg Capsule\r
Adicure C Gel\r
Atalo 10mg Tablet\r
Atorsum 80mg Tablet\r
Andron 50mg Injection\r
Akcin 500mg Injection\r
Alsiva 80mg Tablet\r
Atecard M 5 mg/50 mg Tabcap\r
Amlee P Tablet\r
A-Card 50mg Tablet\r
Abonic 25mg Injection\r
Amimax 500mg Injection\r
Aflate N 250mg Tablet\r
Aqnox 8mg Tablet\r
Arimic 100mg Injection\r
Adipine AT 5mg/50mg Tablet\r
Altase DP Tablet\r
Aptopan 40 Tablet\r
Aptopan-DSR Capsule\r
Anrab 20mg Tablet\r
Azirim 250 Tablet\r
Arobaba NT 400mg/10mg Tablet\r
Abolin 100mg Tablet\r
Angiosart AM 40mg/5mg Tablet\r
Ayatel-CT 40 Tablet\r
Asparget 10000IU Injection\r
Azistar LB 250mg Tablet\r
Amlonof-AT Tablet\r
Aike NP 100mg/325mg Tablet\r
Alcoxib P 60mg/325mg Tablet\r
Aziswift 100mg Syrup\r
Asrapan-DSR Capsule\r
Adolid 100mg Tablet MD\r
Azadryl Syrup\r
Aaeka Levo 5 Tablet\r
Askapyrin 125mg/5ml Suspension\r
Azcin Gel\r
Amix 100mg Injection\r
Asdol-P Tablet\r
Arozole D 10mg/20mg Capsule\r
Alcelak 20mg Tablet\r
Alroz 0.5mg Tablet\r
Aptivin 1.5 mg/55 mg Drop\r
Appecon Syrup\r
Aptiz Oral Drops Delicious Orange\r
Airitis 5mg Tablet\r
Agzole 40mg Tablet\r
Ansecare 4mg Tablet MD\r
Azlea 500 Tablet\r
Asticold Plus Tablet\r
Amlobrex 5 Tablet\r
Azirav 500mg Tablet\r
Aardom D 30mg/10mg Tablet\r
A Gab 400mg/10mg Tablet\r
Appiegrow Syrup\r
Azisar 500mg Tablet\r
Astoxib 90mg Tablet\r
Antocare D 10mg/40mg Tablet\r
Asmisin 250mg Injection\r
Appygest 200mg Capsule\r
Atentrue 50mg Tablet\r
Azistay 250mg Tablet\r
Azymed 500mg Injection\r
Azisa 250mg Tablet\r
Atoride 40mg Tablet\r
Allslim Capsule\r
Amiphos 500mg Injection\r
Adene 0.1% Gel\r
Aciless 20mg Tablet\r
Acunan 25mg Injection\r
Atlol 25mg Tablet\r
Abufen-C Tablet\r
Axipan DM 10mg/40mg Tablet\r
Antagon 40mg Tablet\r
Amlobact 5mg Tablet\r
Azibet 250mg Tablet\r
Angilo H 50mg/12.5mg Tablet\r
Adzole 20mg Capsule\r
Alwel 0.5mg Tablet\r
Aaptol CZ 5mg/500mg/5mg Tablet\r
Alenox P 8mg/325mg Tablet\r
At Ace 40mg Tablet\r
Aszith 500 Tablet\r
Aeldol 25mg Tablet\r
Alsium Tablet\r
Azeex 500mg Tablet\r
Aromide Plus 100mg/325mg Tablet\r
Appitize Oral Drops\r
Ayatel 40 Tablet\r
Amihist 16 Tablet\r
Axogrip NT Tablet SR\r
Atrocox T 60mg/4mg Tablet\r
Ablitat 10 Tablet\r
Atexitine 18 Capsule\r
Apicof D Syrup\r
Azihist 250 Tablet\r
Atorvaz 20mg Tablet\r
Albiflex 50mg/400mg Tablet\r
Azofen T 200 mg/1 mg Tablet\r
Apewin Drop\r
Allegone Cold Tablet\r
Aarbit 16mg Tablet\r
Amanzoflam 50mg/15mg Tablet\r
Atorden 10mg Tablet\r
Axojoint 750mg/50mg/250mg Tablet\r
Avdec 75mg Injection\r
Atradom 30mg/20mg Capsule\r
Ambinac 50mg/500mg Tablet\r
Azyle 500mg Tablet\r
Asdec 75mg Injection\r
Aztil 100mg Tablet\r
Ashburn D 30mg/40mg Capsule SR\r
Astrobic 90 Tablet\r
Ataxy 25 Tablet\r
Asv Vir 200mg Tablet\r
Arkapan 40mg Tablet\r
Azkin LB 500 Tablet\r
Anriz FX 10mg/120mg Tablet\r
Angimin NT 75mg/10mg Tablet\r
Acio PD 30mg/40mg Capsule SR\r
Azixon 500mg Tablet\r
Azidox MT 400mg/10mg Tablet\r
Amlotor AT 5mg/50mg Tablet\r
Anclazide-M Tablet\r
Acipant DM 40mg Tablet\r
Axeps 2.5mg Tablet\r
Antadol Tablet\r
Anilam 0.25mg Tablet\r
Arbtor AM 40mg/5mg Tablet\r
Atnol AM Tablet\r
Axceb 90mg Tablet\r
Azi Aid 500mg Tablet\r
Actant-D Oral Gel\r
Avor 10mg Tablet\r
Anzispas 20mg/250mg Tablet\r
Alpant 40mg Injection\r
Anlevo M Dry Syrup\r
Abcin 100mg Injection\r
Azinot 500 Tablet\r
Aquafenac 75mg Injection\r
Aceta 650 Tablet\r
Aziluk 500 Tablet\r
Acodocet 20 Injection\r
Aselone 16mg Tablet\r
Acinita D 30mg/20mg Capsule\r
Azibit LB 250mg Tablet\r
Arcort 30mg Tablet\r
Azifill 500 Tablet\r
Atenox 5mg Tablet\r
Admezol D 30mg/20mg Capsule\r
Aconreb 20mg Tablet\r
Aditel CT 40mg/12.5mg Tablet\r
Aziplan 250 Tablet\r
Adrolone 25mg Injection\r
Amek 100mg Injection\r
Aztus 500mg Tablet\r
Atrodac-A Capsule\r
Acnim Tablet\r
Axirel D 30mg/40mg Capsule SR\r
Acifear 40mg Injection\r
Ameo 50mg Tablet\r
Amity-C 12.5mg/5 mg Tablet\r
Azicam Injection\r
Azista 500mg Tablet\r
Azifly 500mg Tablet\r
Alfa HA 300mg/500mcg Capsule\r
Amisten 500 Injection\r
Aventair-M Syrup\r
Anthol 125mg Suspension\r
Apal SR 0.5mg Tablet\r
Alotam 500mg Tablet\r
Abika 500mg Injection\r
Alzith 500mg Tablet\r
Amlovel AT 5mg/25mg Tablet\r
Azigut 500mg Tablet\r
Andep-CD Tablet\r
Abimeth 8 Tablet\r
Azitheal 250mg Tablet\r
Anxicip FM 0.5mg/10mg Tablet\r
Aspocox 90mg Tablet\r
Azimy 500mg Tablet\r
Anceta 650 Tablet\r
Apirush Syrup Sweet Orange Sugar Free\r
Accazi 500 Tablet\r
Agiflam 50mg Injection\r
Arthogesic P 100 mg/500 mg Tablet\r
Adipin-L 50mg/5mg Tablet\r
Axydec 50mg Injection\r
Alzorin P 0.25mg/10mg Tablet\r
Anillide 100mg Tablet\r
Arizin L 5mg Tablet\r
Actibro DM Syrup\r
Altase M 5mg/10mg Tablet\r
Aborvast 40mg Tablet\r
Acedrot 80mg/100mg Tablet\r
Alangel 0.1% Cream\r
Adilip P Syrup\r
Agrikof D Syrup\r
Amator 10 Tablet\r
Azimox-LB Tablet\r
Aziamp 500 Tablet\r
Alcuf-DX Syrup\r
AMPS-S Tablet\r
Azitrade 500mg Tablet\r
Adoline-C Gel\r
Amlostat 5mg Tablet\r
Acedaz TP 4mg/100mg/325mg Tablet\r
Amicosh 100mg Injection\r
ATEDINE 5MG/50MG TABLET\r
Amtax 250mg Injection\r
Avacan M 80 mg/250 mg Tablet\r
Aceline-LM Tablet\r
Azotrex 250mg Tablet\r
Aplatin 75 Tablet\r
Atarstin 10mg Tablet\r
Anxiol 20mg Tablet\r
Avmet GP 1mg/500mg/15mg Tablet SR\r
Alanso 30mg Capsule\r
Apptiq Syrup\r
Acezon T 37.5mg/325mg Tablet\r
Allcid D 10mg/20mg Tablet\r
Arrestadol-P Tablet\r
Amlored 5mg Tablet\r
Anadec 50mg Injection\r
Actipin 25mg Tablet\r
Akutop D 30mg/40mg Capsule SR\r
Acigul Gel Alphonso Mango Sugar Free\r
Avangio Injection\r
Abdo-MT Tablet\r
Azonox 250mg Tablet\r
Aziclik 250mg Tablet\r
Atraline 50mg Tablet\r
Aptomine Syrup\r
Azivar 500mg Tablet\r
Azilam 250 Tablet\r
Abonim P 100mg/325mg Tablet\r
Arza 10mg Tablet\r
Amikef 100mg Injection\r
Aagnil Syrup\r
Amitrac-CZ 25mg/10mg Tablet\r
Angiotel H 80mg/12.5mg Tablet\r
Actdec 25mg Injection\r
Analwin D 10mg/325mg Tablet\r
Amstar AT 5mg/50mg Tablet\r
Avdom 2mg Syrup\r
Abrolin DX Syrup\r
Afitrox 120mg Tablet\r
Atorlit 40mg Tablet\r
Azizit 250 Tablet\r
Abinac-Plus Tablet\r
Amlocos AT 5mg/50mg Tablet\r
Amlorich 5 Tablet\r
Aculoric 100mg Tablet\r
Avstin 20mg Tablet\r
Astikof D Syrup\r
Alzit 500mg Tablet\r
Aciclaz T 4mg/100mg/325mg Tablet\r
Atorpac EZ Tablet\r
Arinik 15mg Tablet\r
Aluno 300mg Tablet\r
Arizith 500mg Tablet\r
Arimelt 15mg Tablet\r
Asoride M 1mg/500mg Tablet\r
Antozole D 10mg/40mg Tablet\r
Acinimide-P 100mg/500mg Tablet\r
Aagnil-Sos Syrup\r
Arpent O 40mg/4mg Tablet\r
Aquaril TH 2mg/37.5mg Injection\r
Amlojack AT 5mg/50mg Tablet\r
Allord-Kid Suspension\r
Azivus 500mg Tablet\r
Adzo-DP Tablet\r
Amiova 500 Injection\r
Acelamine Tablet\r
Azmy 250mg Tablet\r
Aconmef D 80mg/250mg Tablet\r
Amlolife T 40mg/5mg Tablet\r
Andura 50mg Injection\r
Azitric 500mg Tablet\r
Actin Cold Tablet\r
Adamon 50mg Capsule\r
Alpam 0.5mg Tablet\r
Adidro 80mg/250mg Tablet\r
Axofast Syrup\r
Antuc-IT 20mg/150mg Capsule\r
Azibey 500mg Tablet\r
Atsofine 250mg Injection\r
Atorite 10mg Tablet\r
Aziyan 500mg Tablet\r
Alrof 50mg Tablet\r
Auctihep 25000IU Injection\r
Amthro 250 Tablet\r
Adirab Tablet\r
Anzotel-AM Tablet\r
Azitora 500 Tablet\r
Adricin Injection\r
Atrab 20mg Tablet\r
Azacin 500mg Tablet\r
Alekold Tablet\r
Actnim P 100mg/325mg Tablet\r
Azigma 500mg Tablet\r
Asthafree 10mg Tablet\r
Atubri 500mg Tablet\r
Amlowin AT 5 mg/50 mg Tablet\r
Astropan 40mg Tablet\r
Alinime Plus 100mg/500mg Tablet\r
Asizole 20mg Injection\r
Astel H 40mg/12.5mg Tablet\r
Azisai 500 Tablet\r
Acemol D 50mg/325mg Tablet\r
Aloypion 300mg Tablet\r
Atorvacare F 10mg/160mg Tablet\r
Athiro 500 Tablet\r
Apenosa-P Tablet\r
Aktion 500mg Tablet\r
Avihist 16 Tablet\r
Angiosart CH 40mg/12.5mg Tablet\r
Adizen 10mg Tablet\r
Acneval 0.1% Gel\r
Apmyth 4 Tablet\r
Avas AM 5mg/10mg Tablet\r
Amixius 200mg Tablet\r
Aspitrate 30 mg/150 mg Capsule\r
Amvasc AT 5 mg/50 mg Tablet\r
Amtis 5 mg/50 mg Tablet\r
Anglopar 125mg Drop\r
Amsafe AT 5mg/50mg Tablet\r
Amlotion 5mg Tablet\r
Alisolone 80mg Injection\r
Avifem MR Tablet\r
Avifun N Cream\r
Arsyl T 250mg/250mg Tablet\r
Amulid 100mg Tablet\r
A Pan 40mg Tablet\r
Ariglide M 80mg/500mg Tablet\r
Autzole 40mg Injection\r
Amivis 500mg Injection\r
Atemarc AM 5 mg/50 mg Tablet\r
Azo-S 0.5mg/25mg Tablet\r
Aramide 10mg Tablet\r
Algyfree 10mg Tablet\r
Avimol M Tablet\r
Aminocin 100mg Injection\r
Acicool-PD Tablet\r
Atoracare 10mg Tablet\r
Auctelmi 20mg Tablet\r
Azarel 500mg Tablet\r
Azimont 500mg Tablet\r
Arutop 10mg Tablet\r
Azinate L 500mg Tablet\r
Astodine 120mg Tablet\r
Atigal 50mg Tablet\r
Avicet M 5mg/10mg Tablet\r
Asetron 4mg Tablet DT\r
Azvio 250mg Tablet\r
Azibold 100mg/5ml Syrup\r
Aspocox TH 60mg/4mg Tablet\r
Axcelto 2.5mg Tablet\r
Asmadox 400mg Tablet\r
Algibra 20mg Tablet\r
Aptaur Syrup\r
Acord M 5mg/50mg Tablet\r
Arbez D 10mg/20mg Tablet\r
Amlosart 50mg/5mg Tablet\r
Andy 50mg Injection\r
Aurcyp Syrup\r
Amlocare 2.5mg Tablet\r
Atovib 10 Tablet\r
Axizole 20mg Capsule\r
Aeldolo 650mg Tablet\r
Antorez 40mg Tablet\r
Apicobal G 300mg/500mcg Tablet\r
Azishil 100mg Injection\r
Arocan-Pth Tablet\r
Aitnaur G 400mg/10mg Tablet\r
Anuspas 10mg/250mg Tablet\r
Avipan D 30mg/40mg Capsule SR\r
Avoflam-S Tablet\r
Amlowell-AT Tablet\r
Azilfit 40mg Tablet\r
Acon NP Tablet\r
AV Cid MF 500mg/250mg Tablet\r
Aciom 500mg Injection\r
Atladec 6mg Tablet\r
Azisarv 500 Tablet\r
Amigra M 10mg/120mg Tablet\r
Aspozin D 15mg/20mg Tablet\r
Avotrip 2mg Injection\r
Amwel 2.5mg Tablet\r
Arden Neo Drop\r
Axypent-D 10mg/40mg Tablet\r
Atorkare-F 10mg/160mg Tablet\r
Ack Ack 75mg/15mg Tablet\r
Antistat 20mg Capsule\r
Amloact 5mg Tablet\r
Anesthal 500mg Injection\r
Anticc LC 5mg/10mg Tablet\r
Azigram 500mg Tablet\r
Alfuzee 10mg Tablet\r
Aziline 250mg Tablet\r
Amtradol Injection\r
Amilyst 200mg Tablet SR\r
Azafect 100mg Injection\r
Agrosin 500 Tablet\r
Azispec 250mg Tablet\r
Avicof DX Syrup\r
Alcocet 5 Tablet\r
Azivel 500 Tablet\r
Auctimet VG 2mg/500mg/0.2mg Tablet SR\r
Abicet Tablet\r
Atochi EZ Tablet\r
Azultac 250mg Tablet\r
Acirex D 10mg/20mg Capsule\r
Atorgee 80 Tablet\r
Aplotel Amh 40mg/5mg/12.5mg Tablet\r
Anzin 10 Tablet\r
Andiflex 50mg Injection\r
Aim 50mg Dry Syrup\r
Alzokam 0.25mg Tablet\r
Acinimide CP 250 mg/50 mg/325 mg Tablet\r
Alip AM 5mg/10mg Tablet\r
Azinez 250mg Tablet\r
Azigor 500mg Injection\r
Acv 400mg Tablet\r
Aitax 500mg Injection\r
Airpan D 30mg/40mg Capsule SR\r
Azithcure 500mg Tablet\r
Avnac Tablet\r
Asthacold DX Syrup\r
Aripaso 2mg Tablet\r
Arp Plus 4mg/100mg/325mg Tablet\r
Azuda 500mg Tablet\r
Anxyl 0.25mg Tablet\r
Avibose 0.3mg Tablet\r
Afdigrow Syrup\r
Aztec D 10mg/150mg Tablet\r
Arvin 250mg Tablet\r
Azigla 500mg Tablet\r
Adiflam AQ 75mg Injection\r
Askapan-DM 20mg/40mg Tablet\r
Ayupan 40mg Tablet\r
Azecas 500mg Tablet\r
Azitroy 250mg Tablet\r
Asomin 500mg Tablet\r
Amitrex 500mg Injection\r
Akcoff D Syrup\r
Atorscan F 10mg/160mg Tablet\r
Acnetrin 20mg Soft Gelatin Capsule\r
Atetor C 10mg/75mg Tablet\r
Autogla 10mg Tablet\r
Abzacort 12 Tablet\r
Aziwan 500mg Tablet\r
Albys-D Syrup Sugar Free\r
Amista 16mg Tablet\r
Alvofast-P Tablet\r
Azidok 500mg Tablet\r
Angidol P 37.5mg/325mg Tablet\r
Azidox 400mg Tablet\r
Adelcet 5mg Tablet\r
Alcetriza L 5mg Tablet\r
Aticel 25mg Tablet\r
Androblok 50mg Tablet\r
Angipin-H 50mg/12.5mg Tablet\r
Acispam 20mg/500mg Tablet\r
Avizolam 0.25mg/20mg Tablet\r
Anipar 100mg/500mg Tablet\r
Amnex 100mg Injection\r
Azos 500mg Tablet\r
Adopin AT 5mg/50mg Tablet\r
Aqualip 10mg Tablet\r
Atrocard F 10mg/160mg Tablet\r
Aclide 500mg Tablet\r
AN Mic 100mg Injection\r
Anthelnil 150mg Tablet\r
Astom 20mg Capsule\r
Amlonol 5 mg/50 mg Tablet\r
Acloriv 200mg Tablet DT\r
Atorfy 10mg Tablet\r
Airset L Syrup\r
Azeenis 500mg Tablet\r
Amnic 10mg/250mg Tablet\r
Azotron-MD4 Tablet\r
Azilom 500mg Tablet\r
Adcox-TH Tablet\r
Avidrot MF 80mg/250mg Tablet\r
Ayatel H 40mg/12.5mg Tablet\r
Accumet GP 2mg/500mg/15mg Tablet\r
Aziked 500 Tablet\r
Azygo 250 Tablet\r
Albimol IV 1000mg Infusion\r
Ajilex 500mg Tablet\r
All GO 5mg Tablet\r
ANGICOR 40MG TABLET\r
Anatra 325 mg/37.5 mg Tablet\r
Amopine-AT 5mg/50mg Tablet\r
Argella M 5mg/10mg Tablet\r
Azolide RD 500mg Capsule\r
Atodipin 5 mg/10 mg Tablet\r
Aziem 250 Tablet\r
Azeba 250mg Tablet\r
Airkast-L 5mg/10mg Tablet\r
Adilafil 20 Tablet\r
Aldac K 50mg/325mg Tablet\r
Acidez D 30mg/20mg Capsule SR\r
Abzee 200mg Dry Syrup\r
Azitrim 500mg Tablet\r
Asinac-D Tablet\r
Antoxib-TH Tablet\r
Alltrex 50mg Injection\r
Asmitel H 40mg/12.5mg Tablet\r
Amidox 250mg Injection\r
Alzide 10mg Tablet\r
Ataque-X Syrup\r
Arzi 200mg Injection\r
Abigest N 200mg Capsule\r
Avascare 10mg Tablet\r
Aiitrex 25mg Tablet\r
Apsonim T 100mg/2mg Tablet\r
Aziab 500mg Tablet\r
Axocold DX Suspension\r
Airlung Syrup\r
Amvik AT 5mg/50mg Tablet\r
Alcoryl Tablet\r
Ashburn 20mg Tablet\r
Agzole D 10mg/40mg Tablet\r
Azidec 500mg Tablet\r
Acorcin 425 Tablet\r
Aziasv 500 Tablet\r
Alorab 20mg Tablet\r
Azivoiz 500mg Tablet\r
Abicet LA 5mg/500mg/5mg Tablet\r
Aroxstat 20mg Tablet\r
Aelevo 5mg Tablet\r
Artidine Tablet\r
Adzocal Tablet\r
Amikasil 500mg Injection\r
Alcalm 0.25mg Tablet\r
Aziwin AX 500 mg/30 mg Tablet\r
Atenodip 5mg/50mg Tablet\r
Atorsi 10mg Tablet\r
Azisat 250mg Tablet\r
Acidosh 40mg Capsule\r
Amlorace AT 5mg/50mg Tablet\r
Amloday AT Tablet\r
Azitsa 100mg Suspension\r
Amloven 5mg Tablet\r
Amkin 500mg Injection\r
Atorag 10mg Tablet\r
Abhinim P 100mg/325mg Tablet\r
Amisol Eye Drop\r
Amithro 250mg Tablet\r
Alfio FX 10mg/120mg Tablet\r
Allstate T 250mg/250mg Tablet\r
Azsol 250 Tablet\r
Azirose 500mg Tablet\r
Amitech 500 Injection\r
Azihal 500 Tablet\r
Achnim P 100mg/325mg Tablet\r
Agricold Tablet\r
Azithum-DS Dry Syrup Orange\r
Amotive Syrup\r
Avokast 5 Tablet\r
Aziza 500mg Tablet\r
Akscin 500mg Injection\r
Alfanage 10mg/0.5mg Tablet\r
Azismi Kid 100mg Tablet\r
Arfen P 400mg/325mg Tablet\r
Atformin 500mg Tablet\r
Amipar 250mg Injection\r
Alopinol 100mg Tablet\r
Amend 25mg Injection\r
Asoride 4mg Tablet\r
Ascend D 10 mg/20 mg Tablet\r
Atorcia CP 10mg Tablet\r
Alpuric 100mg Tablet\r
Azyflag 500mg Tablet\r
Anxispas Tablet\r
Amocort 6mg Tablet\r
Acefinity TH 8mg/100mg/325mg Tablet\r
Apimed Syrup\r
Azeemed 500mg Tablet\r
Amloscot AT 5mg/50mg Tablet\r
Adcom H 40mg/12.5mg Tablet\r
Antocare 40mg Tablet\r
Alocet D 5 mg/10 mg/5 mg Syrup\r
Abiracure Tablet\r
Anudol 500mg/50mg Tablet\r
Actis D 50mg/10mg Tablet\r
Axizole DM 10mg/20mg Capsule\r
Avistal 10mg Tablet\r
Aziray 250mg Tablet\r
AM-KBC 250mg Injection\r
Amipar Eye/Ear Drops\r
Amlotus AT 5 mg/50 mg Tablet\r
Abiba DG 750mg/50mg/250mg Tablet\r
Ayupan D 30mg/40mg Capsule SR\r
Azifence 500 Tablet\r
Antact Syrup\r
Allitocet M 5mg/10mg Tablet\r
Alogab 75 Capsule\r
Agrown Syrup\r
Audoxic 300mg Tablet\r
Acnotat 20mg Soft Gelatin Capsule\r
Andolon 50mg Injection\r
Adrizen 5 Tablet\r
Amalzol-IT Capsule SR\r
Acibloc 150mg Tablet\r
Ambio D Syrup\r
Allitofol-D Syrup\r
Aminet 10mg Tablet\r
Aquazaar 50mg Tablet\r
Acimep D 30mg/20mg Capsule\r
Acetaent 250mg Tablet\r
Amitroy 500mg Injection\r
Acctron 4 Tablet\r
Alcipan 40mg Tablet\r
Aldicfen Aqua Injection\r
Avistatin 10mg Tablet\r
Adzolam 0.25mg Tablet\r
Apel 1.5mg Oral Drops\r
Adronex RD 10mg Injection\r
Atorfine 20mg Tablet\r
Atorfit EZ 10mg/10mg Tablet\r
Azitime 500mg Tablet\r
Armcid 40mg Tablet\r
Axigrel 75mg Tablet\r
Azmic 250mg Tablet\r
Abinim PC Tablet\r
Allorid 5mg Tablet\r
Atamo 5mg/25mg Tablet\r
Azinus 500mg Tablet\r
Azonid Syrup\r
Amefeno-TX Tablet\r
Atenil 100mg Tablet\r
Aedip 40 Tablet\r
Asicom 75mg Tablet\r
Avonim-P Tablet\r
Azavio 250 Tablet\r
Apps 0.25mg/20mg Tablet\r
Anti Pain 75mg Injection\r
Acnac TH 8mg/100mg/325mg Tablet\r
Alrocet-M Tablet\r
Atdom P Tablet\r
Aturis 20mg Tablet\r
Amipax 100mg Injection\r
Azish 500 Tablet\r
Azipark LB 250mg Tablet\r
Azaglob 50mg Tablet\r
Aromasin 25mg Tablet\r
Asalt D 30 mg/20 mg Capsule\r
Asthalack A 100 mg/30 mg/2 mg Tablet\r
Amkey 100mg Injection\r
Abcure 100mg Soft Gelatin Capsule\r
Aggrifib Injection\r
Azivid 500mg Tablet\r
Aroglim-M 2mg/500mg Tablet\r
Alidrote M 80mg/250mg Tablet\r
Atormust 10mg Tablet\r
Atorix F 10mg/160mg Tablet\r
Armix 400mg/500mg Tablet\r
Acose 25mg Tablet\r
AV Cox 90mg Tablet\r
Aredronet 90mg Injection\r
Achhazi 250mg Tablet\r
Arpinim 100mg Tablet\r
Advocet Tablet\r
Avirab 20mg Injection\r
Adzospas-M Tablet\r
Apimont F 10mg/120mg Tablet\r
Adiwill Tablet\r
Aciclovin 500mg Injection\r
Azola 500mg Tablet\r
Atline 100mg Tablet\r
Anapara 250mg Syrup\r
Ayufen Dry Syrup\r
Accuglim MP 2mg/500mg/15mg Tablet\r
Alzibit-D Tablet\r
AZITRAX 500MG INJECTION\r
Antuc 20mg Tablet\r
Azivest 500mg Tablet\r
Amsten 5 mg/50 mg Tablet\r
Azimed 250mg Suspension\r
Andeca 25mg Injection\r
AGC 500mg Injection\r
Azized 250mg Tablet\r
Alcocin Suspension\r
Appysuf Syrup\r
Azux 500mg Tablet\r
Atolife EZ 10mg/10mg Tablet\r
Alzorix 0.25mg Tablet\r
Appe Rite Syrup\r
Azipel 250 Tablet\r
Allitozith 500 Tablet\r
Azilewis 250 Tablet\r
Abidom-DT 10 Tablet\r
Azetop 500mg Tablet\r
AG Bronc Syrup\r
Aviomol-MR Tablet\r
Adzole D 30mg/10mg Capsule SR\r
Atofit 10mg Tablet\r
Aziwab 500mg Tablet\r
Apiked Syrup\r
Azithropen 500 Tablet\r
Abedal-T Tablet\r
Ateleb 50mg Tablet\r
Ankyek Gel\r
Atline-F 25mg/10mg Tablet\r
Adride M 2mg/500mg Tablet\r
Ambilor 8mg Tablet\r
Aslevo 5mg Tablet\r
Alzopam 0.5mg Tablet\r
Acigum Mps Syrup Sugar Free\r
Ajx 100mg Syrup\r
Abiten A 5mg/50mg Tablet\r
Arozol 20mg Capsule\r
Abivom 4mg Tablet DT\r
Adzithro 500mg Tablet\r
Amivor 5 Tablet\r
Abrizol 20 Tablet\r
Arodor Eye Drop\r
Amlopar A 5mg/50mg Tablet\r
Avizio 500 Tablet\r
Angicard 2.6mg Tablet\r
Astican 10mg Tablet\r
Azracin 500mg Tablet\r
Arcool 20mg Tablet\r
Advidrot-M Tablet\r
Astharon 5mg/10mg Tablet\r
Azibik 500mg Tablet\r
Azigate 250mg Tablet\r
Altaxel 300mg Infusion\r
Anzen 2.5mg Tablet\r
Amitrip C Tablet\r
Airbus 50mg Tablet\r
Acilid Plus 100mg/500mg Tablet\r
Adnulik P Syrup\r
Akmin 100mg Injection\r
Acnklear Gel\r
Auxizio 500 Tablet\r
Amikure 100mg Injection\r
Azirace 250mg Tablet\r
Alpanto D 10mg/20mg Tablet\r
Abidryl-A 1.25mg/15mg/50mg/2.5mg Syrup\r
Amikey 100mg Injection\r
Atopin H 5mg/12.5mg Tablet\r
Amole-AT Tablet\r
Atopol 5mg Tablet\r
Azizap Eye Ointment\r
Anxilox Tablet\r
AMPS-SD Tablet\r
Aziwhole 500 Tablet\r
Arbaz 60mg Injection\r
Alveotuss Syrup\r
Azithric 250mg Tablet\r
Amiris 12.5mg/5mg Tablet\r
Agimont Kid Syrup\r
Atorkav 10 Tablet\r
Almigra 6.25mg Tablet\r
Arstatin FH 10mg/160mg Tablet\r
Acirest 20mg Capsule\r
Amlokos 5mg Tablet\r
Alzoact 0.25mg Tablet\r
Assithro 500mg Tablet\r
Artize 500mg Tablet\r
Airlintus Syrup\r
Azorit 250mg Tablet\r
Atevas 20mg Tablet\r
Asipan-D 10mg/40mg Tablet\r
Axedol 100mg Injection\r
Abidol 100mg Injection\r
Anaglob 1mg Tablet\r
Aziten 500mg Tablet\r
Ambzine 5mg/60mg Tablet\r
Anastrocare 1mg Tablet\r
Acdac TP 4mg/100mg/325mg Tablet\r
Amick 500mg Injection\r
Aridrot 80mg/250mg Tablet\r
Azithobet 500 Tablet\r
Amlonip 5mg Tablet\r
Accumet GM 1mg/500mg Tablet\r
Actized Syrup\r
Autonim-Plus Tablet\r
Acnip 20 Capsule\r
Azemo Tablet\r
Artilup Capsule\r
Advantac 40mg Tablet\r
Appin Injection\r
Asmika 500 Injection\r
Atortus 10mg Tablet\r
Aanflam 400mg/325mg Tablet\r
Allika 500mg Injection\r
Anszol D 30mg/20mg Capsule SR\r
Atvalip 10mg Tablet\r
Anmik 100mg Injection\r
Arobic 90mg Tablet\r
Amlol-AT 5mg/50mg Tablet\r
Azikos 500mg Tablet\r
Amifin 500mg Injection\r
Aurodis Tablet\r
Arsulide 100mg Tablet\r
Acibofil-LM 10mg/5mg/200mg Tablet\r
Azyzoc 500 Tablet\r
Alvotin 10 Trio Capsule\r
Azimov 500mg Tablet\r
Azedose 500 Tablet\r
Aceplee-PTH Tablet\r
Angilos AM 50mg/5mg Tablet\r
Apicort 6 Tablet\r
Adiwill-M Tablet\r
Atdol P 50mg/325mg Tablet\r
Arozyt 500 Tablet\r
Aziclean 500mg Tablet\r
Asiclok 150mg Tablet\r
Aziraise 250mg Tablet\r
Amsumax 50mg Tablet\r
Azeenite 500mg Tablet\r
Adhibit Gel\r
Avimet 500mg Tablet\r
Advadox 20mg Injection\r
Aldome Capsule\r
Albacid Syrup\r
Apal P 0.25mg/20mg Tablet\r
AMG 500mg Injection\r
Agmacof Syrup\r
Acio D 10mg/40mg Tablet\r
Amlotus P Syrup\r
Amikarex 500mg Injection\r
Ansetron 2mg Oral Drops\r
Azicul 250 Tablet\r
Azyril 500 Tablet\r
Acespas MF 10mg/50mg Tablet\r
Ator EZ 10mg/10mg Tablet\r
Aurogaba-NT Tablet\r
Azikia 500 Tablet\r
Amlotek 5mg Tablet\r
Atorvion Gold 75mg/20mg/75mg Capsule\r
Alvidef 6mg Tablet\r
Alphact Tablet\r
Atwin AM 5 mg/50 mg Tablet\r
Alcyp Oral Drops\r
Artzen F 10mg/160mg Tablet\r
Azistart 200mg Suspension\r
Azisoz 250mg Tablet\r
Azimon 500mg Syrup\r
Aloten 50mg Tablet\r
Arkalam 0.25mg Tablet\r
Ampace AT 5 mg/50 mg Tabcap\r
Amlozed A T 5 mg/50 mg Tablet\r
Angenec Plus 250 mg/50 mg/325 mg Tablet\r
Ajosh 250mg Tablet\r
Adezol 10mg/40mg Tablet\r
Asivol 5mg Tablet\r
Ans Acid DM 10mg/30mg Tablet\r
Anzithro 250mg Tablet\r
Antron 4mg Tablet\r
Aze Care 200mg Syrup\r
Atawis 25mg Tablet\r
Aziitech 500mg Tablet\r
Appysip Syrup\r
Abzee 500mg Tablet\r
Asrapan-IV Injection\r
Akucof D Syrup\r
Aziskin 500mg Tablet\r
Aflaze 6 Tablet\r
Avitaspas-M Tablet\r
Atrofod 80mg Tablet\r
Alorab D 30mg/20mg Capsule SR\r
Azact LB 250mg Tablet\r
Ayufen Spas 80mg/100mg Tablet\r
Auricin 500mg Tablet\r
Arovom 2mg Oral Drops\r
Amlomit 5mg Tablet\r
Akmestrep Capsule\r
Azifile 500 Tablet\r
Atnoblok-AM Tablet\r
Angioblok AT 5mg/50mg Tablet\r
Adpadine Syrup Sugar Free\r
Azolox 500 Tablet\r
Accteneg-M Tablet SR\r
Alecort 6mg Tablet\r
Angofen-DV Tablet\r
Acyclor 200mg Tablet\r
Accom 20 Capsule\r
Azina 100mg Tablet\r
Axocold CZ Suspension\r
Aldol TP 50mg/500mg Tablet\r
Ansurose 20mg Injection\r
Apllinol 100mg Tablet\r
Atorcia 80mg Tablet\r
Apewin LT 55 mg/1.5 mg Drop\r
Airomol 100 mg/2 mg Liquid\r
Air Bus 50mg Tablet\r
Asilid Relief 100mg/500mg Tablet\r
Axiflam 20mg/325mg Tablet\r
Axitel H 40mg/12.5mg Tablet\r
Aglopan D 30mg/40mg Capsule SR\r
Atolva 10mg Tablet\r
Azree 500mg Tablet\r
Aptitry Oral Drops\r
Aiformin 500mg Tablet\r
Azzotek 500mg Tablet\r
Amloact AT 5mg/50mg Tablet\r
Amnocin 500mg/50mg Tablet\r
Astol 50mg Capsule\r
Azihex 500mg Tablet\r
Ambro Tag Syrup\r
Amvein-A 5mg/50mg Tablet\r
Avumox KT Eye Drop\r
Atoromed 20mg Tablet\r
Arcomet 90mg Tablet\r
Abitor 10 Tablet\r
Acvel 20mg Capsule\r
Aridom D 30mg/40mg Capsule SR\r
Atrovarace 20mg Tablet\r
Amom D 30mg/40mg Capsule SR\r
Amlomes 5 Tablet\r
Alonol 50mg Tablet\r
Alropan-D Tablet\r
Amclear 0.05% Nasal Drops\r
Azip 250mg Tablet\r
Amoliv 5mg Tablet\r
Aquapyrin 75mg Injection\r
Amlopump-AT Tablet\r
Amlorate 2.5mg Tablet\r
Amicide 200mg Injection\r
Alenfos 10mg Tablet\r
Azigro 200mg Syrup\r
Albarab 20mg Tablet\r
Alzomax 0.25mg Tablet\r
Angest 200 Injection\r
Apcin 500mg Injection\r
Amloz M 5mg/50mg Tablet\r
Amirest 500mg Injection\r
Albrodex-D Syrup\r
Arazole 40mg Injection\r
Atorbet 20 Tablet\r
Atonet 10mg Tablet\r
Azitime 200mg Dry Syrup\r
Amitoss 500mg Injection\r
Affifen Plus 4mg/100mg/325mg Tablet\r
Afcor 6 Tablet\r
Alwolin 50mg Injection\r
Atocin 250mg Tablet\r
Alcarb 450 Injection\r
Azomin 250 Tablet\r
Acopheno Tablet\r
Amflo AT 5mg/50mg Tablet\r
Azorik 500mg Tablet\r
Anamont L 5mg/10mg Tablet\r
Amlosil AT 5mg/50mg Tablet\r
Atorinn 40mg Tablet\r
Azihit 250mg Tablet\r
Amitru 500mg Injection\r
Azimic 200mg Suspension\r
Arlcyn 150 Tablet\r
Abalin-SR Tablet\r
Amceta 650mg Tablet\r
Accipent 40mg Injection\r
Azalive 100mg Injection\r
Alspas 10 mg/40 mg Oral Drops\r
Alphared 4000IU Injection\r
Atorsyn 10mg Tablet\r
Andant Capsule\r
AMNEXT 5MG TABLET\r
AMPILIFE 5MG TABLET\r
AMLOCAD 5MG TABLET\r
Axidrol 50mg Injection\r
Aspazin-M 5mg/10mg Tablet\r
Amlotin 5mg/50mg Tablet\r
Apkocid D 10mg/40mg Tablet\r
Artisec D 10mg/10mg Capsule\r
Angeocare Plus Tablet\r
Avizol-D 10mg/20mg Capsule\r
Antifol 500mg Injection\r
Amizine Injection\r
Arthricare Tablet SR\r
Azyxin 500mg Tablet\r
Atorvacure 10mg Tablet\r
Adronis 4mg Injection\r
Atrotin 10mg Tablet\r
Agidec 50mg Injection\r
Acwan Pth 8mg/100mg/325mg Tablet\r
Atorbloc 40 Tablet\r
Afenasol 0.5mg Tablet\r
Asv-Set 4 Tablet\r
Amlovib 10mg Tablet\r
Aipone Syrup\r
Amlosalt RM 5mg/5mg Tablet\r
Azinoc 500mg Tablet\r
Atron 2mg Injection\r
Allcid Syrup\r
Amom 40mg Injection\r
Acihold Capsule SR\r
Aznok 250mg Tablet\r
Azilad 250 Tablet\r
AMLOCAD-H 5MG/12.5MG TABLET\r
Axynol 50mg Tablet\r
Azakem 100mg Injection\r
Azimech 500mg Tablet\r
Anzol 30mg Capsule\r
Azycin 500mg Tablet\r
Atoin 50mg Tablet\r
Atorzip 20mg Tablet\r
Adrosal 50mg Injection\r
Acicot 1000mg Suspension\r
Aziwel 500mg Tablet\r
Atipine 5mg/50mg Tablet\r
Actiglim M 1mg/500mg Tablet\r
Avrota 10mg Tablet\r
Ashist 16mg Tablet\r
Altraphen 1000mg Infusion\r
Alup 20mg Tablet\r
Amlotes M 5mg/50mg Tablet\r
Acnip 10mg Soft Gelatin Capsule\r
Atorscan 10mg Tablet\r
Avugesic SP 50mg/325mg/10mg Tablet\r
Azinoel 250mg Tablet\r
Anidrol 50mg Injection\r
Astomycine 500mg Tablet\r
Amicod 100mg Injection\r
Apiride MF 2mg/500mg Tablet SR\r
Azyon 250mg Tablet\r
Amiweb 500 Injection\r
Alleto 180mg Tablet\r
Anaikacin 500 Injection\r
Apizen SP 50mg/325mg/15mg Tablet\r
Aziraj 500mg Tablet\r
Aedicof Tablet\r
Angilos 50mg Tablet\r
Azirange 500mg Tablet\r
Activog 0.2mg Tablet\r
Acoticyt 150mg Injection\r
Ajugram 500 Injection\r
Ausitel 40mg Tablet\r
Altocort 30mg Tablet\r
Atortrue CL 10mg/75mg Capsule\r
Atorstat 10mg Tablet\r
Aziking 500mg Tablet\r
Amcar 5mg Tablet\r
Albumide 10mg Tablet\r
Apihist Tablet\r
AMLOKAN-AT 5MG/50MG TABLET\r
Alark 0.5mg Tablet\r
Autrab 20mg Tablet\r
Atorcyn 40mg Tablet\r
Azlupin 100mg Tablet DT\r
Afdispas 20 mg/500 mg Tablet\r
Amlotain 5mg Tablet\r
Accet XT 4mg/100mg/325mg Tablet\r
Azibiotic 250mg Tablet\r
Azipak 200mg/5ml Suspension\r
Anburn O Suspension\r
Avespas Injection\r
Asten NP 100mg/500mg Tablet\r
Antec 150mg Tablet\r
Amitrix 12.5mg/5mg Tablet\r
Amitus 100mg Injection\r
Azelick 250mg Tablet\r
Azined 250mg Tablet\r
Asdon 4mg Tablet\r
Abirab Injection\r
Avnot P 75mg/10mg Tablet\r
Acigol D 10mg/20mg Capsule\r
Arizine D 15mg/20mg Tablet\r
Azefag 500 Tablet\r
Atrolx Tablet\r
Azonex 250mg Tablet\r
Arogene O Syrup\r
Acidmute 40 Tablet\r
Aquasartan AM 40mg/5mg Tablet\r
Atonet F 10mg/160mg Tablet\r
Aldro 10mg Tablet\r
Azidone SB 500mg Tablet\r
Amloseg AT 5mg/50mg Tablet\r
Adetam 750 Tablet\r
Antiem 4mg Tablet\r
Aglorab 20mg Tablet\r
Apicold NP Tablet\r
Alzoset 0.25mg/25mg Tablet\r
Amloford 5 Tablet\r
Al Low 180mg Tablet\r
Alvost 0.004% Eye Drop\r
Atorfos 10mg Tablet\r
Allactive Tablet\r
Askmore Syrup\r
Azitoz 250mg Tablet\r
Aocin TH 60mg/4mg Tablet\r
Acne Med 20mg Capsule\r
Actodip 50mg/325mg Tablet\r
Athdom P 5 mg/250 mg Suspension\r
Alzene AD Tablet\r
Anicoba-G 300mg/500mcg Tablet\r
Alocaine Injection\r
Amzol 0.5mg Tablet\r
Azitim 500mg Tablet\r
Angitel H 40 mg/12.5 mg Tablet\r
Ambrospas 20mg/500mg Tablet\r
Arinox 100mg Tablet MD\r
Armadol 50mg Tablet\r
Azimust 500mg Tablet\r
Azixis 200 Suspension\r
Altoma 5mg/50mg Tablet\r
Axitam 100mg Syrup\r
Abel M Syrup\r
Agp Syrup\r
Atenolix 25mg Tablet\r
Abivog GM 2mg/500mg/0.2mg Tablet SR\r
Atiza FM 10mg/120mg Tablet\r
Aamont-LC Tablet\r
Algicure AM 5mg/60mg Tablet\r
Alobaz 300mg Tablet\r
Atoraj 10mg Tablet\r
Alinor 25mg Tablet\r
Atoreen 10mg Tablet\r
Amikacon 500 Injection\r
Addvast 10mg Tablet\r
Azinos 250mg Tablet\r
Amlotop 5mg Tablet\r
Agnar 75mg Injection\r
Atoride A 10mg/75mg Tablet\r
Acixx Syrup Pineapple\r
Azirel 250mg Tablet\r
Antorez D 30mg/40mg Capsule SR\r
Axtrip 25mg Tablet\r
Acebit-H 50mg/12.5mg Tablet\r
A Waylable Eye Drop\r
Amikcin 100mg Injection\r
Azolide 250mg Capsule\r
Ampucin 500mg Injection\r
Almika 500mg Injection\r
Adsole Injection\r
Ancam Tablet\r
Argaba NT 75mg/10mg Tablet\r
Amlyzo P 30mg/40mg Capsule\r
Astomag D 30mg/40mg Capsule SR\r
Amloscan AT 5mg/50mg Tablet\r
Asracof D Syrup\r
Alltec Tablet\r
Acudrot M 80mg/250mg Tablet\r
Anriz 10mg Tablet\r
Alup D 10mg/20mg Tablet\r
Abm 500mg Injection\r
Asbetos Tablet\r
Altinol AM 5mg/50mg Tablet\r
Arezit 500 Tablet\r
Azylon 500mg Tablet\r
Atorpac AC 20/75 Capsule\r
Azicant 500mg Tablet\r
Apilact 2mg Syrup\r
Airway BR 2mg/4mg Syrup\r
Atrolar 10mg Tablet\r
Azilike 250mg Tablet\r
Acinabid 25mg Tablet\r
Azithm 500mg Tablet\r
Aptiken Syrup\r
Algibra D Capsule IR\r
Anacan Tablet\r
Amito 500mg Injection\r
Avindo 100mg/5ml Redimix Suspension\r
Allgoric Tablet\r
Amlom 5mg/50mg Tablet\r
Angiotel A 40mg/5mg Tablet\r
Aldip 0.25mg Tablet\r
Acigesic MR Tablet\r
Anatryl Plus Tablet\r
Azizeal 500mg Tablet\r
Axabose 0.2mg Tablet\r
Asdiclo SD 50mg/10mg Tablet\r
Azicol 200mg Syrup\r
Azinax 500mg Tablet\r
Asnim 100mg/325mg Tablet\r
Amiksil 250mg Injection\r
Apaliv Oral Drops\r
Apiron Oral Drops\r
Ariba D 30mg/20mg Capsule SR\r
Akunim 100mg/325mg Tablet\r
Aipanto 40mg Tablet\r
Apcof Syrup\r
Amlotex 5mg Tablet\r
Aelmet 0.1% Nasal Drops\r
Amlonik 5mg Tablet\r
Avthro 250mg Tablet\r
Atrab D 10mg/20mg Tablet\r
Actogod-G Capsule\r
Axinib 1mg Tablet\r
Acivo D 30mg/20mg Capsule SR\r
Agzi 500 Tablet\r
Adzo-BR Syrup\r
Aqukof-DX Syrup Sugar Free\r
Azeeglo 250 Tablet\r
Amlosalt AT 5mg/50mg Tablet\r
Acticlo D 80mg/100mg Tablet SR\r
Aliromycin 500 Tablet\r
Atorbia ASP 10mg/75mg Tablet\r
Allall 180mg Tablet\r
Asformin 500mg Tablet SR\r
Atopol AM 5mg/50mg Tablet\r
Apikacin 500mg Injection\r
Abvoge M 0.3 Tablet SR\r
Axtel 40mg Tablet\r
Aziphil 500mg Tablet\r
Azystate 250mg Tablet\r
Apsolam 0.5mg Tablet\r
Amlokan 5mg Tablet\r
Alpanto 40mg Tablet\r
Andic-SP Tablet\r
Alnavas A 10mg/10mg Tablet\r
Avizol 20mg Capsule\r
Acireb 10mg/20mg Tablet\r
Awnadase D 50mg/10mg Tablet\r
Anidac 50mg Injection\r
Atsan 10mg Tablet\r
Atcom 50mg Tablet\r
Acidopar 10mg Tablet\r
Ametol 200mg Tablet\r
Asitac 150mg Tablet\r
Anticum-Gel Orange Sugar Free\r
Acizen Spas 80mg/100mg Tablet\r
Acongest 200mg Soft Gelatin Capsule\r
Acondec P 50mg/325mg Tablet\r
Amlomag AT 5mg/50mg Tablet\r
Azlo 200mg Dry Syrup\r
AV Top 40mg Tablet\r
Atycort 6mg Tablet\r
Agitel 40mg Tablet\r
Atrobio 20 Tablet\r
Azido 250mg Tablet\r
Amloviz 5mg Tablet\r
Agrikof-SF Syrup\r
Atorpot 10mg Tablet\r
Amnos 10mg/10mg Tablet\r
Anxinix 0.25mg Tablet\r
Azieg 500mg Tablet\r
Areflux D 30mg/20mg Capsule SR\r
Altinor P 75mg/10mg Tablet\r
Altamine M 5mg/10mg Tablet\r
Aqvas 20mg Tablet\r
Ashwron 2mg Injection\r
Aynagesic-AQ Injection\r
Amfex M 10mg/120mg Tablet\r
Azth 500mg Tablet\r
Amisun 500mg Injection\r
Atecof Suspension\r
Atostin 20 Tablet\r
Amlo-Dalcare 10 Tablet\r
Azet Plus 50 mg/325 mg Tablet\r
Albro-LZ 10mg/5mg/200mg Tablet SR\r
Aptitab 4mg Tablet\r
Azodic P 50mg/325mg Tablet\r
Amvzen 100mg Injection\r
Aycin 250mg Injection\r
Almag 400 mg/50 mg Oral Gel\r
Azinix Sdp 250mg Syrup\r
Alagraf 0.5 Capsule\r
Aurophenyl 5% Eye Drop\r
Abropan 40mg Tablet\r
Azya 500mg Tablet\r
Admadol 50mg Capsule\r
Aluric 100mg Tablet\r
Amlocas-AT 5mg/50mg Tablet\r
Almapan 40mg Tablet\r
Acarwin 25mg Tablet\r
Amlovate 5mg Tablet\r
Azpik 250mg Tablet\r
Alfugud 10mg Tablet\r
Adlipan D Tablet\r
Amlotri 5 Tablet\r
Azynor 500mg Tablet\r
Amlomix AT 5mg/50mg Tablet\r
Azisum 200mg Syrup\r
Aldrem C Gel\r
Acycop 800mg Tablet\r
Arthex Aqua 75mg Injection\r
Amikacid 500mg Injection\r
Amoliv M 5mg/10mg Tablet\r
Aziryl 500mg Tablet\r
Avocard 20mg Tablet\r
Adzospas 40 Injection\r
Acvlglip 50 Tablet\r
Atorpac-F Tablet\r
Anzole D 10mg/20mg Capsule\r
Atostin-F Tablet\r
Abestor 10mg Tablet\r
Anto-DM 10mg/40mg Tablet\r
Amiv 100mg Injection\r
Acirest D 30 mg/20 mg Capsule\r
Aceto 100mg/ml Drop\r
Azithes 250mg Capsule\r
Awnagest 100mg Injection\r
Azithrosil 500mg Tablet\r
Aanflam F 400mg/400mg Tablet\r
Azitl 250 Tablet\r
Azitive 500mg Tablet\r
Azvan 500mg Tablet\r
Anzifex M 10mg/120mg Tablet\r
Aziast 500mg Tablet\r
Aefen Pth 8mg/100mg/325mg Tablet\r
Adzodec 50 Injection\r
Aeltin 16mg Tablet\r
Aldust L 5mg Tablet\r
Atfrost Tablet\r
Atnospas MF 80mg/250mg Tablet\r
Actimont L 5mg/10mg Tablet\r
Aquasartan 40mg Tablet\r
Amlowood 5mg Tablet\r
Azibliss 250mg Tablet\r
Atorvir 20mg Tablet\r
Akomin 200mg Oral Drops\r
Aeorab D 30mg/20mg Capsule SR\r
Aclophar-DV Tablet\r
Aquadic Injection\r
Audipant 40mg Tablet\r
Amastat 10mg Tablet\r
Aptifon T Oral Drops\r
Aplotel-H Tablet\r
Azitri 500mg Tablet\r
Azithrowin 500mg Tablet\r
Axytel H 40mg/12.5mg Tablet\r
Asporab 20mg Injection\r
Adicart Capsule\r
Auronim SF Syrup\r
Azidew 500mg Tablet\r
Ambilast 100mg Tablet\r
Axikool 400mg/5ml/20mg/5ml Suspension\r
Avibru 400mg Tablet\r
Angiotensin H 5mg/12.5mg Tablet\r
Atolage FB 10mg/160mg Tablet\r
Avnim-Plus Tablet\r
Atorvion ASP 10mg/75mg Capsule\r
Athpan 40mg Injection\r
Azicalm Tablet\r
Antaflam P 400mg/125mg Tablet\r
Avnac Plus Koldd Suspension\r
Airvoiz AX 5mg/60mg Tablet\r
Atormine 10mg Tablet\r
Axeten 20mg Tablet\r
Azodic 75mg Injection\r
Axinac Aqua 75mg Injection\r
Anicuf-DR Syrup\r
Azok 250mg Tablet\r
Abiliv 5mg Tablet\r
All Natural 20mg Capsule\r
Aedicof D Syrup\r
Alefex M 10mg/120mg Tablet\r
Airtropium Capsule\r
Amport 6 Tablet\r
Acopacli 100 Injection\r
Azopent Injection\r
Anastroget 1mg Tablet\r
Azicag 250 Tablet\r
Alvoxib 90mg Tablet\r
Azinift 250mg Tablet\r
Amidrip 500mg Injection\r
Azinit 500mg Tablet\r
Amnest AT 5mg/50mg Tablet\r
Anudec 50mg Injection\r
Anagesic Tablet\r
Albiz 400mg Tablet\r
Ameek 500mg Injection\r
Alo Azi 500mg Tablet\r
Azihawk 500 Tablet\r
Axilocam P 8mg/325mg Tablet\r
Amipar 1000mg Infusion\r
Aldbest-CD Tablet\r
Acipanz 40mg Tablet\r
Azigrip Syrup\r
Azurt 250mg Tablet\r
Atormin 100mg Tablet\r
Amirix 250mg Injection\r
Azyrise O 500mg/400mg Capsule\r
Azidutch 250mg Tablet\r
Aviglip 5mg Tablet\r
Atortus EZ 10mg/10mg Tablet\r
Azfine 500mg Tablet\r
Azeyon 500mg Tablet\r
Atorvir C 10mg/75mg Tablet\r
Amlice-AT Tablet\r
Amphyl D 400mg/30mg Tablet\r
Acigo-MR Tablet\r
Azilomb 250 Tablet\r
Abicid-O Tablet\r
Atba EZ 10mg/10mg Tablet\r
Anticog 75mg Tablet\r
Aropam C 0.25mg/10mg Tablet\r
Anogest 200 Soft Gelatin Capsule\r
Anatin 300mg Tablet\r
Aizine 10mg Tablet\r
Acondec-SP Tablet\r
Abanor GN 400mg/10mg Tablet\r
Asracort 6mg Tablet\r
Atopulse 10mg Tablet\r
Anocin 100mg Injection\r
Amitric 500mg Injection\r
Arkamox 500mg Capsule\r
Agpar 125mg/5ml Suspension\r
Azelon 1mg Tablet\r
Alodip 5mg Tablet\r
Apin AT 5mg/50mg Tablet\r
Amzopan 40mg Tablet\r
Aeknil 150mg Oral Drops\r
Artikey 25mg Tablet\r
Actiblok AM 5mg/25mg Tablet\r
Alis R 2.5 mg/2.5 mg Tablet\r
Asrohep Syrup\r
Alkisin 1% Eye Drop\r
Avibose-SF Tablet SR\r
Abiros 10mg Tablet\r
Adrax 25mg Tablet\r
Aritrax M 500mg/250mg Tablet\r
Astocyp Syrup Sugar Free\r
Azonic 100mg Oral Drops\r
Azisid 250mg Tablet\r
Actazid 250mg Tablet\r
Adriplus 10mg Injection\r
Afone 50 Injection\r
Acondec-Fast Injection\r
Amlovest 10 Tablet\r
Acsi 200mg Soft Gelatin Capsule\r
Alvonim P 100mg/325mg Tablet\r
Amlogift AT 5mg/50mg Tablet\r
Acmicin 500mg Injection\r
Amilex 500mg Injection\r
Amihav 500mg Injection\r
Aurich 200mg Injection\r
Aroxine 500mg Injection\r
Achrid 400 mg/325 mg/30 mg Tablet\r
Axefire 20mg Capsule\r
Arnie C Syrup\r
Afymol 1000mg Infusion\r
Alpot S 50mg/10mg Tablet\r
Asthasol Expectorant\r
Azifloxine 500mg Tablet\r
Apjole 15mg Tablet\r
Amtan-AT 5mg/50mg Tablet\r
Antozole 40mg Tablet\r
Abyrone 4mg Tablet\r
Aquasartan Trio 40mg/5mg/12.5mg Tablet\r
Atnozith 500mg Tablet\r
Astrotel CT 40mg/12.5mg Tablet\r
Azidav 250mg Tablet\r
Apdox 400mg Tablet\r
Adzocin 500 Tablet\r
Astecet Tablet\r
Allgest 200mg Soft Gelatin Capsule\r
Acithio D 4mg/50mg Capsule\r
Aziplug 500 Tablet\r
Agextrone 200mg Capsule\r
Azimathro 500 Tablet\r
Avzol I 20mg/150mg Capsule SR\r
Afzot 20mg Tablet\r
Azitmac 250mg Tablet\r
Avospas 20mg/100mg Tablet\r
Amistat 500mg Injection\r
AZ Micin 500mg Tablet\r
Abonac P 50mg/325mg Tablet\r
Axtel H 40mg/12.5mg Tablet\r
Atvin AS 10mg/75mg Tablet\r
Atorcan F 10mg/160mg Tablet\r
Amgest 200mg Injection\r
AMZEL-EL 5MG/2.5MG TABLET\r
AMLOMAN 5MG TABLET\r
Amiact 500mg Injection\r
Acetonac 25mg Injection\r
Azibres 500mg Tablet\r
Arnold-P 100mg/500mg Tablet\r
Ageless oneDr Melatonin for Restful Sleep Kacha Mango\r
Agrist 250 Tablet\r
Acty P 325mg/37.5mg Tablet\r
Atorin EZ 10mg/10mg Tablet\r
Arkadom 10mg Tablet\r
Adglin 1mg Tablet\r
Abra-IT Capsule\r
Antocet-M Tablet\r
Apd Zole 20mg Capsule\r
Alcord 6mg Tablet\r
Atorcure 10mg Tablet\r
Atenozen AT 5mg/50mg Tablet\r
Asthassin 400mg Tablet\r
Avuzine M 5mg/10mg Tablet\r
Azidone 500 Tablet\r
Acemic 500mg Injection\r
Azlone 40mg Injection\r
Acewell T 4mg/100mg/325mg Tablet\r
Aldolot N 5mg Tablet\r
Amivol 250mg Injection\r
Avudine M 5mg/120mg Tablet\r
Aptel-A Tablet\r
Acogenib 250mg Tablet\r
Amlam Plus 0.25mg/20mg Tablet\r
Astozin D 15mg/25mg Tablet\r
Aziroze 500mg Tablet\r
Atedip 5mg/50mg Tablet\r
Aarkast F 10mg/120mg Tablet\r
Amloden TM 40mg/5mg Tablet\r
Aldort MF 80mg/250mg Tablet\r
Azeedix 500mg Tablet\r
Astharob F 10mg/120mg Tablet\r
Astroglip M 500mg/50mg Tablet\r
Akicox T 60mg/4mg Tablet\r
Atark 50mg Tablet\r
Aspacin 500mg Tablet\r
Ansaid Gel\r
Angio H 50mg/12.5mg Tablet\r
Apac 30mg Capsule\r
Azilavend 500mg Tablet\r
Aqzole 20mg Capsule\r
Aci Deject 50mg Injection\r
Avclo Tablet\r
Aziblaze 500mg Tablet\r
Appodin G Syrup\r
Autpan 40mg Tablet\r
Aspenta D 30mg/40mg Capsule SR\r
Almee 0.5mg Tablet\r
Atosa 10mg/150mg Capsule\r
Amzed Syrup\r
Avutin 10mg Tablet\r
Abzine-AM Tablet\r
Amzee Plus 25mg/10mg Tablet\r
Anguil 6.4mg Tablet SR\r
Amlosalt 5mg Tablet\r
Agesik DP 50mg/325mg/10mg Tablet\r
Acedic P 50mg/325mg Tablet\r
Austirab 20mg Tablet\r
Aedizith 250 Tablet\r
Astodol D 80mg/100mg Tablet\r
Axozith 250mg Tablet\r
Asgrel 150 Tablet\r
Acnetat 20mg Capsule\r
Amlob AT 5mg/50mg Tablet\r
Avumol 650mg Tablet\r
Avomik 100mg Injection\r
Aslocit 5mg Tablet\r
Angigrel 75mg Tablet\r
Azycon 500mg Tablet\r
Albimol 100mg Oral Drops\r
Amlol 25mg Tablet XL\r
Astiride MP 2mg/500mg/15mg Tablet SR\r
Adset 4mg Tablet\r
Azichio Tablet\r
Antibax 10mg Tablet\r
Arbol 25mg Injection\r
Amivon 500mg Injection\r
Avikacin 500mg Injection\r
Asvasin 20mg Tablet\r
Aridone Oral Drops\r
Avdec P 50mg/325mg Tablet\r
Azisen 250mg Tablet\r
Alro-SP Tablet\r
Anlevo 10mg Tablet\r
Azilrise 80mg Tablet\r
Ambix 500mg Injection\r
Asdec P 50mg/325mg Tablet\r
Amlomin AT 5mg/50mg Tablet\r
Amisym 100mg Injection\r
Atpure-SA 2.5mg/25mg Tablet\r
Aldbest 5mg Tablet\r
Abepace 650mg Tablet\r
Atezys 100mg Tablet\r
Atpase 20mg Capsule\r
Avutine 16mg Tablet\r
Allotive 100mg Tablet\r
Azidiva 250 Tablet\r
Amitrox CD 5mg/12.5mg Tablet\r
Airovas F 160mg/10mg Tablet\r
Azys 200mg Syrup\r
Aece Aq 75mg Injection\r
Avidazine 25mg Tablet\r
Astomet G 2mg/500mg Tablet\r
Aecin 100mg Injection\r
Avtop I 40mg/150mg Capsule SR\r
Alenpan D 30mg/40mg Capsule SR\r
Actoin 20mg Soft Gelatin Capsule\r
Azilamb 250mg Tablet\r
Azesin 250 Tablet\r
Amlocon 5mg Tablet\r
Anocot 40mg Injection\r
Arinix 20mg Tablet\r
Azilen 500mg Tablet\r
Azalpho Injection\r
Abiracine 250mg Tablet\r
Abivol 650mg Tablet\r
Aldicam 200mg Tablet SR\r
Amvein 5mg Tablet\r
Azeton 200mg Syrup\r
Azilash 500 Tablet\r
Aplotel-AM Tablet\r
Alvex 8mg Tablet\r
Amiclip 500mg Injection\r
Admol Drop Sweet Orange\r
Alock AQ  75mg Injection\r
Ambecy Syrup\r
Anacomp D Syrup\r
Afforex Sugar Free Syrup\r
Aziltence 40mg Tablet\r
Amlorid-AT 5mg/50mg Tablet\r
ANACOX-E 800MG TABLET\r
Anoril-D Syrup\r
Aziczn 250mg Tablet\r
Amom-L 5mg/5mg Tablet\r
Arbee 20mg Tablet\r
Azifect 500mg Tablet\r
Ascoxol Syrup\r
AH-Zone Injection\r
Actilop H 50mg/12.5mg Tablet\r
Aldrate 480mg/20mg Tablet\r
Aurizol O 20mg Capsule\r
Arfen PM Tablet\r
Amtran 25mg Tablet\r
Azihox 250mg Tablet\r
Argest 100mg Soft Gelatin Capsule\r
Alsacir 500mg Injection\r
Amlop 2.5mg Tablet\r
Aelcob G 300mg/500mcg Tablet\r
Amlossil 5mg Tablet\r
Aimez 20mg Capsule\r
Amlonip-AT Tablet\r
Amnika 500 Injection\r
Alarliv 5mg Tablet\r
Alenpas Oral Drops\r
Atopet 10mg Tablet\r
Amefeno-D Tablet\r
Abrodyl D Syrup\r
Aptifon-T Syrup\r
Amlonet AT 5mg/50mg Tablet\r
Alarcin 500mg Injection\r
Azlus 250mg Tablet\r
AIWO Amet-SR Tablet\r
Azibrax 500mg Tablet\r
Amtric 500 Injection\r
Angia 500mg Tablet\r
Alzot 0.5mg Tablet SR\r
Avifen 50mg/500mg Tablet\r
Apsopan 40mg Tablet\r
Aziyard 500 Tablet\r
Aarcin 100mg Injection\r
Algicant 25mg Tablet\r
Acgon D 30mg/40mg Capsule SR\r
Azodia 500mg Tablet\r
Alcidic 75mg Injection\r
Atedil 40mg Tablet\r
Avotel-AM Tablet\r
Aetocin 500mg Injection\r
Acvirall 200mg Tablet\r
Asvi Cold 5mg/325mg/5mg Tablet\r
Aloriv 100mg Tablet\r
Actspas P 20mg/325mg Tablet\r
Anbutol 800mg Tablet\r
Aciraze D 10 mg/20 mg Tablet\r
Alzene 5mg Tablet\r
Alupectin S Syrup\r
Amizec 100mg Injection\r
Adenim 200mg Tablet\r
Aldol T 100mg Injection\r
Alme GB 300mg/500mg Tablet\r
Angi AT 5mg/50mg Tablet\r
AZ Mide 250mg Tablet\r
Acnofair Softgel Capsule\r
Amlogaur AT 5mg/50mg Tablet\r
Acivictor IT Capsule SR\r
Atorvion 40mg Tablet\r
Aside 50mg Tablet\r
Aziarka 500mg Tablet\r
Azisap 500 Tablet\r
Atosep 10 Tablet\r
Athom D 10mg/20mg Capsule\r
Acozacit Injection\r
Azrist 500mg Tablet\r
Aceplee-DR Tablet\r
Alvofast AQ Injection\r
Azismear 500mg Tablet\r
Alanexa MF 500mg/250mg Tablet\r
Abicid-DM Capsule\r
Azidru 200mg Oral Drops\r
Azibrass 500mg Tablet\r
Actoret 30mg Soft Gelatin Capsule\r
Amisa 500mg Injection\r
Asformin G 1mg/500mg Tablet SR\r
Azitrony 250 Tablet\r
Atorcas 20mg Tablet\r
Azcin AM 500mg/60mg Tablet\r
Arboh 12.5mg/20mg Tablet\r
Azithea 100mg/5ml Syrup\r
Abiox 250mg Injection\r
Azomol 250mg Suspension\r
Atemos 5mg Tablet\r
Aryagesic 400mg/500mg Tablet\r
Azinom 250mg Tablet\r
Atorindia 10 Tablet\r
Atenotus 50mg Tablet\r
ATEMLO 5MG/50MG TABLET\r
Atorbel 20mg Tablet\r
Axizox 1mg Tablet\r
Asirab 20mg Tablet\r
Asdofyl 400mg Tablet\r
Aspen 40mg Injection\r
Awnacin 500mg Injection\r
Amty 10mg Tablet\r
Atorbay 40mg Tablet\r
Atolis 10mg Tablet\r
Alnavas F 10mg/10mg Tablet\r
Azilord 500mg Tablet\r
Azidal 500mg Tablet\r
Axalur 100 Tablet\r
Amo AT 5mg/50mg Tablet\r
Auctiroz F 145mg/10mg Tablet\r
Amikrit 25 Tablet\r
Addine 10mg Tablet\r
Abicid 20 Capsule\r
Acebrovin LM 10mg/5mg/200mg Tablet\r
Antoz DM SR Capsule\r
Aiwodac D 30mg/40mg Capsule\r
Azivesta 250mg Tablet\r
Asys PTH 4mg/100mg/325mg Tablet\r
Apocort 6 Tablet\r
Aclovin D 80mg/100mg Tablet\r
Azifed 500 Tablet\r
Acigod DS 1000mg Tablet\r
Ambizith 250mg Tablet\r
Azineo 500 Tablet\r
Alzox-AQ 75mg Injection\r
Azikare 500mg Tablet\r
Aincort 40mg Injection\r
Albina 500mg Injection\r
Ablevo 5 Tablet\r
Amicelo 10mg Injection\r
Azilzure 40 Tablet\r
Appetus Syrup\r
Astagest 200mg Soft Gelatin Capsule\r
Amikant 250mg Injection\r
Amitola 500mg Injection\r
Azimine 500mg Tablet\r
Amizom 500mg Injection\r
Albiclid 25mg Tablet\r
Azila 500mg Tablet\r
Angiblock Retard 20mg Tablet\r
Ahz 500mg Tablet\r
Alfio L Syrup\r
Aciba 25mg Injection\r
Atorno 10 Tablet\r
Ade 50mg Injection\r
Apodrot 80mg/250mg Tablet\r
Aalcetamol 1000mg Infusion\r
Azyric 500mg Tablet\r
Amlovib M Tablet\r
Aksin 500mg Injection\r
Azikrypt LB 250mg Tablet\r
Amthrocin 100mg Syrup\r
Ascortisone 100mg Injection\r
Acetop D 50mg/325mg Tablet\r
Amlovaz 5mg Tablet\r
Azulike 500mg Tablet\r
Atoap 20mg Tablet\r
Aznay 250mg Tablet\r
Autorelief Tablet\r
Acemug 250mg Tablet\r
Affixocold Tablet\r
Aisous 20 Soft Gelatin Capsule\r
Atol H 25mg/12.5mg Tablet\r
Azelina 500mg Tablet\r
Azidef 500 Tablet\r
Ayracet 5mg Tablet\r
Almapan D 30mg/40mg Capsule SR\r
Amnik 500mg Injection\r
Allrabe Injection\r
Assuflam SP 50mg/325mg/10mg Tablet\r
Asigone 20mg Tablet\r
Adygest 200 Soft Gelatin Capsule\r
Allric 100mg Tablet\r
Alvicin 500mg Injection\r
Ampizol 20mg Capsule\r
Abomi 20mg Capsule\r
Avimol 650mg Tablet\r
Ambio P Syrup\r
Azaire 500 LB Tablet\r
Abromycin 500mg Tablet\r
Adnohep 300mg Tablet\r
Atostopin 10mg Tablet\r
Azipom 250mg Tablet\r
Aurowell 200mg Soft Gelatin Capsule\r
Apecuf-D Syrup\r
Acepol T 4 mg/100 mg/500 mg Tablet\r
Arpicet 10mg Tablet\r
Acipant 40mg Injection\r
Amikamed 100mg Injection\r
Amlosyn AT 5 mg/50 mg Tablet\r
Agiflam P 50 mg/500 mg Tablet\r
Amlocom 5mg Tablet\r
Asugar 500mg Tablet SR\r
Azithrogip 250mg Tablet\r
Aripa-OS 250mg Suspension\r
Atba 10mg Tablet\r
Azirud 500 Tablet\r
Avtram P 50mg/325mg Tablet\r
Azihexa 250mg Tablet\r
Asparshil 10000IU Injection\r
Abhinim Plus 100mg/325mg/15mg Tablet\r
Atolva C 10mg/75mg Tablet\r
Amlokas AT 5mg/50mg Tablet\r
Avidol 100mg Injection\r
Avucyp Syrup\r
Ascospey 1500mg Injection\r
Azhal 500mg Tablet\r
Aptel H 40mg/12.5mg Tablet\r
Aziwik 250mg Tablet\r
Agifox-M Tablet\r
Alosid Syrup Sugar Free\r
Aflaza 6 Tablet\r
Al-Low M Tablet\r
Aloxin Plus 4mg/325mg Tablet\r
Asvin 500mg Injection\r
Acephin-LM Tablet SR\r
Asdiclo-P Tablet\r
Achenix Spas 80mg/100mg Tablet\r
Avsolone 4mg Tablet\r
Arizal P 0.25mg/10mg Tablet\r
Azrit 500mg Tablet\r
Auzilept 300mg Tablet\r
Alvirab IT 20mg/150mg Capsule\r
Acorset 4mg Injection\r
Atrow 10 Tablet\r
Asticort 6mg Tablet\r
Alothium 400mg Tablet SR\r
Amlovil AT 5mg/50mg Tablet\r
Alivfen Injection\r
Amiksia 500 Injection\r
Azicoat 500mg Tablet\r
Amlimo 1mg Tablet\r
Acorab 20mg Injection\r
Alrocet A 5mg/75mg Tablet\r
Atozim-FR Tablet\r
Azicos 500mg Tablet\r
Areb 20mg Tablet\r
Aulsid 100mg/325mg Tablet\r
Amlopump 5mg Tablet\r
Azathent 50mg Tablet\r
Axongen-NT Tablet\r
Atopan 40mg Tablet\r
Amlocure AT 5mg/50mg Tablet\r
Azithrox 250mg Tablet\r
Altitron 4mg Tablet\r
Axostat 100mg Injection\r
Amiselect 200mg Tablet\r
Ambcort 6mg Tablet\r
Azithit 500mg Tablet\r
Anacuf Syrup\r
Apoxid D 10mg/20mg Capsule\r
AD PH 30mg/20mg Capsule\r
Albiz-FX 0.25mg/20mg Tablet\r
Azromed 500mg Tablet\r
Azla 500mg Tablet\r
Amwa 5mg Tablet\r
Asortan 25mg Tablet\r
Aglopan 40mg Tablet\r
Amlotes AT 5mg/50mg Tablet\r
Azultac Readymix 100mg Suspension\r
AY 100mg Tablet DT\r
Aposart 40 Tablet\r
Ancifev 650 Tablet\r
Atofix 20 Tablet\r
Amlogod AT 5mg/50mg Tablet\r
Agrilet A 75mg/75mg Tablet\r
Aziraff 250 Tablet\r
Anacof-DM Syrup\r
Alnec 50mg Tablet\r
Asticough D Syrup\r
Atorstar 20mg Tablet\r
Apenosa-D Injection\r
Azotik 100mg Redimix Suspension\r
Amlostan 5mg Tablet\r
Azi-KS 250 Tablet\r
Abimet G 2mg/500mg Tablet SR\r
Ariom 20mg Capsule\r
Atorxam ASP 10mg/75mg Tablet\r
Alvomat 5mg Tablet\r
Agotol 50 Tablet\r
Addelo-Plus Tablet\r
Aar Dec 50mg Injection\r
Amivel 100 Injection\r
Atik SP Tablet\r
Axomic 500mg/250mg Tablet\r
Axinim Syrup\r
Atensia 50mg Tablet\r
Aniflam 20mg Tablet\r
Arilis 10mg Tablet\r
Azyroz 250 Tablet\r
Antipen 100mg Tablet\r
Amikamin 100mg Injection\r
Adorta-MF Tablet\r
Amidax 500 Injection\r
Amifact 250mg Injection\r
Arileev-AM 5mg/60mg Tablet\r
Atortaj 80mg Tablet\r
Apidry 80mg Injection\r
Azymake 200mg Syrup\r
Azoking Dry Syrup\r
Alanbol 25mg Injection\r
Aclomex 100mg/2mg Capsule\r
Adospas Tablet\r
Alikast DX 400mg/10mg Tablet\r
Alzotime Plus Tablet\r
Aenafen 75mg Injection\r
Altok 0.25mg Tablet\r
Afxo MT 10mg/120mg Tablet\r
Acipump 20mg Tablet\r
Angip S Tablet\r
Azithrocure Tablet\r
Amlocas 10mg Tablet\r
Adglim MP LS 2mg/500mg/7.5mg Tablet\r
Anarizin D 15mg/20mg Tablet\r
Amz 500mg Injection\r
Axanor P 75mg/10mg Tablet\r
Argest 200 Softgel Capsule\r
Avupan 40mg Injection\r
Atinic AM 5mg/50mg Tablet\r
Amiken 500mg Injection\r
Amlocon AT 5mg/50mg Tablet\r
Azogod 250mg Tablet\r
Aminox 100mg Injection\r
Atroclass 10mg Tablet\r
Albba 250 Tablet\r
Angioglim M 2mg/500mg Tablet\r
Acimazol-D Capsule\r
Azit Max 500mg Tablet\r
Alvoxib T 60mg/4mg Tablet\r
Agzimet PG 2mg/500mg/15mg Tablet\r
Asthatif Syrup\r
Avolip 20mg Tablet\r
Amloriv-AT Tablet\r
Aptan HZ 40mg/12.5mg Tablet\r
Anafos 25mg Injection\r
Amptel-AM Tablet\r
Allfeb 80 Tablet\r
Altrab 20mg Tablet\r
Atozide 10mg Tablet\r
Azzo 500mg Tablet\r
Adromef 80mg/250mg Tablet\r
Atorslim 10mg Tablet\r
Appatoba D Eye Drop\r
Azikab 100mg Tablet\r
Amlofab 5mg Tablet\r
Apomatine Syrup\r
Adizone 15mg Tablet\r
Aceto 150mg Drop\r
Aspan IT 40mg/150mg Tablet\r
A Rab D 30mg/20mg Capsule\r
Altawin S 0.5mg/50mg Tablet\r
Aden-Rex Syrup\r
Abinim 50mg Suspension\r
AMBIFLAM K 50MG/10MG TABLET\r
AMTINEX-AT 5MG/50MG TABLET\r
Aqudic 75mg Injection\r
Amlocure 5mg/50mg Tablet\r
Attor EZ 10mg/10mg Tablet\r
Atyad NP 100mg/325mg Tablet\r
Amisulf 250mg Injection\r
Agidic SP 50mg/325mg/10mg Tablet\r
Athom 20mg Capsule\r
Acetanov 650 Tablet\r
Almocort 125mg Injection\r
Abizith 100mg Dry Syrup\r
Azigrap LB 500mg Tablet\r
Accmethyl A 80mg Injection\r
Akmik 500 Injection\r
Aptflam-PT Tablet\r
Aztim 500 Tablet\r
Auctelmi AM 40mg/5mg Tablet\r
Aziyuv 500 Tablet\r
Amlowik AT 5mg/50mg Tablet\r
Azirow 500mg Injection\r
Apemod Syrup\r
Allev-ND 50 Injection\r
Antamed D 10mg/20mg Capsule\r
AD Coxib 90mg Tablet\r
Aminiv 500 Injection\r
Amypen 500mg Injection\r
Astireb D 10mg/20mg Tablet\r
Amikante 500mg Injection\r
Aziphel 500mg Tablet\r
Amlokia 5 Tablet\r
Atorlite 10mg Tablet\r
Aspofen D 80mg/250mg Tablet\r
Atorman 20mg Tablet\r
Arstatin EZ 10mg/10mg Tablet\r
Azilpack 80mg Tablet\r
Aurobolin 25mg Injection\r
Azem 250mg Tablet\r
Antinag 500 Injection\r
AXYTRAM 100MG INJECTION\r
Arabix 20mg Tablet\r
Azebac 500mg Tablet\r
Annzole D 10mg/20mg Tablet\r
Alidol P 37.5mg/325mg Tablet\r
Allrab D 30mg/20mg Capsule\r
Apemore Syrup\r
Arblos-H 25mg/12.5mg Tablet\r
Anodrex Syrup\r
Affynim 100mg Tablet\r
Assilid P 100mg/325mg Tablet\r
Ableed Lotion\r
Awnadec 25mg Injection\r
Atpartc 50mg Tablet\r
Abi-Pan Injection\r
Amkasig 500mg Injection\r
Abalgin Tablet\r
Altole-D 10mg/40mg Tablet\r
Arppi 40mg Tablet\r
Atipin 5mg/50mg Tablet\r
Azimaid 100mg Tablet DT\r
Amycan 250mg Injection\r
Asomef P Syrup\r
Amnop AT 5mg/50mg Tablet\r
Aziyes 500mg Tablet\r
Azikil 250mg Tablet\r
Anglim Tablet SR\r
Azitio 250 Tablet\r
Amivir 500mg Injection\r
Arnicide AZ 500mg Tablet\r
Amlosalt MT 5mg/25mg Tablet\r
Acinita 20mg Tablet\r
Amlyzo R 30mg/20mg Capsule\r
Aike T 100mg Injection\r
Aedicold NP Tablet\r
Azimalt LB 500mg Tablet\r
Azimef 250 Tablet\r
Azitocin 500 Tablet\r
Amcine 500mg Injection\r
Atrow-ASP Capsule\r
Akend Gel\r
Azeelyn 250 Tablet\r
Azianza 250 Tablet\r
Atorstar F 10mg/160mg Tablet\r
Acwak-N Tablet SR\r
Avzeth 250mg Tablet\r
Apoxam 20mg Injection\r
Avumef D 80mg/250mg Tablet\r
Avutel AM 40mg/5mg Tablet\r
Atorcan 20 Tablet\r
Acideon 20mg Tablet\r
Amigla 500mg Injection\r
Amesul P 100mg/325mg Tablet\r
Amfeb 40mg Tablet\r
Amcon Injection\r
Atorocit 20mg Tablet\r
Atfe Tablet\r
Amikalla-M 250 Injection\r
Alpviram Plus H 0.25 mg/10 mg Tablet\r
Acipanz D 30mg/40mg Tablet\r
Amlotain AT 5mg/50mg Tablet\r
Acizap 40mg Injection\r
A Vin AS 10mg/75mg Tablet\r
Azmag 100mg Suspension\r
Acidozole 20mg Tablet\r
Antivon 2mg Injection\r
Agile D 25mg Injection\r
Ahlflam Eye Drop\r
Atrich-AM 5mg/50mg Tablet\r
Askapan 40mg Tablet\r
Avidip M 5mg/2.5mg Tablet\r
Atryn 250mg Tablet\r
Azicol LB 250mg Tablet\r
Axyclik 500mg Injection\r
Ateez F 0.25mg/20mg Tablet\r
Atorbia C 10mg/75mg Tablet\r
Axecor 500mg Tablet\r
Amitrox 25mg Tablet\r
Aasaz 500 Tablet\r
Agiset 4 Tablet\r
Agigest 200 Softgel Capsule\r
Atenox AT 5mg/50mg Tablet\r
Allicet 10mg Tablet\r
Astvir 500mg Injection\r
Andee 50mg Injection\r
Aziram KT 100mg Tablet\r
Azitack 500mg Tablet\r
Amlotree 5mg Tablet\r
Aculo 0.1% Eye Drop\r
Aziclub 500mg Tablet\r
Amloled AT 5mg/50mg Tablet\r
Ablip AT 5mg/50mg Tablet\r
Achpan 40mg Injection\r
Adidase-SP Tablet\r
Afracot 6mg Tablet\r
Azithrose 500mg Tablet\r
Amsia 100mg Tablet\r
Amlofar-AT Tablet\r
Amohist Syrup\r
Atolage 10mg Tablet\r
Amloclass 10mg Tablet\r
Alrocet 5 Tablet\r
Aceparavin TH 4mg/100mg/325mg Tablet\r
Aranxit 0.25mg/20mg Tablet\r
Atnecort 6mg Tablet\r
Asevator 10mg Tablet\r
Amtegum D Syrup\r
Acozolo 20mg Capsule\r
Amlosalt LS 50mg/5mg Tablet\r
Aremik 500 Injection\r
Abnim P 100mg/325mg Tablet\r
Alnor 2mg Injection\r
Azopure 500mg Tablet\r
Alrocuf D Syrup\r
Axolon 4mg Tablet\r
Aspofen Spas 10mg/250mg Tablet\r
Azoric 250mg Tablet\r
Azosin 500mg Tablet\r
Amking AT 5mg/50mg Tablet\r
Azidru 500mg Tablet\r
Atix EZ Tablet\r
Avnd 50mg Injection\r
Atorvanil 20mg Tablet\r
Atrite 5mg/60mg Tablet\r
Atladil D Syrup\r
Atlagra 100mg Tablet\r
Atorzeal 10mg Tablet\r
Arifax 20mg Tablet\r
Anzop D 30mg/40mg Tablet SR\r
Annzole 20 Capsule\r
AV Mol 650mg Tablet\r
Atrokop 20mg Tablet\r
Actoforan 500mg Injection\r
Avicid Suspension\r
Ambutech 0.25mg/20mg Tablet\r
Atvinor 10mg Tablet\r
Amiwin 100mg Injection\r
Amone 500mg Injection\r
Appycol Syrup\r
Azitim 200mg Dry Syrup\r
Atoriclox 90mg Tablet\r
Adci D 30mg/40mg Tablet SR\r
Azinolt 500 Tablet\r
Anvip 20mg Tablet\r
Aziclub 200mg Dry Syrup\r
Afdazole 20mg Capsule\r
Amalgard IT 20mg/150mg Tablet SR\r
Aelpanta 40mg Tablet\r
Azidyne 500mg Tablet\r
Amikanic 100mg Injection\r
Amikogod 500mg Injection\r
Aeltram 100mg Injection\r
Alfulix D 10mg/0.5mg Tablet\r
Alozest LM 10mg/5mg/200mg Tablet\r
Astozole D 10mg/20mg Capsule\r
Avinim P 100mg/325mg Tablet\r
Adomic D 10mg/250mg Tablet\r
Azikeen 250 Tablet\r
Atroevoly 20 Tablet\r
Agipain 75mg Injection\r
Azirant 500 Tablet\r
Alrozith 250 Tablet\r
Axidoxel 20 Injection\r
Aziwish 500mg Tablet\r
Amkan 100mg Injection\r
Asmitel 40mg Tablet\r
Azicypt 250 Tablet\r
Abonac 75mg Injection\r
Allexy 10mg/120mg Tablet\r
Aimfocof Syrup\r
Atensafe 5mg Tablet\r
Azidyme 500 Tablet\r
Actorab IT 20mg/150mg Capsule SR\r
Andp 20mg Capsule\r
Allozole 20mg Injection\r
Axipin L 5mg/5mg Tablet\r
Azismith 100mg Tablet\r
Amikavin 100mg Injection\r
Azirich Forte Suspension\r
Afcin 500mg Injection\r
Aralfate Suspension\r
Azicious 250 Tablet\r
Asipento D 30mg/40mg Tablet\r
Amricin 250mg Injection\r
Antep 200mg Tablet\r
Azecine 200mg Syrup\r
Achmol 500mg Tablet\r
Allspas 10mg/250mg Tablet\r
Amisan 500mg Injection\r
Amlozip 5mg Tablet\r
Arovom 2mg Injection\r
Aricdom D 30mg/40mg Capsule SR\r
Avytor 10mg Tablet\r
Aciemm D Capsule\r
Amispeed 100 Tablet\r
Azoica 500 Tablet\r
Azatra 500 Tablet\r
Acidopent 40mg Tablet\r
Avutin F 10mg/160mg Tablet\r
Avustat 80mg Tablet\r
Arazap 450mg Tablet\r
Aicort 100mg Injection\r
Aicof D Syrup\r
Amtilin DP 12.5mg/5mg Tablet\r
Astynim P 100mg/325mg Tablet\r
Apimed Oral Drops\r
Amiraj 250mg Injection\r
Anriz AC 10mg/5mg/200mg Tablet\r
Amloboon AT 5mg/50mg Tablet\r
Atopet F 10mg/160mg Tablet\r
Azilak 250mg Tablet\r
Anzicure H 40mg/12.5mg Tablet\r
Azinist 250mg Tablet\r
Aziactive 500mg Tablet\r
Atormaxx 20mg Tablet\r
Acoxib 90mg Tablet\r
Amifem 500 Injection\r
Aece NP 100mg/325mg Tablet\r
Amyrapan D 10mg/40mg Tablet\r
Astacort 6mg Tablet\r
Atropic 10mg Tablet\r
Abipanta 40mg Tablet\r
Arotin F 10mg/160mg Tablet\r
Anaclo D 80mg/100mg Tablet\r
Axevas 10mg Tablet\r
Aurikind 500mg Injection\r
Aurstine 500mg Tablet\r
Azalyd 500mg Tablet\r
Azkacid 20mg Tablet\r
Amzo 500mg Injection\r
Axicard 20mg Tablet\r
Atrich-L 50mg/5mg Tablet\r
Azihealth 500 Tablet\r
Acobid-P 100mg/325mg Tablet\r
Azopet 250mg Tablet\r
Adic-K Injection\r
Adec 20mg Tablet\r
Anglodom 1mg/ml Drop\r
Airet HC Lotion\r
Anglomet N Cream\r
Arfen Compound 400 mg/325 mg Tablet\r
Adirad D Tablet\r
Alefen Injection\r
Aziclen 100mg Tablet DT\r
Alp FT 0.25mg/20mg Tablet\r
Atrosnov 20mg Tablet\r
Atyad DS 50mg/10mg Tablet\r
Apidac SP 50mg/325mg/10mg Tablet\r
Atoriv 10mg Tablet\r
Azimexa 250mg Tablet\r
Agecort 6 Tablet\r
Athrab D 30mg/20mg Capsule SR\r
Axdy 300 Tablet\r
Assmol M Jnr Syrup\r
Abogust 200mg Soft Gelatin Capsule\r
Atorkinz 20 Tablet\r
Aasospas Tablet\r
Adlecyp Syrup\r
Amikalon 500 Injection\r
Atornip 20mg Tablet\r
Animox L Eye Drop\r
Azigli 500mg Tablet\r
Aike MR 100mg/325mg/250mg Tablet\r
Alfexa 120mg Tablet\r
Adrab 20mg Tablet\r
Appitmet Syrup Mango\r
Azibio 250mg Tablet\r
Aptopan IV 40mg Injection\r
Atrojan 60mg Tablet\r
Alldin 180mg Tablet\r
Asgra 180mg Tablet\r
Atorvik 20mg Tablet\r
Amikacure 500mg Injection\r
Actspas D 40mg Injection\r
AM Kec 100mg Injection\r
Acibitor 20mg Tablet\r
AUGZIN 15MG/20MG TABLET\r
Azemine 250mg Tablet\r
Avaya 200mg/5ml Suspension\r
Amicox 500mg Injection\r
Azonim 100mg Tablet\r
Aurizol P 40mg Injection\r
Azidor 500mg Tablet\r
Alsyt Tablet\r
Askacin 500mg Injection\r
Ambigesic S 50mg/10mg Tablet\r
Alnip 100mg/325mg Tablet\r
Aronim D 10mg/100mg Tablet\r
Atofast-EZ Tablet\r
Aqua-Jole Injection\r
Abizolam 0.5mg Tablet\r
Amlord-AT Tablet\r
Azikure 500 Tablet\r
Aelfex 120mg Tablet\r
Azked 500 Tablet\r
Alvrin MF 80mg/250mg Tablet\r
Aslzine 5mg Tablet\r
Aldase DP 50mg/325mg/10mg Tablet\r
Advopin AT 5mg/50mg Tablet\r
Appitro Oral Drops\r
Azzaris 500mg Tablet\r
Azioh 250mg Tablet\r
Amwin 250mg Injection\r
Alivpiro Injection\r
Aginac Injection\r
Aldo MT 5mg/50mg Tablet\r
Azikum 500mg Tablet\r
Admezol 20mg Capsule\r
Amlitor 10mg Tablet\r
Azomag Gel Saunf\r
Acifit -IV Injection\r
Alide P 100mg/325mg Tablet\r
Antinims 100mg Tablet\r
Avdol 50mg Capsule\r
Aziace 250mg Tablet\r
Aziblu 250 Tablet\r
Arshmol 650mg Tablet\r
Aviflam-AQ Injection\r
Ampidef 500 Injection\r
Atogenic 20mg Tablet\r
Aspocox P 60mg/325mg Tablet\r
Allezine Plus 5mg/10mg Tablet\r
Amibur 500mg Injection\r
Adecin-D Tablet\r
Azituit 500mg Tablet\r
Aspofag 40mg Injection\r
Analdic Plus 50mg/500mg/10mg Tablet\r
Amyka 250mg Injection\r
Atese 50mg Tablet\r
Amfect 500mg Injection\r
Amlosyn 5mg Tablet\r
Ameto P 15 mg/500 mg Tablet\r
Alock TP Tablet\r
Allrabbe 20mg Injection\r
Amzopan IT 40mg/150mg Capsule\r
Amijay 500mg Injection\r
Alpakast LE 5mg/10mg Tablet\r
Amikable 250mg Injection\r
Amloapt 5mg Tablet\r
Acihalt 40mg Tablet\r
Amcortisone 100mg Injection\r
Amarglim Plus 1mg/500mg Tablet\r
Acean 100mg Injection\r
Anncold 5mg/500mg/60mg Tablet\r
Azifaj 500mg Tablet\r
Adcopara 500mg Tablet\r
Azoic 250mg Tablet\r
Avihist-B 2mg/8mg Tablet\r
Azlip 250 Tablet\r
Amlonist AT 5mg/50mg Tablet\r
Amlotri-AT Tablet\r
Aconcin 500mg Injection\r
Acondec S 50mg/10mg Tablet\r
Amijack 500mg Injection\r
Ace-TM Injection\r
Axcam 40mg Injection\r
Azisight 250mg Tablet\r
Azipec 500 Tablet\r
Athpan D 10mg/40mg Tablet\r
Amimag 500mg Injection\r
Amlonix AT 5mg/50mg Tablet\r
Azyrix 500mg Tablet\r
Azithroforce 500mg Tablet\r
Acoxal 50 Injection\r
Amlonite A 5mg/50mg Tablet\r
Abogust 100mg Injection\r
Arpilix 10mg Tablet\r
Astiom D 10mg/20mg Capsule\r
Amiqub 250mg Injection\r
Asv Vast 40mg Tablet\r
Azidence 250mg Tablet\r
Amiswiss 100mg Injection\r
Arisartan T 40mg Tablet\r
Aplotel 40 Tablet\r
Albimol D 20mg/325mg Tablet\r
Agrodic P 50mg/325mg Tablet\r
Altinor G 300mg/100mg Tablet\r
Asporab D 10mg/20mg Tablet\r
Atormate 10mg Tablet\r
Azigum 500mg Tablet\r
Altamont FX 10mg/120mg Tablet\r
Axytram-P 500mg/37.5mg Tablet\r
Atroyard 20mg Tablet\r
Aridac 25mg Injection\r
Acdan PT Tablet\r
Antichy Ointment\r
Audilide P 100mg/500mg Tablet\r
Ardic 100mg Tablet\r
Atovin-EZ 10mg/10mg Tablet\r
Alnec S 50mg/10mg Tablet\r
Avifam 20mg Tablet\r
Amcan 500mg Injection\r
Amlica-AT 5mg/50mg Tablet\r
Arblos 50mg Tablet\r
Adride RM 2 mg/500 mg/2 mg Tablet\r
Andeck 50mg Injection\r
Avor-E 10mg/10mg Tablet\r
Acinimide-S 100mg/10mg Tablet\r
Avibru P 100mg/125mg Capsule\r
Amnol AT 5mg/50mg Tablet\r
Amlokath A 5 mg/50 mg Tablet\r
Acgates 500mg Injection\r
Amtriz LS 25mg/10mg Tablet\r
Azzu 500 Tablet\r
Azistem 500 Tablet\r
Abfluct Oral Drops\r
Alarflam S 50mg/10mg Tablet\r
Amivok 200mg Tablet\r
Adirab IT 20mg/150mg Capsule\r
Azitress 250mg Tablet\r
Actcalm AT 5mg/50mg Tablet\r
Amlorich-AT Tablet\r
Allitomik 500 Injection\r
Abiliv A 5mg/60mg Tablet\r
Avugesic MR 250mg/50mg/325mg Tablet\r
Azyris 500 Tablet\r
Azihin 250 Tablet\r
Ampinol-AT Tablet\r
Astipan 40mg Injection\r
Atornip F 10mg/160mg Tablet\r
Astirab 20mg Tablet\r
Atcoxib 90mg Tablet\r
Amwa AT 5mg/50mg Tablet\r
Amloput 5mg Tablet\r
Azigad 500mg Tablet\r
Allegkure 10mg/120mg Tablet\r
Aziclove 250 Tablet\r
Atinax 10mg Tablet\r
Avuros 10mg Tablet\r
Azivay 250mg Tablet\r
Atorko 10 Tablet\r
Azigron 250mg Tablet\r
Altithro 250mg Tablet\r
Atenocit AT 5mg/50mg Tablet\r
Analda Tablet\r
Atorec R 5mg/10mg Capsule\r
Artecure 5mg Tablet\r
Azag 250mg Tablet\r
Aminomeg 100mg Injection\r
Acgran Injection\r
Adom O 4mg Injection\r
Asoformin P 15mg/500mg Tablet\r
Acema 50mg Injection\r
Alzocum 0.5mg Tablet\r
Amlotest-AT 5mg/50mg Tablet\r
Acidwel PD 30mg/40mg Tablet\r
Anxrea 0.5mg Tablet\r
Angitrate 10mg Tablet\r
Atochi 10mg Tablet\r
Arlan 30mg Capsule\r
Apsnal 5mg Tablet\r
Azymit 250mg Tablet\r
Amlovib H 5mg/12.5mg Tablet\r
Atlotram 100mg Injection\r
Aivomi 2mg Injection\r
Aelzithro 500mg Tablet\r
Artraline 50mg Tablet\r
Azijal 250 Tablet\r
Aziall 500mg Tablet\r
Anecold Tablet\r
Acotrexed 100 Injection\r
Azithum 500 Tablet\r
Apanto 40mg Tablet\r
Azipax 500mg Tablet\r
Azipat 250mg Tablet\r
Ausome-S Tablet\r
Aniq 500mg Tablet\r
Amlomag 5mg Tablet\r
Aelpanta D 30mg/40mg Capsule SR\r
Abgood 20mg Injection\r
Acifight 40mg Injection\r
Amigoog 500mg Injection\r
Arinur GB 300mg/500mcg Tablet\r
Astodrom M 80mg/250mg Tablet\r
Aecef T 100mg Injection\r
Astomet GP 2mg/500mg/15mg Tablet\r
Among 6 IV 40mg Injection\r
Astirab D 10mg/20mg Tablet\r
Azithroj 250 Tablet\r
Azihim 250mg Tablet\r
Amurso 300mg Tablet\r
Amimat 250mg Injection\r
Azipip 500mg Tablet\r
Alusolone D 6mg Tablet\r
Alkanit 100mg Injection\r
Azitrust 500mg Tablet\r
Azipal LB 500mg Tablet\r
Asgra M 10mg/120mg Tablet\r
Amleto AT 5mg/50mg Tablet\r
Auctiroz 5mg Tablet\r
Axolt 10mg Tablet\r
Abinim P 50mg/125mg Suspension\r
AMLOCAD-AT 5MG/50MG TABLET\r
Axamic 500mg Injection\r
Actimol S 50 mg/10 mg Tablet\r
Aryalam 0.25mg Tablet\r
Aridron 50mg Injection\r
Atwa 50mg Tablet\r
Anglopar Plus[g] 100 mg/500 mg Tablet\r
Atolva F 10mg/160mg Tablet\r
Astrotel H 80mg/12.5mg Tablet\r
Avugesic P 50mg/325mg Tablet\r
Aipanto D 10mg/40mg Tablet\r
Abiros CA 75mg/20mg/75mg Tablet\r
Apzide M 80mg/500mg Tablet\r
Acufenac S 50mg/10mg Tablet\r
Acudrot 40mg Injection\r
Acidowipe Syrup\r
Azishah 500mg Tablet\r
Axozec 500 Tablet\r
Atorlik 20mg Tablet\r
Akicyp Syrup\r
Avazide MF 40mg/500mg Tablet SR\r
Aelcin 4000mg/500mg Injection\r
Allord AX 5mg/75mg Tablet\r
Acelive D 80mg/100mg Tablet\r
Apixo 20mg Injection\r
Amias 500 Injection\r
Aspanz 40mg Tablet\r
Apcaine Syrup Sugar Free\r
Avudol 100mg Injection\r
Argest 100mg Injection\r
Azispac 500 Tablet\r
Akmika 250mg Injection\r
Abomika 500mg Injection\r
Atorosung 40mg Tablet\r
Asticin 100mg Injection\r
Aziseb 250mg Tablet\r
Azicliff 250mg Tablet\r
Admozine-L Tablet\r
Acehope Spas 80mg/100mg Tablet\r
Atorpol 20mg Tablet\r
Amlosac AT 5mg/50mg Tablet\r
Amlokath L 5 mg/5 mg Tablet\r
Avizin Syrup\r
Aziga 250mg Tablet\r
Amidase N 100mg/10mg Tablet\r
Abdoklis MF 80mg/250mg Tablet\r
Aarpen 40mg Injection\r
Aplaket 250mg Tablet\r
Anszol 20mg Injection\r
Asdeca 25mg Injection\r
Aglonac 75mg Injection\r
Apidac S 50mg/15mg Tablet\r
Amyzen 100mg Injection\r
Aminett 100mg Injection\r
Astidom E 30mg/40mg Capsule SR\r
Atnovis F 10mg/160mg Tablet\r
Azicenna 250mg Tablet\r
Aztime 250 Tablet\r
Atornof 20 Tablet\r
Aitnepan 40mg Injection\r
Azitiru 500mg Tablet\r
Amiraise 500mg Injection\r
Abijem 20mg Injection\r
Aurogab 75mg Tablet\r
Azydell 250mg Tablet\r
Azivrol 250 Tablet\r
Amisys 100mg Injection\r
Amikwik 500mg Injection\r
Avlodin-A 25 Tablet\r
Acnorm Aqua 75mg Injection\r
Amipark 500mg Injection\r
Aribzol 20mg Tablet\r
Amlowor 40mg/5mg Tablet\r
Azy PM 500mg Tablet\r
Agicort 6 Tablet\r
Axocoff Plus Syrup\r
AD Speed 50mg/325mg/10mg Tablet\r
Amlossil AT 5mg/50mg Tablet\r
Amnim P 100mg/325mg Tablet\r
Asradic SP 50mg/325mg/15mg Tablet\r
Amlotra AT 5mg/50mg Tablet\r
Amivay 500mg Injection\r
Arisartan AT 40mg/5mg Tablet\r
Ainimo P 100mg/325mg Tablet\r
Avumol L 8mg/325mg Tablet\r
Amzi 250mg Tablet\r
Azishot 500mg Tablet\r
Atht-L 5mg Tablet\r
Anril 50mg Injection\r
Alnim Suspension\r
Actidase K 50mg/10mg Tablet\r
Alphacid 20mg Capsule\r
Alidol 50mg Injection\r
Alep 0.25mg Tablet\r
Azoslip 0.25mg Tablet\r
Awnacid-D 10mg/20mg Capsule\r
Aryapep-D 50mg/15mg Tablet\r
Aegom D 10mg/20mg Capsule\r
Aurdec 50mg Injection\r
Amikanom 100mg Injection\r
Amiklas 500mg Injection\r
Azvrin 500mg Tablet\r
Animox K Eye Drop\r
Abovir 200mg Tablet\r
Arkarab D 30mg/20mg Capsule SR\r
A Tios P 400mg/325mg Tablet\r
Avuzine 5mg Tablet\r
Anazith 250mg Tablet\r
Acidopent D 10mg/40mg Tablet\r
Acedic DS 50mg/10mg Tablet\r
Altpyretic 650mg Tablet\r
Avudine 120mg Tablet\r
Abokof BR Syrup\r
Aiwodac 40mg Tablet\r
Annica 500mg Injection\r
Ascorcee 1500mg Injection\r
Azimef P Syrup\r
Amlotri H 5mg/12.5mg Tablet\r
Akik 250mg Injection\r
Atorfab 20mg Tablet\r
Amikavel 100mg Injection\r
Alcicalm 0.25mg Tablet\r
Azijeev 500mg Tablet\r
Arident Toothpaste\r
Amikasarb 100mg Injection\r
Amisulnix 100mg Tablet\r
Aslonet S 50mg/15mg Tablet\r
Atemarc 100mg Tablet\r
Acetino TH 4mg/100mg/325mg Tablet\r
Aziract 250mg Tablet\r
Amirod 250mg Injection\r
Amitip 500mg Injection\r
Amlovoiz AT 5mg/50mg Tablet\r
Axy 6mg Oral Drops\r
Avudec 50mg Injection\r
Avutel 40mg Tablet\r
Acidrab D 30mg/20mg Capsule SR\r
Asvbolin 25mg Injection\r
Aitnicob NT 75mg/10mg/1500mcg Tablet\r
Adostat 40mg Tablet\r
Alrorab D 30mg/20mg Capsule SR\r
Ariclop 75mg Tablet\r
Axivomax 4mg Tablet\r
Amiwik 500mg Injection\r
Advok CZ 250mg/50mg/325mg Tablet\r
Aziphlox 500mg Tablet\r
Atorstase 40mg Tablet\r
Amiclax 500mg Injection\r
Azibook 250mg Tablet\r
Altpyretic N 100mg/325mg Tablet\r
Aciraz-IV Injection\r
Aaluric 100mg Tablet\r
Awnabol 25mg Injection\r
Amloscot 5mg Tablet\r
Aionim 100mg Tablet\r
Amsipan Injection\r
Almic 500mg Injection\r
Amlokath 5mg Tablet\r
Azithdor 250mg Tablet\r
Azi Faith 250mg Tablet\r
Amgrace OD 100mg Tablet\r
Amikop 250mg Injection\r
Amoka 500mg Injection\r
Afdase N 100mg/15mg Tablet\r
Adsopep 40mg Tablet\r
Aegmik 500mg Injection\r
Amloapt AT 5mg/50mg Tablet\r
Alkisin 250mg Injection\r
Azosuf 250mg Tablet\r
Asizole D 30mg/20mg Capsule SR\r
Aecan P TH 4mg/100mg/325mg Tablet\r
Amhrt-AT Tablet\r
Akocin 500mg Injection\r
Aziemm 250 Tablet\r
Amifab 500mg Injection\r
Asef 650mg Tablet\r
Actogod NP 75mg/10mg/1500mcg Tablet\r
Arsoz 40mg Injection\r
Adlepan-IV Injection\r
Azithrosh T 500mg Tablet\r
Aquazaar H 50mg/12.5mg Tablet\r
Aedimef P 250mg/325mg Tablet\r
Aedimef D 80mg/250mg Tablet\r
Amytac 500mg Injection\r
Atroput 20mg Tablet\r
Amikvoiz 250mg Injection\r
Apcid Syrup Sugar Free\r
Abroxyl 25mg Tablet\r
Abimet PG 1mg/500mg/15mg Tablet SR\r
Abirom 250mg Tablet\r
Aelnor 5mg Tablet\r
Aeldryl Syrup\r
Amlocol AT 5mg/50mg Tablet\r
AziAzi 500 Tablet\r
Azipix 500mg Tablet\r
Azirise 250mg Tablet\r
Azirub 500mg Tablet\r
Aznicy 250mg Tablet\r
Allkinase 1500000IU Injection\r
Amlobox AT 5mg/25mg Tablet\r
Azislib 500mg Tablet\r
Acliff TH 8mg/100mg/325mg Tablet\r
Antspas 20mg/250mg Tablet\r
Awnacid 20mg Capsule\r
Aryacort 6mg Tablet\r
Aar-Zole 40mg Injection\r
Apsolox Eye Drop\r
Aziplas 500mg Tablet\r
Atorvatica 20 Tablet\r
Allofienz 300mg Tablet\r
Asradol 100mg Injection\r
Azitiya 250 Tablet\r
Amigaur 250mg Injection\r
AD Coxib P 60mg/325mg Tablet\r
Agzimet G 1mg/500mg Tablet\r
Amisep 500 Injection\r
Ancimicine 500 Tablet\r
Atemag 50mg Tablet\r
Airabzo D 30mg/20mg Capsule SR\r
Amsy 100mg Injection\r
Azytal 500mg Tablet\r
Aeorab 20mg Injection\r
Acecliff TH 4mg/100mg/325mg Tablet\r
Amikreen 500mg Injection\r
Actdrol 125mg Injection\r
Ameodol SP 50mg/325mg/10mg Tablet\r
Acnton 500mg Tablet\r
Amikatuit 500mg Injection\r
Avmik 100mg Injection\r
Aumep 20mg Capsule\r
Ashdac 50mg/500mg Tablet\r
Atorkare-EZ 10mg/10mg Tablet\r
Avucin 500mg Injection\r
Amivew 500mg Injection\r
Avidic AQ 75mg Injection\r
Amikrypt 500mg Injection\r
Amlonik AT 5mg/50mg Tablet\r
Amlovoizat 5mg/50mg Tablet\r
Accuglim MP LS 2mg/500mg/7.5mg Tablet\r
Avullac DM 10mg/250mg Tablet\r
Atogold CV 10mg/75mg Tablet\r
Atogold F 10mg/160mg Tablet\r
Ambchil A 5mg/50mg Tablet\r
Aedion Oral Drop\r
Azidure 500mg Tablet\r
Atyad AZ 500mg Tablet\r
Amireach 500mg Injection\r
Amlozit-AT Tablet\r
Aeorab IT 20mg/150mg Capsule\r
Amikaset 100mg Injection\r
Abifabin 300mg/500mcg Capsule\r
Aptogrel 75mg Tablet\r
Anslag 20mg Tablet\r
Acinimide-Spas 20mg/100mg Tablet\r
Alpirox 20mg Injection\r
Amzacort Tablet\r
Aitnepan D 10mg/40mg Tablet\r
Azimoov 500mg Tablet\r
Aronic D 80mg/250mg Tablet\r
Avutel H 40mg/12.5mg Tablet\r
Acfin TP 4mg/100mg/325mg Tablet\r
Avtoxib 90mg Tablet\r
Asradic 75mg Injection\r
Aelfex M 10mg/120mg Tablet\r
Amikacis 500mg Injection\r
Aptozole 20mg Capsule\r
Avifenac T 4mg/100mg/325mg Tablet\r
Arcdrot 80mg/250mg Tablet\r
Atepose 100mg Tablet\r
Azyrise 250mg Tablet\r
Asdec PC 250mg/50mg/325mg Tablet\r
Avdocon 500mg Tablet\r
Amlokay AT 5mg/50mg Tablet\r
Atorbig 40mg Tablet\r
Acemeddy 75mg Injection\r
Acibitor I 20mg/150mg Capsule\r
ANATRAM 100MG INJECTION\r
Amhace 500mg Injection\r
Aumanso 30mg Capsule\r
Avtoxib TH 60mg/4mg Tablet\r
Asradic S 50mg/15mg Tablet\r
Amefame D Syrup\r
Avcin 500mg Injection\r
Amivib 500 Injection\r
Amimax-H 12.5mg/5mg Tablet\r
Aedizith A 500mg/30mg Tablet\r
Aece T 50mg/325mg Tablet\r
Amkocin 100mg Injection\r
Aceclokas PT 4mg/100mg/325mg Tablet\r
Aivomi 2mg Oral Drops\r
Arcomet TH 60mg/4mg Tablet\r
Anoglim M 2mg/500mg Tablet SR\r
Azcad 250mg Tablet\r
Aziroxx 250mg Tablet\r
Adimz 250 Tablet\r
Amicasa 500mg Injection\r
Autcold Tablet\r
Autfate O Syrup\r
Autzith 500mg Tablet\r
Autkast L Syrup\r
Autzib P 60mg/325mg Tablet\r
Autzole D 30mg/40mg Capsule SR\r
Albonex M 10mg/120mg Tablet\r
Autzib TH 60mg/4mg Tablet\r
Budecort 0.5mg Respules 2ml\r
Betnovate-C Cream\r
Betnovate-N  Cream\r
Betnesol Tablet\r
Benadryl Syrup\r
Brilinta 90mg Tablet\r
Brufen 400 Tablet\r
Betnovate Cream\r
Bilasure M 20mg/10mg Tablet\r
Banocide Forte Tablet\r
Betacap TR 40 Capsule\r
Betnovate-GM Cream\r
Baclof 10 Tablet\r
Bilasure 20 Tablet\r
Bilazest 20mg Tablet\r
Brevipil 50 Tablet\r
Bilashine Tablet\r
Brutaflam-MR 4 Tablet\r
Betamil GM Cream\r
Bilambic M 20mg/10mg Tablet\r
Betnesol Oral Drops\r
Bharglob 16.5% Injection\r
Bilast M 20mg/10mg Tablet\r
BP AT 5mg/50mg Tablet\r
Bilazap M 20mg/10mg Tablet\r
Budamate 400 Transcaps\r
Betnesol-N Eye/Ear Drops\r
Bro-Zedex SF Syrup\r
Betacap Plus 10 Capsule SR\r
Bilazest M Tablet\r
Bisoheart 2.5 Tablet\r
Bonista Cartridge\r
Bilafav M Tablet\r
Bilamont Tablet\r
Bunase 0.5 Respules\r
Basalog 100IU/ml Injection\r
Bilagra M 20mg/10mg Tablet\r
Baralgan NU Tablet\r
Bilanix Tablet\r
Basalog 100IU/ml Refill Cartridge\r
Basaglar 100 Units/ml Cartridge\r
Budetrol 200 Inhaler\r
Bexol Tablet\r
Britzilam 50 Tablet\r
Bilagra Tablet\r
Betnovate-S Ointment\r
Bisonext 2.5mg Tablet\r
Brimolol Eye Drop\r
Brivazen 50 Tablet\r
Bilanta M 20mg/10mg Tablet\r
Bilastin M Tablet\r
Besvil 100 Octacap\r
Basugine 100IU/ml Injection\r
Bilazap Tablet\r
Brivasure 50mg Tablet\r
Bilachek-M Tablet\r
Bladmir 25 Tablet ER\r
Benz 100mg Capsule\r
Bilachek Tablet\r
Betagel-G Cream\r
Beipos Eye Drop\r
Budate Transpules\r
Babygesic Drops Orange\r
Belatin-M Tablet\r
Betasalic Ointment\r
Bilast 20mg Tablet\r
Buspin 5mg Tablet\r
Bosentas 62.5 Tablet\r
Brigrel Tablet\r
Betasone Tablet\r
Byloza Tablet\r
Bilacad M Tablet\r
Biocof BR Syrup\r
Bispec 5 Tablet\r
Beltas Tablet\r
Brimocom Eye Drop\r
BP Tel AM 40mg/5mg Tablet\r
Butrum 2mg Injection\r
Briviact 50mg Tablet\r
Bigomet SR 500 Tablet\r
Bluglip M 500mg/50mg Tablet\r
Budetrol 400 Rotacap\r
Betafree Eye Drop\r
Budecort 200 Rotacap\r
Bimat LS Eye Drop\r
Bilalife M 20mg/10mg Tablet\r
Brivex Eye Drop\r
Beat HF 5 Tablet\r
Brugel\r
Bidin T  Eye Drop\r
Bilanta Tablet\r
Betacard-AM 5mg/50mg Tablet\r
Basaglar 100IU/ml Kwikpen\r
Brinzotim Eye Drop\r
Bidin LS Eye Drop\r
Bisotab 2.5 Tablet\r
Bularid-L 40 Tablet\r
Bularid M 20mg/10mg Tablet\r
Bisobis 5mg Tablet\r
Baga-NT Tablet\r
Bilafav Tablet\r
Biocof Mint New Syrup\r
Basalog One 100IU/ml Injection\r
Bilahist 20mg Tablet\r
Bisoheart-AM 2.5 Tablet\r
Brutaflam PG 75mg/60mg Tablet\r
Bilaxten Tablet\r
Brinzox Opthalmic Suspension\r
Briv 50mg Tablet\r
Bandrone 150 Tablet\r
Bengreat 4 Tablet\r
Betoact Eye Drop BAK Free\r
Biggaba NT 75mg/10mg Tablet SR\r
Britam 50 Tablet\r
Becalm 0.5mg Tablet\r
Benitowa 8 Tablet\r
Broxyl-AP Syrup\r
Brimodin Eye Drop\r
Broncorex Expectorant\r
Brupal Kid 100mg/125mg Tablet\r
Beta Anxit 0.25 mg/20 mg Tablet\r
Biogesic-P 100mg/325mg Tablet\r
Bestogesic Plus 100 mg/500 mg Tablet\r
BP-Nol 50mg Tablet\r
Breaze-L Tablet\r
Bilambic 20mg Tablet\r
Brivgard 50 Tablet\r
Billargic M Tablet\r
Bilkro M 20mg/10mg Tablet\r
Brinzox-T Eye Drop\r
Bacloren 10mg Tablet\r
Benitowa-TM Tablet\r
Bilaford M 20mg/10mg Tablet\r
Bilatis 20mg Tablet\r
Bigfun 36 Tablet\r
Breathezy L 5 mg/10 mg Tablet\r
Bilamed M 20mg/10mg Tablet\r
Butodol 1mg Injection\r
Biselect 5 Tablet\r
Betacard 50 Tablet\r
Belar Forte 1mg Tablet\r
Bisonext AM 5 Tablet\r
Biospas Forte Tablet\r
B-Oze Cream\r
Britiblu BF Eye Drop\r
Brivahenz 50mg Tablet\r
Benj 2mg Tablet\r
Bilaset M 20mg/10mg Tablet\r
Bigfun Jelly\r
Bricet 50mg Tablet\r
Billargic Tablet\r
Bravia-DSR Capsule\r
Bronac 600 Tablet\r
Bimat Eye Drop\r
Bortenat 2mg Injection\r
Beta-Nicardia Capsule SR\r
Bionect Ointment\r
Bencid Tablet\r
B-VIT 12 Injection\r
Bluglip 50mg Tablet\r
Bromvue Eye Drops\r
Brivup 50 Tablet\r
Bilefix 300 Tablet\r
Benidin 4 Tablet\r
Blson 20mg Tablet\r
Bosentan 62.5 Tablet\r
Bilaset 20mg Tablet\r
Bilacip M 20mg/10mg Tablet\r
Bacfen 10 Tablet\r
Bepofree 1.5% Eye Drop\r
Bilazo Tablet\r
Brinzolast Eye Drop\r
Bilahist M 20mg/10mg Tablet\r
Betamine Forte Tablet\r
Beniduce 4mg Tablet\r
Brethnol Syrup\r
Babygesic 250mg/5ml Syrup\r
Brivajoy 50 Tablet\r
Brustan 400 mg/325 mg Tablet\r
Bilaford 20mg Tablet\r
Bepozal Tablet\r
Brivepsy 50mg Tablet\r
Brimosun P Eye Drop\r
Beposurge Eye Drop\r
Baga 100 Capsule\r
Bilovas Plus 60mg/10mg Tablet\r
Bakwel 8mg Capsule\r
Benoquin Cream\r
Bripca 50mg Tablet\r
Brodex Syrup\r
Betni Injection\r
Bilalife 20mg Tablet\r
Bladmir-S 25 Combikit\r
Bonotiode Injection\r
Becotab Tablet\r
Bchol 25mg Tablet\r
Butapar Tablet\r
B-Stil 16 Tablet\r
B Hold Tablet\r
Brom 2.5mg Tablet\r
Biduret -L Tablet\r
Biosore Gel\r
Bizlo Tablet\r
Bzon Forte 1mg Tablet\r
Bilamed 20mg Tablet\r
Benforce-M Tablet\r
Betatrop Tablet\r
Bizlo OD Tablet ER\r
Bilahenz-M Tablet\r
Beipos Tablet\r
Bromostar-T Eye Drop\r
Betawin S 0.5mg Tablet\r
Bilacad Tablet\r
Benitowa Trio Tablet\r
Besicor 5 Tablet\r
Biocod-MX Softgel Capsule\r
Biovas 10 Tablet\r
Bilavel-M Tablet\r
Bionesp 40 Injection\r
Bilajoy-M Tablet\r
Biozobid Plus 50mg/325mg/10mg Tablet\r
Bdiff A Gel\r
Buxoric 40 Tablet\r
Betsone 0.5mg Tablet\r
Balila Capsule\r
Bilacalm Tablet\r
Brivetoin 50 Tablet\r
Bromex Syrup\r
Bleomycin Sulphate Injection\r
Brofentol Plus 50 mg/15 mg/4 mg Syrup\r
Betanaz Plus 40mg/5mg Tablet TR\r
Biciphage 500 SR Tablet\r
Biogesic 100mg Tablet\r
B-Folcin Gel\r
Bisosafe 5 Tablet\r
Bricarex Expectorant\r
Bisobis A 5mg/5mg Tablet\r
Brinolar BKC Free Eye Drop\r
Baystat-CV Capsule\r
Brimotas T Eye Drop\r
Benepack 4 Tablet\r
Biotor 10mg Tablet\r
Bold Care 30 Tablet\r
Briolite Syrup\r
Brivanext 50mg Tablet\r
Brinzagan Opthalmic Suspension\r
Bolstran 150mg Injection\r
Brimotim Eye Drops\r
Beplex Plus Injection\r
Besilet 12mg Tablet\r
Bilajoy 20 Tablet\r
Bludec-SP Tablet\r
Bylenta CH 40mg/12.5mg Tablet\r
Bolus D 10mg/40mg Tablet\r
Bilahenz Tablet\r
Biohistin 16 Tablet\r
Bisolong 2.5mg Tablet\r
Byedryl Syrup\r
Benidin T 4mg/40mg Tablet\r
Bidin LS TM Eye Drop\r
Benz Adp Gel\r
Brimosun LS Eye Drop\r
Becocnx PM Tablet\r
Borviz 2.5 Injection\r
Biotrexate 50mg Injection\r
Bimat-T Eye Drops\r
BP Tel 40mg Tablet\r
Beninorm 4mg Tablet\r
Bylenta MLN 10mg/25mg/40mg Tablet\r
Bilten 20mg Tablet\r
Besol Tablet\r
Betalol 2.5mg Tablet\r
Beniflo 4 Tablet\r
Brinda 50 Tablet\r
Bifosa 70 Tablet\r
Brocet Syrup\r
Bilanol 20mg Tablet\r
Bondria 150mg Tablet\r
Beteala 20mg Tablet\r
Brokast-L Tablet\r
Benitowa-CH Tablet\r
Bisolol 2.5mg Tablet\r
Best 20mg Tablet\r
Bical 50 Tablet\r
Ben Forte 5mg/500mg Tablet\r
Besto Cof Syrup\r
Bil 20mg Tablet\r
Bio Hairr-F Tablet\r
Biodipin 5mg Tablet\r
Betagen Cream\r
Bigora 100mg Tablet\r
Betzee Cream\r
Bis Beta 5mg Tablet\r
Bacloford 10mg Tablet\r
Borox-M Tablet\r
Benmont L 5mg/10mg Tablet\r
Betanol TR 40 Capsule\r
Biohep Tablet\r
Boncare Tablet\r
Bryxta 400 Injection\r
B Mine Mouth Wash\r
Biotor CV 10mg/75mg Capsule\r
Biocip FC Cream\r
Biocetamol 500 Tablet\r
Betakon 40mg Tablet SR\r
Bleocel 15IU Injection\r
Biomus 1 Capsule\r
Blexten M 20mg/10mg Tablet\r
Benitor 4mg Tablet\r
Belatin 2.5mg Syrup\r
Best-Beta-AM 5mg/50mg Tablet\r
Bravia 20 Tablet\r
Bacticin Ointment\r
Bralspas Plus 10mg/250mg Tablet\r
Biospan 10mg Tablet\r
Bone C Max Capsule\r
Balatam 500mg Tablet\r
Betagold 16mg Tablet\r
Baga-M Capsule\r
Biotears Eye Drop\r
Bpzide 12.5mg Tablet\r
Bilaska M 20mg/10mg Tablet\r
Bilacip 20mg Tablet\r
Bimapix 0.01% Eye Drop\r
Benicort 0.5mg Tablet\r
Butsim RD 30mg/20mg Capsule\r
Bromax Syrup\r
Blemon L 5mg/10mg Tablet\r
Bilatine M 20mg/10mg Tablet\r
Bilafored M 20mg/10mg Tablet\r
Benzil 5 Tablet\r
Bilasday-M Tablet\r
Bevatas 100 Injection\r
Biores-L Tablet\r
Bonrange-PTH Injection\r
Bolan Tablet\r
Brag Eye Drops\r
Banadon 0.5mg Tablet\r
Biotor Asp 20mg/75mg Capsule\r
Budate 400 Transcaps\r
Bonicor Max Softgel Capsule\r
BL 24 Tablet\r
Brivizac Eye Drop\r
Barozyme 192mg/40mg Tablet\r
Bio-CP Tablet\r
Betzee-G Cream\r
Biozen 20mg Tablet\r
Bevacirel 400mg Injection\r
Benlong 4 Tablet\r
Biocaine Syrup\r
Betabest AM 5mg/50mg Tablet\r
Bio 12 Tablet\r
Biomyf-S 360 Tablet\r
Bonacort 40mg Injection\r
B-Supp Tablet\r
Bestor 10 Tablet\r
Benitab 4mg Tablet\r
Bilanair 20mg Tablet\r
Biogold Syrup\r
Bravia-IT Capsule\r
Brivatab 50mg Tablet\r
Bakwel-AP Tablet\r
Benad Gel\r
Betasalic Lotion\r
Balance 50 mg/500 mg Tablet\r
Bisonate 500mg Tablet\r
Betzee - GM Cream\r
Betasole 0.5mg Tablet\r
Biocof New Syrup\r
Besicor AM 5mg/5mg Tablet\r
Bone-C Plus Capsule\r
Biguard 50mg Tablet\r
Bysipin Eye Drops\r
Biodebol 50mg Injection\r
Bio-Cold Tablet\r
Beporest Eye drop\r
Baronite 10mg Tablet\r
Biorab 20mg Tablet\r
Biomezole 20mg Capsule\r
Betacitam Tablet\r
Biospas 10 mg/40 mg Drop\r
Bral 500mg Tablet\r
Bioffin Syrup\r
Betamycin-N Cream\r
B-Loric 100mg Tablet\r
Briopt Eye Drop\r
Bakflex Plus Tablet\r
Benzyzine 10 mg/2 mg Tablet\r
Betacort Tablet\r
Bdenza 40mg Capsule\r
Biceltis 440mg Injection\r
Baclotab 10 Tablet\r
Biodryl Syrup\r
Brufamol Tablet\r
BG Cream\r
Beacon G Cream\r
Bayros Gold 10mg Capsule\r
Bimat LS TM Eye Drop\r
Bivastat 250mg Injection\r
Betahans 16mg Tablet\r
Beninorm TM 4mg/40mg Tablet\r
Biocef 200mg Tablet\r
Bodase-D Tablet\r
Barbee 25mg Tablet\r
Biovas-TG Tablet\r
Biotor Gold 75mg/20mg/75mg Capsule\r
Bisonol 5mg Tablet\r
Biodens-F Hair Lotion for Men & Women\r
Bigomet M  Tablet SR\r
Brivalex 50mg Tablet\r
Bestodol Tablet\r
Betanol 25mg Tablet\r
Bilbay M Tablet\r
Biodib 15 Tablet\r
Bonenice Plus Softgel Capsule\r
Betavent N Cream\r
Bronq T Syrup\r
Biltec M 20mg/10mg Tablet\r
Beparine Cream\r
Bioglandin 500mcg Injection\r
Biojoynt Tablet\r
Benzadaf Gel\r
Barostatin 10mg Tablet\r
Baclocare 10mg Tablet\r
Biqol Mouth Wash Alcohol Free\r
BHT 16mg Tablet\r
Besole 0.5mg Tablet\r
Bilamax M 20mg/10mg Tablet\r
Bepochek 1.5% Eye Drop\r
Brutus Syrup\r
Bilz MC 20mg/10mg Tablet\r
Bilanext M 20mg/10mg Tablet\r
Brinzodoc 1% Eye Drop\r
Broncare 1.5mg/5ml/4mg/5ml Syrup\r
Bladospas Tablet\r
Batrafen 1% Cream\r
Bimaday Eye Drop\r
Betaford 8mg Tablet\r
Biorex Syrup\r
Bilaxta M 20mg/10mg Tablet\r
Biodens Hair Lotion\r
Biofen 120mg Tablet\r
Biomont L 5mg/10mg Tablet\r
Bagnor Tablet\r
Bisobis H 5mg/6.25mg Tablet\r
Betablu 16mg Tablet\r
Barkeit Tablet\r
Betatine 16 Tablet\r
Bigfun Gold 10mg/30mg Tablet\r
Biomyf 500 Tablet\r
Baralgan D 40mg Injection\r
Belclin A Gel\r
Bioliv 300mg Tablet\r
Betazine 40mg/10mg Capsule\r
Benzonac Gel\r
Betapax Tablet\r
Betsone 4mg/ml Injection\r
Bellywell-M Tablet\r
Bixtiv M 20mg/10mg Tablet\r
Benidin M 4mg/25mg Tablet SR\r
Biotop 40mg Tablet\r
Bambudil 10 Tablet\r
Bevetex 100mg Injection\r
Bloc T 250mg/250mg Tablet\r
Brinzemic-B Eye Drop\r
Betalyst F 40mg/10mg Capsule SR\r
Betgenta-Z Cream\r
Bromosal Syrup\r
Broxol-D Syrup\r
Breethe L 5mg/10mg Tablet\r
Bromogen 2.5mg Tablet\r
Betabloc 10mg Tablet\r
Brimed 0.2% Eye Drop\r
Bio AZ 500mg Tablet\r
Bepomac Tablet\r
Be-Flame Gel\r
Bingo Wax Ear Drop\r
Betanex Lotion\r
Bymet 500mg Tablet\r
Benakof BS Syrup\r
Barohexy 2mg Tablet\r
Biotram Plus 325 mg/37.5 mg Tablet\r
Bromsal Syrup\r
Baclin 10mg Tablet\r
Biocart Tablet\r
Bepomax 1.5% Eye Drop\r
Bitatel M 40mg/50mg Tablet\r
Bionase 10000IU Injection\r
Betahist 8mg Tablet\r
Bayumont LC 5mg/10mg Tablet\r
Biocort 6mg Tablet\r
Bdparib 300 Tablet\r
Blocid 20mg Tablet\r
Bistin 16mg Tablet\r
Brivee 50mg Tablet\r
Bestflow-D Tablet\r
Billasi 20mg Tablet\r
Brimosoft-T Eye Drop\r
Bracken-NTM Tablet\r
Baclesta 10mg Tablet\r
Brovis-D Syrup Sugar Free\r
Benipack 4 Tablet\r
Beta H 16mg Tablet\r
Brent LS Eye Drop\r
Betazox 24mg Tablet\r
Bisoford 5mg Tablet\r
Burex Plus Syrup\r
Brimosoft Eye Drop\r
Bigflam Tablet\r
Bdron 500 Tablet\r
Betnevin 4mg Injection\r
Bisocar 2.5mg Tablet\r
Bonitar 400 Tablet\r
Bingo DX Syrup\r
Brugesicp 400 mg/325 mg Tablet\r
Belfexin 180mg Tablet\r
Bigtel 40mg Tablet\r
Belcof Syrup\r
Belly Oral Drops\r
Breez 20mg/10mg Tablet\r
Bronko Plus 2mg/100mg Tablet\r
Betmet 4mg Tablet\r
Bet 16mg Tablet\r
Bell 16mg Tablet\r
Barb 20mg Tablet\r
Biopan-Dsr Tablet\r
Bortecad 2mg Injection\r
Bioduta 0.5mg Tablet\r
Broncho D Syrup\r
Briflam Tablet\r
Butabrom Syrup\r
Bepan 40 Tablet\r
Bestor FN 10 Tablet\r
Bisomax 5 Tablet\r
Bromifax Eye Drop\r
Bromica Eye Drop\r
Brethex Syrup\r
Betahistol  16mg Tablet\r
Bouquet M Tablet\r
Baclodol 10mg Tablet\r
Biodol 50mg/325mg Tablet\r
Brom Eye Drop\r
Brivatop 50 Tablet\r
Bisoday 2.5mg Tablet\r
Bruflam 400mg/600mg Tablet\r
Be Slon 0.5mg Tablet\r
Boto Genie 50IU Injection\r
Brozy-D Syrup Sugar Free\r
Bue Touch 10mg Patch\r
Btcom Eye Drop\r
Baromon LC Tablet\r
Bupine 0.3mg Injection\r
Bio MMF 500mg Tablet\r
Bionim Tablet\r
Britivin Eye Drop\r
Bam NT 400mg/10mg Tablet\r
Bioclin SG Dental Gel\r
Bipaz 40mg Injection\r
Biodic-P Tablet\r
Bronkonat 100mcg Inhaler\r
Benexa 4mg Tablet\r
Bet Salic 6 Ointment\r
Biorab D 30mg/20mg Capsule SR\r
Benzoflam Gel\r
Boomit D 10mg/30mg Tablet\r
Betagan 0.5% Liquifilm\r
B Sure 16mg Tablet\r
Bilamax 20mg Tablet\r
Baclesta OD 20mg Tablet\r
Beap 100 mg/650 mg Tablet\r
Britorva 10mg Tablet\r
Belrin-LM 5mg/10mg Tablet\r
Bronkolyte DX Syrup\r
Biosone 100mg Injection\r
B-Easy 5mg/10mg Tablet\r
Betacon 0.5mg Tablet\r
Bintac 150mg Tablet\r
Biodexone 4 Tablet\r
Bardep 20mg Tablet\r
Betarex Tablet\r
Balista M 20mg/10mg Tablet\r
Bisodix 2.5 Tablet\r
Biomol 20mg Tablet\r
Bestopas 20mg/325mg Tablet\r
Biozac 6mg Tablet\r
Bisonex 5mg Tablet\r
Betpure 16 Tablet\r
Betapill 10mg Tablet\r
Bilaxta 20mg Tablet\r
Bristol 50mg Tablet\r
Bupicain 5mg Injection\r
Bilmegh 20mg Tablet\r
Bilmegh M 20mg/10mg Tablet\r
Betagold OD 48mg Tablet SR\r
Bentamin AP Syrup\r
Bhist 16mg Tablet\r
Betamil M Cream\r
Broncoff Syrup\r
Blisto 2 Tablet\r
Bilavel Tablet\r
Bilawin-M Tablet\r
BFN Eye Drop\r
Buxstat 40mg Tablet\r
Benzopin 0.5mg Tablet\r
Bronchosolvin Syrup\r
Becmet CG Cream\r
Butalin 50mg/500mg Tablet\r
Biodib M 15mg/500mg Tablet\r
B Citam Tablet\r
Betavue 16mg Tablet\r
Bepotime Eye Drop\r
Besoloc 5mg Tablet\r
Biocin 500mg Injection\r
Brodex G Syrup\r
Brocet D Syrup\r
Brivissa 50 Tablet\r
Baclomind 10 Tablet\r
Beetrip 10mg Tablet\r
Brotim Eye Drop\r
Blucob NT 75mg/10mg Tablet\r
Bilkwik M Tablet\r
Betalar S 0.5mg Tablet\r
Biozine 10mg Tablet\r
Belycool Oral Gel\r
Bestnac Gel\r
BP-Loride Tablet\r
Biodronate 30mg Injection\r
BONDRONAT 50 MG TABLET\r
Baxof Syrup\r
Baclonol 10mg Tablet\r
Betagrain 40mg Capsule TR\r
Biobil 20mg Tablet\r
Bioza 6mg Tablet\r
Blue Beam Injection\r
Bison 50mg Capsule\r
Bacloheal 10mg Tablet\r
Back 10mg Tablet\r
Bepan-DSR Capsule\r
Brivetam 50 Tablet\r
Bayros 5mg Tablet\r
Betagem 20mg Tablet\r
Biocart MSM Tablet\r
Bgest 200mg Tablet SR\r
Betapam Lite 0.125mg/20mg Tablet\r
Beta Bloc 5mg/50mg Tablet\r
Betarax 0.5mg Tablet\r
Biovib 5mg Tablet\r
Bimadoc Eye Drop\r
Bortrac 2 Injection\r
Bp Free 40mg Tablet\r
Betagee 4mg Injection\r
Benisto 8mg Tablet\r
Busarlin 0.5mg Injection\r
Bisoron 2.5mg Tablet\r
Bexam 5mg Tablet\r
Betasag 20mg Tablet\r
Billacare 20mg Tablet\r
Benket 10mg Tablet\r
Bitod Eye Drop\r
Bilbay 20mg Tablet\r
Breakuf Syrup\r
Beta N Eye/Ear Drops\r
Benidin Trio Tablet\r
Blazextin DSR 30mg/40mg Capsule\r
Bestine 16mg Tablet\r
Buflam MTS Tablet\r
Betalic Cream\r
Beclom 50mg Tablet\r
Biopan 40 Tablet\r
Bilanext 20mg Tablet\r
Blomig 10mg Tablet\r
Biocib-P Tablet\r
Benol 50mg Tablet\r
BREN 400MG TABLET\r
Bisbloc 2.5 Tablet\r
Beedan 50mg Tablet\r
Bupitroy 0.5% Injection\r
Brocin Syrup\r
Betin 16mg Tablet\r
Bisopil 5.0 Tablet\r
Bioex Gel\r
B Fine OD 20mg/20mg/5mg Tablet\r
Belpan 40mg Tablet\r
Betnecip 4mg/ml Injection\r
Biotor EZ 10mg/10mg Tablet\r
Biosoliv 300mg Tablet\r
Be Sat Plus 0.5mg/10mg Tablet\r
Bisalatin 20mg Tablet\r
Brimed T Eye Drop\r
Bepamol 500mg Caplet\r
Bz 500 Tablet\r
Benzopam 5mg Tablet\r
Belmoz 0.1% Cream\r
Bigtel AM 40mg/5mg Tablet\r
Bgt 100 mg/2.5 mg/8 mg Expectorant\r
Briza D 30mg/20mg Capsule SR\r
Breathezy 4 Chewable Tablet\r
Bevazza Injection\r
Bectogen-D Eye/Ear Drops\r
Brogikoff Syrup\r
Bricanyl 5mg Tablet\r
Bethcol Tablet\r
Biofylin 250mg Injection\r
Bkdol Tablet\r
Biograin 10mg Tablet\r
Baztop 2mg Injection\r
Benzo Beta Tablet\r
Butacin MR Tablet\r
Betaday 10mg Tablet\r
Biodral 20 Tablet\r
Bkosa-F Tablet\r
Betasalic S Ointment\r
Bluesolone 5mg Tablet\r
Benformin 2.5 mg/400 mg Tablet\r
Brustin 400 mg/325 mg Tablet\r
Btuss D Syrup\r
Bphlo S 8mg Tablet\r
Brick 500mg/25mg/5mg Tablet\r
Benicort N Eye/Ear Drops\r
BE 20mg Tablet\r
Betaron 0.5mg Tablet\r
Betanij 0.5mg Tablet\r
Biocid 20mg Capsule\r
Bestocid Syrup\r
Betmet 4mg/ml Injection\r
Breemol-Plus Eye Drop\r
Beaucox 90mg Tablet\r
Bestin 16 Tablet\r
Bell Mfc Eye Drop\r
Bitvin-F 10mg/1mg Tablet\r
Bosenlee 62.5 Tablet\r
Betsalic Lotion\r
Bell Zolamide 250mg Tablet\r
Bisamlo 7.5 Tablet\r
Bromza Eye Drop\r
Bandhan 0.03mg/0.15mg Tablet\r
Biocetamol 100mg/ml Drop\r
Bazince 500mg Tablet\r
Benzol 400mg Tablet\r
Bruace 400 mg/325 mg Tablet\r
Biotus-CS Syrup\r
Bose 0.3mg Tablet\r
Betasin 16mg Tablet\r
Britorva CV 10mg/75mg Capsule\r
Benidin CH 4mg/12.5mg Tablet\r
Bilbil 20 Tablet\r
Benibuz 4 Tablet\r
Bisveda 5mg Tablet\r
Bayumont FX 10mg/120mg Tablet\r
Bortezom 2mg Injection\r
Bb Cort 6mg Tablet\r
Brix 250mg Suspension\r
Betacent 16mg Tablet\r
Biocold Plus Tablet\r
Boxital 300mg Tablet\r
Bam NP Plus 75mg/10mg/1500mcg Tablet\r
Bimet Tablet\r
Benzydol P 5mg Tablet\r
Betaspin 24mg Tablet\r
Biodrot M 80mg/250mg Tablet\r
Biscor-SA Tablet\r
Bytey Total 60mg/15mg/500mg Tablet SR\r
Bromifen Eye Drop\r
Bio-Mp 4 Tablet\r
BL Hist 20mg Tablet\r
Bileace 300mg Tablet\r
Betasalic MF Ointment\r
Bac 10mg Tablet\r
B Joy Plus 30mg/20mg Capsule\r
Belpan D 10mg/40mg Tablet\r
Blofen MR Tablet\r
Biovast 10 Tablet\r
Bdcyclo Tablet\r
Biopar 10mg/325mg Tablet\r
Balagin 0.25mg/10mg/250mg Tablet\r
Baclofit 10mg Tablet\r
Biopank 212.5mg Tablet\r
Bcort 6mg Tablet\r
Burpex Capsule\r
Bilbil-M Tablet\r
Biolactin Plus Syrup\r
Buscalm 5mg Tablet\r
Bronex DM Syrup\r
Briscof DM Syrup\r
Baclowave-XR 20 Capsule\r
B.P Care 50mg Tablet\r
Bromocin Eye Drop\r
Bloc C 10mg Tablet\r
Bronki-D Syrup Sugar Free\r
Brocodex 50 mg/1.25 mg/4 mg Syrup\r
Bronex Plus Syrup\r
Betagrain F 40mg/10mg Tablet\r
Brumol Kid  100 mg/125 mg Tablet\r
Betan 0.5mg Tablet\r
Betago 16mg Tablet\r
Bethanax 25mg Tablet\r
Benclear A Gel\r
Banocide Pead 50mg Syrup\r
Bupivac Heavy Injection\r
Borox 5mg Tablet\r
Benitor T Tablet\r
Biocure 2mg Injection\r
Bactum 250mg Tablet\r
Bitkof DM Syrup\r
Biotenly M 500mg/20mg Tablet\r
Bibonase FX Tablet\r
Bufatas IV Injection\r
B.P.Norm 50mg Tablet\r
Bodyzox-Fort Tablet\r
Betamil N Cream\r
Bortiad 2mg Injection\r
Biosulin R 40IU Injection\r
Bros Tablet\r
Biogran Forte 10mg Tablet\r
Bouquet Tablet\r
Biopyrin 650 Tablet\r
BE Relax 0.25mg Tablet\r
Biopas 10mg/250mg Tablet\r
Betavent C Cream\r
Breaze-FX Tablet\r
Betahart 16 Tablet\r
Belustine 40 Capsule\r
Biochol 300mg Tablet\r
Biomag D 50mg/10mg Tablet\r
Betasal Lotion\r
Biryth 150 Tablet\r
Barcold P Tablet\r
Btclot Tablet\r
Belrid 25mg Tablet\r
Bonronic 150mg Tablet\r
Bye Cold Tablet\r
Bosutris 400 Tablet\r
Betsalic Ointment\r
Betmiga 25mg Tablet\r
Brikdol-MF Syrup Mango\r
Beniroz 4mg Tablet\r
Bisoday AM 5mg/5mg Tablet\r
Bonework Tablet\r
Biofil 100mg Tablet\r
Bestova 50 Capsule\r
Biostan D Tablet\r
Biodase-SP Tablet\r
Bevarest 100mg Injection\r
Biopurin 50mg Tablet\r
Bonjofit Tablet\r
Besone 5mg/5ml Syrup\r
Bayurab 20 Tablet\r
Berycof Syrup\r
Betalight 16 Tablet\r
Betanex Cream\r
Benzosed 1mg Injection\r
Banocof D Syrup\r
Bestradiol 2mg Tablet\r
Bic 50mg Tablet\r
Bisoline 2.5 Tablet\r
Bypain-S10 Tablet\r
Bisomax AM 5mg/5mg Tablet\r
Brimonid Eye Drop\r
Breemax F Inhaler\r
Brodil DM Syrup\r
Bioxib-TH Tablet\r
Bilestar 300mg Tablet\r
Breetel 40 Tablet\r
Benipack T 4mg/40mg Tablet\r
Bytey M 60mg/500mg Tablet SR\r
Biplatt A 75mg/75mg Capsule\r
B-Straight 16mg Tablet\r
Betkal Injection\r
Biomet G 1mg/500mg Tablet\r
Bleocin Injection\r
Bonmix Softgel Capsule\r
Bell Pino Atrin Eye Drop\r
Baclotop 10 Tablet\r
Bettor Plus Tablet\r
Bilasbin 20mg Tablet\r
Belthro-LB Tablet\r
Brimorx Eye Drop\r
Bquit 0.5 Tablet\r
Bleochem 15IU Injection\r
Blowcid D 30mg/20mg Capsule\r
Broncholyn Syrup\r
B-DOX 10mg/10mg Tablet\r
Biozole 20mg Capsule\r
Baralgan DM 80mg/250mg Tablet\r
Boze 10mg Tablet\r
Buspinet 10mg Tablet\r
Betalin 16mg Tablet\r
Bio Cal-D 1000mg/200IU Tablet\r
Bsox Gel\r
Bioten 10 Tablet\r
Biopant D Tablet\r
Biocam 20mg Tablet\r
Broxino-DX Syrup Sugar Free\r
Brinim-P Tablet\r
Bronkolast L Tablet\r
Bone C Fos 35mg Tablet\r
BP Tel H 40 mg/12.5 mg Tablet\r
Betacortril 0.5mg Tablet\r
Biosar 10mg/1mg Tablet\r
Bruceta Forte Tablet\r
Bitatel 40mg Tablet\r
Biomet PG 1mg/500mg/15mg Tablet\r
Betawin N Eye/Ear Drops\r
Bistadin 20mg Tablet\r
Benfit M 500mg/600mg Tablet SR\r
Betsalic S Lotion\r
Bond 4mg Tablet\r
Bmont 10mg/10mg Tablet\r
Briteova 5 Tablet\r
Bonzil 10mg Tablet\r
Bilastibel 20mg Tablet\r
Bisect 10mg/5mg Tablet\r
Bromflam Eye Drop\r
Bil M 20mg/10mg Tablet\r
Biziron 10mg Tablet\r
Betadip 0.1% Cream\r
Bionac Forte Tablet\r
Bepobesil 1.5% Eye Drop\r
Benipel 8mg Tablet\r
Beetair 10mg Tablet\r
Britel 40mg Tablet\r
Bphlo DS 8mg/0.5mg Capsule\r
Blobenz 5mg Tablet\r
Bello 20mg Tablet\r
Bmont-L Tablet\r
Borteshil 2mg Injection\r
Brutika 90 Tablet\r
Bilenta 300 Tablet\r
Borox A 5mg/60mg Tablet\r
Bosenat 62.5 Tablet\r
Betarich 24 Tablet\r
Bunase 200mcg Rotacap\r
Bitglim M 1mg/500mg Tablet\r
Baxmune 500mg Tablet\r
Broxine Syrup\r
Biofex 180mg Tablet\r
Benidoc 8 Tablet\r
Buspidac 10mg Tablet\r
Bptel CT 40mg/12.5mg Tablet\r
Beatsart 40 Tablet\r
Bludan 4mg Tablet MD\r
Buflam Plus Tablet\r
Breathkast-BL Tablet\r
Brutex G 100 mg/2.5 mg/8 mg Syrup\r
Benacof Cold Tablet\r
Bronset DX Syrup\r
Bardep-TS Tablet\r
Butacortindon 50 mg/325 mg Tablet\r
Baczin 10mg Tablet\r
Bitatel CH Tablet\r
Benakof Liquid\r
Buxo 40 Tablet\r
Betjec 0.5mg Tablet\r
Benol AM 5 mg/50 mg Tablet\r
Biodipin AT 5 mg/50 mg Tablet\r
Bisotril 2.5mg Tablet\r
Betine 16mg Tablet\r
Biopose 5mg Tablet\r
Benicard 4mg Tablet\r
Biocib 120mg Tablet\r
Breath DX Syrup\r
Bpc 5mg Tablet\r
Buffet-DXR 20mg/40mg Capsule\r
Benistar 4 Tablet\r
Blumeth 4mg Tablet\r
Bupozen 150 Tablet SR\r
Bestilo Plus 0.5mg/10mg Tablet\r
Bantop 40mg Tablet\r
Brilcure 90mg Tablet\r
Biodil P 50mg/500mg Tablet\r
Broncordil Plus Syrup\r
Bilaget M Tablet\r
BackUp 300 SR Capsule\r
Beforab 20mg Tablet\r
Brox-AX Syrup Sugar Free\r
Biomet GP 2mg/500mg Tablet SR\r
Bello D 30mg/20mg Capsule\r
Bisalto-M Tablet\r
BESQUIL 0.5MG TABLET\r
Brestozol Tablet\r
Buc Syrup\r
Bortemib 2 Injection\r
Brosan D Syrup\r
Bioxib 90 Tablet\r
Bivalex Plus 0.5mg/10mg Tablet\r
Barbinal 60mg Tablet\r
Bitmet AM 5mg/50mg Tablet\r
Bendinex 8mg Tablet\r
Betaeno Eye/Ear Drops\r
Bestova L 2.5mg Tablet\r
Bit 300mg Tablet\r
Butacin D 50mg/500mg Tablet\r
Blogan 20mg/500mg Tablet\r
Bestin Eye Drop\r
B Tec 50mg Injection\r
Bonimet 6mg Injection\r
Benidip 4mg Tablet\r
Betaday 4mg/ml Injection\r
Bintac D 10 mg/150 mg Tablet\r
Baclofast 10mg Tablet\r
Biotel-H 40mg/12.5mg Tablet\r
Biscort 6 Tablet\r
Bisowin 2.5 Tablet\r
Bala GP 300mg/500mcg Tablet\r
Ban Cold 5mg/325mg/5mg Tablet\r
Brimochek T Eye Drop\r
Brofeb 40mg Tablet\r
Bolt NT 400mg/10mg Tablet\r
Bisolor AM 5mg/5mg Tablet\r
Brotex-G Syrup\r
Bedryl 75mg Soft Gelatin Capsule\r
Bilargy 20mg Tablet\r
Betaken 0.5mg Tablet\r
Biqol Mouth Wash\r
Bronkoril Plus Syrup\r
B Plus Injection\r
Bilasoft Tablet\r
Briopan 40 Tablet\r
Bloket MF 500mg/250mg Tablet\r
Bloket 500mg Tablet\r
Beucet M 5mg/10mg Tablet\r
Beta-L Tablet\r
Betnof Tablet\r
Brivalyst 50mg Tablet\r
Bolanz Plus 20mg/5mg Tablet\r
Biomon 5mg Tablet\r
B Flame 400mg/325mg Tablet\r
Bdbrut Capsule\r
Brox-CZ Tablet\r
Brecita 50 Tablet\r
Bell Histine 8mg Tablet\r
Becarab D 30mg/20mg Capsule SR\r
Betaphil Plus Syrup\r
Bolofen 10mg Tablet XL\r
Beetal 3mg Tablet\r
Bambet 10mg Tablet\r
Bonspark Injection\r
Bisalto 20mg Tablet\r
Biokof D Syrup\r
Brofydrin Plus 400mg/100mg Tablet\r
Big Dvr 2.5mg Tablet\r
Biopenta 40mg Tablet\r
Baclovin 10mg Tablet\r
Blupan D 30mg/40mg Capsule SR\r
Blazextin 40mg Tablet\r
Biolos H 50mg/12.5mg Tablet\r
Bio Anxit CZ 0.25mg/10mg Tablet\r
Bilahasta M 20mg/10mg Tablet\r
Bropan-D 10mg/40mg Tablet\r
Bendrot-M Tablet\r
Bdsure 22.5mg Injection\r
Bio Flexic Tablet\r
Benim P 100mg/500mg Tablet\r
Bosuvi 100mg Tablet\r
Bolodol Plus Tablet\r
Biozol 10mg Tablet\r
Blowcid 20mg Tablet\r
Byetta 10mcg Pen\r
Benipath 4 Tablet\r
Biocarb 200mg Tablet\r
Bejoy 8mg Tablet\r
Biomorn Tablet\r
Bio Act 10mg Tablet\r
Bentova 10mg Tablet\r
Beon 2mg Syrup\r
Bromotin 2.5mg Tablet\r
Benidep 4 Tablet\r
Bepone-DSR Capsule\r
Bql 10mg Tablet\r
Buldef 6 Tablet\r
Bitatel AM 40mg/5mg Tablet\r
BL Hist M 20mg/10mg Tablet\r
Betabiotic L Eye/Ear Drops\r
Bronil 2mg/100mg Tablet\r
Bizole 20mg Tablet\r
B Colex Injection\r
Bilecure 300mg Tablet\r
Blucyp T Syrup\r
Betanase 5mg Tablet\r
Bigvin-FC Injection\r
Bricarex 100 mg/2.5 mg Tablet\r
Belrin-D Tablet\r
Bacon 10mg Tablet\r
Brintod 0.2% Eye Drop\r
Biguaid 500mg Tablet SR\r
Betapax M 0.25mg/10mg Tablet\r
Baptar-N Tablet\r
Boldcof DX Syrup\r
Baclan 10mg Tablet\r
Betorist 16mg Tablet\r
Betamax 4mg Injection\r
BD Cort 6mg Tablet\r
Beninorm Trio 4mg/40mg/12.5mg Tablet\r
Bycold 500mg/25mg/4mg Tablet\r
Belosix 40mg Tablet\r
Biomac 20mg Tablet\r
Bemol P 50mg/500mg Tablet\r
Bptel 40mg Tablet\r
Beclozen 10mg Tablet\r
B-Bloc 50mg Tablet\r
Bilanec 20 Tablet\r
Bonepex-D Tablet\r
Blomig P 10 mg/5 mg/325 mg Tablet\r
Bufex Plus 400 mg/500 mg Tablet\r
Bimto Eye Drop\r
Britel H 40mg/12.5mg Tablet\r
Bupizuva 2.5mg Injection\r
Bevicet 50mg Tablet\r
Bilagen 20mg Tablet\r
Betni Pink 0.5mg Tablet\r
Bestonim P 100mg/500mg Tablet\r
Bencold P Tablet\r
BP 600000IU Injection\r
Betawin M Tablet\r
Bonkast-L Tablet\r
Bisolol H 5mg/6.25mg Tablet\r
Biodic 75 mg/15 mg Tablet\r
Betasalic ES Cream\r
Beta Good 16mg Tablet\r
Betasole Fort  1mg Tablet\r
Beematol Eye Drop\r
Biostat MF  Tablet\r
Bedoxin 10mg/10mg Tablet\r
B-Cet M 5mg/10mg Tablet\r
Betaviv 16 Tablet\r
Bilkwik Tablet\r
Bupifix-H Injection\r
Benzaday 4mg Tablet\r
Betni White 0.5mg Tablet\r
Beatsart AM 40mg/5mg Tablet\r
Bam GM 300mg/500mcg Tablet\r
B LM 5mg/10mg Tablet\r
Brotuxx DX Syrup\r
Betagesic 650mg Tablet\r
Bigunyl 5mg/800mg Tablet\r
Betagem 40mg Capsule TR\r
Brinon 4mg Tablet\r
Bypain Tablet\r
Benzolam 0.25mg Tablet\r
Bludec 50mg Injection\r
Bentilide 100mg Tablet\r
Beniduce CH 4mg/12.5mg Tablet\r
Besilent Syrup\r
Bemetil 5mg Tablet\r
Betasop-S Tablet\r
Beetair L 5mg/10mg Tablet\r
Blukast LC 5mg/10mg Tablet\r
Barozac 10mg Capsule\r
Bphlo D 0.4mg/0.5mg Capsule SR\r
Besicor-C 5 Tablet\r
BMC Eye Drop\r
Biotol 150mg Tablet\r
Brumed Syrup\r
Boligra-HZ 25 Tablet\r
B-Gesic SP Tablet\r
Benzoclin Mouth Wash Mint\r
Biosr-D Tablet\r
Bonzela Oromucosal Ointment Dental Gel\r
Bestonim 100mg Tablet\r
Bio-Norline Injection\r
Bestfex 180 Tablet\r
Bromez 20mg Capsule\r
Budevin F 6mcg/100mcg Inhaler\r
Benisure 4mg Tablet\r
Bpcure Tablet\r
Brimochek Eye Drop\r
Bionase MF 5 mg/500 mg Tablet\r
Bolate 50mg Injection\r
Brimogen T Eye Drop\r
Bizo 20mg Tablet\r
Bigflur G Eye Drop\r
Bilhist 20 Tablet\r
Brunil-D Capsule\r
Betalar 0.5mg Tablet\r
Bupep 150mg Tablet SR\r
Bisopil H 5 Tablet\r
Brozine D Syrup\r
Bezit 250mg Tablet\r
Bilocid 300 Tablet\r
Blazi 500mg Tablet\r
Bilahasta 20mg Tablet\r
Bextro Syrup\r
Bdocin 500mg Capsule\r
Betanat 4mg Injection\r
Bronq DM Syrup\r
Belrin-LZ 5mg Tablet\r
Biolev 5mg Tablet\r
Biolone 16mg Tablet\r
Brethmol 4mg Tablet\r
Benacof 25mg Soft Gelatin Capsule\r
Bexon 40mg Tablet\r
Bookey Plus 10mg/10mg/2.5mg Tablet\r
Bactirest M Cream\r
Bronkasma-Kid Syrup\r
Broxo L 5mg/60mg Tablet\r
Bioside 100mg Injection\r
Betartigo 16 Tablet\r
Big Scoop Syrup\r
Bewith 5mg/10mg Tablet\r
Bronchofit Suspension\r
Biosev C 800mg Tablet\r
Bioformin Plus 80 mg/500 mg Tablet\r
Brivafix 50 Tablet\r
Bini Plus 4mg Tablet\r
Bepoday Eye Drop\r
Biobeta 16 Tablet\r
Betavest 8mg Tablet\r
Boromet Dental Gel\r
Brosuv 10mg Tablet\r
Bi Beta 2.5mg Tablet\r
Beuvolt 50mg Tablet\r
Bioryl-DP Tablet\r
Bilargy M 20mg/10mg Tablet\r
Bleotex 15IU Injection\r
Bidopal 500mg Tablet\r
Bioglim MV 2mg/500mg/0.2mg Tablet\r
Bizo D 10mg/20mg Tablet\r
Biocard AT 5mg/50mg Tablet\r
Betsalic Z Ointment\r
BK Rab 20mg Tablet\r
Borox L Tablet\r
Bestzole 40mg Tablet\r
Bocet-BD 150mg/5mg Tablet\r
Bio Pen 40mg Injection\r
Becmet S Cream\r
Bpcure-H Tablet\r
Bigdase DP Tablet\r
Belgest 200mg Soft Gelatin Capsule\r
Benacof Tablet\r
Buspitor 15mg Tablet\r
Betastar 16mg Tablet\r
Betalon 4mg Injection\r
Benamont M 5mg/10mg Tablet\r
Big PM 250mg/325mg Tablet\r
Benatin 300mg/500mcg Tablet\r
Barbitoin 30 mg/100 mg Tablet\r
B Kalm 0.50mg Tablet\r
Brexpan 40 Tablet\r
Blusom 40mg Tablet\r
Bd Letro 2.5mg Tablet\r
Bamlo 5mg Tablet\r
Browin-TG Expectorant\r
Blc A 5mg/60mg Tablet\r
Buloc 0.5% Injection\r
Bedoxin F Tablet\r
Biodep 20mg Tablet\r
Btrol-TR 40 Tablet\r
Betasoft 16mg Tablet\r
Betzee S Cream\r
Betazit 16 Tablet\r
Betalive 24mg Tablet\r
Brofist LM 10mg/5mg/200mg Tablet SR\r
Brecold 5mg/325mg/5mg Tablet\r
Bencomet Fort 5mg/500mg Tablet\r
Benidip T 4mg/40mg Tablet\r
Betabolin 25 Injection\r
Biobin 1000mg Injection\r
Bucelon 2 Tablet\r
Bisobar 2.5mg Tablet\r
Beninorm CH 4mg/12.5mg Tablet\r
Bydefq 6mg Tablet\r
Barozyme Liquid\r
Bipivac 5mg Injection\r
Biorid 25 Tablet\r
Biomef TX Tablet\r
BP Free AMH 40mg/5mg/12.5mg Tablet\r
Bronkolyte DC Syrup\r
Bencomide 5mg Tablet\r
Bdnab 100mg Injection\r
Biofex M 10mg/120mg Tablet\r
Brispan 40 Tablet\r
Betanex G Cream\r
Brex Syrup\r
Blurest 20mg/20mg/2.5mg Tablet\r
Bigtel H 40mg/12.5mg Tablet\r
Beslzine-M Tablet\r
Bilazyx M 20mg/10mg Tablet\r
Benzorepa 1mg Tablet\r
Brox-P Syrup Sugar Free\r
Betacalm 10mg/10mg/2.5mg Tablet\r
Bilavist-M Tablet\r
Bivasave 250mg Injection\r
Brimoron 0.2% Eye Drop\r
Bicarcid 270mg Tablet\r
Britel AM 40mg/5mg Tablet\r
Betam NC Cream\r
Benetus D Syrup\r
Bilaget Tablet\r
Biophenox 50mg Injection\r
Brozex 500 Tablet\r
Bitcin 500mg Injection\r
Bandrafos Tablet\r
Bellicip Syrup\r
Brezatel CT 40mg/12.5mg Tablet\r
Brugin Tablet\r
Biodrot 80mg Tablet\r
Bioron D 50mg/10mg Tablet\r
Betab-DSR Capsule\r
Betamont FX 10mg/120mg Tablet\r
Barohist 16 Tablet\r
Betzet-LM 5mg/10mg Tablet\r
Belrest 10mg/1mg Tablet\r
Biovent-LC Syrup\r
Bromol 250mg Syrup\r
Brisdol Plus 37.5mg/325mg Tablet\r
Breakfree 10mg/10mg/2.5mg Tablet\r
Baclomac 10mg Tablet\r
Biores-VL Tablet\r
Bilimento Tablet\r
Brelet 2.5mg Tablet\r
Bigtin 300mg/500mcg Tablet\r
Bronkonil Expectorant\r
Betapan 40mg Tablet\r
Bicogone 5mg Tablet\r
Brizol 10mg Tablet\r
Biladoz M 20mg/10mg Tablet\r
Bilaska 2.5mg Syrup\r
Bzynice Mouth Wash\r
Biogab NT 75mg/10mg Tablet\r
Betarx-OC Ear Drop\r
B Cet 10mg Tablet\r
Bevacizab Injection\r
Baclolyf 10 Tablet\r
Betagly 1mg Tablet\r
Bacirab-D Capsule SR\r
Bupicain Heavy 80mg Injection\r
Budevin F 6mcg/200mcg Divicap\r
Brosur Eye Drop\r
Beten 50mg Tablet\r
Bezole 20mg Tablet\r
Bileoxy 300 Tablet\r
Betapen 0.5mg Tablet\r
Bludol 50mg/325mg Tablet\r
Betawic 25 Tablet\r
Branefit NT 75mg/10mg/1500mcg Tablet\r
Bilwar M 20mg/10mg Tablet\r
Bolixtat 40mg Tablet\r
Brokam 100 mg/2.5 mg/8 mg Syrup\r
Broflam 0.09% Eye Drop\r
B Trax 1000mg Injection\r
Beta SP 4mg Injection\r
Blastofen 20mg Tablet\r
Biodyle TP Eye Drop\r
B P Norm AT 5mg/50mg Tablet\r
Bilosar 50 mg/6.25 mg Tablet\r
Bistropan-DSR Capsule\r
Bio CC 5mg/325mg/10mg Tablet\r
Biodyle C 1% Eye Drop\r
Balamin G Tablet\r
Brepenta 40mg Tablet\r
Bluspas MF 80mg/250mg Tablet\r
Breetel AM Tablet\r
Bupifix 0.5% Injection\r
Biopyrin Infusion\r
Bb Gest 100mg Injection\r
Bammon 10 mg/10 mg Tablet\r
Buson 5mg Tablet\r
Brozole 20mg Tablet\r
Bract 400mg Tablet\r
Biovilda M 500mg/50mg Tablet\r
Bludex Syrup\r
Bisosol 5mg Tablet\r
Brimofine Eye Drop\r
Banalgin 20mg/325mg Tablet\r
Benibuz-TM Tablet\r
Biomac-D 10mg/20mg Capsule\r
Bantram Tablet\r
Betlan 16mg Tablet\r
Brethex-DM Syrup\r
Baselide 100mg/500mg Tablet\r
Blupan 40mg Tablet\r
Bekoff-DX Syrup Sugar Free\r
Britvog 0.2mg Tablet\r
Bisowin-H Tablet\r
Broncocet DX Tablet\r
Brucof Plus Syrup\r
Bizid M 80mg/500mg Tablet\r
Bronki Syrup Sugar Free\r
BE Mine 250mg Tablet\r
Bonebay 60mg Tablet\r
Bestophen I Tablet\r
Bromont-SR Tablet\r
Benzispot A Gel\r
Belhist 16mg Tablet\r
Breetel RM 40mg/5mg Tablet\r
Btric+DX Syrup Orange Sugar Free\r
Bentoril Syrup\r
Bpgo Trio 40mg/5mg/12.5mg Tablet\r
Bioposide 100mg Injection\r
Bluneel 10mg Tablet\r
Brimcare-T Eye Drop\r
Blown 0.5mg Tablet\r
Bentoform Dental Gel\r
Bitpan D 30mg/40mg Capsule SR\r
Blispam-Plus Tablet\r
Bisowin-AM Tablet\r
Bevocet M 5mg/10mg Tablet\r
Betawan 8 Tablet\r
Bortemap 2mg Injection\r
Benipack Trio 6.25mg Tablet\r
Bzol 20mg Capsule\r
Biotop D 30mg/40mg Capsule SR\r
Bivogrid 50mg Tablet\r
Briza 20mg Tablet\r
Bolanz RD 10mg Tablet\r
Bituzin 5mg Tablet\r
Bristan 50 Tablet\r
Bankast L Syrup\r
Benina Tablet\r
Big Nac Spas 80mg/100mg Tablet\r
Bisokem 2.5mg Tablet\r
Benzyda 0.15% Mouth Wash\r
Biocet 10mg Tablet\r
Barco 40mg Tablet\r
Betazole 20mg Capsule\r
Benyda-CT Tablet\r
Bromycodex Syrup\r
Bell Pino Atrin Eye Ointment\r
Brexic 20mg Tablet DT\r
Biobidan D 50mg/10mg Tablet\r
Bhd 8mg Tablet\r
Brispan D 10mg/40mg Tablet\r
Bio Viseon 14mg Injection\r
Biogaba 300mg/500mcg/100mg Tablet\r
Bcyp Syrup\r
Bactrocin Suspension\r
B Vest 16mg Tablet\r
Bigtriol Tablet\r
Beta Joy 40mg Tablet\r
Blecort 6 Tablet\r
Betalent 8 Tablet\r
Bruriff 400mg Tablet\r
Bestofen 400 mg/325 mg Tablet\r
Bisocar HT 2.5 mg/6.25 mg Tablet\r
Brimofinet 5 mg/1.5 mg Eye Drop\r
Biprab 40mg Tablet\r
Betadip 0.05% Lotion\r
Bilaxim 20mg Tablet\r
Benpot-DSR Capsule\r
Bronchzee D Syrup\r
Betanif Capsule SR\r
Brin 75mg Tablet\r
Betafed 16 Tablet\r
Bulide P 100mg/500mg Tablet\r
Bristan HT Tablet\r
Bioglim M 2mg/500mg Tablet\r
Basecort Cream\r
Babymol 650mg Tablet\r
Barohist P Syrup\r
Benexa CT 4mg/12.5mg Tablet\r
Blufen TH 4mg/100mg/325mg Tablet\r
Beclo Eye Drop\r
Blozam 5mg Tablet\r
Bella Kuff Syrup\r
Brimonist-TM Eye Drop\r
Benzofen Gel\r
Bupizuva Heavy 5mg Injection\r
Baygest SR 200mg Tablet\r
Baclogesic 10mg Tablet\r
Bricaline 66.65 mg/1.5 mg Syrup\r
Biturest Tablet\r
Bolt GM 300mg/500mcg Tablet\r
Bigua 500mg Tablet SR\r
Bromila DX Syrup\r
Baptar-M Tablet\r
Brmef DS Syrup\r
Briventus DX Syrup\r
Brikuff-DX Syrup\r
Bisolor 2.5mg Tablet\r
Bestodek 25mg Injection\r
Bipnolol 10mg Tablet\r
Benquil M 500mg/200mg Tablet\r
Bestcort 6 Tablet\r
Bramil 5mg Tablet\r
Bestflex-LM Tablet\r
Brutex 200mg Tablet\r
Bitasafe 24 Tablet\r
Bliz 0.25mg Tablet\r
BLATA 5MG CAPSULE\r
Belief Oral Gel\r
Bimatosoft Eye Drop\r
Bodygard Gel\r
Bioran Rapid 50mg Tablet\r
Biogest 200mg Soft Gelatin Capsule\r
Bezide 80mg/500mg Tablet\r
Bimato-T Eye Drop\r
Betron 2mg Oral Drops\r
Blunim P 100mg/325mg Tablet\r
Betamlo 5mg Tablet\r
Ben Q Met LS 1.25mg/250mg Tablet\r
Bluxo 40mg Tablet\r
Bortetor 2 Injection\r
Bis OD 2.5mg Tablet\r
Bpstar 40mg Tablet\r
B Sol Ointment\r
Blusartan 40mg Tablet\r
Bellflur Eye Drop\r
Bioglita M 15 mg/500 mg Tablet\r
Barbinol 200mg Injection\r
Betaride 16mg Tablet\r
Betastin 8mg Tablet\r
Blown EC 0.5mg/10mg Tablet\r
Benicort Oral Drops\r
Briovent Syrup\r
Bulltus-M Syrup\r
Burnil 20mg Capsule\r
Basetel 40mg Tablet\r
Biodec 50mg Injection\r
Bilatru M 20mg/10mg Tablet\r
Borzomed 3.5mg Injection\r
Bionate 50mg Injection\r
Bio RD 30mg/20mg Capsule\r
Bigmute Suspension\r
Btcof D Syrup\r
Bromf Eye Drop\r
Brimofit Eye Drop\r
Beespas Injection\r
Biocoxia TH 60mg/4mg Tablet\r
Becket 650mg Tablet\r
Burfre Capsule\r
Benorgan 5mg Syrup\r
Betalide 0.5mg Tablet\r
Biztel M 500mg/20mg Tablet\r
Beatsart-H Tablet\r
Brentap 100 Tablet\r
Borphen 60mg Tablet\r
Benipack M 4mg/50mg Tablet\r
BIBIDIP 5MG/50MG TABLET\r
Bilazed M 20mg/10mg Tablet\r
Blucort 100mg Injection\r
Beny 100mg Syrup\r
Bicalon 50mg Tablet\r
Betawok 0.5mg Tablet\r
Bestofyline 400mg Tablet\r
Becodryl Syrup\r
Bupicaine Injection\r
Biodol SP 50mg/325mg/15mg Tablet\r
Bonapet Syrup\r
Becort Oral Drops\r
Budirik 200 Capsule\r
Biohept Syrup\r
Bio Stat 100mg Injection\r
Bisulide P 100mg/325mg Tablet\r
Bionim-P 100mg/500mg Tablet\r
Bpgo H 40mg/12.5mg Tablet\r
Bilotrip M 20mg/10mg Tablet\r
Barnac Injection\r
Buta-Parecon Capsule\r
Bixith-P Tablet\r
Betavol 4mg Injection\r
Byflam 100mg/325mg Tablet\r
Befree 400mg Tablet\r
Bell Pentolate Eye Drop\r
Betzon Tablet\r
Bigatra 110mg Tablet\r
Bicogone-AM Tablet\r
Bioket LD Eye Drop\r
Biobol 50mg Injection\r
Babicetom L Injection\r
Boliflame Forte Tablet\r
Bruzol-O Capsule\r
Betal N Eye Drop\r
Bitelsar 40 Tablet\r
Bricof 66.65 mg/1.5 mg Expectorant\r
Brozole D 10mg/20mg Capsule\r
Bycet M 5mg/10mg Tablet\r
Bydene Syrup\r
Bicoba-FC 2500 Injection\r
Bendyl Expectorant\r
Biflozin 5 Tablet\r
Biogab A 300mg/10mg Tablet\r
Bastatin 10mg Tablet\r
Baclonip 25mg Tablet\r
Bronkasma LS 2mg/100mg Tablet\r
Bdolenic 4mg Injection\r
Biopenta-D 10mg/40mg Tablet\r
Bcc 5mg/2.5mg Tablet\r
Bepotosin Eye Drop\r
Betafoam Tablet\r
Burit 20mg Capsule\r
Brosan DX Syrup\r
Boxinate Tablet\r
Balanse 16mg Tablet\r
Bropan 40mg Injection\r
Benkast L 5mg/10mg Tablet\r
Bonapam 90mg Injection\r
Bravo Expectorant\r
Betaborg T 40mg/50mg Tablet\r
Bicil AZ 500mg Tablet\r
Baclotic 10mg Tablet\r
Baclardin 10 Tablet\r
Barcet 5mg Tablet\r
Bdid 500mg Tablet SR\r
Bptel AM 40mg/5mg Tablet\r
Benzomac 15mg Tablet\r
Burdy AC Tablet\r
Blazex 40mg Tablet\r
Butnor-P Tablet\r
Betaflam K Tablet\r
Brehike-LC Syrup\r
Betmol 500mg Tablet\r
Bromitine 2.5mg Tablet\r
Bemez D 10mg/20mg Capsule\r
Budefex 3mg Capsule\r
Bronfyl FM 10mg/120mg/200mg Tablet\r
Bilaxo 40mg Tablet\r
Biopara-N Tablet\r
Bofizole D 30mg/40mg Capsule SR\r
Brocold Tablet\r
Bronclean Syrup\r
Boligra-M Tablet\r
Bigpan 40mg Tablet\r
Becigard 7.5mg Tablet\r
Bylotine Tablet\r
Betorlan SR 500mg Tablet\r
Broncowin D Syrup\r
Blugest 300 Soft Gelatin Capsule\r
Bortirel Injection\r
Bpstar-AM 40mg/5mg Tablet\r
Brudase Forte 10mg Tablet\r
Bptan 40mg Tablet\r
Bdaxit 1mg Tablet\r
Biramet 500mg Tablet\r
Bio Migron 10mg/5mg/325mg Tablet\r
Benihyp 4mg Tablet\r
Bradiswift 5mg Tablet\r
Bimaton 0.03% Eye Drop\r
Bikzit 250mg Tablet\r
Betagly M 1mg/500mg Tablet\r
Bigan gm 2 mg/500 mg Tablet\r
Betaphil D Syrup\r
Bixitor 90mg Tablet\r
BP Cura 5mg/50mg Tablet\r
Bruparin 60 Injection\r
Betameth Eye/Ear Drops\r
Baximib 2mg Injection\r
Bioclock 0.25mg Tablet\r
Biomega Oral Gel\r
Bestmont-DM Tablet\r
Bromodyne Syrup\r
Blocid DM 10mg/20mg Tablet\r
Bencomet Plus 5mg/850mg Tablet\r
Bpc T Tablet\r
BITRATE 20MG TABLET\r
Biozole-D 10mg/20mg Capsule\r
Bardep-H Tablet\r
Becloase Ear Drop\r
Brofom Plus 400mg/325mg Tablet\r
Belol AM 2.5mg/25mg Tablet\r
Burfen Aq 75mg Injection\r
Benisky 4 Tablet\r
Buplus 150mg Tablet\r
Bekasin 500mg Injection\r
Beumont-LC Tablet\r
Bleegard E 250mg/250mg Tablet\r
Brimo 0.15% Eye Drop\r
Brehike 5mg/10mg Tablet\r
Bigtuss-D Syrup\r
Bezip D Tablet\r
BD-Taxel 100 Injection\r
Betavrol 16 Tablet\r
Befopan 40mg Tablet\r
Betway 16mg Tablet\r
Bro Surex Syrup\r
Bronim Plus 100mg/500mg Tablet\r
Bronkion Tablet\r
Betawin GM Eye Drop\r
Bislod-AM 5mg/5mg Tablet\r
Bamirol 10mg/10mg Tablet\r
Bageo JeFe-XT Tablet\r
Bgmont-LC Tablet\r
Bondol 5mg Tablet\r
Bap 40mg Tablet\r
Bisveda-H 10mg/6.25mg Tablet\r
Bioglita 15mg Tablet\r
Benizex-T 4mg/40mg Tablet\r
Bricawin 1.5mg Syrup\r
Benidip Trio Tablet\r
Blusartan AM 40mg/5mg Tablet\r
Belycom-PG Tablet SR\r
Bisplen 5mg Tablet\r
Bipi 40mg Tablet\r
Biclomol 50mg/500mg Tablet\r
Brexcof-DX Syrup\r
Bilos-H Tablet\r
Bac-Peace 10 Tablet\r
Biozolam Plus 0.25 mg/10 mg Tablet\r
Bogli 0.3mg Tablet\r
Beglim 1mg Tablet\r
Broxet Syrup\r
Betazide M 80mg/500mg Tablet\r
Blemol 650mg Tablet\r
Bistrorab 20mg Tablet\r
Benofine 4mg Tablet\r
Bgnac-P Tablet\r
Bitelsar 80 HS Tablet\r
Belrin 10mg Tablet\r
Benihalt 8mg Tablet\r
Bicarb Syrup\r
Bemol 2mg Tablet\r
Besoloc H Plus 5mg/12.5mg Tablet\r
Blispan 40mg Tablet\r
Boost-CEE Injection\r
Bestophen 400 mg/325 mg Tablet\r
Bio Megaflam 50 mg/10 mg Tablet\r
Bidid 500mg Tablet SR\r
Barec D 30mg/20mg Tablet\r
Beelukast-L 5mg/10mg Tablet\r
Biovilda 50mg Tablet\r
Bretolap Tablet\r
Batriz Tablet\r
Busulmax 60 Injection\r
Bardep-D 20 Tablet\r
Beecital Plus 0.5mg/10mg Tablet\r
Brisnim P 100mg/325mg Tablet\r
Benix 500mg Tablet\r
B.P Care D 5mg/50mg Tablet\r
Bozetan 125mg Tablet\r
Bestocold Drop\r
Bar Syrup\r
Bb Gest 200mg Soft Gelatin Capsule\r
Bendicop 8mg Tablet\r
Betanac 16mg Tablet\r
Bromex GT 50 mg/1.25 mg/4 mg Syrup\r
Betayu 16mg Tablet\r
Boliflame-ET 90 Tablet\r
Benkair 4 Tablet\r
Blumika 250mg Injection\r
Brotech M Eye Drop\r
Betnecip 0.5mg Tablet\r
Baz 500mg Tablet\r
Brosic 0.09% Eye Drop\r
Booncort 6mg Tablet\r
Beclindone 200 Tablet\r
Broflez Gel\r
Biofab Tablet\r
BIXORI 90MG TABLET\r
Biosev 400 Tablet\r
Benifor 4mg Tablet\r
Biobet 16mg Tablet\r
Betameth N Eye/Ear Drops\r
Babygest 200mg Capsule\r
Bstil 8mg Tablet\r
Biotam 500mg Syrup\r
Bycof-D Syrup\r
Betagesic ET 60mg/4mg Tablet\r
Bepamol N 50 mg/125 mg Syrup\r
Bestoflox CL Ear Drop\r
Betastamine 0.5mg Tablet\r
Benac 75mg Tablet\r
Bisomeg 5mg Tablet\r
Brecet M 5mg/10mg Tablet\r
Bidandip D 50mg/10mg Tablet\r
Bome 20mg Capsule\r
Bioros-T 60mg/4mg Tablet\r
Bisnorm 5mg/2.5mg Tablet\r
Bronkex Syrup\r
Betzee M Cream\r
Bencold 5mg/325mg/5mg Tablet\r
Brimonist Eye Drop\r
Bitoma Eye Drop\r
Biozaar 50mg Tablet\r
Bigcox 120mg Tablet\r
Bixitor P 60mg/325mg Tablet\r
Bi Ator 10 Tablet\r
Belycool 40mg Tablet\r
Behist 16mg Tablet\r
Brakcid D 30mg/40mg Capsule SR\r
Bicoxib 90mg Tablet\r
Beezith 500mg Tablet\r
Btcet-M Tablet\r
Blumef Spas 10mg/250mg Tablet\r
Bisomend 2.5 Tablet\r
Broteoz 2mg Injection\r
Birlotib 150 Tablet\r
Bpsartan Forte 40mg/12.5mg Tablet\r
Beniq 4mg Tablet\r
Brtasten 8mg Tablet\r
Boxamine 100mg Tablet\r
Boldnac P 50mg/325mg Tablet\r
Benzydol 5 mg/2 mg Tablet\r
Blunac SP 50mg/325mg/10mg Tablet\r
Beforab D 10mg/20mg Tablet\r
Bdpoma Capsule\r
Betagril 16mg Tablet\r
Bleena MF 500 mg/250 mg Tablet\r
Bpace 10mg Tablet\r
Bipi AH 40mg/5mg/12.5mg Tablet\r
Barlocin 500mg Tablet\r
Bixith 90 Tablet\r
Bilagee M Tablet\r
Bioril 10mg Tablet\r
Betox 8mg Tablet\r
Brezvent D Syrup\r
Bigdap 60mg Tablet\r
Biores-S Tablet\r
Bilopine 5 Tablet\r
Bestamlo M 5mg/25mg Tablet\r
Brecet 5mg Tablet\r
Biotely 40 Tablet\r
Batlor 50mg/10mg Tablet\r
Bisokaps 2.5mg Tablet\r
Becamox LP Eye Drop\r
Bemet 500mg Tablet\r
Bromesant Eye Drop\r
Binita 5mg Tablet\r
Betacurb 40mg Capsule\r
Bndp 4mg Tablet\r
Blisulide 100mg Tablet\r
Budvent 200mcg Easecaps\r
Betar 24 Tablet\r
Betran 8mg Tablet\r
Blezin 5 Tablet\r
Bplus Mont 5mg/10mg Tablet\r
Betanof Injection\r
Blentop D 30mg/40mg Capsule SR\r
Betazole PD 10mg/20mg Tablet\r
Betamig Plus 40mg/10mg Tablet\r
Besturab D 30mg/20mg Capsule\r
Bioamika 500mg Injection\r
Biosim 20mg Tablet\r
Biorubin 10mg Injection\r
Bioclot 5000IU Injection\r
Brukol 400mg/325mg Tablet\r
Bleowel 15IU Injection\r
Brespas 20mg/250mg Tablet\r
Blastoplatin 450mg Injection\r
Byetus DX Syrup\r
Benpot 40 Tablet\r
Bonmol N 100mg/325mg Tablet\r
Broncofyline 400mg Tablet\r
Barec 20mg Tablet\r
Banshel Tablet\r
Bmont FX 10mg/120mg Tablet\r
Betaxy H 8 Tablet\r
Bevaro 100mg Injection\r
Bioten M 500mg/20mg Tablet\r
Brmont L 5mg/10mg Tablet\r
Briwin 50mg Tablet\r
Betagreen 16mg Tablet\r
Betafyllin 400mg Tablet\r
Biladrive M 20mg/10mg Tablet\r
Bivamax 250mg Injection\r
Bpdin 5 Tablet\r
Brepenta-DM 10mg/40mg Tablet\r
Bentor Eye Drop\r
Blupine 5mg Tablet\r
Biohist 16mg Tablet\r
Brenkof-D Syrup\r
Blazex D 10mg/40mg Tablet\r
Betayard 16mg Tablet\r
Bancol 30mg/4mg/325mg/5mg Tablet\r
Brazo 20mg Tablet\r
Britisan Eye Drop\r
Bleocol 15IU Injection\r
Biotran-M 500mg/250mg Tablet\r
Boxstar 40 Tablet\r
Benim 100mg Tablet\r
Biozox K 250mg/50mg/325mg Tablet\r
B Pam S 0.5mg/10mg Tablet\r
Bampzis 25mg Tablet\r
Bzol D 10mg/20mg Capsule\r
Betagesic DP 50mg/325mg Tablet\r
Baxtel 40 Tablet\r
Beclospas 10mg/250mg Tablet\r
Bardo 2mg Syrup\r
Bicaprol 50mg Tablet\r
Biokalm 1mg Tablet\r
Brupa Plus Tablet\r
Bontor 20mg Tablet\r
Buefen 10mg Tablet\r
Btcet 5 Tablet\r
Broxtid Syrup\r
Brutrax 1mg Tablet\r
Brexrab 20 Tablet\r
Boglee Plus Tablet SR\r
Body Grow Molev F Cream\r
Bromline Expectorant\r
BortePlus 2mg Injection\r
Benformin H S 5 mg/500 mg Tablet\r
Brimotus Eye Drop\r
Biolomin 50mg Tablet\r
Betahexa 16mg Tablet\r
Breaze 10mg Tablet\r
Becabloc 40mg Tablet\r
Brexdol-P Tablet\r
Blutelmi H 40mg/12.5mg Tablet\r
Bitrova 10 Tablet\r
Bdid TH 1000mg Tablet\r
Benxate Toothpaste\r
Bisomine AT 5mg/5mg Tablet\r
Bleebar-M 500mg/250mg Tablet\r
Binate 50mg Injection\r
Bilos 25 Tablet\r
Bac-Ace 50mg/400mg Tablet\r
B Oppo 0.1% Eye Drop\r
Becet 10mg Tablet\r
Bemet-G 1mg/500mg Tablet\r
Bamlo AT 5mg/50mg Tablet\r
Beta Amlol 5 mg/50 mg Tablet\r
Bromaid Eye Drop\r
Baret L 5mg Tablet\r
Brofar-LC Tablet SR\r
Brilivog-GM 0.2/2 Tablet SR\r
Brohit 0.09% Eye Drop\r
Betagrand TR 40mg Capsule\r
Bisacort D 6mg Tablet\r
Bisomine 5mg Tablet\r
Biopyrin XF Tablet\r
Boliflame-D Tablet\r
Benulide 200mg Tablet\r
Benimol 650mg Tablet\r
Biladoz 20mg Tablet\r
BP Act 50mg Tablet\r
Bet Q Vas 10mg Tablet\r
Bestogesic Sps Injection\r
Bidspas Tablet\r
Blc K Eye Drop\r
Binacid 20mg Capsule\r
B Pam 1mg Tablet\r
Bisotril H 2.5mg/6.5mg Tablet\r
Brigaba SR 75 Tablet\r
Bexodin 120mg Tablet\r
Bethro 250mg Tablet\r
Bancet 10mg Tablet\r
Busag 0.5mg Injection\r
Browin JUN Expectorant\r
Benikite 4mg Tablet\r
Bourex-D Tablet\r
Blefate 1000mg Syrup\r
Bay MF 850mg Tablet\r
Bakacin 500mg Injection\r
Batlin 10mg Tablet\r
Broxtar-BR Syrup\r
Biotocin Injection\r
Biodase D 50 mg/10 mg Tablet\r
B Amlol 5 mg/50 mg Tablet\r
Bensodyl 7.5mg/6mg Mouth Wash\r
Betadeaf 16mg Tablet\r
Baricind D Eye/Ear Drops\r
Bpace H 2.5 mg/12.5 mg Tablet\r
Benocio PD 30mg/40mg Capsule SR\r
Busuphan 2mg Tablet\r
Bronyl Syrup\r
Brodec 50 Injection\r
Betkryp 16mg Tablet\r
Boon Cold Plus Tablet\r
Belon Depot 25mg Injection\r
Bistropan 40mg Tablet\r
Brimoron T Eye Drop\r
Bitrab D 30mg/20mg Capsule SR\r
Belodi 5mg Tablet\r
Bestamlo 5mg Tablet\r
Brudex Eye Drop\r
Besartan 20mg Tablet\r
B-Lanso 30mg Capsule\r
Bomcold Tablet\r
Brenlax Tablet\r
Bolinz 2.5mg Tablet\r
Bonsartan 40mg Tablet\r
Binilon 30mg/500mg Tablet\r
Bigma 100mg Injection\r
Brisgra 100mg Tablet\r
Blispan D 10mg/40mg Tablet\r
Bigovas 500mg Tablet SR\r
Bidfree 800mg Tablet\r
Bakolip 10mg Tablet\r
Barsolone 4mg Tablet\r
Biator 20 Tablet\r
Biclonac 75mg Injection\r
Beslzine Tablet\r
Bonvid 150 Tablet\r
Bpc AT 5 mg/50 mg Tablet\r
Beetan AM 5mg/50mg Tablet\r
Barco-D 10mg/40mg Tablet\r
Bitol 800mg Tablet\r
Blusom D 30mg/40mg Capsule SR\r
Barb D 15mg/10mg Tablet\r
Brotis DM Syrup\r
Bacloden 10 Tablet\r
Bonodec 50mg Injection\r
Brocid 20mg Capsule\r
Bevnexxa 400mg Injection\r
Bilaroot M 20mg/10mg Tablet\r
Biorinol 100mg Tablet\r
Betagesic EP 60mg/325mg Tablet\r
Brogest 200mg Soft Gelatin Capsule\r
Biovon 100mg Tablet SR\r
Brosal T 2 mg/100 mg Tablet\r
Bioglide 80mg Tablet\r
Blokcid D 30 mg/10 mg Tablet\r
Bleocare 15mg Injection\r
B Dec 50mg Injection\r
Biocetamol IV 1000mg Infusion\r
Bitor 90 Tablet\r
Bimaton T Eye Drop\r
Bgzol-D Capsule\r
Billcet-L Tablet\r
Bicuff-DP Syrup Sugar Free\r
Blufen Spas 80mg/100mg Tablet\r
Blucob GP 300mg/500mcg Tablet\r
Betaseep 16mg Tablet\r
Bixori-P Tablet\r
Blocin 100mg Injection\r
Bufex C Tablet\r
Broflex Nasal Drops\r
Bettor EZ Tablet\r
Bitalex 100mg Injection\r
Betazom 16mg Tablet DT\r
Betahox 8mg Tablet\r
Bromolume 0.09% Eye Drop\r
Blezol 20mg Capsule\r
Blunac P 50mg/325mg Tablet\r
Baclowell 20mg Tablet\r
Bactamik 500 Injection\r
Brotee-D Syrup\r
Belka 500mg Injection\r
Babisure 200mg Tablet\r
Biocoxia 90mg Tablet\r
Boxa 15mg Tablet\r
Bromitol Tablet\r
Bixitor TH 60mg/4mg Tablet\r
Butasulide P 100mg/500mg Tablet\r
Bosemic 0.2mg Tablet\r
Batlen 4mg Tablet\r
Blocid I 20mg/150mg Capsule SR\r
Baxcort 6mg Tablet\r
Bptite 2.5mg/10mg Tablet\r
Bptan AM 40mg/5mg Tablet\r
Blothin 250mg Tablet\r
Blefen 75mg Injection\r
Broncholik Syrup\r
Betaript 16mg Tablet\r
Bronom Tablet\r
Branip Tablet\r
Bowlease Syrup\r
Besoloc AM 5mg/5mg Tablet\r
Bitpan 40mg Tablet\r
Benzi 500 Tablet\r
Brompt 0.09% Eye Drop\r
Betadif 8mg Tablet\r
Blusartan H 40mg/12.5mg Tablet\r
Bronkolast 10mg Tablet\r
Betaweb 16mg Tablet\r
Bjoy 20mg Tablet\r
Belc 5mg Tablet\r
Blefen-SP Tablet\r
Bactomol 500mg Tablet\r
Besart 50mg Tablet\r
Brunda 5mg Tablet\r
Bleegard M 500mg/250mg Tablet\r
Baxodom Tablet\r
Beniq-T 4mg/40mg Tablet\r
Biogrel A 75mg/75mg Tablet\r
Benipack CT 4mg/12.5mg Tablet\r
Biolar 2mg Tablet\r
Brum 400mg/500mg Tablet\r
Benycold-DS Syrup\r
Bioran Plus 50 mg/500 mg Tablet\r
Becort 40mg Injection\r
Benamont 5mg Tablet\r
Bradinita 5mg Tablet\r
Bpgo 40mg Tablet\r
Blomin 15IU Injection\r
Behop 16mg Tablet\r
Bizo IT 20mg/150mg Tablet\r
Becet-L 5mg Tablet\r
Bladovox 200mg Tablet\r
Bioact 500mg Tablet\r
Biofenac 25mg Injection\r
Bipi H 40mg/12.5mg Tablet\r
Blocid D 30mg/20mg Capsule SR\r
Betasung 16 Tablet\r
Bitirox 90 Tablet\r
Bitugesic Plus 100mg/500mg Tablet\r
Beniwil 8mg Tablet\r
Becop 16mg Tablet\r
Bukstat Tablet\r
Biosartan 25mg Tablet\r
Bcoxib 120mg Tablet\r
Bpdin S 5mg Tablet\r
Bortiva 2mg Injection\r
Byspas 20mg/325mg Tablet\r
Bioclop 75mg Tablet\r
Baclosalt 20 Tablet\r
Bropara-N Tablet\r
Bimode-M 5mg/500mg Tablet\r
Brunda M 5 mg/10 mg Tablet\r
Beepan 40mg Injection\r
Beltop 40mg Injection\r
Brisco SP 50mg/325mg/10mg Tablet\r
Betaxetine 30mg Capsule\r
Bitrova-F Tablet\r
Bigan GP 5 mg/500 mg Tablet\r
Bemet-P 30mg/500mg Tablet\r
Bre ON 2mg Dry Syrup\r
Benzoxel 80 Injection\r
Blazcort 30mg Tablet\r
Beecob G 300mg/500mcg Tablet\r
Bgcort 6 Tablet\r
Ban Cold LP 5mg/5mg/325mg Tablet\r
Blenac TH 4mg/100mg/325mg Tablet\r
Bactiquin 100mg Tablet\r
Boletraaz 5mg Tablet\r
Bar Flamon Tablet\r
Betasone Eye/Ear Drops\r
Betasav 40mg Capsule TR\r
Bionac TZ 50mg/2mg Tablet\r
Bactiazi 250mg Tablet\r
Bupdep 150mg Tablet SR\r
Bardol 100mg Injection\r
Baxosin 8mg Tablet\r
Betazole RD 10mg/20mg Tablet\r
Blastolem 50mg Injection\r
Beepanto DSR Capsule\r
Brenum 10 mg/40 mg Drop\r
Bydep 20mg Tablet\r
Bromedac 0.09% Eye Drop\r
Bio Zolam 0.5mg Tablet\r
Betazide 80mg Tablet\r
Bisetron 4mg Injection\r
Btcam 40mg Tablet\r
Bilopine-L Tablet\r
Bpgo AM 40mg/5mg Tablet\r
Barpanta 40mg Tablet\r
Buxoluric 40mg Tablet\r
Betazole D 10mg/20mg Capsule\r
Betrimed Plus 25mg/10mg Tablet\r
Britvog M 500mg/0.3mg Tablet\r
Brazicin Tablet\r
Biomez 20mg Capsule\r
Biomulti-GP Tablet\r
Bioflaze Tablet\r
Benzosil Ointment\r
Bucon Plus 400 mg/325 mg Tablet\r
Bivaflo 250mg Injection\r
Beelet 2.5mg Tablet\r
B-Easy Nasal Drops\r
Benidip CH 4mg/12.5mg Tablet\r
Bacloscan 10mg Tablet\r
Betahub 16mg Tablet\r
Bencart 6mg Tablet\r
Betapar 4mg Injection\r
Buwin Plus 400mg/500mg/50mg Tablet\r
B Pain Tablet\r
Beksin 500mg Injection\r
Betrizust Plus 25mg/10mg Tablet\r
Brumol M Syrup\r
Betafyllin M 400mg/10mg Tablet SR\r
B Coxi 90mg Tablet\r
Bcozy NP Tablet\r
Bio Nim KID 50mg Tablet\r
Betalax Tablet\r
Bevodec 50mg Injection\r
Betadecabolin 25mg Injection\r
Btfex M 10mg/120mg Tablet\r
Becyp 4mg Tablet\r
Bruquin 300mg Tablet\r
Broncovin Syrup\r
Blosar 50mg Tablet\r
Bitsotin 16mg Tablet\r
Bypain SP 50mg/325mg/15mg Tablet\r
Betamato Plus 5mg/50mg Tablet\r
Benglim Duo 1mg/500mg Tablet\r
Byblos Syrup\r
Bazi 500mg Tablet\r
Benidip M 4mg/25mg Tablet\r
Betguard Ointment\r
Brukin 500mg Injection\r
Btcen 20 Tablet\r
Breathonorm-LC Tablet\r
Bromol D 10mg/500mg Tablet\r
Breetel AT Tablet\r
Butmol 250mg/50mg/325mg Tablet\r
Biodol T 37.5mg/325mg Tablet\r
Broxib 90mg Tablet\r
Btaz 500 Tablet\r
Bitola 10mg Tablet\r
Bulgicof Syrup\r
Blp Zole 40mg Tablet\r
Biosar H 40mg/12.5mg Tablet\r
Bb Kast 4mg Tablet\r
Benclamet 2.5mg/400mg Tablet\r
Bolicort 100 Injection\r
Bfenac SP 100mg/325mg/15mg Tablet\r
Bultra MF 500mg/250mg Tablet\r
Bryofil Tablet\r
Baicab 0.5mg Tablet\r
Bidnac 50 mg/500 mg Tablet\r
BP Cure-AT 5mg/50mg Tablet\r
B-Nac 75mg Injection\r
Bristan AT Tablet\r
Bitmol Active 50mg/650mg Tablet\r
Bitson 16mg Tablet\r
Brimorate Eye Drop\r
Broxgo-D Syrup\r
Benimol N 100mg/325mg Tablet\r
Braxpan 40mg Tablet\r
Bptan Amh 40mg/5mg/12.5mg Tablet\r
Betazom M 4mg Tablet\r
Betazole P 40mg Tablet\r
Binmet M 80mg/500mg Tablet\r
Brolast-M Tablet\r
Bledmax 15mg Injection\r
B-Stine 16 Tablet\r
Beka 50mg Injection\r
Biopam 0.5mg Tablet\r
Budefast Oxipule\r
Bosvo 0.2 Tablet\r
Bioazi 500mg Tablet\r
Bolidec 50 Injection\r
Befopan D 10mg/40mg Tablet\r
Blemic D 80mg/250mg Tablet\r
Besartan A 40mg/5mg Tablet\r
Brexcort 6 Tablet\r
Bamatic Syrup\r
Biokinase 1500000IU Injection\r
Bencid D 10mg/20mg Capsule\r
Benodik Plus 50mg/325mg Tablet\r
Bonobol 25mg Injection\r
B Pam P 0.5mg/20mg Tablet\r
Blockasol Injection\r
Benformin L S 1.25 mg/250 mg Tablet\r
Blupimef D 80mg/250mg Tablet\r
Betadom P 10mg/500mg Tablet\r
Browik-D Syrup\r
Baklot Eye Drop\r
Bplosar 25mg Tablet\r
Bcoxib P 60mg/325mg Tablet\r
Brysta Tablet\r
Brikool D 30mg/20mg Capsule SR\r
Bupidural 0.25% Injection\r
Bigan GC 80 mg/500 mg Tablet\r
Beltrax 5mg Tablet\r
Bleebar 500mg Tablet\r
Blucin 500mg Injection\r
Bilanx 8mg Tablet\r
Bristan AM Tablet\r
Blygin 100mg/325mg Tablet\r
Beelor-P 8mg/500mg Tablet\r
Bicy 5mg Tablet\r
Bactpar 500mg Tablet\r
Bivacard 250mg Injection\r
Bendec Injection\r
Biorax Tablet\r
Brazo-D 10mg/20mg Tablet\r
Btcet A 5mg/60mg Tablet\r
Briscot MF 500mg/250mg Tablet\r
Banzine 25mg Tablet\r
Bren PX 400mg/250mg/32.5mg Tablet\r
Bulky Syrup\r
Beenac Tablet\r
Bleolem 15mg Injection\r
Bitrab 20mg Tablet\r
Bindol 5mg Tablet\r
Blispam-Lite Tablet\r
Bcin 500mg Injection\r
Bosil-M Tablet SR\r
Bl Set M 20mg/10mg Tablet\r
Betaspas Oral Drops\r
Biomik 500 Injection\r
Bdiclo SP 50mg/325mg/15mg Tablet\r
Blutelmi 40mg Tablet\r
Btstop 500mg Tablet\r
Bpstat 20mg Tablet\r
Bactoking AZ 500mg Tablet\r
Broxtid-D Syrup\r
Bactiraze 500mg Tablet\r
Biotram PD Tablet\r
Brudex Tablet\r
Bipant 40mg Injection\r
Baclonix 20mg Tablet\r
Benspar 100mg/28.5mg Capsule\r
Bonsartan H 40mg/12.5mg Tablet\r
Benkast 5mg Tablet\r
Biogrel Tablet\r
Basetel AM 40mg/5mg Tablet\r
Bixith-TH Tablet\r
Bify 16mg Tablet\r
Benamont FX 10mg/120mg Chewable Tablet\r
Brorab 20mg Tablet\r
Bvas 20mg Tablet\r
Baclodon 10mg Tablet\r
Benina C Tablet\r
Borac Syrup\r
Btlin 300mg Tablet\r
Betatric 8mg Tablet\r
Burpease 40mg Tablet\r
Burmont L 5mg/10mg Tablet\r
Bilopine-A Tablet\r
Besartan H 40mg/12.5mg Tablet\r
Blancid-D Capsule\r
Biolan 30mg Capsule\r
Bivir Tablet\r
B Jest 100mg Injection\r
Btowin 30mg/40mg Capsule SR\r
Basetel H 40mg/12.5mg Tablet\r
Biocord 80 Injection\r
Besart H 50mg/12.5mg Tablet\r
Betalosin 0.4mg Capsule SR\r
Beepanto 40 Tablet\r
Biomol H 12.5mg/20mg Tablet\r
Baxspas 20mg/500mg Tablet\r
Burpease D 30mg/40mg Capsule SR\r
Bivacs 250mg Injection\r
Bioglide M 80 mg/500 mg Tablet\r
Bufare 1000mg Suspension\r
B-KOF Expectorant\r
Broful Syrup\r
Betaround 16mg Tablet\r
Boonkuf D Syrup\r
Boldnac SP Tablet\r
Bonmycin 250 Tablet\r
Biospaaz 325mg/250mg Tablet\r
Brylet Tablet\r
Bigan P 15 mg/500 mg Tablet\r
Btlene Syrup\r
Bortecine Injection\r
Biozi 250 Tablet\r
BH Livr 300mg Tablet\r
Bipo Life 50mg Tablet\r
Buren Sp 50mg/325mg/10mg Tablet\r
Barbolin 50mg Injection\r
Biotol-O 150 Tablet\r
Binflam 100mg/125mg Suspension\r
Bravemol Infusion\r
Balsacol 750mg Capsule\r
Buloc H 20mg Injection\r
Bap-D SR 30mg/40mg Capsule\r
Beconac 25mg Injection\r
Bekacin 100mg Injection\r
Brodcin 500mg Injection\r
Barlcort 6mg Tablet\r
Barpanta D 30mg/40mg Capsule SR\r
Bipamol DS Suspension\r
Betamlo AT 5mg/50mg Tablet\r
Basetel AMH 40mg/5mg/12.5mg Tablet\r
Bepone 20mg Tablet\r
Breslin 16 Tablet\r
Becmycetin Ear Drop\r
Bgnac-SP Tablet\r
Brexulid-P Tablet\r
Brophyl LM 10mg/5mg/200mg Tablet\r
Benzax 0.5mg Tablet\r
Betcare 16mg Tablet\r
Blastocarb 10mg Injection\r
Blusartan Amh 40mg/5mg/12.5mg Tablet\r
Bitlox TH 400mg/4mg Tablet\r
Bolostat-MF 500mg/250mg Tablet\r
Brudin-DX Syrup Sugar Free\r
Brifcort 6mg Tablet\r
Blupam FP 0.5mg/10mg Tablet\r
Bludrol 25mg Injection\r
Bardazi 250mg Tablet\r
Bgmont-LC Syrup Orange\r
Bgspas-DM Tablet\r
Bitdox 25mg Tablet\r
Brofil 0.09% Eye Drop\r
Baxcom D 30mg/40mg Capsule SR\r
Bep 4mg Tablet\r
BT Coxib 90mg Tablet\r
Benodik SP 50mg/325mg/15mg Tablet\r
Bultra 500mg Injection\r
Burdy 5mg Tablet\r
Bgzol 20 Capsule\r
Blefen P 50mg/325mg Tablet\r
Bedrot 40mg Injection\r
Betcozy D Syrup\r
Bentiz k 50mg/2mg Tablet\r
Brutiz 400mg/2mg Capsule\r
Brosuv F 145 Tablet\r
Brazo-IT 20mg/150mg Capsule\r
Bettor AM Tablet\r
Bronchosol-BR Tablet\r
Betaspas AD 80mg/100mg Tablet\r
Betadrive 16mg Tablet\r
Bistrorab D 30mg/20mg Capsule SR\r
Bgnac-MR Tablet\r
Betapinadil 5mg/50mg Tablet\r
Biturab D 10mg/20mg Tablet\r
Buffpan D 30mg/40mg Capsule\r
Brom Chor Eye Drop\r
Benodik S 50mg/10mg Tablet\r
Baret 10mg Tablet\r
Baret-DH Syrup\r
Barriga 20mg Tablet\r
Betkrit 8mg Tablet\r
Biklin 100mg Injection\r
Brenum P 20 mg/500 mg Tablet\r
Btclot XT Tablet\r
Baclotix 10mg Tablet\r
Brex-S Syrup\r
Bafenac Fast 75mg Injection\r
Bdrab D 30mg/20mg Capsule SR\r
Betcozy Tablet\r
Bulitro 500 Tablet\r
Biomed DX Syrup\r
Besithro 250 Tablet\r
Bigpar 100mg/325mg Tablet\r
Blunac CP 250mg/50mg/325mg Tablet\r
Benelix BR 50 mg/1.25 mg/4 mg Syrup\r
Belfa 0.25mg/20mg Tablet\r
Bincap 500mg Tablet\r
Bikacin 100mg Injection\r
Btcid 20mg Capsule\r
Bros Expectorant\r
Bravocof Syrup\r
Biodol TH 4mg/100mg/325mg Tablet\r
Bitpara 650mg Tablet\r
Bptan H 40mg/12.5mg Tablet\r
Back Cold Tablet\r
Beldec 50mg Injection\r
Bentiz KP 50mg/325mg/2mg Tablet\r
Barodom 10mg/20mg Capsule\r
Bizid 80mg Tablet\r
Bipnolol D 2.5mg/20mg Tablet\r
Boxstat 40 Tablet\r
Betafyllin A 400mg/30mg Tablet\r
Bio Zole 20mg Injection\r
Buclomol 50mg/325mg Tablet\r
Beethom 800mg Tablet\r
Betafab 8mg Tablet\r
Bhtop 40mg Injection\r
Brikain 250mg Injection\r
Broncheal DX Syrup\r
Binipar 100mg/325mg Tablet\r
Blunim SP 100mg/10mg Tablet\r
Blapanto 40mg Tablet\r
Bexamika 500 Injection\r
Butim 250mg Injection\r
Brethmont L 5mg/10mg Tablet\r
Bingeff 250 Tablet\r
Burab D 30mg/20mg Capsule SR\r
Biohepta-T Oral Drops\r
Bdrab 20mg Tablet\r
Bisohox 2.5mg Tablet\r
Betadus 8mg Tablet\r
Betakacin 500mg Injection\r
Bhurab D 30mg/20mg Capsule SR\r
Bionozia Nasal Drops\r
Bacloril 10mg Tablet\r
Bossix 5mg Tablet\r
Biovent-A Expectorant\r
Blancid Plus Suspension\r
Brex Expectorant\r
Bleena Injection\r
BA 300mg Tablet\r
Buxdux 40mg Tablet\r
Betzet-AM 5mg/75mg Tablet\r
Biocizz 5mg Tablet\r
Babygest 100 Softgel Capsule\r
Barslide P 100mg/325mg Tablet\r
Bioden 2mg Injection\r
Beat 16mg Tablet\r
Baxond 4mg Tablet\r
Betacyon 16mg Tablet\r
Bardateno 5mg/50mg Tablet\r
Bbgaba NT 400mg/10mg Tablet\r
Bristokacin 100mg Injection\r
Brikdol 75mg Injection\r
BIOTRAMA 50MG INJECTION\r
Brinimo 50mg Suspension\r
Burin 300mg Tablet\r
Bramadol 100mg Injection\r
Braxpan D 10mg/40mg Tablet\r
Btcin 500mg Injection\r
Bledem 2mg Oral Drops\r
Biosartan H 50 mg/12.5 mg Tablet\r
Blunim Spas 10mg/100mg Tablet\r
Btstop-MF 500mg/250mg Tablet\r
Bamwin 10mg Tablet\r
Btfex 180mg Tablet\r
Bthro 500mg Tablet\r
Bacomik 500mg Injection\r
Benlonac TP 4mg/100mg/325mg Tablet\r
Baromez D 10mg/20mg Capsule\r
Btdec 25mg Injection\r
Beefate O Syrup\r
Betazom A 40mg Injection\r
Bavmol P 50mg/325mg Tablet\r
Baxond 2mg Drop\r
Biomika 100mg Injection\r
Blendo Injection\r
Bacnorm 5mg Oral Drops\r
Brilivog M 500mg/0.3mg Tablet SR\r
Btzin D 15mg/20mg Tablet\r
Bestonim S 100mg/15mg Tablet\r
Blaz NP 100mg/325mg Tablet\r
Baret LA 5mg/60mg Tablet\r
Benodik CP 250mg/50mg/325mg Tablet\r
Blisfato Syrup\r
Brozeehelp Syrup\r
Beedec 25mg Injection\r
Brex S Expectorant\r
Bledec 50mg Injection\r
Biomoxi K Eye Drop\r
Bonbid 60000IU Injection\r
Bglone 50mg Injection\r
Blenac-NP Tablet\r
Blapanto-D 10mg/40mg Tablet\r
Benmole TZ 100mg/2mg Tablet\r
Bhadec 25mg Injection\r
Bropara 250mg Syrup\r
Boff Syrup\r
Bampcort 6mg Tablet\r
Binafen K 50mg/500mg Tablet\r
Beenandro 50mg Injection\r
Biozaar AM 50 mg/5 mg Tablet\r
Biotrany-P 37.5mg/325mg Tablet\r
Blisdic P 50mg/325mg Tablet\r
Brikacin 500mg Injection\r
Brogest 100mg Injection\r
Benzax-F 0.25mg/20mg Tablet\r
Brilivog 0.2 Tablet\r
Binitac 150mg Tablet\r
Btcid D 10mg/20mg Capsule\r
Benimcold Tablet\r
Bioxecam 500mg Injection\r
Barec IT 20mg/150mg Capsule\r
Btwelv GP 300mg/500mcg Capsule\r
Bovose M 500mg/0.3mg Tablet\r
Biotrany 100mg Injection\r
Biolanza 5mg Tablet\r
Bionozia J 0.05% Nasal Drops\r
Bepone I 20mg/150mg Capsule SR\r
Betagesic SD 50mg/10mg Tablet\r
Brisco AQ 75mg Injection\r
Chymoral Forte Tablet\r
Cheston Cold Tablet\r
Combiflam Tablet\r
Cyclopam Tablet\r
Cetrizine Tablet\r
Cyra-D Capsule\r
Cilacar 10 Tablet\r
Cypon Syrup\r
Calpol 500mg Tablet\r
Concor COR 2.5 Tablet\r
Concor 5 Tablet\r
Cetzine Tablet\r
Calpol T  Tablet\r
Clonafit 0.25mg Tablet\r
Ciplar-LA 20 Tablet\r
Cardivas 3.125 Tablet\r
Clopitab Tablet\r
Cabgolin 0.5 Tablet\r
Ciplar 10 Tablet\r
Colimex  Oral Drops\r
Clonotril 0.5 Tablet\r
Cip-Zox Tablet\r
Clearwax Ear Drop\r
Cyra 20mg Tablet\r
CTD 6.25 Tablet\r
Clopitab-A 75 Capsule\r
Coscopin Paed  Syrup\r
Cardace 2.5 Tablet\r
Corex T Cough Syrup\r
Cipzen-D  Tablet\r
Clonafit Beta  Tablet\r
Clopilet Tablet\r
Candid Ear Drop\r
Cofsils Cough Syrup\r
Corbis 2.5 Tablet\r
Cutisoft Cream\r
Concor AM 5 Tablet\r
Cilacar T Tablet\r
Cetcip Tablet\r
Cialis 20mg Tablet\r
Clopitab-CV 10 Capsule\r
Cintodac  Capsule\r
Cataspa Tablet\r
Cresp 40 Injection\r
Cold Best Tablet\r
Cleargel AP Gel\r
Ciplactin Tablet\r
Cetapin XR 500mg Tablet\r
Cilaheart 10 Tablet\r
C Win Cream\r
Colimex  Tablet\r
Cellcept 500mg Tablet\r
Choice Tablet\r
Ctz 10 Tablet\r
Cilamin 250 Capsule\r
Calaptin 40 Tablet\r
Clavix-AS 75 Tablet\r
Cordarone Tablet\r
Cytolog Tablet\r
Cloba 10 Tablet\r
Cleargel 1% Gel\r
Candid Mouth Gel\r
CTD-T 40/6.25 Tablet\r
Cofdex  Syrup\r
Chymoflam Tablet\r
Clopivas AP 75 Tablet\r
Cartigen Duo Tablet\r
Castophene Tablet\r
CZ 3 Tablet\r
Clopivas 75 Tablet\r
Cetcip-L Tablet\r
Carca 3.125 Tablet\r
Celebrex 200mg Capsule\r
Clavix Tablet\r
Cetanil T Tablet\r
Clopitorva 10 Capsule\r
Cognivel Tablet\r
C Win Shampoo\r
Cetanil 10mg Tablet\r
Cognix Plus  Tablet\r
Corectia M Tablet SR\r
Cuf Gtb Syrup\r
Clopicard  75mg Tablet\r
Cilaheart-T Tablet\r
Cypon Oral Drops\r
Cortimax 6mg Tablet\r
Calcirol XT Tablet\r
Cinod 10 Tablet\r
Clot-XL 500 Tablet\r
Contramal DT 50mg Tablet\r
Coolora Mouth Wash\r
Calutide 50 Tablet\r
Cystopen Capsule\r
Chexid D 30mg/40mg Capsule\r
Cadomer Ointment\r
Cycloreg Tablet\r
Coldarin All in 1 Tablet\r
Cinzan 25 DT Tablet\r
Clopilet A 75 Capsule\r
Clonil 25mg Tablet\r
Calcigard 10 Retard Tablet SR\r
Carispec 1.5 Capsule\r
Caldob Capsule\r
Combutol 800 Tablet\r
Cort S 100mg Injection\r
Coralan 5mg Tablet\r
Candidox Shampoo\r
Chromostat Tablet\r
Caluran 50 CP Tablet\r
Cartigen DN  Tablet\r
Cardimol-Plus 10 Tablet SR\r
Candidox 1% Cream\r
Ceroxim 500mg Tablet\r
Cordarone X Tablet\r
Calinta Max Soft Gelatin Capsule\r
Calcimax ISO Capsule\r
Cortel 40 Tablet\r
Cellmune 500mg Tablet\r
Cozy Plus Tablet\r
Clavilip 10 Capsule\r
Capegard 500 Tablet\r
Cortel Trio Tablet\r
Cor 9 500mg/2ml Injection\r
CCQ 100 Tablet\r
Cyblex MV 80.3 Tablet\r
Calmpose 10mg Injection\r
Cyclomune 0.05% Eye Drop\r
Coldmine Tablet\r
Clopitab-CV Gold 20 Capsule\r
Cetadom Tablet\r
Clarinase Tablet\r
CB-Lin Tablet\r
Clinmiskin AD Gel\r
Cipcal-XT Tablet\r
Colochicine 0.5mg Tablet\r
Capnea Injection\r
Clostop Srx Tablet\r
Clopikind Tablet\r
Clavix Gold 20 Capsule\r
Cilacar TC 12.5 Tablet\r
Cinod-T Tablet\r
Clindac AP Gel\r
Carbophage XR 500 Tablet\r
Cloze 0.25mg Tablet MD\r
Cetirizine 10mg Tablet\r
Coldfresh Plus Tablet\r
Clofranil 25mg Tablet\r
Cytotam 20 Tablet\r
C-Hop 200mg Tablet SR\r
CTD-T AM 6.25/40/5 Tablet\r
C Fresh LM 5mg/10mg Tablet\r
Cibis  Tablet\r
Choliv Syrup\r
Coliwin R Capsule\r
Cortel-A Tablet\r
Ciledge 10 Tablet\r
COF-RYL Cough Syrup\r
Cilodoc 50 Tablet\r
Clotan Capsule\r
Carloc 3.125 Tablet\r
Cosart 50 Tablet\r
Coldfresh P Oral Suspension\r
Clindakem A Gel\r
Cheston Cold DS Syrup Tangy & Sweet Orange Flavour\r
Codylex T Syrup\r
Cytomid 250 Tablet\r
Combihale FB 200 Inhaler\r
Cilny 10 Tablet\r
Carvedil 3.125mg Tablet\r
Cosklot Plus 250mg/250mg Tablet\r
Cetriz 10mg Tablet\r
Cyblex M 80 Tablet\r
Contiflo D  Capsule\r
Cetiriz 5mg/5ml Syrup\r
Chupp Syrup\r
Corbis AM 5 Tablet\r
Cintigo 25mg Tablet\r
Comig 500 Tablet\r
Calvit 12 Injection\r
Cerom 500 Tablet\r
Cilacar TM 50 Tablet ER\r
Coldsol Tablet\r
Codifresh DX Syrup\r
Cilday 10mg Tablet\r
Citalin 10 Tablet\r
Contra Kit\r
Clonapax 0.5mg Tablet\r
Cilapam Plus Tablet\r
Cosart-H  Tablet\r
Clozepam 0.25mg Tablet\r
Clotrin Ear Drop\r
Cuticare Cream\r
Capsy 500mg Tablet\r
Cilacar C Tablet\r
Caditam 20mg Tablet\r
Cildip 10 Tablet\r
Cetanil-Trio 12.5 Tablet\r
Cetzine Oral Drops\r
Clopicard AP 75 Tablet\r
Cetrizine Cold DS Syrup\r
Cyclopam-MF 10mg/250mg Tablet\r
C Fresh L 5mg Tablet\r
Contrapill 200 mg/200 mcg Kit\r
Cozymin+ Tablet\r
Cyblex 60 XR Tablet\r
Coldaid Tablet\r
Coliza D Suspension\r
Cetgel Capsule\r
Cavit-XT Tablet\r
Cinzine 25mg Tablet\r
Corabrad 5 Tablet\r
Curewax Ear Drop\r
Carboplatin 450mg Injection\r
Cymet ER 50 Tablet\r
Colinol 20 mg/500 mg Tablet\r
Clip 500 Tablet\r
Cetzine Cold Tablet\r
Cobix 200 Capsule\r
Combitide 250 CFC Free Inhaler\r
Carvistar 3.125 Tablet\r
Cheston Cold and Flu Tablet\r
Clomid 50 Tablet\r
Candid Gold Cream\r
Cal-Aid Soft Gelatin Capsule\r
Clopid 75mg Tablet\r
Cestel 30 Tablet\r
Cortel-H 40 Tablet\r
Cabliz 0.5 Tablet\r
Cefrine 300mg Capsule\r
Cyclenorm E 0.01mg Tablet\r
C UDP 10 Tablet\r
Cardexa 10mg/50mg/40mg Tablet\r
Cetalore Tablet\r
Corparin 40 Injection\r
Cardace AM 5 Tablet\r
Cort 6mg Tablet\r
Ceriz 10mg Tablet\r
Covel 10 Tablet\r
Cystop M Tablet SR\r
Corbis-H 5 Tablet\r
Covance-D Tablet\r
Codeine Phosphate Linctus\r
Cycloxan 50mg Tablet\r
Cloneon Injection\r
Clobium Suspension\r
Cyclogyl Eye Drops\r
Covance 50 Tablet\r
Carisoma Compound  Tablet\r
Cutisoft Lotion\r
Cafipar Tablet\r
Cinatop Cream\r
Chexid RF Tablet\r
Cortel LN Tablet\r
Cal D 500mg Tablet\r
Coolfresh D 10mg/20mg Capsule\r
Cipmido 2.5mg Tablet\r
Cocid DSR Capsule\r
Codectuss TR Syrup\r
Clip MF Tablet\r
Cetrotide 0.25mg Injection\r
Chronol 500mg Tablet\r
Corvadil-A Tablet\r
Caprin 25000IU Injection\r
Clome 50 Tablet\r
Colispas 10 mg/250 mg Tablet\r
Cystran 2.5 Tablet\r
Calinta Kit\r
Coltro AS 10mg/75mg Capsule\r
Calpsor C  Ointment\r
Combipara-T Tablet\r
Curlzfin Tablet\r
Chilkep Suspension\r
C Tin Plus 5mg/500mg/5mg Tablet\r
Cortil A 0.5mg Tablet\r
Consivas 10 Tablet\r
Cardace H 5 Tablet\r
Cetamol 650mg Tablet\r
Cilniblu 10mg Tablet\r
Chloromycetin Ear Drop\r
Codistar T Syrup\r
CPZ 50 Tablet\r
Cipmol 500mg Tablet\r
Cetrine 10mg Tablet\r
Cilniblu T 10mg/40mg Tablet\r
C Win Lotion\r
Childryl Syrup\r
Cardirose 10 Tablet\r
Cellwet Eye Drop\r
Clonaz 0.5mg Tablet MD\r
Coolgut Tablet PR\r
Clopam 0.5mg Tablet\r
CYP-L Drops\r
Clotrin-AC Ear Drop\r
Cacit 500mg Tablet\r
Cortilone 10mg Tablet\r
Cyclosorin 50mg Capsule\r
Constilac Laxative Syrup\r
Cetanil CT Tablet\r
Cyclenorm P 5mg Tablet\r
C Fresh 10mg Tablet\r
Calpsor C  Lotion\r
Corect Suppository\r
Coxib 90mg Tablet\r
Clinvan Gel\r
Colgin Plus Tablet\r
Comfora Capsule\r
Camforte 0.5 Tablet\r
Clozep 0.5mg Tablet\r
Colicure 20 mg/325 mg Tablet\r
Coolfresh 20mg Capsule\r
Citzen 10mg Tablet\r
Clomipure 100 Capsule\r
Cardirose Gold 10 Capsule\r
Combihale FF CFC Free 250 Inhaler\r
Consticalo 2 Tablet\r
Colactin Syrup\r
Clostop 500 Tablet\r
Calcigard 10 Capsule\r
Cyclomeff 20mg/250mg Tablet\r
Clopikind-AS 75 Capsule\r
Colinil Syrup\r
Cyclogest 400mg Pessaries\r
Cilnikem 10 Tablet\r
C Cold Tablet\r
Calbona Soft Gelatin Capsule\r
Cloba MT 5mg Tablet\r
Clotawin-T 250mg/250mg Tablet\r
Coldex Capsule\r
Cold Plus Syrup\r
Clotas-Plus Tablet\r
Clone 0.5mg Tablet\r
Cutenox 40mg Injection\r
Clin-AD Gel\r
Calpsor  Lotion\r
Cof Q D Syrup\r
Coatz-AF Syrup\r
Cadmet XR 50 Tablet\r
Cetin Plus Tablet\r
Coughmate Syrup\r
Cosvate Sor Ointment\r
Calchek 5 Tablet\r
Colispas Paed Oral Drops\r
Cheston DX Syrup\r
Cartimost-Gm Tablet\r
Cetrolix 0.25mg Injection\r
Claridin Tablet\r
Cilogard 10 Tablet\r
Carbox 300 Tablet\r
Coscoril Syrup\r
Cartisafe D Tablet\r
Cilny-T 40 Tablet\r
Cetirite L 5mg Tablet\r
CAAT 40 Tablet\r
Cilentra 10 Tablet\r
Cortel-CH 40 Tablet\r
Calcigo CT Softgel Capsules\r
Citrazan 10mg Tablet\r
Cilix T 10mg/40mg Tablet\r
Cetapin V 0.3mg Tablet SR\r
Cilnep-T Tablet\r
Clonotril P 25mg/0.25mg Tablet\r
Candidox Lotion\r
Clinxa- A Gel\r
Cofaid D Syrup Sugar Free\r
Cibrim -T Eye Drop\r
Cyclomid Eye Drop\r
Coldguard Tablet\r
Cilapam H 0.25 mg/5 mg Tablet\r
Cetalore-M Syrup Delicious Mixed Fruit\r
Citalin Lite Tablet\r
Cypon G Syrup\r
Clonorest 0.5 Tablet\r
Cuflift Junior Syrup\r
Cetmax  Tablet\r
Consivas Gold 20 Capsule\r
Cyclo Tears 0.05% Eye Drop\r
Combihale FB 200 Redicaps\r
Calcigo Max Softgel Capsule\r
Cildip T Tablet\r
Cetiz 5mg/5ml Syrup\r
Consivas-Asp Capsule\r
Combihale FB 200 DPI Capsule\r
Cyclotin 10 Tablet\r
Cold-P Plus Tablet\r
Cilix 10mg Tablet\r
Clodrel Tablet\r
CCS Ultra Eye Drop\r
Cardivas IN 3.125/5 Tablet\r
Coldfiz Tablet\r
CA Atra 10 Softgel Capsule\r
Cardiorostin FB Tablet\r
Coecortt 6 Tablet\r
Cgpan 40mg Tablet\r
Chupp A Syrup\r
Chest Kold Tablet\r
Clonax MD 0.5 Tablet\r
Coldrest Plus Tablet\r
Cinez-D Tablet\r
Clistar RT Tablet\r
Correctal Plus Tablet\r
Contiflo OD F Tablet SR\r
Cogmentin 5mg/5mg Tablet\r
Cosopt Eye Drop\r
Curlzpep Gel\r
Capex C Expectorant Sugar Free\r
Cilovin 10mg Tablet\r
Cilapam LS 0.25 mg/10 mg Tablet\r
Citriz Tablet\r
Cardirose CV 10 Capsule\r
Cardiozen FB Tablet\r
Control Tablet\r
Cilacar NB 5 Tablet\r
Cetfast 10mg Tablet\r
Coltro 10 Tablet\r
Cizorest 200 Tablet\r
Carvil 3.125 Tablet\r
Clindinol 10mg Tablet\r
Cynocal-16 Injection\r
Colicure Drop\r
Chymospas Tablet\r
Curepam Plus 0.5mg/10mg Tablet\r
Cyclodrop Eye Drop\r
Cinadil 75mg Tablet SR\r
Cliface A Gel\r
Cof D Syrup\r
Cox 90mg Tablet\r
Clonam-IR 0.5mg Tablet\r
Cofvyn Tablet\r
Choliv Drop\r
Cimenza 20mg/40mg Tablet\r
Channel-SR 90 Tablet\r
Carilift 1.5mg Capsule\r
Cobil M 20mg/10mg Tablet\r
Cilnikem-Beta 5 Tablet\r
Cetriace 10mg Tablet\r
Cold GO 2 mg/125 mg/15 mg Tablet\r
Celetoin 100 Tablet\r
Combitide 250 Octacap\r
Cilapam FL Tablet\r
Ciladuo 10 Tablet\r
Czep H 12.5mg/5mg Tablet\r
Cet-Z 10mg Tablet\r
CTD-C 6.25/10 Tablet\r
Chlozep 1 mg/10 mg Tablet\r
Cilnep 10mg Tablet\r
Cilovin T 10mg/40mg Tablet\r
Clop 0.05% Cream\r
CZ Cold Tablet\r
Clonex 0.5mg Tablet\r
Cellwet Ultra Eye Drop\r
Citopam 20 Tablet\r
Cetfast L  5mg Tablet\r
Coelone 4mg Tablet\r
Calpsor  Ointment\r
Consivas EZ 20 Tablet\r
Cardiorostin 10mg Tablet\r
Carbamyl Forte 150 mg/2.5 mg Tablet\r
Cico 1% Cream\r
Cylip P Syrup\r
Clofenac 50mg Tablet\r
Carmazole 10mg Tablet\r
Cetmet 10mg Tablet\r
Clistin Dry Syrup\r
Calbisix Tablet\r
Criz 5mg Tablet\r
Cadilose Green Granules\r
Cathflush 10IU Injection\r
Cetipen 10mg Tablet\r
Closed 0.5mg Tablet\r
Coldwell Tablet\r
Clotrin Cream\r
Ciploric 100 Tablet\r
Citiz Tablet\r
Cibrim Z Eye Drops\r
Cyclomin 20mg Tablet\r
Colstim Injection\r
Cetrizen 5mg Tablet\r
Cardipin 20mg Tablet\r
Castramid Tablet\r
Cold Off Syrup\r
CD Neecare  Tablet\r
Czen Syrup\r
Clexane 20mg Injection\r
Cabotres 40 Tablet\r
Ciz-Cold Tablet\r
Covel-M Tablet\r
Clocit 0.5mg/5mg Tablet\r
Celexa 10mg Tablet\r
Comedolytic Cream\r
Combitide 125 Inhaler\r
CTD-AZ 40/12.5 Tablet\r
Cold-Free Tablet\r
Cardirose F 10 Tablet\r
Cita 10mg Tablet\r
Colik Rapid Capsule\r
Celcox 200mg Capsule\r
Coligon O Tablet\r
Cofdex Plus Syrup Sweet Orange\r
Cid Syrup\r
Cel-GB Tablet\r
Cetirite 10mg Tablet\r
Cognitive Tablet\r
Coedhea SR Tablet\r
Crocimax 1000SR Tablet\r
Chymofast-D Tablet\r
Cinomac 100mcg Injection\r
CT Cold Tablet\r
Cilagard 10mg Tablet\r
Comcort 40mg Injection\r
Cinort 0.1% Oral Paste\r
Cilotab 50mg Tablet\r
CARDIOTONE 100MG INJECTION 20ML\r
Cipanec 50mg/300mg/300mg Tablet\r
Cita S Plus 0.25mg/5mg Tablet\r
Cardinol Plus 5mg/50mg Tablet\r
Cholinesave 60mg/800mg/5mg Tablet\r
Carisoma 350mg Tablet\r
Coscorest LM 5mg/10mg Tablet\r
Calm Beta 10 mg Tablet\r
C Trika 0.25mg Tablet\r
Clomipure-L Tablet\r
Clinidip 10mg Tablet\r
Centiluk Suspension\r
Clozet   0.25mg Tablet\r
Combikit 12 Injection\r
Clozam 5 Tablet\r
Cityzen 10 Tablet\r
Covamlo Tablet\r
Clindinol-TM 10mg/40mg Tablet\r
Citapure Plus Tablet\r
Clopid AS 75mg/75mg Tablet\r
C-Hop 400mg Soft Gelatin Capsule\r
CZ 360 Chewable Tablet Orange\r
Comcet-M 5mg/10mg Tablet\r
Clearbet Plus Gel\r
Contus Cough Tablet\r
Cibiriv Tablet\r
Cortel AZ 40/8 Tablet\r
Clomin DM  Tablet\r
Cordef 6mg Tablet\r
Cazon D Cream\r
Cortace 6mg Tablet\r
Cognikit 60mg/800mg/5mg Tablet\r
Ciafill 2.5 Tablet\r
Clona 0.5mg Tablet\r
Cilobid 50mg Tablet\r
Cilny M 10mg/50mg Tablet\r
Corcont 2.6mg Tablet\r
Cofmac Syrup\r
Cinaloc 10mg Tablet\r
Corsita M 50mg/500mg Tablet SR\r
Cetzen 10mg Tablet\r
Cormuzik Ointment\r
Carnosin Injection\r
Clinwax Ear Drop\r
Clindex Gel\r
Cilix TC 40mg/10mg/6.25mg Tablet\r
Calzomix Max Soft Gelatin Capsule\r
Coughrest Tablet\r
C Plus 500mg Tablet\r
Cypron Syrup\r
Clomine 25mg Tablet\r
Cetriace L 5mg Tablet\r
Cetramac 10mg Tablet\r
Cetifar Cold Tablet\r
Cotrip 10mg Tablet\r
C Dex 4mg Tablet\r
Cytosar 100mg Injection\r
Cyclowave Tablet\r
Cyclo 20 mg/500 mg Tablet\r
Clox 0.25mg Tablet\r
Clopizen 75mg Tablet\r
Cypomax Syrup\r
CCQ-L Tablet\r
Colinol Spas 10 mg/250 mg Tablet\r
Citicad 10mg Tablet\r
Ciscure 0.25mg Injection\r
Calm 0.5mg Tablet\r
Centamol 250mg/5ml Suspension\r
Capcold-Plus AF Tablet\r
Coform D Syrup\r
Cilnix 10 Tablet\r
Coldwin Tablet\r
Clistar 2.5 mg/5 mg/10 mg Tablet\r
Closit 10 Tablet\r
Cadicoff D Syrup\r
Canvas 5mg Tablet\r
Cold 3 Kit\r
Caspa 0.5mg Tablet\r
Corflam Plus  Syrup\r
Cobal G 300 mg/500 mcg Tablet\r
Ciclohale 160mcg Inhaler\r
Collintus Syrup\r
Cilnipine 10 Tablet\r
Cyclofen Plus 100mg/325mg Tablet\r
Coxrella-MR Tablet\r
Cortiva 6mg Tablet\r
C Biotic Ear Drop\r
Cofenac Plus 50mg/325mg Tablet\r
Cetfast Cold Tablet\r
Cartisafe 500mg Tablet\r
Cog 3 Tablet\r
Clopin 0.5mg Tablet\r
Cyramza 500mg Injection\r
Cinaloc T 10mg/40mg Tablet\r
Celor Plus 0.5 mg/10 mg Tablet\r
Covance-AT Tablet\r
Cetrezol L	 5mg Tablet\r
Cleft 20 Tablet\r
Carvedilol 12.5mg Tablet\r
CT Forte Tablet\r
Clopinol AT 10mg/75mg Tablet\r
Clobakem 5mg Tablet\r
Comfirx  Eye Drop\r
Codine Sulphate 15mg Tablet\r
Clindasil-A Gel\r
Curis Tablet\r
Cilvas 10 Tablet\r
Cetifar 10mg Tablet\r
Calcal Tablet\r
Cardilax 0.25mg/20mg Tablet\r
Cetriace Cold 5mg/325mg/5mg Tablet\r
Clopram Tablet\r
Cetcold 500mg Tablet\r
Cetmet Tcf Syrup\r
Cilnitab 10mg Tablet\r
Colimex MF Tablet\r
Co-Diovan 80/12.5 Tablet\r
Corest D Syrup\r
Cetrizet 5mg Tablet\r
C Hop AQ 50mg Injection\r
Cofnil D Syrup\r
Canmab 440mg Injection\r
Celplat 50mg Injection\r
Cormax 500mg Tablet\r
Cardiorostin ASP 20 Capsule\r
Cetros 10mg Tablet\r
Control D Tablet\r
Cool Syrup\r
Ciclocan Cream\r
Caditor 10 Tablet\r
Calcirol 600000IU Injection\r
Clearscalp Shampoo\r
CTD-L 6.25/50 Tablet\r
Citirut-M Tablet\r
Clion 5 Tablet MD\r
Crurix Cream\r
Capril M 2mg/500mg Tablet\r
Comcid-D Veg Capsule SR\r
Cough-X Syrup\r
Ciduric Tablet\r
Cyclophil ME 100 Capsule\r
Cetrizin Syrup\r
Contrapaque 350mg Infusion\r
Clomin Drops\r
Clozel 0.5mg Tablet\r
Cof Q DX 5mg/2mg/10mg Tablet\r
Carfilnat Injection\r
Cure 50mg/10mg Tablet\r
Carloc I 3.125 Tablet\r
Cafneon 40mg Injection\r
Capskii Gel\r
Combee-L Tablet\r
Cabgon 0.5 Tablet\r
Citiron-M Tablet\r
Cilnipine-T Tablet\r
Check AT Tablet\r
Cilidin 20mg Tablet\r
Carryfine SR 200 Tablet\r
Coolest DP 30mg/40mg Capsule SR\r
Cabotib 40 Tablet\r
Cyp Plus Syrup\r
Combipain 400mg/325mg Tablet\r
Cilory 10 Tablet\r
Conjugase Tablet\r
Cyclonox 100mg Soft Gelatin Capsule\r
Choltran 5mg Tablet\r
Clomach 100mg Tablet\r
Cilapam FN 0.5mg/10mg Tablet\r
Colicspam 20 mg/500 mg Tablet\r
Corvadil 5 Tablet\r
CARTIPIL 750MG/50MG/250MG TABLET\r
Cadistin Expectorant\r
Combihale FT Redicaps\r
Ciptin Tablet\r
Clint 10mg Tablet\r
Cartimax 500mg Tablet\r
Cinetor-MR Tablet\r
Corel Plus Tablet\r
Coxet 90mg Tablet\r
Cinkona 300mg Tablet\r
Capmide 40mg Capsule\r
Cpp Tablet\r
Clinmiface A Gel\r
Caligno Jelly\r
Clobator 10mg Tablet\r
Colip Drop\r
Cetsafe-M Tablet\r
Cutel 40mg Tablet\r
Cocid 40mg Tablet\r
Clincure AP Gel\r
Cloflow Tablet\r
Cilzo 100mg Tablet\r
Cizorest 400 OD Tablet SR\r
Calshore Tablet\r
Coughwar Kid Syrup\r
Cetmove F 10mg/120mg Tablet\r
Clodep 0.5mg Tablet MD\r
Cidrid Capsule SR\r
Cloma 5mg Tablet\r
Cypee Syrup\r
Coligo 40mg Drop\r
Cipleumab 40mg Injection\r
Cabolong 40mg Tablet\r
Concitor 10 Tablet\r
Cortiyes DZ 6mg Tablet\r
Cafirate Injection\r
Cozac 20mg Capsule\r
Caditril 2.6mg Tablet\r
Cardimol CP 0.5 mg/20 mg Tablet\r
Cetzy 10mg Tablet\r
Cadflo 20mg Capsule\r
Collintus-BM Syrup\r
Cal O Tablet\r
Chooz 1% Cream\r
Czep CL Tablet\r
Cetnix MT Tablet\r
Cyclowave Oral Drops\r
Corivin Tablet\r
Colik Tablet\r
Cosome AR Tablet\r
Camirofen 10mg Tablet\r
Cygaba NT 400mg/10mg Tablet\r
Coliza 10mg/250mg Tablet\r
C & C 2.5mg/30mg Syrup\r
Comcapsy 400mg/20mg Tablet\r
Clotas EH 0.25mg/5mg Tablet\r
Cambizen Cream\r
Cartel 40mg Tablet\r
CQ Gem Soft Gelatin Capsule\r
Cligel A Gel\r
Capoda 500 Tablet\r
Celcosave Tablet\r
Cilnitab T 40 Tablet\r
Cophedrin E 16mg Tablet\r
Cinirone 25mg Tablet\r
Cnz 0.5mg Tablet\r
Cisatra Injection\r
Clopiklot Tablet\r
Clonogem 0.25 Disintegrating Tablet\r
Cogtin Plus 60mg/800mg/5mg Tablet\r
Clodict 100mcg Tablet\r
Citajoy C 0.5 mg/5 mg Tablet\r
Cabaza Tablet\r
Cetvin Tablet\r
Cazon Cream\r
Cetriset-M Tablet\r
Cadolac 10mg Tablet\r
Calmwin Plus 0.5mg/10mg Tablet\r
Cyclovir 200mg Tablet\r
Clofen 50mg Tablet\r
Carvenol 3.125mg Tablet\r
Cetrezol 10 Tablet\r
Cetjust M 5mg/10mg Tablet\r
Cnpaxet 12.5mg Tablet\r
CITI 10mg Tablet\r
Coldkey Tablet\r
Clogen Cream\r
Chupp LS Syrup\r
Cytocarb 450mg Injection\r
Cobagen Plus Tablet\r
Cetinam 10mg Tablet\r
Cilclark 10mg Tablet\r
Calvoli-XT Tablet\r
Capitrax Plus 500mg/250mg Tablet\r
Cymgal Tablet\r
Ceticare Plus 5mg/325mg/5mg Tablet\r
Cncalm Plus 5mg/2mg Tablet\r
Cetabloc 10mg Tablet\r
Coxi TH 60mg/4mg Tablet\r
Carmizyme Tablet\r
Cletus 100mg Tablet\r
Carpine 0.5% Injection\r
Cugest 200 SR Tablet\r
Copar 650 Tablet\r
Corfex-AM Tablet SR\r
Clomicare 25 Tablet\r
Cadilose Enema Liquid\r
C Mont 5mg/10mg Tablet\r
Coxitor 90 Tablet\r
Clindafin A Gel\r
Caredex Junior Syrup\r
Cortil 0.5mg Tablet\r
Codicon Syrup\r
Corsyl Syrup\r
CA Retrans Capsule\r
Comflam Plus 250 mg/50 mg/325 mg Tablet\r
Captain 500mg Tablet\r
Cymevene 500mg Injection\r
Calnif Retard 20mg Tablet\r
Cofrest Syrup\r
Cloza 25mg Tablet\r
Carpinol Eye Drop\r
Clopired CV 10mg/75mg Tablet\r
Coxi MR 60mg/4mg Tablet\r
Cupan 40mg Tablet\r
Calcirest Max Tablet\r
Citfit 10mg Tablet\r
Capecite 500mg Tablet\r
Combihale FF 100 Redicaps\r
Calcilac Tablet\r
Capotril 25mg Tablet\r
Coldguard XT Suspension\r
Clodus 5mg Tablet\r
Coughex Syrup\r
Clopiril-AS Tablet\r
Cortibet 0.5mg Tablet\r
Clotrel 75mg Tablet\r
Cgmet 500mg Tablet\r
Cax 25mg Tablet\r
Ciz-MT 5mg/10mg Tablet\r
Clovas 0.5mg Tablet\r
Cilnicab-TM Tablet\r
Cyclofez Eye Drop\r
Coryza CT Tablet\r
Cilnibeat 10mg Tablet\r
Cosala OD 1200mg Tablet\r
Coflin Syrup\r
Clinred A Gel\r
Coflet Syrup\r
Coldmac P 10mg/325mg/5mg Tablet\r
Cyonase-XT Tablet\r
Cetadol 50mg/500mg Tablet\r
Cinarzee Tablet\r
Cartimet Tablet\r
Conciphos Tablet\r
Covil M 5mg/10mg Tablet\r
Cetmon-L Tablet\r
Codil D Syrup\r
Carried 2mg Tablet\r
Ccbest 10mg Tablet\r
Calchek-T 40 Tablet\r
Corpogest 200 SR Tablet\r
Cosklot MF 500mg/250mg Tablet\r
Clopinol-AP Tablet\r
Carowin TX 250mg Tablet\r
Cygaba 100mg Capsule\r
Consistam 0.4mg Tablet\r
Cilitab 10mg Tablet\r
Chexid 30mg Capsule\r
Coraz 500 Tablet\r
Cetrikind 10mg Tablet\r
Clotas E 0.5mg/10mg Tablet\r
Contrapaque 300mg Injection\r
Cofcad DL Tablet\r
Clomidep 25mg Tablet\r
Cilidin-CH Tablet\r
Clopiril 75 Tablet\r
Ctz L 5mg Tablet\r
Citrosis LM 5 mg/10 mg Tablet\r
Cartilamine Forte Tablet\r
Cleron 500mg Tablet\r
Cypotin Syrup\r
Cardiozen 10mg Tablet\r
Cetsafe Tablet\r
Czam 5mg Tablet\r
Cetnosurge 0.25mg Injection\r
Coldgard Syrup\r
Cortivin 6 Tablet\r
Casodex 50mg Tablet\r
Clozen 50mg/10mg Tablet\r
Carbatol CR 200 Tablet\r
Card 5mg Tablet\r
Coldgesic Tablet\r
Cold Relieve Tablet\r
Cypoliv Syrup\r
Cezen 10mg Tablet\r
Cobil 20mg Tablet\r
CP Liv Syrup\r
Cetrid 10mg Tablet\r
Coxstar 90mg Tablet\r
Cadvast 20mg Tablet\r
Conidep 8 Tablet\r
Clonithem 100 Tablet\r
Clonaxyl 0.25mg Tablet MD\r
Candidac BN Cream\r
Covent Syrup\r
Carehep Gold Tablet\r
Corsita 100mg Tablet\r
Cilnized 5mg Tablet\r
Closet 10mg/250mg Tablet\r
Colette 0.25mg Tablet\r
Cardisip Syrup\r
Cyptan Syrup\r
Cobavion-PNT Tablet SR\r
Cyclotas 20mg/500mg Tablet\r
C Pent Eye Drop\r
Costus D Syrup\r
Calcitic-CZ Capsule\r
Clinroz AD Gel\r
Cortiflam B 0.5mg Tablet\r
Clopact 75 Tablet\r
Colona 0.5mg Tablet\r
Calmzee 25 Tablet\r
Clopinol 10mg/75mg Tablet\r
Clonapax P 0.5mg/20mg Tablet\r
C Card 50mg Tablet\r
Cgmac 50mg Tablet\r
Calchek-L 5 Tablet\r
Coroxib TH 60mg/4mg Tablet\r
Ciza 20mg Tablet\r
Cycloran 10 mg/150 mg Tablet\r
Cyaptin SF Syrup\r
Cutiwel Gel\r
Captar 40mg Tablet\r
Cope Tablet\r
Cabezon Tablet\r
Colmed Tablet\r
Clindi AA Gel\r
Chlornol 12.5mg Tablet\r
Coldrid 2.5 mg/500 mg/10 mg Tablet\r
Cetliv 5mg Tablet\r
Cartifix Capsule\r
Coldina Tablet\r
Code D 6mg Tablet\r
Cortisure 6mg Tablet\r
Citaford S Plus Tablet\r
Cidogrel 75mg Tablet\r
Clirax D Tablet\r
Codcalm 650mg/30mg Tablet\r
Coekastle-A Tablet\r
Cdpin 10 Tablet\r
Confidence 50mg Tablet\r
Coricort 6mg Tablet\r
Cilblock 10mg Tablet\r
Cilinext T 10mg/40mg Tablet\r
Coxia 90mg Tablet\r
Coxilor P 8mg/325mg Tablet\r
Cobard 50mg Tablet\r
Cortinet M 4mg Tablet\r
Cyp-T Syrup\r
Cerin Plus Tablet\r
Cetcure 5mg Tablet\r
Celsimont-FA Tablet SR\r
Cetwell M 5mg/10mg Tablet\r
Cytax 100mg Injection\r
Coldsol Drop\r
Cetam Plus 400mg/60mg Tablet\r
Celhep 5000IU Injection\r
Corflam S Suspension\r
Clonetic ES 0.5mg/10mg Tablet\r
Cypan-D Tablet\r
Coligon 20mg Tablet\r
Cloud 100mcg Tablet\r
C Cort 6mg Tablet\r
Cinacet 30 Tablet\r
Clopigard 75mg Tablet\r
Cet-Max 10mg Tablet\r
Coxaday-MR Tablet\r
Cytarabine 1000mg Injection\r
Cetril 5mg Tablet\r
Coxitas P 60mg/325mg Tablet\r
Clodip Cream\r
Cablok 10 Tablet\r
Cognidep 5mg Tablet\r
Cetcof Syrup\r
Cilory TM 10 mg/40 mg Tablet\r
Coldnyl-Plus Tablet\r
C T Cold Total Tablet\r
Cinaz 25mg Tablet\r
Chupp D  Soft Gelatin Capsule\r
Conchol 10mg Tablet\r
Coldact Capsule TR\r
Ceta 650mg Tablet\r
Cinn 75mg Tablet\r
Cezarest-D Tablet\r
Conchol-C 10 Capsule\r
Covate-C Ointment\r
Curoflam 50mg/325mg/15mg Tablet\r
Coldfree Tablet\r
Clogis 0.25mg Tablet\r
Cizcan 50mg Injection\r
Cetley-M Tablet\r
Cilinext 10 Tablet\r
Cytol Syrup\r
CV Pill Kit\r
Clopizen A 75 Tablet\r
Cortina DS 800mg/160mg Tablet\r
Cloyd 75mg Tablet\r
Calcioz-CT Softgel Capsule\r
Cetnet 10mg Tablet\r
Cilnay 10mg Tablet\r
Combitide 500 Octacaps\r
Chupp D  Syrup\r
Cadmet Trio Tablet\r
Clora 25mg Tablet\r
Coughwar LS Syrup\r
Clomilent 25mg Tablet\r
Cypwall Plus Syrup\r
Cnzep 0.5mg Tablet\r
Clocalm 0.5mg Tablet\r
Cetiz Cold 2 mg/125 mg/15 mg Tablet\r
Cisblok 10mg Injection\r
Ceticad Plus Tablet\r
Cordil 5 Tablet\r
Combac 20 Tablet\r
Cufax-DX Syrup\r
Cetriva-LM Tablet\r
Cognorm Plus 60mg/800mg/5mg Tablet\r
Curocort 6mg Tablet\r
Cilnicab 10mg Tablet\r
Cozymin-DX Junior RF Syrup\r
Cartikem 500mg Tablet\r
Caluran 50 Tablet\r
Cipin 100mg Tablet\r
Cystofit Tablet\r
Cortis 16 Tablet\r
Cyclospasmol 400 Capsule\r
Colitab  Tablet\r
Cizahist Tablet\r
Colo Tablet\r
Cypmed-T Syrup\r
Cytocort Eye Drop\r
Cold-Koff Plus Tablet\r
Cezine 10mg Tablet\r
Cynidip 10 Tablet\r
Correctal Drop\r
Cucid Oral Gel\r
Celtranz 500mg Injection\r
Coljoy 0.5mg Tablet\r
Claritus D Syrup\r
Celedol 100 Capsule\r
Cinirone-D Tablet\r
Cetcip Cold 5mg Tablet\r
Cozymin AF Syrup\r
Combitram D Tablet\r
Clonarest 0.5mg Tablet\r
Coliwin 5mg/2.5mg Tablet\r
Ciza Mps 10mg/125mg Tablet\r
Cuf Dex Syrup\r
Cgfru 40mg Tablet\r
Carnozin SF Syrup\r
Chlormycetin Ear Drop\r
Clopar 10 mg/40 mg Tablet\r
Clozine 50mg Tablet\r
Cetloc 5mg/10mg Tablet\r
Consec 150mg Tablet\r
Clopixol-Acuphase Injection\r
Clampose 5mg Tablet\r
Cofnix DX Syrup\r
Cilvas-T Tablet\r
Coquet 10 Capsule\r
Celib 200mg Capsule\r
Coolpix 20mg Tablet\r
Cinadom 15mg/20mg Tablet\r
Cyptone L Syrup\r
Colep DS Syrup\r
Cilniright 10 Tablet\r
Clfate O Suspension\r
Cofset Syrup\r
C Cal Syrup\r
CO Diovan Fct 160/25 Tablet\r
Care 650 Tablet\r
Cofcare Syrup\r
Crt 4mg Tablet\r
Camfix M 10mg/120mg Tablet\r
Cetra Tablet\r
Cinn-D Tablet\r
Chronicle 90mg Tablet\r
Colpep Suspension\r
Carlev Forte 300mg/5mg Tablet\r
Cof Q Lozenges\r
Cilnilor 10mg Tablet\r
Calmtra 10mg Tablet\r
Cilnix T Tablet\r
Cetiday Cold New 5mg/500mg/5mg Tablet\r
Cloyd A 75mg/75mg Tablet\r
Cetall 10mg Tablet\r
Cglactone 25mg Tablet\r
Coxifact Plus 60mg/4mg Tablet\r
Chloranton Tablet\r
Ce 10mg Tablet\r
Cytoheal 200mcg Tablet\r
Ccbest T 10mg/40mg Tablet\r
Capricort 4mg Tablet\r
Chemogest 200mg Tablet SR\r
Carryl MSR 60mg/500mg Tablet\r
Colic DM 80mg/250mg Tablet\r
Calcilead-HD Tablet\r
Cofheal D 2.5 mg/1.5 mg/10 mg Syrup\r
Cumet 500mg Tablet SR\r
Cladrim 10mg Injection\r
Cofend DX Syrup\r
Cetrite Plus Tablet\r
Cidipine 10 Tablet\r
Colchicindon 0.5mg Tablet\r
Clofin 25 Tablet\r
Clotsafe 75mg Tablet\r
Colispas Oral Drops\r
Cortex Syrup\r
Cetaloz M 5mg/10mg Tablet\r
Covil 5mg Tablet\r
Cypzest Syrup\r
Caat CV 10 Capsule\r
Cyclomet 50mg Tablet\r
Cortor 10mg Tablet\r
Cutin 20 Tablet\r
Cortium 6 Tablet\r
Clopiz Plus Tablet\r
Clobanil 5mg Tablet\r
Clindapene Gel\r
Colicare 10mg/40mg Tablet\r
Citadep 10mg Tablet\r
Caregalin-M Tablet\r
Cinzep 0.5mg Tablet\r
Comcet 5mg Tablet\r
Ciaz Duo Eye Drop\r
Chloromycetin 250mg Capsule\r
Cetgo-M Tablet\r
Cutel H 40mg/12.5mg Tablet\r
Chromet 500mg Tablet\r
Cetvin-M Tablet\r
Clonar 0.5mg Tablet\r
Cbc Pam 500mg Injection\r
Celcort 6mg Tablet\r
Coldanir Plus Tablet\r
Cuflin D Syrup\r
Coldhit Tablet\r
Cit 10mg Tablet\r
Concid 40mg Tablet\r
Coldact Plus Suspension\r
Coldlec Syrup\r
Congy L Tablet\r
Cloxide 10mg Tablet\r
Ciclorox 1% Cream\r
Cysmide 50mg Tablet\r
Calmpax ES Tablet\r
Cezur 0.5mg Tablet\r
Cata-Dict 0.1 Tablet\r
Cyron Syrup\r
Cetram 10mg Tablet\r
Caregalin Plus Tablet\r
Cindom 15mg/20mg Tablet\r
Coolant 500mg Tablet\r
Clozid 0.25mg Tablet\r
Clonav 0.5mg Tablet\r
Calsym-Plus Soft Gel Capsule\r
Cnlev 500mg Tablet\r
Clomi Q 10 Tablet\r
Cardilox 12.5 Tablet\r
Cinrab 20mg Tablet\r
Combinac 50mg/500mg Tablet\r
Coolgel A Suspension\r
C Zin 10mg Tablet\r
Cypor T Syrup\r
Cetritop 10mg Tablet\r
C Pam 0.5mg Tablet\r
Cofryl Syrup\r
Clonax-M Tablet\r
Cozycof Syrup\r
Carespas-Plus Tablet\r
Carbamac 300mg Tablet\r
Corset 6 Tablet\r
Cyclon 2.5 mg/5 mg/10 mg Tablet\r
Centra P 325 mg/37.5 mg Tablet\r
Clam 0.5mg Tablet\r
Clopcare A 150mg/75mg Tablet\r
Ccb 5mg Tablet\r
Carkozom 10 Tablet\r
Cilovas 10mg Tablet\r
Coldax 2.5mg/5mg/10mg Tablet\r
Ctuss Syrup\r
Cycoline Syrup\r
Clinadd-AP Gel\r
Comantrel-T Tablet\r
Coldiz Tablet\r
Capro 500mg Tablet\r
Chloramit H 12.5mg/5mg Tablet\r
Cleps 0.5mg Tablet\r
Cilidus 10mg Tablet\r
Codin T Syrup\r
Calciron Plus Tablet\r
Captivate Max Soft Gelatin Capsule\r
Cilavas 10 Tablet\r
Cistaz 100mg Tablet\r
Clopinox-A Capsule\r
Cyclopen 20mg/500mg Tablet\r
Celemix Infusion\r
Cetnez 5mg Tablet\r
Cypoben Plus Syrup\r
Coldant Syrup\r
Cytogem 1000mg Injection\r
CINABEST-DM 10MG/20MG TABLET\r
Clonasig Plus Tablet\r
Celestone 0.5mg Oral Drops\r
Clopan Cream\r
Cpg 75mg Tablet\r
Clopidol 75mg Tablet\r
Coatz 500mg/5ml Suspension Sugar Free\r
Cilforth-T Tablet\r
C-Hop Vaginal gel\r
Celodate 20 Injection\r
Cardical-AM Tablet\r
Critor MR 60mg/4mg Tablet\r
Caxeta 500mg Tablet\r
Cuticet 5mg Tablet\r
Clofenac R 100mg Tablet\r
Cinetor P 60mg/325mg Tablet\r
Cycloben 15mg Capsule\r
Corsa-T 10mg/40mg Tablet\r
Conaspas Plus 10mg/250mg Tablet\r
Chest Tablet\r
Calmpax-P Tablet\r
Cyclomol 20mg/500mg Tablet\r
Coryl Tablet\r
Cortasyl 6mg Tablet\r
Coldee Tablet\r
Cargrel AV 10mg/75mg Tablet\r
Cetliv M 5mg/10mg Tablet\r
Calpine Tablet\r
Cortista 6mg Tablet\r
Clomi 50mg Tablet\r
Carisol 350mg Tablet\r
Calsid Tablet\r
Carzec 3.125 Tablet\r
Cilnep-Trio Tablet\r
Clodibiotic Ear Drop\r
Canace-TH8 Tablet\r
Capnat 500mg Tablet\r
Cortim 4mg Tablet\r
Cyptric Syrup\r
Citiron Plus 500mg/800mg Tablet\r
Cetafen 650mg Tablet\r
Coldcare 25mg/2mg/500mg/5mg Tablet\r
C Gest 200mg Soft Gelatin Capsule\r
Cyclospas Suspension\r
Candi Plus Cream\r
Coldmax Tablet\r
Cetmac 10mg Tablet\r
Cecelia Plus Tablet\r
Cyclo P 20mg/500mg Tablet\r
Clomet 10mg Tablet\r
Concilet Tablet\r
Codep 37 Tablet\r
Cardioxin 0.25mg Tablet\r
Chlorx 10mg Tablet\r
Celostatin Lar 20mg Injection\r
Coflam 50 mg/500 mg Tablet\r
Celent A 5mg/60mg Tablet\r
Cutiliv Tablet\r
Cytomega 450mg Tablet\r
Cetrix Tablet\r
Celdef 6mg Tablet\r
Coxking PG 75mg/60mg Tablet\r
Coldest Tablet\r
Calzomix Soft Gelatin Capsule\r
Consivas-F Tablet\r
Colace Plus Syrup\r
Clotmic MF 500mg/250mg Tablet\r
Conjuvent 5mg/10mg Tablet\r
Citled 10mg Tablet\r
Colipam Forte Tablet\r
Cabdual 40mg Tablet\r
Centamol Drop\r
Clopisol 75mg Tablet\r
Cetlief-MT Tablet\r
Coldfar-Forte Tablet\r
Chymowin Plus Tablet\r
Cardiam 5mg Tablet\r
Custat 10mg Tablet\r
Cettop 10mg Tablet\r
Cetlevo 10mg Tablet\r
Coffact-D Syrup\r
Clomont-FA Tablet SR\r
Cyphos 500mg Injection\r
Capitab 500 Tablet\r
Cilnilor T 10mg/40mg Tablet\r
Ciplar H 40 mg/25 mg Tablet\r
Cargrel 75mg Tablet\r
Cox P 60mg/325mg Tablet\r
Cucet M 5mg/10mg Tablet\r
Clomoska Cream\r
Cetcure MK 5mg/10mg Tablet\r
Colon 20mg Tablet\r
Claglid M Tablet\r
Crinac Plus 4mg/100mg/325mg Tablet\r
Contenel M 500mg/20mg Tablet\r
Cyclonus Cream\r
Carvibeta 3.125 Tablet\r
Console ED 10mg Tablet\r
Carenol 10mg Tablet\r
Chemlet 2.5mg Tablet\r
Coldryl Suspension\r
Cinron-D Tablet\r
Caprelsa Tablet\r
Colibest Tablet\r
Colcet-M Tablet\r
Cypogro Plus Syrup\r
Carpigrel 75mg Tablet\r
Cartico Tablet\r
Cofcold Syrup\r
Celeheal 200 Capsule\r
Cetlong 10mg Tablet\r
Clotilix-M Cream\r
Citola 20mg Tablet\r
Cidiglim M 1mg/500mg Tablet\r
Corfex-M Tablet\r
Colmasis Ointment\r
Ccbest M 10mg/25mg Tablet\r
Coldman Tablet\r
Colip Suspension\r
Cilblock T 10mg/40mg Tablet\r
Cargrel A 75mg/75mg Tablet\r
Childryl ZP Syrup\r
Cyndol 50mg Tablet\r
Coldciz Plus Tablet\r
Capicet 30mg Tablet\r
Cincort 6mg Tablet\r
Clanz 0.5mg Tablet\r
Cetiriz L 5mg Tablet\r
Capiloc 500mg Tablet\r
Clopirel 75mg Tablet\r
Crinac P 100mg/325mg Tablet\r
Carditel A 40mg/5mg Tablet\r
Cutitret 20mg Capsule\r
Celor HD 0.25mg/5mg Tablet\r
Cypocare Syrup\r
Cetgrain 20 mg/500 mg Tablet\r
C Freedo 0.25mg Tablet\r
CP-Cold Tablet\r
Cildipin 10mg Tablet\r
Clobest 75mg Tablet\r
Colam 0.25mg Tablet\r
Captiva 400mg Tablet\r
Cinmin-SR Capsule\r
Coffwin-DXP Syrup\r
Colistat Drop\r
Com-Mps Syrup\r
Cool Rab DXR Capsule\r
Cospas 20mg/500mg Tablet\r
Cetcan 5mg Tablet\r
Calmgut 10mg/20mg Capsule\r
Cetnez M 5mg/10mg Tablet\r
Clofresh Plus Cream\r
Cobitus-NT Tablet\r
Claglid 60mg Tablet MR\r
Capeta Nova 500mg Tablet\r
Cozith 500mg Tablet\r
Cilinimore 20mg Tablet\r
Citcon 5mg Tablet\r
Cit LC 5mg Tablet\r
Cetinof Tablet\r
Carzomib 60mg Injection\r
Coxwave-MR 60mg/4mg Tablet\r
Coldec Plus Tablet\r
Cloxpam 0.5mg Tablet\r
Cetbris 10 Tablet\r
Combimist 2.5mg/500mg Respules\r
Cyclotab DM 80mg/250mg Tablet\r
Calcibac 250mg/100IU Tablet\r
Cyclofit TH Tablet\r
Cytel 40mg Tablet\r
Colsun 650 Tablet\r
Cintop D 15mg/20mg Tablet\r
Cypolin Syrup\r
Celogest 100mg Capsule\r
Cetrekast Tablet\r
Clomiford 50mg Tablet\r
Cinzine-D 15mg/20mg Tablet\r
Clobex 10 Tablet\r
Cyporich Syrup\r
Coxibin 90mg Tablet\r
Carbin 200mg Tablet SR\r
Cure Hot Gel\r
COL 500mg Tablet\r
Clomifem 50mg Tablet\r
Cmvee 450mg Tablet\r
Cardimol Cph 0.25 mg/20 mg Tablet\r
Capigab NT 75mg/10mg Tablet\r
Cetcod-M Tablet\r
C U Cold 5mg/325mg/5mg Tablet\r
Cool Pan 40mg Tablet\r
Cozabal 750mg Tablet\r
Cortigen Eye/Ear Drops\r
Cutiac  Forte Cream\r
Clinviva A Gel\r
Coldnova Tablet\r
Cilatop 10mg Tablet\r
Cof-BR Syrup\r
Cuffzit Syrup\r
Cethist Cold 5mg/325mg/10mg Tablet\r
Cot Cream\r
Cytoniche 450mg Tablet\r
Cytro Syrup\r
Cido Tablet\r
Cilory CT 40 mg/10 mg/12.5 mg Tablet\r
Coldfin Tablet\r
Conaliv 300mg Tablet\r
Cigora 100mg Tablet\r
Cariv 200mg Tablet\r
Cynidip T 10mg/40mg Tablet\r
Cadcof DX Syrup Sugar Free\r
Clindacef A Gel\r
Cardiozen Gold 20 Capsule\r
Cyclochek Capsule SR\r
Cilabest 10mg Tablet\r
Cyclobid Plus Tablet\r
Cuffwall D Syrup\r
Cytoza 6mg Tablet\r
Ciazide XR Tablet\r
Clozen P Tablet\r
Cortyliv-M Tablet\r
Cortypan 4mg Tablet\r
Clodrops Neo Ear Drop\r
Coxitan Tablet\r
Calmwit-H Tablet\r
Cicof D Syrup\r
Carbopa 450mg Injection\r
Clincarb Ear Drop\r
Coxita TH 60mg/4mg Tablet\r
Clopizen Gold 75mg/20mg/75mg Tablet\r
Caretin NT 100mg/10mg Tablet\r
Concovas 5mg Tablet\r
Corphen D Syrup\r
Calmbeta 20 Tablet\r
Clopan DSR Capsule\r
Cyptoss Syrup\r
Clomien Plus Tablet\r
Cypgrow Syrup\r
Chymin Plus Tablet\r
Cudyl 2mg Tablet\r
Cetrimont 5mg/10mg Tablet\r
Czine Tablet\r
Cilinn 10mg Tablet\r
Clozabest 100mg Tablet\r
Cyp Tone Syrup\r
Cofhist DM Syrup\r
C Psorin 100mg Capsule\r
Citly M 5mg/10mg Tablet\r
Cetwin Tablet\r
Citikof-DX Dry Syrup\r
Clavicet M 5mg/10mg Tablet\r
CY Plus Syrup\r
Clozakin 0.5mg Tablet\r
Chlormat 10mg Tablet\r
Coftip-D Syrup\r
Cetmet Cold Tablet\r
Cilaryl 10mg Tablet\r
Cidole 40mg Tablet\r
Coliban 20mg/500mg Tablet\r
Carebet-GC Cream\r
Cilnep-CH Tablet\r
C Tec 10mg Tablet\r
Celvestrant PFS Injection\r
Coflite DX Syrup\r
Cetipen LV 5mg Tablet\r
Coform Syrup\r
Celofem 2.5mg Tablet\r
Clonza 0.25mg Tablet\r
Cypine 5mg Tablet\r
Chlotrip 12.5mg/5mg Tablet\r
Cetgo Tablet\r
Calceto Softgel Capsule\r
Cilobact 50mg Tablet\r
Clomias 25mg Tablet\r
Cinarate 20mg/40mg Tablet\r
Carvi 500mg/50mg Tablet\r
Clonofast 0.25mg Tablet\r
Cisartacil 10mg Injection\r
Conjumed 5 Tablet\r
Cilozar T 10mg/40mg Tablet\r
Cetral 10mg Tablet\r
Cilatop T 10mg/40mg Tablet\r
Carbokem Nova 450mg Injection\r
Cilesta 100mg Tablet\r
Cethol 5mg Tablet\r
Clearmont L 5mg/10mg Tablet\r
Calcipack-XP Softgel Capsule\r
Cobafil NT Tablet SR\r
Clonix 0.5mg Tablet\r
Cyclate Eye Drop\r
Cilidin TCH 40mg/10mg/12.5mg Tablet\r
Cilsam 10 Tablet\r
Car D 50mg/10mg Tablet\r
Cold-Nac Tablet\r
Clonazep 0.5mg Tablet\r
Chilkul 20mg Tablet\r
Cofsiz D Syrup Sugar Free\r
Cilnimet 10mg Tablet\r
Cvroz-Gold 20/75 Capsule\r
Cleno X 0.1% Nasal Drops\r
Caduet 5 mg/10 mg Tablet\r
Cuffwall Tablet\r
Cosar 50mg Tablet\r
Convio 2mg Tablet\r
Clomont-BL Tablet\r
Cipliv Syrup\r
Caddy 20mg Capsule\r
Cortin 6 Tablet\r
Clores 10mg Tablet\r
Clonatrix 0.5mg Tablet\r
Carryl 60mg Tablet MR\r
Calcisafe-CT Tablet\r
Cyclopen Eye Drop\r
Colwin Drop\r
Cetimax 10mg Tablet\r
Clovir Eye Gel\r
Cyclophil 100mg Capsule\r
Cetwin M 5mg/10mg Tablet\r
Clomova 25mg/50mg Tablet\r
Clonet 50mg Tablet\r
Cobalvit GT 300mg/500mcg Tablet\r
Cortibrook 6mg Tablet\r
Citrex Tablet\r
Cento 10mg Tablet\r
Cyp UP Syrup\r
Ciligold T 10mg/40mg Tablet\r
Coughtica-D Syrup\r
Cactra-SP Tablet\r
Cystowin M Tablet\r
Cisa MPS 10mg/125mg Tablet\r
Clopifine 75mg Tablet\r
Cadcold Tablet\r
Concid D 10 mg/40 mg Tablet\r
Cytron Syrup\r
Clopiklot-A 75mg/75mg Tablet\r
Cotrilo 10 Tablet\r
Capinol LA 40mg Tablet\r
Coxitas 90mg Tablet\r
Cyclosym TX Tablet\r
C-Ketocare Medicated Soap\r
Cyclosun Tablet\r
Coldawin 5mg/10mg/325mg Tablet\r
Cizamon Tablet\r
Calcisafe-CT Softgel Capsule\r
Cyendiv 150mg Soft Gelatin Capsule\r
Cidney 10mg Tablet\r
Clobon 10mg Tablet\r
Clopicare 75mg Tablet\r
Civido 15mg/20mg Tablet\r
Circular-L Tablet\r
Cuffwall AX Syrup\r
Carebet-M Plus  Cream\r
Celact 200mg Capsule\r
Cobold D Syrup\r
Coxiblu TH 60mg/4mg Tablet\r
Coryl CZ Tablet\r
Colica Syrup\r
Cholip 10mg Tablet\r
Cypo UP Syrup\r
Cozymin Vapocaps Capsule\r
Cetrocare 0.25mg Injection\r
Cortipure 6mg Tablet\r
Caditor ASP 10mg/75mg Capsule\r
Conformin-SR 500 Tablet\r
Culex D 10mg/20mg Tablet\r
Cilnip 10mg Tablet\r
Cortrik 6mg Tablet\r
Cinitide Tablet\r
Cyclominol 20mg Tablet\r
Clopigrel A 75 mg/75 mg Capsule\r
Cupine 5mg Tablet\r
Clotweet 0.25mg Tablet MD\r
Convaclon 0.5mg Tablet\r
Carboplan 150mg Injection\r
Clotazole 100mg Tablet\r
Cosal-Skora 6% Skin Cream\r
Clovis-S Tablet\r
Cismax 50mg Injection\r
Captol 650 Tablet\r
Cognisart MT 50 Tablet\r
Calm Spas Tablet\r
Cirowax Ear Drop\r
Clintin A Gel\r
Core 6mg Tablet\r
Clonopam 0.5mg Tablet\r
Coroxib P 60mg/325mg Tablet\r
Cardiorostin C 10 Capsule\r
Carbarem 100mg/2mg Tablet\r
Cgros 10mg Tablet\r
Chipsin-D Tablet\r
Clinovin 0.5mg Nasal Drops\r
Captoglo 25mg Tablet\r
Cox Shot TH 60mg/4mg Tablet\r
Cytalon 100mg Injection\r
Cufril D Syrup\r
Chloramit 25mg/10mg Tablet\r
Cocain Oral Gel\r
Colif 20 mg/500 mg Tablet\r
Cyclotar 20mg/325mg Tablet\r
Calcab Soft Gelatin Capsule\r
Chemofit 250mg Tablet\r
C Met 400mg Tablet\r
Caditor Ez 20mg/10mg Tablet\r
Cetiriz D 5 mg/120 mg Tablet\r
Cypson-L Syrup\r
Cilzen 10 Tablet\r
Cytel H 40mg/12.5mg Tablet\r
Cortifox 6 Tablet\r
Cilory M 10mg/25mg Tablet\r
Cenzit M 0.5mg/10mg Tablet\r
Cyclogik Eye Drop\r
Cetwet M 5mg/10mg Tablet\r
Cholstat 10mg Tablet\r
Cortisal 6 Tablet\r
Cebrum 10mg Tablet\r
Clomef 10mg/250mg Tablet\r
Capex-C Tablet SR\r
Cofix-DX Syrup\r
Cetzin 10mg Tablet\r
Carved 3.125 Tablet\r
Comcid 20mg Tablet\r
Cetoz L 5mg Tablet\r
Chemogef 250mg Tablet\r
Comantrel 100 Capsule\r
Ccd 2.5mg/5mg/10mg Tablet\r
Celicx 200 Capsule\r
Curepan 40mg Tablet\r
Cyclomax 20mg/500mg Tablet\r
Contus Paed Linctus\r
Cnpinex 2.5mg Tablet\r
Cobatil-G Tablet\r
Cisglan 50mg Infusion\r
Cimetiget 400mg Tablet\r
Cetimon 10mg/5mg Tablet\r
Cilozar M 10mg/50mg Tablet\r
Cardiopil 10mg Capsule\r
Cilnibeat T 10mg/40mg Tablet\r
Crocon 200mg Capsule\r
C Zine 50mg Tablet\r
Corsa 5mg Tablet\r
Clovin-A Gel\r
Cydol Syrup\r
Carecold Tablet\r
Ciz LE Tablet\r
Ciladoc 10mg Tablet\r
Cethol M 5mg/10mg Tablet\r
Copax 0.5mg Tablet\r
Cetadep 10mg Tablet\r
Cgmide 1.5mg Tablet SR\r
Citalop 5mg Tablet\r
City L 10mg Tablet\r
Captiva ES 30mg/40mg Capsule\r
Calcirest 60000IU Tablet\r
Cinnar D 15mg/20mg Tablet\r
Cyponage Syrup Sugar Free\r
Cipo-CF Cream\r
Cetcor L 5mg Tablet\r
Clopiday CV 10mg/75mg Tablet\r
Colinorm Tablet\r
Cyclop 20 mg/500 mg Tablet\r
Coxking MR 60mg/4mg Tablet\r
Cyptone Plus Syrup\r
Coldanir Total Tablet\r
Clamet 80mg/500mg Tablet\r
Cool Pan-DXR Capsule\r
Clozole Ear Drop\r
Corphex Syrup\r
Cinnarest D 10mg/20mg Tablet\r
Cotaspirin 500mg Tablet\r
Clinep 10mg Tablet\r
Citlense-M Tablet\r
Cynomin Gold Soft Gelatin Capsule\r
Cozee 120mg Tablet\r
Carbium 500mg Tablet\r
Cizodep 50mg Tablet\r
Cortomine Forte 0.5mg Tablet\r
Cyclid 5mg Tablet\r
Cosmelite TX Tablet\r
Claridin AM Syrup\r
Conivas 10mg Tablet\r
Calbonate Softgel Capsule\r
Cetrohex M 5mg/10mg Tablet\r
Clofenac P 50 mg/500 mg Tablet\r
Cyclocel 500mg Injection\r
Cinarin 75mg Tablet\r
Cingo D 15mg/20mg Tablet\r
Cortiple 1% Cream\r
Cetriva-L Tablet\r
Cyclotak Eye Drop\r
Cufflin Syrup\r
Conimont L 5mg/10mg Tablet\r
Cetchem 5mg Tablet\r
Cliaid Trio 40mg/10mg/12.5mg Tablet\r
Curadol 650 Tablet\r
Cididap M 10mg/500mg Tablet\r
Cobalmax-NT Tablet\r
Clomit 25mg Tablet\r
Cintawin 1mg Tablet\r
Closis Plus Tablet\r
Cufsyp D Syrup\r
Celegra 180mg Tablet\r
Cilstar 10mg/40mg Tablet\r
Cobitus-PNT Tablet\r
Cetricold-P 500 Tablet\r
Cetritab 10mg Tablet\r
Cinz 25mg Tablet\r
Cil CB 10mg Tablet\r
Cardidop Injection\r
Cyrate Oral Drops\r
C-Well Eye Drop\r
Corzi 500mg Tablet\r
Cetq-LM Tablet\r
Cycol Syrup\r
Colpep Spas Tablet\r
Clinitis M 10mg/50mg Tablet\r
Cilatone 10 Tablet\r
Celoside 100 Injection\r
Carcet Forte Tablet\r
Cytomab 500mg Injection\r
Ceptimmun 500mg Tablet\r
Cufrio-DX Syrup\r
Colchifan ET 60mg/4mg Tablet\r
Cilarem 10mg Tablet\r
Colwin 10 mg/40 mg Tablet\r
Clomip 25mg Tablet\r
Capcold-D Syrup\r
Cetric M 5mg/10mg Tablet\r
Control VG Tablet\r
Carmaz 200mg Tablet\r
Creo 200mg Tablet\r
Cemol 500mg Tablet\r
Cezor Plus 5mg/10mg Tablet\r
Carelol 25mg Tablet\r
Cardiron 6.25mg Tablet\r
Colpan 40 Tablet\r
Cetmin-M Tablet\r
Celdaz 500 Injection\r
Clopixol 100mg Injection\r
Clidox M 5 mg/2.5 mg Tablet\r
Cydil Plus Syrup\r
Cylip P 1.5 mg/55 mg Drop\r
Cyvin Syrup\r
Cinpax 3mg/40mg Capsule\r
Capehope 500mg Tablet\r
Cent 10mg Tablet\r
Carecof Syrup\r
Con Biotic Ear Drop\r
Cobsa NT 400mg/10mg Capsule\r
Cardules 5mg Capsule\r
Cetlong L 5mg Tablet\r
Celocet M 5mg/10mg Tablet\r
Cilnapa 10mg Tablet\r
Cosalon 50mg Tablet\r
Clonetic 0.25mg Tablet\r
Cobus G 300mg/750mcg Tablet\r
Cogneurone PNT 75mg/10mg/1500mcg Tablet\r
Cardiolax  Granules Orange\r
Clinmi Skin A Gel\r
Cetemed 10mg Tablet\r
Citri A 10mg Tablet\r
Clobe XL Ointment\r
Coffix-T Syrup\r
Cgmac P 37.5mg/325mg Tablet\r
Contrapill 200mg Tablet\r
Catchliv 300mg Tablet\r
Coxisafe MR 60mg/4mg Tablet\r
Colday Tablet\r
Clomifril 10mg Tablet\r
Cyp-Diet Syrup\r
Carvidex 12.5mg Tablet\r
Cetmet XP Syrup\r
Cetricon 10mg Tablet\r
Caboo 450mg Injection\r
Codiclo S 50mg/10mg Tablet\r
CP 650mg Tablet\r
Cenzit 0.5mg Tablet\r
Clofresh Rapid Cream\r
Cetrizen M Syrup\r
Closera 50 mg/10 mg Tablet\r
Capirab 20mg Tablet\r
Cizamon LC Syrup\r
Cutri 20mg Capsule\r
Cuzide-SR Tablet\r
Cool Rab 20mg Tablet\r
Caat Asp 75 Capsule\r
Cumetil 5mg Tablet\r
Cognitune 60mg/800mg/5mg Tablet\r
Cylin Syrup\r
C Hep T Syrup\r
Cilajen 10mg Tablet\r
Chilmol 250mg/5ml Suspension\r
Cefed  Tablet\r
Corun-D Syrup\r
Citrolac K Syrup\r
Cine 25mg Tablet\r
Cilonic Gel\r
Camlodip 5mg Tablet\r
Cucid 20mg Tablet\r
Cool OS Syrup\r
Capicare Plus 250mg/250mg Tablet\r
Cinazac Plus 20mg/40mg Tablet\r
Clotas Plus HD 0.25mg/10mg Tablet\r
Clopiron 75 Tablet\r
Cilicad 10mg Tablet\r
Clearflam Plus 50mg/325mg Tablet\r
Contragesic Tablet\r
Cardichem 6.25mg Tablet\r
Cypdine Syrup\r
Cyporid Syrup\r
Conitrex 25mg Tablet\r
Conxit Plus 0.5mg/10mg Tablet\r
Cypotec Syrup\r
Coldnac-A Nasal Drops\r
Clovcyp Syrup\r
Cipgo Syrup\r
Camnox-P Tablet\r
Cobitus-GNT Tablet\r
CN Cyclo 1% Cream\r
Clopiheart 75mg Tablet\r
Collpure Tablet\r
Cicomist 1% Cream\r
CM-Plus Soft Gelatin Capsule\r
Celmon-FX Tablet\r
Cilpin 10 Tablet\r
Coldina Cough Syrup\r
Cyclopar 20mg/500mg Tablet\r
Cartel-H Tablet\r
Cilonol 100mg Tablet\r
Cornil Tablet\r
Cypodin Syrup\r
Clopigard AP 75 mg/75 mg Tablet\r
Conee 25mg Tablet\r
Children's Combipain Suspension Orange\r
Cutspas-DM Tablet\r
Cobus Plus 75mg/10mg/1500mcg Tablet\r
Cortifort 6 Tablet\r
Cardin A 5mg/50mg Tablet\r
Cal-X 120mg Tablet\r
Clovis-P Tablet\r
Coxaday-P Tablet\r
Czep 10mg Tablet\r
Cilovas T 10mg/40mg Tablet\r
Cytarine 500mg Injection\r
Cizine 25mg Tablet\r
Clirax 5mg/2.5mg Tablet\r
Cortishort 6mg Tablet\r
Cureformin 500mg Tablet SR\r
Cydase 50mg/10mg Tablet\r
Cilivio 10mg Tablet\r
Clogrel 75 Tablet\r
Cilovas-MT 25 Tablet ER\r
Cetphar-M Tablet\r
Cofsy DX Syrup\r
Cilnicab Beta 10 mg/50 mg Tablet\r
Capostat 500mg Tablet\r
Cetom-L 5mg Tablet\r
Conzole B Lotion\r
Cfd 6mg Tablet\r
Clonogem Plus  0.5 mg/10 mg Tablet\r
Combinam 400 mg/325 mg Tablet\r
Cyposure Syrup\r
Cytrus Syrup\r
Cozyset-NS Tablet\r
Ctcom 10mg Tablet\r
Chloramax 2mg Tablet\r
Cmvigone 450 Tablet\r
Cmvir 450mg Tablet\r
Citrax LM Syrup\r
Cilatoz 50mg Tablet\r
Contel 40mg Tablet\r
Clopidox-AS 75/75 Tablet\r
Combihale FF 125 Inhaler\r
Coldnes Tablet\r
Celginase 10000IU Injection\r
Capin Plus 750mcg/75mg Capsule\r
Concyst 2mg Tablet\r
Cumet F Cream\r
Clindiros 5mg Tablet\r
Cecef 1000mg Injection\r
Colcoside 8mg Capsule\r
Creamalgin DL Gel\r
Carygest 200mg Tablet SR\r
Coldnac Plus Tablet\r
Cortus 6mg Tablet\r
Copil A Forte Tablet\r
Celicard 200mg Tablet\r
Cytadine-TS Syrup\r
Chymobel Plus Tablet\r
Celostatin 10mg Injection\r
Clomol S 50 mg/10 mg Tablet\r
Citoz FC Cream\r
Cyclosun Drop\r
Closidin 100mcg Tablet\r
Ciligold 10mg Tablet\r
Cozac AZ 0.25mg/20mg Tablet\r
Clitor 10mg Tablet\r
Cilabest T 10mg/40mg Tablet\r
Cilniright M 10mg/50mg Tablet\r
Cadiplex Injection\r
Clonia 100mg Tablet\r
Cervas 150mg Tablet\r
Cugrel 75mg Tablet\r
Cort-B 0.5mg Tablet\r
Caremon LC 5mg/10mg Tablet\r
Covate-C Lotion\r
Ceticare Plus-DS Oral Suspension\r
Caprab-DSR Capsule\r
Citimed Cold Tablet\r
Cetzet 10mg Tablet\r
Cozymin AF Drop\r
Cinex D 15mg/20mg Tablet\r
Citolex 10mg Tablet\r
Clearmist FZ Nasal Drops\r
Cadipar 650mg Tablet\r
Combit 5mg/325mg/10mg Tablet\r
Ctron-MD Tablet\r
Carvas 6.25mg Tablet\r
Chemliv Tablet\r
Canali D 30mg/40mg Capsule SR\r
Cloridone 12.5mg Tablet\r
Colicon Drop\r
Clinispect T 10mg/40mg Tablet\r
Cofix D Syrup\r
Citograph Plus 0.5mg/10mg Tablet\r
Coffwin Syrup\r
Cutimom 0.1% Cream\r
Clopar P Tablet\r
Clono 0.5mg Tablet\r
Cofross-T Syrup\r
Cgrab-DSR Capsule\r
Coravas 10mg Tablet\r
Carbis 1000mg Tablet\r
Clopisa 150mg/75mg Capsule\r
Clofresh Advance Cream\r
Calridol 500mg Infusion\r
Calio 500mg Tablet\r
CINZY FORTE 75MG TABLET\r
Coszit 500mg Tablet\r
Coldcure Tablet\r
Clopido 75mg Tablet\r
Cozarik 100mg Tablet\r
CZ L 5 mg/120 mg Capsule\r
Cardifine 3.125mg Tablet\r
Clopitrix 75mg Tablet\r
Cypozit Syrup\r
Cold Tech 5mg/325mg/5mg Tablet\r
Cell D 30mg/40mg Capsule SR\r
Cipflam Tablet\r
Ciprin 250mg Tablet\r
Cystop-A Tablet\r
Cebalol 20mg Injection\r
Cudworth Capsule SR\r
Caludec 50mg Tablet\r
Cirin 25mg Tablet\r
Captiva D 30mg/40mg Capsule SR\r
Culiv VD 300mg Tablet\r
Cough DM Junior Syrup\r
Coastat Plus 500 mg/250 mg Tablet\r
Clotnil A 75mg/75mg Tablet\r
Clonib 5mg Tablet\r
Cofev 100mg/500mg Tablet\r
Cidken Oral Gel\r
Cilivio TS 10mg/40mg Tablet\r
Citephi D Syrup\r
Cilozar 20mg Tablet\r
Calmese 2mg Injection\r
Cad Race 5 Tablet\r
Cythral 500mg Tablet\r
Caldisig Nano Shot\r
CZap 0.5mg Tablet\r
Cartwin Tablet\r
Car-Race 2.5mg Tablet\r
Cetlief-F Tablet\r
Cinnaritus-D Tablet\r
Coxglen 90 Tablet\r
Cygest 200mg Capsule\r
Conjya 0.625mg Tablet\r
Curasil Gel\r
Clobazap 5mg Tablet\r
Conitryn 10mg Tablet\r
Corylate Plus Tablet\r
Clonizole 100 Tablet\r
Credliv 300mg Tablet\r
Cytotect 10% Injection\r
Calcure 1250mg/250IU Tablet\r
Clopiheart AS 150mg/75mg Tablet\r
Cortinix-S Ointment\r
Cinagen-D Tablet\r
Caprostat Injection\r
Cyrate Syrup\r
Clitrip NT 75mg/10mg Tablet\r
Clovis-SP Tablet\r
Cypocas Syrup\r
Cine D Tablet\r
Cetsol Tablet\r
Cadlactin Plus Syrup\r
Calhunt Tablet\r
Chilkul ED Capsule\r
Celide P 100mg/500mg Tablet\r
Ciptone Syrup\r
Cetchem M 5mg/10mg Tablet\r
Cyclosol 20mg/500mg Tablet\r
Corlin 2.5mg Tablet\r
Colestol 100mcg Tablet\r
Clozil Beta 0.5mg/20mg Tablet\r
Cortinom 6 Tablet\r
Cypton L Syrup\r
Cyphoden Syrup\r
Clog T 250mg/250mg Tablet\r
Captomer 50mg Tablet\r
Colixin Mps 20 mg/500 mg/40 mg Tablet\r
Chesclar M 10mg Tablet\r
Chesclar EC 5mg/10mg Tablet\r
Cool Rab-IT 20mg/150mg Capsule\r
Capizole D 10mg/20mg Capsule\r
Coldfens-DM Syrup\r
Clidore 5mg/2.5mg Tablet\r
Capcel 500 Tablet\r
Condryl L Syrup\r
Cartil 400mg Tablet SR\r
Clonanza Plus 0.5mg/10mg Tablet\r
Chemcold Plus Tablet\r
Cgtran 500mg Tablet\r
COSKLOT T 500MG TABLET\r
Clincent A Gel\r
Clomed ES 0.5mg/10mg Tablet\r
Codomolindon 500 mg/10 mg Tablet\r
Carbokem Novo 150mg Injection\r
Cymed Syrup\r
Cyponol Syrup\r
Cofodd D Syrup\r
Cofmin D Syrup\r
Celrab-D Capsule SR\r
CLCD Ear Drop\r
Cetvin-LM 5mg/10mg Tablet\r
Cirovin 0.1% w/v Nasal Drops\r
Clairmel Cream\r
Clotnil 75mg Tablet\r
Chymowin DP Tablet\r
Cetrazyn 5mg Tablet\r
Cilnip TM 10mg/40mg Tablet\r
Clonec P 100mg/325mg Tablet\r
Cartidure Tablet\r
Ctasorin 100mg Tablet\r
Cortilog 4mg Tablet\r
Clygan 1.5mg Gel\r
Clyora-DX Syrup\r
Cardiolol 2.5mg Tablet\r
Chlordize 10 Tablet\r
Cureformin MC 500mg/750mcg Tablet SR\r
Ccgesic M Tablet\r
Cildipin T 10mg/40mg Tablet\r
Cytaneon 100mg Injection\r
Corodil 2.6mg Tablet\r
Clinispect 10mg Tablet\r
Clinitis T 10mg/40mg Tablet\r
Cetide 0.25mg Injection\r
Clordise 25mg Tablet\r
Custat F 160mg/10mg Tablet\r
Clomate 50mg Tablet\r
Cofnar Syrup\r
Curelite Syrup\r
Combigel 10% Gel\r
Cox SP 60mg/10mg Tablet\r
Calbloc 5mg Capsule\r
Cts Syrup\r
Cetrizen A 5mg/75mg Tablet\r
Colent-ISR Capsule\r
Ceron Syrup\r
Celkast Tablet\r
Carvel 6.25mg Tablet\r
Carbolith 450mg Tablet SR\r
Cyclomune 50mg Tablet\r
Cetcare 10mg Tablet\r
Cypup TR Syrup\r
Creol 500mg Tablet\r
Caprin Flush 1000IU Injection\r
Colina Oral Drops\r
Coxivir 90 Tablet\r
Curipan-DSR Capsule\r
Coldish N Tablet\r
Carvdol 6.25mg Tablet\r
Cadkof DX Syrup\r
Cgfin 5mg Tablet\r
Curaside ET 60mg/4mg Tablet\r
Ciazide M Tablet\r
Cazithro 500mg Tablet\r
Coftex-AG Syrup\r
Carnil Plus 100mg/500mg Tablet\r
Cortem 100mg Injection\r
Cytospas 80mg/250mg Tablet\r
Coriza Suspension\r
Ceto 500mg Tablet\r
Cutin F 10mg/160mg Tablet\r
Cynthogest 300mg Tablet SR\r
Colitab MF 10 mg/250 mg Tablet\r
Curecid D 10mg/20mg Capsule\r
Coba C Injection\r
Cliaid 10mg Tablet\r
Cypak Syrup\r
Cortlife 6 Tablet\r
Cuftec DX Syrup\r
Cefdipar 300mg Capsule\r
Calmod 5mg Tablet\r
Cufrax-D Syrup\r
Cucid DM 10mg/20mg Capsule\r
Clidox 2.5 mg/5 mg/10 mg Tablet\r
Citox 20mg Tablet\r
Clonzy 0.5mg Tablet\r
Cglim 1mg Tablet\r
Cardin 0.25mg Tablet\r
Coughlin DX Syrup\r
C Baz 10mg Tablet\r
Corto-Quinol Ointment\r
Cinidom 15 mg/20 mg Tablet\r
Clop A 150mg/75mg Tablet\r
Combivir 150 mg/300 mg Tablet\r
Capcid D 30mg/20mg Tablet\r
Cintal D 15mg/20mg Tablet\r
Clotin Ear Drop\r
Chymotis-DP Tablet\r
Cipdol Syrup\r
Cypan 40mg Tablet\r
Cognisart AMH Tablet\r
Cetrich 10mg Tablet\r
cizine L 5mg Tablet\r
Copod Syrup\r
Cutric 10mg/1mg Tablet\r
Coxinate 90 Tablet\r
Chlosan Plus 5mg/2.5mg Tablet\r
Cos-D Syrup\r
Camifort N Tablet\r
Coz 20mg Capsule\r
Conifexa 120mg Tablet\r
Cofease D Syrup Sugar Free\r
Clozact 100mg Tablet\r
Confinex 1 Tablet\r
Covaz Tablet\r
Carespas Oral Drop\r
Coldnem NF Tablet\r
Cutifen 180mg Tablet\r
Consium 100mg Injection\r
Cobsa G 300mg/750mcg Tablet\r
Capget 500mg Tablet\r
Cardicure 5mg Tablet\r
Cetril M 5mg/10mg Tablet\r
Cardiplan 40mg Tablet\r
Citrex LM 5mg/10mg Tablet\r
Cyclotag 100mg Capsule\r
Coolcid Gel\r
Campy 20mg Tablet DT\r
Cobvit G 300mg/500mcg Tablet\r
C & C DX Syrup\r
Cortosept 6mg Tablet\r
Ciroline Syrup\r
Cetbiz-M Tablet\r
Cutifute Cream\r
Clowell S 50mg/10mg Tablet\r
Cozadef 6mg Tablet\r
Carden 50mg Tablet\r
Cognisart 40mg Tablet\r
Ceptimmun S 360mg Tablet\r
Coldip Tablet\r
Coravog GM 1mg/500mg/0.3mg Tablet\r
Cartiken D Tablet\r
Carten 50mg Tablet\r
Corfen NS Tablet\r
Codez Syrup\r
Cinnifit-D 15mg/20mg Tablet\r
Cinaride 1mg Tablet\r
Celia 0.5mg/10mg Tablet\r
C Dom 15mg/20mg Tablet\r
Conivog-MG3 Tablet SR\r
Cortyspas Tablet\r
Chilcold DS Syrup\r
Carveford 3.125mg Tablet\r
Cyptoz Syrup\r
Cglit 15mg Tablet\r
Cilanef 10 Tablet\r
Coldiva Tablet\r
Cvl 6.25mg Tablet\r
Ciporil Plus Syrup\r
Cbmol 1000mg Infusion\r
Cukof DM Syrup\r
Corkast M 5mg/10mg Tablet\r
Ciledge CT 6.25mg Tablet\r
Ceton P Tablet\r
Combitram 325mg/37.5mg Tablet\r
Cyrozit 500 Tablet\r
Curome 500mg Tablet\r
Cetnar M 5mg/10mg Tablet\r
Capiright 500mg Tablet\r
Capze 500mg Tablet\r
Cilnimat M 10mg/50mg Tablet\r
Cetriwin 10mg Tablet\r
Cardivax 20mg Tablet\r
Cofzar DX Syrup\r
Cyquel 25mg Tablet\r
Cachpar 500mg Tablet\r
Centwin Suspension\r
Card AT  Tablet\r
Capoten 200mg Tablet\r
Combizox Tablet\r
Cyporax Syrup\r
Cetzed 5mg Tablet\r
Coftrit Syrup\r
Cubal Plus 300mg/500mcg Tablet\r
Clazer 300mg Tablet\r
Celtos-D Syrup\r
Combihale FF 100 DPI Capsule\r
Cinon 25mg Tablet\r
Camlo 5mg Tablet\r
Cave 12.5 Tablet\r
Codylex Plus 2 mg/325 mg Tablet\r
Cilpin T Tablet\r
Cuflin-D Soft Gelatin Capsule\r
Cofraj Syrup\r
Croxy Syrup\r
Clopen 0.5mg Tablet\r
Colosafe 20mg Tablet\r
Closar 20mg/500mg Tablet\r
Colfrin Syrup\r
Cliaid T 10mg/40mg Tablet\r
Citrax-L Tablet\r
Cylnida 10 Tablet\r
Celkob 200mg Tablet\r
Cvroz ASP 75 Capsule\r
Carbocon 500mg Tablet\r
Cosorex Plus Syrup\r
Cypotran Drop\r
Clobanig 10mg Tablet\r
Cenorol 4mg Tablet\r
Clozcare 25mg Tablet\r
Cortis-MP Tablet\r
Citrax 10 Tablet\r
Cardiplet A Tablet\r
Coli S 50mg/10mg Tablet\r
Cortisoft F Cream\r
Cilnifit 5mg Tablet\r
Carticost-D Capsule\r
Cg-Mac 50mg Tablet\r
Ceolet 2.5mg Tablet\r
Cypol T Syrup\r
Cortiwor 6 Tablet\r
Clincheek - T Cream\r
Cholidol 150mg Tablet\r
Cilbest 10mg Tablet\r
Cardilol 5mg Tablet\r
Clobacare 10mg Tablet\r
Cardiwell 75mg Tablet\r
Corvus 6mg Tablet\r
Conivas CV 10mg/75mg Tablet\r
Celrab-IT Capsule\r
Cetemed AM Tablet\r
Cilniheal 10 Tablet\r
Cetline 10mg Tablet\r
Conim P 100 mg/500 mg Tablet\r
Cule 500mg Tablet\r
Cedo Plus 5mg/500mg/50mg Tablet\r
Coldlift Plus Tablet\r
Carryl MP 60mg/15mg/500mg Tablet SR\r
Cenact P 50mg/325mg Tablet\r
Cinaz D 15mg/20mg Tablet\r
Colifine 10mg/325mg/250mg Tablet\r
Conicain S 1000mg Syrup\r
Curezide M 40mg/500mg Tablet\r
Clofre Tablet\r
Cadigesic Gel\r
Cofred Syrup\r
Cirudca 300mg Tablet\r
Citrimin D Tablet\r
Cyvid Syrup\r
Cefenac-Cold Tablet\r
Cortidac 1% Cream\r
Cintazide 1mg Tablet\r
Corditel Trio 40mg/5mg/12.5mg Tablet\r
Cibromint MF 10mg/120mg/200mg Tablet\r
Cholic 300mg Tablet\r
Clonir 0.5mg Tablet\r
Carry 100mg Tablet\r
Clomin 20 mg/500 mg Drop\r
Clospas Oral Drops\r
Cghest 16mg Tablet\r
Clopinox 75mg Tablet\r
Colicet Tablet\r
Ccad 10mg Tablet\r
Curecold Tablet\r
Clomistar 25mg Tablet\r
Calm U 0.5mg/10mg Tablet\r
Clip T 10mg/40mg Tablet\r
Ciocof 100mg/2.5mg/8mg Tablet\r
Cofdex P Expectorant\r
Cianlevo 5mg Tablet\r
C Deep 10mg Tablet\r
Czep F 25mg/10mg Tablet\r
Cobus N 75mg/10mg Tablet\r
Cosodril Cold Syrup\r
Cantocort 6 Tablet\r
Clopitrix E Tablet\r
Cetgo-LC Tablet\r
Corvas 10mg Tablet\r
CLOPIDIL 75MG TABLET\r
Cutifex 120mg Tablet\r
Cetinbro Syrup\r
Cinflex GM Tablet\r
Curenac SP Tablet\r
Cadvas 20mg Tablet\r
Cetrina-LV 5mg Tablet\r
Cardiozen 10 ASP Capsule\r
Cough BM Syrup\r
Chlorvix 12.5mg Tablet\r
Canoliv Syrup\r
Coldvoiz CF Tablet\r
Calcileap Injection\r
Cetricold 5mg/325mg/5mg Tablet\r
Ctz LM 5mg/10mg Tablet\r
Clovin 500mg/125mg Tablet\r
Cyp-Rest Syrup\r
Cis-Atrabloc 20 Injection\r
Cimlin 10mg Tablet\r
Cantop 40mg Tablet\r
Colizine 500mg Tablet\r
Cypmalt Syrup\r
Coldles Plus Tablet\r
Cortsar 6mg Tablet\r
Capivo 500mg Tablet\r
Cardiject 50mg Injection\r
Cetrifos Tablet\r
Citara 20mg Tablet\r
Cinron 25 Tablet\r
Colcoff 5mg/2mg/10mg Soft Gelatin Capsule\r
Colmol 125mg Syrup\r
Carvix 3.125 Tablet\r
Cobazade-NT Tablet\r
Clopep-SP Tablet\r
Clidopil 5 mg/2.5 mg Tablet\r
Colisur Drop\r
Cofpyl-D Syrup\r
Citiron-FX Tablet\r
Calmzee-C Tablet\r
Cucida 0.5mg/10mg Tablet\r
Cardicap 10mg Tablet\r
Cypomak Syrup\r
Chemodoc 120mg Injection\r
Colzin D 15mg/20mg Tablet\r
Cortis-TR Injection\r
Corphen-D Soft Gelatin Capsule\r
Cezin 10mg Tablet\r
Cyporyk Syrup\r
Cypel Syrup\r
Cilvoryl MV 2 Tablet SR\r
Cyclones-TH Tablet\r
Cgpan D 30mg/40mg Capsule SR\r
Cognac 50 Tablet\r
Cilnicaid-Trio Tablet\r
Cuflora 10mg Tablet\r
Copa 0.5mg Tablet\r
Clomeva Q 50mg/50mg Tablet\r
Czpam 0.25mg Tablet\r
Coldarest Tablet\r
Coyfit 6mg Tablet\r
Cee Cee 50mg Tablet\r
Cofrest BM Syrup\r
Coxiblu 90mg Tablet\r
Cefcal-Spas Tablet\r
Coldwar 5mg/325mg/5mg Tablet\r
Contril 5 Tablet\r
Cekrast Tablet\r
Cureloc AM 40mg/5mg Tablet\r
Calcisafe Tablet\r
Canaros 10mg Tablet\r
Clindalen-A Gel\r
Calisor Ointment\r
Clom 75mg Tablet SR\r
Cilavas T 10mg/40mg Tablet\r
Cynaptin 300mg Tablet\r
Candryl-D Syrup\r
Capicyp Syrup\r
Comptil 5mg Tablet\r
Cetmak 10mg Tablet\r
Cenoza 75mg Tablet\r
Codlive Syrup\r
Coget Plus Tablet\r
Cozartan 50mg Tablet\r
Cetham TX 250mg/250mg Tablet\r
Cyclon UT 10 mg/250 mg Tablet\r
Cooltime 0.25mg/20mg Tablet\r
Chinar 5mg/325mg/5mg Tablet\r
Cirkedian Tablet\r
Colonext Oral Drops\r
Candisafe B Ointment\r
Chymova-DP Tablet\r
Coldifen Tablet\r
Clofemol 50 mg/500 mg Tablet\r
Corcid Capsule\r
Cool Drop\r
Cindalin 10mg Tablet\r
Cofrest DM Syrup\r
Cincofen 400 mg/325 mg Tablet\r
Corlon 2mg/ml Injection\r
Cutcold Tablet\r
Cetrihit 5mg/75mg Tablet\r
Closedep Tablet\r
Cortifast 6mg Tablet\r
Clozteo 100 Tablet\r
Citcold Syrup\r
Czine A 5mg/60mg Tablet\r
Cisplan 50mg Injection\r
Cazita 500mg Tablet\r
Cistin L 5mg Tablet\r
Camofen 20mg Tablet\r
Crescita 50mg Injection\r
Cozapine 25mg Tablet\r
Cardiplet Tablet\r
Cetup M 5mg/10mg Tablet\r
Claglid Met 60mg/500mg Tablet\r
Caprogen 500mg Injection\r
Cetq 10mg Tablet\r
Cgcar 3.125mg Tablet\r
Cinus 0.5mg Nasal Drops\r
Cofhist Syrup\r
Cyden Syrup Sugar Free\r
Coldiz DX Syrup\r
Cefid 10mg Tablet\r
Cetcort 6mg Tablet\r
Cycold Tablet\r
Cyhept Syrup\r
Cucort 6mg Tablet\r
Cimetin 200mg Tablet\r
Cezee 200mg/250mg Tablet\r
Cynim-P Tablet\r
Citrox 25mg Tablet\r
Clocit L 0.25mg/5mg Tablet\r
Corditel H 40mg/12.5mg Tablet\r
Cypstar Syrup\r
Celcarb 450mg Injection\r
Caditraz 2.5mg Tablet\r
Corgesic 50mg/325mg Tablet\r
Cut Fat 60mg Capsule\r
Cardibest 3.125mg Tablet\r
Cetliv-A 5mg/75mg Tablet\r
Cili T 10mg/40mg Tablet\r
Coldfienz Tablet\r
Ceptapan 40mg Tablet\r
Conrin Tablet\r
Capecad 500mg Tablet\r
Coldsoft D Syrup\r
Combiset 400mg/325mg/10mg Tablet\r
Clopit 75mg Tablet\r
Celbira Tablet\r
Coxicare 90mg Tablet\r
Coughsee DX Syrup\r
Cycloceta Tablet\r
Car CA  Syrup\r
Celdach 100mg Injection\r
Ctlevo 5mg Tablet\r
Coldrum Tablet\r
Conitore Plus 50mg/10mg Tablet\r
Calbimide 50mg Tablet\r
Clopitex-A 75 Capsule\r
Catarnil Eye Drop\r
Clofirst 75mg Tablet\r
Cardilol H 5mg/12.5mg Tablet\r
Cecox 90mg Tablet\r
Care OD 10mg/20mg Capsule\r
Corditel CT 40mg/12.5mg Tablet\r
Coxizen 90mg Tablet\r
Clotmax 250mg/250mg Tablet\r
Corz 6mg Tablet\r
Chemcort 6 Tablet\r
Carvizole 12.5mg Tablet\r
Cilinihart 10mg Tablet\r
Caprizine-M Tablet\r
Cildipin M 10mg/50mg Tablet\r
Chlorfit 12.5 Tablet\r
Clozy 0.5mg Tablet\r
Cyporex Syrup\r
Cilvoryl M 1mg Tablet\r
Cyclopen D Eye Drop\r
Clopilant 75mg Tablet\r
Cindexa Syrup\r
Coxstar-P Tablet\r
Caredic-M Tablet\r
Coldmit 5mg/325mg/10mg Tablet\r
Carnol 10mg Tablet\r
Cabaxan Injection\r
Carbozar 150mg Injection\r
Chymzen D Tablet\r
Cardical 50 Tablet\r
Corolate 0.2mg Injection\r
Clopar K Tablet\r
Combidol Tablet\r
Cophrin M 5mg/10mg Tablet\r
Clopican 75mg Tablet\r
Cavicort 0.1% Cream\r
Cool Cuf Syrup\r
Controsec DM Tablet\r
Coniza-DSR Tablet\r
Cetrila Plus Tablet\r
Cutimo 0.1% Lotion\r
Cymex Syrup\r
Cozyset Tablet\r
Cortireach 100mg Injection\r
Cutin A 10mg/75mg Capsule\r
Covarace 5 mg/50 mg Tablet\r
Cetriliv M Syrup\r
Cyclodex Eye Drop\r
Cardipin-AT 5mg/50mg Tablet\r
Cypline Syrup\r
Cozac-T Tablet\r
Capreg NT 75mg/10mg Tablet\r
Cognitriz M 5mg/10mg Tablet\r
Class 75mg Tablet\r
Citimed CD Tablet\r
Copan 40mg Tablet\r
Cytotrex 2.5mg Tablet\r
Cetkast 5mg/10mg Tablet\r
Colocid D 10mg/20mg Capsule\r
Carvizena 3.125mg Tablet\r
Cortilup 100mg Injection\r
Clonapik 0.5mg Tablet\r
Cyclo 0.5% Eye Drop\r
Cortisoft Cream\r
Cetnix 5mg Tablet\r
Cardifill 7.5 Tablet\r
Coldat Plus Tablet\r
Cugaba 400mg Capsule\r
Cvroz 40mg Tablet\r
Cetwis-M Tablet\r
Cydin AS Syrup\r
Conquet 200mg Tablet\r
Corcort 6mg Tablet\r
Cilock 10 Tablet\r
C Cam Plus 8mg/325mg Tablet\r
Cotrix Syrup\r
Cetamat 500 Tablet\r
Cilnep TM 10mg/50mg/40mg Tablet\r
Coldwok Plus Syrup\r
Carbotin 150mg Injection\r
Cg Mez 20mg Tablet\r
Conimont FX 10mg/120mg Tablet\r
Cetday 10mg Tablet\r
Cypdor T Syrup\r
Carelix Tablet SR\r
Citpam 0.5mg/10mg Tablet\r
Coxiheal 90mg Tablet\r
Citrom 5mg/10mg Tablet\r
Capxcel Tablet\r
Concid DM 10 mg/40 mg Tablet\r
Cet P Syrup\r
Cortipil 4mg Tablet\r
Cystop 500 mg/75 mg Tablet\r
Cortcare 6mg Tablet\r
Cilnitrol 10mg Tablet\r
Clival AD Gel\r
Camflex-P 8mg/500mg Tablet\r
Cetrigine 10mg Tablet\r
Clonitin 50mg Tablet\r
Confirmin 500mg Tablet SR\r
Cyptoss Oral Drops\r
Cilnizest 5mg Tablet\r
Ciclohale 200mcg Rotacap\r
Cetriliv 5mg Tablet\r
Cypget Syrup\r
Cold Blow 5mg/500mg/10mg Tablet\r
Citoshant 40mg Tablet\r
Coldar Plus 5 mg/500 mg/30 mg Tablet\r
Cosmegen 0.5mg Injection\r
Comcet A 2.5mg/60mg Tablet\r
Celrixafor Injection\r
Cilnikem CT 10mg/12.5mg Tablet\r
Clinirna 10mg Tablet\r
Chymobid Plus 50mg/50000IU Tablet\r
Cortovis 30mg Tablet\r
Clinway Gel\r
Cetiniv M 5mg/10mg Tablet\r
Ctasorin M 100mg/500mg Tablet\r
Cardistat 10mg Tablet\r
Coldout Capsule\r
Cepenta Eye Drop\r
Cadinxt Plus 50mg/325mg Tablet\r
Carbetol 200mg Tablet\r
Clorquik 1% Injection\r
Canali 20mg Tablet\r
Cedaglip M 500mg/20mg Tablet\r
Cilnimust 5mg Tablet\r
Crx 500 Tablet\r
Cufcott-DX Syrup\r
Cucid ES 40mg Tablet\r
Citafine 1400mg Injection\r
Cez 10mg Tablet\r
Caprivon MR Tablet\r
Cure-HP Kit\r
Clotuss D Syrup\r
Citalviz 10mg Tablet\r
Camp 8mg/325mg Tablet\r
Conizet 2.5mg Tablet\r
Cis DNA 50mg Injection\r
Clindoz-N Tablet\r
Cozec D Syrup\r
Cortis H 100mg Injection\r
Clopinorm 75mg Tablet\r
Combiros 400mg/325mg Tablet\r
Cyplol Syrup Sugar Free\r
Corty liv Plus Tablet\r
Cygna-Liv 300 Tablet SR\r
Celstemx 24mg Injection\r
Coufdryl P Syrup\r
C 37 150mg Drop\r
Cetrison 5mg Tablet\r
Carvicare 6.25mg Tablet\r
Coldzion Tablet\r
Cycolite Syrup Sugar Free\r
Cyclofresh 20mg/500mg Tablet\r
Clas Capsule\r
Capizole 20mg Capsule\r
Cutispot Cream\r
Clonaxpax P 0.5 mg/20 mg Tablet\r
Cozacin 100mg Tablet\r
Cafage-AZ Tablet\r
Casdom P 10mg/500mg Tablet\r
Cinbig 500mg Tablet\r
Cypatec 150mg Tablet\r
Cardasol 150mg Injection\r
Canopan 40 Tablet\r
Curis-M Tablet\r
Cedo T Syrup\r
Cofcip-DX Syrup\r
Cofdel DX Syrup\r
Czar Cream\r
Clopizest 75mg Tablet\r
Cetup 10mg Tablet\r
Compiro T Syrup\r
Clominex 50 Tablet\r
Curetel 40mg Tablet\r
Colchiget Tablet\r
Celgem 1000mg Injection\r
Calcijet Injection\r
Cytrabine 100mg Injection\r
Cisco-T Syrup\r
Chymonip DP Tablet\r
Chlorest AH 25mg/10mg Tablet\r
Cortazone 6 Tablet\r
Ctjoy Amt 40mg/5mg/12.5mg Tablet\r
Cofarin 5mg Tablet\r
Capion 500mg Tablet\r
Coffson DX Syrup\r
Cilneto 10 Tablet\r
Car-Race AM Tablet\r
Cydoxan 500mg Injection\r
Cardenol 50mg Tablet\r
Cyaptin 2 mg/275 mg Syrup\r
Colinet 20mg/500mg Tablet\r
Cyclonase SP Tablet\r
Clofirst-AS 75mg/75mg Tablet\r
Cisarose 10mg Tablet\r
Colat-S Soap\r
Cetmonte 5mg/10mg Tablet\r
Curecid Syrup\r
Cetric 5mg Tablet\r
Cyclomic Syrup\r
Cilco 10mg Tablet\r
Cilaryl M 10mg/50mg Tablet\r
Cadigran 1mg Tablet\r
Cetronext 0.25mg Injection\r
Cadabolic 50mg Injection\r
Cinarvib-D Tablet\r
Coughcin BR Syrup\r
Coldspan Plus Oral Drops\r
Codifem Syrup\r
Cypowell-T Syrup\r
Cetfet 5 Tablet\r
Captiva O 40mg/4mg Tablet\r
Cephen MF Syrup\r
Cofman Plus Syrup\r
Cylate Eye Drop\r
Calbeta 50 mg/20 mg Capsule\r
Cepal 125mg/5ml Suspension\r
Caditone 6.25mg Tablet\r
Conil P Syrup\r
Clemizole D 30mg/40mg Capsule SR\r
Cetmag MK 5mg/10mg Tablet\r
Coligan-Spas Tablet\r
Cilaht Trio 40mg/10mg/12.5mg Tablet\r
Citrikuf DM Syrup\r
Cholechek 10mg Tablet\r
Cetmet Leo 5mg Tablet\r
Clopijoy A 75 mg/75 mg Tablet\r
Calipar 250mg/5ml Syrup\r
Culet 2.5mg Tablet\r
Cetriwal 10mg Tablet\r
Closin 25mg Tablet\r
Cally-GB 300mg/750mcg Tablet\r
CEP-DP Tablet\r
Calock Plus 5mg/50mg Tablet\r
Cilicad T 10mg/40mg Tablet\r
Coxvolt 120 Tablet\r
Carozine 5mg Tablet\r
Citatus 5mg Tablet\r
Clinga 75mg Tablet\r
Cetq L 5mg Tablet\r
Convistat 20 Tablet\r
Coldrif Tablet\r
Cdiff A Gel\r
Cordimil 2.5mg Tablet\r
Cyclozed Tablet\r
Clovitel 40mg Tablet\r
Cafimol Tablet\r
Clonarest-E Tablet\r
Cucold Tablet\r
Carvodil 6.25mg Tablet\r
Caprivent PD Syrup\r
Cilmax-T Tablet\r
C-Talo 20mg Tablet\r
CTX-GLS 500mg Injection\r
Cyclowin 20mg/500mg Tablet\r
Codiclo Plus 250mg/50mg/325mg Tablet\r
Cinvay 25mg Tablet\r
Conisure 90mg Tablet\r
Checkspas Tablet\r
Conistat F 160mg/10mg Tablet\r
Cilnicue-T Tablet\r
Coffnil Tablet\r
Ceta D 10mg/325mg Tablet\r
Comonox P 8mg/325mg Tablet\r
Cuxost 40mg Tablet\r
Cilaht TN 10mg/40mg Tablet\r
Clomisen 50mg Tablet\r
Coefsh HP 75IU Injection\r
Conzole B Cream\r
Celtax 300mg Injection\r
Cpg AS 150 mg/75 mg Tablet\r
Carafil O Syrup\r
Cold-O-Care Tablet\r
Cyplin Syrup Pineapple\r
Coffit-DX Syrup\r
Clin Duo A Gel\r
Carvejohn-CR 10 Tablet\r
Cozimont L Tablet\r
CTX L 5mg Tablet\r
Cgmag D 10mg/20mg Capsule\r
Cardiforce 250mg Injection\r
Codylex CC Tablet\r
Citalent 10mg Tablet\r
Coxiking 90mg Tablet\r
Cypmore Syrup\r
Coxita 90mg Tablet\r
Cuthro 500mg Tablet\r
Carbomax 150mg Injection\r
Cetricare 10mg Tablet\r
Cutimo 0.1% Cream\r
Cofmont Tablet\r
Clonaviz 0.5 Tablet\r
Cortag 6 Tablet\r
Cetnaz 10mg Tablet\r
Cckoff Syrup\r
CLB 5mg Tablet\r
Cilaneu 20 Tablet\r
Celonz 0.5mg Tablet\r
Cadzine M 5mg/10mg Tablet\r
Cypobrik Syrup\r
Cilapine 10mg Tablet\r
Cardika 2.5mg Capsule\r
Carpine Eye Drop\r
Capcibin 500mg Tablet\r
Clotobet Cream\r
Caldip 10mg Infusion\r
Canam P 100mg/500mg Tablet\r
Cytronix Syrup\r
Cindon 15mg/20mg Tablet\r
Curabe D 30mg/20mg Capsule SR\r
Clobazaa 10mg Tablet\r
Cforge D 30mg/40mg Capsule\r
Combro D Syrup\r
Citac 1mg Capsule\r
Cepal 100mg/ml Drop\r
Cisapid 10mg Tablet\r
Calcilaz Tablet\r
Cetzime 5mg Tablet\r
Cfara Injection\r
Coldfree Drop\r
Combacid Tablet\r
Celzar 1000mg Injection\r
Clobastar 10mg Tablet\r
Cholestat 10mg Tablet\r
Cor QS 300mg Tablet\r
Caprigest 200 Soft Gelatin Capsule\r
Cucyp-T Syrup\r
Cliff-MF Tablet\r
Cetlief Tablet\r
Corten 6mg Tablet\r
Cethexa M 5mg/10mg Tablet\r
Carbacontin 200mg Tablet\r
Cazat Injection\r
Claz OD 60mg Tablet\r
Cilnytech 40mg/10mg/6.25mg Tablet\r
Cgdrone 100mg Tablet\r
Cilaza 6mg Tablet\r
Cetzoop P Syrup\r
Cpine 5mg Tablet\r
Caprinim Plus 100mg/325mg Tablet\r
Cofline-D Syrup\r
Cipid 10mg Tablet\r
Clotas Plus H 0.5mg/10mg Tablet\r
Citimed 5mg/5ml Syrup\r
Conram 5mg Tablet\r
Cinnifit 25mg Tablet\r
Cycloray Eye Drop\r
Capzole 150mg Tablet\r
Citrab D 30mg/20mg Capsule SR\r
Cyploc Syrup\r
Clopicor Tablet\r
Cilnilong 10mg Tablet\r
Colidrot 40mg Tablet\r
Cozar 50 Tablet\r
Ceclovin-D Tablet\r
Cypdol T Syrup Sugar Free\r
Catapin 25mg Tablet\r
Cisteen 10mg Injection\r
Ceticold 5mg/120mg Tablet\r
Cucyp Syrup\r
Cortrem 6mg Tablet\r
Cetameff Tablet\r
Caswin A 0.1% Nasal Drops\r
Cilaheal 10 Tablet\r
Coniglip 500mg/50mg Tablet\r
Cycloryx 5 Tablet\r
Cyposan Syrup\r
Clovis-L Ear Drop\r
Carnim Plus 100mg/325mg Tablet\r
Carvaril Tablet\r
Cuxi 20mg Tablet DT\r
Chinofen 10mg Tablet\r
Ceptomont 5mg/10mg Tablet\r
Cycoplan 2mg Syrup\r
Cetdin M 5mg/10mg Tablet\r
Clopiday AS 75mg/75mg Tablet\r
Covance CT 50mg/12.5mg Tablet\r
Coldvyn Tablet\r
Cgbrad 5mg Tablet\r
Chemzip 500 Tablet\r
Citizet L 5mg Tablet\r
Coolam 0.25mg Tablet\r
Cope P Drop\r
Calutidie 50mg Tablet\r
Carvadil 2.5mg Tablet\r
Cortride 6mg Tablet\r
Cypliz Syrup\r
Cetmine 5mg Tablet\r
Cetkil Plus 5mg/325mg/10mg Tablet\r
Cilimed 10mg Tablet\r
Clopiton Asp 75mg/75mg Tablet\r
Carenac Injection\r
Cetcon MK 5mg/10mg Tablet\r
Cunatone 200mg Soft Gelatin Capsule\r
Clomet V 500mg/50mg Tablet SR\r
Colicspam Drop\r
Cortisum 100mg Injection\r
Cyptone L Drop\r
Clonage-S Tablet\r
Ceti 10mg Tablet\r
Cardiotab AT 5mg/50mg Tablet\r
Cypoqub Syrup\r
Coxrow Gel\r
Candicold 5mg/325mg/5mg Tablet\r
Codisum Syrup\r
Coldfens-Complete Tablet\r
Cyclofresh Oral Drops\r
Cilarite 50mg Tablet\r
Cardiclin 10mg Tablet\r
Colbact 500 Tablet\r
Cadvocet M 5mg/10mg Tablet\r
Cilmax-MT 10/50 Tablet\r
Cufex D Tablet\r
Cyclopiz Cream\r
Caplor Tablet\r
Cistin 5mg/5ml Syrup\r
CRZ 25mg Tablet\r
Coldlive CP Tablet\r
Coldzes-XT Tablet\r
Cadiflux 40mg Tablet\r
Cypdal Syrup\r
Cilasure-T Tablet\r
Cyclodom 10mg/40mg Tablet\r
Cytocom 150 mg/300 mg Tablet\r
Ceton 10mg Tablet\r
Colimor Tablet\r
Cortiz 6mg Tablet\r
Citograph Lite 0.25mg/10mg Tablet\r
Cilnitrol T 10mg/40mg Tablet\r
Cohit Syrup\r
Cilatone-Trio 6.25 Tablet\r
Cilaht 10mg Tablet\r
Cilnisure 10mg Tablet\r
Chlohat 12.5mg Tablet\r
Capipan 40mg Tablet\r
Cascort 40mg Injection\r
Cintac 25mg Tablet\r
Cetcod 5 Tablet\r
Cogvgard Inhaler\r
Carvefine 3.125mg Tablet\r
Cardlvol 5mg Tablet\r
Carnumax 100 Injection\r
Chempep 20mg Capsule\r
Chempep-D 10mg/20mg Capsule\r
Clibsum 10 mg/20 mg Capsule\r
Cincof TR Syrup\r
Cilnician 10mg Tablet\r
Cardiomart AP 5mg/4mg Tablet\r
Cilnisafe 10mg Tablet\r
Cetfet M 5mg/10mg Tablet\r
Cinnarlix 25mg Tablet\r
Clipcil T 10mg/40mg Tablet\r
Cilinovas 10mg Tablet\r
Cilmax 20 Tablet\r
Cloclam 50mg Tablet\r
Conhist Tablet\r
Clogaba 10mg Tablet\r
Clonage 0.5mg Tablet\r
CZN L 5mg Tablet\r
Corvadil M 5mg/50mg Tablet\r
Caplanz 5mg Tablet MD\r
Cosala 400mg Tablet\r
Colinorm-D Tablet\r
Cgros F 160mg/20mg Tablet\r
Clopidac 75 Tablet\r
Chlomo K 250 mg/50 mg/325 mg Tablet\r
Correctal Pead Drop\r
Cilochem 10 Tablet\r
Chlorfid 6.25mg Tablet\r
Cinzin 5mg Tablet\r
Clopisim A 75mg/75mg Capsule\r
Clazmet 80mg/500mg Tablet\r
Car 450mg Capsule\r
Combipas 20mg/500mg Tablet\r
Combifen 400mg/325mg/25mg Tablet\r
Cyptro Syrup\r
Cobsa-Vit C Injection\r
Cortpic 16mg Tablet\r
Conitram P 37.5mg/325mg Tablet\r
Clazin M 80mg/500mg Tablet\r
Cupira 25mg Tablet\r
Cugrel A 150mg/75mg Tablet\r
Carb-DNA Injection\r
Congy Tablet\r
Crel Tablet\r
Cym 4mg Tablet\r
Chlorotame 50mg Tablet\r
Cafidol Tablet\r
Contrade 0.03mg/0.15mg Tablet\r
Clitrip 25mg Tablet\r
Cufena 120mg Tablet\r
Clopitan 75mg Tablet\r
Clinga A 150mg/75mg Tablet\r
Coufdryl XF Syrup\r
Cetfast AM 10mg/5mg/200mg Tablet\r
Carvalol 6.25 Tablet\r
Cianlevo A Syrup\r
Cold Chek Tablet\r
Carnex 3.125mg Tablet\r
Cecet M 5mg/10mg Tablet\r
Cetphar Tablet\r
Chenim-P Tablet\r
Cyphept Syrup Mixed Fruit Sugar Free\r
Clouse 0.25mg Tablet\r
Clovik Beta 0.25mg/10mg Tablet\r
Centryp 25mg Tablet\r
Chepatron 0.25mg Injection\r
Caslot 3.125mg Tablet\r
Cinris 2mg Tablet\r
Coldgesic DP Syrup\r
Cologin Anticold Tablet\r
Cold Atak Tablet\r
Cynor T Syrup\r
Cufric-CS Syrup\r
Calured 50mg Tablet\r
Conimom F Cream\r
Curitrat 20mg Tablet\r
Cinnameg 25mg Tablet\r
Cetzil M 5mg/10mg Tablet\r
Cabita 500mg Tablet\r
Cilniroz T 10mg/40mg Tablet\r
Cadiflam 50mg/500mg Tablet\r
Canflo B Cream\r
Coligan 20mg/325mg Tablet\r
Clinivib-A Gel\r
Cintrom D 15mg/20mg Tablet\r
Casneuro-NP Tablet\r
Cefospas Tablet\r
Cgtran M 500mg/250mg Tablet\r
Cetwell 5 Tablet\r
Cortlic 6mg Tablet\r
Colvel 80mg/250mg Tablet\r
Clonabeta 0.5mg Tablet\r
Clominik 50mg Tablet\r
Cp Dilate 1% Eye Drop\r
Cglact Syrup\r
Cinol 10mg Tablet\r
Cyclogun Tablet\r
Colimine 20mg/500mg Tablet\r
CINACT 25MG TABLET\r
Combo 20 Injection\r
Cardinid T 10mg/40mg Tablet\r
Coxiblu P 60mg/325mg Tablet\r
Cilnidin 10mg Tablet\r
Cosel-D Syrup\r
Carustine 100mg Injection\r
Ckent-M Tablet\r
Cortnar 6 Tablet\r
Clariglob 200mg Tablet\r
Capirose 5mg Tablet\r
Citrito 10mg Tablet\r
Capocid 20mg Capsule\r
Citla Tablet\r
Courish DR Syrup\r
Capipan D 30mg/40mg Capsule SR\r
Coldol Syrup\r
Clonac 500mg/50mg/500mg Tablet\r
Cofout CP Syrup\r
CLNTOP 10MG TABLET\r
Comak Tablet\r
Citiron-DM Tablet SR\r
Cadivarin 20mg Injection\r
Clopiclot 75mg Tablet\r
Cindol 15mg/20mg Tablet\r
Car OD Tablet\r
Clozamat 25mg Tablet\r
Cetleen M 5mg/10mg Tablet\r
Cindrate Tablet\r
Cincam-P 8mg/500mg Tablet\r
Cozil 0.5mg Tablet\r
Cypset Syrup\r
Candrox 500mg Capsule\r
Cypfed Syrup\r
Convotos Tablet\r
Citonin Plus 0.5mg/10mg Tablet\r
Cadria 10mg Injection\r
Canstat Cream\r
CYCLASYN 400MG TABLET\r
Clazit 10mg Tablet\r
Cetrilin 10mg Tablet\r
Comore Syrup\r
Cepar 5mg/500mg Tablet\r
Codelion Syrup\r
Cortix 40mg Injection\r
Conistat 10mg Tablet\r
Comelt A 300mg/30mg Tablet\r
Culast L 5mg/10mg Tablet\r
Cognisart H 40mg/12.5mg Tablet\r
Clorite-Beta Tablet\r
Cafigesic Tablet\r
Concox 800mg Tablet\r
Corun-B Syrup\r
Clozithro 500mg Tablet\r
Celegra M 10mg/120mg Tablet\r
Crodec Tablet\r
Coxty TH 60mg/4mg Tablet\r
Cofhim D Syrup Sugar Free\r
Cyclora 20 mg/500 mg Tablet\r
Cet A Tablet\r
Citalopam 20mg Tablet\r
Cytriliv Syrup\r
Cypjoy Syrup\r
CNZ L 5mg Tablet\r
Cigin 75mg Tablet\r
Cilasure 10mg Tablet\r
Coldsin D Syrup\r
Clinrose 10 Tablet\r
Celimine 10mg Tablet\r
Clopidac-A 75 Tablet\r
Celor F Tablet\r
Chemoflura 500mg Injection\r
Citrimin Syrup\r
Chidrot M Tablet\r
Cylith 300mg Tablet\r
Curocid D 10mg/40mg Tablet\r
Coriz Tablet\r
Coldles DX Syrup\r
CZN 10mg Tablet\r
Cetract 10mg Tablet\r
Cetvik LV Tablet\r
Cubflam-SP Tablet\r
Cetral Cold Tablet\r
Clonaril 0.25mg Tablet\r
Ciliniheal 10mg Tablet\r
Cetip 10mg Tablet\r
Cetrisan 10mg Tablet\r
Cinad 50mg/20mg Tablet\r
Corecid Syrup\r
Cieogest 100 Soft Gelatin Capsule\r
Canastrin 1mg Tablet\r
Cortib 6 Tablet\r
Cethinoz-R Tablet\r
Cufpure D Syrup\r
Conaspas DM 80mg/250mg Tablet\r
Cartivent 6mg Tablet\r
Celzole D 10mg/20mg Capsule\r
Conilide P 100mg/325mg Tablet\r
Cilcold Tablet\r
Cetralet M Syrup\r
C Fill 200mg Tablet\r
Cinicare-T 40 Tablet\r
CARD-ATE 5MG/50MG TABLET\r
Cojam 10mg Tablet\r
Covafem 5mg Tablet\r
Chymocare-D Tablet\r
Cyscot Syrup\r
Corn 50mg Injection\r
Colivon 20mg/500mg Tablet\r
Corcin 500mg Injection\r
Chymobid DP 50mg/325mg/50000IU Tablet\r
Clopiday 75mg Tablet\r
Castron 4mg Tablet\r
Corti 100mg Injection\r
Cobazep 10 Tablet\r
Cvdol 3.125mg Tablet\r
Corditel 40mg Tablet\r
Cilstat 10 Tablet\r
Ceday 10mg Tablet\r
Cyrin 100mg Capsule\r
Cytofos 500mg Injection\r
Cozol 20mg Capsule\r
Cezol 4mg Injection\r
Catedix 100 Tablet\r
Coz-M 20mg Tablet\r
Cetzoop Tablet\r
Colchico 8mg Tablet\r
Cerinex Syrup\r
Cinjoy D 10mg/25mg Tablet\r
Cortilex 6 Tablet\r
Cymbal Jls Tablet\r
Cadzine 5mg Tablet\r
Citrabet-M Tablet\r
Canozith 500 Tablet\r
Cinotram 40mg Injection\r
Carmez 0.25mg Tablet\r
Cufdip Syrup\r
Cachmik 500mg Injection\r
Chlorzen 6.25mg Tablet\r
C Dap Gel\r
Colchifan AP 4mg/100mg/325mg Tablet\r
Casmont-LC Tablet\r
Canflo BN Cream\r
Cavator Tablet\r
Centradol 100mg Injection\r
Cetry Plus 5mg/75mg Tablet\r
Chyflam Plus 50mg Tablet\r
Cetvin A 5mg/60mg Tablet\r
Clopigard CV 20mg/75mg Tablet\r
Clopam EL 0.5mg/10mg Tablet\r
Clap 0.5mg Tablet\r
Clomish 25 Tablet\r
Carzibo-M Tablet\r
Cetnox MK 5mg/10mg Tablet\r
Cognisart CT 40mg/6.25mg Tablet\r
Chillpot D 30mg/20mg Capsule SR\r
Ciliquick M 10mg/50mg Tablet\r
Coform P Syrup\r
Cuga Plus 50mg/325mg/10mg Tablet\r
Canefo TH Tablet\r
Coltra 40mg Tablet\r
Cinmon-D 15mg/20mg Tablet\r
Cinine D 15mg/20mg Tablet\r
Cyhit Syrup\r
Cytoglim M 1 Tablet SR\r
Conimom TB Cream\r
Combimist 200mg/40mcg Respicap\r
Cufkey DX Syrup\r
Cyphep Syrup\r
Calopan-D Tablet\r
Cirazam 5mg Tablet\r
Chemoflam Tablet\r
Coz-D 10mg/20mg Capsule\r
Colrest Tablet\r
Cnl Plus 0.25 mg/20 mg Tablet\r
Cobalio G 300mg/500mcg Tablet\r
Cazino 500mg Tablet\r
Cupenta D 30mg/40mg Capsule SR\r
Cilabs T 10mg/40mg Tablet\r
Cortezar 6 Tablet\r
Corty 40mg Injection\r
Cortaris 6 Tablet\r
Cefedge-C Injection\r
Cidney T 10mg/40mg Tablet\r
Capeshild 500mg Tablet\r
Cardif 20mg Tablet\r
Clozop 5mg Tablet\r
Clotawin-MF Tablet\r
Clazide-M 80mg/500mg Tablet\r
Cosapan D 10mg/40mg Tablet\r
Clovipar 650mg Tablet\r
Comoriz-D Tablet\r
Cetcon L 5mg Tablet\r
Clearnoz 0.75% Nasal Drops\r
Cefedeal 300mg Capsule\r
Clonacare EC 0.5mg/10mg Tablet\r
Clobit T 4mg/100mg/325mg Tablet\r
C Bac 20mg Tablet\r
Caesar 100mg Capsule\r
Carenim-P Tablet\r
Capirab D 30mg/20mg Capsule SR\r
Clopitral AS 75mg/75mg Tablet\r
Citephi P 5mg/325mg/5mg Tablet\r
Coffrid DM Syrup\r
Clomeva NC 50mg Tablet\r
Coldlive-NP Tablet\r
Clonidoc 100 Tablet\r
Cognirab 20mg Tablet\r
Cyhep T Syrup\r
Celira 100mg Capsule\r
Codolin 5mg/5mg/500mg Tablet\r
Cinicare TC 6.25 Tablet\r
Covent Expectorant\r
Clobec Ear Drop\r
Cytbitol Syrup\r
C Card A 5mg/50mg Tablet\r
Cloneepam 0.5mg Tablet\r
Comfo-TM 500mg/250mg Tablet\r
Cufliv-DX Syrup\r
Coniphage NP 75mg/10mg/750mcg Tablet\r
Cogene Oral Gel\r
Casrol D Syrup\r
Cofaid DC Liquid\r
Cantret Capsule\r
Curasore D Syrup\r
Colestone 200mg Tablet\r
Cyclopan Eye Drop\r
Cognirab D 30mg/20mg Capsule\r
Coxigo 90 mg Tablet\r
Clotem Plus 250mg/250mg Tablet\r
Celparin 25000IU Injection\r
Cetoz 10mg Tablet\r
Cafol Syrup\r
Ciclomate 160 mcg/4.5 mcg Transcaps\r
Clovy Cream\r
Cypden Syrup\r
Cetzil-A Tablet\r
Clopace 75mg Tablet\r
Carezine 5mg Tablet\r
C Vit 500mg Tablet\r
Cinotis 25mg Tablet\r
Cetsun Tablet\r
Carinav 500mg Tablet\r
Cinadew 15mg/20mg Tablet\r
Citraclor 10mg Tablet\r
Cecoril Syrup\r
Cinnar V 25mg Tablet\r
Cadcort 6mg Tablet\r
Cardivax F 10mg/160mg Tablet\r
Combilid P 100mg/325mg/100mg Tablet\r
Cqlam 0.5mg Tablet\r
Corlip 10mg Tablet\r
Celrab 20 Tablet\r
Copine 5mg Tablet\r
Cardopix 10mg Tablet\r
Coxty 90 Tablet\r
Cetlaz 6mg Tablet\r
Cini 25mg Tablet\r
Cholat 10mg Tablet\r
Cyclomec 20 mg/500 mg Tablet\r
Cool Zone 20mg Capsule\r
Chophos 1000mg Injection\r
Clacold P Tablet\r
Chemocof-DX Syrup Mango Sugar Free\r
Calridol 650mg Tablet\r
Cetnya M Syrup\r
Cutcold D 5mg/2mg/10mg Tablet\r
Cudyl T 2mg/5mg Tablet\r
Convog 0.3 Tablet\r
Colcet 5mg Tablet\r
Coravog M 2mg/500mg/0.3mg Tablet\r
Cypmark Syrup\r
Cilnican 10 Tablet\r
Cozacty-D Syrup\r
Cetariv A Syrup\r
C Lep 200mg Tablet\r
CT-Don 12.5 Tablet\r
Cilnimaxx 10mg Tablet\r
Clopiton 75mg Tablet\r
Clopeart AS 75mg/75mg Tablet\r
Coolest-IV Injection\r
Cgtol 2mg Tablet\r
Cardilat 5mg Tablet\r
Conicox 90mg Tablet\r
Coldie EX Tablet\r
Cetocox-P Tablet\r
Cytop 20mg Tablet\r
Cosox Syrup\r
Candimin Ear Drop\r
Cyazi 500mg Tablet\r
Cytil Fort D 50mg/100000IU Tablet\r
Cyclomark 20mg/325mg Tablet\r
Coximap Syrup\r
Cugli 0.2mg Tablet\r
Coxy 90mg Tablet\r
Clobaz 5mg Tablet\r
Corteye Injection\r
Capin G 300mg/500mcg Capsule\r
Cloviplat A 75mg/75mg Tablet\r
Cinmet 2mg/500mg Tablet\r
CS L 5mg Tablet\r
Clopitor 10mg/75mg Capsule\r
Cypbal Syrup\r
Coxiloc 90 Tablet\r
Cyclo MF 20mg/250mg Tablet\r
Conicyp Syrup\r
Conipar M DS Syrup\r
Cygrodine Syrup\r
Czar H 50mg/12.5mg Tablet\r
Clopit-A 75mg/75mg Tablet\r
Coravas-FB Tablet\r
Clopic 25mg Tablet\r
Cortalone 6mg Tablet\r
Caspan 40mg Tablet\r
Cexole 5mg/60mg Tablet\r
Cepar Cold 500mg/25mg/5mg Tablet\r
Celcib 200mg Capsule\r
Citymont L 5mg/10mg Soft Gelatin Capsule\r
Celon 25mg Injection\r
Covel DX Syrup\r
Cardinova 20mg Tablet\r
Cetrinem A Syrup\r
Cyplock Syrup\r
Comzid 80mg Tablet\r
Coslo 5 mg/50 mg Tablet\r
Ceton A 5mg/60mg Tablet\r
Cinkof Syrup\r
Cytofen 10mg Tablet\r
Cardiking 5mg Tablet\r
Cilon 40mg Injection\r
Cuzit 500mg Tablet\r
Citlop 10mg Tablet\r
Cinocort 40mg Injection\r
Cirmox-AX Tablet\r
Clouds 75mg/75mg Tablet\r
Clopod A 75mg/75mg Tablet\r
Ctizen Max 10mg Tablet\r
Clibtab D 2.5mg/5mg/10mg Tablet\r
Clariolo 0.1% Eye Drop\r
Carbizox 150 Tablet\r
Clibit 20mg Tablet\r
Coxient 90mg Tablet\r
CAVIBUTOL 1000MG TABLET\r
Cetaxol Tablet\r
Carzine 200mg Tablet\r
Cetrosar 0.25mg Injection\r
C-VAN 2mg Tablet\r
Cirmox-M Tablet SR\r
Cortoux D Syrup\r
Cinim 100mg Tablet\r
Cuflin PD Syrup\r
Corolex T Syrup\r
Citi A 5mg/60mg Tablet\r
Codzin 5mg Tablet\r
Cufriv-D Syrup\r
Chlorobec Ear Drop\r
Cuffton Syrup\r
Cilnicen 10 Tablet\r
Cobison PNT 75mg/10mg/1500mg Tablet\r
Clodase 50mg/10mg Tablet\r
Clodep Plus H 0.25 mg/10 mg Tablet\r
Cinadil D 15 mg/25 mg Tablet\r
Cartinag-GM Tablet\r
Citalomine 10 Tablet\r
Chymogo-D Tablet\r
Curispas-M Tablet\r
Cloradin 75mg/75mg Tablet\r
Clopirin AP 75mg/75mg Capsule\r
Cortyliv 5mg Tablet\r
Cortflo 6mg Tablet\r
Cyclogesic 20mg/500mg Tablet\r
Curanim 100mg Tablet\r
Conitop 40mg Tablet\r
Carbesta 200mg Tablet\r
Coglan 250 mg/250 mg Tablet\r
Cgbose 50mg Tablet\r
Cozol D 10mg/20mg Capsule\r
Cetscal 10mg Tablet\r
Chlormit Tablet\r
Colichek 200mg Tablet\r
Clenox 60mg Injection\r
CINARIK 25MG TABLET\r
Cevitram 500mg Tablet\r
Canogen 20mg Tablet\r
Citrid 5mg Syrup\r
Clonajob Plus 0.5mg/10mg Tablet\r
Clinitac 10 Tablet\r
Curetel AM 40mg/5mg Tablet\r
Cetril AM 5mg/75mg Tablet\r
Cinazex D 15mg/20mg Tablet\r
Carbazep 100mg Tablet\r
Cuzen DP Tablet\r
Cytel-AM 40mg/5mg Tablet\r
Claz M OD 30mg/500mg Tablet\r
Copil 75 Tablet\r
Cyclin 1% Eye Drop\r
Compensate Tablet\r
Corvent PD Syrup\r
Ceaza 6mg Tablet\r
Coxval P Tablet\r
Cetus 5mg/5ml Syrup\r
Corditel AM 40mg/5mg Tablet\r
Cbcort 6mg Tablet\r
Coltis M 500mg/250mg Tablet\r
Clipoxt 2.5mg/5mg/10mg Tablet\r
Cadros 10mg Tablet\r
Cawind-T Tablet\r
Clothrol 12.5mg Tablet\r
Cetrilix 5mg Syrup\r
Citgaba-MN Tablet\r
Cureplet 75mg Tablet\r
Cilabs 10mg Tablet\r
Coride 10mg Tablet\r
Clodrem 5% Cream\r
Cyclones-D 80mg/100mg Tablet\r
COR-CC Tablet\r
Carizen 500mg Tablet\r
Cetzet D 10mg/5mg Tablet\r
Chlortag 12.5mg Tablet\r
Clydin Syrup\r
Codmont LC Syrup\r
Cyptolin 2mg Syrup\r
Coughcin D Syrup\r
Cutimon 0.1% Ointment\r
Carcet LM 5mg/10mg Tablet\r
Clitel 10mg Tablet\r
Conicold Plus Tablet\r
Cinnaz 75mg Tablet\r
Cokast L 5mg/10mg Tablet\r
Cemadol 50mg Tablet\r
Curenim Syrup\r
Cardesmo 100mg Injection\r
Cefcas 300mg Capsule\r
Citazine Suspension\r
Capridase 50mg/10mg Tablet\r
Cobrex Syrup\r
Cinglu Tablet\r
Cufgo Syrup\r
Cetiniv-AM Tablet SR\r
Contiz 2mg Tablet\r
Contral M 20mg/10mg Tablet\r
Celglim 1 Tablet SR\r
Cadkast L Syrup\r
Centrol 25 Tablet\r
Cadria L 2mg Injection\r
Codofyline 400mg Syrup\r
Corgest 200mg Tablet\r
Cefkast 5mg/10mg Tablet\r
Coless 300mg Tablet\r
Coloncid 40mg Tablet\r
Clominova 25mg Tablet\r
Carbatag 150mg Tablet\r
Combisun Tablet\r
Cytaraside 500mg Injection\r
Cufvac DX Syrup\r
Cuzi 500mg Tablet\r
Ckent Tablet\r
Cotrip-H Tablet\r
Clopogril 75 Tablet\r
Caveolin Ptx 100mg Injection\r
Cazit 250mg Tablet\r
Covicold Tablet\r
Canpan 40mg Tablet\r
Colcort 6 Tablet\r
Confree Tablet\r
Cetrino 10mg Tablet\r
Coltos Tablet\r
Cidole D 30mg/40mg Capsule SR\r
Cortipen Injection\r
Cuga S 50 mg/15 mg Capsule\r
Cetcod-A Tablet SR\r
Conimet 500mg Tablet SR\r
Cadvas F 10mg/160mg Tablet\r
Cimcocal NT 75mg/10mg/1500mcg Tablet\r
Cheskas-DX Syrup\r
CGX-Dsp Capsule SR\r
Cldn 10mg Tablet\r
Cypolon Syrup\r
Colavax Tablet\r
Cortion 6 Tablet\r
Chlorix 6.25 Tablet\r
Cesaro Syrup\r
Ceost 60mg Tablet\r
Cardinorm 12.5mg Tablet\r
Chloropamazine 100mg Tablet\r
Colinorm Drop\r
Cetrose 10mg Tablet\r
Cyclonim 10mg/100mg Tablet\r
CP Tel 40mg Tablet\r
Chinvas 20 Tablet\r
Clechest Syrup\r
Cordia 4mg Tablet\r
Cure Spas 2.5mg/5mg/10mg Tablet\r
Cetcad-LM Tablet\r
Coxigem 90mg Tablet\r
Cefdiel 125mg Tablet\r
Cardigo 5mg Tablet\r
Cromus Forte Ointment\r
Cortihope 6mg Tablet\r
Cuntrol 100mg Tablet SR\r
Cythro 500mg Tablet\r
Chyro D 50mg/50000IU Tablet\r
Colipax Oral Drops\r
Cetolide 100mg/500mg Tablet\r
Clindoz-CH 10/6.25 Tablet\r
Clomitrop 50mg Tablet\r
Cilniroz 5mg Tablet\r
Colotecan 40mg Injection\r
Cyclomec 20 mg/500 mg Drop\r
Carbasma 400mg Tablet\r
Ciz LE D 5 mg/120 mg Tablet\r
Consiral 50 Capsule\r
Cezvom 5mg Syrup\r
Coblamix NG 400mg/10mg Tablet\r
CADSAAR-AM 40MG/5MG TABLET\r
Cugest 400 Soft Gelatin Capsule\r
Coldis Tablet\r
Cardica 50mg Tablet\r
Cidzole-D Capsule SR\r
Coxifem 90mg Tablet\r
Clovumin 50mg Tablet\r
Cdcon 10mg Tablet\r
Carflaz 6mg Tablet\r
Cetconil Tablet\r
Carafil Suspension\r
Ccliya 25mg Tablet\r
Clomigene 25mg Tablet\r
Cyph 4mg Tablet\r
Cuzapine 15mg Tablet\r
Clobius 5mg Tablet\r
Cholsin 10 Tablet\r
Cinndav D 15mg/20mg Tablet\r
Curacold Tablet\r
Cypnic Syrup\r
Coldfab Tablet\r
Cognim P 100mg/325mg Tablet\r
Celbinate 800mg Tablet\r
Cantomox LP Eye Drop\r
Cosrest Syrup\r
Comik 500mg Injection\r
Cosazole 20mg Capsule\r
Caslide P 100mg/500mg Tablet\r
Cin Mic 500mg Injection\r
Can Dro 80mg/250mg Tablet\r
Cadrob D 10mg/20mg Tablet\r
Clipcil 10mg Tablet\r
Cardipill 5mg/10mg Tablet\r
Cufvay D Syrup\r
Coxim T 90mg/4mg Tablet\r
Cyporet Syrup\r
Cardiolol S 5mg/2.5mg Tablet\r
Celglip M 500mg/20mg Tablet\r
Calaxil Max Softgel Capsule\r
Clopian 150mg Tablet\r
Clonovius 0.5mg Tablet\r
Cyptee Syrup\r
Cadictin 2mg Syrup\r
Cyplaze Syrup\r
Conicet 10mg Tablet\r
Cizlee 5mg Tablet\r
Cadpin 40mg Tablet\r
Ceen 75mg Tablet\r
Cormatin 5mg Tablet\r
Cycloaqua Eye Drop\r
Cofzi D Syrup\r
Clamox KT Eye Drop\r
Cadpin-A Tablet\r
Cypgrow Drop\r
Clobi 75mg Tablet\r
Cisome 10 mg/20 mg Capsule\r
Cisakem 10mg Tablet\r
Clomivon 25mg Tablet\r
Cetrish-L 5mg Tablet\r
Cosazi 500mg Tablet\r
Clonarey 0.5mg Tablet\r
Cavam 5mg Tablet\r
Cethexa 5mg Tablet\r
Corbate 100mg Syrup\r
Corgesic S 50mg/10mg Tablet\r
Cypitone Syrup\r
Cobamide 100mg Tablet\r
Cotix-TH Tablet\r
Celpant 40mg Tablet\r
Cough DM 5mg/2mg/10mg Soft Gelatin Capsule\r
Cytic Syrup\r
Cilvoryl 1mg Tablet\r
Cardiril 2.5mg Tablet\r
Cadrubin 50mg Injection\r
Cardif Beta 50 mg/20 mg Tablet\r
Combidos 5 mg/500 mg Tablet\r
Cetiriz G Syrup\r
Cadrol 10mg Tablet\r
Carvigal 3.125mg Tablet\r
Cetanim 100mg/500mg Tablet\r
Culex 40mg Injection\r
Carnivap-Q 10mg/250mg Tablet\r
Cortox 6mg Tablet\r
Carbee 3.125mg Tablet\r
Ctjoy T 40mg/6.25mg Tablet\r
Comef D 10mg/250mg Tablet\r
Candro AC 80mg/100mg Tablet\r
Ccbest CH 10mg/12.5mg Tablet\r
Curenim P Tablet\r
Cyclopent DM Eye Drop\r
Coxnuro 60mg Tablet\r
Capcetaz 500mg Tablet\r
Cyspas C Tablet\r
Cufdoz-DM Syrup\r
Cebrof LM 10mg/5mg/200mg Tablet\r
Cudef 6mg Tablet\r
Canvas A 5mg/50mg Tablet\r
Cipodine Syrup\r
Cygnacort 6 Tablet\r
Cortek 100 Injection\r
Cetnos L 5mg Tablet\r
Citosys 20mg Tablet\r
Coazy 500 Tablet\r
Clonzafit Tablet\r
Codetis Syrup\r
Coxtin 90mg Tablet\r
Canto Zole 20mg Capsule\r
Curic 40 Tablet\r
Chlormit H Tablet\r
Ceticad D Tablet\r
Coltra-A 40mg/5mg Tablet\r
Cetday M 5mg/10mg Tablet\r
Coughaid Syrup\r
Clopisim 75mg Tablet\r
Coformin 1mg/500mg Tablet\r
CARRYL MV 0.3MG/500MG/60MG TABLET\r
Cardiset Tablet\r
Cobamust G Tablet\r
Cugaba M 300mg/500mcg Capsule\r
Corfax M 10mg/120mg Tablet\r
Cinmac 20mg/40mg Tablet\r
Clobid GM Ointment\r
Coasth Tablet\r
Canirab 20 Tablet\r
Calfee Syrup\r
Custatc 10mg/75mg Tablet\r
Casacold Tablet\r
Cetmag 10mg Tablet\r
Carzibo 25 Tablet\r
Cilabest MT 10mg/25mg Tablet\r
Charisafe Syrup\r
Chemitex-DX Syrup\r
Cetkat-M Syrup\r
Cabromac 0.5mg Tablet\r
Cozapin 50mg Tablet\r
Ctcort 100mg Injection\r
Cizipam 0.5mg Tablet\r
Cantop D 10mg/40mg Tablet\r
Cefid L Tablet\r
Cilnicue 10 Tablet\r
Clindoz 20 Tablet\r
Coxibac 90mg Tablet\r
Clipipol Tablet\r
Clo-S Tablet\r
Cetirzin M 5mg/10mg Tablet\r
Coldanza-Plus Tablet\r
Conisazz 500mg Tablet DR\r
Combisun JR Tablet\r
Cypovar Syrup\r
Citrabet 5mg Tablet\r
Cpol Syrup\r
Clopen Esc 0.5mg/10mg Tablet\r
Cetrazyl M 5mg/10mg Tablet\r
Cilofine 100mg Tablet\r
Clixel 300mg Injection\r
Ceso 40mg Tablet\r
Cisade 10mg Tablet\r
Cisar 10mg Tablet\r
Cobid D 50mg/10mg Tablet\r
Cilniblock 10mg Tablet\r
Cytodine 2mg Syrup\r
Comezole-D Capsule\r
Cliffzole D 30mg/20mg Capsule SR\r
Cipnol-F 5 Tablet SR\r
Cardigen Injection\r
Cool Zone-Spas Tablet\r
Custat E 10mg/75mg Capsule\r
Cypozan Syrup\r
Cypson L Oral Drops\r
Conitop D 10mg/40mg Tablet\r
Cilidep T 10mg/40mg Tablet\r
Calscy Softgel Capsule\r
Citrova-M Tablet\r
Clopiset 75 Tablet\r
Contrakuff DX Syrup\r
Cypolink Syrup\r
Cetaza M Kid Syrup\r
Cuzen NM 100mg/15mg Tablet\r
Cetus L 5mg Syrup\r
Celomide 10 Capsule\r
Coease M 80 mg/250 mg Tablet\r
Cetley 5mg Tablet\r
Camadol 100mg Injection\r
Cetmor 10mg Tablet\r
Cinkos D 15mg/20mg Tablet\r
Chomfit-D Tablet\r
Conip 20mg Injection\r
Cinarico D 15mg/20mg Tablet\r
Cilnicaid 5 Tablet\r
Cetpil 5mg Tablet\r
Cuticob NP 75mg/10mg/1500mcg Tablet SR\r
Coldcag 5mg/325mg/10mg Tablet\r
Cetapam 0.5mg/10mg Tablet\r
Cilonest 10mg Tablet\r
Cantomox BF Eye Drop\r
CLOPIDIL-AS 75MG/75MG TABLET\r
Ceflame Tablet\r
Cuti M 500 mg/250 mg Tablet\r
Colixin Drop\r
Cartiset-DC Tablet\r
Cibutol Plus 300mg/800mg Tablet\r
Clovet T 40 mg/12.5 mg Tablet\r
Cariglim M 2mg/500mg Tablet\r
Cinriz D 15mg/20mg Tablet\r
Cyzec Syrup\r
Cabrole 20mg Tablet\r
Capsan 500mg Tablet\r
Cymef Spas Syrup\r
Carbophage P 30mg/500mg Tablet\r
Cyzide M 80mg/500mg Tablet\r
Coxitif TH 60mg/4mg Tablet\r
Cyclomek-D Tablet\r
Cetacure 100mg/325mg Tablet\r
Cortiflut 0.05% Cream\r
Celpant D 10mg/40mg Tablet\r
Checkpain Hot Gel\r
Cinicare 20 Tablet\r
Cetral O 10mg Tablet\r
Calmstay 0.5mg Tablet\r
Cyclospaz Tablet\r
Caelyx 2mg Infusion\r
Cendu 60mg Capsule\r
Car-Race H 2.5mg/12.5mg Tablet\r
Clopitec 75mg Tablet\r
Cyonase-TH Tablet\r
Cizoride 100mg Tablet\r
Corsol 200mg Injection\r
Cetnyl Tablet\r
Comicid Syrup\r
Clotide 20mg Injection\r
Clobazed 10mg Tablet\r
Convotos S 360mg Tablet\r
Cadvog 0.3mg Tablet\r
Cinact D 15mg/20mg Tablet\r
Clopicure 75mg Tablet\r
Curepzil M 5mg/5mg Tablet\r
Clopinol Ata 75mg/10mg/75mg Tablet\r
Clonadel 0.5mg Tablet\r
Clodapin-A 150 Tablet\r
Cyporist T Syrup\r
Clarimont L 5mg/10mg Tablet\r
Cilange 10mg Tablet\r
Cofno D Syrup\r
Clobamet 10 Tablet\r
Citispas M 80mg/250mg Tablet\r
Carbamal Tablet\r
Carboteen 150mg Injection\r
Chesto Syrup\r
CA 007 500 mg/2000 mg Injection\r
Cymin 250mg Capsule\r
Cimsolon 1000mg Injection\r
Claziform 80mg/500mg Tablet SR\r
Cyclorid 10mg/100mg Tablet\r
Cetivib 10 Tablet\r
Curific-S Tablet\r
Cigalin NT 75mg/10mg Tablet\r
Cozef 6 Tablet\r
Cezil 10mg Tablet\r
Cortiriv 100mg Injection\r
Celnidip 5mg Tablet\r
Coldleft Plus Tablet\r
Cawind 10 Tablet\r
Coget D Tablet\r
Cetirzin 5mg Tablet\r
Cgtrom 1mg Tablet\r
Conivog 0.3mg Tablet\r
Cortimet 100mg Injection\r
Colocid 20mg Capsule\r
Cilnilib T 10mg/40mg Tablet\r
Cilalone T 10mg/40mg Tablet\r
Cadiflur Eye Drop\r
Cicloxola Gel\r
C Butol Tablet\r
Clonamust 0.5mg Tablet\r
Cetzest 5mg Syrup\r
Colidex 10mg/65mg/500mg Tablet\r
Chemotax 100mg Injection\r
Censir 50mg Tablet\r
Clopigal 75 Tablet\r
Cadzine A 5mg/60mg Tablet SR\r
Carcare 450mg Tablet SR\r
Cofvic-D Syrup Sugar Free\r
Cabazirix 60mg Injection\r
Cetmag L 5mg Tablet\r
Cortiroid 6mg Tablet\r
Chillpol 500mg Tablet\r
Cadpen-DSR Capsule\r
Coldwik N Tablet\r
Caditor F 10mg/160mg Tablet\r
Caditrex 50mg Injection\r
Carbadac 200mg Tablet\r
Celica 40mg Tablet\r
Clofre AS 75mg/75mg Tablet\r
Cortirox 6mg Tablet\r
Coxinip-TH Tablet\r
Cefpar MR 250mg/50mg/325mg Tablet\r
Coralev 5mg Tablet\r
Cyclodor 1% Eye Drop\r
Ccb-AH 5 Tablet\r
Cipsyp Syrup\r
Carbasma S Tablet\r
Clearoid 0.1% Gel\r
Coziant Tablet\r
Colon D 30mg/20mg Capsule SR\r
Calrov 10mg Tablet\r
Cozimax 250mg Tablet\r
Casgest 200mg Soft Gelatin Capsule\r
Cyncip Syrup\r
Curazip 500 Tablet\r
Cypidine Syrup\r
Colzee 5mg/325mg/5mg Tablet\r
Coldwik Syrup\r
Cufosa 70mg Tablet\r
Cymin MF 500 mg/250 mg Tablet\r
Clolyse 75mg Tablet\r
Clomisur 25mg Tablet\r
Cannact 50mg Tablet\r
Cinipox 5mg/2.5mg Tablet\r
Cetlordz 5 Tablet\r
Caropen D 30mg/40mg Capsule SR\r
Colgest 100mg Injection\r
Colirion Tablet\r
Cefditis 100 DT Tablet\r
Cgfloo 10mg Tablet\r
Catacof Syrup\r
Clopmark 75mg Tablet\r
Cetsu 5mg Syrup\r
Cbpan 40mg Tablet\r
Clazin 80mg Tablet\r
Cdparin 60mg Injection\r
Cofliv DX Syrup\r
CP Tel H 40mg/12.5mg Tablet\r
C Gest 100mg Injection\r
CT Nore 5 Tablet\r
Clipan D 10mg/40mg Tablet\r
Ctjoy 12.5mg Tablet\r
Cypoviz Syrup\r
Ceptopan 40mg Injection\r
Coughrow Cold Tablet\r
Cilrace 10mg Tablet\r
Cilfid 5mg Tablet\r
Clofent 50mg Tablet\r
Clopitru 75mg Tablet\r
Curethro 500 Tablet\r
Claformin 40 mg/400 mg Tablet\r
Clopiget 75mg Tablet\r
Cardisec 80mg Tablet\r
Cypta Syrup\r
Curonus 300mg Tablet\r
Cilnitag 10mg Tablet\r
Cetiminic Syrup\r
Cidloc 40 Tablet\r
Cadpin H 40mg/12.5mg Tablet\r
Colvaxy Tablet\r
Clinkos A Gel\r
Ceptovir 400mg Tablet DT\r
Cypohale Syrup\r
Coldbip-Plus Tablet\r
Cagrab-DSR Capsule\r
Carbolite G 2mg/500mg Tablet\r
Cinnarise 25mg Tablet\r
Coxitone 90 Tablet\r
Clobafit 10 Tablet\r
Cacb 8mg Tablet\r
Clopirest-ASP 150 Capsule IR\r
Cropara 250mg/5ml Suspension\r
Cytrox 5mg Tablet\r
Centaflox KT Eye Drop\r
Clonatrac 0.5mg Tablet\r
Clearclot 75mg Tablet\r
Ctrate 20mg Soft Gelatin Capsule\r
Cesic 20mg Tablet\r
Colimol Oral Drops\r
Clozorix 0.5mg Tablet\r
Cobimep-G 300mg/500mcg Capsule\r
Coxiset 90mg Tablet\r
Cinileo 10mg Tablet\r
Cladon 4 DT Tablet\r
Cypotor Syrup\r
Condic P Tablet\r
Cinsure-D Tablet\r
Cypozit Oral Drops\r
Cgpine 2.5mg Tablet\r
Cyps TC Syrup\r
Clopitral 75mg Tablet\r
Cyposcot Syrup\r
Cleofol 10mg Injection\r
Cisplat 10mg Injection\r
Citanz 100mg/2mg Capsule\r
Chirase D 50mg/10mg Tablet\r
Cevas 40IU Injection\r
Cardol 100mg Injection\r
C-Tiss Syrup\r
Cycram 1000mg Injection\r
Czartan 25mg Tablet\r
Chiset O 8mg Tablet\r
Cevadil 400mg Capsule\r
Cofamol 650mg Tablet\r
Caredec 75mg Injection\r
Clonab Plus 0.5mg/10mg Tablet\r
Cumik 250mg Injection\r
Coldvox Tablet\r
Cyfaxil 20mg/325mg/250mg Tablet\r
Cilush 10mg Tablet\r
Cumet S Cream\r
Clopod 75mg Tablet\r
Cgrab 20mg Tablet\r
Clotrax 250mg/250mg Tablet\r
Cidloc D 30mg/40mg Capsule SR\r
Cyptogood Syrup\r
Citcodec P 0.25mg/20mg Tablet\r
Cetwis Tablet\r
Citrova-F Tablet\r
Citridex M 5mg/10mg Tablet\r
Cloclo 0.5 Tablet\r
Clopitov 75mg Tablet\r
Coldlab P 5mg/500mg/5mg Tablet\r
Carveday 3.125mg Tablet\r
Cortate 50mg Injection\r
Constyl Suspension\r
Cutum 40mg Injection\r
Cypaflam 400mg/325mg Tablet\r
Cinaz DM 15mg/20mg Capsule\r
Caxin 0.25mg Tablet\r
Coldris N Tablet\r
Celithro 250mg Tablet\r
Celacob G 300mg/500mcg Tablet\r
Clonariv 0.5mg Tablet\r
Cardiclin T 10mg/40mg Tablet\r
Cypofame Syrup\r
Coldy Syrup\r
Cilnilib 10mg Tablet\r
Cough Xelle DX Syrup\r
Coufist-D Syrup\r
Cilnicen-NB 5 Tablet\r
Clomexit 50mg Tablet\r
Controsec 40mg Tablet\r
Cardikare 25mg Tablet\r
Cloford 0.5mg Tablet\r
Cinrizal D 15mg/20mg Tablet\r
Cloptri Plus Tablet\r
Capiloc MF 500mg/250mg Tablet\r
Cudine M 10mg/120mg Tablet\r
Cozartan-H Tablet\r
Curific SP 50mg/325mg/10mg Tablet\r
C Get 50mg Tablet\r
Cartelma-H Tablet\r
Chemcet-LM Tablet\r
Cyptlin Syrup\r
Cilren 10mg Tablet\r
Captiva IT 40mg/150mg Capsule SR\r
Cizicure M 5mg/10mg Tablet\r
Cinnadrive 20mg/40mg Tablet\r
Coldbu LC 5mg/10mg Tablet\r
Censof 10mg/1mg Tablet\r
Cyron Oral Drops\r
Cytocom E 150 mg/300 mg/600 mg Tablet\r
Cipvas 10mg Tablet\r
Cloday AP 150mg Tablet\r
Colcibra 100mg Tablet\r
Carato 10mg Tablet\r
Copod-B Syrup\r
Ceetori TH 60mg/4mg Tablet\r
Coxiben 90 Tablet\r
Conizine P 10mg/5mg/325mg Tablet\r
Cardivax CL 10mg/75mg Tablet\r
Cabrole D 10mg/20mg Tablet\r
Conac 75mg Injection\r
Crf 1000mg/500mg Injection\r
Carebiotic Plus Ear Drop\r
Cynamic T 500mg/250mg Tablet\r
Colhist 16 Tablet\r
Carisnil 150mg Tablet\r
Citrova Tablet\r
Coffshot Syrup\r
Chyzime D 50mg/325mg Tablet\r
Cincure 500mg Tablet\r
Cingold Tablet\r
Cilnicaid-T Tablet\r
Capilet 75mg Tablet\r
Cardivil 3.125mg Tablet\r
Clozup 0.5mg Tablet\r
Clopizim 75mg Tablet\r
Capstat 500mg Tablet\r
Calmtack 10mg Injection\r
Cambidol 50mg Tablet\r
CARDICAP 40MG CAPSULE TR\r
Citomycin 2mg Injection\r
Cedroin 60mg Injection\r
Cetrimin 10mg Tablet\r
Cetriset Tablet\r
Cumol 650mg Tablet\r
Cuti P 50mg/125mg Syrup\r
C Knot 500mg/25mg/10mg Tablet\r
Corsa-M 10mg/50mg Tablet\r
Coraflav 200mg Tablet\r
Carbowel 150mg Injection\r
Coniglu M 2mg/1000mg Tablet SR\r
Cetrimol D Syrup\r
Cilnione M 10mg/25mg Tablet\r
Chlorpan 40mg Tablet\r
Ceto Nim 100mg/325mg Tablet\r
Carvedka 3.125mg Tablet\r
Cilalone 10mg Tablet\r
Clopirest 75 Tablet\r
Cardiros 20mg Tablet\r
Conslate 40 Tablet\r
Coldfri Tablet\r
Corton 6mg Tablet\r
Costagrel 75mg Tablet\r
Clincheek Cream\r
Cisteen 50mg Infusion\r
Coszol 10mg Capsule\r
Coszin 5mg/5ml Syrup\r
Cybin PF 100mg Injection\r
Cinom 20mg Capsule\r
Ciptrin Syrup\r
Capscare 500mg Tablet\r
Cetafed Tablet\r
Combitag 400mg/325mg Tablet\r
Cefpar SP 50mg/325mg/10mg Tablet\r
Carvitop 6.25mg Tablet IR\r
Coldby Tablet\r
Caposib Tablet\r
Capra 1000mg/125mg Injection\r
Cuticort 6mg Tablet\r
Cildiart T 10mg/40mg Tablet\r
Coxrow P 60mg/325mg Tablet\r
Colpanil 20 mg/50 mg/325 mg Tablet\r
Cetshine M 5mg/10mg Tablet\r
Coldnect Tablet\r
Coldlic Tablet\r
Colitrex M 500mg/250mg Tablet\r
Caregest 200mg Capsule\r
Curagest 100 Injection\r
Clohart A 75mg/75mg Tablet\r
Cadinac NP 100mg/325mg Tablet\r
Clopifod 75mg Tablet\r
Cardicure AT 5mg/50mg Tablet\r
Cynor D 15mg/20mg Tablet\r
Coteson 200mg Injection\r
Corfax 120mg Tablet\r
Cosamol Tablet\r
Clinzit AD Gel\r
Cromed 250mg Tablet\r
Coughrow D 5mg/2mg/10mg Soft Gelatin Capsule\r
Coraz 200mg Dry Syrup\r
Cetcyte M 5mg/10mg Tablet\r
Cumont-L Tablet\r
Conte M Syrup\r
C-Loc Injection\r
Cimnic TH 4mg/100mg/325mg Tablet\r
Cobacag G 300mg/500mcg Tablet\r
Cetranic M 5mg/10mg Tablet\r
Cinawel 25mg Tablet\r
Cadicin 100mg Injection\r
Canefo D Gel\r
Cetrinat 10mg Tablet\r
Carz 200mg Tablet\r
CYS-D 50mg/10mg Tablet\r
Casdom Oral Drops\r
Cetcocin 5mg/500mg/5mg Tablet\r
Cortivoiz 6mg Tablet\r
Cofsolve-D Syrup\r
Cafzin Tablet\r
Chek S 50mg/10mg Tablet\r
Ciaz-SR 100 Tablet\r
Curirab 20 Tablet\r
Cold Blow Total Tablet\r
Clopvex AT 20mg/75mg Tablet\r
Cold Lan Syrup\r
Cilnifab-T Tablet\r
Clopeart 75mg Tablet\r
Cappan D 30mg/40mg Capsule SR\r
Conand 50 Injection\r
Cincare 500mg Tablet\r
Cortwel 6 Tablet\r
Clanky A Cream\r
Cilnirem 10 Tablet\r
Chillpan Tablet\r
Cognim 100mg Tablet\r
Cytraze 1000mg Injection\r
Cipid Extra 30mg/25mg/500mg/5mg Tablet\r
Cintamore Tablet SR\r
CADRIN 2.6MG TABLET\r
CINERAX-D 15MG/20MG TABLET\r
Clospir 75mg/75mg Tablet\r
Ceteze Syrup\r
Cypnis L Drop\r
Cytrosar 100mg Injection\r
Cyclate Drop\r
Cenoza-A 75mg/75mg Capsule\r
Cizetol 200mg Tablet\r
Catrisol 0.5mg Tablet\r
Cetist L 5mg Tablet\r
Cetrila-M 5mg/60mg Tablet\r
Cholatin 20mg Tablet\r
Conzet 25mg Tablet\r
Cyclobion 1% Eye Drop\r
Clobigrel 75mg Tablet\r
Coldace CT 5mg/500mg/60mg Tablet\r
Cortsha 6mg Tablet\r
Cardizest 6.25mg Tablet\r
Cufzole D Syrup\r
Chymoking DP 50mg/325mg Tablet\r
Cetazine AM Syrup\r
Cozar-H Tablet\r
Chiny GP Tablet\r
Cadiflux D 30mg/40mg Capsule SR\r
Cetrilx 10mg Tablet\r
Cinizone 25mg Tablet\r
Cinnarem Tablet\r
Caltouch 6 Injection\r
Coravog 0.2mg Tablet\r
Cardimon 10mg Tablet\r
Carmeg 200mg Tablet\r
Cardika AM 5mg/2.5mg Capsule\r
Cetisfy-L 5mg Tablet\r
Cardpin 5mg Tablet\r
Conram H Tablet\r
Cetafen JR 100mg/125mg Tablet\r
Cetnac 10mg Tablet\r
Chirodec 50mg Injection\r
Chimal 500mg Tablet\r
Cavat 25mg Tablet\r
Cufpure P Syrup\r
Capcid O Syrup\r
Conivog M 500mg/0.3mg Tablet\r
Canvog GM 2mg/500mg/0.2mg Tablet SR\r
Ceetori 90mg Tablet\r
Cetzevo 5mg Tablet\r
Cetwet 5mg Tablet\r
Coldlive P Syrup\r
Clovastin 10mg Tablet\r
Cypjem Syrup\r
Clibtab 5mg/2.5mg Tablet\r
Clinyu-AD Gel\r
Culmi H 12.5mg/40mg Tablet\r
Conicort 6mg Tablet\r
Curotrip 12.5mg/5mg Tablet\r
Cilazor T 10mg/40mg Tablet\r
Camcin 4000mg/500mg Injection\r
Codli Plus 5mg/325mg/5mg Tablet\r
Clopithin A 75mg/75mg Tablet\r
Cycolite Oral Drops\r
Codphos DX Syrup\r
Cetzil Forte 10mg Tablet\r
Cadpace 40mg Tablet\r
Cypotune Syrup\r
Cantonac P 50mg/325mg Tablet\r
Cbzee B Cream\r
Carezim 3.125mg Tablet\r
Curenin 100mg Injection\r
Cascahist Syrup\r
Cisanorm 10mg Tablet\r
Camnox 8mg/325mg Tablet\r
Cadcof CX Syrup\r
Cobamide P 100mg/325mg Tablet\r
Comezole 20 Capsule\r
Carelet 16mg Tablet\r
Coldown Plus Tablet\r
Citcodec 20mg Capsule\r
Clariset Injection\r
Copa P 0.5mg/20mg Tablet\r
Cilnita 5mg Tablet\r
Clopvex Asp 75mg/75mg Tablet\r
Curesol D 10mg/30mg Capsule\r
Cetimax Cold Tablet\r
Cetnir Tablet\r
Cetrikaa 10mg Tablet\r
Cetrifed D 5 mg/60 mg Tablet\r
Claritec 10mg Tablet\r
Capres 500mg Tablet\r
Cetrimol 10mg Tablet\r
Clovitrate 30mg Tablet SR\r
Clobakon 10mg Tablet\r
Cof Q Expectorant\r
Cyplan 40mg Capsule\r
Cool Zone-O 4mg/10mg Tablet\r
Conticort 6mg Tablet\r
Cendon 15mg/20mg Tablet\r
Coxulide P 100mg/325mg Tablet\r
Cyclogan 20mg/500mg Tablet\r
Cold Relief 500mg/25mg/5mg Tablet\r
Camco 10mg Tablet\r
Compen 2.5mg/60mg Tablet\r
Cadnim P 100mg/325mg Tablet\r
Cutin EZ 10mg/10mg Tablet\r
Clojoy 5mg Tablet\r
Cuhist M 5mg/10mg Tablet\r
Curidec 50 Injection\r
Coldwor Tablet\r
Ctnim 425 Tablet\r
Carbasafe 100mg Tablet\r
Cetrinita M 5mg/10mg Tablet\r
Cnz Dom 15mg/20mg Tablet\r
Ctkast 5mg/10mg Tablet\r
Cetiviz L 5mg Tablet\r
Coxika 90mg Tablet\r
Citipan 40mg Tablet\r
Clopichis 75mg Tablet\r
Calmtodip 30mg/40mg Capsule SR\r
Country Life Glycine 500mg Tablet\r
Cenodom 10mg/20mg Tablet\r
Combidol 5mg/2mg Kit\r
Cetree 10mg Tablet\r
Carplat 450mg Injection\r
Centonil 10mg/10mg Tablet\r
Cymotin 20mg/500mg Tablet\r
Ceture Plus 10mg/60mg Tablet\r
Cevin 10mg Injection\r
Cyclol 20mg/500mg Tablet\r
Cotac D 10mg/150mg Tablet\r
Coxstat 90mg Tablet\r
Capispas DM 80mg/250mg Tablet\r
Cetrimark 10mg Tablet\r
Curebiotic Ear Drop\r
Cdec 50mg Injection\r
Cilindia 5mg Tablet\r
Cynagra 50mg Tablet\r
Clogrel-A Capsule SR\r
Conisure T 60mg/4mg Tablet\r
Ctron 2mg Oral Drops\r
Citcodec Fort 0.25mg/20mg Tablet\r
Cardicure LP 5mg/5mg Tablet\r
Chilmic AZ 500mg Tablet\r
Catagesic 50mg/325mg Capsule\r
Clipzin D 15mg/20mg Tablet\r
Cetirid 5mg Syrup\r
Canto Mol 1% Infusion\r
Cynotri Syrup\r
Cystirab 20mg Tablet\r
Cijomont-LC Tablet\r
C Day 10mg Tablet\r
Cyptamin 5ml Syrup\r
Clomiday 50mg Tablet\r
Corzole 40mg Injection\r
Capricin 500mg Injection\r
Campar 4mg/500mg Tablet\r
Cisco-T Oral Drops\r
Cypotri Syrup\r
Cetarap 500mg Tablet\r
Cyporobe Syrup\r
Carzine P 5mg/325mg/10mg Tablet\r
Coldwar DX Syrup\r
Colchietob Tablet\r
Camto 100mg Injection\r
Contro KT Eye Drop\r
Cetmor L 5mg Tablet\r
Cudec 50mg Injection\r
Corcool 30mg/20mg Capsule\r
Curemoist Eye Drop\r
Chillrab Tablet\r
Coatdenal Syrup\r
Colrib-DSR Capsule\r
Comc Ultra Eye Drop\r
Caldec 25mg Injection\r
Cetrinita 5mg Tablet\r
Capreg 50mg Tablet\r
Capride 100mg Tablet\r
Cortgee 100mg Injection\r
Cisawal 10mg Tablet\r
Citabol 1400mg Injection\r
Comvine 30 mg/20 mg Capsule\r
Cet CCF 5mg/500mg/60mg Tablet\r
Car DP Tablet\r
Cito Pan 40mg Injection\r
Carebolin 25mg Injection\r
Cincar 400mg Tablet\r
Cofease 5mg/10mg Tablet\r
Cudase D 50mg/10mg Tablet\r
Clopivib A 75mg/75mg Tablet\r
C Grel 75mg Tablet\r
Cetariv 10mg Tablet\r
Comfate O Syrup\r
Cinnova 15mg/20mg Tablet\r
Cloblus 5mg Tablet\r
Cefisure 5mg/10mg Tablet\r
Corova 650mg Tablet\r
Cinvus-D Tablet\r
Colchifenac Tablet\r
Cypja Liv Syrup\r
Cyposung Syrup\r
Caredic-P Tablet\r
Clopinita 75mg Tablet\r
Closty 50mg Tablet\r
Checkkof BR Syrup\r
Calmflox 20mg Capsule\r
Cefdipar Dry Syrup\r
Carbapa 200mg Tablet\r
Cinvas 10mg Tablet\r
Camica 500mg Injection\r
Cardem 60mg Tablet\r
Ctor 10mg Tablet\r
Ceptocid 10mg/20mg Capsule\r
Cardiomart H 40mg/12.5mg Tablet\r
Cetrish AD Tablet\r
Clomizil 25mg Capsule\r
Cinkos 25mg Tablet\r
Cyclodiva Tablet\r
Cortimol 6mg Tablet\r
Cetluka M 5mg/10mg Tablet\r
Ciszine 10mg Tablet\r
Corthenz 100 Injection\r
Cadoric 90mg Tablet\r
Cypozum Syrup\r
Corty Liv-F Tablet\r
Cypozex-T Syrup Sugar Free\r
Cemylo Plus 4mg/50mg Tablet\r
Clovcort 6mg Tablet\r
Clomicite Tablet\r
Cure E 800mg Tablet\r
Carmuta 450mg Injection\r
Chemobort Injection\r
Cizonil 5mg Tablet\r
Cetrish 10mg Tablet\r
Cortidef 6mg Tablet\r
Chupp Soft Gelatin Capsule\r
Cetlar 10mg Capsule\r
Contraflam P 37.5mg/325mg Tablet\r
Closar Oral Drops\r
Cetriwin P 10mg/60mg Tablet\r
Coldycid Tablet\r
Coligra 120mg Tablet\r
Coxiloc TH 60mg/4mg Tablet\r
Clonamir 0.5mg Tablet\r
Corkast 5mg Tablet\r
Cytowel 500mg Injection\r
Clovell 0.25mg Tablet\r
Culactone 20mg/50mg Tablet\r
Cetdom 10mg/325mg Tablet\r
Cypomit Syrup\r
Caret-Thio 64 Tablet\r
Cortidel 6 Tablet\r
Copine P 5mg/50mg Tablet\r
Clovimet 1000mg Tablet SR\r
Cijo-Spas Tablet\r
Curetham-TX Tablet\r
Cantomox KT Eye Drop\r
Cantomic DR 80mg/250mg Tablet\r
Citori TH 60mg/4mg Tablet\r
Clonitoin 100mg Tablet\r
Coxient PG 75mg/60mg Tablet SR\r
Curedec 50mg Injection\r
Caybutyl 650 mg/65 mg Tablet\r
Carion X 50 mg/1.25 mg/4 mg Syrup\r
Clopijoy 75mg Tablet\r
Ceten 5mg Tablet\r
Coldnac-P Nasal Drops\r
Cynfozin Syrup\r
Cizlee M 5mg/10mg Tablet\r
Cuon 4mg Tablet\r
Clomipax 50mg Tablet\r
Cypoxor Syrup\r
Cipadin 10mg Tablet\r
Coldonov Tablet\r
Cgox 150mg Tablet\r
Cyclinor 25mg Tablet\r
Cypowick Syrup\r
Clipan 40mg Tablet\r
Citapmol 650 Tablet\r
Closax 0.5mg/20mg Tablet\r
Cypcodine Syrup\r
Cydol Oral Drops\r
Cicardia 20mg Tablet\r
Cydil Plus 55 mg/1.5 mg Drop\r
Combipunch 100 mg/5 mg Tablet\r
Carbox OD 300mg Tablet\r
Cisget 50mg Injection\r
Czip 125mg/5mg Syrup\r
Clonosham 5mg Tablet\r
Chifnir 300mg Tablet\r
Cetbex-L 5mg Tablet\r
Clintip 10mg Tablet\r
Cyties 10mg/250mg Tablet\r
Cozirab 20mg Tablet\r
Clozamax 0.5mg Tablet MD\r
Concet L 5mg Tablet\r
Cypatec D 10mg/150mg Tablet\r
Cosapan 40mg Tablet\r
Conte-A Tablet\r
Cppan-D Tablet\r
Carvenita 6.25mg Tablet\r
Cospel Plus Syrup\r
Cyclosym 10mg/250mg Tablet\r
Capzit LB 500mg Tablet\r
Clipdef 6mg Tablet\r
Coldmed Plus Tablet\r
Cetvent BR Syrup\r
Citephi 5mg Syrup\r
Chargel Gel\r
Coldpure 5mg Tablet\r
Cithro 500mg Tablet\r
Chemobine 200mg Injection\r
Cetag 10mg Tablet\r
Centagesic Eye Drop\r
Cofsyryl Syrup\r
Citadelm 20mg Tablet\r
Caprodec 50mg Injection\r
Canozol-D 10mg/40mg Tablet\r
Closarten 50mg Tablet\r
Clopiwa AP Capsule\r
Cynosleep 10mg/1mg Tablet\r
Croner 5mg Tablet\r
Carbocare 150mg Injection\r
Clomet P 5mg/500mg Tablet\r
Cylenc F 20mg Tablet\r
Cetdex Syrup\r
Cuzole-D 10mg/20mg Capsule\r
Cuflam PTH 8mg/100mg/325mg Tablet\r
City D Tablet\r
Cinzim Tablet\r
Coromez 20mg Capsule\r
Clomijet 25mg Tablet\r
Cornate 0.5% Eye Drop\r
Cts Oral Drops\r
Conidep AT 5mg/50mg Tablet\r
Cadsaar 20mg Tablet\r
Conimom 0.1% Cream\r
Chemcet-L Tablet\r
Cldn TM 10mg/40mg Tablet\r
Cubflam Injection\r
Culort 10mg Tablet\r
Corty Dec 25 Injection\r
Clipzith 250mg Tablet\r
Curohep Syrup Sugar Free\r
Coldinix Syrup\r
Cetsafe AM 10mg/75mg Tablet SR\r
Cotez 6mg Tablet\r
Celogesh 200mg Tablet\r
Chymodase DK Tablet\r
CEMALO 10MG TABLET\r
Curio 4mg/500mg Tablet\r
Cecort 40mg Injection\r
Cheklip 20mg Tablet\r
Ceaseall 5mg Tablet\r
Contis Tablet\r
Cypup L 2mg Syrup\r
Coniza 40mg Tablet\r
Cetrivac 5mg Syrup\r
Coldsil 500mg/25mg/4mg Tablet\r
Caropen 40mg Tablet\r
Chez Syrup\r
Cbpan D 30mg/40mg Capsule SR\r
Cycleen 1% Eye Drop\r
Cainevol Gel\r
Cubaz 300mg Tablet SR\r
Cutoin 100mg Tablet\r
Cyafort Syrup Delicious Orange\r
Clodipam 0.5mg/10mg Tablet\r
Cizoren Plus 5mg/2mg Tablet\r
Coniglu G 1mg/500mg Tablet SR\r
Carzep 200mg Tablet\r
Cuflik-AD Syrup\r
Cetaza 5 Tablet\r
Condic-S Tablet\r
Coazy LB 500mg Tablet\r
Cetrane L 5mg Tablet\r
Cemelo 2mg Oral Drops\r
Cetcon 10mg Tablet\r
Carvasc 5mg Tablet\r
Cinzex D 15mg/20mg Tablet\r
Cufmark-DX Syrup Sugar Free\r
Canto Tel 40mg Tablet\r
Clopvex RT 10mg/75mg Tablet\r
Cardiovil 25mg Tablet\r
Chlordyl 100 mg/2 mg Tablet\r
Corlide Depot 3.75mg Injection\r
CARBASURE 400MG TABLET\r
Cogrel 75mg Tablet\r
Curebid 400mg Tablet\r
Cinbro D 15mg/20mg Tablet\r
Cetadic 50mg/500mg Tablet\r
Chimol N 100mg Tablet\r
Cypactin 2mg Syrup\r
Cyvas 10mg Tablet\r
Chestlon LH Syrup\r
Cypget Oral Drops\r
Cortyzin 10mg Tablet\r
Cetnez AM 5mg/75mg Tablet\r
Cicitri 10mg Tablet\r
Cutspas-C Tablet\r
Cortiscan 100 Injection\r
Cetzaris 5mg Tablet\r
Cygrin 75mg Tablet\r
Cetzoc P 5mg/325mg/10mg Tablet\r
Cansigra 180mg Tablet\r
Cortiwise 6mg Tablet\r
Cubol G 300mg/500mcg Tablet\r
Cetcan P 2 Tablet\r
Cadvog M 500mg/0.3mg Tablet SR\r
Coughex Cold Syrup\r
Cardiolol H 5mg/12.5mg Tablet\r
Clocofen 75mg Injection\r
Canctroz 2.5mg Tablet\r
Cipid CF 5mg/325mg/5mg Tablet\r
Ceezole 40mg Tablet\r
Celpoietin 10000IU Injection\r
Cetrila-P 10mg/30mg Tablet\r
Cetvo 5mg Tablet\r
Cinamat 5mg/50mg Tablet\r
Coxiko 20mg Injection\r
Caven 2.5mg Tablet\r
Ciancold Tablet\r
Caswin P 0.05% Nasal Drops\r
Combidom Tablet\r
Cispel 10mg Tablet\r
Coolapp Syrup\r
Calobiotic Eye Drop\r
Cadros F 160mg/10mg Tablet\r
Cppan 40 Tablet\r
Candimat G 2mg/500mg Tablet\r
Clopogril-AS Tablet\r
CT Gest 100mg Soft Gelatin Capsule\r
Cystrom Syrup\r
Cufphlox D Syrup\r
Coldnice Syrup\r
Canto Tel H 40mg/12.5mg Tablet\r
Cortimas 6mg Tablet\r
Coxify 90mg Tablet\r
Combidase 50mg/10mg Tablet\r
Cegra 120 Tablet\r
Cobarb 30mg/100mg Tablet\r
Ctor AM 5 mg/10 mg Tablet\r
Ciclez 160mcg Inhaler\r
Curesin 500mg Injection\r
Cortijesik 6mg Tablet\r
Complatt 75mg/75mg Tablet\r
Clotide 0.75mg/ml Infusion\r
Cyvent 2mg/10mg Tablet\r
Cetoday 10mg Tablet\r
Calmtech 10mg/1mg Tablet\r
Ckold 500mg/30mg/3mg Tablet\r
Corta 100mg Injection\r
Chestorex Tablet\r
Cyclovol 10mg Injection\r
Cydon Oral Drops\r
Capirab IT 20mg/150mg Capsule SR\r
Cardiomart 40mg Tablet\r
Chymovex Plus 50mg/325mg Tablet\r
Clonsa Plus 0.5mg/10mg Tablet\r
Cortway 6mg Tablet\r
Cypogod T Syrup\r
Cirmon 4mg Injection\r
Cintyp D 15mg/20mg Tablet\r
Cofax D Syrup\r
Cinrose-D Tablet\r
Coxiway 90mg Tablet\r
Cetquino 5mg Tablet\r
Chlordica 12.5mg Tablet\r
Cidacar-D 10mg/20mg Capsule\r
Cetriken 10mg Tablet\r
Corgone 200mg Tablet SR\r
Cetisfy 10mg Tablet\r
Cartelma Tablet\r
Cefytel AM Tablet\r
Cfclo-SP Tablet\r
Codybex Syrup\r
Cuzep 0.25mg Tablet\r
Ctgone Syrup\r
Cuffdyne-D Syrup\r
Culob S Cream\r
Coffmik Syrup\r
Cancyln 400mg Tablet\r
Cardiozen EZ 10mg/10mg Tablet\r
Captaz 15mg Tablet\r
Cyclosym ET 250mg/250mg Tablet\r
Castom 650 Tablet DT\r
Cinaallit-D Tablet\r
Curekuf D Syrup\r
Contixate 200mg Tablet\r
Cufnox D Syrup\r
Canto Stat 40mg Tablet\r
Cetlov 5mg Tablet\r
Cureglit 15mg Tablet\r
Clopicaid-A 150 Tablet\r
Concid I.V. Injection\r
Cinotis D 15mg/20mg Tablet\r
Cetcyte 5mg Tablet\r
Cezotrip H 12.5mg/5mg Tablet\r
Carbnol 10mg Tablet\r
Cetrahist 10mg Tablet\r
Cetnol PP 250mg/2.5mg Syrup\r
Cardikare H 50 mg/12.5 mg Tablet\r
Cabocyta 60mg Injection\r
Conit 10mg Tablet\r
Calmtec-P 0.25mg/20mg Tablet\r
Cedcozine 1000mg Injection\r
Cardilol AM 5mg/5mg Tablet\r
C Nan 50mg Injection\r
Cadiplat 50mg Injection\r
Clopogril-A Tablet\r
Cadic 75mg Injection\r
Colikon 20mg/500mg Tablet\r
Cuzpan 40mg Tablet\r
Ccfs Tablet\r
Cumef D 80mg/250mg Tablet\r
Citlense Tablet\r
Coxtwo 50mg Tablet\r
Cypnex Syrup\r
Cyclod P 20mg/325mg Tablet\r
Cuffpine-D Syrup\r
Coldase Plus 100mg/325mg Tablet\r
Coxday 60mg Tablet\r
Cety 10mg Tablet\r
Cadinase MR 250mg/50mg/325mg Tablet\r
Cfclo D 50mg/10mg Tablet\r
Ceptamol-IV Infusion\r
Coxient TH 60mg/4mg Tablet\r
Clonin Tablet\r
Claceno 50mg/500mg Tablet\r
Capreg MNT 75mg/10mg/1500mcg Tablet\r
Clomset L Tablet\r
Copaz 20mg Capsule\r
Corzolam 0.25mg Tablet\r
Cinrizal 25mg Tablet\r
Cintac-D 10mg/25mg Tablet\r
Caslide 100mg Tablet\r
Cetpine 5mg Syrup\r
Clofedac-AQ Injection\r
Cutum D 10mg/20mg Tablet\r
Cmet 500mg Tablet\r
Cangina H 12.5mg/20mg Tablet\r
Cobjest G 300mg/500mcg Tablet\r
Colisun 20mg/500mg Tablet\r
Carvilix 6.25mg Tablet\r
Canluk F 10mg/120mg Tablet\r
Ciladevak 10mg Tablet\r
Conimol 650mg Tablet\r
Cypocity Syrup Orange Sugar Free\r
Cydam Syrup\r
Cortr 30mg Tablet\r
Cyporma Syrup\r
Casapara 500mg Tablet\r
Cure Lor 8mg/325mg Tablet\r
Citori 90mg Tablet\r
Coldargic Syrup\r
Comzid M 80 mg/500 mg Tablet\r
Clindasaratan Plus 150mg/12.5mg/5mg Tablet\r
Cortamed 100mg Injection\r
Clofemic 10mg/250mg Tablet\r
Cosazole D 10mg/20mg Capsule\r
Claripan 40mg Tablet\r
Cugesic SP 50mg/325mg/15mg Tablet\r
Coxstat P 60mg/325mg Tablet\r
Curecin 500mg Injection\r
Cetos 10mg Tablet\r
Carbdac 200mg Tablet\r
Cedoze Tablet\r
Clipcare 10mg Tablet\r
Convog-M3 Tablet PR\r
Clez 0.5mg Tablet\r
Cadglib M 5mg/500mg Tablet\r
Crobeta 200 Tablet CR\r
Cinarmax 25mg Tablet\r
Cabnac DP 50mg/325mg/10mg Tablet\r
Cyptone PD Oral Drops\r
Colbastat 40mg Tablet\r
Cufbret DX Syrup\r
Cofnyl AX Syrup\r
Clovolac T 400mg/4mg Tablet\r
Curicam 20mg Injection\r
Cuflone DX Syrup\r
Coflik-D Syrup\r
Cotul O Syrup\r
Cetrison A Tablet\r
Cgryl 1mg Tablet\r
Cetvee-L Tablet\r
Ctelh 40mg/12.5mg Tablet\r
Coughex-DM Syrup\r
Cthium 300mg Tablet\r
Cinjoy 75mg Tablet\r
Catarrh Syrup\r
Cetiniv 5mg Tablet\r
Carnoxa 60mg Injection\r
Cetsab 10mg Tablet\r
Cetrimin-D 10mg/60mg Tablet\r
Celarix 5mg Tablet\r
Claglid MV 0.3mg/500mg/60mg Tablet\r
Cantomic 250mg Injection\r
Coldargic Drop\r
Chlorfluhex 50 mg/2 mg/5 mg Tablet\r
Capsylate T 250mg Tablet\r
Cabeta 5mg/50mg Tablet\r
Cytares Injection\r
Cimfena 120 Tablet\r
Cartishil D Capsule\r
Combitel 10mg/500mg/50mg Tablet\r
Cypomore Syrup\r
Canluk 5mg/10mg Tablet\r
Continuri D 0.4mg/0.5mg Tablet\r
Canrythm 0.25mg Tablet\r
Cortisym 200mg Injection\r
Cuzith 500mg Tablet\r
Cutram P 50mg/325mg Tablet\r
Cunafil 100mg Tablet\r
Cardinid 10mg Tablet\r
Cetvic-M Tablet\r
Cozaris 50mg Tablet\r
Cindyn D 15mg/20mg Tablet\r
Cispain 75mg Injection\r
Cagpan 40 Tablet\r
Clonik 50mg Tablet\r
Cetvent 5mg Tablet\r
Covipan D 30mg/40mg Capsule SR\r
Cortmed 6mg Tablet\r
Cypnis L Syrup\r
Caditel 40mg Tablet\r
Clopino 25mg Tablet\r
Clearitol 1000mg Injection\r
Cylenc DS 250mg Tablet\r
Ciscare 10mg Injection\r
Casdom 20mg Tablet\r
CD OM 20mg Capsule\r
Coldutch Tablet\r
Carnezia VG 2mg/500mg/0.2mg Tablet\r
Czar AM 25mg/2.5mg Tablet\r
Chemophos 500mg Injection\r
Clofedac-SP Tablet\r
Coldanak P Tablet\r
Clikon 2mg Oral Drops\r
Cilnigrap 10mg Tablet\r
Cadnol AT 5mg/50mg Tablet\r
Cholebloc 5mg Tablet\r
C Pin Eye Drop\r
Creamet G 1mg/500mg Tablet\r
C Mic 500mg Injection\r
Clomiziv 50mg Tablet\r
Cildiart 10mg Tablet\r
Clonaric 0.5mg Tablet\r
Cikabit 250mg Injection\r
Connectpam Injection\r
Casacit 10mg Tablet\r
Capace D 30mg/40mg Capsule SR\r
Cobokind G 300mg/500mcg Tablet\r
Coxient P 60mg/325mg Tablet\r
Colubutol 800mg Tablet\r
Ctor Asp 10 mg/150 mg Tablet\r
Chemosid 100mg Injection\r
Coleth-P 50mg/500mg Tablet\r
Conit-A 5mg/60mg Tablet\r
Crozith 500mg Tablet\r
Cetip-A 5mg/60mg Tablet\r
Coravas E 10mg/10mg Tablet\r
Carlant 3.125mg Tablet\r
Colbol 500mg Injection\r
Coslan 30mg Capsule\r
Colzit 250mg Tablet\r
Cetnid 5mg Syrup\r
Chilstom 40mg Injection\r
Cypvay Syrup\r
Cetriact 10mg Tablet\r
Cetvic 5mg Tablet\r
Cordec 50 Injection\r
Chenim Tablet\r
Clozatask 100mg Tablet\r
Cypfed Oral Drops\r
Colrib 20 Tablet\r
Cetranic 5mg Tablet\r
Clopvex 75mg Tablet\r
Cagrab 20mg Tablet\r
Cliknim-P Tablet\r
Clot TX 250mg/250mg Tablet\r
Clinz-D Syrup\r
Cottflam-SP Tablet\r
Cavator-H Tablet\r
Cetley A 5mg/75mg Tablet SR\r
Carvimed 12.5mg Tablet\r
Ctexil 100mg Injection\r
Cetexel 80mg Injection\r
Cytaramax 100mg Injection\r
Cnoxrin 60mg Injection\r
Cizirap 10mg Tablet\r
Cumycin 500mg Tablet\r
Chimol NP 100mg/325mg Tablet\r
Cinas 500mg Injection\r
Cancyt 100mg Injection\r
Cidlast-A Suspension\r
Crogest 200mg Soft Gelatin Capsule\r
Clopiriv 75mg Tablet\r
Clobaday 5mg Tablet\r
Cam EL 20mg Injection\r
Clocold-N Tablet\r
Coxvolt-P Tablet\r
Coniphage G 300mg/500mcg Tablet\r
Clovolac 500mg Tablet\r
Cinsat 25 Tablet\r
Cufokin-D Syrup\r
Caremik 100mg Injection\r
Cetrafit-M Tablet\r
Cozyrab 20mg Tablet\r
Ciptex Syrup\r
Coxmet 90mg Tablet\r
Cinnasia 25mg Tablet\r
Cuzcet 500mg/50mg Tablet\r
Cool Zone-DXR 30mg/20mg Capsule\r
Coldsip-DX Syrup\r
Crogest 100mg Injection\r
Cyclon Oral Drops\r
Cilzine Tablet\r
Cdoxin 50mg Injection\r
Cetmax-DC 10mg/30mg Tablet\r
Cycloex 800mg Tablet\r
Cisariv 10mg Tablet\r
Canzide M 80mg/500mg Tablet\r
Coolkrit D Syrup\r
Clopinita A 75mg/75mg Tablet\r
Cyzoc-T Syrup\r
Chek D 75mg Injection\r
Carxib 90mg Tablet\r
Cetriva 10 Tablet\r
Curegest 200mg Soft Gelatin Capsule\r
Cuflina-D Syrup\r
Cetdor AL Syrup\r
Clohart 75mg Tablet\r
CougMin Syrup\r
Carbotinal 150mg Injection\r
Capocid DM 10 mg/20 mg Capsule\r
Calport 1250mg/250IU Tablet\r
Cetdrine P 10mg/500mg/60mg Tablet\r
Came 100mg Injection\r
Cylec 0.5mg Tablet\r
Cetdes Tablet\r
Clonzep 0.25mg Tablet\r
Cinamost D 15mg/20mg Tablet\r
Clonef 10mg/250mg Tablet\r
Canzox 50mg/325mg/10mg Tablet\r
Cozirab IT 20mg/150mg Capsule\r
Cetdin A 5mg/60mg Tablet\r
Cuhist 5mg Tablet\r
Clefnate 50mg Injection\r
Clifresh 10mg Tablet\r
Coligan-TM Tablet\r
Cosodril PD Tablet\r
Cinalife 40mg Injection\r
Caduto 10 Tablet\r
Cortirage 6mg Tablet\r
Cumet GP 1mg/500mg/15mg Tablet\r
Condic Aqua 75mg Injection\r
Cetrafit Tablet\r
Cetnar 5mg Syrup\r
Conikacin 500mg Injection\r
Citarip 10mg Tablet\r
Clopvion 75mg Tablet\r
Cufnox T Syrup\r
Cufrik-D Syrup\r
Colxib 90mg Tablet\r
Cyzax 2mg Tablet\r
Confilev 500mg Tablet\r
Corova-P Syrup\r
Calmgesic T Tablet\r
Cadec 25mg Injection\r
Cetmex 20mg Tablet\r
Cytalagen 200mcg Tablet\r
Cenbaclo 20mg Tablet ER\r
Cetamef Forte Syrup\r
Coxybutol 800mg Tablet\r
Cinamica 100mg Injection\r
Cilnivib 10mg Tablet\r
Codcort 6mg Tablet\r
Cadcort 6mg Dry Syrup\r
Cofdence Syrup\r
Cethist 10mg Tablet\r
Conbid 80mg/500mg Tablet\r
Clovecort 40mg Injection\r
Colrab 20mg Injection\r
Cosmirab D 30mg/20mg Capsule SR\r
Clonem A 75mg/75mg Tablet\r
Carefine M Ointment\r
Cetmark 10mg Tablet\r
Cozyrab D 10mg/20mg Tablet\r
Cantotel AM 40mg/5mg Tablet\r
Cyclex 200mg Tablet\r
Cardiwat AM 40mg/5mg Tablet\r
Cardiwat 20mg Tablet\r
Coltra-H 40mg/12.5mg Tablet\r
Cuzole 20mg Capsule\r
Canzide 80mg Tablet\r
Cetdin P 2.5mg/4mg Tablet\r
Cadictin L Syrup\r
Cilomist Hfa 160mcg Inhaler\r
Catrab 20mg Injection\r
Clade 250mg Tablet\r
Clopidis 75mg Tablet\r
Ckent-A Tablet\r
Cordis 50 Injection\r
Coniphage N 75mg/10mg Tablet\r
Cabnac 75mg Injection\r
Cadinik A Gel\r
Codlicet 10mg Tablet\r
Clopisys 75 Tablet\r
Cilasung 5mg Tablet\r
Caudithro 250 Tablet\r
Cetonid 5mg Tablet\r
Constyl-M Suspension\r
Courid Syrup\r
Closarten H 50mg/12.5mg Tablet\r
Cortrev 6mg Tablet\r
Cetvent M 5mg/10mg Tablet\r
Casadec 25mg Injection\r
Chemoressa 250mg Tablet\r
Cypzine 10mg Tablet\r
Cetleen 5mg Tablet\r
Cespas D 80mg/250mg Tablet\r
Cetdin 2.5mg Syrup\r
Cadlone 25mg Injection\r
Clomiriv 25mg Tablet\r
Clocifem 50mg Tablet\r
Cypohext Syrup\r
Cypichol Syrup\r
Conidrot M 80mg/250mg Tablet\r
Curilol H 50mg/12.5mg Tablet\r
Clonris P 25mg/0.5mg Tablet\r
Capgab NT 400mg/10mg Tablet\r
Curipan 40 Injection\r
Cottflam-P Tablet\r
Centinext-MT Tablet\r
Canvass 10mg Tablet\r
Curenan 50mg Injection\r
Coloplate 50mg Injection\r
Clfate 1000mg Suspension\r
Cindalin-CH 5mg/12.5mg Tablet\r
Cetrish D 500mg/30mg/2.5mg Tablet\r
Cbnim P 100mg/325mg Tablet\r
Cufdoz B Syrup\r
CEMALO-AT 5MG/50MG TABLET\r
Cudrot M 80mg/250mg Tablet\r
Cyporap Syrup\r
Cliffzole 20mg Capsule\r
Cociarab D 10mg/40mg Tablet\r
Cypdot Syrup\r
Coolnix Tablet\r
ColdORest Tablet\r
Capdef 30mg Tablet\r
Caprgblin-NT Tablet\r
Cetnos LA Tablet\r
Curifen AQ 75mg Injection\r
Clogigo 10mg Tablet\r
Caudiz 20mg Capsule\r
Cagcort 6mg Tablet\r
Cyclod M 20mg/250mg Tablet\r
Cinaman 75mg Tablet\r
Curedef 6 Tablet\r
Cinmik 250mg Injection\r
Cantokof-DX Syrup\r
Claformin HS 80 mg/500 mg Tablet\r
Chrozap 50mg Tablet\r
Chlordyl H 50 mg/2 mg Tablet\r
Cachril Expectorant\r
Cirodome 1mg Suspension\r
Contradoc 50mg Tablet\r
Cyhet Syrup\r
Cetvil 5mg Syrup\r
Cimsulide 100mg Tablet\r
Cadesol 25mg Injection\r
Clopitrust 75mg Tablet\r
Canvog M 1mg/500mg/0.2mg Tablet SR\r
Cenamic D 10mg/250mg Tablet\r
Cyplol Oral Drops\r
Clonacare AP 0.25mg/20mg Tablet\r
Cosnaid-P Tablet\r
Cetrittle 5mg Tablet\r
Cepna AQ 75mg Injection\r
Codli AM 5mg/60mg Tablet\r
Casneuro-G Tablet\r
Cinnzar D 15mg/20mg Tablet\r
Cethinoz LM 5mg/10mg Tablet\r
Curispas Injection\r
Capmethin G 300mg/500mcg Tablet\r
Conihist M 10mg/120mg Tablet\r
Cetheal 5mg Tablet\r
Cosmipan 40mg Tablet\r
Clopmee 75mg Tablet\r
Conest 400mg Capsule\r
Ceaseburn 20mg Tablet\r
Chlorectil Plus 200mg/2mg Tablet\r
Casdol P 37.5mg/325mg Tablet\r
Conifeb 40mg Tablet\r
Coniram 5mg Tablet\r
Citly 5mg Tablet\r
Clopiwok 75mg Tablet\r
Civnim P 100mg/325mg Tablet\r
Clovatel H 40mg/12.5mg Tablet\r
Cinavol D 15mg/20mg Tablet\r
Cetavol 650mg Tablet\r
Cypmak Oral Drops\r
Cinadic 75mg Injection\r
Cardrelax AT 5mg/50mg Tablet\r
Cinlec 250mg Injection\r
Constamol SP 50mg/325mg/10mg Tablet\r
Curicyp-T Syrup Sugar Free\r
Cipgo Oral Drops\r
Canirox DX Syrup\r
Cetcon LA 5mg/60mg Tablet\r
Calmef 0.5mg Tablet\r
Cijorest Syrup Sugar Free\r
Caslodepine AT 5mg/50mg Tablet\r
Coxy TH 60mg/8mg Tablet\r
Cibustal 0.3mg Tablet\r
Ceptdic 25mg Injection\r
Chiarse-D 50mg/10mg Tablet\r
CARDRIV 5MG TABLET\r
Coxact 100mg/500mg Tablet\r
Cardiovil-H Tablet\r
Canroz D 30mg/20mg Capsule SR\r
Clyvir 800mg Tablet\r
Cobkin G 300mg/500mcg Tablet\r
City Kold 25mg/5mg/100mg/325mg/5mg Tablet\r
Cypogix Syrup\r
Cognitriz 2.5mg Syrup\r
Coldfeed 10mg/325mg/250mg Tablet\r
Cetval P Tablet\r
Clopiload A 75mg/75mg Tablet\r
Cetval 5mg Syrup\r
Coldanza-N Tablet\r
Celzole 20mg Capsule\r
Cytula Syrup\r
Clodiaz Plus 10mg/1mg Tablet\r
Cuffase D Syrup Sugar Free\r
Cadnadin 120mg Tablet\r
Cligna AT 10mg/75mg Tablet\r
Cuti 500mg Injection\r
Cinogran-D 10mg/25mg Tablet\r
Calmpain 50mg Injection\r
Cladon 2mg Oral Drops\r
Canoate 50mg Injection\r
Cadrun AT 5mg/50mg Tablet\r
Cinxor 25mg Tablet\r
Cardihope 2.5mg Tablet\r
Cefytel H 40mg/12.5mg Tablet\r
Cetanj DP Tablet\r
Cociarab 20mg Tablet\r
Cociapan IV 40mg Injection\r
Clopisys AS 150mg/75mg Tablet\r
Cinnasia-D 10mg/25mg Tablet\r
CD OM D 10mg/20mg Capsule\r
Cetanim JR 50mg/250mg Tablet\r
Coleth-T 4mg/50mg Tablet\r
Cizeb 10mg Tablet\r
Clopivib 75mg Tablet\r
Codpain 75mg Injection\r
Coniram H 5mg/12.5mg Tablet\r
Canofec 75mg Injection\r
Cholvastatin 10mg Tablet\r
Cetrimeg 5mg Syrup\r
Cortcis 6mg Tablet\r
Cottflam-Fast Injection\r
Cyptoz Oral Drops\r
Ceptorab 20mg Injection\r
Clearquin Tablet\r
Citimed AM 10 mg/60 mg Tablet\r
Cypnid 4mg Tablet\r
Cadsaar H 80mg/12.5mg Tablet\r
Clodef 75mg Injection\r
Cablide P 100mg/325mg Tablet\r
Cypoliz Syrup\r
Cetcyte A 5mg/75mg Tablet\r
Cufrev DX Syrup\r
Caremep 20mg Capsule\r
Ceploc Injection\r
Caudiz D 10mg/20mg Capsule\r
Clofed 75mg Injection\r
Clownox TH 4mg/100mg/325mg Tablet\r
Conocet 2.5mg Syrup\r
Cetminol 5mg Tablet\r
Colxib TH 90mg/4mg Tablet\r
Canaceth 4mg/100mg/325mg Tablet\r
Combose 0.5 Tablet\r
Cufan TP 4mg/100mg/325mg Tablet\r
Cortram 50mg Injection\r
Cuzacort 6mg Syrup\r
Cefasto Syrup\r
Cortiff M 40mg Injection\r
Cinnawin D 15mg/20mg Tablet\r
Caprabe 20mg Injection\r
Cadpen 40mg Tablet\r
Cobina GB 300mg/500mcg Tablet\r
Cortisa 6mg Tablet\r
Candipan 40mg Tablet\r
Cortiza 6mg Tablet\r
Cancyp T Syrup\r
Cansulide  P 100mg/325mg Tablet\r
Camik 500mg Injection\r
Coftnift DX Syrup\r
Coba NP 75mg/10mg/750mcg Tablet\r
Calquence 100mg Capsule\r
Campto 100mg Injection\r
Dolo 650 Tablet\r
Duphaston 10mg Tablet\r
Duolin 3 Respules 3ml\r
Defcort 6 Tablet\r
Doxinate Tablet\r
Dytor 10 Tablet\r
Drotin-M Tablet\r
Dolonex DT 20mg Tablet\r
Drotin DS Tablet\r
Dexona Tablet\r
Dydroboon Tablet\r
Diamox Tablet\r
Deca-Durabolin 50 Injection\r
Dynapar AQ Injection 1ml\r
Domstal 10mg Tablet\r
Derobin  Ointment\r
Doxolin 400mg Tablet\r
Duralast 30 Tablet\r
Dynapar Tablet\r
Deplatt A 75 Tablet\r
Dazit 5mg Tablet\r
Dronis 30 Tablet\r
Diclomol Tablet\r
Dizone Tablet\r
Dubinor Tablet\r
Dynaglipt-M Tablet SR\r
Dapanorm 10 Tablet\r
Diominic Dca Tablet\r
Duzela 20 Capsule DR\r
Diclowin Plus Tablet\r
Dompan Tablet\r
DA Zeagra Tablet\r
D Cold Total Tablet\r
Dologel-CT Gel\r
Dilzem 30 Tablet CR\r
Duoluton L Tablet\r
Dizitac Tablet\r
Dart Tablet\r
Duraplus Tablet\r
Dapavel 10mg Tablet\r
Defza 6 Tablet\r
Domstal Baby Oral Drops\r
Desowen Cream\r
Depin 5 Capsule\r
Dan-P Tablet\r
Depsonil 25mg Tablet\r
Donep 5 Tablet\r
Deplatt-CV  Capsule\r
Dydrosure 10mg Tablet\r
Daparyl 10 Tablet\r
Deplatt Tablet\r
Dydrofem Tablet\r
Dytor Plus LS 10 Tablet\r
Drotikind-M Tablet\r
Doxovent Tablet\r
Decdan 0.5mg Tablet\r
Dydrogest Tablet\r
Dazit M  Tablet\r
Diligan 25 Tablet\r
Duvanta 20 Tablet\r
DMR 30mg Tablet\r
Daxid 50mg Tablet\r
Dutas Capsule\r
Dilzem CD 90 Capsule ER\r
DK Gel\r
Dydrowell 10mg Tablet\r
Drogyna Tablet\r
Dolopar 650 Tablet\r
Deskast Tablet\r
Decmax  4mg Tablet\r
Dapamac 10mg Tablet\r
Diclogem Tablet\r
Donamem 5 Tablet\r
Doxinate OD Tablet\r
Dapaglyn 10 Tablet\r
Dorzox T  Eye Drop\r
Deslor Tablet\r
Diclofenac Sodium  Injection\r
D Fresh MR 250mg/50mg/325mg Tablet\r
Dejac-T Tablet\r
Dapefy 10mg Tablet\r
Doloforce -DT Tablet\r
Donep-M Tablet\r
Dan-MR Tablet\r
Dorzox Eye Drop\r
Daonil Tablet\r
Divatrone Tablet\r
Dapanorm-M 10 Tablet ER\r
Deworm Tablet\r
Dentogel\r
Desowen Lotion\r
Dabigo 110mg Capsule\r
Drotin A Tablet\r
Davi OD 10mg/100mg Tablet SR\r
Decolic Tablet\r
Dicloran A Tablet\r
Dexa 4mg Injection\r
Drep Wax Ear Drop\r
Distinon Tablet\r
Diltigesic Organogel\r
Daparyl V 10mg/100mg Tablet\r
Dapagain 10mg Tablet\r
Dulane 20 Capsule DR\r
Dytor E 10 Combi Kit\r
Drep Ear Drop\r
Drolute Tablet\r
Deecee Forte 150 mg/2.5 mg Tablet\r
Doxomax XP Tablet\r
Diclo Gel\r
Drolgan Tablet\r
Dapaturn 10 Tablet\r
Disulfiram 250mg Tablet\r
Doloneuron NT Tablet\r
Daplo 10 Tablet\r
Dargen 40 Injection\r
Defcort TM Tablet\r
Decadron Injection\r
Doxiflo 650 Tablet SR\r
Diclogesic 50mg/325mg Tablet\r
Damita 10mg Tablet\r
Dianorm-M Tablet\r
Doxiflo-M Tablet SR\r
DUB 5 Tablet\r
Danogen 100 Capsule\r
Duzela M 20 Capsule DR\r
Drofem Tablet\r
Doran-O Tablet\r
Dysmen Tablet\r
Dilona 25mg Injection\r
Dopamine 200mg Injection\r
Diclogesic-SP  Tablet\r
Dvn Plus 80mg/250mg Tablet\r
Dapacose 10 Tablet\r
Dec Tablet\r
Dilnip-T 40 Tablet\r
Diecold Tablet\r
Dronis P Tablet\r
Diziron Tablet\r
Dromef 80 mg/250 mg Tablet\r
Demisone Tablet\r
Duonem 300 ER Tablet\r
Dipgenta Plus Cream\r
Dibizide-M Tablet\r
Dapabite 10mg Tablet\r
Duet 625 Tablet\r
DP Gesic 50 mg/500 mg Tablet\r
DD 50 Injection\r
Dolocaine Cream\r
D Acne Plus Gel\r
Dapaone 10mg Tablet\r
Dapa 10mg Tablet\r
Dilona SP 50 mg/10 mg Tablet\r
Dapavel M 10/500 Tablet ER\r
Decet-BD Tablet\r
D Pain 50mg Tablet SR\r
Denu Injection\r
Drx 100mg Tablet\r
Duloxee 20 Tablet\r
Deletus  Pearls  Capsule\r
Dulotin 10 Tablet\r
Diclomol SP 10 Tablet\r
Desosoft Cream\r
Dezlorid 5mg Tablet\r
Dapamac M 10mg/500mg Tablet\r
Defshield Tablet\r
Domcet Tablet\r
Dutamax Tablet\r
Dapanova 10 Tablet\r
Digeplex T Tablet\r
Daparyl M 10/500 Tablet ER\r
Doloneuron 100 Tablet\r
Durabolin 25 Injection\r
Dulot 20mg Tablet\r
Doxinate -G Tablet\r
Duman Tablet\r
Darif 7.5 Tablet PR\r
Dilzem IV Injection\r
Dapalex 10mg Tablet\r
Dismis MM Kit\r
Duova 6mcg/9mcg Inhaler\r
Darbitop 40mcg Injection\r
Diabiz 10mg Tablet\r
Dezacor 6 Tablet\r
Diclotal-MR Tablet\r
Desirox 500 Tablet\r
Dajio 10 Tablet\r
Drotikind 80mg Tablet\r
Dosetil Lotion\r
Doxepin 25mg Capsule\r
Dabistar 110 Capsule\r
Daplo V Tablet SR\r
Dexamethasone Sodium Phosphate Injection\r
Dutagen Capsule\r
Drownil M Tablet\r
Dilnip-Trio Tablet\r
Divon Plus  Tablet\r
Dolowin Spas Tablet\r
Dgson 10mg Tablet\r
DA Sutra 30mg Tablet\r
Dolamide Tablet\r
Dapefy-S 10/100 Tablet\r
Dilnip 10 Tablet\r
Dologesic SP Tablet\r
Dejac 30 Tablet\r
Dolopar M Suspension\r
Dilona Aqua 75mg Injection\r
Duloren 20 Tablet\r
Desoadd Cream\r
D-Lorinol Tablet\r
Dicaris  Adults Tablet\r
Dutacet 0.5mg Tablet\r
Diabend-M Tablet\r
Dicloran 50mg Tablet\r
Deletus P  Syrup\r
Damoxy Tablet\r
Duotrol Tablet\r
Divacon Tablet\r
Duoflam 400mg/500mg Tablet\r
Decatrolin 50mg Injection\r
DSP Tablet\r
Dolobak Tablet\r
Dapamac V 10mg/100mg Tablet SR\r
Domstal NP 500mg/10mg Tablet\r
Dutamax Lotion\r
Dapasach 10mg Tablet\r
Detox Tablet\r
Dapagold 10mg Tablet\r
Dolonat Tablet\r
Diclotal-SP Tablet\r
Duoflo Combipack\r
Drep-C Ear Drop\r
Dapahenz 10 Tablet\r
Dajio M 10mg/500mg Tablet\r
Doris Tablet\r
Digemax Tablet\r
Drego-D Capsule SR\r
Daztor 10 Tablet\r
Deletus D Plus Syrup\r
Dolomed MR Tablet\r
Doloxicam Tablet\r
Dosin-D Capsule\r
Deys Milk OF Magnesia Liquid Ice Cream\r
Dapaglyn S 10/100 Tablet\r
Dio 1 10mg Tablet\r
Darba 40mcg Injection\r
Digecaine Oral Gel Fruit Punch Sugar Free\r
D-Venlor 50 Tablet\r
Dortas-T Eye Drop\r
Dolo-T Tablet\r
Dexasone 0.5mg Tablet\r
Diovol-LA Suspension Mint Sugar Free\r
Dorsun T Eye Drop\r
Defla Cortil Tablet\r
Dorsun Eye Drop\r
Domin Injection\r
Diclofen 100mg Tablet SR\r
Dilvas 5 Tablet\r
Dosetil Cream\r
Diclogen Plus  Tablet\r
Dapabite VD 10mg/100mg Tablet SR\r
Deemol Tablet\r
Dapazol 10 Tablet\r
Dabiclot 110 Capsule\r
Decold Tablet\r
Dilantin 100 Capsule\r
Defcicot 6mg Tablet\r
Dapabite M 10mg/500mg Tablet\r
Donica Capsule\r
Draminate 50mg Tablet\r
Domadol Plus 325 mg/37.5 mg Tablet\r
Dulane M 20 Capsule DR\r
Doxofyl 400 Tablet\r
D-Lay 30 Tablet\r
Domstal O Capsule\r
Domways 10mg Oral Drops\r
Doxolin AX Tablet\r
Darbecon 40 Injection\r
Dapasach S 10mg/100mg Tablet\r
Diflucor Eye Drops\r
Diabetrol Tablet\r
Duvanta NP 20 Tablet\r
Doxoril 650 Tablet SR\r
Dianorm-M OD Tablet SR\r
Durolane 20mg Injection\r
Daplo M 10mg/500mg Tablet\r
Dragon 50mg Tablet\r
Duovir N Tablet\r
Doil Liniment\r
Damita M 10/500 Tablet ER\r
Dyfira 240 Capsule DR\r
Dizibeat 16mg Tablet\r
Dot M 80 mg/250 mg Tablet\r
Dutalfa Combipack\r
Dyrect Tablet\r
Dotamin 250mg Injection\r
Dezlorid M Tablet\r
Donecept 5 Tablet\r
Des-OD 10mg Tablet\r
Dapavel S 10mg/100mg Tablet\r
D Cort 40mg Injection\r
Dolomed T 100mg Tablet SR\r
Depsol 25mg Tablet\r
Decolic Drop\r
Dixin Tablet\r
Defrijet 500 Tablet\r
Dolojust 50mg/325mg Tablet\r
Dvn A 80mg/100mg Tablet\r
Dextomid 50mcg Injection\r
Deca Intabolin 50mg Injection\r
Diovan 80 Tablet\r
Dom-DT 20 Tablet\r
Doxomax OD Tablet\r
Defort 6mg Tablet\r
Dezacort 6 Tablet\r
Duvent-PD Syrup\r
Darbotin 40 Injection\r
Din DS 80mg Tablet\r
D Fresh SP Tablet\r
D Wax Ear Drop\r
Dafadros Tablet\r
Dolokind Aqua   75mg Injection\r
Deflawok 6mg Tablet\r
Duova Rotacap\r
Desosoft Lotion\r
Deep Senz Ointment\r
Delpomont Suspension\r
Depo-Medrol 40mg Injection\r
Dfax 50 Tablet ER\r
Durogesic 25mcg Patch\r
Dipin-AT 5mg/50mg Tablet\r
Dapalex M 10mg/500mg Tablet\r
Depotex 4mg Tablet\r
Dianorm 80mg Tablet\r
Decabolin 50mg Injection\r
Diclofam Plus 50 mg/500 mg Tablet\r
Dydro 10mg Tablet\r
Dapaturn-S 10mg/100mg Tablet\r
Duovir Tablet\r
Dibeta SR Tablet\r
Dersol 24% Ointment\r
Diziliv 20 mg/40 mg Tablet\r
Denim Tablet\r
Deadict 500mg Tablet\r
Dulox 20mg Tablet\r
Dapanova M 10mg/500mg Tablet\r
Duron 150mg Injection\r
Dicarb 100mg Tablet\r
Dortas Eye Drop\r
Doxynate 10mg/10mg Tablet\r
Dabigat 110 Capsule\r
Dresin Mouthwash & Gargle\r
Drownil 20mg Tablet\r
D Acne I 10 Capsule\r
Dolonex E 90mg Tablet\r
Doxebet 10mg Tablet\r
Diclotal AQ Injection\r
Dupax 20 Tablet\r
Defac 6mg Tablet\r
Dompar 10mg/325mg Tablet\r
Duloxin 20 Tablet\r
Donecept M Tablet\r
Dexacyp CPM Syrup\r
Dompy 10mg Tablet\r
Duxead 20 Tablet\r
Domstal RD Capsule\r
Dapabest 10 Tablet\r
Dacloose Syrup\r
Dezlin 5mg Tablet\r
Derm Cream\r
Dubagest SR 200 Tablet\r
Delpocalm 10 mg/40 mg Suspension\r
DR X 50mg Tablet\r
Dosin Capsule\r
Denim Juicy 100mg Tablet DT\r
Dablexa 110 Capsule\r
Diamet 500mg Tablet SR\r
Drotovin Injection\r
DavaIndia Disulfiram 500mg Tablet\r
Diovol-LA Suspension Exotic Orange Sugar Free\r
Dexalab Injection\r
Dianorm Total 60mg/15mg/500mg Tablet SR\r
Dr Cold & Flu Tablet\r
Defcon 6 Tablet\r
Dorzox PF Eye Drop\r
D Rozavel 10 Tablet\r
Darzalex 400mg Injection\r
Dilnip M 10mg/50mg Tablet\r
D Fresh M 50mg/500mg Tablet\r
Dapaconic 10 Tablet\r
Daonil-M Tablet SR\r
Doxstem Tablet\r
Dolide Plus 100mg/325mg Tablet\r
Denosurel 120mg Injection\r
Deflawal 6mg Tablet\r
Decet OD 300mg/10mg Tablet\r
Diclo K 50mg Tablet\r
Dydrojoy 10mg Tablet\r
Doxomax 400mg Tablet\r
Desoadd Lotion\r
Dicoliv MR 250 mg/50 mg/325 mg Tablet\r
Dexam 4mg Tablet\r
Dapasis 10mg Tablet\r
Defocad 6 Tablet\r
Diclomax 50mg Tablet\r
Doxin 25mg Capsule\r
Duranzo 50 mg/50 mg Tablet\r
Dest 5mg Tablet\r
Dailyglim PM 2 Tablet\r
Danzen Plus 50mg/10mg Tablet\r
Dentogel Liquid\r
Defnalone 6 Tablet\r
D Tus Syrup\r
Daxiga 10 Tablet\r
Dolosafe D Tablet\r
Deletus P  Syrup Mixed Fruit\r
Dolonex Rapid 20mg Tablet\r
Dilgel\r
Diclovik Plus Tablet\r
Dibol S Tablet\r
DXT 20mg Tablet\r
Dabfit Eye Drop\r
Deswin 5mg Tablet\r
Deflagard 6mg Tablet\r
Deroxy P Syrup\r
Dexiglu 10mg Tablet\r
Dapawin 10mg Tablet\r
Dutastex 0.5mg Tablet\r
Dicaris  Children Tablet\r
Dolonex IM Injection\r
Dgson M 10mg/500mg Tablet\r
D-Liq Oral Drops\r
Duosure Gel\r
Duracet 325mg/37.5mg Tablet\r
Dcmol 20mg/500mg Tablet\r
Debiglip-M Tablet\r
Diclofon MR Tablet\r
Diosis 500mg Tablet\r
Decort 6 Tablet\r
Deplatt-AV 10 Capsule\r
Diclogal SP 50mg/325mg/10mg Tablet\r
Dazole 400mg Tablet\r
Diznil 25mg Tablet\r
Dapcard 10mg Tablet\r
Dapagold M 10mg/500mg Tablet\r
Dipane Tablet\r
Dream 10mg/10mg Tablet\r
Dilucort 0.05% Ointment\r
Durite Plus 10 Tablet\r
Duphill M 400mg/10mg Tablet\r
Dilate Eye Drop\r
Dynuro D Capsule\r
Denzo 50 mg/10 mg Tablet\r
Diapar Tablet\r
Dulax 5mg Tablet\r
Dapazol M 10/1000 Tablet ER\r
Diabend -MR 60 Tablet\r
Dexem 100mcg Injection\r
Dynatroy AQ 75mg Injection\r
Diclogesic RR 75mg Injection\r
Decdan B 4mg/ml Injection\r
Defla 6 Tablet\r
Dicamol Plus Tablet\r
Dubinor PM Capsule\r
Dove DS 80mg Tablet\r
Depin R 10mg Tablet\r
D Fax Plus 50mg/0.5mg Tablet\r
Dicloflam 50mg Tablet\r
Diapepsin P 170 mg/80 mg Tablet\r
Dan SP Tablet\r
Drovotas 80 Tablet\r
Dyloop Plus 10 Tablet\r
Dolomol 250mg/5ml Syrup\r
Dute 0.5mg Tablet\r
Dolcet Tablet\r
Dibeta GB 5 mg/500 mg Tablet\r
Defenac P 50mg/500mg Tablet\r
Diva FSH 75IU Injection\r
Ditim MF 80mg/250mg Tablet\r
Debiliptin M 500mg/20mg Tablet SR\r
Duoflam N Tablet\r
Diclozone Tablet\r
Dolospas 20 mg/500 mg Tablet\r
Dicolic 10mg/250mg Tablet\r
Deflazen 6 Tablet\r
Duzono 20mg Tablet\r
Dabipla 110mg Capsule\r
Darbaren 40mcg Injection\r
Dynapar S 50mg/10mg Tablet\r
Dolcet-M 5mg/10mg Tablet\r
Deflafine 6mg Tablet\r
Dotra M 80mg/250mg Tablet\r
Daslin NF Syrup\r
Din A 80mg/100mg Tablet\r
Diclolab Plus 50 mg/500 mg Tablet\r
Dear Tablet\r
Dase 10mg Tablet\r
Delok 20 Capsule DR\r
D Flour Tablet\r
Doloact MR 250mg/46.5mg/500mg Tablet DT\r
Daxiga V Tablet SR\r
Dolo 1000mg Infusion\r
D Fax LS 50mg/0.5mg Tablet\r
Duraflex 50mg/400mg Tablet\r
Dulex 20mg Capsule\r
Delodryl Syrup\r
Dolocare 500mg Tablet\r
Daplo MF 10mg/1000mg Tablet ER\r
Dynomol 50 mg/500 mg Tablet\r
Dobutrex 250mg Injection\r
Durea 500mg Capsule\r
Dyslone 6mg Tablet\r
Diginec S 50mg/10mg Tablet\r
Desolon 0.02mg/0.15mg Tablet\r
Dr Cold Tablet\r
Donacortil 6mg Tablet\r
Diclorest-MR Tablet\r
Duoflam SP Tablet\r
Dipwell Plus Tablet\r
DM Lef 20 Tablet\r
Destres-EC Tablet\r
Dicloagma 50mg/325mg Tablet\r
Doloswift 20mg Tablet DT\r
Densaid-QA Sachet\r
Dupox 20mg Tablet DT\r
D-Max Tablet\r
Diclogin 50mg Tablet\r
Dox Tablet\r
Dyfira 120mg Capsule\r
Ducof DX Syrup\r
Dutaone Tablet\r
Digon Tablet\r
Descon  Tablet\r
Diczone Plus Tablet\r
Drotrust M Tablet\r
Delcon LM Syrup\r
Dapnat 10 Tablet\r
Deflacort 6mg Tablet\r
Dizastar Syrup\r
Dynapar EC 50mg Tablet\r
Daventyl-Plus 400mg/10mg Tablet\r
Duojet 1.25mg/500mcg Respules\r
Dolodart DS 250mg/5ml Suspension\r
Deflaroid 6mg Tablet\r
Dortin 40 Tablet\r
Dibol 75 mg/50 mg Tablet\r
Defstar 6mg Tablet\r
Diclopar Tablet\r
Deflona 6mg Tablet\r
Dapaneu V Tablet SR\r
Dizolwax Ear Drop\r
Debistal M2 Forte Tablet\r
Defcure 6mg Tablet\r
Decoff DX Syrup\r
D Par 50mg/325mg Tablet\r
Desacort 6mg Tablet\r
Drotafor-M Tablet\r
Doxbrin 10mg Capsule\r
Dortin M 80mg/250mg Tablet\r
Define 6mg Tablet\r
Dapaford 10 Tablet\r
Dapatrend 10mg Tablet\r
Dhoom 100 Tablet\r
Diclofam SP 50 mg/10 mg Tablet\r
Duxet 20 Capsule DR\r
Depkey 10mg Tablet\r
Dapefy M 5mg/1000mg Tablet\r
Dafadros-LS Tablet\r
Dapaglipt 10mg Tablet\r
Dolmundin 100mg Tablet\r
Deplin 50mg Tablet\r
Dapagreat 10mg Tablet\r
Dexaphos Injection\r
Dapstar 30mg Tablet\r
Depsonil DZ 2 mg/25 mg Tablet\r
Dapagold V 10 Tablet SR\r
Dutafast 0.5mg Capsule\r
Dasatrue 50mg Tablet\r
Dyoflux Tablet SR\r
Donamind M 5mg/10mg Tablet\r
Darbosis 40 Injection\r
Dologen Tablet\r
Dpoetin 40mcg Injection\r
Dynapar Spas Tablet\r
Desrina 50 Tablet ER\r
Dardflam Tablet\r
Drosis-M Tablet\r
Dapaone-M 10mg/500mg Tablet\r
D Ride Tablet\r
Dapazee 10 Tablet\r
Dentacain Gel\r
DR Best Clonazepam 0.5 Tablet\r
Doreta M 80mg/250mg Tablet\r
Drotine MF 80mg/250mg Tablet\r
Dentoflam Tablet\r
Demol 50mg/325mg Tablet\r
Drotiphar-M Tablet\r
Dollar 650mg Tablet\r
D-Ventin 50 Tablet SR\r
Dezo 6mg Tablet\r
Dabilong 110mg Capsule\r
Dutanol 0.5mg Tablet\r
Dapacure 10mg Tablet\r
Depofil Tablet\r
Diabex 500mg Tablet\r
Doxyfol 10mg/10mg Tablet\r
Decolic Drop Orange\r
Diclowal 50mg Tablet\r
D Koff Syrup\r
Domperon 10mg Tablet\r
Doxywell 100mg Tablet\r
Diasdac MR 400mg/4mg Tablet\r
Dopakinde Injection\r
Diarsec 2mg Tablet\r
Darbecure 40 Injection\r
Dilkhush 100mg Tablet\r
Doxymont M 400mg/10mg Tablet\r
Duo 2 Eye Drop\r
Decolic IBS 5mg/2.5mg Tablet\r
Debifall 80mg/500mg Tablet\r
Decdak 4mg Tablet\r
Diclomove P Tablet\r
Deflam 400 mg/400 mg Tablet\r
DavaIndia Atorvastatin+Aspirin 10mg/75mg Capsule\r
Deflakort 6mg Tablet\r
Doceaqualip 80mg Injection\r
Doxyrest Tablet\r
Descure 10mg Tablet\r
Depsonil PM 75mg Capsule\r
Dhea Sure Tablet\r
Delmont 5mg/10mg Tablet\r
Diplene Cream\r
Dapatab M 10mg/500mg Tablet\r
Delzy 6mg Tablet\r
Don LS 2 mg/2 mg Tablet\r
Dualmont-LC Tablet\r
Dolnac P 50mg/325mg Tablet\r
Dexamethasone 4mg Injection\r
Dapaspec 10mg Tablet\r
Dexiglu M 10 Tablet ER\r
Daily Tablet\r
Doxophyl 400mg Tablet\r
Dumont L 5mg/10mg Tablet\r
Dopar 200mg Injection\r
Dico Plus Tablet\r
Dolobrake SP 50mg/325mg/15mg Tablet\r
Dutawin Tablet\r
Daunotec 20mg Injection\r
Dinost 0.5mg Gel\r
Doximax Tablet\r
Dcmol M Tablet\r
DU Froid DS Syrup\r
Dexcholam Syrup\r
Daparite 10mg Tablet\r
Dotshine Plus Tablet\r
Dapacheck 10mg Tablet\r
Duovir-E Kit\r
Danset Injection\r
Drego Tablet\r
Dofasma M 400mg/10mg Tablet\r
Depstalo Plus Tablet\r
Deflan 6mg Tablet\r
Depazin 10mg Tablet\r
Desilam Plus Tablet\r
Dynapar 100mg Suppository\r
Dapaneu 10mg Tablet\r
Desobit 5mg Tablet\r
Don 10mg Tablet\r
Dolodol P Tablet\r
DX Plus Syrup\r
Diclofen SP 50mg/325mg/10mg Tablet\r
Doxacard 4 Tablet\r
Dfx 6mg Tablet\r
Dlc 6mg Tablet\r
Dextro Tuss Syrup\r
Doxo A 400mg/30mg Tablet\r
Dasanat 50 Tablet\r
Dapixa 10mg Tablet\r
Dyrich NP Tablet\r
Dapatrend M 10mg/500mg Tablet\r
Diclopep P 50 mg/500 mg Tablet\r
Dynacort 6mg Tablet\r
Dobustat 250mg Injection\r
Dispas Tablet\r
Dizinext 20mg/40mg Tablet\r
Depout Tablet\r
Dapoxy 30mg Tablet\r
Diocid -Mps Syrup\r
DVM Tablet\r
D Lor 5mg Tablet\r
Dapaease Tablet\r
Drocox 80mg/100mg Tablet\r
Dynaford MR 250mg/50mg/325mg Tablet\r
Dyna P 50mg/500mg Tablet\r
Diclo P 50mg/500mg Tablet\r
Denxol 0.5 mg/10 mg Tablet\r
Defset 6mg Tablet\r
Dapakey 10mg Tablet\r
DP 50 mg/500 mg Tablet\r
Duphatis Syrup\r
Dulocare 20 Tablet\r
DavaIndia Cilnidipine 20mg Tablet\r
Domzar Capsule SR\r
Dexon Injection\r
Dozem 10 mg/20 mg Capsule\r
Difen Injection\r
Daruvir 600mg Tablet\r
Dayflozin 10mg Tablet\r
Diclocin 50mg/325mg Tablet\r
Dezlin M 5mg/10mg Tablet\r
Delcort Tablet\r
D Void Tablet\r
Ditryp H Tablet\r
Deslorid 5mg Tablet\r
Duopep 40 Tablet\r
Dac MR Tablet\r
Dilmont 5mg/10mg Tablet\r
Dapagza M 10/500 Tablet\r
Defwin 6mg Tablet\r
Dutawon 0.5mg Tablet\r
Domtac Tablet\r
Dexit 0.5mg/10mg Tablet\r
Dinace 5 Tablet\r
DP-Spas Tablet\r
Dometic 10mg Tablet\r
Delacort 6mg Tablet\r
Decof Syrup\r
Delcar Forte 250 mg/5 mg Tablet\r
Dulimus Ointment\r
Dispar Kid 300mg Tablet\r
Doxal 10 mg/10 mg Tablet\r
Duxet 30mg Capsule\r
Diclonac Injection 1ml\r
Doxoford Tablet\r
Dotaflam 50mg/325mg/15mg Tablet\r
DavaIndia Acarbose 25mg Tablet\r
Dipinol 5 mg/25 mg Tablet\r
Dutadon Tablet\r
Dutakind 0.5mg Tablet\r
Ducort 6mg Tablet\r
Delta 30mg Tablet\r
Dulotek 20mg Tablet\r
Defen 50mg/500mg Tablet\r
Dapaflin 10mg Tablet\r
Daglipack 10mg Tablet\r
Dutam Plus Tablet\r
Dapasis M 10mg/500mg Tablet\r
Dpc Tablet\r
Donetaz SR 11.5 Tablet\r
DavaIndia Gabapentin+Nortriptyline 400mg/10mg Tablet\r
Depof Tablet\r
Defozone 6mg Tablet\r
Debiglip 50mg Tablet\r
Diclozyme-P Tablet\r
Dexaril 4mg Injection\r
Dolonac PC Tablet\r
Dpvil M 500mg/50mg Tablet\r
Dulata 20mg Tablet\r
Deflagen 6 Tablet\r
Deflahit 6 Tablet\r
Deltar 5mg Tablet\r
Dfl 6mg Tablet\r
Daslemia 100 Tablet\r
Diopan DSR 30mg/40mg Capsule\r
Dapasach M 5mg/500mg Tablet\r
Deta M 2.5mg Tablet\r
Defnet 6mg Tablet\r
Dobutam Injection\r
Detrusitol 2mg Tablet\r
Dexacip 0.1% Eye Drop\r
Dota-MF Tablet\r
Droza M 80mg/250mg Tablet\r
Donibiz 5 Tablet\r
Darbelife 40mcg Pfs Injection\r
DavaIndia Sodium Bicarbonate 1000mg Tablet\r
Deflock 6mg Tablet\r
Dapablis 10mg Tablet\r
Dolomide 100mg/500mg Tablet\r
Danozec 200mg Capsule\r
Durantoo 20 Tablet\r
Decee Syrup\r
Dutandro 0.5mg Tablet\r
Duralone 16mg Tablet\r
Detcort 6mg Tablet\r
Dyno-MR Tablet\r
Dorcor 2% Eye Drop\r
Dulomed 20mg Tablet\r
Dolosen 500mg Tablet\r
Dyrect-P 50mg/325mg/15mg Tablet\r
Dapatek 10 Tablet\r
Desotec Cream\r
Drex DX Syrup\r
Deflocort 6mg Tablet\r
Dutorg 0.5mg Tablet\r
Dg 3 Tablet\r
Davalate 5mg/325mg/10mg Tablet\r
Dinac 50mg Tablet\r
Daradox Injection\r
Duraject 30mg Tablet\r
Dupan-DSR Capsule\r
Decoril Syrup\r
Dicemac gm Tablet\r
Depival 25mg Tablet\r
Drotavin 40mg Tablet\r
Depzil Plus 5mg/5mg Tablet\r
Duxogen 20 Tablet\r
Dolomine Tablet\r
Dto 200 mg/600 mg Tablet\r
Depitame 10mg Tablet\r
Dartmet 500 Tablet SR\r
Ducon 20 Tablet\r
Depline Plus 12.5 mg/5 mg Tablet\r
Dmt Tablet\r
Diamin Plus 2 mg/25 mg Tablet\r
Deepex Plus 60mg/4mg Tablet\r
Drotanol DS 80mg Tablet\r
Diclomin 50 mg/500 mg Tablet\r
Deftas 6 Tablet\r
Djiso 20mg Tablet\r
Domel MT 10mg Tablet\r
Dexomet Tablet\r
Dicet L 5mg Tablet\r
DE Argella 5mg Tablet\r
Dobucin 50mg Injection\r
Defsure 6mg Tablet\r
Digipan 40mg Tablet\r
Denolite Injection\r
Duoflam P 400mg/325mg Tablet\r
Dapasaan 10mg Tablet\r
Diclorest-SP Tablet\r
Domnox Plus 5mg/2mg Tablet\r
Depoxit Plus 0.25mg/20mg Tablet\r
Decabol 50 Injection\r
Ducaine Suspension Sugar Free\r
Dicloril MR 250mg/50mg/325mg Tablet\r
Domi UP Syrup\r
Deplo Plus 0.5mg/10mg Tablet\r
Delatonin Tablet\r
Depa FP 10mg Tablet\r
Devomoist Eye Drop\r
Diolin 5mg Tablet\r
Desova Cream\r
Dot-Stat 10 Tablet\r
Drozine 25mg Tablet\r
Dapafor 10mg Tablet\r
Defmind 50mg Tablet\r
Dysliptin-TG Tablet\r
DavaIndia Rosuvastatin+Aspirin 20mg/75mg Capsule\r
DavaIndia Hydrochlorothiazide 12.5mg Tablet\r
Deghor 80 Injection\r
Daglupa 10 Tablet\r
Delz 16mg Tablet\r
Dheagyn Plus 75mg/1mg/2000IU Tablet SR\r
Duronet Eye Drop\r
Dopan Injection\r
Diacon M 5 mg/500 mg Tablet\r
Domar 10mg/480mg/20mg Syrup\r
Dcort Tablet\r
Diorob SR Capsule\r
Defzo 6 Tablet\r
Diclopin SP 50mg/325mg/10mg Tablet\r
Disnim P 100 mg/500 mg Tablet\r
Deflot 6mg Tablet\r
Doxivin 200mg Tablet\r
Diapentin 100mg/500mcg/100mg Tablet\r
Dilonac-SP Tablet\r
Doxoll Plus 200mg/30mg Tablet\r
Daneemont L 5mg/10mg Tablet\r
Depoven 4 Tablet\r
Domz RB Capsule SR\r
Drome MF 80mg/250mg Tablet\r
Diclorite 50mg Tablet\r
Deflar 6 Tablet\r
Drotaclear Spas 80mg/250mg Tablet\r
DTM 90 SR Tablet\r
Defacortil 6mg Tablet\r
Desoint Cream\r
Doxiset P 20mg/20mg/5mg Tablet\r
Delza 6mg Tablet\r
Dupanta-DSR Capsule\r
Dicloaqua 75mg Injection\r
Dulexit 30mg Capsule\r
Dicka F 50 mg/20 mg Tablet\r
Dinamic 500mg Tablet\r
Doxynol Plus 10mg/10mg/2.5mg Tablet\r
Dfriz 750 mg/50 mg/250 mg Tablet\r
Dofasma A 400mg/30mg Tablet\r
Diosglt 10 Tablet\r
Domol R 10mg/150mg Tablet\r
Dorin M 80mg/250mg Tablet\r
Drocort Cream\r
Decet 150mg Tablet\r
Deflacin 6 mg Tablet\r
Domcare O 10mg/20mg Capsule\r
Delanata 6mg Tablet\r
Diroz 10mg Tablet\r
Depilox 50mg Tablet\r
Dynacaine Syrup\r
Deploc 20 Tablet\r
Dyriastop 2mg Tablet\r
Depnil 25mg Tablet\r
Duzmax 20mg Tablet\r
Doxofile 400mg Tablet\r
Decodil Syrup\r
Definite 6mg Tablet\r
Deples 7.5mg Tablet\r
Desogold 5mg Tablet\r
DavaIndia Ciclosporin 100mg Capsule\r
Doxside AM Tablet\r
DavaIndia Amlodipine+Atenolol 5mg/25mg Tablet\r
Dotzide M Tablet\r
Deslo 5mg Tablet\r
Drone DS Tablet\r
Dlt 5mg Tablet\r
Dodo 50mg/500mg Tablet\r
Dolocam 20mg Tablet DT\r
Dr M Tablet\r
Desfine 50mg Tablet SR\r
Diacalm 5mg Tablet\r
Decyp P Syrup\r
Diclospas 10mg/250mg Tablet\r
Defgem 6mg Tablet\r
Dovia 30 Tablet\r
Defliza 6mg Tablet\r
DC 100mg Capsule\r
Denim P 500mg Tablet\r
Dolomec MF Syrup\r
Dexan Syrup\r
Darbatitor 40mcg Injection\r
Deximor 20 Tablet\r
Dulet 20mg Tablet DR\r
Dinal-MX Tablet\r
Dolteus 5mg Tablet\r
Drot 40mg Tablet\r
Dinac P 50 mg/500 mg Tablet\r
Dexanil-L Tablet\r
Damadol 50mg Injection\r
Dapilda 10/100 Tablet SR\r
Delsone 5mg Tablet\r
Depicor 10mg Tablet\r
Dilovent-M 5mg/10mg Tablet\r
Dacotin 100 Infusion\r
Daxotel 120mg Injection\r
Demo 50 Tablet\r
Defelax Syrup\r
Diclosan Plus Tablet\r
Dolofen A Tablet\r
Dinal Plus 50mg/500mg Tablet\r
Disfit 500 Tablet\r
Defol 6mg Tablet\r
Desonate 0.05% Lotion\r
Daparay 10 Tablet\r
Deflosis 6mg Tablet\r
DavaIndia Ginkgo 40mg Tablet\r
Denisole 4 Tablet\r
Drobest-M Tablet\r
Dulamat 20mg Tablet\r
Daneepan 40mg Tablet\r
Dmp Plus 10 mg/500 mg Tablet\r
Dabigza 150 Capsule\r
Dubix-K Tablet\r
Doxma-A Tablet\r
Doxizest 20mg/20mg/5mg Tablet\r
Dutride 0.5mg Capsule\r
Dextus Syrup\r
Dysliptin 20 Tablet\r
Dapaformin 500 Tablet\r
Duphill 100mg Syrup\r
Diclokem Aq 75mg Injection\r
Domex 10 mg/20 mg Capsule\r
Dularo 20mg Tablet\r
Dizox 10mg Tablet\r
Drofem-A Tablet\r
Dapajust 10 Tablet\r
Dopin 25mg Tablet\r
Dolomade TH 4mg/100mg/325mg Tablet\r
Dovitra 500mg Tablet\r
Drotayew M 80mg/250mg Tablet\r
Delete Gel\r
DURAMOR 10MG TABLET\r
Dnp 5mg Tablet\r
Dfo AQ 75mg Injection\r
Defsolone 6 mg Tablet\r
Duramol Advanced Tablet\r
Dapifin 10mg Tablet\r
Defeet 6mg Tablet\r
Drotarix M 80mg/250mg Tablet\r
Despas 10 mg/250 mg Tablet\r
Daxtin 30mg Tablet\r
Dexadran 4mg Injection\r
Diclorut 50mg/500mg Tablet\r
Dyclo-AQ Injection\r
Doxylite Tablet\r
DavaIndia Deflazacort 6mg Tablet\r
Domped 10mg Tablet\r
DavaIndia Silodosin 8mg Capsule\r
Deflux Injection\r
Deft 6mg Tablet\r
Drotal 80mg/250mg Tablet\r
Doxy 1 UP 500mg Tablet\r
Discom 50mg Tablet\r
Diozam 10mg Tablet\r
Dysliptin C 10mg/75mg Tablet\r
Deca-Duralin 200mg Injection\r
Depnocept 50 Tablet\r
Domz 10 mg/20 mg Capsule\r
Didol P Tablet\r
Dulosan 20mg Tablet\r
Dexophan Syrup\r
Dynositol M 500mg/600mg Tablet\r
Dydrograce Tablet\r
Davacobal NP 75mg/10mg/1500mcg Tablet\r
Diclosef 50 mg/20 mg Tablet\r
Drotastar-MF Tablet\r
Deco 6 Tablet\r
Duradol TD 100mg Tablet\r
Disorb 50mg Tablet\r
Daplanza 10mg Tablet\r
DOT Capsule\r
Dolfre Plus 325 mg/37.5 mg Tablet\r
Dabirex 110mg Capsule\r
Doxivom-Plus Tablet\r
Drotec M 80mg/250mg Tablet\r
Deonac-SP Tablet\r
Dolotus P Tablet\r
Deoliv 300 Tablet\r
Dogest 200mg Tablet SR\r
Dicure Hot Gel\r
Dicin 50mg/15mg Tablet\r
Dzire P 100mg/325mg Tablet\r
Disocain Syrup\r
Dolox 20mg Tablet DT\r
Dolfy 10mg/10mg/2.5mg Tablet\r
Dotacid-M Tablet\r
Dutix 30mg Tablet\r
Doximine 10 mg/10 mg Tablet\r
Domnext Tablet\r
Declare 80mg/250mg Tablet\r
Daunomycin 20mg Injection\r
Diclokind Plus Tablet\r
Dizisure 20mg/40mg Tablet\r
Dividine Eye Drop\r
Drozin MF 80mg/250mg Tablet\r
Delcuf D Syrup\r
Dine 5mg Tablet\r
Dizi 75mg Tablet\r
DZ-Cort 6 Tablet\r
Dicnac P 50 mg/325 mg Tablet\r
Decdan Next 6mg Tablet\r
Defzact 6mg Tablet\r
Dovy P Tablet\r
Drotway M 80mg/250mg Tablet\r
Doxocip Tablet\r
Duzes 20 Tablet\r
Decaneurophen 50mg Injection\r
Diclonex-P Tablet\r
Divagest 300mg Tablet SR\r
Dicol Plus Tablet\r
Duosalic Ointment\r
Dyzol-D Tablet\r
Danavish Atorvastatin+Fenofibrate Tablet\r
Druvan M Tablet\r
Dicodin 500mg/10mg Tablet\r
Diomax 20mg Capsule\r
Dexonac-SP Tablet\r
Daflo 6 Tablet\r
Dutoid Capsule\r
Dalecid Syrup\r
Doc-SP Tablet\r
Dailymet GP 2 Tablet SR\r
Dapoxet 30 Tablet\r
Dabifib 150 Capsule\r
Dolobid 50mg/15mg Tablet\r
Dolop Plus 325mg/37.5mg Tablet\r
Dutaheal 0.5mg Tablet\r
Dilofen 50mg Tablet SR\r
Dilna 10mg Tablet\r
Dompewal 10mg Tablet\r
Dexahim 0.5mg Tablet\r
Delsone M 4mg Tablet\r
D Blok 10mg Tablet\r
Den 50mg/325mg Tablet\r
Dex 3 Syrup\r
Diclopep 50 mg/10 mg Tablet\r
Drotarest-M Tablet\r
Denaxa Injection\r
Double Force 100mg Tablet\r
Deltoss 6mg Tablet\r
DFA 6 Tablet\r
Destal 5mg Tablet\r
Duaxit M 0.5mg/10mg Tablet\r
Dispitor 20 Tablet\r
Difenac Plus 50 mg/500 mg Tablet\r
Drotam Tablet\r
Dcg Forte  Capsule\r
Dacotin 50 Injection\r
Delcor 6mg Tablet\r
Duradec 50 Injection\r
Diclodyne 100 Suppository\r
DavaIndia Allopurinol 300mg Tablet\r
Danavish Telmisartan 20mg Tablet\r
Dolonac Tablet\r
Dronex 200 Tablet DT\r
Davatel AH 80mg/5mg/12.5mg Tablet\r
Dactive 5mg Tablet\r
Djlevo M 5mg/10mg Tablet\r
Dianora 1mg Injection\r
Doly P 100 mg/500 mg Tablet\r
Defdoze 6 Tablet\r
Dupan 40 Tablet\r
Doxway 400mg Tablet\r
Dava Wax Ear Drop\r
Dulx 20mg Tablet\r
Dicka 50mg/10mg Tablet\r
Dico SP Tablet\r
Dilosyn Tablet\r
Datio Plus 50mg/325mg/10mg Tablet\r
Domcin 15 mg/20 mg Tablet\r
Diominic DA Tablet\r
Drotiost-MF Tablet\r
Dpm Injection\r
Duodopa 100mg/10mg Tablet\r
Desomod Cream\r
Domicare Tablet\r
Dorzox T  PF Eye Drop\r
Dicodyl T Syrup\r
Defoset 6mg Tablet\r
Diurix 1.5mg Tablet SR\r
Diclonac Transgel Gel\r
Dolin Plus Tablet\r
Depkey-CH 12.5 Tablet\r
Defenac 50mg Tablet\r
Diclospa 20 mg/50 mg Tablet\r
Doltas M 50mg/400mg Tablet\r
Dylor M 5mg/10mg Tablet\r
Dazcort 6mg Tablet\r
Diclopee M 50mg/100mg/500mg Tablet\r
Donex 5mg Tablet\r
Dromic 80mg/250mg Tablet\r
Dito M 80mg/250mg Tablet\r
Deslomed 5mg Tablet\r
Dflame P 50mg/325mg Tablet\r
Dolief 6 Tablet\r
Depan 40mg Tablet\r
Dicloday 50mg/10mg Tablet\r
Debistal 500 SR Tablet\r
Dopabid 20mg/325mg Tablet\r
Diptamp 650 Tablet\r
DavaIndia Aspirin+Rosuvastatin+Clopidogrel 150mg/20mg/75mg Capsule\r
Dolosure-DT Tablet\r
Dixifes 6mg Tablet\r
Desgic 5 Tablet\r
Ducent 30mg Tablet\r
Dcz 5mg Tablet\r
D Montus 5 mg/10 mg Tablet\r
Dzm 60mg Tablet\r
Doran 10 mg/150 mg Tablet\r
Doxpro 200mg Tablet\r
Doxifin 10mg/10mg Tablet\r
Dapaglipt M 10mg/500mg Tablet\r
Dorsenz Eye Drop\r
Demlar 5mg/325mg/10mg Tablet\r
Doxikind-OD Tablet\r
Dapalive 10mg Tablet\r
Diacemark-Msm Tablet\r
Duonex Respules 2.5ml\r
DavaIndia Chlorthalidone 12.5mg Tablet\r
Danavish Levetiracetam 500mg Tablet\r
Decaneurabol 50mg Injection\r
Dotarin 40mg Tablet\r
Diavild M 500mg/50mg Tablet\r
Defiz 6mg Tablet\r
Duraforce 50 mg/30 mg Tablet\r
Dexol D 30mg/10mg Tablet\r
DavaIndia Telmisartan+Cilnidipine+Chlorthalidone 40mg/10mg/12.5mg Tablet\r
Dipnate Cream\r
D P Zox 250 mg/50 mg/325 mg Tablet\r
Dupent 40mg Tablet\r
Dutastic 0.5mg Tablet\r
Dulcin 20mg Tablet\r
Doxoril M 800 mg/10 mg Tablet\r
Dgesic SP 50mg/325mg/10mg Tablet\r
Drospas 80mg Tablet\r
Dawcin 25mg Capsule\r
Dipcil 10mg Tablet\r
Doxasma 400mg Tablet\r
Doloban 100mg Tablet SR\r
Denzo-P Tablet\r
Dopacef 40mg Injection\r
Dotrawis MF 80mg/250mg Tablet\r
Ddl 20mg Tablet\r
Dartglip M 500mg/20mg Tablet\r
Dr. Spas-M Tablet\r
Druliv 300mg Tablet\r
Daily M Tablet\r
Drpan DSR Capsule\r
Dicet 10mg Tablet\r
Desokam 5mg Tablet\r
Dunac S Tablet\r
Donasure Plus 5mg/5mg Tablet\r
Desoft 0.05% Cream\r
Drofen M 80mg/250mg Tablet\r
Declor SR 6mg Tablet\r
Depinor 25mg Tablet\r
DavaIndia 40mg/10mg Tablet\r
Dolta 100 Tablet\r
Domcolic 10mg Tablet\r
Dynapar LD Capsule\r
Diabic M 80mg/500mg Tablet\r
Dilevocet M 5mg/10mg Tablet\r
Divon AQ 75mg Injection\r
Drobus-A Tablet\r
DFT 6mg Tablet\r
Drmet GV/2 Tablet ER\r
Dolodol 50mg Capsule\r
Doxomit OD Tablet\r
Doxyjohn 400mg Tablet\r
Danrose 10 Tablet\r
Diva Hmg HP 75IU Injection\r
Defy 6 Tablet\r
Diclofresh 50mg/325mg Tablet\r
Dfast Tablet\r
Decomb SP Tablet\r
Dopyx Forte 20mg/20mg Tablet\r
Dezed 30mg Tablet\r
Dextron Syrup\r
Destres-Ech Tablet\r
Deflin 6mg Tablet\r
Dynahist 180mg Tablet\r
Dapalite 10mg Tablet\r
Doxyril 100mg Capsule\r
Diaformin-SR 500mg Tablet\r
Depro 10mg Tablet\r
Duedex Syrup\r
DavaIndia Etoricoxib 90mg Tablet\r
D Pep Tablet\r
Diclomac 250 mg/50 mg/325 mg Tablet\r
Dflam Tablet\r
Dipnate Plus Lotion\r
Dutasaf 0.5mg Tablet\r
Dynuro 0.4mg Capsule\r
Dapalin NT Plus Tablet\r
Doze T Eye Drop\r
Ditryp 25mg Tablet\r
Dexim Injection\r
Duba N 5mg Tablet\r
Diclolab Eye Drop\r
Dolset P 100mg/325mg Tablet\r
Dicor 250mg Tablet\r
Degout 40mg Tablet\r
DavaIndia Glimepiride 1mg Tablet\r
Desolid M 5mg/10mg Tablet\r
Dralgeen 20mg Injection\r
Defocart 6mg Tablet\r
Dutramol 37.5mg/325mg Tablet\r
Daflora 10mg Tablet\r
Drotapil 80mg Tablet\r
Dayclazide-M 40 Tablet\r
Dice GM 750mg/50mg/250mg Tablet\r
Deblith 400mg Tablet SR\r
Dazowill 6mg Tablet\r
Dekort 6mg Tablet\r
Durab 20mg Tablet\r
Dozil 5mg Tablet\r
Drota-MF Tablet\r
Defloz 6mg Tablet\r
Ditro MF 80mg/250mg Tablet\r
Daytime M 5mg/10mg Tablet\r
Dic SP 50mg/10mg Tablet\r
Domirab 20mg Tablet\r
Dapy 10 Tablet\r
Drd Capsule\r
Dipzox Tablet\r
Domi Suspension\r
Dopy 10mg Tablet\r
Dextra 30mg Tablet\r
DV-Mef Tablet\r
Denopsy 14mg Tablet\r
Dyronib 50mg Tablet\r
Doxilar 10 mg/10 mg Tablet\r
Doxoford-M Tablet SR\r
Dortim Eye Drop\r
Dromak 80mg/250mg Tablet\r
Dapy-M 500 Tablet SR\r
Dutex 30 Capsule\r
Dbiotic Ear Drop\r
Diclogesic TH 4 Tablet\r
Defzacort 6mg Tablet\r
DavaIndia Gabapentin 100mg Capsule\r
Deflamax 6mg Tablet\r
Decotaz 6mg Tablet\r
Dolide Cold  100 mg/500 mg Tablet\r
Droflam 80mg/250mg Tablet\r
Daily D 10mg/40mg Tablet\r
Deflamin 6 Tablet\r
Distamine 500mg Tablet\r
Dicimax-GM Tablet\r
Danz 10mg Tablet\r
Doxocam A 400mg/30mg Tablet\r
Dozine 10 Tablet\r
Dovy-A Tablet\r
Defoz 6mg Tablet\r
Decolic 80 mg/NA Tablet\r
Dvn Ibs Tablet\r
Depam 10mg/40mg Tablet\r
Defvis Tablet\r
Duovolt 100mg Tablet ER\r
DP-Spas 10mg/ml/25mg/ml Injection\r
Dexanil-M Tablet\r
Diltanol 90mg Tablet SR\r
Dolram Plus 37.5mg/325mg Tablet\r
DP Zone Tablet\r
Difuram 250mg Tablet\r
Dipin L 5mg/5mg Tablet\r
Durart-R 450 Tablet\r
Dolby Tablet\r
Dee-C Gel\r
Defzorix 6mg Tablet\r
Deflazcort 30 Tablet\r
D Cof Syrup\r
Duorest P 50mg/325mg/10mg Tablet\r
Descol 6mg Tablet\r
Djlevo 5mg Tablet\r
Domone Tablet\r
Dayvigo 5mg Tablet\r
Dotavil M Tablet\r
Diace GM Tablet\r
Decifen-AQ Injection\r
Deflomac 6 Tablet\r
Durapan 40mg Tablet\r
Drotahit 80mg/100mg Tablet\r
Depten OZ 20 mg/5 mg Tablet\r
Didol D Tablet\r
Drovib MF Tablet\r
Diflam A 50mg/500mg Tablet\r
DPT Tablet\r
D Touch 100mg Patch\r
Doxedep 25mg Tablet\r
Delpen 30mg/40mg Capsule\r
Define-F Tablet\r
Doxetar 25mg Capsule\r
Drowel-M Tablet\r
Domylin NT 75mg/10mg/1500mcg Tablet\r
Deca Ndr 50mg Injection\r
Diavista 30mg Tablet\r
Dislor 5mg Tablet\r
DavaIndia Torasemide 40mg Tablet\r
Decifen 100mg Tablet SR\r
Domset 10mg/20mg Capsule\r
Desonex M 5mg/10mg Tablet\r
Doxeva OD 20mg/20mg Tablet\r
Diurator 10mg Tablet\r
Dromis 80mg Tablet\r
Demolox 100mg Tablet\r
Dizifit Gold 20mg/40mg Tablet\r
Defgol 6mg Tablet\r
Defagem 30mg Tablet\r
Dailyglim 500 SR Tablet\r
Diovat XR 500mg Tablet\r
Dpnp 75mg Tablet SR\r
Descure-M Tablet\r
Decanim P 100mg/500mg Tablet\r
Deslotag 5mg Tablet\r
Drolic-MF Tablet\r
Drosit M 80mg/250mg Tablet\r
Dicka XP Tablet\r
De-Spas 20mg/325mg Tablet\r
DavaIndia Fenofibrate+Rosuvastatin 160mg/5mg Tablet\r
DavaIndia Levocetirizine 5mg Tablet\r
D-Flam-Plus Tablet\r
Delete MX 50mg/400mg Tablet\r
Defcott 6 Tablet\r
Daneeb 20mg Tablet\r
Dipsee Tablet\r
Dulozac 20 Tablet\r
Dinax Tablet\r
Decdan B Tablet\r
Dolentia Fast Injection 1ml\r
DavaIndia Levocetirizine+Montelukast 5mg/10mg Tablet\r
Diopan 40 Tablet\r
Dropar 80 mg/500 mg Tablet\r
Duvet 5mg Tablet\r
Dmine 20mg/20mg/5mg Tablet\r
Drotamef Tablet\r
Dronac 80mg Tablet\r
Dorapam 0.5mg/10mg Tablet\r
Dewset FM Tablet\r
Depextine 20mg Capsule\r
Desol Ear Drop\r
Dlf 6mg Tablet\r
Dupanta 40mg Tablet\r
Desowill 0.05% Lotion\r
D Pain AQ 75mg Injection\r
Diclobest Plus 50mg/325mg Tablet\r
Demucate-EF Tablet\r
Dapagza 10 Tablet\r
Dibimet 500mg Tablet\r
Dejoy 0.5mg/10mg Tablet\r
Dopakit 325mg Tablet\r
Defsone 6mg Tablet\r
Deptol 20mg Tablet\r
D Sulf 250mg Tablet\r
Duracard 2mg Tablet\r
Dutatrass 0.5mg Tablet\r
Desfuro-XR 50 Tablet\r
Digoxin 50mcg/ml Elixir\r
Dorsenz-T Eye Drop\r
Duxan 30mg Tablet\r
Droxin 25 Tablet\r
Dopacin 40mg Injection\r
Duet RD 30mg/20mg Capsule\r
Dapaten 10mg Tablet\r
Detoxib TH 60mg/4mg Tablet\r
D-Luracise Tablet\r
Dompus P Tablet\r
Diaset M2 SR Tablet\r
Dexit-E 0.5mg/10mg Tablet\r
Duram 10 Tablet\r
Dolomet 500mg Tablet\r
Dolense-SP Tablet\r
Detron 4mg Tablet\r
Difen P 50mg/500mg Tablet\r
Dekadron Injection\r
Diceta 50 mg/500 mg Tablet\r
Dolpat 5mg Tablet\r
D Drox 10mg Tablet\r
Doom 10mg/20mg Tablet\r
Dolofen Suspension\r
Deltin 20mg Tablet\r
Diaze 5mg Tablet\r
Daplin Ointment\r
Dutofeb 40mg Tablet\r
Doxonil 400 Tablet\r
Dentoflam-SP Tablet\r
Depout-C Tablet\r
Dombax 10mg Tablet\r
Dolex Tablet DT\r
Dicloace SP Tablet\r
D Nil 5mg Tablet\r
Dilot 30 Tablet\r
D Cor 6mg Tablet\r
Dulodep 30mg Tablet\r
Dyno-P Tablet\r
Domcare 10mg Tablet\r
Doxma 400mg Tablet\r
Doxit 30mg Tablet\r
Drotaspa 40mg Tablet\r
Deven-LA 100 Tablet\r
Deposet 80mg Injection\r
Dabiten 110mg Capsule\r
Dimip 25mg Tablet\r
Doxofast 400mg Tablet\r
Deslov Tablet\r
Daneepan D 30mg/40mg Capsule SR\r
Dubolut 5mg Tablet\r
Dextrom Syrup\r
Drmazine 25 Tablet\r
DavaIndia Cilostazol 50mg Tablet\r
Denorange Injection\r
Donetaz ODS 5 Orally Disintegrating Strip\r
Dipent 30mg/40mg Tablet SR\r
Drosmac 20mcg Tablet\r
Diomax DM 10 mg/20 mg Tablet\r
Days SR 50mg/10mg Tablet\r
Dayclazide MP 40 Tablet\r
Dapacad 10mg Tablet\r
Diclogesic Spas Tablet\r
D Febrol 20mg/500mg Tablet\r
Duloxit 30mg Tablet\r
Dronil M Tablet\r
Diclokem Plus 50mg/325mg Tablet\r
Dexarab 10mg Tablet\r
Domac 10 mg/500 mg Tablet\r
Detadura 50mg Injection\r
Doliza 650mg Tablet ER\r
Dotiwak MF 80mg/250mg Tablet\r
Decare Cream\r
Danavish Nebivolol 5mg Tablet\r
Divigel 0.1% Gel\r
Ditro 80mg Tablet\r
Doxymine Tablet\r
Dorkast-L Tablet\r
Dicka Relax 100 mg/2 mg Tablet\r
Doly 200mg Tablet\r
Dope 5mg Tablet\r
Dazy Syrup\r
Difra Gel\r
Dezac 6mg Tablet\r
Dericort 6mg Tablet\r
Defcad 6 Tablet\r
DP Dase Tablet\r
Dezole 100mg Capsule\r
D-Ford Soft Gelatin Capsule\r
Danavish Fenofibrate+Rosuvastatin 160mg/10mg Tablet\r
Despata 10mg Tablet\r
Drotaz M Tablet\r
Dicnac Gel\r
Duracid O Syrup\r
Decadec 50 Injection\r
Davatel H 40mg/12.5mg Tablet\r
DavaIndia Nimesulide+Paracetamol 100mg/325mg Tablet\r
D Cuff Syrup\r
Dopah 500 Tablet\r
Dilora 5mg Tablet\r
Defortin-DZ Tablet\r
Dezomac 30mg Tablet\r
Dotafac M Tablet\r
Doxocare AC 400mg/100mg Tablet\r
Deflatis 6mg Tablet\r
Diclogen SP 50mg/10mg Tablet\r
Diclac MR Tablet\r
Dliv LM 5mg/10mg Tablet\r
Deflamed 6mg Tablet\r
Dazolin 50mg Tablet\r
Desoft 0.05% Lotion\r
Dolopar CC Tablet\r
Domipen Suspension\r
Desolee 0.02mg/0.15mg Tablet\r
Declan P 50mg/325mg Tablet\r
Dutaszen 0.5mg Tablet\r
Dione 30mg Tablet\r
Diclones-SP Tablet\r
Desh Tablet\r
Drolex Tablet\r
Dolentia MR 8 mg/50 mg Tablet\r
Droxiget 500mg Capsule\r
Danavish Telmisartan+Amlodipine 40mg/5mg Tablet\r
Domez 10 mg/20 mg Capsule\r
Dalvo-M Syrup\r
Deflage 6mg Tablet\r
Donzinol 5mg Tablet\r
Desomag Cream\r
Deflac 6mg Tablet\r
Dort M 80mg/250mg Tablet\r
Dapaxim 10mg Tablet\r
Danavish Rosuvastatin+Aspirin 10mg/75mg Capsule\r
Domel 10mg Tablet\r
Dromis M 80 mg/250 mg Tablet\r
Doxopil-M Tablet\r
Drogesic M 80mg/250mg Tablet\r
Duzen 20mg Tablet\r
Decoril DX 5mg/10mg/5mg Syrup\r
Dubagest 300 Soft Gelatin Capsule\r
Dulojoy 30mg Tablet\r
Doxofil 400mg Tablet\r
Dotcam P 0.25mg/20mg Tablet\r
Dezacortin 6 Tablet\r
Deflaford 6 Tablet\r
Dapnex 30mg Tablet\r
Deflamark 6mg Tablet\r
Daradox-M Tablet\r
Dicmol 50mg/325mg Tablet\r
Danavish Ivabradine 5mg Tablet\r
Deksa 4mg Injection\r
Delcof Syrup\r
Dulaxus 20mg Tablet\r
Duletin 20mg Capsule\r
Dolopolo 650mg Tablet\r
Dorfen Spas 10mg/250mg Tablet\r
Deen 6 Tablet\r
Dynatel H 40mg/12.5mg Tablet\r
Donazil M 5mg/5mg Tablet\r
Denituss DX Syrup\r
Diclopam 20 mg/500 mg Tablet\r
Domitin 20mg Tablet\r
Duva 650mg Tablet\r
Dipadase-SP Tablet\r
Dan LC Tablet\r
Diclosaid M Tablet\r
DavaIndia Dorzolamide+Timolol Eye Drop\r
Dole 40mg Tablet\r
Dolosafe 37.5mg/325mg Tablet\r
Deflet 6 Tablet\r
Daneeb D 30mg/20mg Capsule SR\r
Diclomint S Tablet\r
Diltoris 600mg Tablet\r
Dubeta 16 Tablet\r
Dolocaf Extra Tablet\r
Dazmont-L Tablet\r
Dylosure S 50mg/325mg/15mg Tablet\r
Dex-PC Syrup\r
Dauneon 20mg Injection\r
Diltara 30mg Tablet\r
Doff SP Tablet\r
Dacogen Injection\r
Defzee 6mg Tablet\r
Decet-M Tablet\r
Deptune Plus Tablet\r
Dom R 10mg/150mg Tablet\r
Defcy 6mg Tablet\r
DavaIndia Furosemide+Spironolactone 20mg/50mg Tablet\r
Dexane 4mg Tablet\r
Doxophil 400mg Tablet\r
Darcept 40 Injection\r
Dvenjoy 50mg Tablet XR\r
Dofasma OD 400mg Tablet\r
Dolcet-M Syrup Delicious Mixed Fruit\r
Delrab D 30mg/20mg Capsule SR\r
Defstead 30 Tablet\r
Doxvit 6 Tablet\r
Dubact 5mg Tablet\r
Diclon 50mg Tablet\r
Doxoll-ML 400mg/10mg Tablet\r
Dolospan P Tablet\r
Desodine 5mg Tablet\r
Dynatel 40mg Tablet\r
D Zort 6mg Tablet\r
Dapatos 10mg Tablet\r
Diflusap Eye Drop\r
Diclocet 50mg/500mg Tablet\r
Dexokof Syrup\r
Dynolap 5 Tablet\r
Dolcare 20mg Tablet\r
Dibeta Trio 5 mg/500 mg/15 mg Tablet\r
Drotinam M 80mg/250mg Tablet\r
Drift 6 Tablet\r
Dapajust M 10mg/500mg Tablet\r
Daneemont LS Syrup\r
Dexasone 0.10% Eye/Ear Drops\r
Dip 10mg Tablet\r
Docare 10mg/20mg Capsule\r
Diclocon-P Tablet\r
Dfrot Eye Drop\r
Depar 150mg Tablet\r
Drt 6 Tablet\r
Dexfar D Syrup\r
Demson 8 Tablet\r
Decomb 100mg Tablet\r
Diclowal SP 50mg/325mg/10mg Tablet\r
Dorcor-T Eye Drop\r
DavaIndia Azithromycin 500mg Tablet\r
Domiz 10 mg/20 mg Tablet\r
Duce 10mg Tablet\r
Defidin 5mg Tablet\r
DZ 30mg Tablet\r
Delgest 5mg Tablet\r
Drocet MT 5mg/10mg Tablet\r
Definate 6 Tablet\r
Diavild 50mg Tablet\r
Diomont LC 5mg/10mg Tablet\r
Dapacure M 10mg/500mg Tablet\r
Domax O 10mg/20mg Capsule\r
Delfy SP Tablet\r
Doxofly 400mg Tablet\r
Dexophen SG Soft Gelatin Capsule\r
Dotclop-A 75 Tablet\r
Dovy 80 Tablet\r
Dapafyzin 5 Tablet\r
DavaIndia Orlistat 120mg Capsule\r
Desograce 0.05% Cream\r
Dexzy Injection\r
Dfs 12mg Tablet\r
Diclozit-S Tablet\r
Defapure 6mg Tablet\r
Drowell-DM Tablet\r
Danavish Aspirin+Rosuvastatin+Clopidogrel 75mg/10mg/75mg Capsule\r
Dazi 500mg Tablet\r
Domiron Tablet\r
Dafcort 6mg Tablet\r
Desoheal 0.05% Cream\r
Drofine-M Tablet\r
Desford XR 50 Tablet\r
Diclac P 50mg/500mg Tablet\r
Defnix 6 Tablet\r
Desnila OD 100mg Tablet\r
Diastat 10mg Tablet\r
Didef 6mg Tablet\r
Drotvine-M 80mg/250mg Tablet\r
Dastila 50 Tablet\r
Dapaclan 10 Tablet\r
Dotace 2.5mg Tablet\r
Deecee Paed   100mg Syrup\r
Dolycox-T Tablet\r
DavaIndia Telmisartan 40mg Tablet\r
Dicon 50mg Tablet\r
Dicimycin Ear Drop\r
Dynorab D 30mg/20mg Capsule SR\r
Doflex Plus 50 mg/500 mg Tablet\r
Dicloran AQ 75mg Injection\r
Datio D Tablet\r
Depsar 25mg Tablet\r
DavaIndia Levetiracetam 500mg Tablet\r
Dippivi-M 50/500 Tablet\r
Diclogal Plus 50 mg/500 mg Tablet\r
Defrin 6mg Tablet\r
D Pine 20mg Tablet\r
Danavish Telmisartan+Chlorthalidone 40mg/12.5mg Tablet\r
Dolonx CD Tablet\r
DR 4 Tablet\r
Dolosal P 37.5mg/325mg Tablet\r
Disonate 200mg Tablet\r
Doloflam Tablet\r
Depiluk Cream\r
Donazol-D 30mg/40mg Tablet\r
Duol 20mg Tablet\r
Doxinurin 25mg Tablet\r
Drotol M 80mg/250mg Tablet\r
DavaIndia Ivabradine 5mg Tablet\r
Dezart 6mg Tablet\r
Defzil 6mg Tablet\r
Desna 50mg/10mg Tablet\r
Drozen-M Tablet\r
Dezogesic 120 Tablet\r
Dexagee 0.5mg Tablet\r
D Bose M 500mg/0.3mg Tablet\r
Drovin Injection\r
Dencold Tablet\r
Doloban-S Tablet\r
Dpp Vil Met 500mg/50mg Tablet\r
Dotzide MR 60 Tablet\r
D-Bose 0.3 Tablet MD\r
Dorzorx 2% Eye Drop\r
Deflora 6mg Tablet\r
Dumood 20 Tablet\r
Duloba 20 Tablet\r
Dexaford 0.5mg Tablet\r
Dolomec Tablet\r
Defa 6mg Tablet\r
Dutabest 0.5mg Tablet\r
Diocold Tablet\r
Dicyclo 20mg/50mg Tablet\r
DavaIndia Rosuvastatin 40mg Tablet\r
Descold Tablet\r
Deso 0.02mg/0.15mg Tablet\r
Dompil 20mg Tablet\r
Divo-M 80mg/250mg Tablet\r
Domped Drop\r
Doxinorm 10mg/10mg/2.5mg Tablet\r
Drakast-L Tablet\r
Domnic Suspension\r
Dolonim P 100mg/500mg Tablet\r
DavaIndia Diltiazem 90mg Tablet SR\r
Dim Kid 100 mg/400 mg/20 mg Tablet\r
Doloplan 20mg Tablet\r
Deflazit 6 Tablet\r
D Rax 25mg Tablet\r
Deccan Plus 50mg/325mg Tablet\r
Dtn 20mg Tablet\r
Demonte 5mg Tablet\r
Deflafit 30mg Tablet\r
Delcolic 80mg Tablet\r
Defzenic 6mg Tablet\r
Ducopan 40mg Tablet\r
Depimed TX 500mg Tablet\r
Dil SE 50 mg/10 mg Tablet\r
Drotaflex MF 80mg/250mg Tablet\r
Deolic 300mg Tablet\r
Dorcet Tablet\r
Depaja 5mg Tablet\r
Dapaford M Forte 10mg/1000mg Tablet\r
Dexonac S 50mg/10mg Tablet\r
Defblu 6mg Tablet\r
De Quit 250mg Tablet\r
D-Flam-S Tablet\r
Dicline 6mg Tablet\r
Dul 20mg Tablet\r
Domgil 15 mg/20 mg Tablet\r
DavaIndia Acetylcysteine 600mg Tablet\r
Doxocare-M Tablet\r
Dell 20mg Tablet\r
Desivex 50mg Tablet\r
Destano-M Tablet\r
Demount LC 5mg/10mg Tablet\r
Dgm Plus Tablet\r
Dudic P Tablet\r
Domstop 10mg Tablet\r
Decel 7.5 Tablet\r
Duokast-M Tablet\r
Dazol 20mg Injection\r
Dysmef 10 mg/250 mg Tablet\r
Dizide M 80mg/500mg Tablet\r
Didcort 6mg Tablet\r
Deff 6 Tablet\r
Depozen 80 Injection\r
Dolbest P 50mg/500mg Tablet\r
Danavish Telmisartan+Hydrochlorothiazide 40mg/12.5mg Tablet\r
Daylong Tablet\r
Doxy Mine Plus Tablet\r
Dompro 10mg Tablet\r
Desnip 5mg Tablet\r
Dromex M 80mg/250mg Tablet\r
Dilfit Gold 75mg/10mg/75mg Capsule\r
Desnil Tablet\r
Donac Plus  Tablet\r
Defmac 6 Tablet\r
Dasania 50mg Tablet\r
Deftec 6mg Tablet\r
Diclomed Tablet\r
Dolocel Plus Tablet\r
Deflowin 6mg Tablet\r
Duflect 20mg Tablet\r
DavaIndia Metformin + Vildagliptin 500mg/50mg Tablet\r
Dyron 10 Tablet\r
Defresh 16 Tablet\r
Drumol Injection\r
Dupent-D 10mg/40mg Tablet\r
Diclocare S 50mg/15mg Tablet\r
Droget-DM Tablet\r
Dormide T Eye Drop\r
Dapaflin M 10mg/500mg Tablet\r
Dyclo-SP Tablet\r
Drolofar-DM Tablet\r
Dikfast-SP Tablet\r
Domcid 10 mg/10 mg Capsule\r
Dolaza Tablet\r
Defocort 6mg Tablet\r
Didase Tablet\r
Desqual M Tablet\r
Doxilyd 50mg Injection\r
Dolar A Syrup\r
Dicloma Gel\r
Doxorubin 10 Injection\r
Diatrol 80mg Tablet\r
Diclozen Gel\r
Doxifit Tablet\r
Drotis M 80mg/250mg Tablet\r
Donazil 5mg Tablet\r
D Sone Tablet\r
Dofy 400mg Tablet\r
Drowin 80mg Tablet\r
Delgado 10mg Tablet\r
Dyflow 10mg Tablet\r
Decamore Bolin 50mg Injection\r
Dedep 20mg Tablet\r
Doxep 25mg Capsule\r
Dolzy-S 50mg/10mg Tablet\r
Dexamax 4mg Injection\r
Dee-T Topical Gel\r
DavaIndia S-Amlodipine+Atenolol 2.5mg/50mg Tablet\r
DavaIndia Cilnidipine+Telmisartan 10mg/40mg Tablet\r
Dinafex 120mg Tablet\r
Daneez 500mg Tablet\r
Dexasole Injection\r
Dcoldee-Plus Tablet\r
Doxmono Tablet\r
Dezlotru M 5mg/10mg Tablet\r
D-Bro 2.5 Tablet\r
Dexanir Injection\r
Dexia 650mg/65mg Tablet\r
Doetel Beta Tablet SR\r
Drotawis Tablet\r
Dylor 5mg Tablet\r
Delpizin M 10mg/500mg Tablet SR\r
Diazepox-T Tablet\r
Desulf 250mg Tablet\r
Doxoll-TL 5mg/400mg Tablet\r
DavaIndia Indomethacin 25mg Capsule\r
Dazz 6mg Tablet\r
Diasafe Capsule\r
Dutanix T 0.4mg/0.5mg Tablet\r
Dapodafil Tablet\r
Daparace 10mg Tablet\r
Dolentia AQ Injection\r
Doloron P 50 mg/500 mg Tablet\r
DavaIndia Isotretinoin 20mg Capsule\r
Domli R Tablet\r
Dilofen P 50 mg/500 mg Tablet\r
Docax 120mg Injection\r
DLX 30mg Tablet\r
Degalix 80 Injection\r
Depzac 20mg Capsule\r
Defloba 6mg Tablet\r
Dicflarex MR 250mg/50mg/325mg Tablet\r
Delacid Syrup\r
Defmax 6mg Tablet\r
Dutapar Tablet\r
Dolofin MR 250mg/50mg/500mg Tablet\r
Dutron 20mg Tablet\r
Dubatran 110mg Capsule\r
Doxymont 400mg Tablet\r
Dompewal 1mg Oral Drops\r
DavaIndia Nebivolol 2.5mg Tablet\r
Davaom D 10mg/20mg Capsule\r
Dorex Syrup\r
Doxosal-M Tablet SR\r
Danavish Rosuvastatin 10mg Tablet\r
Durolong 20mg Tablet\r
Dilti 90mg Tablet SR\r
Duzin 20mg Tablet\r
Defzone 6 Tablet\r
Diafix-GM 2 Tablet SR\r
Ds-Lini Gel\r
Dixsure-SP Tablet\r
Dilfit 10mg Tablet\r
Delnaaz 6mg Tablet\r
Dicof Syrup\r
Dr.Dec 50 mg/500 mg Tablet\r
Dolwin 50mg/500mg Tablet\r
Deford 6mg Tablet\r
Deflohit 6mg Tablet\r
Dextrocure Syrup\r
Danavish Glimepiride+Metformin+Voglibose 2mg/500mg/0.2mg Tablet SR\r
Diominic D Tablet\r
Domax 10mg Tablet\r
Dolmef-DM Tablet\r
Doxyphar 10mg/10mg/2.5mg Tablet\r
Deflotop 6mg Tablet\r
Diltime 90mg Tablet SR\r
Deall 5mg Tablet\r
Domcare 30ml Drop\r
Dromic-MF Tablet\r
Drozin 80mg Tablet\r
Dorcet-L Tablet\r
Deflaspan 6mg Tablet\r
Doxozip 400mg Tablet\r
DavaIndia Fexofenadine 120mg Tablet\r
Dupin 5 Tablet\r
Divigel Mouth Gel\r
Diclovis S 50mg/10mg Tablet\r
Debi GM Tablet\r
Dipart At 5mg/50mg Tablet\r
Docomo P 50mg/325mg Tablet\r
Diclovis Gel\r
Dilpar 50 mg/10 mg Tablet\r
Dalvo-FX 10mg/120mg Tablet\r
Dorzina 2% Eye Drop\r
Delmont F 10mg/120mg Tablet\r
Dololife-Plus Tablet\r
DavaIndia Glibenclamide 5mg Tablet\r
Doxosal 400 Tablet\r
Defexa 6 Tablet\r
Duraga 100mg Tablet\r
Drox-M 80mg/250mg Tablet\r
Deficort 40mg Injection\r
Dikolak S Tablet\r
Dolonac-P Tablet\r
Dacotin RTU 100 Injection\r
Diatom M 80 mg/500 mg Tablet\r
Dinofen SP Tablet\r
Duzlin 20mg Tablet\r
D Zire 20mg Tablet\r
Dazmig D 500mg/10mg Tablet\r
Dexos Syrup\r
Dynadril Syrup\r
Dercrol 0.1% Ointment\r
D-Blast Injection\r
Dapexia 10 Tablet\r
Decifen SP 50mg/10mg Tablet\r
Diexomet GV 2mg/500mg/0.3mg Tablet SR\r
Diatus-GM Tablet\r
Duogen-Dros 0.03mg/3mg Tablet\r
Darbotrex 40mcg Injection\r
Dynalid 100mg Tablet\r
Drvilda 50mg Tablet\r
Divaear Ear Drop\r
Defog Tablet\r
DavaIndia Telmisartan+Amlodipine 40mg/5mg Tablet\r
Defkinz 6 Tablet\r
Deflact 6 Tablet\r
Dapadel 10mg Tablet\r
Drosal M 80mg/250mg Tablet\r
Dentonum Injection\r
Diclotech SP Tablet\r
DavaIndia Ranolazine 500mg Tablet SR\r
Dipsalic 2% Ointment\r
Dior SR Tablet\r
Defnex 6mg Tablet\r
Dozee 40mg Tablet\r
Diascort 12mg Tablet\r
Dapares 10mg Tablet\r
Dilcoss Tablet\r
Desent 5mg Tablet\r
Deflazo 6mg Tablet\r
DavaIndia Atorvastatin 40mg Tablet\r
Doxvom 10mg/10mg/2.5mg Tablet\r
Dycid Syrup\r
Ducid Suspension\r
Decitax 30mg Injection\r
Dipax 10mg Tablet\r
Depnsaid Gel\r
Defjoy 6mg Tablet\r
Diolin M 5 mg/500 mg Tablet\r
Drotax D 80mg/250mg Tablet\r
Deflacord 6mg Tablet\r
Deflonem 6mg Tablet\r
Drove-MF Tablet\r
DavaIndia Oxcarbazepine 300mg Tablet\r
Defrijet FCT 180 Tablet\r
Dophy-AM Tablet\r
Defenac P White Tablet\r
Drotext 40mg Tablet\r
Dexovik Syrup\r
Dilona D 50mg Tablet\r
Day 5 500mg Tablet\r
Dolfeb 40 Tablet\r
Demenzil 5mg Tablet\r
Deeclo Gel\r
Doxyfresh OD Tablet\r
DavaIndia Duloxetine 30mg Tablet\r
Deflocan 6 Tablet\r
Defta 30mg Tablet\r
Dologlan 1000mg Infusion\r
Dudic MR Tablet\r
Diclo Dise 50mg/10mg Tablet\r
D-Lucs Soft Gel Capsule\r
Dulogod 20 Tablet\r
Dyril Plus 100 mg/300 mg Tablet\r
Drotiva M 80mg/250mg Tablet\r
Dcam 20mg Tablet DT\r
Dapark 10 Tablet\r
Dologin 500mg Tablet\r
Dosmodom 30mg/40mg Capsule\r
Dipent DM 10mg/20mg Tablet\r
Depsac 100mg Tablet\r
Drovera Injection\r
Dolofirst 325 mg/37.5 mg Tablet\r
Dtv Plus 80mg/250mg Tablet\r
Dipmol SP Tablet\r
Dreza 6mg Tablet\r
DavaIndia Memantine 10mg Tablet\r
Dicloparadana 50mg/500mg Tablet\r
Dicolix Tablet\r
Danavish Glimepiride+Metformin 2mg/500mg Tablet SR\r
Dimov Gel\r
Diaryl 2mg Tablet\r
Doxif A 400mg/30mg Tablet\r
Dimet Plus OD Tablet\r
Defee 6mg Tablet\r
DavaIndia Carvedilol 25mg Tablet\r
Det 500mg Tablet\r
Dehive 5mg Tablet\r
Diovaal 160mg Tablet\r
Diafree Syrup\r
DavaIndia Benidipine 8mg Tablet\r
Diclosys SP 50mg/10mg Tablet\r
Dapabest M 10mg/1000mg Tablet\r
Dexotine 20 Tablet\r
Denip 100 mg/500 mg Tablet\r
Dyl 5mg Tablet\r
Dabaz 200 Injection\r
Dolact 50mg/325mg Tablet\r
Defutin 20mg Capsule\r
Deyfre-OD Tablet\r
Ditaze 50mg/500mg/10mg Tablet\r
Dotamin Lyo 250mg Injection\r
Doxipan Tablet\r
D Met 500mg Tablet\r
Doxytar Tablet\r
Doxobrex 400mg Tablet\r
Dison 50mg/10mg Tablet\r
Dotrawin MF 80mg/250mg Tablet\r
Deca 50mg Injection\r
Dolzy SP 50mg/325mg/10mg Tablet\r
Doxolite 400mg Tablet\r
Disfast NP 100mg/500mg Tablet\r
Dion 50mg Tablet\r
DICARD 90MG TABLET SR\r
Depnuf 40mg Capsule\r
Depo Sone 80mg Injection\r
Dizastar D Syrup\r
Duobrim LS Eye Drop\r
Drona 80 mg/100 mg Tablet\r
Dazole CT 3mg/40mg Capsule\r
Davem 80mg/250mg Tablet\r
Dic 100mg Tablet\r
Deaza 6mg Tablet\r
Dimef-DV Tablet\r
Denjil-Plus Tablet\r
Decarin 100mg Injection\r
Dapcard M 10mg/1000mg Tablet\r
Dysliptin EZ 10mg/10mg Tablet\r
Dvital 600000IU Injection\r
Diplocort 16mg Tablet\r
Deflart 6mg Tablet\r
DavaIndia Metformin+Teneligliptin 500mg/20mg Tablet SR\r
Depain 100mg Tablet SR\r
Deffcod 6mg Tablet\r
Dolozed MR Tablet\r
Deflative 6 Tablet\r
Diclomet Tablet\r
Dcz-M Tablet\r
Deflarest 6 Tablet\r
Diclomon PS Tablet\r
D-Quit Tablet\r
Dolve 325 mg/37.5 mg Tablet\r
Dicdase 50 mg/10 mg Tablet\r
D Pep XP Tablet\r
Diazide 80mg Tablet\r
Dultin 30mg Tablet\r
Dromak DM 80mg/250mg Tablet\r
Diclonet-P Tablet\r
Duram-C 0.5mg/10mg Tablet\r
Doxyclin M 400mg/10mg Tablet\r
Doxisoft 10mg/10mg/2.5mg Tablet\r
Dexpure D 30mg/10mg Capsule\r
Decitex 50mg Injection\r
Drosyn 5% Eye Drop\r
Defsol 6mg Tablet\r
Darbelife 200 Injection\r
Depinase 5mg Tablet\r
Dysma-LM 400mg/10mg/5mg Tablet\r
Doxohenz Injection\r
Diaglic M 80mg/500mg Tablet\r
DavaIndia Aspirin+Clopidogrel 150mg/75mg Tablet\r
Dronet-MF Tablet\r
Deflagic 6mg Tablet\r
Daparay M 10mg/500mg Tablet\r
Deflorid 30 Tablet\r
DR Best 650 Tablet\r
Dricoril Syrup\r
DavaIndia Sulfasalazine 500mg Tablet\r
Droton 80mg Tablet\r
Drewex 5mg Tablet\r
Desolate 5mg Tablet\r
Drotavin M 80mg/250mg Tablet\r
Duzine 0.5mg Tablet\r
Dinex P Tablet\r
Doxo M 400mg/10mg Tablet\r
Dacia CL 10mg/150mg Tablet\r
Depwell 0.25mg/20mg Tablet\r
Defseil 30mg Tablet\r
Drozit MF 80mg/250mg Tablet\r
Danarin 100mg Tablet\r
Deflasure 6mg Tablet\r
Depten 50 mg/20 mg Tablet\r
Dieclo MR Tablet\r
Diared 2mg/500mg Tablet\r
DavaIndia Aspirin+Atorvastatin+Clopidogrel 75mg/20mg/75mg Capsule\r
Daple C  Gel\r
Dolfre Oil\r
Diclonex-MR Tablet\r
Drocef M 80mg/250mg Tablet\r
Deslorab M 5mg/10mg Tablet\r
Donetine-M 5 Tablet\r
Dotgesic 75mg Capsule SR\r
Dexajet Injection\r
Delton S 500mg Injection\r
Defracort 6mg Tablet\r
Dotiwak 80mg Tablet\r
Dipsyn Plus Tablet\r
Defidrot 80mg Tablet\r
Deflonac Plus Tablet\r
DRM 80mg/100mg Tablet\r
Demlar Cold Tablet\r
Dotmef 80mg/250mg Tablet\r
Diana P 50mg/500mg Tablet\r
Decare Lotion\r
Dualscan 100mg/20mg Tablet\r
Defsix Tablet\r
Diclo Sure 75mg Injection\r
Dynamet 1000mg Tablet SR\r
Dicarlin BD 150mg/2.5mg Tablet\r
Dufex 75 mg/20 mg Capsule\r
Doloset 20mg Tablet DT\r
Diclopex Plus 50mg/325mg Tablet\r
DavaIndia Clobazam 10mg Tablet\r
Doecal-Z Soft Gelatin Capsule\r
Diclovis SP 50mg/325mg/10mg Tablet\r
Durasalyn Liquid\r
Diroflam 50mg/325mg/10mg Tablet\r
Decon Injection\r
Deforal 6 Tablet\r
Doxomas A 100mg/30mg Tablet\r
Dapiza M 10mg/500mg Tablet\r
Doxmine 10mg/10mg Tablet\r
Decomet 50mg Injection\r
Daozide M 80mg/500mg Tablet\r
DavaIndia Nebivolol+Amlodipine 5mg/5mg Tablet\r
DopFol-OD Tablet\r
Dullix M 20mg/750mcg Tablet\r
Duopil-HS 2/850 Tablet SR\r
Daze Forte Tablet\r
Doximon Tablet\r
Dilofen AQ  Injection\r
Dizep 5mg Tablet\r
Dynol 100mg Tablet\r
Depinac P 50mg/325mg Tablet\r
Deslorab 5mg Tablet\r
Dorz Eye Drop\r
Dalipam Plus 0.5mg/10mg Tablet\r
Dial 0.5mg Tablet\r
Dite M 500mg/20mg Tablet\r
Domef 80mg/250mg Tablet\r
Dolibird OD 20mg/20mg/5mg Tablet\r
Doxytex 10mg/10mg/2.5mg Tablet\r
Dailyvog GM 2mg/500mg/0.2mg Tablet\r
Danavish Voglibose 0.2mg Tablet\r
Diacon 5mg Tablet\r
Drovin MF 80mg/250mg Tablet\r
Dilcoss-SP Tablet\r
DRT-M 80MG/250MG TABLET\r
Dromas-MF Tablet\r
Dicflarex S 50mg/325mg/10mg Tablet\r
Dardnil-P 100mg/325mg Tablet\r
Dalfomin NT 75mg/10mg Tablet\r
DavaIndia Glipizide+Metformin 5mg/500mg Tablet\r
D Enafaxin 50 Tablet XR\r
Delrab 20 Tablet\r
Delfec 100 SR Tablet\r
Digitel 40mg Tablet\r
Donazol 40 Tablet\r
Digitran 0.25mg Tablet\r
Doploc 10mg Tablet\r
Dicet LM Tablet\r
DFC Suspension\r
Dikium SP 50mg/325mg/10mg Tablet\r
Doxytuff Tablet\r
Drotohex M 80mg/250mg Tablet\r
Daruvir 600 R Tablet\r
Dapaglor 10mg Tablet\r
Dexsun Syrup\r
Duptin-D Capsule SR\r
DP Aqua Injection\r
Dexacort Eye Drop\r
Defmet G 1mg/500mg Tablet\r
Diclonova 50mg Tablet\r
Drotax 80mg/250mg Tablet\r
Duogesic Tablet\r
Defton 6mg Tablet\r
Diaset 2mg Tablet\r
Diziquit Tablet\r
Doxyfolin Tablet\r
Dpvil 50mg Tablet\r
DavaIndia Glibenclamide+Metformin 5mg/500mg Tablet\r
Defgo 6 Tablet\r
Dapanox 10mg Tablet\r
D-Shock 30 Tablet\r
Dexapen 4mg Injection\r
Dotamed M 80mg/250mg Tablet\r
Diclox 250mg Tablet\r
Dentocare Liquid\r
Delorid Tablet\r
Dct 6mg Tablet\r
Deflavell 6mg Tablet\r
Dorent 5mg Tablet\r
Diclonir Injection\r
Dantron-MD Tablet\r
Dropact 80mg/250mg Tablet\r
Diflam Plus 50mg/325mg Tablet\r
Donee P 100mg/500mg Tablet\r
Dorcare 2% Eye Drop\r
Dyclo IN 75mg Injection\r
Diflup 5mg Tablet\r
Duotop 20mg/1.5mg Tablet\r
Dabitra 150 Capsule\r
Dromet-M 80mg/250mg Tablet\r
Diacoff Syrup\r
DavaIndia Labetalol 100mg Tablet\r
Dapamax 10mg Tablet\r
Dapakedni 10 Tablet\r
Delnil 25 Tablet\r
Duogen-Deso 0.02mg/0.15mg Tablet\r
Desjet 50mg Tablet\r
Dribsil D Tablet\r
Deftron 6mg Tablet\r
Desdine-M Tablet\r
Dezi 500 Tablet\r
Diclonec-SP Tablet\r
DZC 6mg Tablet\r
Drovir 80mg Tablet\r
DavaIndia Metformin+Voglibose 500mg/0.2mg Tablet SR\r
Deflip 6mg Tablet\r
DE Court 6mg Tablet\r
Dapamor Tablet\r
Danavish Amlodipine+Atenolol 5mg/50mg Tablet\r
Domstal Mps 10 mg/125 mg Tablet\r
Dexaject 4mg Injection\r
Dicopin 50 mg/500 mg Tablet\r
Demenza 5mg Tablet\r
Dual Gesic Plus 250mg/50mg/325mg Tablet\r
Drosy 80mg Tablet\r
Drofit-M 80mg/250mg Tablet\r
Ddlon 50mg Injection\r
Defcoid 6mg Tablet\r
Duloctus M 20mg/750mcg Tablet\r
Droven MF 80mg/250mg Tablet\r
Defius 6 Tablet\r
Delpodine 30 Suspension\r
Dulife 30mg Capsule\r
Denovo Tablet\r
Dawnex 20mg Capsule\r
D Con 10mg Tablet\r
Decadian 50mg Injection\r
Defglu 6mg Tablet\r
Dikin Plus Tablet\r
Dipa 50mg/500mg Tablet\r
Dyzole 30mg Tablet\r
Dzep M 5mg/10mg Tablet\r
Doin 20mg Soft Gelatin Capsule\r
Desobit M Tablet\r
Dpfor-M 500 Tablet ER\r
DavaIndia Ropinirole 1mg Tablet\r
DavaIndia Mycophenolate sodium 360mg Tablet\r
Drv MF 80mg/250mg Tablet\r
Doxocare Tablet\r
Dortiwin-M Tablet\r
Deni D 30mg/40mg Capsule SR\r
De Mol 50mg/325mg Tablet\r
Dolosaid TP 8mg/100mg/325mg Tablet\r
Dalgi 10 Tablet\r
Denituss D Syrup\r
Dabxiga 110mg Capsule\r
Deltaspas Plus 20mg/250mg Tablet\r
Dilidol Gel\r
Defcian 6mg Tablet\r
Defcor 6mg Tablet\r
Divazen 250mg Tablet\r
Descet 5mg Tablet\r
Diclonate Plus Tablet\r
Defsan 6 Tablet\r
Dasamyl 50mg Tablet\r
Decodryl Syrup\r
Dibiglim 2mg Tablet\r
Dolex P 100 mg/500 mg Tablet\r
Dycnac Plus 50mg/325mg Tablet\r
Diaglip M 5 mg/500 mg Tablet\r
Douse SP 50 mg/500 mg/15 mg Tablet\r
Decanan 50mg Injection\r
Deturyl DX Syrup\r
Donplz 5mg Tablet\r
Drotal-M Tablet\r
Domitin 1mg/ml Syrup\r
Dicdase P 50 mg/10 mg Tablet\r
Domax CZ Tablet\r
Dubnil 5mg Tablet\r
Daple  Gel\r
Denzole 0.5mg Tablet\r
Depotase Tablet\r
Dromin 80mg/250mg Tablet\r
Defahit 6mg Tablet\r
Desnem 5mg Tablet\r
Dexmedine Injection\r
Decabact 50mg Injection\r
Dipinal Tablet\r
Dolorest 37.5mg/325mg Tablet\r
Doxodox A 400mg/30mg Tablet\r
Defbig 6mg Tablet\r
Decamax 25mg Injection\r
Dortsil M Tablet\r
Damol-P 37.5mg/325mg Tablet\r
Deslart Tablet\r
Dimet G 2mg/500mg Tablet\r
Dealcet-MT Tablet\r
Discort 6mg Tablet\r
Duluta 20mg Tablet\r
Destres 0.25mg/3mg Tablet\r
Deflastar 6mg Tablet\r
Dulosys 20 Tablet\r
Diclonet-S Tablet\r
Doxiflav 200mg Tablet\r
Drought Plus 80mg/250mg Tablet\r
Dayrabe 20 Tablet\r
Duonim Plus Tablet\r
Dapbru 10mg Tablet\r
Dolasafe Injection\r
Dcort X 6mg Tablet\r
D Bio MR 250mg/50mg/325mg Tablet\r
Dimef 20mg/250mg Tablet\r
Dofyl 400mg Tablet\r
Dofec 50mg Tablet\r
Dizimust 4mg Tablet MD\r
DavaIndia Amlodipine 5mg Tablet\r
Dynatel Trio 40mg/5mg/12.5mg Tablet\r
Dapaway 10 Tablet\r
Daunorubitec Injection\r
Drotamet 80mg Tablet\r
Droxitch 25mg Tablet\r
Diso-P Tablet\r
Denmont-LC Tablet\r
Defneed 30 Tablet\r
Defrich 6mg Tablet\r
Domisave R 30mg/20mg Capsule\r
Decoden 50mg Injection\r
Dutadense Tablet\r
Diatin-M 500mg/20mg Tablet\r
Dicky Plus CX Tablet\r
Dolopax D Capsule\r
Dapayard 10mg Tablet\r
Defamore 6mg Tablet\r
D Star 100mg/325mg Tablet\r
Dicfast-GM Tablet\r
Dialoz 20mg Tablet\r
Devita 600000IU Injection\r
Deetor 0.5mg Tablet\r
Doxypyr F Tablet\r
Degrinta 120mg Injection\r
DQ 25mg Tablet\r
DavaIndia Ursodeoxycholic Acid 150mg Tablet\r
DavaIndia Desloratadine 5mg Tablet\r
Dexalife 8mg Injection\r
Didol Injection\r
Defwel 6mg Tablet\r
Dutatoz 0.5mg Tablet\r
Dromik-M Tablet\r
Dicoxib 90 Tablet\r
Dolzy XL 50mg/325mg Tablet\r
Danavish Metformin+Voglibose 500mg/0.3mg Tablet SR\r
Defzona 6mg Tablet\r
Dem 10mg Tablet\r
Decdak  St   0.5mg Tablet\r
Dexelex 100mg Injection\r
Donemax 5mg Tablet\r
Dopinex 25mg Capsule\r
Dicloric 50mg Tablet\r
Dolitol 75 SR Tablet\r
Drotil M 80mg/250mg Tablet\r
Dicipam 10mg Injection\r
Diazox MR 250 mg/50 mg/500 mg Tablet\r
Daytime 5mg Tablet\r
Dalcare-FM Tablet\r
Dyspas 80mg/250mg Tablet\r
Davatel CH 40mg/6.25mg Tablet\r
Dapamade 10mg Tablet\r
Drotel MF Tablet\r
Diarlop 2mg Capsule\r
Delaxin 50mg/10mg Tablet\r
Doxofast M 400mg/10mg Tablet\r
Dysma 400mg Tablet\r
Defnova 6 Tablet\r
Decolin 50mg Injection\r
Dualpain 75mg/50mg Tablet\r
Dotra 40mg Injection\r
DKS 50mg/10mg Tablet\r
Dincit M 5mg/10mg Tablet\r
Dodila NT 75mg/10mg/1500mcg Tablet\r
Daxinac Gel\r
Dramol 650 DT Tablet\r
Diofen 50 mg/500 mg/20 mg Tablet\r
Dromin M 80mg/250mg Tablet\r
Dom M.P.S. 10 mg/125 mg Tablet\r
Deflachek 6mg Tablet\r
Drozon 40mg Tablet\r
Dense 4mg Tablet\r
Dicloflam SP 50mg/10mg Tablet\r
Dygesic P 50mg/325mg/10mg Tablet\r
Diclo Pci 50mg/325mg Tablet\r
Defispas Oral Drops\r
D Lit M 5mg/10mg Tablet\r
Dapanid M 10mg/500mg Tablet\r
Daflora M 10mg/500mg Tablet\r
Docel 120mg Injection\r
D Flaz 6mg Tablet\r
Decofed DC Syrup\r
Diocalm Syrup\r
Dolfen-P 50mg/500mg Tablet\r
Dom PZ 10mg/40mg Tablet\r
Danar 100mg Capsule\r
Disefine Plus Syrup\r
Dasapan 50 Tablet\r
Dapaflozin 5mg Tablet\r
Deconate 50mg Injection\r
Deflobec 6mg Tablet\r
Dolinsta Tablet\r
Deflanil 6mg Tablet\r
Diazeco 10mg Tablet\r
Difex 50mg Tablet\r
Deficam 4mg Tablet\r
Dapanid 10mg Tablet\r
Dutypan O 40mg/10mg Tablet\r
Dincort 6mg Tablet\r
Detin 16mg Tablet\r
Dicomin 20 mg/500 mg Tablet\r
Dronicad 4mg Injection\r
Dompil Drop\r
Drovet M 80mg/250mg Tablet\r
Dolosig-LP Tablet\r
Depten AZ 0.25mg/20mg Tablet\r
Dynamet D 80mg/250mg Tablet\r
Decol 500mg Capsule\r
Danavir 600 Tablet\r
Dolotram 50mg Capsule\r
Dominol 10mg Tablet\r
Debura 300 mg/500 mg Tablet\r
Dolcet-AL Tablet\r
Drobel A 80mg/100mg Tablet\r
Delargy M 5mg/10mg Tablet\r
Dipara-P Tablet\r
Drobel-MF Tablet\r
Daxcold Tablet\r
Destal M 5mg/10mg Tablet\r
Doxinol-OD Tablet\r
Decatech 50 Injection\r
Domcip Tablet\r
Diaglip 5mg Tablet\r
Doxofon 400mg Tablet\r
Desloranid 5mg Tablet\r
Dozon DSR 30mg/20mg Tablet\r
Dicimol 50mg/500mg Tablet\r
Dexorin Tablet\r
Diclosin P 50mg/325mg Tablet\r
Dexirab D 30mg/20mg Capsule SR\r
Denizol 40mg Tablet\r
Dyzort 6mg Tablet\r
Depidra Capsule\r
Dia Pace 500mg Tablet\r
Diclojet 50mg/500mg Tablet\r
D Xanthin 400mg Tablet\r
Dutabact 0.5mg Tablet\r
Deminy 40mg Tablet\r
Donzil 10mg Tablet\r
Dicovel-SP Tablet\r
Dhyan Rab 20mg Tablet\r
Dexcoff Syrup\r
Dena-N 25mg Injection\r
Deltakort 40mg Injection\r
Deflick 6 Tablet\r
Dexsup Syrup\r
Dota DS 80mg Tablet\r
DavaIndia Letrozole 2.5mg Tablet\r
DavaIndia Etodolac 400mg Tablet\r
Deflawind 6mg Tablet\r
Domzen 10mg Tablet\r
Diapyrin 250 mg/250 mg/5 mg Tablet\r
Dulok 20mg Tablet\r
Durogest 200mg Capsule\r
Domed D 10mg/20mg Tablet\r
Defrab-D Capsule\r
Doximor 10mg/10mg Capsule\r
DavaIndia Baclofen 10mg Tablet\r
Doxip Tablet\r
Diso-SP Tablet\r
Diloxin-DS Tablet\r
Decolic U 10 mg/250 mg Tablet\r
Dyspeptic D Tablet\r
Dulozet 20mg Tablet\r
Doromic-M Tablet\r
Drag D 10mg/20mg Capsule\r
Dotavic-DS Tablet\r
Doxylam 20mg/20mg/5mg Tablet\r
Decifen P Tablet\r
D Cet 10mg Tablet\r
Derise 200 Injection\r
Diaten M 500mg/20mg Tablet\r
Doxylix F 10mg/10mg/2.5mg Tablet\r
Dikfast Tablet\r
Dorzoeye T Eye Drop\r
Deplox 20mg Tablet\r
Diclodol 50mg/500mg Tablet\r
Domlit 10mg Tablet MD\r
Dizorab D 30mg/20mg Capsule SR\r
Dizimax Tablet\r
D-Vel 30 Tablet\r
Doxyruth P 20mg/20mg Tablet\r
Drukof D Syrup\r
Drotaflam-A 80mg/100mg Tablet\r
Dam-Spas 20mg/200mg Tablet\r
Doff 200mg Tablet\r
Decanec 50mg Injection\r
Diaswich M 2 mg/500 mg Tablet\r
Ditorab IT 20mg/150mg Capsule\r
Doxomet 400 Tablet\r
Daptrox 10mg Tablet\r
Dapatimi 10mg Tablet\r
Drit-DS Tablet\r
Docomol 50mg/325mg Tablet\r
Disnim MR 100mg/500mg/2mg Tablet\r
D.D.Lam 0.25mg Tablet\r
Dexroid 4mg Injection\r
Diclopept 50 mg/10 mg Tablet\r
Drotacol 80mg Tablet\r
DavaIndia Methotrexate 7.5mg Tablet\r
DavaIndia Montelukast+Fexofenadine 10mg/120mg Tablet\r
Diclozit-SP Tablet\r
Dolsan-SP Tablet\r
Drofos M 80mg/250mg Tablet\r
Dpo 5mg Tablet\r
Desolite 0.05% Cream\r
Dolgen Spas Tablet\r
Diplena-M Tablet\r
Delkos 6 Tablet\r
Dicloss P Tablet\r
Deplam F 0.25mg/20mg Tablet\r
Doxygrap 400mg Tablet\r
Deflor 30mg Tablet\r
DavaIndia Diclofenac+Paracetamol 50mg/325mg Tablet\r
Dpzox 250mg/50mg/325mg Tablet\r
Daigud 10mg Tablet\r
Diafor M 80mg/500mg Tablet\r
Diclopil Plus 50 mg/500 mg Tablet\r
Doty MF 80mg/250mg Tablet\r
Diclotop 50mg/500mg Tablet\r
Droxyzine 10mg Tablet\r
D Fenac 50mg/500mg Tablet\r
Dymin P 10mg/10mg Tablet\r
Dikpact-MR Tablet\r
Dalvit MG 300mg/500mcg Tablet\r
Disorb M 50mg/500mg Tablet\r
D Azil 500mg Tablet\r
Dopablock Tablet\r
Dmag 80mg Tablet\r
Dapafor V 5mg/100mg Tablet\r
Dipnate-G Ointment\r
Dolsi 5mg Tablet\r
Diform 500mg Tablet\r
Dolonase 50 mg/10 mg Tablet\r
Diopar 650mg Tablet\r
Desolate M 5mg/10mg Tablet\r
Disowax Ear Drop\r
Doxyron DS 20mg/20mg/5mg Tablet\r
Doxylac P 10mg/10mg/2.5mg Tablet\r
DavaIndia Donepezil 5mg Tablet\r
Delma 6mg Tablet\r
Dribsil Capsule\r
Dolonip 20mg Tablet\r
Docal 10mg Tablet\r
Doxidel Plus 10mg/10mg/2.5mg Tablet\r
Dicllos Gel\r
Dapiza 10mg Tablet\r
De Rab 20mg Tablet\r
Dioset 4mg Tablet MD\r
Dinax P 50 mg/500 mg Tablet\r
Dompon P 20mg/500mg Tablet\r
Durastat 20mg Tablet\r
Doxopil-A Tablet\r
Doxebal 20mg Tablet\r
Defzed 6 Tablet\r
Decintas 30mg Injection\r
Dinsa Active Tablet\r
Diaglit 15 Tablet\r
Dogrel 150mg/75mg Tablet\r
Duragra 50mg Tablet\r
Doloqueen 100mg/500mg Tablet\r
Drobel 80mg Tablet\r
Domolol 0.25% Eye Drop\r
Ditorab 20mg Tablet\r
D Kuff Syrup\r
Disezol 40 Tablet\r
Docet 20mg Injection\r
Dazone 6mg Tablet\r
Deflist 6mg Tablet\r
Dilocus DX Syrup\r
Doravin 40mg Injection\r
Dytel 40 Tablet\r
Dexapan 40 Tablet\r
Dorotam-D Tablet\r
Dromit Tablet\r
Dovant 80 Tablet\r
Decode Tablet\r
Dylo Aqua 75mg Injection\r
Dyspan D SR Capsule\r
Diclomove Gel\r
Dizy 10 Tablet\r
Depent 40mg Tablet\r
Done 10mg/20mg Capsule\r
DavaIndia Metformin 500mg Tablet\r
Delaz 6mg Tablet\r
Drotmic 80mg/250mg Tablet\r
Dilsave 400mg Tablet\r
Duradol DP 10mg/325mg/37.5mg Tablet\r
Dicdol-SP Tablet\r
Duopure 75mg/10mg Tablet\r
Defizac 6mg Tablet\r
Delpoclam Oral Drops\r
Decitas 30 Injection\r
Dicfen 50 mg/500 mg Tablet\r
Diclosyn 50 mg/500 mg Tablet\r
Diclopot M R Tablet\r
Donset 4mg Tablet MD\r
Deflokem 12mg Tablet\r
Drovotas-M 80mg/100mg Tablet\r
Dozole D 30mg/20mg Tablet SR\r
DavaIndia Ursodeoxycholic 300mg Tablet\r
Dulotix 20mg Tablet\r
Diaztric A 25mg/10mg Tablet\r
Depazin M 10mg/500mg Tablet\r
Depored 4mg Tablet\r
Doxyfresh F Tablet\r
Deltron 2mg Tablet\r
Demo SP 50 mg/500 mg/10 mg Tablet\r
Defroy 6mg Tablet\r
Deezo 6mg Tablet\r
Dayglim M 1mg/500mg Tablet\r
Dipi AT 5mg/50mg Tablet\r
Diclozit-P Tablet\r
Dotstat F 10mg/160mg Tablet\r
Doxorid 400mg Tablet\r
Dikvin MR 250mg/50mg/325mg Tablet\r
Dpp Vil 50 Tablet\r
Doctopan 40 Tablet\r
Deflavin 6mg Tablet\r
Drobid-M Tablet\r
Depaconic 10mg Tablet\r
D-Code 6mg Tablet\r
Domz PP 30mg/40mg Capsule SR\r
Dapalive M 10mg/500mg Tablet\r
Depnon 10mg Tablet\r
Dutora M 80mg/250mg Tablet\r
Dexacee 4mg Tablet\r
Donex F Tablet\r
Dep 25mg Tablet\r
DavaIndia Gliclazide+Metformin 40mg/500mg Tablet\r
Dyclo Injection\r
Daxodent-K Dental Gel\r
Diurem 2.5mg Tablet\r
Drkuff 2 mg/2 mg Tablet\r
Doxytime-F Tablet\r
Decalcid 0.25mcg Tablet\r
Degarel 80mg Injection\r
Deizox 500mg/50mg/325mg Tablet\r
Devbone D 70mg/5600IU Tablet\r
Doetel 40mg Tablet\r
Dyslip 20mg Tablet\r
Daxispas Tablet\r
Dayclazide Total 60mg/15mg/500mg Tablet SR\r
Diase P 50mg/325mg Tablet\r
Dbro 2.5mg Tablet\r
Dexgen 6mg Tablet SR\r
Dilop 2mg Tablet\r
Drovit M 80mg/250mg Tablet\r
Dotavas M 80mg/250mg Tablet\r
Dolzin 10 Tablet\r
Difex-KP Tablet\r
Dazflam-SP Tablet\r
Defem 6mg Tablet\r
Drofed-DM Tablet\r
Dilomeg 75mg Tablet SR\r
Duzac 40mg Capsule\r
Delpodol P 325mg/37.5mg Tablet\r
Domocid 10 mg/20 mg Capsule\r
Deza 6mg Tablet\r
Dulopeace 30 Tablet\r
Dexonil 4mg Injection\r
Doxina Plus 10mg/10mg/2.5mg Tablet\r
Diazone MF 15mg/500mg Tablet\r
Dapameh 10mg Tablet\r
DavaIndia Valsartan 80mg Tablet\r
Doxofit M 400mg/10mg Tablet\r
Duragain Tablet\r
Dearloe Tablet\r
Diike 20mg/500mg Tablet\r
Dropain 80mg Tablet\r
Defdale 6mg Tablet\r
Descare 5mg Tablet\r
Dastron 4mg Tablet\r
Doktin-CP Syrup\r
Dronim MF 80mg/250mg Tablet\r
Danfix Tablet\r
Defzaria 6mg Tablet\r
Dotri-AZ Tablet\r
Dulopin 20mg Tablet\r
Divamont AL 10mg/5mg/200mg Tablet SR\r
Donetine 5 Tablet\r
Dapaglow 10 Tablet\r
Diflex 50 mg/750 mg Tablet\r
Dolentia P 50mg/500mg Tablet\r
Defco 6mg Tablet\r
Deeflam KP 50mg/500mg Tablet\r
Domsafe 5mg/5ml/500mg/5ml Suspension\r
Diclonij Spas Tablet\r
Diabastat 4 Tablet\r
Deyten OD 7.5mg Tablet\r
DavaIndia Spironolactone+Torasemide 50mg/20mg Tablet\r
Doel 650mg Tablet\r
Dipal F 20mg Tablet\r
Domzest P 10mg/325mg Tablet\r
Drogard DM 80mg/250mg Tablet\r
Dutexol 20mg Tablet\r
Daxipam 0.25 Tablet\r
Diabeset PM 2mg/500mg/15mg Tablet\r
Dephen 6mg Tablet\r
Duliva 20mg Capsule DR\r
Dpz Tablet\r
Decofed M Tablet\r
Defwell 6mg Tablet\r
Dopmin 200mg Injection\r
Diknimol-SP Tablet\r
Drominac Tablet\r
Dashi 50 Tablet\r
Dasashil 100mg Tablet\r
Douxpan 40 Tablet\r
Degrain 10mg/325mg Tablet\r
Dolmol Tablet\r
Dolonol Tablet\r
Dicoliv S 50 mg/10 mg Tablet\r
Decicort 4mg Injection\r
Dilcare 30mg Tablet\r
Declon 50mg Injection\r
Diclopara 50mg/500mg Tablet\r
Dutride-T Capsule SR\r
Devona Plus 50mg/325mg Tablet\r
Difarnac-SP Tablet\r
Deecort 6mg Tablet\r
Dexsar Syrup\r
Danavish Atorvastatin+Clopidogrel 20mg/75mg Capsule\r
Dolopee Tablet\r
Dranzen D 50mg/10mg Tablet\r
Duxet M 20mg/1.5mg Capsule\r
Dutova 400mg Tablet SR\r
Donogen 50mg Capsule\r
Doxyglin Tablet\r
Diwot-S 50mg/15mg Tablet\r
Dorin 80mg Tablet\r
Doxifol Plus 10mg/10mg/1.5mg Tablet\r
Dapadel M 10mg/500mg Tablet\r
Dicamol-P Tablet\r
D-Flash Soft Gelatin Capsule\r
Dizide Tablet\r
Drusa  180 Tablet\r
Dyrect DP 50 mg/500 mg Tablet\r
Duxocin 10mg Injection\r
Dicosa Tablet\r
Deﬂazmax 30mg Tablet\r
Dgcort 6mg Tablet\r
Dikol P Tablet\r
Diclosaid-MR Tablet\r
Deflink 6mg Tablet\r
Daz D 50mg/10mg Tablet\r
Diclonist SP 50mg/325mg/10mg Tablet\r
Defvil 6 Tablet\r
Dicliv SP 100mg/325mg/15mg Tablet\r
Doxosafe 400mg Tablet\r
Dozole 10mg/20mg Tablet\r
D Core 6mg Tablet\r
Drotace 80mg/100mg Tablet\r
Debrox Syrup\r
Doxilock Tablet\r
Dcypo T Syrup\r
DavaIndia Febuxostat 40mg Tablet\r
Dalevo-M Tablet\r
Dorinta 20mg Injection\r
Dapasug 10 Tablet\r
Dexapin C Eye Drop\r
Domfast CZ 15 mg/20 mg Tablet\r
Desvencad OD 100mg Tablet\r
Doloket 0.5% Eye Drop\r
Dolout P 325 mg/37.5 mg Tablet\r
Diclosaid P 50mg/325mg Tablet\r
Domet 10mg Tablet\r
D Dec Plus 50mg/325mg Tablet\r
Dubfree Tablet\r
Dice P 50mg/325mg Tablet\r
Dailyrab D 30mg/20mg Capsule SR\r
Dapagear 10 Tablet\r
Dicnos-MR Tablet\r
Doria-F Tablet\r
Deflax 6mg Syrup\r
Doxylong Tablet\r
Domcee 15mg/20mg Tablet\r
Defodil 6mg Tablet\r
Donjil 5mg Tablet\r
Dezole D 10 mg/20 mg Capsule\r
Doxyfresh 10mg/10mg Tablet\r
Dronam Tablet\r
D CD 500mg/25mg/5mg Tablet\r
Denoxin 20 Tablet\r
Dexaspan 4mg Injection\r
Dolosal 100mg Injection\r
Drokez M 80mg/250mg Tablet\r
Dirin M 80mg/250mg Tablet\r
Diligo 20 Tablet\r
Dothkind 30mg/20mg Capsule SR\r
Dismol DP 10 mg/325 mg/37.5 mg Tablet\r
Doset Plus 10mg/500mg Tablet\r
Drmet Forte G2 Tablet SR\r
Dronik MF 80mg/250mg Tablet\r
D Nipa 100mg/500mg Tablet\r
DavaIndia Atorvastatin+Clopidogrel 10mg/75mg Capsule\r
Droten MF 80mg/250mg Tablet\r
Defoo 6mg Tablet\r
Diflox TZ 50mg/2mg Tablet\r
Dimide-S Tablet\r
Dexcare Syrup\r
Drolink-DM Tablet\r
Dotclop 75mg Tablet\r
Divamont L 5mg/10mg Tablet\r
Dicloedge Plus 50mg/325mg Tablet\r
Delofine Injection\r
D P M 10mg Tablet\r
Diclonij KP 50 mg/500 mg Tablet\r
Denzacort Tablet\r
Dinmol SP 50mg/325mg/15mg Tablet\r
Diclosun 50mg/250mg Tablet\r
Defsu 6mg Syrup\r
Dyonest-P Tablet\r
Diclogen-M Tablet\r
Drtmlo BD Eye Drop\r
Drotospas 80mg Tablet\r
Dalicid A Suspension\r
Decolone 50mg Injection\r
Ducain 25mg Capsule\r
Decarise 50mg Injection\r
Dumax 20mg Tablet\r
Diznor Plus 20mg/40mg Tablet\r
Diclomore SP Tablet\r
Denzocort 30mg Tablet\r
Doxfree 400mg Tablet\r
Dopaglan 200mg Injection\r
Diclosun Aqua Injection\r
Dumore 30mg Capsule\r
Dalzort 6mg Tablet\r
Diclocalm-SP Tablet\r
DI Plus 300mg/10mg Tablet\r
Defidrot A 80mg/100mg Tablet\r
Dapadozin 10mg Tablet\r
Dipiglo 10mg Tablet\r
Dofyll AM 400mg/30mg Tablet\r
Decita Injection\r
Drotagut M 80mg/250mg Tablet\r
Diclopal 50 mg/500 mg Tablet\r
Diflam Dental Gel\r
Diclomax 25mg/ml Injection\r
D-Nova Topical Gel\r
Dardnil 100mg Tablet\r
Dcg Max -SR 75 Tablet\r
Daczin 200mg Injection\r
Diclocure S Tablet\r
Dic Top Gel\r
Dicmin 40mg/500mg Tablet\r
Daztrex 25 Tablet\r
Deb M 80 mg/500 mg Tablet\r
Drospy Tablet\r
Dormin 5mg Capsule\r
Dlen 10mg Tablet\r
Diclocin SP 50mg/325mg/10mg Tablet\r
Diclon SP 50mg/325mg/10mg Tablet\r
Defalen 6mg Tablet\r
Drbudef 6/200 Capsule\r
Diclodiva-MR Tablet\r
Dexamaxx 0.5mg Tablet\r
Diclofed-SP Tablet\r
Difula 6mg Tablet\r
D Cin Eye Drop\r
Diclodyne 1% Gel\r
Dole DM 10mg/40mg Tablet\r
Deemax SP Tablet\r
Dafcor 6mg Tablet\r
Defsent 6mg Tablet\r
Dazmont F 10mg/120mg Tablet\r
Doxiscan-OD Tablet\r
Dacia 150mg Tablet\r
DavaIndia Valsartan+Hydrochlorothiazide 80mg/12.5mg Tablet\r
Defagood 6mg Tablet\r
Defispas CD 2.5mg/5mg/10mg Tablet\r
Dapadock 10mg Tablet\r
Daxipar 650 Tablet\r
Dilcardia 90mg Tablet SR\r
Dizepax M Tablet\r
Delpodol Tablet\r
Dolinsta P Tablet\r
Dyspan 40 Tablet\r
Deecee AD 120mg Syrup\r
Dentop-K Dental Gel\r
Do 75mg Injection\r
Duraton Syrup\r
Dicsun S 50mg/10mg Tablet\r
Dovion 4mg Tablet MD\r
Defat 20mg Tablet\r
Diopar 1000mg Infusion\r
Defheal 6 Tablet\r
DavaIndia Isosorbide Mononitrate 60mg Tablet ER\r
Dasafav 50 Tablet\r
Doxysag 400 Tablet\r
Drosit 80mg Tablet\r
Dventodep 100mg Tablet XR\r
Desthama 6 Tablet\r
Depen-M Tablet\r
Dottrip 10mg Tablet\r
Densaid-QA 50mg Tablet\r
Diclomax SP Tablet\r
Dipot MR 250mg/50mg/325mg Tablet\r
Dicloliv Plus Tablet\r
Dano 50mg Tablet\r
Diclovet 25mg Injection\r
Domar OX Suspension\r
Dexirab 20mg Tablet\r
Declan-S Tablet\r
Densimax Tablet\r
Defjacort 6mg Tablet\r
Demol S 50mg/10mg Tablet\r
Dilam 30mg Tablet\r
Doxbest MT 400mg/10mg Tablet\r
Doreye Eye Drop\r
Dubrid 5mg Tablet\r
Dapend 10 Tablet\r
Detrim 80 mg/250 mg Tablet\r
Diclotas 1.16% Gel\r
Dexace 5mg Tablet\r
Decapic 50mg Injection\r
Droty 80mg Tablet\r
Dolomec DP 25mg Injection\r
Dynacard 100mg Tablet\r
Dopamed 200mg Injection\r
Dolospan DP 10mg/325mg/37.5mg Tablet\r
Dee Plus 50mg/500mg Tablet\r
Dbf 10mg/10mg/2.5mg Tablet\r
DavaIndia Nebivolol+Hydrochlorothiazide 5mg/12.5mg Tablet\r
Disecof Syrup\r
Dubstat Tablet\r
Decofen Tablet\r
Dexzin BR Syrup\r
Dotix M 80mg/250mg Tablet\r
Doxicon 10mg/10mg/2.5mg Tablet\r
Degalyn 120 Injection\r
Dorclick SP 50mg/10mg Tablet\r
Delspa Oral Drops\r
Diclon AQ 75mg Injection\r
Dapamade M 10mg/500mg Tablet\r
Drivmont F 10mg/120mg Tablet\r
Dovant-MF Tablet\r
Ducara 6mg Tablet\r
Deucof Syrup\r
Dalid P 100mg/325mg Tablet\r
Diclocin P 50mg/325mg Tablet\r
Dronate 200mg Tablet\r
Dayone DM 10mg/20mg Tablet\r
D gesic 75mg Injection\r
Deponyx Tablet\r
Dimol P 50mg/325mg Tablet\r
Dafli 6mg Tablet\r
Drotac-MF Tablet\r
Defgain 6mg Tablet\r
Docomo-MR Tablet\r
Dian 50 Tablet\r
Drivmont L 5mg/10mg Tablet\r
Dinofen S Tablet\r
Drlipid 40mg Tablet\r
Dobusol 250mg Injection\r
D Mef 80mg/250mg Tablet\r
Defloset 6mg Tablet\r
Depomax 1000mg Injection\r
Deflets Tablet\r
DavaIndia Betahistine 24mg Tablet\r
Davacox P 60mg/325mg Tablet\r
Dolonice 25mg Injection\r
Dehale-OM Nasal Drops\r
Dindevan 50mg Tablet\r
Dizocuf-D Syrup Mixed Fruit Sugar Free\r
Drotacid M Tablet\r
Deflanet 6 Tablet\r
D-Cox-DR Syrup\r
Deltacold Tablet\r
Diclosaid PM 50mg/325mg/500mg Tablet\r
Dicloly-SP Tablet\r
Dextral Syrup\r
Dofuse 50mg Injection\r
Delpomont-L Tablet\r
Domidon 10mg Tablet\r
Dispar NP 100 mg/500 mg Tablet\r
Doxobrex M 400mg/10mg Tablet\r
Dolopir MD Tablet\r
Dipkem S 50mg/10mg Tablet\r
Demucate-T Tablet\r
DavaIndia Paracetamol 500mg Tablet\r
Diclofar P Tablet\r
Dexiv Syrup\r
Drotac 80mg/250mg Tablet\r
Dutastay 0.5mg Tablet\r
Drexel M 80mg/250mg Tablet\r
Diovog M 500mg/0.3mg Tablet\r
Donz 5mg Tablet\r
Dicofenac Injection\r
Doloroff 50mg Tablet\r
Diplonim P 100mg/350mg Tablet\r
Diclop 50mg/500mg Tablet\r
Dixdi M 10mg/120mg Tablet\r
Diczen SP 50mg/325mg/10mg Tablet\r
Dxcof DM Syrup\r
Defdil 30mg Tablet\r
Decor 50 Injection\r
Defcade 6 Tablet\r
Dolsten 500mg Tablet\r
Dapadozin M 10mg/500mg Tablet\r
Dasamed 100mg Tablet\r
Denim P Juicy 100 mg/500 mg Tablet\r
De Panto 40mg Tablet\r
Defjohn 6 Tablet\r
Deltagesic 50mg/500mg Tablet\r
Dixi M 2mg/500mg Tablet\r
Dolosun Tablet\r
Drofos 80mg Tablet\r
Dizapear D Syrup\r
Dolocel SP 50mg/10mg Tablet\r
Dilevocet 5mg Tablet\r
Drospas M 80mg/250mg Tablet\r
Decadrin 50mg Injection\r
Drotapen-M Tablet\r
Duloxium Capsule\r
Dolute SP 50mg/325mg/10mg Tablet\r
Dexia Drop\r
Durox-P 8mg/500mg Tablet\r
Defladal Tablet\r
Duloviz 20mg Tablet\r
Dofen-DV Tablet\r
Dulovib 30mg Tablet\r
Deflapex 6 Tablet\r
Duwell 20mg Tablet\r
Dialoz D 10mg/20mg Capsule SR\r
Delpizin 5mg Tablet\r
Dizziton 4 Orally Disintegrating Tablet\r
Dentanac P Tablet\r
Delgrel 75mg Tablet\r
Drlipid FB Tablet\r
Dexacore 4mg Injection\r
Duet Act 2mg/500mg Tablet SR\r
Detrab 20 Tablet\r
Dru Fast Injection\r
Depomax S 40mg Injection\r
Dalevo 10mg Tablet\r
Drots MF 80mg/250mg Tablet\r
Doxolyte AX 400mg/30mg Tablet\r
Deonac P 50mg/325mg Tablet\r
Depout CH 12.5mg/5mg Tablet\r
Diachek 5mg Tablet\r
Drupan D 10 mg/20 mg Tablet\r
Dicloact 50mg Tablet\r
Doms Capsule\r
Domocid-PX Capsule SR\r
Dizepax 2.5 mg/20 mg Tablet\r
Drota V 40mg Injection\r
Diclo PM Tablet\r
Drotaflex 80mg Tablet\r
Domact-P Tablet\r
Diclozor-SP Tablet\r
Dulocap 20 Tablet\r
Dufu 6mg Tablet\r
Decofact 50mg Injection\r
Dopsy Plus Tablet\r
Digic Suspension\r
Daff 6mg Tablet\r
Diclocalm-P Tablet\r
Danzox 100mg Capsule\r
Dialgin Gel\r
Dotar 10mg/10mg/2.5mg Tablet\r
Dromod MF 80mg/250mg Tablet\r
Dizep T 10mg/1mg Tablet\r
Dentosmith Toothpaste\r
Dorzina T Eye Drop\r
Defispas 10mg/250mg Tablet\r
Decovil-P Tablet\r
Drojeen-Plus Tablet\r
Drivcart 6mg Tablet\r
Defto 6mg Tablet\r
Destab C 50mg/0.5mg Tablet\r
Domicid 10 mg/20 mg Capsule\r
Domisec 10 mg/20 mg Capsule\r
Delpodine M Suspension\r
Domtop 10mg Tablet\r
Decdol 25mg Injection\r
Diamig 50mg Tablet\r
D Kot 6mg Tablet\r
Dawnpain SP 50mg/10mg Tablet\r
Dorcold Fast Tablet\r
DavaIndia Topiramate 25mg Tablet\r
Diclom-SP Tablet\r
Devrin 40mg Injection\r
Diplena-T Tablet\r
Dicomol S 50mg/10mg Tablet\r
Dixheal Gel\r
Daytuss-DX Syrup Sugar Free\r
Danavish Atorvastatin 40mg Tablet\r
Dilfit F 145mg/10mg Tablet\r
Duke Soft Gelatin Capsule\r
Decamycin 4mg Injection\r
Deugest 200mg Tablet\r
Dinova 250mg Tablet\r
Dezrol La 2mg Capsule ER\r
Divapan 40mg Tablet\r
Drive MF 80mg/250mg Tablet\r
Defzim 6mg Tablet\r
Doxywish Plus 10mg/10mg/2.5mg Tablet\r
Dorclick Plus 50mg/325mg/10mg Tablet\r
Drolife-MF Tablet\r
Dicsam-SP Tablet\r
Diczoc-MR Tablet\r
DF-Cot 6 Tablet\r
Dexoin Syrup\r
Doulcet-M Tablet\r
Deflomed 6 Tablet\r
Duramef-M Tablet\r
Depnac-SP Tablet\r
Dolopac SP 50 mg/10 mg Tablet\r
Dubace Tablet\r
Dompit Drop\r
Defen-MRK Tablet\r
Delpocal-DH Tablet\r
Dietcyp Syrup\r
Dexokan Syrup\r
Dicsan P 50mg/500mg Tablet\r
Dazdom Junior 15mg Tablet\r
Decabid 50mg Injection\r
Deffin 6mg Tablet\r
Diclocin AQ Injection\r
Drofeal DM Tablet\r
Daffocyp Syrup\r
Dactinoget 0.5mg Injection\r
Decsir 50mg/10mg Tablet\r
Doxcouf Syrup\r
DavaIndia Atenolol 25mg Tablet\r
Drolik Tablet\r
DavaIndia S-Amlodipine+Hydrochlorothiazide 2.5mg/12.5mg Tablet\r
Dexcort 6mg Tablet\r
Doxti OD Tablet\r
DR Met GB 5mg/500mg Tablet\r
Drotawind M 80mg/250mg Tablet\r
Dapactz MF 10mg/500mg Tablet\r
Debijohn 110mg Tablet\r
Dapaclan M 1000 Tablet SR\r
D Pain TC Capsule\r
Dyciflex-GM Tablet\r
Dronom-M 80mg/250mg Tablet\r
Delave 6mg Tablet\r
Dezaflo 6mg Tablet\r
Deflasil 6mg Tablet\r
D Glim M 2mg/500mg Tablet\r
DavaIndia Telmisartan+Hydrochlorothiazide 80mg/12.5mg Tablet\r
Dazline 50mg Tablet\r
Depflume 0.5mg/10mg Tablet\r
Dsc-SP Tablet\r
Dolozin 50 mg/2 mg Tablet\r
Dipmol P Tablet\r
Dolosec Tablet\r
Dualscan SP 50mg/325mg/15mg Tablet\r
Demef P Syrup\r
Dyamide 20 Tablet\r
Damol 100mg Tablet SR\r
D Act 6mg Tablet\r
Deflacan 6mg Tablet\r
Daibimet GP 1 Tablet\r
Diclonic 75mg Tablet\r
Dapanef 10mg Tablet\r
Digipan D 30mg/40mg Capsule SR\r
Diplol 650mg Tablet\r
Dipform Cream\r
Dizithro 500mg Tablet\r
Doximin 10mg/10mg Tablet\r
Dortel D 10mg/20mg Tablet\r
Dimpar 20mg/500mg Tablet\r
Dekadin 8mg Injection\r
Duramet 25mg Injection\r
D Park 2mg Tablet\r
Dolgest 200 Soft Gelatin Capsule\r
Durab D 30mg/20mg Capsule SR\r
Drotol DS 80mg Tablet\r
Denexy 4MD Tablet\r
Dysel SP 50mg/325mg/15mg Tablet\r
Dezakort 6 Tablet\r
Doxilink 10mg/10mg/2.5mg Tablet\r
Dia MF 1000mg Tablet\r
Dithrocin 500 Tablet\r
Defnic 6mg Tablet\r
Dilrab 20mg Capsule\r
Defril 6mg Tablet\r
Drotamas M 80mg/250mg Tablet\r
D-Bose MP 375 Tablet\r
Depsodep 25 mg/10 mg Tablet\r
Dicloross 50 mg/500 mg Tablet\r
Dompital 10mg Tablet\r
Defrado 6 Tablet\r
Durt 6mg Tablet\r
Datron 4mg Tablet\r
Dulonixo 20mg Tablet\r
Decadue 50mg Injection\r
Domy Plus 10mg/325mg Tablet\r
Dizarab D 30mg/20mg Capsule SR\r
Drfexo 180mg Tablet\r
Defap 6mg Tablet\r
Dexford 4mg Tablet\r
Drotenox MA 80mg/250mg Tablet\r
Deflato 6 Tablet\r
Durifax D 0.4mg/0.5mg Tablet\r
Docabolin 50mg Injection\r
Doxomac M 400mg/10mg Tablet\r
Disalv Tablet\r
Denac P 50mg/325mg Tablet\r
Dicmak SP 50mg/325mg/10mg Tablet\r
D P Lol 5mg Tablet\r
Drotwan 80mg Tablet\r
Droto Best 80mg/250mg Tablet\r
Defcinaz 6 Tablet\r
Dazspas-DM Tablet\r
Domep 20mg Capsule\r
Dufly 30mg Tablet\r
Dextroz Syrup\r
Dispasm D Tablet\r
Doxe P 25mg Capsule\r
Dilfit A 10mg/75mg Tablet\r
Domitin C 15 mg/20 mg Capsule\r
Depik 25mg Tablet\r
Defley 6mg Tablet\r
Diocid 20mg Capsule\r
Dorafit 80mg Tablet\r
Delfina Plus 50mg/500mg Tablet\r
Dompimol Suspension\r
Doxycare 10mg/10mg Tablet\r
Dura-NT Tablet\r
Dgesic P 50mg/325mg Tablet\r
Dubnor 5mg Tablet\r
Desorid 5mg Tablet\r
Depeo M 80mg Injection\r
Defroid 6mg Tablet\r
Dozare M 5mg/10mg Tablet\r
Declone Injection\r
Delom-D Capsule\r
Dropic M 80mg/250mg Tablet\r
Dfn Injection\r
Darix Syrup\r
DU Knib 250mg Tablet\r
Diclonac 25mg/ml Injection\r
Dysvon 10mg Tablet\r
Dolopac 50 mg/500 mg Tablet\r
Doxyden 10mg/10mg Tablet\r
Doxomin 400mg Tablet\r
Drotsar M 80mg/250mg Tablet\r
Dpanta 40mg Tablet\r
Dclonac-S Tablet\r
Dazdolac 400mg Tablet\r
DNZ 200 Capsule\r
DavaIndia Glipizide 5mg Tablet\r
Doxicar 25mg Tablet\r
Dextake D 30mg/20mg Capsule SR\r
Dosic 10mg/10mg/2.5mg Tablet\r
Defna 6 Tablet\r
Depcort 6mg Tablet\r
Doloswin 650mg Tablet\r
Dexaban DM Syrup\r
Dopay 5 Tablet\r
Dystonil 2mg Tablet\r
Dicloneed A Tablet\r
Difenic 0.1% Eye Drop\r
Delnim-SP Tablet\r
Dmbest 500mg Tablet SR\r
Dolozak Tablet\r
Dicdic-P Tablet\r
Defaus 6mg Tablet\r
Defilaz 6mg Tablet\r
Dragazole 40 Tablet\r
Diknez S 50mg/10mg Tablet\r
Duradol 100mg Injection\r
Defzest 6mg Tablet\r
Drazole D 30mg/40mg Capsule SR\r
Dezar 6mg Tablet\r
Dulomax 20mg Tablet\r
Diclozed 75mg Injection\r
Docecad 120mg Injection\r
Defuze 6 Tablet\r
Dotabit M 80mg/250mg Tablet\r
Dexapar 4mg Injection\r
Dase D 50mg/10mg Tablet\r
Dortsil 80mg Tablet\r
Defmark 6mg Tablet\r
Dutalix 0.5mg Tablet\r
Dezdin Tablet\r
Dilobin-SP Tablet\r
Domizol 10mg/10mg Tablet\r
Dikloflame Injection\r
Droten 40mg Injection\r
Dexadrops 0.1% Eye/Ear Drops\r
Decza 6 Tablet\r
D-Clob 10 Tablet\r
Dotacid 80mg Tablet\r
Doxowind 400mg Tablet\r
Desstar 50mg Tablet XR\r
Dabanex 110mg Capsule\r
D-Joint 500mg/50mg/50mg Capsule\r
Dexkof Syrup\r
Dia Pace G 1mg/500mg Tablet\r
Dorzone-T Eye Drop\r
DE Conbol 25mg Injection\r
Drotel DS Tablet\r
Difend S 50 mg/10 mg Tablet\r
Daynic 200 Capsule\r
Diclec P 50mg/325mg Tablet\r
Dinopain 100mg Tablet SR\r
Davcort 6mg Tablet\r
Daclo P 50mg/325mg Tablet\r
Dualscan Max 50mg/400mg Tablet\r
DM Rab 30mg/20mg Capsule SR\r
Dolwell T 37.5mg/325mg Tablet\r
Dakmol SP 50mg/325mg/15mg Tablet\r
Dimolin 50mg/500mg Tablet\r
Dase DP Tablet\r
Diclomex 10mg/250mg Tablet\r
Dufacain Syrup\r
Domiron R 10mg/150mg Tablet\r
Drosym 80mg/250mg Tablet\r
DLR 6 Tablet\r
Divapam Lite 0.25mg/10mg Tablet\r
Doxytime 10mg/10mg/2.5mg Tablet\r
Debiganto 110mg Tablet\r
Dolofort 50mg Injection\r
Deca Ranbisolone 50mg Injection\r
Decdron 25mg Injection\r
Dologaba 300mg Tablet\r
Duric 40 Tablet\r
Deemo 40mg Injection\r
Doloscan 50mg Tablet\r
Dorit M 80mg/250mg Tablet\r
Dslog K 50mg/325mg Tablet\r
Drotna-M Tablet\r
Dorclan-M Tablet\r
Domipan 40mg Tablet\r
Dulozep 1 Tablet\r
Dayclazide-XR Mex 60 Tablet\r
Depnsaid SP 50 mg/500 mg/10 mg Tablet\r
Duovir EP 150 mg/300 mg Tablet\r
Darvocet 650 mg/65 mg Tablet\r
Dibetin Tablet\r
Dexarain 4mg Injection\r
Doxyrid-B 6 Tablet\r
Dynac 50mg Tablet\r
Difin Plus 50mg/500mg Tablet\r
Donice 5mg Tablet\r
Dilobin Injection\r
Dorzin 15mg/20mg Tablet\r
Dipara CZ 250mg/50mg/325mg Tablet\r
Delvax 6 Tablet\r
Deflomat 6 Tablet\r
Diclotar SP Tablet\r
Defzy 6 Tablet\r
Diclocan-P Tablet\r
Defriq 6 Tablet\r
Dodipan D 30mg/40mg Capsule SR\r
Delmee C 40mg/12.5mg Tablet\r
Duloxmine 30mg Tablet\r
Demo P 50 mg/500 mg Tablet\r
Decline 25mg Injection\r
Dutaxel 260mg Injection\r
Dolonim 50mg Syrup\r
Duopen 250mg/250mg Tablet\r
Diclodase Tablet\r
Deltaspas DM 80mg/250mg Tablet\r
Dutosil 8mg/0.5mg Tablet\r
DavaIndia Atenolol+Losartan 50mg/50mg Tablet\r
Dextcof C Syrup\r
Dova F 10mg/10mg/2.5mg Tablet\r
Doran Spas 10 mg/15 mg Tablet\r
Decolset Tablet\r
Doxofly M 400mg/10mg Tablet\r
Decavolin 50mg Injection\r
Deflasar 6 Tablet\r
Dinsa Activ Total Tablet\r
Dasakast 70mg Tablet\r
Deflariv 6mg Tablet\r
Duospan 20mg/50mg Tablet\r
Decongin Tablet\r
Dipse 50 mg/325 mg/10 mg Tablet\r
D F Plus  Tablet\r
Dilace 5mg Tablet\r
Doxulip 20mg Injection\r
Diavobet Ointment\r
Duzest 20mg Tablet\r
Dovee 40mg Tablet\r
Dukinase 50000IU Injection\r
Doxbest 400mg Tablet SR\r
Dotov M 80mg/250mg Tablet\r
Dorimon 80mg/500mg Tablet\r
Dol 3A 50mg/10mg Tablet\r
Deflasym 6mg Tablet\r
Depcold CZ Tablet\r
Domacare 10mg Tablet\r
Diclolive SP 50mg/325mg/10mg Tablet\r
Delonate 50mg Injection\r
Detz 6 Tablet\r
Dragest 500mg Injection\r
Dethro 250mg Tablet\r
Dalcydine Syrup\r
Dartac 75mg Injection\r
Defrent 6mg Tablet\r
Dapaxel 10mg Tablet\r
Dapamight M 10mg/1000mg Tablet\r
Drotanicm 80 mg/250 mg Tablet\r
Drupen 40mg Tablet\r
Delnim-P 100mg/500mg Tablet\r
Dompet 10mg Tablet\r
Diabezide M 80mg/500mg Tablet\r
Dotov 80mg Tablet\r
Dosin-CP Syrup\r
Dilotra SP 50mg/325mg/10mg Tablet\r
Drolance-M Tablet\r
Doc Cort 6mg Syrup\r
Dopanis 40mg Injection\r
DavaIndia Ondansetron 4mg Tablet\r
Deflocas 6mg Tablet\r
Dextake 20mg Tablet\r
Dutros 0.5 Tablet\r
Dalcold Forte Tablet\r
Decador 50 Injection\r
Decavillin 50mg Injection\r
Deczuba 50mg Injection\r
Drupan 40mg Tablet\r
Domzen OD 10 mg/20 mg Capsule\r
Dilovent Plus Tablet\r
Dior-PG 2 Tablet\r
Diconac 0.1% Eye Drop\r
Dulotop 30mg Tablet\r
Dicloplus CZ Tablet\r
Dictum 50mg/100mg/500mg Tablet\r
Duraspas 80mg Tablet\r
Diknimol-P Tablet\r
Dicnox-P Tablet\r
Deftor 6mg Tablet\r
DavaIndia Doxofylline 400mg Tablet\r
D-Cortinov 6 Tablet\r
Domirab D 30mg/20mg Capsule SR\r
Dabimend 110 Capsule\r
Dorty P 75mg/10mg Tablet\r
DD Eye Drop\r
Dismol P 500 mg/50 mg Injection\r
Domli-CZ Tablet\r
Dilofen S 50 mg/500 mg/15 mg Tablet\r
Depcon Tablet\r
Domaspas Tablet\r
Domit-P 10mg/325mg Tablet\r
Difzol-SP Tablet\r
Deflorg 6mg Tablet\r
Divitrop F 6mcg/9mcg Inhaler\r
Diroz Gold 75mg/20mg/75mg Tablet\r
Dexiva Syrup\r
Doloron 50mg Tablet\r
Doxifar Plus 10mg/10mg/2.5mg Tablet\r
Docshil 120mg Injection\r
Dimol SP 50mg/325mg/15mg Tablet\r
Doxilacure PF Tablet\r
DavaIndia Indapamide 2.5mg Tablet\r
Dubalta 60mg Tablet\r
Drofine-DS Tablet\r
Dexanil-H Tablet\r
Dronal 10mg Tablet\r
Drotibest M 80mg/250mg Tablet\r
Drolate A 80mg/100mg Tablet\r
Daorid M 5mg/500mg Tablet\r
Dulcen 40 Tablet\r
Doxutec 50mg Injection\r
Dolowin Old Tablet\r
Detek 20mg Tablet\r
Daunocin 20mg Injection\r
Dorolon 25mg Injection\r
Dicnacx SP Tablet\r
Decotram PD Tablet\r
Digip Oral Drops\r
Diabnil 5mg Tablet\r
Divcet M 5mg/10mg Tablet\r
Difisal 50mg Tablet\r
Devom 20mg/20mg/5mg Tablet\r
Decalife 50mg Injection\r
Dicsip-SP Tablet\r
DavaIndia S-Amlodipine 2.5mg Tablet\r
Defzen 6 Tablet\r
Dexocin 500 Tablet\r
Dorman P 80mg/250mg Tablet\r
Depisal-A Tablet\r
Dexapan D 30mg/40mg Capsule SR\r
Dilatine Eye Drop\r
Drotanic Injection\r
Dyl D Tablet\r
Dotburg M 80mg/250mg Tablet\r
Dicla M 80mg/500mg Tablet\r
Diabezide 60mg Tablet\r
Diacor 80mg Tablet\r
Dronaspas Tablet\r
Domlet 4mg Tablet\r
Diamin M 2mg/500mg Tablet\r
Difsoon SP 50mg/325mg/10mg Tablet\r
Drotacol M 80mg/250mg Tablet\r
Dotariv 20mg Injection\r
Dustel 0.5mg Tablet\r
Diabecure M 80mg/500mg Tablet\r
Duratuf 50mg Injection\r
DF Plus 50 mg/500 mg Tablet\r
Dicure M 80mg/500mg Tablet\r
Dilovin-S Tablet\r
Dipac Plus 50mg/325mg Tablet\r
Defral 6mg Tablet\r
Dompara-O Capsule\r
Dbgron 150 Capsule\r
Drose AC 75mg/10mg/75mg Capsule\r
DZ CD 90mg Capsule\r
Dolclox SP 50mg/325mg/10mg Tablet\r
Diclini Gel\r
Dee Topical Gel\r
Dustam 0.4mg/0.5mg Tablet\r
Dompa 40mg Tablet\r
Drosone Injection\r
D Vaks Ear Drop\r
Defofast 6 Tablet\r
Damiron OD 60mg Tablet\r
Demol P 50mg/325mg Tablet\r
Daxicort 6 Tablet\r
Drolate M 80mg/250mg Tablet\r
Duloxyl 40mg Capsule\r
Dolotrol 50mg Tablet\r
Dolowin T 50mg/500mg Tablet\r
Dicbloc-S Tablet\r
Doromex 20mg Injection\r
Decyp P Drop\r
Dicorest 50mg/10mg Tablet\r
Deltel H 40mg/12.5mg Tablet\r
Dolocalm Forte 50mg/500mg Tablet\r
Doxiba 100mg Syrup\r
Denzole-E Tablet\r
Detra P 500 mg/37.5 mg Tablet\r
Diaob M 80 mg/500 mg Tablet\r
Dazolam 0.25mg Tablet\r
Domat 10mg Tablet\r
Digo 80mg Tablet\r
Definal 6mg Tablet\r
Dilof-SP Tablet\r
Dronol Tablet\r
Decy 6mg Tablet\r
Diclove P 50mg/325mg Tablet\r
Dutaday T 0.4mg/0.5mg Tablet\r
Diclony-SP Tablet\r
Dirank MF 2mg/500mg Tablet SR\r
Defcon S 50mg/15mg Tablet\r
DavaIndia Etoricoxib+Thiocolchicoside 60mg/4mg Tablet\r
Dolstan Tablet MD\r
Dipara SP 50mg/10mg Tablet\r
Diclar S 50mg/10mg Tablet\r
Diapex M 2mg/500mg Tablet\r
Dolnic AQ 75mg Injection\r
Doreye-T Eye Drop\r
Dumore M Capsule\r
Diclodrop 75mg Injection\r
Decima 50mg Injection\r
Damm Tablet\r
Doxilife 10mg/10mg/2.5mg Tablet\r
Dioglip-MP Tablet\r
Dicloffin Forte 50mg/500mg Tablet\r
Dopin-F 20mg/5mg Tablet\r
Duolix G 2mg/500mg Tablet\r
Dildril Syrup\r
Deparis 25mg Tablet\r
Decamed 50mg Injection\r
Daymonte-LC Tablet\r
Dclevo-M Tablet\r
Doxnum 100mg Tablet\r
Defque 6 Tablet\r
Dabiac 110mg Capsule\r
Dietup Syrup\r
Dolwall-DPS Tablet\r
Domped OZ 10 mg/20 mg Capsule\r
Dixfree SP Tablet\r
Defkar 6mg Tablet\r
Dissonate Plus Tablet\r
Defzar 6mg Tablet\r
Difam 50mg/500mg Tablet\r
D Lcet 5mg Tablet\r
Dunapan 40mg Injection\r
Dotcam 0.25mg Tablet\r
Depjoy 0.5mg/10mg Tablet\r
Dipospas 20mg/50mg Tablet\r
Dliv 5mg Tablet\r
Dromofen 80mg Tablet\r
Defew 6mg Tablet\r
Darmavir 400mg Tablet\r
Dice-Fort Tablet\r
Drofic Tablet\r
Diclokinde Injection\r
Duoril Respules\r
Dexyne Syrup\r
Diclott-P Tablet\r
Dozare 5mg Tablet\r
D Fylin 400mg Tablet\r
Detens 0.5mg/10mg Tablet\r
Dekopam 5mg Tablet\r
Dicloden 50mg/325mg/10mg Tablet\r
Daslit D 50mg/10mg Tablet\r
Diistat 40mg Tablet\r
Dorodec 50mg Injection\r
Dilgard 60mg Tablet\r
Dilophen XL Tablet\r
Droact MF 80mg/250mg Tablet\r
Dazacort 6mg Tablet\r
Declan Fast 75mg Injection\r
Defsto 6 Tablet\r
Detosun 50mg/10mg Tablet\r
Delzen PS 50mg/325mg/10mg Tablet\r
Dipiten M 500mg/20mg Tablet SR\r
Doelin-NT Tablet\r
Defket 6 Tablet\r
D Glim MP 2mg/500mg/15mg Tablet\r
Depinac Injection\r
Dazgest 200mg Capsule\r
Drozen 80mg Tablet\r
Duzita 20mg Tablet\r
Dolwall-T Tablet\r
Decadrop 50mg Injection\r
Dilrose 20mg Tablet\r
Daoride 1mg Tablet\r
Detalo-C 0.5mg/10mg Tablet\r
Docemax 120mg Injection\r
Donispas 80mg/250mg Tablet\r
Diclorol MR Tablet\r
Decamin 25mg Injection\r
Diabent 40mg Tablet\r
Diran 50mg Tablet\r
Demlofen-SP Tablet\r
Donsip Syrup\r
Doxynami 10mg/10mg/1.5mg Tablet\r
Drofapar 80mg/325mg Tablet\r
Deekuff DM Syrup\r
Deflacare 6mg Tablet\r
Decazin 50mg Injection\r
Drotacyc M 80mg/250mg Tablet\r
D O Zol Syrup\r
Dipara-SZ Tablet\r
Dsp Mix 50mg/325mg/15mg Tablet\r
Defion 6 Tablet\r
Dicloviz-MR Tablet\r
Doevil-M 500mg/50mg Tablet\r
Doevil 50mg Tablet\r
Deflograf 6 Tablet\r
Dorazi 500 Tablet\r
Deflatone 6 Tablet\r
Dolase 50mg/10mg Tablet\r
Dromitin Forte 80mg Tablet\r
Drunim Cold 100mg/5mg/5mg Tablet\r
Dutin 40mg Capsule\r
Diclonova P 25 mg/500 mg Tablet\r
Diaglim 1mg Tablet\r
Dacort 6mg Tablet\r
Dollwin P 100mg/325mg Tablet\r
Diclotin Plus 50mg/325mg/15mg Tablet\r
Dpanta D 30mg/40mg Capsule SR\r
D Dec SP 50mg/10mg Tablet\r
Doxymine PF 10mg/10mg/2.5mg Tablet\r
Dropod MF 80mg/250mg Tablet\r
Delide P 100mg/500mg Tablet\r
Defjee 6mg Tablet\r
Deflark 12mg Tablet\r
Drospin M 80mg/250mg Tablet\r
Dekart 6mg Tablet\r
Defjas 6mg Tablet\r
Dizeazy 16mg Tablet\r
Diltalok 60 Tablet SR\r
Danagil 100mg Capsule\r
Duleve 20mg Capsule\r
DOMLEY-C 15MG/20MG TABLET\r
Dotafic 80mg Tablet\r
Diclonil P 50mg/500mg Tablet\r
Dipinate 50mg Injection\r
Drazine 25mg Tablet\r
Doxy AP 10mg/10mg/2.5mg Tablet\r
Dzcot 6mg Tablet\r
Drlipid Gold 10mg/75mg/75mg Capsule\r
Doxynor F 20mg/20mg/5mg Tablet\r
Davastat F 10mg/160mg Tablet\r
Dikzin-SP Tablet\r
Dinetica Syrup\r
Dcet M 5mg/10mg Tablet\r
Deflexi 6mg Tablet\r
Defnip 6 Tablet\r
Difmol SP 50mg/325mg/10mg Tablet\r
Drapan Tablet\r
Dazala 6mg Tablet\r
Donix 5mg Tablet\r
Dezonac XL 50mg/325mg Tablet\r
Drozy M 40mg/250mg Tablet\r
Duacam 333mg Tablet\r
Drosil Nim 100mg/325mg Tablet\r
Depth 20 Tablet\r
Dynamet A 80mg/100mg Tablet\r
Doltrax P 50mg/325mg Tablet\r
Diclobull Gel\r
Diabose 25mg Tablet\r
Doxorex 50mg Injection\r
Durabec Breath Inhaler\r
Decofed A Tablet\r
Dinosin 100mg Tablet\r
Decotas 30mg Tablet\r
Diflusenz 0.05% Eye Drop\r
Dolofan 20mg Injection\r
Darinacin 7.5mg Tablet\r
Dflame S 50mg/10mg Tablet\r
Diclosone Tablet\r
Diciosis SP Tablet\r
Drowon MF 80mg/250mg Tablet\r
Dicloglobe P 50mg/325mg Tablet\r
Dicloform 75mg Injection\r
Drolon 50mg Injection\r
Daznim P 100mg/325mg Tablet\r
Drolice-MF Tablet\r
Dubeva 5mg Tablet\r
Diplena-CP Tablet\r
Detemp 650mg Tablet\r
Deflena 6 Tablet\r
Drotanac-M Tablet\r
Davlone 8mg Tablet\r
Dupin-L Tablet\r
Diclotica-SP Tablet\r
DT MF 80mg/250mg Tablet\r
Desolid 5mg Tablet\r
Desone 4mg Tablet\r
Dolowalk 50mg/500mg Tablet\r
Diatrol M Tablet\r
Dolus 100mg Injection\r
Dru-SP 50mg/325mg/10mg Tablet\r
Difrol-SP Tablet\r
Desac D 30mg/20mg Tablet SR\r
Drolid 80mg Tablet\r
Degit 10mg/40mg Tablet\r
Dflcort 6mg Tablet\r
Domtran 10mg Tablet\r
Datrone 8mg Tablet\r
D Vastin 10mg Tablet\r
Doc-Fast Injection\r
DR Easy D 0.4mg/0.5mg Tablet\r
Devas 10mg Tablet\r
Domitab P  Tablet\r
Diflac Plus 50mg Tablet\r
Dutchcom 100mg Tablet\r
Diclones-S 50mg/10mg Tablet\r
Dayone 20mg Capsule\r
Dimic 20mg/500mg Tablet\r
Decanon 50mg Injection\r
Deloc 20mg Capsule\r
Dicnak P Tablet\r
Dipkem MR Tablet\r
Diflomol SP 50mg/325mg/15mg Tablet\r
Dicdic 20mg/50mg Tablet\r
Drovent-MF Tablet\r
Dalaz 6mg Tablet\r
Drotawel M 80mg/250mg Tablet\r
Drotemm-DM Tablet\r
Drogin-M Tablet\r
Drhyd 25mg Tablet\r
Deflastek 6mg Tablet\r
Defonis 6 Tablet\r
Danavish Clopidogrel+Aspirin 75mg/75mg Capsule\r
Devas F 40mg/160mg Tablet\r
Danavish Acarbose 50mg Tablet\r
Doxoent 400mg Tablet\r
Diclopa SP 50mg/325mg/15mg Tablet\r
Dapavex 5 Tablet\r
Drofomax 80 mg/250 mg Tablet\r
Dolostan Tablet\r
Divorel 50mg Tablet\r
Dulocin 40mg Tablet\r
Dolcin 10mg Tablet\r
Drdklo Plus Tablet\r
Doxobrex T 5mg/400mg Tablet\r
Dicana SP 50mg/325mg/15mg Tablet\r
Depmed 80mg Injection\r
Defmed 30mg Tablet\r
Dolpic P 37.5mg/325mg Tablet\r
Dolsten-SP Tablet\r
Dicolin 50mg Injection\r
Dclonac-SP Tablet\r
Drotasun Plus Tablet\r
Droqub-DM Tablet\r
Diplena-SP Tablet\r
Dictys-P Tablet\r
Donflu-D Tablet\r
D Cast 6mg Tablet\r
Danto 4mg Injection\r
Dippivi 50 Tablet\r
DavaIndia Cinnarizine 25mg Tablet\r
Denate C 10mg/10mg/2.5mg Tablet\r
Deczio 50 Injection\r
Desorab 20mg Tablet\r
Dolnac Injection\r
Dazcet 5mg Tablet\r
Diflac A 50 mg/500 mg Tablet\r
Depel 15mg Tablet\r
D-Fyal Syrup\r
Deflabot 6mg Tablet\r
Denrit 250mg Tablet\r
Dosix F Tablet\r
Disnek Plus Tablet\r
Dolospan P fizz Tablet\r
Diclazid M 80mg/500mg Tablet\r
Defnil P 50mg/500mg Tablet\r
Dilospas Syrup\r
Depcot 6mg Tablet\r
Decasun 50 Injection\r
Dicsal-P Tablet\r
Drit-A Tablet\r
Dytel-Amh Tablet\r
Dofyll Mon 400mg/10mg Tablet\r
Decaland 50mg Injection\r
Devxiga 10 Tablet\r
Dipet 20mg/500mg Tablet\r
Doxydaz M 400mg/10mg Tablet SR\r
Defzax 6mg Tablet\r
Decafast 50mg Injection\r
Defastar 6mg Tablet\r
Dictcalm 100mcg Tablet\r
Dinchal 50mg/325mg Tablet\r
Domazol 10mg/40mg Tablet\r
Decakem Injection\r
Dewgel A Suspension\r
Diasten gm 500 mg/50 mg/250 mg Tablet\r
Dorafit-M Capsule\r
Decawin 25mg Injection\r
Drotrex-MF 80mg/250mg Tablet\r
Dicgesic P 50mg/325mg Tablet\r
Dulix 20mg Tablet\r
Dik P 50mg/325mg Tablet\r
Domzest 10mg Tablet\r
Defzin 6mg Tablet\r
Duomet 1000mg Tablet ER\r
Diplifast 50mg/325mg/10mg Tablet\r
Delacot 6 Tablet\r
D-Glim Plus Tablet SR\r
Decarex 200mg Injection\r
Dolodase Tablet\r
Drudrol 40mg Injection\r
Delzacort 6mg Tablet\r
Dbull 50mg/325mg Tablet\r
Doxipy Tablet\r
Doxofast T 5mg/400mg Tablet\r
Dinmol P 50mg/325mg Tablet\r
Deflortin 18mg Tablet\r
Dicodic MR 250mg/50mg/325mg Tablet\r
Docsis F 10mg/10mg/2.5mg Tablet\r
Diford S 50mg/10mg Tablet\r
Diclovis Fast 75mg Injection\r
Defloid 6mg Tablet\r
Dyklotab 50mg Tablet\r
Debicort 6 Tablet\r
Dozila Capsule SR\r
Dasacine 50mg Tablet\r
Duloxis 60mg Tablet\r
Dozispas Tablet\r
Dexarab D 30mg/20mg Capsule SR\r
Dvally 50mg Tablet\r
Depex 0.5mg/5mg Tablet\r
Diplace-SP Tablet\r
Dulohox 20mg Tablet\r
D-Tail 120 Injection\r
Dominol Drop\r
Dacmozen 0.5mg Injection\r
Dacarol 500mg Injection\r
Drotastar 80 Tablet\r
Defmune 6mg Tablet\r
Deftar 6mg Tablet\r
Dabirock 150mg Capsule\r
Dominaus 1mg Oral Drops\r
Diocid O 4mg/10mg Tablet\r
Dili 30mg Tablet\r
Dixaid SP 50mg/325mg/15mg Tablet\r
Dxcof AX Syrup\r
Deflaza Tablet\r
Dicpin Forte 50mg/100mg/325mg Tablet\r
DavaIndia Loratadine 10mg Tablet\r
Dexavol 4mg Injection\r
Dglon 8mg Tablet\r
Dobevas Tablet\r
Daze DP 50mg/325mg/15mg Tablet\r
Dflaza 6mg Tablet\r
Drosy M 80mg/250mg Tablet\r
Dexride D 30mg/10mg Capsule SR\r
Drofill-Spas Tablet\r
Damzit 250mg Tablet\r
Detosun P 50mg/325mg/10mg Tablet\r
Diospas Drop\r
Diagrm Tablet\r
Dentain Plus 50 mg/500 mg/10 mg Tablet\r
Disoral 0.07% Syrup\r
Dilazem 90mg Tablet SR\r
Dioglip S 1mg/500mg Tablet\r
Dixip 10mg/10mg Tablet\r
Distat 500mg/250mg Tablet\r
Dospa 20mg/50mg Tablet\r
Dicy M 10mg/250mg Tablet\r
Dazolam-P 0.25mg/20mg Tablet\r
Decnor 50mg Injection\r
Deczole D 10mg/40mg Tablet\r
Droxi-MF Tablet\r
Diarka SP 50mg/325mg/10mg Tablet\r
Depome D 30mg/40mg Capsule SR\r
Defme 6 Tablet\r
DavaIndia Amitriptyline 10mg Tablet\r
Diclocan-SP Tablet\r
Durapan D 10mg/40mg Tablet\r
Diplopine-A Tablet\r
Dotnox M 80mg/250mg Tablet\r
Diclotin P 50mg/325mg Tablet\r
Doxvi-Fort Tablet\r
Diltiart 30mg Tablet SR\r
Diclorex 50mg/325mg Tablet\r
Deltapan 40mg Tablet\r
Descilex CZ 0.5mg/10mg Tablet\r
Drose E 10mg/10mg Tablet\r
Decolite 0.10% Eye Drop\r
Deuzole 40mg Tablet\r
Deexa 4mg Injection\r
Deslafax 100mg Tablet\r
Dotson 4mg Tablet MD\r
Diwot-SP Tablet\r
Doxirido 10mg/10mg/2.5mg Tablet\r
Drsildal 8mg Tablet\r
Diotex MR 250mg/50mg/325mg Tablet\r
DavaIndia Leflunomide 10mg Tablet\r
Dapan D 30mg/40mg Capsule SR\r
Dianita 500mg Tablet\r
Dusin 0.4mg Tablet\r
D Glipin M 500mg/50mg Tablet\r
Dif 25mg Suspension\r
Dexapin 1%/0.10% Eye Drop\r
Dicfine S 50 mg/10 mg Tablet\r
Dozon 20mg Tablet\r
Ducyl 2mg Syrup\r
Domvent P 10mg/325mg Tablet\r
Diclorix P 50mg/325mg Tablet\r
Drtenol Plus Tablet\r
Ditocet 5mg Tablet\r
Detroin 20mg Capsule\r
Dicpar Tablet\r
Dgpan-DSR Capsule\r
D Tron 2mg Oral Drops\r
Dazfast 100mg Tablet\r
Distil AD 2mg Tablet\r
Deflacost Tablet\r
Duloxefit 30 Tablet\r
Dapark M 10mg/500mg Tablet SR\r
Domar O 4mg Tablet\r
Dorkast FX 10mg/180mg Tablet\r
Deflocant 6mg Tablet\r
Domase RD 10 mg/20 mg Capsule\r
DK Fam 50 mg/20 mg Tablet\r
Diazewok 5mg Injection\r
Discarb 25mg Tablet\r
Decsir-P 50mg/500mg/10mg Tablet\r
Dicmak MR 250mg/50mg/325mg Tablet\r
Domptil 10mg Tablet\r
Dilkind 90mg Tablet SR\r
Dorit 40mg Injection\r
Disoitor 10mg Tablet\r
Diclok 100mg Tablet SR\r
Diclophic Gel\r
Dexwin P Syrup\r
Dopenic-P Tablet\r
D Vox 6mg Tablet\r
Dictys-SP Tablet\r
Defcil 6 Tablet\r
Desloon-XR 100 Tablet\r
Docoflam 6mg Tablet\r
Devanzo 6 Tablet\r
Dopazol 30mg/40mg Capsule SR\r
Dree Fact T 2mg/37.5mg Injection\r
Dicospas MF 10mg/250mg Tablet\r
Delvo 5mg Tablet\r
Dayclazide 80mg Tablet\r
Deflawin 6mg Tablet\r
Dezocort 30mg Tablet\r
Doxobin 50mg Injection\r
Daily FR 160mg/5mg Tablet\r
Drilium M 80mg/250mg Tablet\r
Deflanu 6mg Tablet\r
Diclonil 250mg/50mg/325mg Tablet MR\r
Dotariv M 80mg/250mg Tablet\r
Defowish 6mg Tablet\r
Dicpar-SP Tablet\r
Dolsan-S Tablet\r
Dorgesic-SP Tablet\r
Drotik-MF Tablet\r
DavaIndia Pioglitazone 30mg Tablet\r
Diplena-S Tablet\r
Dorocort Injection\r
Dolgen P 8mg/325mg Tablet\r
Dic-Civ Injection\r
Dezax Tablet\r
Drodec 50 Injection\r
Difonic K 75mg Injection\r
Dornim-T Eye Drop\r
Drott DS 80mg Tablet\r
Dofasma Plus Tablet\r
Dymeff Spas 10 mg/250 mg Tablet\r
Dairo 50mg Tablet\r
Dheador 25mg Capsule\r
Dolotus Aqua 75mg Injection\r
Doxic 10mg/10mg/2.5mg Tablet\r
Dico P 50mg/500mg Tablet\r
Degast-SR Capsule\r
Damed 50mg Injection\r
Dolark P 37.5mg/325mg Tablet\r
DC-Bloc 8 Tablet\r
Digpod-IV  Injection\r
Decodan 50mg Injection\r
Dalazosaz 500mg Tablet DR\r
Dicocin S 50mg/10mg Tablet\r
Danavish Amlodipine 5mg Tablet\r
D Glipin 50mg Tablet\r
Dacarex 500mg Injection\r
Doburan 250mg Injection\r
DT Ibuflam 400 mg/333 mg Tablet\r
Diacip 500mg Tablet\r
Dicet A 50 mg/500 mg Tablet\r
Doriz 10mg Tablet\r
Deflest 6mg Tablet\r
Deomic 500mg Injection\r
Deflotek 6mg Tablet\r
Devo-Relief 90mg Tablet\r
Dilophen-SP Tablet\r
Diflomol 50mg/500mg Tablet\r
Dobutrust 250mg Injection\r
Drukof T Expectorant\r
Dygesic-AQ Injection\r
Drotamag 80mg/250mg Tablet\r
Deflaz 30mg Tablet\r
Dezicort 6mg Tablet\r
Diagraph 2mg Tablet\r
Drotoset MF 80mg/250mg Tablet\r
Deonim P 100mg/325mg Tablet\r
Dolfen 10mg Tablet\r
Diclofed P Tablet\r
Dolrem TH 4mg/100mg/325mg Tablet\r
Dorcold Strong Tablet\r
Deapp 6mg Tablet\r
Dapnita 10mg Tablet\r
Dapatrac 10mg Tablet\r
Demol DP 50mg/15mg Tablet\r
Develan 40mg Tablet\r
Defrish 6mg Tablet\r
Diflac SP 50 mg/10 mg Tablet\r
Dufadin Syrup\r
Delspa MF 10mg/250mg Tablet\r
Difin-S Tablet\r
Dicmol SP 50mg/325mg/10mg Tablet\r
Drazit 500 Tablet\r
Dpcm 650mg Tablet\r
Dolcum 20mg Injection\r
Dicvel P 50mg/325mg Tablet\r
Deflek 6mg Tablet\r
Dibsan 2mg/500mg/15mg Tablet SR\r
DP Fol 10mg/10mg/2.5mg Tablet\r
Dicloroz 50mg/325mg Tablet\r
Dizopan 40mg Tablet\r
Dolycox 90 Tablet\r
Dicent-P Tablet\r
Dolono 40mg Injection\r
Dotipen AC 80mg/100mg Tablet\r
Diglogaze-SP Tablet\r
Dicnac-AQ Injection\r
Dalea 6mg Tablet\r
Deflovel 6mg Tablet\r
Defrot 6mg Tablet\r
Dipanac-SP Tablet\r
Dapacloud 10 Tablet\r
Doxel 20mg Injection\r
Dilutex Plus 10mg/10mg Tablet\r
Decwell 25mg Injection\r
Dofcet 10mg Tablet\r
Delto 0.5mg Tablet\r
Decadom 50mg Injection\r
Deptidine Syrup\r
Densol Oral Drops\r
Dclodoz SP 50mg/325mg/10mg Tablet\r
D OD 10mg/40mg Tablet\r
Deflamas 6mg Tablet\r
Dibet N Cream\r
Dhak SM 5mg/10mg Tablet\r
Doxozip AX 400mg/30mg Tablet\r
Dm Spas 10mg/250mg Tablet\r
Dzire SP 100mg/325mg/15mg Tablet\r
Drogard Plus 20mg/250mg Tablet\r
Daophage 1000mg Tablet SR\r
Drobest 80mg Tablet\r
Delspas-DM Tablet\r
Dorfen AQ 75mg Injection\r
DR Cvdol 6.25mg Tablet\r
Diabeet M 2mg/500mg Tablet\r
Dolrant-SP Tablet\r
Doxewin G Syrup\r
Dabihart 110mg Tablet\r
Dpine 10mg Tablet\r
Desoent M 5mg/10mg Tablet\r
Dromic M 80mg/250mg Tablet\r
Dzspin 6mg Tablet\r
Dewstron Syrup\r
Decadex 50mg Injection\r
Diflam AQ 75mg Injection\r
Deucet 0.5mg Tablet\r
Denset 4mg Tablet\r
Dare 500mg Tablet\r
Ddline 50mg Injection\r
Dicospas Oral Drops\r
Densor P Tablet\r
Densor 50mg/10mg Tablet\r
Dantil 4mg Tablet\r
Decadum 50mg Injection\r
D Zenolin 25mg Injection\r
Docxychem F 10mg/10mg/2.5mg Tablet\r
Demator 10mg Injection\r
Descort 30 Tablet\r
Defloxy 6 Tablet\r
Ducoxib 90mg Tablet\r
Dutadex Tablet\r
DR Best Duloxetine 30 Tablet\r
Doxyzom A 400mg/30mg Tablet\r
D Wave 75mg Injection\r
Dicsal-SP Tablet\r
Dimas SP 50mg/325mg/15mg Tablet\r
Doxynix 10mg/10mg/2.5mg Tablet\r
Dexzort 6mg Tablet\r
Deflostal 6mg/5ml Syrup\r
Doxonimar Tablet\r
Diabaryl 2mg Tablet\r
Domzel O 10mg/20mg Capsule\r
Dixar DC Tablet\r
Dicloneed 50 mg/500 mg Tablet\r
Drovet 20mg Injection\r
Drotarin Injection\r
Dipamlo-AT Tablet\r
Diplena-P Tablet\r
Ditocet M 5mg/10mg Tablet\r
Dzakey 6mg Syrup\r
Difmol P 50mg/325mg Tablet\r
Drafex M 10mg/120mg Tablet\r
Drapan-O Tablet\r
Dicorex Injection\r
Defload 6mg Tablet\r
Drolyte MF 80mg/250mg Tablet\r
Dabitel 150 Capsule\r
Dortawell M 80mg/250mg Tablet\r
Defaza 6 Tablet\r
Delmark 6 Tablet\r
Decasoft 50 Injection\r
Dexnic Syrup\r
Daibimet 500 SR Tablet\r
Dexquil 5mg/2mg/10mg Tablet\r
Dotvi 80 Tablet\r
Demide 10mg Tablet\r
Delpine 10mg Tablet\r
Dsef 6mg Tablet\r
Domcon 1mg/ml Syrup\r
Diomine 20 mg/500 mg Tablet\r
Diphen EX Syrup\r
Dicstar-SP Tablet\r
Dexobet 4mg Injection\r
Disan Gel\r
Donat 10mg/10mg Tablet\r
Diclocalm-S Tablet\r
Densol 0.5mg Tablet\r
Diczen-AQ Injection\r
Diplan-SP Tablet\r
Dista S 10mg/30mg Tablet\r
Drucort 100mg Injection\r
Demount F 10mg/120mg Tablet\r
Dolriz 50mg Injection\r
Dicdem P 50mg/325mg Tablet\r
Depsia 30mg Tablet\r
Duloxtivak-M Tablet\r
Dyclosic 250mg/50mg/325mg Tablet\r
Dazowin 250mg Tablet\r
Dikzin-S Tablet\r
Dailycet M 5mg/10mg Tablet\r
Danafol S 50mg/325mg/10mg Tablet\r
Doxonin-M Tablet SR\r
Durawin 75mg Injection\r
Doxylmed 100mg Injection\r
Delmet 1mg Tablet\r
Doxobest 400mg Tablet\r
Drogex-M Tablet\r
Doxonol 20mg Tablet\r
Dulixtyn 20mg Tablet\r
Dullosium 20 Tablet\r
Dalgut 40mg Tablet\r
Diclones AQ 75mg Injection\r
Domex D 10 mg/20 mg Capsule\r
Docetrust 120 Injection\r
Dextracort 6mg Tablet\r
Domvent ST Syrup\r
Diclonec-S Tablet\r
Demo S 50 mg/10 mg Tablet\r
Dicloam P 50mg/325mg Tablet\r
Dikvin S 50mg/325mg/15mg Tablet\r
Doetel AM 40mg/5mg Tablet\r
Dclonac-AQ Injection\r
Dromec M 80mg/250mg Tablet\r
Defreen 6mg Syrup\r
Drosta M 80mg/250mg Tablet\r
Damkof D Syrup\r
Dacy 50mg/325mg Tablet\r
Domci 10mg/20mg Capsule\r
Decalone 50mg Injection\r
Dixsure-S Tablet\r
Diltiaz 30mg Tablet\r
Delbitol 50mg Tablet\r
Deczole 40mg Tablet\r
Doxophin MT 400mg/10mg Tablet\r
Diclan 50mg Tablet\r
Doxomin A 400mg/30mg Tablet\r
Diplonim Gel\r
Defni 6mg Tablet\r
Digimol N 100mg/325mg Tablet\r
Drotagen 80mg Tablet\r
Darbex 40mcg Injection\r
Deksure-SP Tablet\r
Dotliv M Tablet\r
Dilgina 60mg Tablet\r
Dofen-TX Tablet\r
Disolin Plus Syrup\r
Doliff-SP Tablet\r
Doxiff TR 5mg/400mg Tablet\r
Dinitag 125mg Dry Syrup\r
Dotstat 40mg Tablet\r
Diplace-S Tablet\r
Deflavit 12mg Tablet\r
Diclorix SP 50mg/325mg/10mg Tablet\r
Doxobid 200 Tablet\r
Dacoplice 15mg Tablet\r
Disitch 5mg Tablet\r
Dorafit A 80mg/100mg Tablet\r
Durasal 8mg Capsule\r
Diazid-M Tablet\r
Diclogin D 50mg Tablet\r
Drovit 40mg Injection\r
Drzeth 500 Tablet\r
Devexin 50mg Tablet XR\r
Dicnacx S 50mg/15mg Tablet\r
Dafzon 6mg Tablet\r
Domiv O 10mg/20mg Capsule\r
Demogesic SP 50mg/325mg/10mg Tablet\r
Dilosa H 50mg/12.5mg Tablet\r
Diclored 50mg/500mg Tablet\r
Dazmic MF 500mg/250mg Tablet\r
Dicotan P 50mg/325mg Tablet\r
Dazcyp Syrup\r
Desq 5mg Tablet\r
Dialim M 2mg/500mg Tablet\r
Dophy 400mg Tablet\r
Deflazt 6 Tablet\r
D Symbolin 50mg Injection\r
Deflatas 6mg Tablet\r
Deflakan 6mg Tablet\r
Doxolem 50mg Injection\r
Dabixxa 75mg Tablet\r
D-Glip 5mg Tablet\r
Doxycad 20mg/20mg/5mg Tablet\r
Dicloryl-MR Tablet\r
Dpigli 15mg/1mg Tablet\r
Dexitop Syrup\r
Dbm Cure G 1mg/500mg Tablet\r
Dailyvog M 500mg/0.3mg Tablet\r
Deptylin 25mg Tablet\r
Dafron 2mg Oral Drops\r
Dolzac P 500 mg/50 mg Tablet\r
Dimpy 1mg/ml Suspension\r
Deftolide 500mg Tablet\r
Dixi 2mg Tablet\r
Dezox Tablet\r
Drowsinil M 10mg/120mg Tablet\r
Dilsantin 30mg Tablet\r
Dobutin 250mg Injection\r
Doxorub 50mg Injection\r
Drojas-MF 80mg/250mg Tablet\r
Deaxn 0.5mg/10mg Tablet\r
Disnek P 50mg/500mg Tablet\r
Dipazox 20mg Tablet DT\r
Daznil Plus 12.5mg/5mg Tablet\r
Drotacad 20mg Injection\r
Diclotica-P Tablet\r
Defina 12mg Tablet\r
Dezel 20mg Tablet\r
Dosof SP 50mg/325mg/10mg Tablet\r
Delom 20 Capsule\r
Diabecure 80mg Tablet\r
Dreto 90mg Tablet\r
Daremont LC 5mg/10mg Tablet\r
Daynad 25mg Injection\r
Defladex 6 Tablet\r
Defleo 6mg Tablet\r
Diclorax Injection\r
Dracort 6 Tablet\r
Dapaent M 10mg/500mg Tablet\r
Diflucor 2.5mg Injection\r
Divibrom Eye Drop\r
Depsolam 0.25 mg/25 mg Tablet\r
Deb 80mg Tablet\r
Dic OM Capsule\r
Doxomed 50mg Injection\r
Donset 2mg Oral Drops\r
Deesolone 500mg Injection\r
Difsoon P 50mg/325mg Tablet\r
Dspas M 80mg/250mg Tablet\r
Difee Spas 10mg/250mg Tablet\r
Dicodic S 50mg/10mg Tablet\r
Dizee S 50mg/10mg Tablet\r
Decajoy 50mg Injection\r
Doxfyl AM 400mg/30mg Tablet\r
Delexicam P 8mg/500mg Tablet\r
Daomide Tablet\r
Drotarin-M Tablet\r
Delfidase-Plus Tablet\r
Diclomek-P Tablet\r
Drotfen 80mg/250mg Tablet\r
Deffy 12mg Tablet\r
Damcid 40 Tablet\r
Defawaq 6 Tablet\r
Dytel-C Tablet\r
Drorim DM 80mg/250mg Tablet\r
Dextro-Kan Syrup\r
Dyflow S 50mg/10mg Tablet\r
Dulotil 30mg Tablet\r
Decant SP 50mg/325mg/10mg Tablet\r
Doloquit 1% Ointment\r
Deflaris 6mg Tablet\r
Drmet GL Tablet\r
Defzoc 6mg Syrup\r
Ditive-P Tablet\r
Deck 50mg Injection\r
Dexalide 0.5mg Tablet\r
Dronim 80mg/100mg Tablet\r
Defluvox 50mg Tablet\r
Dikium S 50mg/10mg Tablet\r
Dalvocet 5mg Tablet\r
Diclobet-SP Tablet\r
Doxodot 80mg Tablet\r
Dutaros T 0.4mg/0.5mg Tablet\r
Drotav M 80mg/250mg Tablet\r
Dezalac 6mg Tablet\r
Docpan 40mg Tablet\r
Dice SP 50mg/10mg Tablet\r
Dalcort 6 Tablet\r
Droset M 80mg/250mg Tablet\r
Dfast-SP Tablet\r
Dyclore S 50mg/10mg Tablet\r
Dicvolt S 50mg/10mg Tablet\r
Dicnol 75mg Injection\r
DavaIndia Clopidogrel 75mg Tablet\r
Dyclomid P 50mg/325mg Tablet\r
Drose 10mg Tablet\r
Diazox Aqua 25mg/75mg Injection\r
Duzide-M Tablet\r
Dairo S 50 mg/10 mg Tablet\r
Delcolic MF 80 mg/250 mg Tablet\r
Domfiz O 10mg/20mg Capsule\r
Dompus 1mg/ml Drop\r
Diflucare 0.05% Eye Drop\r
Demoreb D 10mg/20mg Tablet\r
Daidec 50mg Injection\r
Dsulide P 100mg/325mg Tablet\r
Diclofar SP 50mg/325mg/15mg Tablet\r
Drofran M 80mg/250mg Tablet\r
Doxoruba 10mg Injection\r
Dekabol 25mg Injection\r
Difcot 6mg Tablet\r
Deflabet 6 Tablet\r
Dicomol SP 50mg/325mg/10mg Tablet\r
Dinformin 80mg/500mg Tablet\r
Didase P 50mg/325mg/10mg Tablet\r
Diclonix Injection\r
Daxithro 500 Tablet\r
Dortawell 80mg Tablet\r
Domifit 10mg Oral Drops\r
Drosil MF 80mg/250mg Tablet\r
Delmee 40mg Tablet\r
Dicyloent 20mg/325mg Tablet\r
Domitin O 10 mg/10 mg Capsule\r
Dion P 50 mg/500 mg Tablet\r
Deall-A Syrup\r
Drotarid M 80mg/250mg Tablet\r
Dizep-P 5mg Injection\r
Diare M 2mg/500mg Tablet SR\r
Dec ND 50mg Injection\r
Droact AC 80mg/100mg Tablet\r
Disar 50mg/10mg Tablet\r
Dslog MR 250mg/50mg/325mg Tablet\r
Dicjem-AQ Injection\r
Dorzoset Eye Drop\r
Decazor 50 Injection\r
Decolas 50 Injection\r
Doxdine A 400mg/30mg Tablet\r
Dinaflam 60mg/4mg Tablet\r
Divitrop 18mcg Inhaler\r
Diczen P 50mg/325mg Tablet\r
Deltek 6mg Tablet\r
Dexasun 4mg Injection\r
Defgail 6mg Tablet\r
Decawell 50mg Injection\r
Dinflam SP 50mg/325mg/10mg Tablet\r
Dytel-A Tablet\r
Dicent-SP Tablet\r
Declocap Tablet\r
Diagus 1mg/500mg Tablet\r
Decacon 50 Injection\r
Diclofuss S Tablet\r
Domynep 500mg/10mg Tablet\r
Dizza 6 Tablet\r
Dazolam-F 0.25mg/20mg Tablet\r
Doloage 20mg Tablet\r
Domtop 1mg/ml Suspension\r
DP SR Fast Tablet\r
Diplostate 10mg Tablet\r
Delac 40mg Tablet\r
Dicid Suspension\r
Drolex MF 80mg/250mg Tablet\r
Difsoon MR 250mg/50mg/325mg Tablet\r
Dom One 5mg Suspension\r
Dicet M 20mg/250mg Tablet\r
Diavas 500mg/1mg/10mg Tablet\r
Difol P 50mg/325mg Tablet\r
Drlipid AS 10mg/75mg Tablet\r
Danozip 200mg Capsule\r
Dicnam AQ Injection\r
Dicolik P 50mg/325mg Tablet\r
Deflec 6 Tablet\r
Dixaid P 50mg/325mg Tablet\r
Dorzina 10mg/20mg Tablet\r
Dycil-P Tablet\r
Disvestin 16mg Tablet\r
DavaIndia Losartan 25mg Tablet\r
Dicpure-SP Tablet\r
Dalcold C Syrup\r
Dalcold M Syrup\r
Dupin-AT Tablet\r
Doxogal 400mg Tablet\r
D Kam 0.25mg Tablet\r
Deplam 0.25 mg/25 mg Tablet\r
Dolev 5mg/120mg Tablet\r
Dopasol 40mg Injection\r
Donsetron Syrup\r
Diclocalm-MR Tablet\r
Dupanto Plus 10mg/40mg Tablet\r
Dickem-SP Tablet\r
Doxcid B 20mg/20mg/5mg Tablet\r
Dv Zole 40mg Tablet\r
Deflanez 6mg Tablet\r
Dropain P 80mg/500mg Tablet\r
Depofine 40mg Injection\r
Drotapic 40mg Injection\r
Defzeva 6 Tablet\r
Doximon M 400mg/10mg Tablet\r
Dutidep 20mg Tablet\r
Dailygliptin M 500mg/50mg Tablet\r
Dicloliv-SP Tablet\r
Douxrab 20 Tablet\r
Drosep M Tablet\r
Dozocort Tablet\r
Dotam MF 80mg/250mg Tablet\r
Drycouf Syrup\r
Dialoq MP 2 Tablet SR\r
Dilocor 30mg Tablet\r
Dilmax 30mg Tablet\r
Domtop 1mg/ml Drop\r
Duralyn Pead  Syrup\r
Decadol 25mg Injection\r
Daoryl M 2mg/500mg Tablet\r
Dawa Rab D Capsule\r
Danzithro 250mg Tablet\r
Domaci 10mg/15mg Capsule\r
Doculum SP 50mg/10mg Tablet\r
Diopan IT 40mg/150mg Capsule\r
Drotarid 80mg Tablet\r
Doxocorn F 20mg/20mg/5mg Tablet\r
Dexapar Eye Drop\r
Dromspas-AP Tablet\r
Drogril DM 80mg/250mg Tablet\r
DV Para 650mg Tablet\r
Diclofar RD 100mg/20mg Capsule\r
Dicopaar M 250mg/50mg/325mg Tablet\r
Diatune-G 1mg/500mg Tablet\r
Diasdac IV 1000mg Infusion\r
Dictamol CZ 250mg/50mg/325mg Tablet\r
Druman 80mg/250mg Tablet\r
Dia B 500mg Tablet SR\r
Diclovive Tablet\r
Dalstate 40mg Tablet\r
Davstat 40 Tablet\r
Davpan 40mg Tablet\r
Dcag S 50mg/10mg Tablet\r
Droxtil 25mg Tablet\r
Dicmo M 80mg/250mg Tablet\r
Deznac MR 250mg/50mg/325mg Tablet\r
Diclobal Injection\r
Diclobal SP 50mg/325mg/15mg Tablet\r
Divapam 0.25mg Tablet\r
Debout G 2mg/500mg/15mg Tablet\r
D Mef Oral Drops\r
Drotiline M 80mg/250mg Tablet\r
Dexicate 500mg Tablet\r
Demezil 5mg Tablet\r
Dulocent 325 mg/37.5 mg Tablet\r
Durastat EZ 10mg/10mg Tablet\r
Dipcad 5mg Tablet\r
Domal CZ 15mg/20mg Tablet\r
Dutakaps 0.5mg Tablet\r
Damina 500mg Injection\r
Difojy 6mg Tablet\r
Doceon 120mg Injection\r
Drolab M 80mg/250mg Tablet\r
Dee-Raaz Capsule SR\r
Diride GM 2mg/500mg/0.2mg Tablet\r
Deklo 75mg Injection\r
Dilticon 90mg Tablet SR\r
Doxirap 400mg Tablet\r
Dykiz-P Tablet\r
Dice-AQ Injection\r
Diclonac-AQ Injection\r
Defmor 6mg Tablet\r
Decadoz 50mg Injection\r
Dompital 1mg Oral Drops\r
Droxep M 80mg/250mg Tablet\r
Drtglip M 500mg/20mg Tablet\r
Decaboost 50 Injection\r
Dicloft-P Tablet\r
Dicloryl-SP Tablet\r
Doromic 40mg Tablet\r
Dewyday 2mg Tablet\r
Dito 80mg Tablet\r
Deflosung 6 Tablet\r
Docinar 20mg/15mg Tablet\r
Deyacoxib 90mg Tablet\r
Decoript P 50mg/325mg Tablet\r
Decmark SP 50mg/325mg/15mg Tablet\r
DR Met PG 1mg/500mg/15mg Tablet\r
Dize 5mg Tablet\r
Dipolip 10mg Tablet\r
Daponex 10mg Tablet\r
Dicloram 75mg Injection\r
Dobutakinde Injection\r
Delxide 80mg Tablet\r
Dicloin-AQ Injection\r
Doxopar 50mg Injection\r
Doxaz 20mg Injection\r
Dibol LD 75mg/18.75mg Tablet\r
Diclostar 25mg Injection\r
Dekawin 50mg Injection\r
Doxnit Tablet\r
Dabipack 75 Capsule\r
Duobliss Tablet\r
Dgesic 75mg Injection\r
Decovib 25mg Injection\r
Donif 4mg Tablet\r
Daksone 8mg Injection\r
Difisal Relax 50mg/250mg Tablet\r
Drokind 80mg Tablet\r
Dical P 20mg/325mg Tablet\r
Drowell 50mg Injection\r
Diclom 50mg/325mg Tablet\r
Defta-S Tablet\r
Doxozip M 400mg/10mg Tablet\r
Domisun 1mg Oral Drops\r
Doxjafy M 400mg/10mg Tablet SR\r
Duxomax 20 Tablet\r
Dicsol SP 50mg/10mg Tablet\r
Diltiapol Tablet\r
Dapafig 10mg Tablet\r
Danavish Clopidogrel 75mg Tablet\r
Demezil M 5mg/10mg Tablet\r
Diclomek-SP Tablet\r
Debmin 500mg Tablet SR\r
Deflalet 6mg Tablet\r
Drud 300mg Tablet\r
Delpanto D 30mg/40mg Capsule SR\r
Don AQ 75mg Injection\r
Dutchcofx Syrup\r
Drmet SR Tablet\r
Dominaus 10mg Tablet\r
Dompex Suspension\r
Diclotaj 12.5mg Suppository\r
Drotavolk-M 80mg/250mg Tablet\r
Domezol 10mg/20mg Tablet\r
Drofamic 80mg/250mg Tablet\r
Dincit 5mg Tablet\r
Dipachlor Z Tablet\r
Defsiq 6 Tablet\r
Drosar MF 80mg/250mg Tablet\r
Donflu 10mg Tablet\r
Drose Gold 75mg/10mg/75mg Capsule\r
Delcox 90mg Tablet\r
Diclom-P Tablet\r
Daclo SP 50mg/325mg/10mg Tablet\r
Diclofinity SP 50mg/325mg/10mg Tablet\r
Diclofinity-P Tablet\r
Defcoza 6 Tablet\r
Dytel 40 H Tablet\r
Dizialarm 32mg Tablet SR\r
Deflozox 6mg Tablet\r
Doxoent AX 400mg/30mg Tablet\r
Diclopic DI 50mg/325mg Tablet\r
Dezlac 6 Tablet\r
Dolib 50mg Tablet MD\r
Dyspas N 20 mg/100 mg Tablet\r
Don S 50 mg/500 mg/10 mg Tablet\r
Domezole 10mg/20mg Capsule\r
Decasoz 50mg Injection\r
Diclomoto Aqua 75mg Injection\r
Defalone 6mg Tablet\r
Drpan Tablet\r
Demtel-AM 40mg/5mg Tablet\r
Dexnim 100mg Tablet\r
Dicla P 50mg/500mg Tablet\r
Duomorphic 2mg/500mg Tablet\r
Diloris SP 50mg/325mg/10mg Tablet\r
Daftal Plus 50mg/500mg Tablet\r
Dipicalm 5mg Tablet\r
Dykay SP Tablet\r
Dofenic 100mg Tablet SR\r
Decni 50 Injection\r
Decolon 50mg Injection\r
Drabe D 30mg/20mg Capsule SR\r
Deklomol S 50mg/10mg Tablet\r
Deflazacorn 6mg Tablet\r
Desunim 100mg/325mg Tablet\r
Dulonic 20mg Capsule\r
Diclofiz SP 50mg/325mg/10mg Tablet\r
Dolvel P 37.5mg/325mg Tablet\r
Diclogic-MR Tablet\r
Dictamol 50mg/500mg Tablet\r
Dfsis 6mg Tablet\r
Defalcort Tablet\r
Daldine 10mg Tablet\r
Deftrue 6 Tablet\r
Drivcet 5mg Tablet\r
Docemaps 120mg Injection\r
Damkof Plus Syrup\r
DD Co 50mg Injection\r
Diclosil P 50mg/325mg Tablet\r
Diagraf 500mg Tablet\r
Diazox SF 50 mg/500 mg/10 mg Tablet\r
Drosinex 0.02mg/3mg Capsule\r
Diclonip 75mg Injection\r
Demlofen Injection\r
Dipp 10mg Tablet\r
Diken 25mg Injection\r
Dinflam 75mg Injection\r
Deca Durapam 50mg Injection\r
Dextracof Syrup\r
Dobucard 50mg Injection\r
Dolito SP Tablet\r
Daknos P 50mg/325mg Tablet\r
Defryl 30mg Tablet\r
Dosmozol 40mg Tablet\r
Dikacin 500mg Injection\r
Decasure 50mg Injection\r
Dicnor SP 50mg/325mg/15mg Tablet\r
Dalbon Plus 50mg/325mg Tablet\r
Dicomp SP Tablet\r
Dazicool Syrup\r
Dilovin P 50mg/325mg Tablet\r
Dorcort 12 Tablet\r
Domfen-P Tablet\r
Damcid-D Tablet\r
Dickind 75mg Injection\r
Domipar 100mg/325mg Tablet\r
Deconawel 50mg Injection\r
Delonix 650 Tablet\r
Defosap 6mg Tablet\r
Diclopar SP 50mg/325mg/10mg Tablet\r
Dorapil 10 Tablet\r
Deflohyd 6mg Tablet\r
Diflox SP 50mg/325mg/15mg Tablet\r
Dicorik-MR Tablet\r
Drowik MF Tablet\r
Dounan 25 Injection\r
Durnox TH 8mg/4mg Tablet\r
Decoript K 50mg/10mg Tablet\r
Damnoz 0.1% Nasal Drops\r
Denedel M 500mg/20mg Tablet\r
Deflagmed 6mg Tablet\r
Decat 50mg Injection\r
Dolakan P 37.5mg/325mg Tablet\r
Dlyk SP 50mg/325mg/15mg Tablet\r
Devol H 5mg/12.5mg Tablet\r
Domed 20 Capsule\r
Dolospan 20mg/100mg Tablet\r
Docefrez 80mg Injection\r
Docitin 80mg Injection\r
Deca Evabolin 25mg Injection\r
Dinfla Gel\r
Doxotar 10mg Injection\r
Dolosac-PX 20mg Tablet DT\r
Decstar 50mg Injection\r
Doff S Tablet\r
Diaten-Max 1000mg/20mg Tablet\r
Duragest 100mg Injection\r
Dipot S 50mg/10mg Tablet\r
Decotric 50mg Injection\r
Dynadol Aqua 75mg Injection\r
Dicgesic SP 50mg/325mg/15mg Tablet\r
Defzu 6mg Tablet\r
Diclodale SP 50mg/325mg/15mg Tablet\r
Dolonide 100mg Tablet\r
Dominova 1mg Oral Drops\r
Dicase 50mg/10mg Tablet\r
`;function kc({onSearch:e}){const[n,r]=h.useState(""),[t,a]=h.useState(!1),[l,m]=h.useState(!1),i=h.useRef(null),o=h.useMemo(()=>{const C=new Set;return Q0.split(/\r?\n/).map(s=>s.trim()).filter(s=>s.length>0).filter(s=>{const b=s.toLowerCase();return C.has(b)?!1:(C.add(b),!0)})},[]),g=h.useMemo(()=>{const C=n.trim().toLowerCase();if(!C)return a(!1),[];const s=o.filter(b=>b.toLowerCase().startsWith(C));return a(s.length>0),s.slice(0,3)},[o,n]),A=C=>{C.preventDefault(),n.trim()&&e&&(e(n.trim()),a(!1))},u=async C=>{if(!C||C.type!=="text/plain"){alert("Please select a .txt file only");return}try{const b=(await C.text()).split(/\r?\n/).map(c=>c.trim()).filter(c=>c.length>0);if(b.length===0){alert("The file appears to be empty or contains no valid queries.");return}for(let c=0;c<b.length;c++){const D=b[c];D&&e&&setTimeout(()=>{e(D)},c*200)}}catch(s){console.error("Error reading file:",s),alert("Error reading file. Please try again.")}},p=C=>{const s=C.target.files[0];s&&u(s),C.target.value=""},f=C=>{C.preventDefault(),m(!0)},y=C=>{C.preventDefault(),m(!1)},d=C=>{C.preventDefault(),m(!1);const s=Array.from(C.dataTransfer.files),b=s.find(c=>c.type==="text/plain");b?u(b):s.length>0&&alert("Please drop a .txt file only")};return T.jsx("div",{className:"w-full max-w-4xl mx-auto px-6 py-6",children:T.jsxs("div",{className:"relative",children:[T.jsxs("form",{onSubmit:A,onDragOver:f,onDragLeave:y,onDrop:d,className:`w-full flex items-center rounded-2xl bg-dark-surface/80 backdrop-blur-md border border-dark-border/60 overflow-hidden shadow-2xl focus-within:ring-2 focus-within:ring-accent-teal/40 focus-within:border-accent-teal/60 transition-all duration-300 ${l?"border-accent-teal/60 bg-accent-teal/5":""}`,role:"search",children:[T.jsx("div",{className:"pl-6 pr-3 flex items-center",children:T.jsx("svg",{className:"w-6 h-6 text-slate-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:T.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"})})}),T.jsx("input",{type:"search",value:n,onChange:C=>r(C.target.value),onFocus:()=>{const C=n.trim().toLowerCase();if(C){const s=o.filter(b=>b.toLowerCase().startsWith(C));a(s.length>0)}},onBlur:()=>setTimeout(()=>a(!1),150),placeholder:l?"Drop your .txt file here...":"Search for drugs, conditions, or ask questions...",className:"flex-1 min-w-0 py-4 px-6 bg-transparent text-slate-100 text-base placeholder-slate-400 focus:outline-none","aria-label":"Search by drug name"}),T.jsx("button",{type:"button",onClick:()=>{var C;return(C=i.current)==null?void 0:C.click()},className:"px-4 py-4 flex items-center justify-center text-slate-400 hover:text-accent-teal transition-colors duration-200","aria-label":"Upload .txt file for multi-drug search",title:"Upload .txt file for multi-drug search",children:T.jsxs("svg",{className:"w-5 h-5",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[T.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),T.jsx("polyline",{points:"14,2 14,8 20,8"}),T.jsx("line",{x1:"16",y1:"13",x2:"8",y2:"13"}),T.jsx("line",{x1:"16",y1:"17",x2:"8",y2:"17"}),T.jsx("polyline",{points:"10,9 9,9 8,9"})]})}),T.jsx("input",{ref:i,type:"file",accept:".txt",onChange:p,className:"hidden","aria-label":"File upload for multi-drug search"}),T.jsx("button",{type:"submit",className:"px-8 py-4 bg-gradient-to-r from-accent-teal to-accent-emerald text-white text-base font-semibold rounded-r-2xl hover:from-accent-emerald hover:to-accent-teal transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-dark-surface shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]",children:"Search"})]}),t&&g.length>0&&T.jsx("div",{className:"z-90 absolute left-0 right-0 top-full mt-3 rounded-2xl bg-dark-surface/95 backdrop-blur-md shadow-2xl overflow-hidden border border-dark-border/60 max-h-[200px] overflow-y-auto",children:g.map(C=>T.jsx("button",{type:"button",onClick:()=>{r(C),a(!1)},className:"w-full px-6 py-3 text-left text-slate-200 hover:bg-accent-teal/10 hover:text-accent-teal transition-colors duration-200 border-b border-dark-border/30 last:border-b-0",children:T.jsxs("div",{className:"flex items-center gap-3",children:[T.jsx("svg",{className:"w-4 h-4 text-slate-500",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:T.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"})}),C]})},C))})]})})}function wt({id:e,label:n,placeholder:r="Select...",value:t,onChange:a,options:l=[],multi:m=!1,openId:i,onOpen:o,disabled:g=!1,error:A,maxVisibleOptions:u=6}){var k;const p=h.useRef(null),f=h.useRef(null),y=i===e,[d,C]=h.useState({top:0,left:0,width:0}),[s,b]=h.useState(240),[c,D]=h.useState(""),[z,S]=h.useState(""),x=m?l.filter(B=>Array.isArray(t)&&t.includes(B.value)).map(B=>B.label).join(", "):((k=l.find(B=>B.value===t))==null?void 0:k.label)??"",I=m?!(Array.isArray(t)&&t.length):!x;m&&l.filter(B=>Array.isArray(t)&&t.includes(B.value));const P=(m?c.trim()===x.trim()?"":c.split(",").pop()??"":c).trim().toLowerCase(),J=P?l.filter(B=>B.label.toLowerCase().includes(P)):l,Ce=m?[...J].sort((B,w)=>{const E=Array.isArray(t)&&t.includes(B.value),U=Array.isArray(t)&&t.includes(w.value);return E===U?0:E?-1:1}):J.filter(B=>B.value!==t),le=5,q=()=>{if(!g){if(p.current){const B=p.current.getBoundingClientRect(),w=Math.max(120,window.innerHeight-B.bottom-12);C({top:B.bottom+4,left:B.left,width:B.width}),b(w)}m&&c.trim()===x.trim()&&D(""),o(e)}},re=B=>{if(m){const w=Array.isArray(t)?t:[];if(!w.includes(B)&&w.length>=le){S(`You can select up to ${le} options.`);return}const E=w.includes(B)?w.filter(me=>me!==B):[...w,B];a(E),S("");const U=l.filter(me=>E.includes(me.value)).map(me=>me.label).join(", ");D(U)}else a(t===B?"":B),o(null)},L=()=>{if(!m)return;const B=c.split(",").map(U=>U.trim()).filter(U=>U.length>0),w=new Map(l.map(U=>[U.label.toLowerCase(),U.value])),E=[];for(const U of B){const me=w.get(U.toLowerCase());if(me&&!E.includes(me)&&(E.push(me),E.length>=le))break}a(E),E.length>=le?S(`You can select up to ${le} options.`):S(""),D(E.length?l.filter(U=>E.includes(U.value)).map(U=>U.label).join(", "):"")};h.useEffect(()=>{if(!y)return;const B=w=>{var E,U;(E=p.current)!=null&&E.contains(w.target)||(U=f.current)!=null&&U.contains(w.target)||o(null)};return document.addEventListener("mousedown",B),()=>document.removeEventListener("mousedown",B)},[y,o]);const Le=h.useRef(!1);h.useEffect(()=>{if(!y&&m){c.trim()&&c.trim()!==x.trim()&&L();return}!y&&c!==x&&D(x),Le.current=y},[y,x,m,c]);const j=y&&T.jsx("div",{ref:f,role:"listbox",className:"fixed py-1 rounded-xl bg-dark-card min-w-[160px] overflow-y-auto z-[9999] shadow-dropdown-soft flex flex-col dropdown-menu",style:{top:d.top,left:d.left,width:d.width,minWidth:d.width,maxWidth:d.width,maxHeight:s},children:Ce.length===0?T.jsx("div",{className:"px-4 py-3 text-sm text-slate-400",children:"No options"}):Ce.map(B=>{const w=m?Array.isArray(t)&&t.includes(B.value):t===B.value;return T.jsx("button",{type:"button","aria-selected":w,title:B.label,onClick:()=>re(B.value),className:`
                block w-full px-4 py-2.5 text-left text-sm rounded-lg transition-colors
                hover:bg-dark-surface focus:bg-dark-surface focus:outline-none
                ${w?"bg-dark-surface text-slate-100 font-medium":"text-slate-300"}
              `,children:T.jsx("span",{className:"block truncate whitespace-nowrap",children:B.label})},B.value)})});return T.jsxs("div",{className:"relative w-full overflow-visible",children:[n&&T.jsx("label",{htmlFor:e,className:"block text-sm font-medium text-slate-300 mb-1.5",children:n}),T.jsxs("div",{className:"relative",children:[T.jsx("input",{ref:p,id:e,type:"text",value:y?c:I?"":x,onChange:B=>{D(B.target.value),y||q()},onFocus:()=>q(),onKeyDown:B=>{B.key==="Enter"&&(B.preventDefault(),L(),m||o(null))},placeholder:r,disabled:g,"aria-expanded":y,"aria-haspopup":"listbox",className:`
            w-full h-10 px-3 pr-10 rounded-xl
            bg-dark-surface text-left text-sm text-white placeholder-slate-500 transition-colors shadow-input-soft
            focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-dark-bg
            disabled:opacity-50 disabled:cursor-not-allowed
            font-normal
            ${A?"shadow-[0_0_0_1px_rgba(239,68,68,0.5)]":""}
          `}),T.jsx("span",{className:"pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400","aria-hidden":"true",children:T.jsx("svg",{className:`w-4 h-4 transition-transform ${y?"rotate-180":""}`,fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:T.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})}),!m&&t&&T.jsx("button",{type:"button",onClick:B=>{B.stopPropagation(),a(""),D("")},className:"absolute inset-y-0 right-8 flex items-center text-slate-400 hover:text-slate-200 transition-colors","aria-label":"Clear selection",children:T.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:T.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),G0.createPortal(j,document.body),A&&T.jsx("p",{className:"mt-1 text-xs text-red-400",role:"alert",children:A}),!A&&z&&T.jsx("p",{className:"mt-1 text-xs text-red-400",role:"alert",children:z})]})}function vo({id:e,name:n,label:r,checked:t,onChange:a,disabled:l}){return T.jsxs("label",{htmlFor:e,className:`
        inline-flex items-center gap-2 cursor-pointer select-none
        ${l?"opacity-50 cursor-not-allowed":""}
      `,children:[T.jsx("input",{type:"checkbox",id:e,name:n,checked:t,onChange:m=>a(m.target.checked),disabled:l,className:"sr-only","aria-checked":t}),T.jsx("span",{className:`
          w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors
          ${t?"bg-accent-teal border-accent-teal text-white":"border-dark-border bg-dark-surface text-transparent"}
        `,"aria-hidden":"true",children:t&&T.jsx("svg",{className:"w-3 h-3",fill:"currentColor",viewBox:"0 0 12 12",children:T.jsx("path",{d:"M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z"})})}),T.jsx("span",{className:"text-sm text-slate-300",children:r})]})}const wc=`treatment of bacterial infections\r
treatment of cough with mucus\r
treatment of sneezing and runny nose due to allergies\r
treatment of allergic conditions\r
treatment of anxiety\r
treatment of skin conditions with inflammation & itching\r
treatment of dry cough\r
treatment of gastroesophageal reflux disease (acid reflux)\r
treatment of peptic ulcer disease\r
treatment of piles\r
treatment of resistance tuberculosis (tb)\r
treatment of cough\r
treatment of hypertension (high blood pressure)\r
treatment of nausea\r
treatment of vomiting\r
treatment of motion sickness\r
treatment of parasitic infections\r
treatment of chronic obstructive pulmonary disease (copd)\r
treatment of panic disorder\r
pain relief\r
treatment of short term anxiety\r
treatment of anxiety disorder\r
hypertension (high blood pressure)\r
edema\r
low potassium\r
heart failure\r
prevention of heart attack and stroke\r
treatment of benign prostatic hyperplasia\r
treatment of vitamin d deficiency\r
treatment of osteoporosis\r
treatment of abdominal pain\r
chronic obstructive pulmonary disease (copd)\r
treatment of anal fissure\r
dry cough\r
high cholesterol\r
prevention of heart attack\r
treatment of heart failure\r
treatment of depression\r
treatment of syndromic treatment of vaginal discharge\r
prevention of angina (heart-related chest pain)\r
treatment of tuberculosis (tb)\r
neuropathic pain\r
treatment of migraine\r
treatment of fever\r
treatment of vitamin a deficiency\r
treatment and prevention of blood clots\r
treatment of angina (heart-related chest pain)\r
treatment of muscular pain\r
asthma\r
acne\r
herpes simplex virus infections\r
chickenpox\r
herpes labialis\r
shingles\r
genital herpes infection\r
appetite stimulant\r
treatment of respiratory tract disorders associated with viscid mucus\r
treatment of functional dyspepsia\r
treatment of edema\r
treatment of gout\r
treatment of kidney stone\r
treatment of acne\r
alzheimer's disease\r
heart attack prevention and high cholesterol\r
common cold\r
treatment of type 2 diabetes mellitus\r
erectile dysfunction\r
fever\r
cough\r
treatment of fungal infections\r
parkinson's disease\r
prevention of organ rejection in transplant patients\r
treatment of rheumatoid arthritis\r
severe allergic reactions\r
cardiac arrest\r
treatment of high cholesterol\r
opioid (morphine) dependence\r
treatment of male hypogonadism\r
diabetes\r
treatment of arrhythmia\r
prevention of migraine\r
medical abortion\r
anxiety disorder\r
plaque psoriasis\r
diarrhea\r
prevention of stroke\r
treatment of neuropathic pain\r
schizophrenia\r
mania\r
treatment of erectile dysfunction\r
treatment of eye infection with inflammation\r
treatment of insomnia\r
treatment of jet lag\r
treatment of common cold\r
treatment of dry eyes\r
treatment of prevention of heart attack and stroke\r
fungal nail infections\r
alcohol addiction\r
acidity\r
heartburn\r
stomach ulcers\r
skin conditions with inflammation & itching\r
treatment of fungal skin infections\r
treatment of dandruff\r
treatment of bacterial eye infections\r
treatment of primary biliary cirrhosis\r
treatment of gallbladder stones\r
general anaesthesia\r
peptic ulcer disease\r
attention deficit hyperactivity disorder (adhd)\r
treatment of worm infections\r
treatment of hay fever\r
treatment of allergic skin conditions\r
osteoporosis\r
treatment of eye infections by herpes simplex virus\r
treatment of vertigo\r
treatment of mouth ulcers\r
glaucoma\r
ocular hypertension\r
bacterial infections\r
bloating\r
nutritional deficiencies\r
psoriasis\r
treatment of glaucoma\r
treatment of heart attack\r
treatment of ischemic stroke\r
treatment of pulmonary embolism\r
post-operative eye pain and inflammation\r
anxiety\r
treatment of allergic conjunctivitis\r
fungal skin infections\r
treatment of myopia\r
treatment of uveitis\r
vitamin b12 deficiency\r
nausea and vomiting due to chemotherapy\r
dysentery\r
sneezing and runny nose due to allergies\r
worm infections\r
tuberculosis (tb)\r
depression\r
bipolar disorder\r
treatment of eczema\r
treatment of cancer\r
treatment of skin disorders\r
diabetic nerve pain\r
acute promyelocytic leukaemia\r
arrhythmia\r
abdominal cramp\r
hormone replacement therapy\r
treatment of female infertility\r
local anesthesia (numb tissues in a specific area)\r
treatment of hair loss\r
bed-wetting\r
dry eyes\r
treatment of anemia due to chronic kidney disease\r
treatment of anemia due to cancer chemotherapy\r
hyperthyroidism\r
treatment of indigestion\r
treatment of ear infection\r
allergic eye disease\r
treatment of menstrual pain\r
treatment of abdominal cramp\r
treatment of asthma\r
treatment and prevention of chronic obstructive pulmonary disease (copd)\r
breast cancer\r
treatment of pain due to muscle spasm\r
treatment of high calcium levels in the blood\r
treatment of hyperparathyroidism\r
treatment of melasma\r
cancer of colon and rectum\r
non-small cell lung cancer\r
kidney cancer\r
brain tumor\r
ovarian cancer\r
rheumatoid arthritis\r
treatment of liver  disease\r
pulmonary arterial hypertension (pah)\r
treatment of alcohol addiction\r
treatment of vitamin e deficiency\r
cough with mucus\r
treatment and prevention of heart attack\r
treatment and prevention of stroke\r
pancreatic enzyme deficiency\r
narcolepsy (uncontrollable daytime sleepiness)\r
hair loss\r
treatment of nutritional deficiencies\r
migraine\r
epilepsy/seizures\r
high blood pressure with high cholesterol\r
treatment of potassium deficiency\r
high phosphate levels in blood\r
treatment of diarrhea\r
melasma\r
treatment of epilepsy/seizures\r
treatment of premature labor\r
treatment of recurrent miscarriage\r
leg ulcers\r
diabetic ulcers\r
low blood pressure\r
prostate cancer\r
cancer\r
chronic immune thrombocytopenia\r
ankylosing spondylitis\r
ulcerative colitis\r
crohn’s disease\r
skeletal muscle relaxation during surgery\r
huntington's disease\r
treatment of acidity\r
treatment of heartburn\r
treatment of stomach ulcers\r
morning sickness\r
allergic conditions\r
treatment of patent ductus arteriosus (pda)\r
treatment of inflammatory conditions\r
treatment of autoimmune conditions\r
treatment of intestinal ulcers\r
female infertility\r
prevention of premature labor\r
malaria\r
pain due to muscle spasm\r
treatment of bacterial eye / ear infections\r
treatment of post menopausal osteoporosis\r
short term anxiety\r
alcohol withdrawal\r
muscle pain\r
treatment of ocular hypertension\r
skin infections\r
treatment of skin infections\r
blood cancer\r
treatment of myelodysplastic syndrome\r
treatment of irritable bowel syndrome\r
gastroesophageal reflux disease (acid reflux)\r
abdominal pain\r
treatment of iron overload\r
treatment of nausea and vomiting in pregnancy\r
treatment of acute migraine headache\r
bradycardia\r
organophosphate poisoning\r
wilson's disease\r
obsessive-compulsive disorder\r
treatment of narcolepsy (uncontrollable daytime sleepiness)\r
heart attack\r
cognitive enhancer\r
skin disorders\r
mouth ulcers\r
psoriatic arthritis\r
osteoarthritis\r
severe anxiety\r
treatment of severe allergic reactions\r
treatment of rheumatic disorder\r
treatment of eye disorders\r
treatment of parkinson's disease\r
treatment of overactive bladder (oab) symptoms\r
treatment of systemic lupus erythematosus (sle)\r
treatment of severe acute pain\r
infectious diarrhea\r
polycystic ovarian syndrome (pcos)\r
swelling\r
nasal congestion (blocked nose)\r
bacterial eye infections\r
acromegaly\r
carcinoid tumours\r
bleeding esophageal varices\r
treatment of hiv infection\r
treatment of heavy menstrual bleeding\r
treatment of pain during menstruation\r
treatment of endometriosis\r
treatment of premenstrual syndrome (pms)\r
treatment of constipation\r
treatment of chronic hepatitis b virus (hbv) infection\r
hypercalcemia\r
opioid dependence\r
bacterial skin infections\r
treatment of breast cancer\r
treatment of pancreatic cancer\r
treatment of lung cancer\r
treatment of kidney cancer\r
treatment of bipolar disorder\r
hiv infection\r
pain due to smooth muscle spasm\r
treatment of headache\r
contraception\r
angina (heart-related chest pain)\r
treatment of bleeding\r
calcium deficiency\r
blood cancer (chronic myeloid leukaemia)\r
blood cancer (acute lymphocytic leukemia)\r
gastrointestinal stromal tumour\r
iron deficiency anemia\r
treatment of vitamin c deficiency\r
treatment of meniere's disease\r
preservative\r
prevention of infections after chemotherapy\r
eye examination\r
vitamin & mineral deficiency\r
treatment of diabetic nerve pain\r
nephrotic syndrome\r
obesity\r
treatment of respiratory disease with excessive mucus\r
moderate to severe pain\r
multiple sclerosis (ms)\r
rheumatic disorder\r
treatment of nasal allergy symptoms\r
treatment and prevention of motion sickness\r
treatment of nasal congestion (blocked nose)\r
arthralgia (joint pain)\r
treatment of diabetic kidney disease\r
treatment of respiratory tract infection\r
treatment of redness and swelling in the eye\r
treatment of polycystic ovarian syndrome (pcos)\r
prevention of blood clots\r
deep vein thrombosis\r
pulmonary embolism\r
trigeminal neuralgia\r
treatment of pheochromocytoma\r
indigestion\r
vitiligo\r
acute renal failure\r
cerebral edema (accumulation of excessive fluid in the brain)\r
stroke\r
treatment of drug induced abnormal movements\r
benign prostatic hyperplasia\r
treatment of schizophrenia\r
treatment of mania\r
pancreatic cancer\r
treatment of fibromyalgia\r
apnea of prematurity\r
treatment of psoriasis\r
filariasis\r
treatment of thrombophlebitis\r
smoking addiction\r
testicular cancer\r
wilms' tumor\r
gestational trophoblastic neoplasia\r
ewing's sarcoma\r
treatment of osteoarthritis\r
multiple myeloma\r
treatment of stroke\r
treatment of head injury\r
treatment of alzheimer's disease\r
treatment of dementia in parkinson's disease\r
malignant pleural mesothelioma\r
treatment of severe bacterial infections\r
wrinkles\r
restless leg syndrome\r
treatment of moderate to severe pain\r
treatment of post-operative eye pain and inflammation\r
diagnostic agent\r
dementia in parkinson's disease\r
age related memory loss\r
head injury\r
eye anesthesia\r
treatment of swelling\r
hypotension following spinal anesthesia\r
treatment of obsessive-compulsive disorder\r
vitamin c deficiency\r
treatment and prevention of asthma\r
treatment and prevention of calcium deficiency\r
treatment of severe anxiety\r
muscle relaxation\r
nausea\r
treatment of softening of earwax\r
treatment of eye infection\r
prevention of asthma\r
treatment of infertility due to anovulation\r
treatment of calcium deficiency\r
muscle spasm\r
epilepsy\r
high triglycerides\r
hodgkin’s disease\r
parasitic infections\r
constipation\r
small cell lung cancer\r
herpes zoster\r
sedative\r
controlling heart failure\r
lepra reaction\r
vertigo\r
bleeding\r
treatment of non-small cell lung cancer\r
uveitis\r
vomiting\r
irritable bowel syndrome\r
treatment of pernicious anemia\r
peripheral vascular disease\r
treatment of hepatic encephalopathy\r
severe acute pain\r
treatment of bacterial skin infections\r
blood cancer (chronic lymphocytic leukemia)\r
urinary bladder cancer\r
treatment of premature ejaculation\r
prevention of rheumatic fever\r
treatment of post traumatic stress disorder\r
treatment of premenstrual dysphoric disorder\r
treatment of status epilepticus\r
cancer of head and neck\r
premenstrual syndrome (pms)\r
treatment of muscle spasms of the urinary tract\r
treatment of varicose veins\r
treatment of duchenne muscular dystrophy(dmd)\r
non-hodgkin lymphoma (nhl)\r
eczema\r
treatment of bloating\r
lennox–gastaut syndrome\r
hairy cell leukemia\r
diabetes insipidus\r
treatment of dryness in the mouth after radiotherapy of head and neck cancer\r
treatment of anemia due to folic acid deficiency\r
treatment and prevention of epilepsy/seizures\r
drug induced abnormal movements\r
heavy menstrual bleeding\r
anesthesia\r
malignant melanoma\r
bacterial eye / ear infections\r
improving abdominal pain\r
insomnia\r
treatment of parasitic worm infections\r
treatment of ear pain\r
treatment of dental pain\r
treatment of filariasis\r
immunoglobulins deficiency\r
treatment of urinary retention\r
treatment of ulcerative colitis\r
overactive bladder (oab) symptoms\r
treatment of impetigo\r
mantle-cell lymphoma\r
wound infection\r
gout\r
treatment of vitamin b12 deficiency\r
treatment of syphilis\r
high levels of prolactin\r
managing hypoglycemia (low blood sugar)\r
cervical cancer\r
cancer of mouth, nasopharynx and paranasal sinuses, larynx, oesophagus\r
skin cancer\r
post menopausal osteoporosis\r
meniere's disease\r
stomach cancer\r
head and neck cancer\r
treatment of ovarian cancer\r
treatment of prostate cancer\r
treatment of dermatitis\r
treatment of post operative pain\r
motion sickness\r
cervical dystonia\r
treatment of pain relief\r
treatment of methaemoglobinemia\r
treatment of corneal inflammation\r
treatment of corneal ulcer\r
lung cancer\r
conscious sedation during diagnostic or therapeutic procedures\r
bipolar depression\r
treatment of uterine fibroids\r
treatment of precocious puberty (premature puberty)\r
treatment of amenorrhea\r
treatment of abnormal uterine bleeding\r
treatment of benign fibrocystic breast disease\r
male infertility\r
treatment and prevention of post menopausal osteoporosis\r
hypersensitivity\r
inflammation of gums\r
dental cavities\r
eye infection\r
uterine fibroids\r
treatment of hypertensive emergency\r
treatment of muscle spasm\r
treatment of epilepsy\r
treatment of alcohol withdrawal\r
treatment of eye pain\r
treatment of idiopathic pulmonary fibrosis\r
treatment of dental cavities\r
induction of labour\r
treatment of inflammation of gums\r
male hypogonadism\r
treatment of high levels of prolactin\r
treatment of post-delivery bleeding\r
interstitial cystitis\r
treatment of intermittent claudication\r
prevention of postpartum bleeding\r
panic disorder\r
subarachnoid haemorrhage\r
treatment of liver cancer\r
treatment of thyroid cancer\r
colicky pain\r
dementia\r
tinnitus (ringing in the ears)\r
respiratory tract disorders associated with viscid mucus\r
prevention of post menopausal osteoporosis\r
intermittent claudication\r
cytomegalovirus infection\r
dry mouth after radiotherapy of head and neck cancer\r
heart attack prevention and high blood pressure\r
dermatitis\r
softening of earwax\r
treatment of muscle cramps\r
idiopathic pulmonary fibrosis\r
granulomatosis with polyangiitis\r
microscopic polyangiitis\r
treatment of crohn’s disease\r
treatment of ankylosing spondylitis\r
autologous stem cell transplant\r
sickle cell anemia\r
irrigant during prostate and bladder surgery\r
treatment of blood cancer\r
myasthenia gravis\r
paralytic ileus\r
post-operative urinary retention\r
reversal of effect of skeletal muscle relaxant  after surgery\r
severe chronic pain\r
relapsing forms of multiple sclerosis (ms)\r
myelodysplastic syndrome\r
infections\r
diabetes with high cholesterol`,Rc=`Vomiting\r
Nausea\r
Abdominal pain\r
Diarrhea\r
Headache\r
Drowsiness\r
Dizziness\r
Sleepiness\r
Dryness in mouth\r
Skin rash\r
Flu-like symptoms\r
Sedation\r
Upset stomach\r
Constipation\r
Loss of appetite\r
Gastrointestinal disturbance\r
Application site reactions (burning, irritation, itching and redness)\r
Fatigue\r
Orthostatic hypotension (sudden lowering of blood pressure on standing)\r
Erectile dysfunction\r
Enlarged salivary gland\r
Unusual production of breast milk in women and men\r
Tremors\r
Palpitations\r
Increased heart rate\r
Muscle cramp\r
Balance disorder (loss of balance)\r
Stomach pain\r
Flatulence\r
Leg cramps\r
Confusion\r
Breast enlargement in male\r
Increased creatinine level in blood\r
Ankle swelling\r
Flushing (sense of warmth in the face, ears, neck and trunk)\r
Slow heart rate\r
Edema (swelling)\r
Tiredness\r
Cold extremities\r
Bloating\r
Indigestion\r
Sweating\r
Hives\r
Stomach pain/epigastric pain\r
Heartburn\r
Anal irritation\r
Dyspepsia\r
Joint pain\r
Nasopharyngitis (inflammation of the throat and nasal passages)\r
Pain in extremities\r
Urinary tract infection\r
Abnormal liver function tests\r
Difficulty in urination\r
Weight gain\r
Blurred vision\r
Uncoordinated body movements\r
Depression\r
Memory impairment\r
Taste change\r
Aggressive behavior\r
Nasal congestion (stuffy nose)\r
Decreased libido\r
Speech disorder\r
Paresthesia (tingling or pricking sensation)\r
Abnormality of voluntary movements\r
Loss of accommodation\r
Atrioventricular block\r
Micturition disorders\r
Abnormal ECG\r
Decreased sodium level in blood\r
No common side effects seen\r
Lightheadedness\r
Hemorrhage\r
Decreased blood pressure\r
Fever\r
Photophobia\r
Muscle pain\r
Weakness\r
Dehydration\r
Decreased magnesium level in blood\r
Decreased calcium level in blood\r
Increased blood uric acid\r
Burning sensation\r
Tingling\r
Rash\r
Breathlessness\r
Pulmonary hypertension (high blood pressure)\r
Hypersensitivity\r
Increased glucose level in blood\r
Increased liver enzymes\r
Hypoglycemia (low blood glucose level)\r
Cough\r
Genital fungal infection\r
Back pain\r
Altered blood lipid level\r
Insomnia (difficulty in sleeping)\r
Hallucination\r
Peripheral edema\r
Decreased white blood cell count\r
Increased bleeding tendency\r
Infection\r
Drug withdrawal syndrome\r
Anxiety\r
Nervousness\r
Injection site reactions (pain, swelling, redness)\r
Acne\r
Voice change\r
Stomach cramp\r
Uterine contractions\r
Menorrhagia (heavy menstrual bleeding)\r
Nightmares\r
Upper respiratory tract infection\r
Skin peeling\r
Erythema (skin redness)\r
Itching\r
Dry skin\r
Burning sensation at the site of application\r
Visual disturbance\r
Change in bowel habits\r
Decreased appetite\r
Abdominal bloating\r
Akathisia (inability to stay still)\r
Increased saliva production\r
Parkinsonism\r
Restlessness\r
Eye irritation\r
Eye discomfort\r
Hepatitis (viral infection of liver)\r
Reye's syndrome like symptoms\r
Anemia (low number of red blood cells)\r
Blood in urine\r
Bruise\r
Nosebleeds\r
Hematoma\r
Injection site reaction\r
Increased creatine phosphokinase (CPK) level in blood\r
Inflammation of the nose\r
Hair loss\r
Conjunctivitis\r
Runny nose\r
Sore throat\r
Musculoskeletal (bone, muscle or joint) pain\r
Eye redness\r
Stinging sensation\r
Bleeding under the skin\r
Vertigo\r
Hypotension (low blood pressure)\r
Fast heart rate\r
Increased calcium level in blood\r
Increased calcium in urine\r
Increased phosphate level in blood\r
Weight loss\r
Bitter taste\r
Stiffness\r
Glucose intolerance\r
Decreased potassium level in blood\r
Burning eyes\r
Gastrointestinal bleeding\r
Bleeding\r
Increased potassium level in blood\r
High blood pressure\r
Muscle damage\r
Tachycardia\r
Increased prolactin level in blood\r
Urinary retention\r
Muscle stiffness\r
Skin irritation\r
Dry lips\r
Pale red skin\r
Increased sensitivity to light\r
Numbness\r
Chest pain\r
Allergic reaction\r
Limited data available\r
Sleep disorder\r
Chills\r
Bone pain\r
Muscle spasm\r
Vascular occlusion\r
Injection site irritation\r
Stomatitis (Inflammation of the mouth)\r
Decreased white blood cell count (lymphocytes)\r
Blood clot in the blood vessels\r
Scaling\r
Delayed ejaculation\r
Anorgasmia (decreased orgasm)\r
Low sexual desire\r
Skin burn\r
Sinus inflammation\r
Hot flashes\r
Osteoporosis\r
Increased blood urea\r
Reduced visual acuity\r
Dry eye\r
Ocular hyperemia\r
Eye pain\r
Eye twitching\r
Subconjunctival hemorrhage\r
Transient stinging\r
Transient burning\r
Corneal edema\r
Iritis (inflammation of the middle layer of the eye)\r
Eye inflammation\r
Superficial keratitis\r
Eye infection\r
Otitis media (infection of ear)\r
Hypoglycaemia (low blood sugar level) in combination with insulin or sulphonylurea\r
Gastro-esophageal reflux disease\r
Sinus infection\r
Skin ulcer\r
Lip inflammation\r
Rectal bleeding\r
Protein in urine\r
Increased hair growth\r
Renal dysfunction\r
Irritation\r
Frequent urge to urinate\r
Convulsion\r
Gastrointestinal irritation\r
Irritability\r
Increased production of urine\r
Shakiness\r
Increased gastric acid secretion\r
Increased uric acid level in blood\r
Increased blood lipid level\r
Electrolyte imbalance\r
Sexual dysfunction\r
Conjunctival hyperemia\r
Eye itching\r
Follicular conjunctivitis\r
Allergic reaction in eye\r
Eyelid inflammation\r
Corneal erosion\r
Visual disorder\r
Conjunctival blanching\r
Gastrointestinal discomfort\r
Metallic taste\r
Numbness of extremity\r
Anger\r
Fall\r
Impaired coordination\r
Altered walking\r
Stomach discomfort\r
Increased transaminase level in blood\r
Ecchymosis (discoloration of the skin resulting from bleeding underneath)\r
Postoperative bleeding\r
Blood in stool\r
Upper abdominal pain\r
Increased white blood cell count (eosinophils)\r
Low blood platelets\r
Purpura\r
Agranulocytosis (deficiency of granulocytes in the blood)\r
Ringing in ear\r
Stomach inflammation\r
Dystonia (involuntary muscle contractions)\r
Fear\r
Discomfort when urinating\r
Burning sensation in eye\r
Mouth sore\r
Eye disorder\r
Increased thirst\r
Arrhythmia (irregular heartbeats)\r
Nail disorder\r
Uterine cramps\r
Infection following abortion\r
Uterine bleeding\r
Thickened respiratory tract secretions\r
Chalky taste\r
Bronchitis (inflammation of the airways)\r
Lethargy\r
Apnea (absence of breathing)\r
Skin bleeding\r
Cardiovascular complications\r
Metabolic disorder\r
Hiccup\r
Decreased sperm count\r
Cushing syndrome\r
Tingling sensation of extremity\r
Polyuria\r
Transient myopia\r
Metabolic acidosis\r
Red spots or bumps\r
Dark colored stool\r
Glycosuria\r
Hepatic insufficiency\r
Flaccid paralysis\r
Photosensitivity\r
Elevated creatine kinase\r
Diabetes\r
Increased white blood cell count\r
Abdominal discomfort\r
Abdominal distension\r
Esophageal bleeding\r
Nasal inflammation\r
Lung damage\r
Congestive cardiac failure\r
Retrograde ejaculation\r
Breast enlargement\r
Altered libido\r
Slurred speech\r
Fungal infection of mouth\r
Pharyngitis\r
Pneumonia\r
Hot flushes\r
Ejaculation disorder\r
Impotence\r
Breast tenderness in male\r
Allergy\r
Mood changes\r
Injection site pain\r
Procedural hypotension (low blood pressure)\r
Thromboembolism\r
Urticaria\r
Changes in serum aminotransferase levels\r
Decreased creatinine clearance\r
Increased lipase in the blood\r
Hypertrichosis (excessive hair growth)\r
Dermatitis\r
Fluid retention\r
Allergic conjunctivitis\r
Trembling\r
Febrile response\r
Vaginal discharge\r
Urinary incontinence\r
Abnormal menstrual bleeding\r
Pain behind eyes\r
Accomodation disorder\r
Double vision\r
Muscle weakness\r
Aggravation of depression\r
Agitation\r
Delirium (acute confusional state)\r
ECG changes\r
Hypomania\r
Increased appetite\r
Mania\r
Altered blood sugar level\r
Viral infection\r
Volume depletion\r
Systemic hypertension (high blood pressure)\r
Fungal infection of oropharynx\r
Application site itching\r
Psychosis\r
Reduced bronchial secretions\r
Application site pain\r
Abnormal hair growth\r
Obesity\r
Respiratory tract infection\r
Abnormal sensation in eyes\r
Unsteadiness\r
Reduction in bone density\r
Behavioral changes\r
Increased risk of infection\r
Ovarian hyperstimulation syndrome\r
Lower abdominal pain\r
Pharyngeal edema\r
Pharyngeal pain\r
Change in color vision\r
Decreased vision\r
Sore eye\r
Teary eyes\r
Increased sweating\r
Urine discoloration\r
Muscle coordination impaired\r
Ischemic heart disease\r
Heart attack\r
Abnormal behavior\r
Increased respiratory rate\r
Nystagmus (involuntary eye movement)\r
Tonic-clonic seizures\r
Dry nose\r
Application site irritation\r
Limb pain\r
Pain\r
Decreased white blood cell count (neutrophils)\r
Peripheral neuropathy (tingling and numbness of feet and hand)\r
Lipodystrophy (skin thickening or pits at the injection site)\r
Hypercholesterolemia (high cholesterol)\r
Increased triglyceride level in blood\r
Elevated creatinine kinase\r
Elevated levels of serum amylase\r
Breast tenderness\r
Vaginal spotting\r
Abdominal cramp\r
Foreign body sensation\r
Abnormal dreams\r
Ear, nose, and throat (ENT) infections\r
Altered liver function test\r
Joint swelling\r
Increased levels of blood fat\r
Stomach irritation\r
Extrapyramidal symptoms\r
General discomfort\r
Watery eyes\r
Postural hypotension (low blood pressure)\r
Dilatation of pupil\r
Excessive thirst\r
Reduce bronchial secretion\r
Joint stiffness\r
Breast pain\r
Irregular uterine bleeding\r
Ear discomfort\r
Increased lactate dehydrogenase level in blood\r
Oropharyngeal pain\r
Breathing problems\r
Stinging in the eyes\r
Common cold\r
Swelling of hands\r
Feet swelling\r
Thrombophlebitis\r
Anorgasmia (decreased orgasm) in women\r
Shivering\r
Oral ulcer\r
Bronchospasm\r
Esophagitis\r
Nasal irritation\r
Inability to concentrate\r
Throat irritation\r
Chest tightness\r
Wheezing\r
Coughing up blood\r
Cold skin\r
Mouth swelling\r
Anal ulcers\r
Abnormal liver function\r
Mouth ulcer\r
Sepsis\r
Increased facial sebum production\r
Acneiform dermatitis\r
Excessive hair growth on face\r
Body odor\r
Premature atrial contractions\r
Ventricular premature contractions\r
Hoarseness of voice\r
Raynaud's phenomenon\r
Thinning of skin\r
Jaundice\r
Scleral icterus\r
Elevated serum glutamic oxaloacetic transaminase\r
Elevated serum glutamic pyruvic transaminase\r
Increased bilirubin in the blood\r
Dyslipidemia\r
Body ache\r
Glossitis (tongue inflammation)\r
Inflammation of the rectum\r
Dry throat\r
Glaucoma\r
Difficulty in paying attention\r
Abnormal eye sensation\r
Neuropathy\r
Breast discomfort\r
Fainting\r
Memory loss\r
Feeling thirsty\r
Gastrointestinal disorder\r
Kidney damage\r
Liver damage\r
Extrasystoles\r
Influenza like syndrome\r
Yawning\r
Sinus pain\r
Flushing of skin\r
Decreased level of thyroid hormones\r
Difficulty in speaking\r
Painful blisters on hands and feet\r
Anaphylactic reaction\r
Aggression\r
Drug tolerance\r
Luminous phenomena (Enhanced brightness)\r
Punctate keratitis\r
Conjunctival inflammation\r
Visual impairment\r
Color blindness\r
Impaired concentration\r
Feeling sick\r
Gout flares\r
Discoloration of skin\r
Hair discoloration\r
Skin atrophy\r
Skin exfoliation\r
Absence of menstrual periods\r
Gastrointestinal inflammation\r
Low energy\r
Menstrual disorder\r
Abnormal involuntary movements\r
Sinus disorder\r
Nasal discomfort\r
Migraine\r
Allergic dermatitis\r
Decreased cholesterol level in blood\r
Decreased copper level\r
Fat in stool\r
Bowel incontinence\r
Flatus with discharge\r
Oily spotting\r
Increased urge to pass bowels\r
Oily evacuation\r
Increased bowel movements\r
Cramps\r
Facial hair growth\r
Decreased blood cells (red cells, white cells, and platelets)\r
Abnormal vision\r
Increased aspartate aminotransferase\r
Increased alkaline phosphatase level in blood\r
Foreign body sensation in eyes\r
Increased intraocular pressure\r
Coordination disorder\r
Hemiparesis (weakness on one side of the body)\r
Burping\r
Bacterial infection\r
Skin discoloration\r
Contact dermatitis\r
Mucosal inflammation\r
Angioedema (swelling of deeper layers of skin)\r
Irregular menstrual cycle\r
Respiratory tract inflammation\r
Abnormal gait\r
Bone fracture\r
Dark colored urine\r
Epigastric pain\r
Influenza\r
Enlarged ovary\r
Metrorrhagia (menstrual bleeding at irregular intervals)\r
Deafness\r
Low albumin level in blood\r
Blisters on skin\r
Gastroenteritis\r
Psychomotor impairment\r
Peripheral ischemia\r
Vasoconstriction of the extremities\r
Goiter (enlarged thyroid gland)\r
Sleep disturbance\r
Hyperactivity\r
Blisters on fingers/feet\r
Reflex bradycardia\r
Excitation\r
Neck pain\r
Hypertensive crisis\r
Conjunctival sensitivity\r
Preterm and low birth weight infants\r
Myocardial infarction\r
Subarachnoid hemorrhage\r
Abnormal sensation\r
Swelling of legs\r
Eye toxicity\r
Eyelid itching\r
Eyelid swelling\r
Conjunctival edema\r
Optic neuritis\r
Posterior subcapsular cataract\r
Delayed wound healing\r
Secondary infections\r
Dry cough\r
Injection site bleeding\r
Decrease in blood pressure\r
Difficulty in swallowing\r
Muscle twitching\r
Euphoria (feeling of intense excitement and happiness)\r
Neuropsychiatric symptoms\r
Auto-antibody formation\r
Cataract\r
Skin pain\r
Worsening of a pre-existing breathing problem\r
Swelling\r
Psychiatric disturbances\r
Sodium retention\r
Hypertrichosis lanuginosa\r
Decreased hemoglobin\r
Decreased immunoglobulins in infants\r
Pancreatic inflammation\r
Increased androgen levels\r
Ring scotoma\r
Lacrimation (flow of tears)\r
Enlarged heart\r
Cardiac failure\r
Azotemia (increased nitrogen containing compounds level in blood)\r
Nephritic syndrome\r
Abnormal faces in children\r
Irritation of ear\r
Allergic skin rash\r
Interstitial pneumonia\r
Nail discoloration\r
Pulmonary fibrosis\r
Rigors\r
Scratch dermatitis\r
Skin pigmentation\r
Fracture\r
Ear pain\r
Altered laboratory test values\r
Psoriasis\r
Heart failure\r
Flakes on scalp\r
Pain in the chest, arm, or shoulder\r
Burning sensation in mouth\r
Myelodysplastic syndrome\r
Acute myeloid leukemia (blood cancer)\r
Chromaturia (abnormal coloration of urine)\r
Feeling hot\r
Testicular atrophy\r
Excessive salivation\r
Intestinal ulcer\r
Easy bruise\r
Growth retardation\r
Excitement\r
Hangover\r
Bruising\r
Subdural hematoma\r
Second primary malignancies\r
Tingling sensation\r
Muscle contraction\r
Gingival hypertrophy (gum enlargement)\r
Softening of bones\r
Constriction of pupil\r
Vaginal bleeding\r
Mood swings\r
Endometrial hyperplasia\r
Nasal dryness\r
Staining of teeth\r
Ear disorder\r
Renal impairment\r
Hearing loss\r
Valvulopathy and related disorders\r
Gastritis\r
Prostate enlargement\r
Increased alertness\r
Injection site swelling\r
Withdrawal symptoms\r
Abnormal stool\r
Bleeding disorder\r
Blisters\r
Salpingitis\r
Fungal infection\r
Irregular vaginal bleeding\r
Skin lesion\r
Dryness\r
Stretch marks\r
Hair follicle inflammation\r
Hypopigmentation\r
Allergic contact dermatitis\r
Rosacea\r
Hypothalamic-pituitary-adrenal axis suppression\r
Telangiectasia\r
Pain in extremity\r
Palmar-plantar erythrodysesthesia syndrome\r
Decrease in body weight\r
Generalized pain\r
Decreased phosphate level in blood\r
Muscle disorders\r
Abnormal phosphorous level in blood\r
Oral infections\r
Vaginal itching\r
Vaginal yeast infection\r
Vaginal burning sensation\r
Seizure\r
Anticholinergic effects\r
Hand-foot syndrome\r
Black colored stool\r
Injection site allergic reaction\r
Skin and cutaneous disorders\r
Prolonged QT interval\r
Gastrointesinal symptoms\r
Infusion site reaction\r
Lymphopenia\r
Bone marrow suppression\r
Granulocytopenia\r
Brain swelling\r
Hemiplegia (paralysis of one side of the body)\r
Oligospermia (low sperm count)\r
Cycloplegia (paralysis of the ciliary muscle of the eye)\r
Reduced sweating\r
Application site redness\r
Adrenal insufficiency\r
Application site burning\r
Pale skin\r
Cerebral hemorrhage\r
Pelvic pain\r
Respiratory disorder\r
Fever due to low white blood cell count (neutrophils)\r
Hematological disorder\r
Eating disorder\r
Myelosuppression\r
Febrile neutropenia\r
Angina (heart related chest pain)\r
Decreased immunity\r
Blood clots\r
Gout\r
Nasal ulceration\r
Abnormal kidney function test\r
Injection site inflammation\r
Local site pain\r
Decreased cardiac function\r
Ischemia\r
Feeling of discomfort\r
Low urine output\r
Gum swelling\r
Liver injury\r
Skin staining\r
Genital itching\r
Vulvovaginal discomfort\r
Pain during periods\r
Vaginal inflammation\r
Balanitis\r
Increased hematocrit\r
Altered frequency of urination\r
Abnormal hair growth on a women face and body\r
Itchy scalp\r
Nerve pain\r
Respiratory depression\r
Rigidity\r
Infusion reaction\r
Ulcer\r
Uterine tachysystole\r
Uterine hyperstimulation\r
Anal itching\r
Suicidal behaviors\r
Lung infection\r
Petechiae (red or purple spot caused by bleeding into the skin)\r
Dark yellow to brown discoloration of urine\r
Gastrointestinal motility disorder\r
Fungal infections in the mouth\r
Thrush\r
Paronychia\r
Cold symptoms\r
Leg pain\r
Accidental injury`,ti=e=>{if(!e)return[];const n=new Set;return e.split(/\r?\n/).map(r=>r.trim()).filter(r=>r.length>0).filter(r=>{const t=r.toLowerCase();return n.has(t)?!1:(n.add(t),!0)}).map(r=>({value:r,label:r}))},Ec=ti(wc),Lc=ti(Rc),Fc=ti(Q0),Nc=[{value:"pregnancy",label:"Pregnancy"},{value:"renal_impairment",label:"Renal impairment"},{value:"hepatic_impairment",label:"Hepatic impairment"},{value:"cardiac_risk",label:"Cardiac risk"},{value:"organ_function_flags",label:"Organ function flags"},{value:"allergy_history",label:"Allergy history"}],Gc={age:"",sex:"",primaryCondition:[],sideEffects:[],existingDrugs:"",contraIndications:[]},Oc=h.forwardRef(function({onGetRecommendations:n,recommendations:r,recommendationError:t,isSubmitting:a},l){const[m,i]=h.useState(Gc),[o,g]=h.useState({}),[A,u]=h.useState(null);h.useImperativeHandle(l,()=>({resetForm(){i({age:"",sex:"",primaryCondition:"",sideEffects:[],existingDrugs:"",contraIndications:[]}),g({}),u(null)}}),[]);const p=h.useCallback((d,C)=>{i(s=>({...s,[d]:C})),g(s=>({...s,[d]:void 0}))},[]),f=h.useCallback(()=>{const d={},C=Number(m.age);return m.age===""||m.age==null?d.age="Age is required":Number.isNaN(C)||C<=0?d.age="Age must be greater than 0":C>150&&(d.age="Please enter a valid age"),g(d),Object.keys(d).length===0},[m.age]),y=h.useCallback(async()=>{!m.primaryCondition||m.primaryCondition.length===0||await n(m)},[m,n]);return T.jsxs("article",{className:"w-full max-w-md rounded-3xl bg-dark-card overflow-visible shadow-float-lg",children:[T.jsx("header",{className:"bg-dark-surface/80 px-5 py-3.5 rounded-t-3xl shadow-[0_1px_0_0_rgba(0,0,0,0.06)]",children:T.jsx("h2",{className:"text-base font-medium text-slate-100 tracking-tight",children:"Enter Patient Details"})}),T.jsxs("form",{className:"p-5 space-y-4 overflow-visible rounded-b-3xl bg-dark-card",onSubmit:d=>{d.preventDefault(),y()},children:[T.jsxs("div",{className:"flex flex-wrap items-center gap-4",children:[T.jsxs("div",{className:"w-1/2 min-w-[120px]",children:[T.jsx("input",{id:"patient-age",type:"number",min:1,max:150,value:m.age,onChange:d=>p("age",d.target.value),onBlur:()=>m.age&&f(),placeholder:"Age",className:"w-full h-10 px-3 rounded-xl bg-dark-surface text-slate-100 text-sm placeholder-slate-500 shadow-input-soft focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-dark-card invalid:shadow-[0_0_0_1px_rgba(239,68,68,0.5)]","aria-invalid":!!o.age,"aria-describedby":o.age?"age-error":void 0,"aria-label":"Age"}),o.age&&T.jsx("p",{id:"age-error",className:"mt-1 text-xs text-red-400",role:"alert",children:o.age})]}),T.jsxs("div",{className:"flex items-center gap-5",children:[T.jsx(vo,{id:"sex-m",name:"sex",label:"Male",checked:m.sex==="M",onChange:d=>p("sex",d?"M":"")}),T.jsx(vo,{id:"sex-f",name:"sex",label:"Female",checked:m.sex==="F",onChange:d=>p("sex",d?"F":"")})]})]}),T.jsx(wt,{id:"primary-condition",placeholder:"Primary Conditions",value:m.primaryCondition,onChange:d=>p("primaryCondition",d),options:Ec,multi:!0,openId:A,onOpen:u}),T.jsx(wt,{id:"side-effects",placeholder:"Side Effects to Avoid",value:m.sideEffects,onChange:d=>p("sideEffects",d),options:Lc,multi:!0,openId:A,onOpen:u}),T.jsx(wt,{id:"existing-drugs",placeholder:"Existing Medications",value:m.existingDrugs,onChange:d=>p("existingDrugs",d),options:Fc,multi:!1,openId:A,onOpen:u}),T.jsx(wt,{id:"contra-indications",placeholder:"Contraindications",value:m.contraIndications,onChange:d=>p("contraIndications",d),options:Nc,multi:!0,openId:A,onOpen:u}),T.jsxs("div",{className:"pt-2",children:[T.jsx("button",{type:"submit",disabled:a,className:"w-full py-3 rounded-2xl bg-accent-teal text-white text-sm font-medium text-center shadow-[0_1px_0_rgba(255,255,255,0.08),0_4px_16px_rgba(0,0,0,0.12)] hover:bg-accent-emerald hover:shadow-[0_1px_0_rgba(255,255,255,0.1),0_6px_20px_rgba(0,0,0,0.16)] active:shadow-[inset_0_1px_2px_rgba(0,0,0,0.2),0_2px_8px_rgba(0,0,0,0.08)] transition-[box-shadow,background-color] duration-300 ease-in-out focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal/25 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-card",children:a?"Getting Recommendations...":"Get Recommendations"}),t&&T.jsx("p",{className:"mt-2 text-xs text-red-400",role:"alert",children:t}),!t&&r.length===0&&!a&&T.jsx("p",{className:"mt-2 text-xs text-slate-500",children:"Recommendations will appear on the Medicine Details tab after submission."})]})]})]})}),_c=h.forwardRef(function({recommendations:n,isSearchResult:r=!1},t){const a=n.length>0?n:[{drug_name:"Sample Drug",brand_name:"Sample Brand",drugbank_id:"DB001",price:"₹100",active_ingredients:"Active Ingredient A",uses:"Treatment of sample condition",substitutes:"Substitute Drug A, Substitute Drug B",medicine_desc:"This is a sample medicine description for demonstration purposes.",manufacturer:"Sample Manufacturer",safety:"Safe",score:.95}],l=()=>{const m=JSON.stringify(a,null,2),i="data:application/json;charset=utf-8,"+encodeURIComponent(m),o="drug_recommendations.json",g=document.createElement("a");g.setAttribute("href",i),g.setAttribute("download",o),g.click()};return h.useImperativeHandle(t,()=>({handleExport:l}),[]),h.useEffect(()=>{console.log("DrugDetails recommendations updated:",n)},[n]),console.log("DrugDetails rendering with recommendations:",n),T.jsxs("article",{className:"w-full max-w-md rounded-3xl bg-dark-card overflow-visible shadow-float-lg",children:[T.jsx("header",{className:"bg-dark-surface/80 px-5 py-3.5 rounded-t-3xl shadow-[0_1px_0_0_rgba(0,0,0,0.06)]",children:T.jsx("h2",{className:"text-base font-medium text-slate-100 tracking-tight",children:r?n.length>1?`Drug Search Results (${n.length} drugs)`:"Drug Search Result":`Drug Recommendations${n.length>0?` (${n.length} recommendations)`:""}`})}),T.jsx("div",{className:"p-5 rounded-b-3xl bg-dark-card max-h-96 overflow-y-auto drug-details-scroll space-y-4",children:a.map((m,i)=>T.jsxs("div",{className:"rounded-2xl bg-dark-surface/70 p-4 space-y-3",children:[T.jsxs("div",{className:"flex items-center justify-between",children:[T.jsx("h3",{className:"text-lg font-semibold text-slate-100",children:m.brand_name}),T.jsxs("span",{className:"px-2 py-1 rounded-full bg-accent-teal/20 text-accent-teal text-xs font-medium",children:["Score: ",m.score]})]}),T.jsxs("div",{className:"space-y-2 text-sm text-slate-300",children:[T.jsxs("div",{children:[T.jsx("strong",{children:"Normalized Name:"})," ",m.drug_name||"N/A"]}),T.jsxs("div",{children:[T.jsx("strong",{children:"DrugBank ID:"})," ",m.drug_id||m.drugbank_id||"N/A"]}),T.jsxs("div",{children:[T.jsx("strong",{children:"Price:"})," ",m.price_inr?`₹${m.price_inr}`:"N/A"]}),T.jsxs("div",{children:[T.jsx("strong",{children:"Active Ingredients:"})," ",m.primary_ingredient||m.active_ingredients||"N/A"]}),T.jsxs("div",{children:[T.jsx("strong",{children:"Uses:"})," ",m.uses||"N/A"]}),T.jsxs("div",{children:[T.jsx("strong",{children:"Substitutes:"})," ",m.substitutes||"N/A"]}),T.jsxs("div",{children:[T.jsx("strong",{children:"Medicine Description:"})," ",m.medicine_desc||"N/A"]}),T.jsxs("div",{children:[T.jsx("strong",{children:"Manufacturer:"})," ",m.manufacturer||"N/A"]}),T.jsxs("div",{children:[T.jsx("strong",{children:"Safety:"})," ",m.safety||"N/A"]})]})]},i))})]})});function Hc({role:e,content:n,timestamp:r,onVariantClick:t}){const a=e==="user",m=(i=>{if(i.startsWith("📄 File: ")){const d=i.split(`
`),C=d[0].replace("📄 File: ",""),s=d.slice(2).join(`
`);return T.jsxs("div",{className:"space-y-3",children:[T.jsxs("div",{className:"flex items-center gap-2 p-3 rounded-lg bg-dark-surface/50 border border-accent-teal/30",children:[T.jsxs("svg",{className:"w-5 h-5 text-accent-teal",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[T.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),T.jsx("polyline",{points:"14,2 14,8 20,8"})]}),T.jsx("span",{className:"text-sm font-medium text-accent-teal",children:C}),T.jsx("span",{className:"text-xs text-slate-400",children:"uploaded"})]}),T.jsx("div",{className:"max-h-60 overflow-y-auto p-3 rounded-lg bg-dark-bg/30 border border-dark-border/50",children:T.jsx("pre",{className:"text-sm text-slate-300 whitespace-pre-wrap font-mono leading-relaxed",children:s})})]})}const o=[];let g=i,A=0;const u=/\*\*(.*?)\*\*/g;let p=0,f;for(;(f=u.exec(g))!==null;)f.index>p&&o.push(g.slice(p,f.index)),o.push(T.jsx("strong",{className:"font-semibold",children:f[1]},A++)),p=f.index+f[0].length;p<g.length&&o.push(g.slice(p));const y=[];return o.forEach((d,C)=>{if(typeof d=="string"){const s=/\*(.*?)\*/g;let b=0,c;const D=[];for(;(c=s.exec(d))!==null;)c.index>b&&D.push(d.slice(b,c.index)),D.push(T.jsx("em",{className:"italic",children:c[1]},`italic-${A++}`)),b=c.index+c[0].length;b<d.length&&D.push(d.slice(b));const z=[];D.forEach(S=>{if(typeof S=="string"){const x=S.split(`
`);x.forEach((I,N)=>{if(I.trim().startsWith("• ")){const P=I.trim().substring(2);z.push(T.jsxs("button",{className:"text-left hover:bg-accent-teal/20 hover:text-accent-teal px-2 py-1 rounded-lg cursor-pointer transition-all duration-200 border border-transparent hover:border-accent-teal/30",onClick:()=>t&&t(P),children:["• ",P]},`variant-${A++}`))}else z.push(I);N<x.length-1&&z.push(`
`)})}else z.push(S)}),y.push(...z)}else y.push(d)}),y.length>0?y:[i]})(n);return T.jsx("div",{className:`flex w-full ${a?"justify-end":"justify-start"}`,role:"article","aria-label":a?"Your message":"Assistant message",children:T.jsxs("div",{className:`
          max-w-[78%] min-w-[100px] rounded-2xl px-4 py-3
          ${a?"bg-gradient-to-r from-accent-teal to-accent-emerald text-white shadow-[0_8px_32px_rgba(34,211,238,0.15),0_4px_16px_rgba(34,211,238,0.07),inset_0_1px_0_rgba(255,255,255,0.1)]":"bg-gradient-to-r from-dark-surface/90 to-dark-surface/70 text-slate-100 shadow-[0_8px_32px_rgba(0,0,0,0.2),0_4px_16px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-sm border border-dark-border/20"}
        `,children:[gm.isValidElement(m)?m:T.jsx("p",{className:"text-sm leading-relaxed whitespace-pre-wrap break-words",children:m}),r&&T.jsx("p",{className:`mt-2 text-xs ${a?"text-white/70":"text-slate-400"}`,children:r})]})})}const Y0=h.forwardRef(({onSend:e,disabled:n},r)=>{const[t,a]=h.useState(""),[l,m]=h.useState(!1),i=h.useRef(null),o=h.useRef(null);h.useEffect(()=>{r&&(r.current=i.current)},[r]),h.useEffect(()=>{const d=C=>{var s;(C.metaKey||C.ctrlKey)&&C.key==="k"&&(C.preventDefault(),(s=i.current)==null||s.focus())};return document.addEventListener("keydown",d),()=>document.removeEventListener("keydown",d)},[]);const g=d=>{d.preventDefault();const C=t.trim();!C||n||(e(C),a(""))},A=async d=>{if(!d||d.type!=="text/plain"){alert("Please select a .txt file only");return}try{const C=await d.text(),s=`📄 File: ${d.name}

${C}`;e(s)}catch(C){console.error("Error reading file:",C),alert("Error reading file. Please try again.")}},u=d=>{const C=d.target.files[0];C&&A(C),d.target.value=""},p=d=>{d.preventDefault(),m(!0)},f=d=>{d.preventDefault(),m(!1)},y=d=>{d.preventDefault(),m(!1);const C=Array.from(d.dataTransfer.files),s=C.find(b=>b.type==="text/plain");s?A(s):C.length>0&&alert("Please drop a .txt file only")};return T.jsxs("form",{onSubmit:g,onDragOver:p,onDragLeave:f,onDrop:y,className:`flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-r from-dark-surface/80 to-dark-surface/60 backdrop-blur-md border border-dark-border/30 shadow-[0_8px_32px_rgba(0,0,0,0.2),0_4px_16px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.05)] focus-within:border-accent-teal/40 focus-within:shadow-[0_8px_32px_rgba(34,211,238,0.1),0_4px_16px_rgba(34,211,238,0.05),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 ${l?"border-accent-teal/60 bg-accent-teal/5":""}`,children:[T.jsxs("div",{className:"flex-1 relative",children:[T.jsx("input",{ref:i,type:"text",value:t,onChange:d=>a(d.target.value),placeholder:l?"Drop your .txt file here...":"Ask me anything about medications...",disabled:n,className:"w-full h-11 pl-4 pr-4 rounded-xl border-0 bg-dark-bg/50 backdrop-blur-sm text-slate-100 text-sm placeholder-slate-400 focus:outline-none focus:ring-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200","aria-label":"Chat message"}),!t.trim()&&!n&&!l&&T.jsxs("div",{className:"absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1",children:[T.jsx("kbd",{className:"px-1.5 py-0.5 text-xs bg-dark-border/50 rounded text-slate-500",children:"⌘"}),T.jsx("kbd",{className:"px-1.5 py-0.5 text-xs bg-dark-border/50 rounded text-slate-500",children:"K"})]}),l&&T.jsx("div",{className:"absolute right-3 top-1/2 -translate-y-1/2 flex items-center",children:T.jsx("span",{className:"text-xs text-accent-teal font-medium",children:"Drop file to upload"})})]}),T.jsx("button",{type:"button",onClick:()=>{var d;return(d=o.current)==null?void 0:d.click()},disabled:n,className:"h-11 w-11 flex-shrink-0 flex items-center justify-center rounded-xl bg-dark-surface/70 hover:bg-dark-surface/90 text-slate-400 hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-accent-teal/50 focus:ring-offset-2 focus:ring-offset-dark-surface disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200","aria-label":"Upload file",title:"Upload .txt file",children:T.jsxs("svg",{className:"w-5 h-5",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[T.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),T.jsx("polyline",{points:"14,2 14,8 20,8"}),T.jsx("line",{x1:"16",y1:"13",x2:"8",y2:"13"}),T.jsx("line",{x1:"16",y1:"17",x2:"8",y2:"17"}),T.jsx("polyline",{points:"10,9 9,9 8,9"})]})}),T.jsx("input",{ref:o,type:"file",accept:".txt",onChange:u,className:"hidden","aria-label":"File upload"}),T.jsx("button",{type:"submit",disabled:n||!t.trim(),className:"h-11 w-11 flex-shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-r from-accent-teal to-accent-emerald text-white hover:from-accent-emerald hover:to-accent-teal focus:outline-none focus:ring-2 focus:ring-accent-teal/50 focus:ring-offset-2 focus:ring-offset-dark-surface disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95","aria-label":"Send message",children:T.jsxs("svg",{className:"w-5 h-5",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[T.jsx("path",{d:"M22 2L11 13"}),T.jsx("path",{d:"M22 2L15 22L11 13L2 9L22 2Z"})]})})]})});Y0.displayName="ChatInput";function Uc(){const[e,n]=h.useState([]),[r,t]=h.useState(!1),[a,l]=h.useState(()=>`session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`),m=h.useRef(null),i=h.useRef(null);h.useEffect(()=>{const g=A=>{var u;(A.metaKey||A.ctrlKey)&&A.key==="k"&&!A.shiftKey&&(A.preventDefault(),(u=i.current)==null||u.focus())};return document.addEventListener("keydown",g),()=>document.removeEventListener("keydown",g)},[]),h.useEffect(()=>{var g;(g=m.current)==null||g.scrollTo({top:m.current.scrollHeight,behavior:"smooth"})},[e]);const o=async g=>{const A={id:Date.now(),role:"user",content:g};n(u=>[...u,A]),t(!0);try{const u=await fetch("/api/llm/search",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:g,session_id:a,top_k:3})});if(!u.ok)throw new Error(`HTTP error! status: ${u.status}`);const p=await u.json();let f="I couldn't find relevant information for your query.";if(p&&p.conclusion){const d=p.conclusion,C=p.answer_type||"unknown",s=p.disclaimers||[],b=c=>c.replace(/\[[^\]]+\]/g,D=>{try{const z=JSON.parse(D.replace(/'/g,'"'));if(Array.isArray(z)&&z.length>0)return`
`+z.map(S=>`• ${S}`).join(`
`)}catch{const x=D.slice(1,-1).split(",").map(I=>I.trim().replace(/^['"]|['"]$/g,"").trim()).filter(I=>I.length>0);if(x.length>1)return`
`+x.map(I=>`• ${I}`).join(`
`);if(x.length===1)return x[0]}return D});if(C==="disambiguation_needed"){const c=d.split(`
`),D=c[0]||"Please specify which one you mean:",z=c.slice(2).filter(S=>S.trim().startsWith("- ")).map(S=>S.trim().substring(2));f=`**${D}**

${z.map(S=>`• ${S}`).join(`
`)}`}else{const c=b(d);f=`**${C.replace("_"," ").toUpperCase()}**

${c}`}s.length>0&&(f+=`

*Disclaimer: ${s.join(" ")}*`)}const y={id:Date.now()+1,role:"model",content:f};n(d=>[...d,y])}catch(u){console.error("Error calling LLM API:",u);const p={id:Date.now()+1,role:"model",content:"Sorry, I encountered an error while processing your request. Please try again."};n(f=>[...f,p])}finally{t(!1)}};return T.jsxs("div",{className:"flex flex-col h-full min-w-0 max-w-full m-4 rounded-3xl overflow-hidden bg-gradient-to-b from-dark-surface/90 to-dark-bg/95 backdrop-blur-xl border border-dark-border/30 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_4px_16px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.05)]","aria-label":"AI Assistant",children:[T.jsx("div",{className:"flex-shrink-0 px-6 py-4 rounded-t-3xl bg-gradient-to-r from-accent-teal/10 via-accent-emerald/5 to-accent-teal/10 border-b border-dark-border/20",children:T.jsxs("div",{className:"flex items-center gap-3",children:[T.jsx("div",{className:"w-8 h-8 rounded-full bg-gradient-to-r from-accent-teal to-accent-emerald flex items-center justify-center shadow-lg",children:T.jsx("svg",{className:"w-4 h-4 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:T.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"})})}),T.jsxs("div",{children:[T.jsx("h3",{className:"text-base font-semibold text-slate-200 tracking-tight",children:"AI Assistant"}),T.jsx("p",{className:"text-xs text-slate-400",children:"Powered by advanced medical intelligence"})]}),T.jsxs("div",{className:"ml-auto flex items-center gap-1",children:[T.jsx("div",{className:"w-2 h-2 rounded-full bg-accent-teal animate-pulse"}),T.jsx("div",{className:"w-2 h-2 rounded-full bg-accent-emerald animate-pulse",style:{animationDelay:"0.2s"}}),T.jsx("div",{className:"w-2 h-2 rounded-full bg-accent-teal animate-pulse",style:{animationDelay:"0.4s"}})]})]})}),T.jsxs("div",{ref:m,className:"flex-1 min-h-0 overflow-y-auto px-6 py-6 space-y-6 flex flex-col bg-gradient-to-b from-transparent to-dark-bg/30 relative chat-messages-scroll","aria-label":"Chat messages",style:{scrollbarWidth:"thin",scrollbarColor:"rgba(34, 211, 238, 0.3) transparent"},children:[T.jsx("div",{className:"absolute inset-0 opacity-[0.02]",style:{backgroundImage:"radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",backgroundSize:"20px 20px"}}),e.length===0&&T.jsx("div",{className:"flex flex-1 min-h-0 items-center justify-center py-16 relative z-10",children:T.jsxs("div",{className:"text-center max-w-sm",children:[T.jsx("div",{className:"w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-accent-teal/20 to-accent-emerald/20 flex items-center justify-center",children:T.jsx("svg",{className:"w-8 h-8 text-accent-teal",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:T.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:1.5,d:"M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"})})}),T.jsx("h4",{className:"text-lg font-semibold text-slate-300 mb-2",children:"AI Assistant Ready"}),T.jsx("p",{className:"text-sm text-slate-500 leading-relaxed",children:"Ask me anything about medications, drug interactions, or medical information."})]})}),e.length>0&&e.map(g=>T.jsx(Hc,{role:g.role,content:g.content,onVariantClick:o},g.id)),r&&T.jsx("div",{className:"flex justify-start relative z-10",children:T.jsx("div",{className:"rounded-2xl px-5 py-3 bg-gradient-to-r from-accent-teal/10 to-accent-emerald/10 border border-accent-teal/20 backdrop-blur-sm",children:T.jsxs("div",{className:"flex items-center gap-2",children:[T.jsxs("div",{className:"flex gap-1",children:[T.jsx("div",{className:"w-2 h-2 rounded-full bg-accent-teal animate-bounce"}),T.jsx("div",{className:"w-2 h-2 rounded-full bg-accent-emerald animate-bounce",style:{animationDelay:"0.1s"}}),T.jsx("div",{className:"w-2 h-2 rounded-full bg-accent-teal animate-bounce",style:{animationDelay:"0.2s"}})]}),T.jsx("span",{className:"text-sm text-slate-400 font-medium",children:"AI is thinking..."})]})})})]}),T.jsx("div",{className:"flex-shrink-0 px-6 pb-6 pt-4 bg-gradient-to-t from-dark-bg/50 to-transparent",children:T.jsx(Y0,{ref:i,onSend:o,disabled:r})})]})}const zo={card:"glow-accent-card",chat:"glow-accent-chat",ambient:"glow-accent-ambient"};function xo({variant:e="card",className:n=""}){const r=zo[e]??zo.card;return T.jsx("div",{className:`pointer-events-none z-10 blur-glow ${r} ${n}`,"aria-hidden":"true"})}function Vc({value:e,onChange:n}){const r=[{id:"patient",label:"Patient Details"},{id:"medicine",label:"Drug Details"}];return T.jsxs("div",{className:"relative flex w-full rounded-xl bg-dark-surface/80 backdrop-blur-sm border border-dark-border/50 p-0.5 shadow-lg",role:"tablist","aria-label":"Details view",children:[T.jsx("div",{className:`
          absolute left-0 top-0 bottom-0 w-1/2 rounded-lg bg-gradient-to-r from-accent-teal to-accent-emerald shadow-md
          transition-transform duration-300 ease-in-out
          ${e==="medicine"?"translate-x-full":"translate-x-0"}
        `,"aria-hidden":"true"}),r.map(t=>{const a=e===t.id;return T.jsx("button",{type:"button",role:"tab","aria-selected":a,"aria-label":t.label,onClick:()=>n(t.id),className:`
              relative z-10 flex-1 min-w-0 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap
              transition-colors duration-200 ease-out
              outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0
              ${a?"text-white":"text-slate-400 hover:text-slate-200"}
            `,children:t.label},t.id)})]})}function Xc(){const[e,n]=h.useState("patient"),[r,t]=h.useState([]),[a,l]=h.useState(""),[m,i]=h.useState(!1),[o,g]=h.useState(null),[A,u]=h.useState(""),[p,f]=h.useState([]),[y,d]=h.useState(!1),C=h.useRef(null),s=h.useRef(null),b=h.useRef(null),c=h.useRef([]),D=h.useCallback(async S=>{console.log("handleGetRecommendations called with:",S);const{primaryCondition:x,sideEffects:I,existingDrugs:N,contraIndications:P}=S;if(!x||x.length===0){console.log("No primary conditions selected"),l("Select at least one primary condition to continue."),t([]);return}console.log("Validation passed, making API call");const J=(P||[]).reduce((q,re)=>(q[re]=!0,q),{}),Ce={condition_queries:x||[],current_meds:N?[N]:[],patient_flags:J,avoid_side_effect_terms:I||[],constraints:{},max_price_inr:500,top_k:5,safety_filter:"exclude_avoid"};console.log("Sending /recommend payload:",Ce);const le="/api";i(!0),l(""),t([]),g(null);try{console.log("Making fetch request to:",`${le}/recommend`);const q=await fetch(`${le}/recommend`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Ce)});if(console.log("Response status:",q.status),!q.ok){const Le=(await q.json().catch(()=>({}))).detail||"Failed to fetch recommendations.";throw new Error(Le)}const re=await q.json();console.log("Received /recommend response:",re),t(Array.isArray(re)?re:[]),n("medicine")}catch(q){console.log("Error in API call:",q),l(q instanceof Error?q.message:"Failed to fetch recommendations.")}finally{i(!1)}},[]),z=h.useCallback(async S=>{var N,P,J,Ce,le,q;if(console.log("handleDrugSearch called with:",S),!S||S.trim().length===0){u("Please enter a drug name to search.");return}const x="/api",I=m||p.length>0;I||(i(!0),u(""),g(null),t([]),f([]),c.current=[],d(!1));try{console.log("Making fetch request to:",`${x}/drug/search`);const re=await fetch(`${x}/drug/search`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({drug_name:S.trim(),other_drugs:[]})});if(console.log("Response status:",re.status),!re.ok){const k=(await re.json().catch(()=>({}))).detail||"Failed to search for drug.";throw new Error(k)}const L=await re.json();console.log("Received /drug/search response:",L);const Le={drug_id:L.drug.drug_id,drug_name:L.drug.drug_name,brand_name:L.drug.brand_name,drugbank_id:L.drug.drugbank_id,price_inr:L.drug.price_inr,manufacturer:L.drug.manufacturer,therapeutic_class:L.drug.therapeutic_class,chemical_class:L.drug.chemical_class,habit_forming:L.drug.habit_forming,primary_ingredient:L.drug.primary_ingredient,primary_strength:L.drug.primary_strength,active_ingredients:L.drug.primary_ingredient,uses:L.drug.uses,side_effects:L.drug.side_effects,substitutes:"N/A",medicine_desc:L.drug.medicine_desc,HOW_TO_USE:L.drug.how_to_use,HOW_WORKS:L.drug.how_it_works,QUICK_TIPS:L.drug.quick_tips,SAFETY_ADVICE_TO_ALCOHOL:(N=L.drug.safety_advice)==null?void 0:N.alcohol,SAFETY_ADVICE_TO_PREGNANCY:(P=L.drug.safety_advice)==null?void 0:P.pregnancy,SAFETY_ADVICE_TO_BREAST_FEEDING:(J=L.drug.safety_advice)==null?void 0:J.breast_feeding,SAFETY_ADVICE_TO_DRIVING:(Ce=L.drug.safety_advice)==null?void 0:Ce.driving,SAFETY_ADVICE_TO_KIDNEY:(le=L.drug.safety_advice)==null?void 0:le.kidney,SAFETY_ADVICE_TO_LIVER:(q=L.drug.safety_advice)==null?void 0:q.liver,safety:"safe",safety_notes:"",score:1,interactions:L.interactions||[]};if(I){const j=[...c.current,Le];c.current=j,f(j),d(!0),b.current&&clearTimeout(b.current),b.current=setTimeout(()=>{t(c.current),g(c.current[0]),n("medicine"),i(!1),d(!1),f([]),c.current=[]},3e3)}else g(Le),t([Le]),n("medicine")}catch(re){console.log("Error in drug search:",re),u(re instanceof Error?re.message:"Failed to search for drug."),I||i(!1)}finally{I||i(!1)}},[m,p]);return T.jsxs("div",{className:"min-h-screen flex flex-col bg-dark-bg bg-dark-gradient relative",children:[T.jsx("div",{className:"fixed inset-0 noise-overlay z-0","aria-hidden":"true"}),T.jsxs("div",{className:"fixed inset-0 z-0 opacity-20","aria-hidden":"true",children:[T.jsx("div",{className:"absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"}),T.jsx("div",{className:"absolute inset-0 bg-gradient-to-tr from-cyan-900/10 via-transparent to-teal-900/10"}),T.jsx("div",{className:"absolute inset-0 bg-gradient-to-bl from-transparent via-cyan-500/5 to-transparent"})]}),T.jsx(xo,{variant:"card",className:"fixed left-0 top-0 w-[45%] h-[65%] max-w-[500px] opacity-60"}),T.jsx(xo,{variant:"chat",className:"fixed right-0 top-0 w-[45%] h-[55%] max-w-[500px] opacity-60"}),T.jsxs("div",{className:"relative z-20 flex flex-col h-full",children:[T.jsx(Pc,{}),T.jsxs("div",{className:"flex-1 flex flex-col min-h-0",children:[T.jsx("div",{className:"flex-shrink-0 px-6 py-8",children:T.jsx(kc,{onSearch:z})}),T.jsxs("div",{className:"flex-1 flex min-h-0",children:[T.jsx("div",{className:"w-full lg:w-1/2 flex-shrink-0 flex flex-col justify-center px-6 lg:px-12",children:T.jsxs("div",{className:"max-w-lg mx-auto w-full",children:[T.jsx("div",{className:"mb-8",children:T.jsx(Vc,{value:e,onChange:n})}),T.jsx("div",{className:"bg-dark-surface/80 backdrop-blur-sm rounded-3xl border border-dark-border/50 shadow-2xl p-8",children:e==="patient"?T.jsxs("div",{className:"space-y-6",children:[T.jsx(Oc,{ref:C,onGetRecommendations:D,recommendations:r,recommendationError:a,isSubmitting:m}),T.jsx("div",{className:"pt-4",children:T.jsx("button",{type:"button",onClick:()=>{var S,x;return(x=(S=C.current)==null?void 0:S.resetForm)==null?void 0:x.call(S)},className:"w-full py-3 px-6 rounded-xl bg-dark-card border border-dark-border text-slate-300 text-sm font-medium hover:bg-dark-surface hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-teal/50 focus:border-accent-teal",children:"Reset Form"})})]}):T.jsxs("div",{className:"space-y-6",children:[T.jsx(_c,{ref:s,recommendations:r,isSearchResult:!!o}),T.jsx("div",{className:"pt-4",children:T.jsx("button",{type:"button",onClick:()=>{var S,x;return(x=(S=s.current)==null?void 0:S.handleExport)==null?void 0:x.call(S)},className:"w-full py-3 px-6 rounded-xl bg-dark-card border border-dark-border text-slate-300 text-sm font-medium hover:bg-dark-surface hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-teal/50 focus:border-accent-teal",children:"Export Data"})})]})})]})}),T.jsx("div",{className:"hidden lg:flex flex-1 min-w-0 flex-col justify-center pr-10",children:T.jsx("div",{className:"h-full max-h-[600px]",children:T.jsx(Uc,{})})})]})]})]})]})}function Kc(){return T.jsxs("div",{className:"page",children:[T.jsx("h1",{children:"Condition-Based Drug Recommendations"}),T.jsx("p",{className:"lead",children:"Select one or more patient conditions to receive relevant drug suggestions with confidence scores."}),T.jsx("section",{className:"placeholder",children:T.jsx("p",{children:"Condition selector and recommendation results will go here."})})]})}function Zc(){return T.jsxs("div",{className:"page",children:[T.jsx("h1",{children:"Drug Intelligence Explorer"}),T.jsx("p",{className:"lead",children:"Search or select a drug to view safety, dosage, pricing, availability, and PM-JAY eligibility."}),T.jsx("section",{className:"placeholder",children:T.jsx("p",{children:"Search input and drug profile view will go here."})})]})}function Wc(){return T.jsxs("div",{className:"page",children:[T.jsx("h1",{children:"Prescription OCR"}),T.jsx("p",{className:"lead",children:"Optional: scan handwritten prescriptions and convert to readable digital text."}),T.jsx("section",{className:"placeholder",children:T.jsx("p",{children:"Upload / scan area and extracted text view will go here."})})]})}function $c(){return T.jsxs(Dc,{children:[T.jsx(wr,{path:"/",element:T.jsx(Xc,{})}),T.jsx(wr,{path:"/recommendations",element:T.jsx(ol,{children:T.jsx(Kc,{})})}),T.jsx(wr,{path:"/explorer",element:T.jsx(ol,{children:T.jsx(Zc,{})})}),T.jsx(wr,{path:"/prescription",element:T.jsx(ol,{children:T.jsx(Wc,{})})})]})}gl.createRoot(document.getElementById("root")).render(T.jsx(gm.StrictMode,{children:T.jsx(xc,{children:T.jsx($c,{})})}));
