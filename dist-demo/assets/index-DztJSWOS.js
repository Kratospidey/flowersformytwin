(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var H0={exports:{}},Pc={},V0={exports:{}},ht={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ca=Symbol.for("react.element"),$_=Symbol.for("react.portal"),ey=Symbol.for("react.fragment"),ty=Symbol.for("react.strict_mode"),ny=Symbol.for("react.profiler"),iy=Symbol.for("react.provider"),ry=Symbol.for("react.context"),sy=Symbol.for("react.forward_ref"),oy=Symbol.for("react.suspense"),ay=Symbol.for("react.memo"),ly=Symbol.for("react.lazy"),kd=Symbol.iterator;function cy(t){return t===null||typeof t!="object"?null:(t=kd&&t[kd]||t["@@iterator"],typeof t=="function"?t:null)}var W0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},X0=Object.assign,j0={};function po(t,e,n){this.props=t,this.context=e,this.refs=j0,this.updater=n||W0}po.prototype.isReactComponent={};po.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};po.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Y0(){}Y0.prototype=po.prototype;function Mh(t,e,n){this.props=t,this.context=e,this.refs=j0,this.updater=n||W0}var Eh=Mh.prototype=new Y0;Eh.constructor=Mh;X0(Eh,po.prototype);Eh.isPureReactComponent=!0;var zd=Array.isArray,q0=Object.prototype.hasOwnProperty,wh={current:null},Z0={key:!0,ref:!0,__self:!0,__source:!0};function K0(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)q0.call(e,i)&&!Z0.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ca,type:t,key:s,ref:o,props:r,_owner:wh.current}}function uy(t,e){return{$$typeof:Ca,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Th(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ca}function fy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Bd=/\/+/g;function iu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?fy(""+t.key):e.toString(36)}function Ll(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ca:case $_:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+iu(o,0):i,zd(r)?(n="",t!=null&&(n=t.replace(Bd,"$&/")+"/"),Ll(r,e,n,"",function(c){return c})):r!=null&&(Th(r)&&(r=uy(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Bd,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",zd(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+iu(s,a);o+=Ll(s,e,n,l,r)}else if(l=cy(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+iu(s,a++),o+=Ll(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Na(t,e,n){if(t==null)return t;var i=[],r=0;return Ll(t,i,"","",function(s){return e.call(n,s,r++)}),i}function hy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Tn={current:null},Dl={transition:null},dy={ReactCurrentDispatcher:Tn,ReactCurrentBatchConfig:Dl,ReactCurrentOwner:wh};function J0(){throw Error("act(...) is not supported in production builds of React.")}ht.Children={map:Na,forEach:function(t,e,n){Na(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Na(t,function(){e++}),e},toArray:function(t){return Na(t,function(e){return e})||[]},only:function(t){if(!Th(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ht.Component=po;ht.Fragment=ey;ht.Profiler=ny;ht.PureComponent=Mh;ht.StrictMode=ty;ht.Suspense=oy;ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dy;ht.act=J0;ht.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=X0({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=wh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)q0.call(e,l)&&!Z0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Ca,type:t.type,key:r,ref:s,props:i,_owner:o}};ht.createContext=function(t){return t={$$typeof:ry,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:iy,_context:t},t.Consumer=t};ht.createElement=K0;ht.createFactory=function(t){var e=K0.bind(null,t);return e.type=t,e};ht.createRef=function(){return{current:null}};ht.forwardRef=function(t){return{$$typeof:sy,render:t}};ht.isValidElement=Th;ht.lazy=function(t){return{$$typeof:ly,_payload:{_status:-1,_result:t},_init:hy}};ht.memo=function(t,e){return{$$typeof:ay,type:t,compare:e===void 0?null:e}};ht.startTransition=function(t){var e=Dl.transition;Dl.transition={};try{t()}finally{Dl.transition=e}};ht.unstable_act=J0;ht.useCallback=function(t,e){return Tn.current.useCallback(t,e)};ht.useContext=function(t){return Tn.current.useContext(t)};ht.useDebugValue=function(){};ht.useDeferredValue=function(t){return Tn.current.useDeferredValue(t)};ht.useEffect=function(t,e){return Tn.current.useEffect(t,e)};ht.useId=function(){return Tn.current.useId()};ht.useImperativeHandle=function(t,e,n){return Tn.current.useImperativeHandle(t,e,n)};ht.useInsertionEffect=function(t,e){return Tn.current.useInsertionEffect(t,e)};ht.useLayoutEffect=function(t,e){return Tn.current.useLayoutEffect(t,e)};ht.useMemo=function(t,e){return Tn.current.useMemo(t,e)};ht.useReducer=function(t,e,n){return Tn.current.useReducer(t,e,n)};ht.useRef=function(t){return Tn.current.useRef(t)};ht.useState=function(t){return Tn.current.useState(t)};ht.useSyncExternalStore=function(t,e,n){return Tn.current.useSyncExternalStore(t,e,n)};ht.useTransition=function(){return Tn.current.useTransition()};ht.version="18.3.1";V0.exports=ht;var mn=V0.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var py=mn,my=Symbol.for("react.element"),gy=Symbol.for("react.fragment"),vy=Object.prototype.hasOwnProperty,_y=py.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,yy={key:!0,ref:!0,__self:!0,__source:!0};function Q0(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)vy.call(e,i)&&!yy.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:my,type:t,key:s,ref:o,props:r,_owner:_y.current}}Pc.Fragment=gy;Pc.jsx=Q0;Pc.jsxs=Q0;H0.exports=Pc;var mt=H0.exports,$0={exports:{}},Hn={},eg={exports:{}},tg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(B,q){var J=B.length;B.push(q);e:for(;0<J;){var re=J-1>>>1,ue=B[re];if(0<r(ue,q))B[re]=q,B[J]=ue,J=re;else break e}}function n(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var q=B[0],J=B.pop();if(J!==q){B[0]=J;e:for(var re=0,ue=B.length,$=ue>>>1;re<$;){var de=2*(re+1)-1,be=B[de],Fe=de+1,Pe=B[Fe];if(0>r(be,J))Fe<ue&&0>r(Pe,be)?(B[re]=Pe,B[Fe]=J,re=Fe):(B[re]=be,B[de]=J,re=de);else if(Fe<ue&&0>r(Pe,J))B[re]=Pe,B[Fe]=J,re=Fe;else break e}}return q}function r(B,q){var J=B.sortIndex-q.sortIndex;return J!==0?J:B.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,d=3,p=!1,_=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(B){for(var q=n(c);q!==null;){if(q.callback===null)i(c);else if(q.startTime<=B)i(c),q.sortIndex=q.expirationTime,e(l,q);else break;q=n(c)}}function x(B){if(y=!1,g(B),!_)if(n(l)!==null)_=!0,Y(C);else{var q=n(c);q!==null&&ie(x,q.startTime-B)}}function C(B,q){_=!1,y&&(y=!1,f(P),P=-1),p=!0;var J=d;try{for(g(q),h=n(l);h!==null&&(!(h.expirationTime>q)||B&&!F());){var re=h.callback;if(typeof re=="function"){h.callback=null,d=h.priorityLevel;var ue=re(h.expirationTime<=q);q=t.unstable_now(),typeof ue=="function"?h.callback=ue:h===n(l)&&i(l),g(q)}else i(l);h=n(l)}if(h!==null)var $=!0;else{var de=n(c);de!==null&&ie(x,de.startTime-q),$=!1}return $}finally{h=null,d=J,p=!1}}var w=!1,E=null,P=-1,S=5,M=-1;function F(){return!(t.unstable_now()-M<S)}function X(){if(E!==null){var B=t.unstable_now();M=B;var q=!0;try{q=E(!0,B)}finally{q?te():(w=!1,E=null)}}else w=!1}var te;if(typeof m=="function")te=function(){m(X)};else if(typeof MessageChannel<"u"){var U=new MessageChannel,W=U.port2;U.port1.onmessage=X,te=function(){W.postMessage(null)}}else te=function(){v(X,0)};function Y(B){E=B,w||(w=!0,te())}function ie(B,q){P=v(function(){B(t.unstable_now())},q)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(B){B.callback=null},t.unstable_continueExecution=function(){_||p||(_=!0,Y(C))},t.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<B?Math.floor(1e3/B):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(B){switch(d){case 1:case 2:case 3:var q=3;break;default:q=d}var J=d;d=q;try{return B()}finally{d=J}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(B,q){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var J=d;d=B;try{return q()}finally{d=J}},t.unstable_scheduleCallback=function(B,q,J){var re=t.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?re+J:re):J=re,B){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=J+ue,B={id:u++,callback:q,priorityLevel:B,startTime:J,expirationTime:ue,sortIndex:-1},J>re?(B.sortIndex=J,e(c,B),n(l)===null&&B===n(c)&&(y?(f(P),P=-1):y=!0,ie(x,J-re))):(B.sortIndex=ue,e(l,B),_||p||(_=!0,Y(C))),B},t.unstable_shouldYield=F,t.unstable_wrapCallback=function(B){var q=d;return function(){var J=d;d=q;try{return B.apply(this,arguments)}finally{d=J}}}})(tg);eg.exports=tg;var xy=eg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sy=mn,Gn=xy;function Te(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ng=new Set,ra={};function es(t,e){$s(t,e),$s(t+"Capture",e)}function $s(t,e){for(ra[t]=e,t=0;t<e.length;t++)ng.add(e[t])}var zi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),hf=Object.prototype.hasOwnProperty,My=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Gd={},Hd={};function Ey(t){return hf.call(Hd,t)?!0:hf.call(Gd,t)?!1:My.test(t)?Hd[t]=!0:(Gd[t]=!0,!1)}function wy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Ty(t,e,n,i){if(e===null||typeof e>"u"||wy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function An(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var ln={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){ln[t]=new An(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];ln[e]=new An(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){ln[t]=new An(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){ln[t]=new An(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){ln[t]=new An(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){ln[t]=new An(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){ln[t]=new An(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){ln[t]=new An(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){ln[t]=new An(t,5,!1,t.toLowerCase(),null,!1,!1)});var Ah=/[\-:]([a-z])/g;function Ch(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Ah,Ch);ln[e]=new An(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Ah,Ch);ln[e]=new An(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Ah,Ch);ln[e]=new An(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){ln[t]=new An(t,1,!1,t.toLowerCase(),null,!1,!1)});ln.xlinkHref=new An("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){ln[t]=new An(t,1,!1,t.toLowerCase(),null,!0,!0)});function bh(t,e,n,i){var r=ln.hasOwnProperty(e)?ln[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Ty(e,n,r,i)&&(n=null),i||r===null?Ey(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Yi=Sy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ia=Symbol.for("react.element"),Ps=Symbol.for("react.portal"),Ls=Symbol.for("react.fragment"),Rh=Symbol.for("react.strict_mode"),df=Symbol.for("react.profiler"),ig=Symbol.for("react.provider"),rg=Symbol.for("react.context"),Ph=Symbol.for("react.forward_ref"),pf=Symbol.for("react.suspense"),mf=Symbol.for("react.suspense_list"),Lh=Symbol.for("react.memo"),er=Symbol.for("react.lazy"),sg=Symbol.for("react.offscreen"),Vd=Symbol.iterator;function xo(t){return t===null||typeof t!="object"?null:(t=Vd&&t[Vd]||t["@@iterator"],typeof t=="function"?t:null)}var Ot=Object.assign,ru;function ko(t){if(ru===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ru=e&&e[1]||""}return`
`+ru+t}var su=!1;function ou(t,e){if(!t||su)return"";su=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{su=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ko(t):""}function Ay(t){switch(t.tag){case 5:return ko(t.type);case 16:return ko("Lazy");case 13:return ko("Suspense");case 19:return ko("SuspenseList");case 0:case 2:case 15:return t=ou(t.type,!1),t;case 11:return t=ou(t.type.render,!1),t;case 1:return t=ou(t.type,!0),t;default:return""}}function gf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ls:return"Fragment";case Ps:return"Portal";case df:return"Profiler";case Rh:return"StrictMode";case pf:return"Suspense";case mf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case rg:return(t.displayName||"Context")+".Consumer";case ig:return(t._context.displayName||"Context")+".Provider";case Ph:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Lh:return e=t.displayName||null,e!==null?e:gf(t.type)||"Memo";case er:e=t._payload,t=t._init;try{return gf(t(e))}catch{}}return null}function Cy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return gf(e);case 8:return e===Rh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Sr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function og(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function by(t){var e=og(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ua(t){t._valueTracker||(t._valueTracker=by(t))}function ag(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=og(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function jl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function vf(t,e){var n=e.checked;return Ot({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Wd(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Sr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function lg(t,e){e=e.checked,e!=null&&bh(t,"checked",e,!1)}function _f(t,e){lg(t,e);var n=Sr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?yf(t,e.type,n):e.hasOwnProperty("defaultValue")&&yf(t,e.type,Sr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Xd(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function yf(t,e,n){(e!=="number"||jl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var zo=Array.isArray;function Xs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Sr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function xf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Te(91));return Ot({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function jd(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Te(92));if(zo(n)){if(1<n.length)throw Error(Te(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Sr(n)}}function cg(t,e){var n=Sr(e.value),i=Sr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Yd(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function ug(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Sf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?ug(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Oa,fg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Oa=Oa||document.createElement("div"),Oa.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Oa.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function sa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ho={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ry=["Webkit","ms","Moz","O"];Object.keys(Ho).forEach(function(t){Ry.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ho[e]=Ho[t]})});function hg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ho.hasOwnProperty(t)&&Ho[t]?(""+e).trim():e+"px"}function dg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=hg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Py=Ot({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Mf(t,e){if(e){if(Py[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Te(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Te(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Te(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Te(62))}}function Ef(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wf=null;function Dh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Tf=null,js=null,Ys=null;function qd(t){if(t=Pa(t)){if(typeof Tf!="function")throw Error(Te(280));var e=t.stateNode;e&&(e=Uc(e),Tf(t.stateNode,t.type,e))}}function pg(t){js?Ys?Ys.push(t):Ys=[t]:js=t}function mg(){if(js){var t=js,e=Ys;if(Ys=js=null,qd(t),e)for(t=0;t<e.length;t++)qd(e[t])}}function gg(t,e){return t(e)}function vg(){}var au=!1;function _g(t,e,n){if(au)return t(e,n);au=!0;try{return gg(t,e,n)}finally{au=!1,(js!==null||Ys!==null)&&(vg(),mg())}}function oa(t,e){var n=t.stateNode;if(n===null)return null;var i=Uc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Te(231,e,typeof n));return n}var Af=!1;if(zi)try{var So={};Object.defineProperty(So,"passive",{get:function(){Af=!0}}),window.addEventListener("test",So,So),window.removeEventListener("test",So,So)}catch{Af=!1}function Ly(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var Vo=!1,Yl=null,ql=!1,Cf=null,Dy={onError:function(t){Vo=!0,Yl=t}};function Ny(t,e,n,i,r,s,o,a,l){Vo=!1,Yl=null,Ly.apply(Dy,arguments)}function Iy(t,e,n,i,r,s,o,a,l){if(Ny.apply(this,arguments),Vo){if(Vo){var c=Yl;Vo=!1,Yl=null}else throw Error(Te(198));ql||(ql=!0,Cf=c)}}function ts(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function yg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Zd(t){if(ts(t)!==t)throw Error(Te(188))}function Uy(t){var e=t.alternate;if(!e){if(e=ts(t),e===null)throw Error(Te(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Zd(r),t;if(s===i)return Zd(r),e;s=s.sibling}throw Error(Te(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(Te(189))}}if(n.alternate!==i)throw Error(Te(190))}if(n.tag!==3)throw Error(Te(188));return n.stateNode.current===n?t:e}function xg(t){return t=Uy(t),t!==null?Sg(t):null}function Sg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Sg(t);if(e!==null)return e;t=t.sibling}return null}var Mg=Gn.unstable_scheduleCallback,Kd=Gn.unstable_cancelCallback,Oy=Gn.unstable_shouldYield,Fy=Gn.unstable_requestPaint,Bt=Gn.unstable_now,ky=Gn.unstable_getCurrentPriorityLevel,Nh=Gn.unstable_ImmediatePriority,Eg=Gn.unstable_UserBlockingPriority,Zl=Gn.unstable_NormalPriority,zy=Gn.unstable_LowPriority,wg=Gn.unstable_IdlePriority,Lc=null,_i=null;function By(t){if(_i&&typeof _i.onCommitFiberRoot=="function")try{_i.onCommitFiberRoot(Lc,t,void 0,(t.current.flags&128)===128)}catch{}}var ui=Math.clz32?Math.clz32:Vy,Gy=Math.log,Hy=Math.LN2;function Vy(t){return t>>>=0,t===0?32:31-(Gy(t)/Hy|0)|0}var Fa=64,ka=4194304;function Bo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Kl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Bo(a):(s&=o,s!==0&&(i=Bo(s)))}else o=n&~r,o!==0?i=Bo(o):s!==0&&(i=Bo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ui(e),r=1<<n,i|=t[n],e&=~r;return i}function Wy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xy(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-ui(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=Wy(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function bf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Tg(){var t=Fa;return Fa<<=1,!(Fa&4194240)&&(Fa=64),t}function lu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ba(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ui(e),t[e]=n}function jy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ui(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Ih(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ui(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var vt=0;function Ag(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Cg,Uh,bg,Rg,Pg,Rf=!1,za=[],fr=null,hr=null,dr=null,aa=new Map,la=new Map,ir=[],Yy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Jd(t,e){switch(t){case"focusin":case"focusout":fr=null;break;case"dragenter":case"dragleave":hr=null;break;case"mouseover":case"mouseout":dr=null;break;case"pointerover":case"pointerout":aa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":la.delete(e.pointerId)}}function Mo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Pa(e),e!==null&&Uh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function qy(t,e,n,i,r){switch(e){case"focusin":return fr=Mo(fr,t,e,n,i,r),!0;case"dragenter":return hr=Mo(hr,t,e,n,i,r),!0;case"mouseover":return dr=Mo(dr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return aa.set(s,Mo(aa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,la.set(s,Mo(la.get(s)||null,t,e,n,i,r)),!0}return!1}function Lg(t){var e=Br(t.target);if(e!==null){var n=ts(e);if(n!==null){if(e=n.tag,e===13){if(e=yg(n),e!==null){t.blockedOn=e,Pg(t.priority,function(){bg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Nl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Pf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);wf=i,n.target.dispatchEvent(i),wf=null}else return e=Pa(n),e!==null&&Uh(e),t.blockedOn=n,!1;e.shift()}return!0}function Qd(t,e,n){Nl(t)&&n.delete(e)}function Zy(){Rf=!1,fr!==null&&Nl(fr)&&(fr=null),hr!==null&&Nl(hr)&&(hr=null),dr!==null&&Nl(dr)&&(dr=null),aa.forEach(Qd),la.forEach(Qd)}function Eo(t,e){t.blockedOn===e&&(t.blockedOn=null,Rf||(Rf=!0,Gn.unstable_scheduleCallback(Gn.unstable_NormalPriority,Zy)))}function ca(t){function e(r){return Eo(r,t)}if(0<za.length){Eo(za[0],t);for(var n=1;n<za.length;n++){var i=za[n];i.blockedOn===t&&(i.blockedOn=null)}}for(fr!==null&&Eo(fr,t),hr!==null&&Eo(hr,t),dr!==null&&Eo(dr,t),aa.forEach(e),la.forEach(e),n=0;n<ir.length;n++)i=ir[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<ir.length&&(n=ir[0],n.blockedOn===null);)Lg(n),n.blockedOn===null&&ir.shift()}var qs=Yi.ReactCurrentBatchConfig,Jl=!0;function Ky(t,e,n,i){var r=vt,s=qs.transition;qs.transition=null;try{vt=1,Oh(t,e,n,i)}finally{vt=r,qs.transition=s}}function Jy(t,e,n,i){var r=vt,s=qs.transition;qs.transition=null;try{vt=4,Oh(t,e,n,i)}finally{vt=r,qs.transition=s}}function Oh(t,e,n,i){if(Jl){var r=Pf(t,e,n,i);if(r===null)_u(t,e,i,Ql,n),Jd(t,i);else if(qy(r,t,e,n,i))i.stopPropagation();else if(Jd(t,i),e&4&&-1<Yy.indexOf(t)){for(;r!==null;){var s=Pa(r);if(s!==null&&Cg(s),s=Pf(t,e,n,i),s===null&&_u(t,e,i,Ql,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else _u(t,e,i,null,n)}}var Ql=null;function Pf(t,e,n,i){if(Ql=null,t=Dh(i),t=Br(t),t!==null)if(e=ts(t),e===null)t=null;else if(n=e.tag,n===13){if(t=yg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Ql=t,null}function Dg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ky()){case Nh:return 1;case Eg:return 4;case Zl:case zy:return 16;case wg:return 536870912;default:return 16}default:return 16}}var sr=null,Fh=null,Il=null;function Ng(){if(Il)return Il;var t,e=Fh,n=e.length,i,r="value"in sr?sr.value:sr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Il=r.slice(t,1<i?1-i:void 0)}function Ul(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ba(){return!0}function $d(){return!1}function Vn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ba:$d,this.isPropagationStopped=$d,this}return Ot(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ba)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ba)},persist:function(){},isPersistent:Ba}),e}var mo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kh=Vn(mo),Ra=Ot({},mo,{view:0,detail:0}),Qy=Vn(Ra),cu,uu,wo,Dc=Ot({},Ra,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==wo&&(wo&&t.type==="mousemove"?(cu=t.screenX-wo.screenX,uu=t.screenY-wo.screenY):uu=cu=0,wo=t),cu)},movementY:function(t){return"movementY"in t?t.movementY:uu}}),ep=Vn(Dc),$y=Ot({},Dc,{dataTransfer:0}),ex=Vn($y),tx=Ot({},Ra,{relatedTarget:0}),fu=Vn(tx),nx=Ot({},mo,{animationName:0,elapsedTime:0,pseudoElement:0}),ix=Vn(nx),rx=Ot({},mo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),sx=Vn(rx),ox=Ot({},mo,{data:0}),tp=Vn(ox),ax={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ux(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=cx[t])?!!e[t]:!1}function zh(){return ux}var fx=Ot({},Ra,{key:function(t){if(t.key){var e=ax[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ul(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?lx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zh,charCode:function(t){return t.type==="keypress"?Ul(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ul(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),hx=Vn(fx),dx=Ot({},Dc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),np=Vn(dx),px=Ot({},Ra,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zh}),mx=Vn(px),gx=Ot({},mo,{propertyName:0,elapsedTime:0,pseudoElement:0}),vx=Vn(gx),_x=Ot({},Dc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),yx=Vn(_x),xx=[9,13,27,32],Bh=zi&&"CompositionEvent"in window,Wo=null;zi&&"documentMode"in document&&(Wo=document.documentMode);var Sx=zi&&"TextEvent"in window&&!Wo,Ig=zi&&(!Bh||Wo&&8<Wo&&11>=Wo),ip=" ",rp=!1;function Ug(t,e){switch(t){case"keyup":return xx.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Og(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ds=!1;function Mx(t,e){switch(t){case"compositionend":return Og(e);case"keypress":return e.which!==32?null:(rp=!0,ip);case"textInput":return t=e.data,t===ip&&rp?null:t;default:return null}}function Ex(t,e){if(Ds)return t==="compositionend"||!Bh&&Ug(t,e)?(t=Ng(),Il=Fh=sr=null,Ds=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ig&&e.locale!=="ko"?null:e.data;default:return null}}var wx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!wx[t.type]:e==="textarea"}function Fg(t,e,n,i){pg(i),e=$l(e,"onChange"),0<e.length&&(n=new kh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Xo=null,ua=null;function Tx(t){qg(t,0)}function Nc(t){var e=Us(t);if(ag(e))return t}function Ax(t,e){if(t==="change")return e}var kg=!1;if(zi){var hu;if(zi){var du="oninput"in document;if(!du){var op=document.createElement("div");op.setAttribute("oninput","return;"),du=typeof op.oninput=="function"}hu=du}else hu=!1;kg=hu&&(!document.documentMode||9<document.documentMode)}function ap(){Xo&&(Xo.detachEvent("onpropertychange",zg),ua=Xo=null)}function zg(t){if(t.propertyName==="value"&&Nc(ua)){var e=[];Fg(e,ua,t,Dh(t)),_g(Tx,e)}}function Cx(t,e,n){t==="focusin"?(ap(),Xo=e,ua=n,Xo.attachEvent("onpropertychange",zg)):t==="focusout"&&ap()}function bx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Nc(ua)}function Rx(t,e){if(t==="click")return Nc(e)}function Px(t,e){if(t==="input"||t==="change")return Nc(e)}function Lx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var hi=typeof Object.is=="function"?Object.is:Lx;function fa(t,e){if(hi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!hf.call(e,r)||!hi(t[r],e[r]))return!1}return!0}function lp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function cp(t,e){var n=lp(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=lp(n)}}function Bg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Bg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Gg(){for(var t=window,e=jl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=jl(t.document)}return e}function Gh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Dx(t){var e=Gg(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Bg(n.ownerDocument.documentElement,n)){if(i!==null&&Gh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=cp(n,s);var o=cp(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Nx=zi&&"documentMode"in document&&11>=document.documentMode,Ns=null,Lf=null,jo=null,Df=!1;function up(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Df||Ns==null||Ns!==jl(i)||(i=Ns,"selectionStart"in i&&Gh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),jo&&fa(jo,i)||(jo=i,i=$l(Lf,"onSelect"),0<i.length&&(e=new kh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ns)))}function Ga(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Is={animationend:Ga("Animation","AnimationEnd"),animationiteration:Ga("Animation","AnimationIteration"),animationstart:Ga("Animation","AnimationStart"),transitionend:Ga("Transition","TransitionEnd")},pu={},Hg={};zi&&(Hg=document.createElement("div").style,"AnimationEvent"in window||(delete Is.animationend.animation,delete Is.animationiteration.animation,delete Is.animationstart.animation),"TransitionEvent"in window||delete Is.transitionend.transition);function Ic(t){if(pu[t])return pu[t];if(!Is[t])return t;var e=Is[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Hg)return pu[t]=e[n];return t}var Vg=Ic("animationend"),Wg=Ic("animationiteration"),Xg=Ic("animationstart"),jg=Ic("transitionend"),Yg=new Map,fp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Tr(t,e){Yg.set(t,e),es(e,[t])}for(var mu=0;mu<fp.length;mu++){var gu=fp[mu],Ix=gu.toLowerCase(),Ux=gu[0].toUpperCase()+gu.slice(1);Tr(Ix,"on"+Ux)}Tr(Vg,"onAnimationEnd");Tr(Wg,"onAnimationIteration");Tr(Xg,"onAnimationStart");Tr("dblclick","onDoubleClick");Tr("focusin","onFocus");Tr("focusout","onBlur");Tr(jg,"onTransitionEnd");$s("onMouseEnter",["mouseout","mouseover"]);$s("onMouseLeave",["mouseout","mouseover"]);$s("onPointerEnter",["pointerout","pointerover"]);$s("onPointerLeave",["pointerout","pointerover"]);es("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));es("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));es("onBeforeInput",["compositionend","keypress","textInput","paste"]);es("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));es("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));es("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Go="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ox=new Set("cancel close invalid load scroll toggle".split(" ").concat(Go));function hp(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Iy(i,e,void 0,t),t.currentTarget=null}function qg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;hp(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;hp(r,a,c),s=l}}}if(ql)throw t=Cf,ql=!1,Cf=null,t}function Tt(t,e){var n=e[Ff];n===void 0&&(n=e[Ff]=new Set);var i=t+"__bubble";n.has(i)||(Zg(e,t,2,!1),n.add(i))}function vu(t,e,n){var i=0;e&&(i|=4),Zg(n,t,i,e)}var Ha="_reactListening"+Math.random().toString(36).slice(2);function ha(t){if(!t[Ha]){t[Ha]=!0,ng.forEach(function(n){n!=="selectionchange"&&(Ox.has(n)||vu(n,!1,t),vu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ha]||(e[Ha]=!0,vu("selectionchange",!1,e))}}function Zg(t,e,n,i){switch(Dg(e)){case 1:var r=Ky;break;case 4:r=Jy;break;default:r=Oh}n=r.bind(null,e,n,t),r=void 0,!Af||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function _u(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Br(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}_g(function(){var c=s,u=Dh(n),h=[];e:{var d=Yg.get(t);if(d!==void 0){var p=kh,_=t;switch(t){case"keypress":if(Ul(n)===0)break e;case"keydown":case"keyup":p=hx;break;case"focusin":_="focus",p=fu;break;case"focusout":_="blur",p=fu;break;case"beforeblur":case"afterblur":p=fu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=ep;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=ex;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=mx;break;case Vg:case Wg:case Xg:p=ix;break;case jg:p=vx;break;case"scroll":p=Qy;break;case"wheel":p=yx;break;case"copy":case"cut":case"paste":p=sx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=np}var y=(e&4)!==0,v=!y&&t==="scroll",f=y?d!==null?d+"Capture":null:d;y=[];for(var m=c,g;m!==null;){g=m;var x=g.stateNode;if(g.tag===5&&x!==null&&(g=x,f!==null&&(x=oa(m,f),x!=null&&y.push(da(m,x,g)))),v)break;m=m.return}0<y.length&&(d=new p(d,_,null,n,u),h.push({event:d,listeners:y}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==wf&&(_=n.relatedTarget||n.fromElement)&&(Br(_)||_[Bi]))break e;if((p||d)&&(d=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,p?(_=n.relatedTarget||n.toElement,p=c,_=_?Br(_):null,_!==null&&(v=ts(_),_!==v||_.tag!==5&&_.tag!==6)&&(_=null)):(p=null,_=c),p!==_)){if(y=ep,x="onMouseLeave",f="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(y=np,x="onPointerLeave",f="onPointerEnter",m="pointer"),v=p==null?d:Us(p),g=_==null?d:Us(_),d=new y(x,m+"leave",p,n,u),d.target=v,d.relatedTarget=g,x=null,Br(u)===c&&(y=new y(f,m+"enter",_,n,u),y.target=g,y.relatedTarget=v,x=y),v=x,p&&_)t:{for(y=p,f=_,m=0,g=y;g;g=ss(g))m++;for(g=0,x=f;x;x=ss(x))g++;for(;0<m-g;)y=ss(y),m--;for(;0<g-m;)f=ss(f),g--;for(;m--;){if(y===f||f!==null&&y===f.alternate)break t;y=ss(y),f=ss(f)}y=null}else y=null;p!==null&&dp(h,d,p,y,!1),_!==null&&v!==null&&dp(h,v,_,y,!0)}}e:{if(d=c?Us(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var C=Ax;else if(sp(d))if(kg)C=Px;else{C=bx;var w=Cx}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(C=Rx);if(C&&(C=C(t,c))){Fg(h,C,n,u);break e}w&&w(t,d,c),t==="focusout"&&(w=d._wrapperState)&&w.controlled&&d.type==="number"&&yf(d,"number",d.value)}switch(w=c?Us(c):window,t){case"focusin":(sp(w)||w.contentEditable==="true")&&(Ns=w,Lf=c,jo=null);break;case"focusout":jo=Lf=Ns=null;break;case"mousedown":Df=!0;break;case"contextmenu":case"mouseup":case"dragend":Df=!1,up(h,n,u);break;case"selectionchange":if(Nx)break;case"keydown":case"keyup":up(h,n,u)}var E;if(Bh)e:{switch(t){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else Ds?Ug(t,n)&&(P="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(P="onCompositionStart");P&&(Ig&&n.locale!=="ko"&&(Ds||P!=="onCompositionStart"?P==="onCompositionEnd"&&Ds&&(E=Ng()):(sr=u,Fh="value"in sr?sr.value:sr.textContent,Ds=!0)),w=$l(c,P),0<w.length&&(P=new tp(P,t,null,n,u),h.push({event:P,listeners:w}),E?P.data=E:(E=Og(n),E!==null&&(P.data=E)))),(E=Sx?Mx(t,n):Ex(t,n))&&(c=$l(c,"onBeforeInput"),0<c.length&&(u=new tp("onBeforeInput","beforeinput",null,n,u),h.push({event:u,listeners:c}),u.data=E))}qg(h,e)})}function da(t,e,n){return{instance:t,listener:e,currentTarget:n}}function $l(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=oa(t,n),s!=null&&i.unshift(da(t,s,r)),s=oa(t,e),s!=null&&i.push(da(t,s,r))),t=t.return}return i}function ss(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function dp(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=oa(n,s),l!=null&&o.unshift(da(n,l,a))):r||(l=oa(n,s),l!=null&&o.push(da(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var Fx=/\r\n?/g,kx=/\u0000|\uFFFD/g;function pp(t){return(typeof t=="string"?t:""+t).replace(Fx,`
`).replace(kx,"")}function Va(t,e,n){if(e=pp(e),pp(t)!==e&&n)throw Error(Te(425))}function ec(){}var Nf=null,If=null;function Uf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Of=typeof setTimeout=="function"?setTimeout:void 0,zx=typeof clearTimeout=="function"?clearTimeout:void 0,mp=typeof Promise=="function"?Promise:void 0,Bx=typeof queueMicrotask=="function"?queueMicrotask:typeof mp<"u"?function(t){return mp.resolve(null).then(t).catch(Gx)}:Of;function Gx(t){setTimeout(function(){throw t})}function yu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ca(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ca(e)}function pr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function gp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var go=Math.random().toString(36).slice(2),gi="__reactFiber$"+go,pa="__reactProps$"+go,Bi="__reactContainer$"+go,Ff="__reactEvents$"+go,Hx="__reactListeners$"+go,Vx="__reactHandles$"+go;function Br(t){var e=t[gi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Bi]||n[gi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=gp(t);t!==null;){if(n=t[gi])return n;t=gp(t)}return e}t=n,n=t.parentNode}return null}function Pa(t){return t=t[gi]||t[Bi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Us(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Te(33))}function Uc(t){return t[pa]||null}var kf=[],Os=-1;function Ar(t){return{current:t}}function Ct(t){0>Os||(t.current=kf[Os],kf[Os]=null,Os--)}function wt(t,e){Os++,kf[Os]=t.current,t.current=e}var Mr={},vn=Ar(Mr),Ln=Ar(!1),qr=Mr;function eo(t,e){var n=t.type.contextTypes;if(!n)return Mr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Dn(t){return t=t.childContextTypes,t!=null}function tc(){Ct(Ln),Ct(vn)}function vp(t,e,n){if(vn.current!==Mr)throw Error(Te(168));wt(vn,e),wt(Ln,n)}function Kg(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Te(108,Cy(t)||"Unknown",r));return Ot({},n,i)}function nc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Mr,qr=vn.current,wt(vn,t),wt(Ln,Ln.current),!0}function _p(t,e,n){var i=t.stateNode;if(!i)throw Error(Te(169));n?(t=Kg(t,e,qr),i.__reactInternalMemoizedMergedChildContext=t,Ct(Ln),Ct(vn),wt(vn,t)):Ct(Ln),wt(Ln,n)}var Li=null,Oc=!1,xu=!1;function Jg(t){Li===null?Li=[t]:Li.push(t)}function Wx(t){Oc=!0,Jg(t)}function Cr(){if(!xu&&Li!==null){xu=!0;var t=0,e=vt;try{var n=Li;for(vt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Li=null,Oc=!1}catch(r){throw Li!==null&&(Li=Li.slice(t+1)),Mg(Nh,Cr),r}finally{vt=e,xu=!1}}return null}var Fs=[],ks=0,ic=null,rc=0,Yn=[],qn=0,Zr=null,Ni=1,Ii="";function Ir(t,e){Fs[ks++]=rc,Fs[ks++]=ic,ic=t,rc=e}function Qg(t,e,n){Yn[qn++]=Ni,Yn[qn++]=Ii,Yn[qn++]=Zr,Zr=t;var i=Ni;t=Ii;var r=32-ui(i)-1;i&=~(1<<r),n+=1;var s=32-ui(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ni=1<<32-ui(e)+r|n<<r|i,Ii=s+t}else Ni=1<<s|n<<r|i,Ii=t}function Hh(t){t.return!==null&&(Ir(t,1),Qg(t,1,0))}function Vh(t){for(;t===ic;)ic=Fs[--ks],Fs[ks]=null,rc=Fs[--ks],Fs[ks]=null;for(;t===Zr;)Zr=Yn[--qn],Yn[qn]=null,Ii=Yn[--qn],Yn[qn]=null,Ni=Yn[--qn],Yn[qn]=null}var Bn=null,zn=null,Rt=!1,ai=null;function $g(t,e){var n=Jn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function yp(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Bn=t,zn=pr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Bn=t,zn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Zr!==null?{id:Ni,overflow:Ii}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Jn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Bn=t,zn=null,!0):!1;default:return!1}}function zf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Bf(t){if(Rt){var e=zn;if(e){var n=e;if(!yp(t,e)){if(zf(t))throw Error(Te(418));e=pr(n.nextSibling);var i=Bn;e&&yp(t,e)?$g(i,n):(t.flags=t.flags&-4097|2,Rt=!1,Bn=t)}}else{if(zf(t))throw Error(Te(418));t.flags=t.flags&-4097|2,Rt=!1,Bn=t}}}function xp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Bn=t}function Wa(t){if(t!==Bn)return!1;if(!Rt)return xp(t),Rt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Uf(t.type,t.memoizedProps)),e&&(e=zn)){if(zf(t))throw ev(),Error(Te(418));for(;e;)$g(t,e),e=pr(e.nextSibling)}if(xp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Te(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){zn=pr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}zn=null}}else zn=Bn?pr(t.stateNode.nextSibling):null;return!0}function ev(){for(var t=zn;t;)t=pr(t.nextSibling)}function to(){zn=Bn=null,Rt=!1}function Wh(t){ai===null?ai=[t]:ai.push(t)}var Xx=Yi.ReactCurrentBatchConfig;function To(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Te(309));var i=n.stateNode}if(!i)throw Error(Te(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(Te(284));if(!n._owner)throw Error(Te(290,t))}return t}function Xa(t,e){throw t=Object.prototype.toString.call(e),Error(Te(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Sp(t){var e=t._init;return e(t._payload)}function tv(t){function e(f,m){if(t){var g=f.deletions;g===null?(f.deletions=[m],f.flags|=16):g.push(m)}}function n(f,m){if(!t)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=_r(f,m),f.index=0,f.sibling=null,f}function s(f,m,g){return f.index=g,t?(g=f.alternate,g!==null?(g=g.index,g<m?(f.flags|=2,m):g):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function a(f,m,g,x){return m===null||m.tag!==6?(m=Cu(g,f.mode,x),m.return=f,m):(m=r(m,g),m.return=f,m)}function l(f,m,g,x){var C=g.type;return C===Ls?u(f,m,g.props.children,x,g.key):m!==null&&(m.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===er&&Sp(C)===m.type)?(x=r(m,g.props),x.ref=To(f,m,g),x.return=f,x):(x=Hl(g.type,g.key,g.props,null,f.mode,x),x.ref=To(f,m,g),x.return=f,x)}function c(f,m,g,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==g.containerInfo||m.stateNode.implementation!==g.implementation?(m=bu(g,f.mode,x),m.return=f,m):(m=r(m,g.children||[]),m.return=f,m)}function u(f,m,g,x,C){return m===null||m.tag!==7?(m=Wr(g,f.mode,x,C),m.return=f,m):(m=r(m,g),m.return=f,m)}function h(f,m,g){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Cu(""+m,f.mode,g),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ia:return g=Hl(m.type,m.key,m.props,null,f.mode,g),g.ref=To(f,null,m),g.return=f,g;case Ps:return m=bu(m,f.mode,g),m.return=f,m;case er:var x=m._init;return h(f,x(m._payload),g)}if(zo(m)||xo(m))return m=Wr(m,f.mode,g,null),m.return=f,m;Xa(f,m)}return null}function d(f,m,g,x){var C=m!==null?m.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return C!==null?null:a(f,m,""+g,x);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ia:return g.key===C?l(f,m,g,x):null;case Ps:return g.key===C?c(f,m,g,x):null;case er:return C=g._init,d(f,m,C(g._payload),x)}if(zo(g)||xo(g))return C!==null?null:u(f,m,g,x,null);Xa(f,g)}return null}function p(f,m,g,x,C){if(typeof x=="string"&&x!==""||typeof x=="number")return f=f.get(g)||null,a(m,f,""+x,C);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ia:return f=f.get(x.key===null?g:x.key)||null,l(m,f,x,C);case Ps:return f=f.get(x.key===null?g:x.key)||null,c(m,f,x,C);case er:var w=x._init;return p(f,m,g,w(x._payload),C)}if(zo(x)||xo(x))return f=f.get(g)||null,u(m,f,x,C,null);Xa(m,x)}return null}function _(f,m,g,x){for(var C=null,w=null,E=m,P=m=0,S=null;E!==null&&P<g.length;P++){E.index>P?(S=E,E=null):S=E.sibling;var M=d(f,E,g[P],x);if(M===null){E===null&&(E=S);break}t&&E&&M.alternate===null&&e(f,E),m=s(M,m,P),w===null?C=M:w.sibling=M,w=M,E=S}if(P===g.length)return n(f,E),Rt&&Ir(f,P),C;if(E===null){for(;P<g.length;P++)E=h(f,g[P],x),E!==null&&(m=s(E,m,P),w===null?C=E:w.sibling=E,w=E);return Rt&&Ir(f,P),C}for(E=i(f,E);P<g.length;P++)S=p(E,f,P,g[P],x),S!==null&&(t&&S.alternate!==null&&E.delete(S.key===null?P:S.key),m=s(S,m,P),w===null?C=S:w.sibling=S,w=S);return t&&E.forEach(function(F){return e(f,F)}),Rt&&Ir(f,P),C}function y(f,m,g,x){var C=xo(g);if(typeof C!="function")throw Error(Te(150));if(g=C.call(g),g==null)throw Error(Te(151));for(var w=C=null,E=m,P=m=0,S=null,M=g.next();E!==null&&!M.done;P++,M=g.next()){E.index>P?(S=E,E=null):S=E.sibling;var F=d(f,E,M.value,x);if(F===null){E===null&&(E=S);break}t&&E&&F.alternate===null&&e(f,E),m=s(F,m,P),w===null?C=F:w.sibling=F,w=F,E=S}if(M.done)return n(f,E),Rt&&Ir(f,P),C;if(E===null){for(;!M.done;P++,M=g.next())M=h(f,M.value,x),M!==null&&(m=s(M,m,P),w===null?C=M:w.sibling=M,w=M);return Rt&&Ir(f,P),C}for(E=i(f,E);!M.done;P++,M=g.next())M=p(E,f,P,M.value,x),M!==null&&(t&&M.alternate!==null&&E.delete(M.key===null?P:M.key),m=s(M,m,P),w===null?C=M:w.sibling=M,w=M);return t&&E.forEach(function(X){return e(f,X)}),Rt&&Ir(f,P),C}function v(f,m,g,x){if(typeof g=="object"&&g!==null&&g.type===Ls&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Ia:e:{for(var C=g.key,w=m;w!==null;){if(w.key===C){if(C=g.type,C===Ls){if(w.tag===7){n(f,w.sibling),m=r(w,g.props.children),m.return=f,f=m;break e}}else if(w.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===er&&Sp(C)===w.type){n(f,w.sibling),m=r(w,g.props),m.ref=To(f,w,g),m.return=f,f=m;break e}n(f,w);break}else e(f,w);w=w.sibling}g.type===Ls?(m=Wr(g.props.children,f.mode,x,g.key),m.return=f,f=m):(x=Hl(g.type,g.key,g.props,null,f.mode,x),x.ref=To(f,m,g),x.return=f,f=x)}return o(f);case Ps:e:{for(w=g.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===g.containerInfo&&m.stateNode.implementation===g.implementation){n(f,m.sibling),m=r(m,g.children||[]),m.return=f,f=m;break e}else{n(f,m);break}else e(f,m);m=m.sibling}m=bu(g,f.mode,x),m.return=f,f=m}return o(f);case er:return w=g._init,v(f,m,w(g._payload),x)}if(zo(g))return _(f,m,g,x);if(xo(g))return y(f,m,g,x);Xa(f,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,m!==null&&m.tag===6?(n(f,m.sibling),m=r(m,g),m.return=f,f=m):(n(f,m),m=Cu(g,f.mode,x),m.return=f,f=m),o(f)):n(f,m)}return v}var no=tv(!0),nv=tv(!1),sc=Ar(null),oc=null,zs=null,Xh=null;function jh(){Xh=zs=oc=null}function Yh(t){var e=sc.current;Ct(sc),t._currentValue=e}function Gf(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Zs(t,e){oc=t,Xh=zs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Pn=!0),t.firstContext=null)}function $n(t){var e=t._currentValue;if(Xh!==t)if(t={context:t,memoizedValue:e,next:null},zs===null){if(oc===null)throw Error(Te(308));zs=t,oc.dependencies={lanes:0,firstContext:t}}else zs=zs.next=t;return e}var Gr=null;function qh(t){Gr===null?Gr=[t]:Gr.push(t)}function iv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,qh(e)):(n.next=r.next,r.next=n),e.interleaved=n,Gi(t,i)}function Gi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var tr=!1;function Zh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function rv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Fi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function mr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Gi(t,n)}return r=i.interleaved,r===null?(e.next=e,qh(i)):(e.next=r.next,r.next=e),i.interleaved=e,Gi(t,n)}function Ol(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ih(t,n)}}function Mp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function ac(t,e,n,i){var r=t.updateQueue;tr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,y=a;switch(d=e,p=n,y.tag){case 1:if(_=y.payload,typeof _=="function"){h=_.call(p,h,d);break e}h=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=y.payload,d=typeof _=="function"?_.call(p,h,d):_,d==null)break e;h=Ot({},h,d);break e;case 2:tr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=h):u=u.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Jr|=o,t.lanes=o,t.memoizedState=h}}function Ep(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Te(191,r));r.call(i)}}}var La={},yi=Ar(La),ma=Ar(La),ga=Ar(La);function Hr(t){if(t===La)throw Error(Te(174));return t}function Kh(t,e){switch(wt(ga,e),wt(ma,t),wt(yi,La),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Sf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Sf(e,t)}Ct(yi),wt(yi,e)}function io(){Ct(yi),Ct(ma),Ct(ga)}function sv(t){Hr(ga.current);var e=Hr(yi.current),n=Sf(e,t.type);e!==n&&(wt(ma,t),wt(yi,n))}function Jh(t){ma.current===t&&(Ct(yi),Ct(ma))}var Nt=Ar(0);function lc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Su=[];function Qh(){for(var t=0;t<Su.length;t++)Su[t]._workInProgressVersionPrimary=null;Su.length=0}var Fl=Yi.ReactCurrentDispatcher,Mu=Yi.ReactCurrentBatchConfig,Kr=0,Ut=null,Yt=null,en=null,cc=!1,Yo=!1,va=0,jx=0;function fn(){throw Error(Te(321))}function $h(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!hi(t[n],e[n]))return!1;return!0}function ed(t,e,n,i,r,s){if(Kr=s,Ut=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Fl.current=t===null||t.memoizedState===null?Kx:Jx,t=n(i,r),Yo){s=0;do{if(Yo=!1,va=0,25<=s)throw Error(Te(301));s+=1,en=Yt=null,e.updateQueue=null,Fl.current=Qx,t=n(i,r)}while(Yo)}if(Fl.current=uc,e=Yt!==null&&Yt.next!==null,Kr=0,en=Yt=Ut=null,cc=!1,e)throw Error(Te(300));return t}function td(){var t=va!==0;return va=0,t}function pi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?Ut.memoizedState=en=t:en=en.next=t,en}function ei(){if(Yt===null){var t=Ut.alternate;t=t!==null?t.memoizedState:null}else t=Yt.next;var e=en===null?Ut.memoizedState:en.next;if(e!==null)en=e,Yt=t;else{if(t===null)throw Error(Te(310));Yt=t,t={memoizedState:Yt.memoizedState,baseState:Yt.baseState,baseQueue:Yt.baseQueue,queue:Yt.queue,next:null},en===null?Ut.memoizedState=en=t:en=en.next=t}return en}function _a(t,e){return typeof e=="function"?e(t):e}function Eu(t){var e=ei(),n=e.queue;if(n===null)throw Error(Te(311));n.lastRenderedReducer=t;var i=Yt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Kr&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Ut.lanes|=u,Jr|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,hi(i,e.memoizedState)||(Pn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ut.lanes|=s,Jr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function wu(t){var e=ei(),n=e.queue;if(n===null)throw Error(Te(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);hi(s,e.memoizedState)||(Pn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function ov(){}function av(t,e){var n=Ut,i=ei(),r=e(),s=!hi(i.memoizedState,r);if(s&&(i.memoizedState=r,Pn=!0),i=i.queue,nd(uv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||en!==null&&en.memoizedState.tag&1){if(n.flags|=2048,ya(9,cv.bind(null,n,i,r,e),void 0,null),nn===null)throw Error(Te(349));Kr&30||lv(n,e,r)}return r}function lv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function cv(t,e,n,i){e.value=n,e.getSnapshot=i,fv(e)&&hv(t)}function uv(t,e,n){return n(function(){fv(e)&&hv(t)})}function fv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!hi(t,n)}catch{return!0}}function hv(t){var e=Gi(t,1);e!==null&&fi(e,t,1,-1)}function wp(t){var e=pi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:t},e.queue=t,t=t.dispatch=Zx.bind(null,Ut,t),[e.memoizedState,t]}function ya(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function dv(){return ei().memoizedState}function kl(t,e,n,i){var r=pi();Ut.flags|=t,r.memoizedState=ya(1|e,n,void 0,i===void 0?null:i)}function Fc(t,e,n,i){var r=ei();i=i===void 0?null:i;var s=void 0;if(Yt!==null){var o=Yt.memoizedState;if(s=o.destroy,i!==null&&$h(i,o.deps)){r.memoizedState=ya(e,n,s,i);return}}Ut.flags|=t,r.memoizedState=ya(1|e,n,s,i)}function Tp(t,e){return kl(8390656,8,t,e)}function nd(t,e){return Fc(2048,8,t,e)}function pv(t,e){return Fc(4,2,t,e)}function mv(t,e){return Fc(4,4,t,e)}function gv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function vv(t,e,n){return n=n!=null?n.concat([t]):null,Fc(4,4,gv.bind(null,e,t),n)}function id(){}function _v(t,e){var n=ei();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&$h(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function yv(t,e){var n=ei();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&$h(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function xv(t,e,n){return Kr&21?(hi(n,e)||(n=Tg(),Ut.lanes|=n,Jr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Pn=!0),t.memoizedState=n)}function Yx(t,e){var n=vt;vt=n!==0&&4>n?n:4,t(!0);var i=Mu.transition;Mu.transition={};try{t(!1),e()}finally{vt=n,Mu.transition=i}}function Sv(){return ei().memoizedState}function qx(t,e,n){var i=vr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Mv(t))Ev(e,n);else if(n=iv(t,e,n,i),n!==null){var r=Mn();fi(n,t,i,r),wv(n,e,i)}}function Zx(t,e,n){var i=vr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Mv(t))Ev(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,hi(a,o)){var l=e.interleaved;l===null?(r.next=r,qh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=iv(t,e,r,i),n!==null&&(r=Mn(),fi(n,t,i,r),wv(n,e,i))}}function Mv(t){var e=t.alternate;return t===Ut||e!==null&&e===Ut}function Ev(t,e){Yo=cc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function wv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ih(t,n)}}var uc={readContext:$n,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useInsertionEffect:fn,useLayoutEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useMutableSource:fn,useSyncExternalStore:fn,useId:fn,unstable_isNewReconciler:!1},Kx={readContext:$n,useCallback:function(t,e){return pi().memoizedState=[t,e===void 0?null:e],t},useContext:$n,useEffect:Tp,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,kl(4194308,4,gv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return kl(4194308,4,t,e)},useInsertionEffect:function(t,e){return kl(4,2,t,e)},useMemo:function(t,e){var n=pi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=pi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=qx.bind(null,Ut,t),[i.memoizedState,t]},useRef:function(t){var e=pi();return t={current:t},e.memoizedState=t},useState:wp,useDebugValue:id,useDeferredValue:function(t){return pi().memoizedState=t},useTransition:function(){var t=wp(!1),e=t[0];return t=Yx.bind(null,t[1]),pi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ut,r=pi();if(Rt){if(n===void 0)throw Error(Te(407));n=n()}else{if(n=e(),nn===null)throw Error(Te(349));Kr&30||lv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Tp(uv.bind(null,i,s,t),[t]),i.flags|=2048,ya(9,cv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=pi(),e=nn.identifierPrefix;if(Rt){var n=Ii,i=Ni;n=(i&~(1<<32-ui(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=va++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=jx++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Jx={readContext:$n,useCallback:_v,useContext:$n,useEffect:nd,useImperativeHandle:vv,useInsertionEffect:pv,useLayoutEffect:mv,useMemo:yv,useReducer:Eu,useRef:dv,useState:function(){return Eu(_a)},useDebugValue:id,useDeferredValue:function(t){var e=ei();return xv(e,Yt.memoizedState,t)},useTransition:function(){var t=Eu(_a)[0],e=ei().memoizedState;return[t,e]},useMutableSource:ov,useSyncExternalStore:av,useId:Sv,unstable_isNewReconciler:!1},Qx={readContext:$n,useCallback:_v,useContext:$n,useEffect:nd,useImperativeHandle:vv,useInsertionEffect:pv,useLayoutEffect:mv,useMemo:yv,useReducer:wu,useRef:dv,useState:function(){return wu(_a)},useDebugValue:id,useDeferredValue:function(t){var e=ei();return Yt===null?e.memoizedState=t:xv(e,Yt.memoizedState,t)},useTransition:function(){var t=wu(_a)[0],e=ei().memoizedState;return[t,e]},useMutableSource:ov,useSyncExternalStore:av,useId:Sv,unstable_isNewReconciler:!1};function si(t,e){if(t&&t.defaultProps){e=Ot({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Hf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ot({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var kc={isMounted:function(t){return(t=t._reactInternals)?ts(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Mn(),r=vr(t),s=Fi(i,r);s.payload=e,n!=null&&(s.callback=n),e=mr(t,s,r),e!==null&&(fi(e,t,r,i),Ol(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Mn(),r=vr(t),s=Fi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=mr(t,s,r),e!==null&&(fi(e,t,r,i),Ol(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Mn(),i=vr(t),r=Fi(n,i);r.tag=2,e!=null&&(r.callback=e),e=mr(t,r,i),e!==null&&(fi(e,t,i,n),Ol(e,t,i))}};function Ap(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!fa(n,i)||!fa(r,s):!0}function Tv(t,e,n){var i=!1,r=Mr,s=e.contextType;return typeof s=="object"&&s!==null?s=$n(s):(r=Dn(e)?qr:vn.current,i=e.contextTypes,s=(i=i!=null)?eo(t,r):Mr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=kc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Cp(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&kc.enqueueReplaceState(e,e.state,null)}function Vf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Zh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=$n(s):(s=Dn(e)?qr:vn.current,r.context=eo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Hf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&kc.enqueueReplaceState(r,r.state,null),ac(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ro(t,e){try{var n="",i=e;do n+=Ay(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Tu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Wf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var $x=typeof WeakMap=="function"?WeakMap:Map;function Av(t,e,n){n=Fi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){hc||(hc=!0,eh=i),Wf(t,e)},n}function Cv(t,e,n){n=Fi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Wf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Wf(t,e),typeof i!="function"&&(gr===null?gr=new Set([this]):gr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function bp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new $x;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=d1.bind(null,t,e,n),e.then(t,t))}function Rp(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Pp(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Fi(-1,1),e.tag=2,mr(n,e,1))),n.lanes|=1),t)}var e1=Yi.ReactCurrentOwner,Pn=!1;function xn(t,e,n,i){e.child=t===null?nv(e,null,n,i):no(e,t.child,n,i)}function Lp(t,e,n,i,r){n=n.render;var s=e.ref;return Zs(e,r),i=ed(t,e,n,i,s,r),n=td(),t!==null&&!Pn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Hi(t,e,r)):(Rt&&n&&Hh(e),e.flags|=1,xn(t,e,i,r),e.child)}function Dp(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!fd(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,bv(t,e,s,i,r)):(t=Hl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:fa,n(o,i)&&t.ref===e.ref)return Hi(t,e,r)}return e.flags|=1,t=_r(s,i),t.ref=e.ref,t.return=e,e.child=t}function bv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(fa(s,i)&&t.ref===e.ref)if(Pn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Pn=!0);else return e.lanes=t.lanes,Hi(t,e,r)}return Xf(t,e,n,i,r)}function Rv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},wt(Gs,kn),kn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,wt(Gs,kn),kn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,wt(Gs,kn),kn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,wt(Gs,kn),kn|=i;return xn(t,e,r,n),e.child}function Pv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Xf(t,e,n,i,r){var s=Dn(n)?qr:vn.current;return s=eo(e,s),Zs(e,r),n=ed(t,e,n,i,s,r),i=td(),t!==null&&!Pn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Hi(t,e,r)):(Rt&&i&&Hh(e),e.flags|=1,xn(t,e,n,r),e.child)}function Np(t,e,n,i,r){if(Dn(n)){var s=!0;nc(e)}else s=!1;if(Zs(e,r),e.stateNode===null)zl(t,e),Tv(e,n,i),Vf(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=$n(c):(c=Dn(n)?qr:vn.current,c=eo(e,c));var u=n.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&Cp(e,o,i,c),tr=!1;var d=e.memoizedState;o.state=d,ac(e,i,o,r),l=e.memoizedState,a!==i||d!==l||Ln.current||tr?(typeof u=="function"&&(Hf(e,n,u,i),l=e.memoizedState),(a=tr||Ap(e,n,a,i,d,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,rv(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:si(e.type,a),o.props=c,h=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=$n(l):(l=Dn(n)?qr:vn.current,l=eo(e,l));var p=n.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&Cp(e,o,i,l),tr=!1,d=e.memoizedState,o.state=d,ac(e,i,o,r);var _=e.memoizedState;a!==h||d!==_||Ln.current||tr?(typeof p=="function"&&(Hf(e,n,p,i),_=e.memoizedState),(c=tr||Ap(e,n,c,i,d,_,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return jf(t,e,n,i,s,r)}function jf(t,e,n,i,r,s){Pv(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&_p(e,n,!1),Hi(t,e,s);i=e.stateNode,e1.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=no(e,t.child,null,s),e.child=no(e,null,a,s)):xn(t,e,a,s),e.memoizedState=i.state,r&&_p(e,n,!0),e.child}function Lv(t){var e=t.stateNode;e.pendingContext?vp(t,e.pendingContext,e.pendingContext!==e.context):e.context&&vp(t,e.context,!1),Kh(t,e.containerInfo)}function Ip(t,e,n,i,r){return to(),Wh(r),e.flags|=256,xn(t,e,n,i),e.child}var Yf={dehydrated:null,treeContext:null,retryLane:0};function qf(t){return{baseLanes:t,cachePool:null,transitions:null}}function Dv(t,e,n){var i=e.pendingProps,r=Nt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),wt(Nt,r&1),t===null)return Bf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Gc(o,i,0,null),t=Wr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=qf(n),e.memoizedState=Yf,t):rd(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return t1(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=_r(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=_r(a,s):(s=Wr(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?qf(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Yf,i}return s=t.child,t=s.sibling,i=_r(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function rd(t,e){return e=Gc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function ja(t,e,n,i){return i!==null&&Wh(i),no(e,t.child,null,n),t=rd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function t1(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Tu(Error(Te(422))),ja(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Gc({mode:"visible",children:i.children},r,0,null),s=Wr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&no(e,t.child,null,o),e.child.memoizedState=qf(o),e.memoizedState=Yf,s);if(!(e.mode&1))return ja(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Te(419)),i=Tu(s,i,void 0),ja(t,e,o,i)}if(a=(o&t.childLanes)!==0,Pn||a){if(i=nn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Gi(t,r),fi(i,t,r,-1))}return ud(),i=Tu(Error(Te(421))),ja(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=p1.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,zn=pr(r.nextSibling),Bn=e,Rt=!0,ai=null,t!==null&&(Yn[qn++]=Ni,Yn[qn++]=Ii,Yn[qn++]=Zr,Ni=t.id,Ii=t.overflow,Zr=e),e=rd(e,i.children),e.flags|=4096,e)}function Up(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Gf(t.return,e,n)}function Au(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Nv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(xn(t,e,i.children,n),i=Nt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Up(t,n,e);else if(t.tag===19)Up(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(wt(Nt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&lc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Au(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&lc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Au(e,!0,n,null,s);break;case"together":Au(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function zl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Hi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Jr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Te(153));if(e.child!==null){for(t=e.child,n=_r(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=_r(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function n1(t,e,n){switch(e.tag){case 3:Lv(e),to();break;case 5:sv(e);break;case 1:Dn(e.type)&&nc(e);break;case 4:Kh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;wt(sc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(wt(Nt,Nt.current&1),e.flags|=128,null):n&e.child.childLanes?Dv(t,e,n):(wt(Nt,Nt.current&1),t=Hi(t,e,n),t!==null?t.sibling:null);wt(Nt,Nt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Nv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),wt(Nt,Nt.current),i)break;return null;case 22:case 23:return e.lanes=0,Rv(t,e,n)}return Hi(t,e,n)}var Iv,Zf,Uv,Ov;Iv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Zf=function(){};Uv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Hr(yi.current);var s=null;switch(n){case"input":r=vf(t,r),i=vf(t,i),s=[];break;case"select":r=Ot({},r,{value:void 0}),i=Ot({},i,{value:void 0}),s=[];break;case"textarea":r=xf(t,r),i=xf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=ec)}Mf(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(ra.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(ra.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Tt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Ov=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ao(t,e){if(!Rt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function hn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function i1(t,e,n){var i=e.pendingProps;switch(Vh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(e),null;case 1:return Dn(e.type)&&tc(),hn(e),null;case 3:return i=e.stateNode,io(),Ct(Ln),Ct(vn),Qh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Wa(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ai!==null&&(ih(ai),ai=null))),Zf(t,e),hn(e),null;case 5:Jh(e);var r=Hr(ga.current);if(n=e.type,t!==null&&e.stateNode!=null)Uv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Te(166));return hn(e),null}if(t=Hr(yi.current),Wa(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[gi]=e,i[pa]=s,t=(e.mode&1)!==0,n){case"dialog":Tt("cancel",i),Tt("close",i);break;case"iframe":case"object":case"embed":Tt("load",i);break;case"video":case"audio":for(r=0;r<Go.length;r++)Tt(Go[r],i);break;case"source":Tt("error",i);break;case"img":case"image":case"link":Tt("error",i),Tt("load",i);break;case"details":Tt("toggle",i);break;case"input":Wd(i,s),Tt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Tt("invalid",i);break;case"textarea":jd(i,s),Tt("invalid",i)}Mf(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Va(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Va(i.textContent,a,t),r=["children",""+a]):ra.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Tt("scroll",i)}switch(n){case"input":Ua(i),Xd(i,s,!0);break;case"textarea":Ua(i),Yd(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=ec)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=ug(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[gi]=e,t[pa]=i,Iv(t,e,!1,!1),e.stateNode=t;e:{switch(o=Ef(n,i),n){case"dialog":Tt("cancel",t),Tt("close",t),r=i;break;case"iframe":case"object":case"embed":Tt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Go.length;r++)Tt(Go[r],t);r=i;break;case"source":Tt("error",t),r=i;break;case"img":case"image":case"link":Tt("error",t),Tt("load",t),r=i;break;case"details":Tt("toggle",t),r=i;break;case"input":Wd(t,i),r=vf(t,i),Tt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Ot({},i,{value:void 0}),Tt("invalid",t);break;case"textarea":jd(t,i),r=xf(t,i),Tt("invalid",t);break;default:r=i}Mf(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?dg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&fg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&sa(t,l):typeof l=="number"&&sa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ra.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Tt("scroll",t):l!=null&&bh(t,s,l,o))}switch(n){case"input":Ua(t),Xd(t,i,!1);break;case"textarea":Ua(t),Yd(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Sr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Xs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Xs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=ec)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return hn(e),null;case 6:if(t&&e.stateNode!=null)Ov(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Te(166));if(n=Hr(ga.current),Hr(yi.current),Wa(e)){if(i=e.stateNode,n=e.memoizedProps,i[gi]=e,(s=i.nodeValue!==n)&&(t=Bn,t!==null))switch(t.tag){case 3:Va(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Va(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[gi]=e,e.stateNode=i}return hn(e),null;case 13:if(Ct(Nt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Rt&&zn!==null&&e.mode&1&&!(e.flags&128))ev(),to(),e.flags|=98560,s=!1;else if(s=Wa(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Te(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Te(317));s[gi]=e}else to(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;hn(e),s=!1}else ai!==null&&(ih(ai),ai=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Nt.current&1?Zt===0&&(Zt=3):ud())),e.updateQueue!==null&&(e.flags|=4),hn(e),null);case 4:return io(),Zf(t,e),t===null&&ha(e.stateNode.containerInfo),hn(e),null;case 10:return Yh(e.type._context),hn(e),null;case 17:return Dn(e.type)&&tc(),hn(e),null;case 19:if(Ct(Nt),s=e.memoizedState,s===null)return hn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Ao(s,!1);else{if(Zt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=lc(t),o!==null){for(e.flags|=128,Ao(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return wt(Nt,Nt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Bt()>so&&(e.flags|=128,i=!0,Ao(s,!1),e.lanes=4194304)}else{if(!i)if(t=lc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ao(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Rt)return hn(e),null}else 2*Bt()-s.renderingStartTime>so&&n!==1073741824&&(e.flags|=128,i=!0,Ao(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Bt(),e.sibling=null,n=Nt.current,wt(Nt,i?n&1|2:n&1),e):(hn(e),null);case 22:case 23:return cd(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?kn&1073741824&&(hn(e),e.subtreeFlags&6&&(e.flags|=8192)):hn(e),null;case 24:return null;case 25:return null}throw Error(Te(156,e.tag))}function r1(t,e){switch(Vh(e),e.tag){case 1:return Dn(e.type)&&tc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return io(),Ct(Ln),Ct(vn),Qh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Jh(e),null;case 13:if(Ct(Nt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Te(340));to()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ct(Nt),null;case 4:return io(),null;case 10:return Yh(e.type._context),null;case 22:case 23:return cd(),null;case 24:return null;default:return null}}var Ya=!1,gn=!1,s1=typeof WeakSet=="function"?WeakSet:Set,We=null;function Bs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Ft(t,e,i)}else n.current=null}function Kf(t,e,n){try{n()}catch(i){Ft(t,e,i)}}var Op=!1;function o1(t,e){if(Nf=Jl,t=Gg(),Gh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=t,d=null;t:for(;;){for(var p;h!==n||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===t)break t;if(d===n&&++c===r&&(a=o),d===s&&++u===i&&(l=o),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(If={focusedElem:t,selectionRange:n},Jl=!1,We=e;We!==null;)if(e=We,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,We=t;else for(;We!==null;){e=We;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var y=_.memoizedProps,v=_.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?y:si(e.type,y),v);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var g=e.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Te(163))}}catch(x){Ft(e,e.return,x)}if(t=e.sibling,t!==null){t.return=e.return,We=t;break}We=e.return}return _=Op,Op=!1,_}function qo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Kf(e,n,s)}r=r.next}while(r!==i)}}function zc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Jf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Fv(t){var e=t.alternate;e!==null&&(t.alternate=null,Fv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[gi],delete e[pa],delete e[Ff],delete e[Hx],delete e[Vx])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function kv(t){return t.tag===5||t.tag===3||t.tag===4}function Fp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||kv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Qf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=ec));else if(i!==4&&(t=t.child,t!==null))for(Qf(t,e,n),t=t.sibling;t!==null;)Qf(t,e,n),t=t.sibling}function $f(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for($f(t,e,n),t=t.sibling;t!==null;)$f(t,e,n),t=t.sibling}var rn=null,oi=!1;function qi(t,e,n){for(n=n.child;n!==null;)zv(t,e,n),n=n.sibling}function zv(t,e,n){if(_i&&typeof _i.onCommitFiberUnmount=="function")try{_i.onCommitFiberUnmount(Lc,n)}catch{}switch(n.tag){case 5:gn||Bs(n,e);case 6:var i=rn,r=oi;rn=null,qi(t,e,n),rn=i,oi=r,rn!==null&&(oi?(t=rn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):rn.removeChild(n.stateNode));break;case 18:rn!==null&&(oi?(t=rn,n=n.stateNode,t.nodeType===8?yu(t.parentNode,n):t.nodeType===1&&yu(t,n),ca(t)):yu(rn,n.stateNode));break;case 4:i=rn,r=oi,rn=n.stateNode.containerInfo,oi=!0,qi(t,e,n),rn=i,oi=r;break;case 0:case 11:case 14:case 15:if(!gn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Kf(n,e,o),r=r.next}while(r!==i)}qi(t,e,n);break;case 1:if(!gn&&(Bs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Ft(n,e,a)}qi(t,e,n);break;case 21:qi(t,e,n);break;case 22:n.mode&1?(gn=(i=gn)||n.memoizedState!==null,qi(t,e,n),gn=i):qi(t,e,n);break;default:qi(t,e,n)}}function kp(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new s1),e.forEach(function(i){var r=m1.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ti(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:rn=a.stateNode,oi=!1;break e;case 3:rn=a.stateNode.containerInfo,oi=!0;break e;case 4:rn=a.stateNode.containerInfo,oi=!0;break e}a=a.return}if(rn===null)throw Error(Te(160));zv(s,o,r),rn=null,oi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Ft(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Bv(e,t),e=e.sibling}function Bv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ti(e,t),di(t),i&4){try{qo(3,t,t.return),zc(3,t)}catch(y){Ft(t,t.return,y)}try{qo(5,t,t.return)}catch(y){Ft(t,t.return,y)}}break;case 1:ti(e,t),di(t),i&512&&n!==null&&Bs(n,n.return);break;case 5:if(ti(e,t),di(t),i&512&&n!==null&&Bs(n,n.return),t.flags&32){var r=t.stateNode;try{sa(r,"")}catch(y){Ft(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&lg(r,s),Ef(a,o);var c=Ef(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?dg(r,h):u==="dangerouslySetInnerHTML"?fg(r,h):u==="children"?sa(r,h):bh(r,u,h,c)}switch(a){case"input":_f(r,s);break;case"textarea":cg(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Xs(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?Xs(r,!!s.multiple,s.defaultValue,!0):Xs(r,!!s.multiple,s.multiple?[]:"",!1))}r[pa]=s}catch(y){Ft(t,t.return,y)}}break;case 6:if(ti(e,t),di(t),i&4){if(t.stateNode===null)throw Error(Te(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){Ft(t,t.return,y)}}break;case 3:if(ti(e,t),di(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ca(e.containerInfo)}catch(y){Ft(t,t.return,y)}break;case 4:ti(e,t),di(t);break;case 13:ti(e,t),di(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(ad=Bt())),i&4&&kp(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(gn=(c=gn)||u,ti(e,t),gn=c):ti(e,t),di(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&t.mode&1)for(We=t,u=t.child;u!==null;){for(h=We=u;We!==null;){switch(d=We,p=d.child,d.tag){case 0:case 11:case 14:case 15:qo(4,d,d.return);break;case 1:Bs(d,d.return);var _=d.stateNode;if(typeof _.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(y){Ft(i,n,y)}}break;case 5:Bs(d,d.return);break;case 22:if(d.memoizedState!==null){Bp(h);continue}}p!==null?(p.return=d,We=p):Bp(h)}u=u.sibling}e:for(u=null,h=t;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=hg("display",o))}catch(y){Ft(t,t.return,y)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(y){Ft(t,t.return,y)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:ti(e,t),di(t),i&4&&kp(t);break;case 21:break;default:ti(e,t),di(t)}}function di(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(kv(n)){var i=n;break e}n=n.return}throw Error(Te(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(sa(r,""),i.flags&=-33);var s=Fp(t);$f(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Fp(t);Qf(t,a,o);break;default:throw Error(Te(161))}}catch(l){Ft(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function a1(t,e,n){We=t,Gv(t)}function Gv(t,e,n){for(var i=(t.mode&1)!==0;We!==null;){var r=We,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ya;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||gn;a=Ya;var c=gn;if(Ya=o,(gn=l)&&!c)for(We=r;We!==null;)o=We,l=o.child,o.tag===22&&o.memoizedState!==null?Gp(r):l!==null?(l.return=o,We=l):Gp(r);for(;s!==null;)We=s,Gv(s),s=s.sibling;We=r,Ya=a,gn=c}zp(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,We=s):zp(t)}}function zp(t){for(;We!==null;){var e=We;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:gn||zc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!gn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:si(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Ep(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Ep(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&ca(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Te(163))}gn||e.flags&512&&Jf(e)}catch(d){Ft(e,e.return,d)}}if(e===t){We=null;break}if(n=e.sibling,n!==null){n.return=e.return,We=n;break}We=e.return}}function Bp(t){for(;We!==null;){var e=We;if(e===t){We=null;break}var n=e.sibling;if(n!==null){n.return=e.return,We=n;break}We=e.return}}function Gp(t){for(;We!==null;){var e=We;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{zc(4,e)}catch(l){Ft(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ft(e,r,l)}}var s=e.return;try{Jf(e)}catch(l){Ft(e,s,l)}break;case 5:var o=e.return;try{Jf(e)}catch(l){Ft(e,o,l)}}}catch(l){Ft(e,e.return,l)}if(e===t){We=null;break}var a=e.sibling;if(a!==null){a.return=e.return,We=a;break}We=e.return}}var l1=Math.ceil,fc=Yi.ReactCurrentDispatcher,sd=Yi.ReactCurrentOwner,Qn=Yi.ReactCurrentBatchConfig,pt=0,nn=null,jt=null,an=0,kn=0,Gs=Ar(0),Zt=0,xa=null,Jr=0,Bc=0,od=0,Zo=null,Cn=null,ad=0,so=1/0,Pi=null,hc=!1,eh=null,gr=null,qa=!1,or=null,dc=0,Ko=0,th=null,Bl=-1,Gl=0;function Mn(){return pt&6?Bt():Bl!==-1?Bl:Bl=Bt()}function vr(t){return t.mode&1?pt&2&&an!==0?an&-an:Xx.transition!==null?(Gl===0&&(Gl=Tg()),Gl):(t=vt,t!==0||(t=window.event,t=t===void 0?16:Dg(t.type)),t):1}function fi(t,e,n,i){if(50<Ko)throw Ko=0,th=null,Error(Te(185));ba(t,n,i),(!(pt&2)||t!==nn)&&(t===nn&&(!(pt&2)&&(Bc|=n),Zt===4&&rr(t,an)),Nn(t,i),n===1&&pt===0&&!(e.mode&1)&&(so=Bt()+500,Oc&&Cr()))}function Nn(t,e){var n=t.callbackNode;Xy(t,e);var i=Kl(t,t===nn?an:0);if(i===0)n!==null&&Kd(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Kd(n),e===1)t.tag===0?Wx(Hp.bind(null,t)):Jg(Hp.bind(null,t)),Bx(function(){!(pt&6)&&Cr()}),n=null;else{switch(Ag(i)){case 1:n=Nh;break;case 4:n=Eg;break;case 16:n=Zl;break;case 536870912:n=wg;break;default:n=Zl}n=Zv(n,Hv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Hv(t,e){if(Bl=-1,Gl=0,pt&6)throw Error(Te(327));var n=t.callbackNode;if(Ks()&&t.callbackNode!==n)return null;var i=Kl(t,t===nn?an:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=pc(t,i);else{e=i;var r=pt;pt|=2;var s=Wv();(nn!==t||an!==e)&&(Pi=null,so=Bt()+500,Vr(t,e));do try{f1();break}catch(a){Vv(t,a)}while(!0);jh(),fc.current=s,pt=r,jt!==null?e=0:(nn=null,an=0,e=Zt)}if(e!==0){if(e===2&&(r=bf(t),r!==0&&(i=r,e=nh(t,r))),e===1)throw n=xa,Vr(t,0),rr(t,i),Nn(t,Bt()),n;if(e===6)rr(t,i);else{if(r=t.current.alternate,!(i&30)&&!c1(r)&&(e=pc(t,i),e===2&&(s=bf(t),s!==0&&(i=s,e=nh(t,s))),e===1))throw n=xa,Vr(t,0),rr(t,i),Nn(t,Bt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Te(345));case 2:Ur(t,Cn,Pi);break;case 3:if(rr(t,i),(i&130023424)===i&&(e=ad+500-Bt(),10<e)){if(Kl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Mn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Of(Ur.bind(null,t,Cn,Pi),e);break}Ur(t,Cn,Pi);break;case 4:if(rr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-ui(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Bt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*l1(i/1960))-i,10<i){t.timeoutHandle=Of(Ur.bind(null,t,Cn,Pi),i);break}Ur(t,Cn,Pi);break;case 5:Ur(t,Cn,Pi);break;default:throw Error(Te(329))}}}return Nn(t,Bt()),t.callbackNode===n?Hv.bind(null,t):null}function nh(t,e){var n=Zo;return t.current.memoizedState.isDehydrated&&(Vr(t,e).flags|=256),t=pc(t,e),t!==2&&(e=Cn,Cn=n,e!==null&&ih(e)),t}function ih(t){Cn===null?Cn=t:Cn.push.apply(Cn,t)}function c1(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!hi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function rr(t,e){for(e&=~od,e&=~Bc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ui(e),i=1<<n;t[n]=-1,e&=~i}}function Hp(t){if(pt&6)throw Error(Te(327));Ks();var e=Kl(t,0);if(!(e&1))return Nn(t,Bt()),null;var n=pc(t,e);if(t.tag!==0&&n===2){var i=bf(t);i!==0&&(e=i,n=nh(t,i))}if(n===1)throw n=xa,Vr(t,0),rr(t,e),Nn(t,Bt()),n;if(n===6)throw Error(Te(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Ur(t,Cn,Pi),Nn(t,Bt()),null}function ld(t,e){var n=pt;pt|=1;try{return t(e)}finally{pt=n,pt===0&&(so=Bt()+500,Oc&&Cr())}}function Qr(t){or!==null&&or.tag===0&&!(pt&6)&&Ks();var e=pt;pt|=1;var n=Qn.transition,i=vt;try{if(Qn.transition=null,vt=1,t)return t()}finally{vt=i,Qn.transition=n,pt=e,!(pt&6)&&Cr()}}function cd(){kn=Gs.current,Ct(Gs)}function Vr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,zx(n)),jt!==null)for(n=jt.return;n!==null;){var i=n;switch(Vh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&tc();break;case 3:io(),Ct(Ln),Ct(vn),Qh();break;case 5:Jh(i);break;case 4:io();break;case 13:Ct(Nt);break;case 19:Ct(Nt);break;case 10:Yh(i.type._context);break;case 22:case 23:cd()}n=n.return}if(nn=t,jt=t=_r(t.current,null),an=kn=e,Zt=0,xa=null,od=Bc=Jr=0,Cn=Zo=null,Gr!==null){for(e=0;e<Gr.length;e++)if(n=Gr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Gr=null}return t}function Vv(t,e){do{var n=jt;try{if(jh(),Fl.current=uc,cc){for(var i=Ut.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}cc=!1}if(Kr=0,en=Yt=Ut=null,Yo=!1,va=0,sd.current=null,n===null||n.return===null){Zt=1,xa=e,jt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=an,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var d=u.alternate;d?(u.updateQueue=d.updateQueue,u.memoizedState=d.memoizedState,u.lanes=d.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=Rp(o);if(p!==null){p.flags&=-257,Pp(p,o,a,s,e),p.mode&1&&bp(s,c,e),e=p,l=c;var _=e.updateQueue;if(_===null){var y=new Set;y.add(l),e.updateQueue=y}else _.add(l);break e}else{if(!(e&1)){bp(s,c,e),ud();break e}l=Error(Te(426))}}else if(Rt&&a.mode&1){var v=Rp(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Pp(v,o,a,s,e),Wh(ro(l,a));break e}}s=l=ro(l,a),Zt!==4&&(Zt=2),Zo===null?Zo=[s]:Zo.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=Av(s,l,e);Mp(s,f);break e;case 1:a=l;var m=s.type,g=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(gr===null||!gr.has(g)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=Cv(s,a,e);Mp(s,x);break e}}s=s.return}while(s!==null)}jv(n)}catch(C){e=C,jt===n&&n!==null&&(jt=n=n.return);continue}break}while(!0)}function Wv(){var t=fc.current;return fc.current=uc,t===null?uc:t}function ud(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),nn===null||!(Jr&268435455)&&!(Bc&268435455)||rr(nn,an)}function pc(t,e){var n=pt;pt|=2;var i=Wv();(nn!==t||an!==e)&&(Pi=null,Vr(t,e));do try{u1();break}catch(r){Vv(t,r)}while(!0);if(jh(),pt=n,fc.current=i,jt!==null)throw Error(Te(261));return nn=null,an=0,Zt}function u1(){for(;jt!==null;)Xv(jt)}function f1(){for(;jt!==null&&!Oy();)Xv(jt)}function Xv(t){var e=qv(t.alternate,t,kn);t.memoizedProps=t.pendingProps,e===null?jv(t):jt=e,sd.current=null}function jv(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=r1(n,e),n!==null){n.flags&=32767,jt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Zt=6,jt=null;return}}else if(n=i1(n,e,kn),n!==null){jt=n;return}if(e=e.sibling,e!==null){jt=e;return}jt=e=t}while(e!==null);Zt===0&&(Zt=5)}function Ur(t,e,n){var i=vt,r=Qn.transition;try{Qn.transition=null,vt=1,h1(t,e,n,i)}finally{Qn.transition=r,vt=i}return null}function h1(t,e,n,i){do Ks();while(or!==null);if(pt&6)throw Error(Te(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Te(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(jy(t,s),t===nn&&(jt=nn=null,an=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||qa||(qa=!0,Zv(Zl,function(){return Ks(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Qn.transition,Qn.transition=null;var o=vt;vt=1;var a=pt;pt|=4,sd.current=null,o1(t,n),Bv(n,t),Dx(If),Jl=!!Nf,If=Nf=null,t.current=n,a1(n),Fy(),pt=a,vt=o,Qn.transition=s}else t.current=n;if(qa&&(qa=!1,or=t,dc=r),s=t.pendingLanes,s===0&&(gr=null),By(n.stateNode),Nn(t,Bt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(hc)throw hc=!1,t=eh,eh=null,t;return dc&1&&t.tag!==0&&Ks(),s=t.pendingLanes,s&1?t===th?Ko++:(Ko=0,th=t):Ko=0,Cr(),null}function Ks(){if(or!==null){var t=Ag(dc),e=Qn.transition,n=vt;try{if(Qn.transition=null,vt=16>t?16:t,or===null)var i=!1;else{if(t=or,or=null,dc=0,pt&6)throw Error(Te(331));var r=pt;for(pt|=4,We=t.current;We!==null;){var s=We,o=s.child;if(We.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(We=c;We!==null;){var u=We;switch(u.tag){case 0:case 11:case 15:qo(8,u,s)}var h=u.child;if(h!==null)h.return=u,We=h;else for(;We!==null;){u=We;var d=u.sibling,p=u.return;if(Fv(u),u===c){We=null;break}if(d!==null){d.return=p,We=d;break}We=p}}}var _=s.alternate;if(_!==null){var y=_.child;if(y!==null){_.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}We=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,We=o;else e:for(;We!==null;){if(s=We,s.flags&2048)switch(s.tag){case 0:case 11:case 15:qo(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,We=f;break e}We=s.return}}var m=t.current;for(We=m;We!==null;){o=We;var g=o.child;if(o.subtreeFlags&2064&&g!==null)g.return=o,We=g;else e:for(o=m;We!==null;){if(a=We,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:zc(9,a)}}catch(C){Ft(a,a.return,C)}if(a===o){We=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,We=x;break e}We=a.return}}if(pt=r,Cr(),_i&&typeof _i.onPostCommitFiberRoot=="function")try{_i.onPostCommitFiberRoot(Lc,t)}catch{}i=!0}return i}finally{vt=n,Qn.transition=e}}return!1}function Vp(t,e,n){e=ro(n,e),e=Av(t,e,1),t=mr(t,e,1),e=Mn(),t!==null&&(ba(t,1,e),Nn(t,e))}function Ft(t,e,n){if(t.tag===3)Vp(t,t,n);else for(;e!==null;){if(e.tag===3){Vp(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(gr===null||!gr.has(i))){t=ro(n,t),t=Cv(e,t,1),e=mr(e,t,1),t=Mn(),e!==null&&(ba(e,1,t),Nn(e,t));break}}e=e.return}}function d1(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Mn(),t.pingedLanes|=t.suspendedLanes&n,nn===t&&(an&n)===n&&(Zt===4||Zt===3&&(an&130023424)===an&&500>Bt()-ad?Vr(t,0):od|=n),Nn(t,e)}function Yv(t,e){e===0&&(t.mode&1?(e=ka,ka<<=1,!(ka&130023424)&&(ka=4194304)):e=1);var n=Mn();t=Gi(t,e),t!==null&&(ba(t,e,n),Nn(t,n))}function p1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Yv(t,n)}function m1(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Te(314))}i!==null&&i.delete(e),Yv(t,n)}var qv;qv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Ln.current)Pn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Pn=!1,n1(t,e,n);Pn=!!(t.flags&131072)}else Pn=!1,Rt&&e.flags&1048576&&Qg(e,rc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;zl(t,e),t=e.pendingProps;var r=eo(e,vn.current);Zs(e,n),r=ed(null,e,i,t,r,n);var s=td();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Dn(i)?(s=!0,nc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Zh(e),r.updater=kc,e.stateNode=r,r._reactInternals=e,Vf(e,i,t,n),e=jf(null,e,i,!0,s,n)):(e.tag=0,Rt&&s&&Hh(e),xn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(zl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=v1(i),t=si(i,t),r){case 0:e=Xf(null,e,i,t,n);break e;case 1:e=Np(null,e,i,t,n);break e;case 11:e=Lp(null,e,i,t,n);break e;case 14:e=Dp(null,e,i,si(i.type,t),n);break e}throw Error(Te(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),Xf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),Np(t,e,i,r,n);case 3:e:{if(Lv(e),t===null)throw Error(Te(387));i=e.pendingProps,s=e.memoizedState,r=s.element,rv(t,e),ac(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ro(Error(Te(423)),e),e=Ip(t,e,i,n,r);break e}else if(i!==r){r=ro(Error(Te(424)),e),e=Ip(t,e,i,n,r);break e}else for(zn=pr(e.stateNode.containerInfo.firstChild),Bn=e,Rt=!0,ai=null,n=nv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(to(),i===r){e=Hi(t,e,n);break e}xn(t,e,i,n)}e=e.child}return e;case 5:return sv(e),t===null&&Bf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Uf(i,r)?o=null:s!==null&&Uf(i,s)&&(e.flags|=32),Pv(t,e),xn(t,e,o,n),e.child;case 6:return t===null&&Bf(e),null;case 13:return Dv(t,e,n);case 4:return Kh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=no(e,null,i,n):xn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),Lp(t,e,i,r,n);case 7:return xn(t,e,e.pendingProps,n),e.child;case 8:return xn(t,e,e.pendingProps.children,n),e.child;case 12:return xn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,wt(sc,i._currentValue),i._currentValue=o,s!==null)if(hi(s.value,o)){if(s.children===r.children&&!Ln.current){e=Hi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Fi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Gf(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Te(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Gf(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}xn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Zs(e,n),r=$n(r),i=i(r),e.flags|=1,xn(t,e,i,n),e.child;case 14:return i=e.type,r=si(i,e.pendingProps),r=si(i.type,r),Dp(t,e,i,r,n);case 15:return bv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),zl(t,e),e.tag=1,Dn(i)?(t=!0,nc(e)):t=!1,Zs(e,n),Tv(e,i,r),Vf(e,i,r,n),jf(null,e,i,!0,t,n);case 19:return Nv(t,e,n);case 22:return Rv(t,e,n)}throw Error(Te(156,e.tag))};function Zv(t,e){return Mg(t,e)}function g1(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(t,e,n,i){return new g1(t,e,n,i)}function fd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function v1(t){if(typeof t=="function")return fd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Ph)return 11;if(t===Lh)return 14}return 2}function _r(t,e){var n=t.alternate;return n===null?(n=Jn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Hl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")fd(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Ls:return Wr(n.children,r,s,e);case Rh:o=8,r|=8;break;case df:return t=Jn(12,n,e,r|2),t.elementType=df,t.lanes=s,t;case pf:return t=Jn(13,n,e,r),t.elementType=pf,t.lanes=s,t;case mf:return t=Jn(19,n,e,r),t.elementType=mf,t.lanes=s,t;case sg:return Gc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ig:o=10;break e;case rg:o=9;break e;case Ph:o=11;break e;case Lh:o=14;break e;case er:o=16,i=null;break e}throw Error(Te(130,t==null?t:typeof t,""))}return e=Jn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Wr(t,e,n,i){return t=Jn(7,t,i,e),t.lanes=n,t}function Gc(t,e,n,i){return t=Jn(22,t,i,e),t.elementType=sg,t.lanes=n,t.stateNode={isHidden:!1},t}function Cu(t,e,n){return t=Jn(6,t,null,e),t.lanes=n,t}function bu(t,e,n){return e=Jn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function _1(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=lu(0),this.expirationTimes=lu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function hd(t,e,n,i,r,s,o,a,l){return t=new _1(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Jn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Zh(s),t}function y1(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ps,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Kv(t){if(!t)return Mr;t=t._reactInternals;e:{if(ts(t)!==t||t.tag!==1)throw Error(Te(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Dn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Te(171))}if(t.tag===1){var n=t.type;if(Dn(n))return Kg(t,n,e)}return e}function Jv(t,e,n,i,r,s,o,a,l){return t=hd(n,i,!0,t,r,s,o,a,l),t.context=Kv(null),n=t.current,i=Mn(),r=vr(n),s=Fi(i,r),s.callback=e??null,mr(n,s,r),t.current.lanes=r,ba(t,r,i),Nn(t,i),t}function Hc(t,e,n,i){var r=e.current,s=Mn(),o=vr(r);return n=Kv(n),e.context===null?e.context=n:e.pendingContext=n,e=Fi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=mr(r,e,o),t!==null&&(fi(t,r,o,s),Ol(t,r,o)),o}function mc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Wp(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function dd(t,e){Wp(t,e),(t=t.alternate)&&Wp(t,e)}function x1(){return null}var Qv=typeof reportError=="function"?reportError:function(t){console.error(t)};function pd(t){this._internalRoot=t}Vc.prototype.render=pd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Te(409));Hc(t,e,null,null)};Vc.prototype.unmount=pd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Qr(function(){Hc(null,t,null,null)}),e[Bi]=null}};function Vc(t){this._internalRoot=t}Vc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Rg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ir.length&&e!==0&&e<ir[n].priority;n++);ir.splice(n,0,t),n===0&&Lg(t)}};function md(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Wc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Xp(){}function S1(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=mc(o);s.call(c)}}var o=Jv(e,i,t,0,null,!1,!1,"",Xp);return t._reactRootContainer=o,t[Bi]=o.current,ha(t.nodeType===8?t.parentNode:t),Qr(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=mc(l);a.call(c)}}var l=hd(t,0,!1,null,null,!1,!1,"",Xp);return t._reactRootContainer=l,t[Bi]=l.current,ha(t.nodeType===8?t.parentNode:t),Qr(function(){Hc(e,l,n,i)}),l}function Xc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=mc(o);a.call(l)}}Hc(e,o,t,r)}else o=S1(n,e,t,r,i);return mc(o)}Cg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Bo(e.pendingLanes);n!==0&&(Ih(e,n|1),Nn(e,Bt()),!(pt&6)&&(so=Bt()+500,Cr()))}break;case 13:Qr(function(){var i=Gi(t,1);if(i!==null){var r=Mn();fi(i,t,1,r)}}),dd(t,1)}};Uh=function(t){if(t.tag===13){var e=Gi(t,134217728);if(e!==null){var n=Mn();fi(e,t,134217728,n)}dd(t,134217728)}};bg=function(t){if(t.tag===13){var e=vr(t),n=Gi(t,e);if(n!==null){var i=Mn();fi(n,t,e,i)}dd(t,e)}};Rg=function(){return vt};Pg=function(t,e){var n=vt;try{return vt=t,e()}finally{vt=n}};Tf=function(t,e,n){switch(e){case"input":if(_f(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Uc(i);if(!r)throw Error(Te(90));ag(i),_f(i,r)}}}break;case"textarea":cg(t,n);break;case"select":e=n.value,e!=null&&Xs(t,!!n.multiple,e,!1)}};gg=ld;vg=Qr;var M1={usingClientEntryPoint:!1,Events:[Pa,Us,Uc,pg,mg,ld]},Co={findFiberByHostInstance:Br,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},E1={bundleType:Co.bundleType,version:Co.version,rendererPackageName:Co.rendererPackageName,rendererConfig:Co.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Yi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=xg(t),t===null?null:t.stateNode},findFiberByHostInstance:Co.findFiberByHostInstance||x1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Za=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Za.isDisabled&&Za.supportsFiber)try{Lc=Za.inject(E1),_i=Za}catch{}}Hn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=M1;Hn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!md(e))throw Error(Te(200));return y1(t,e,null,n)};Hn.createRoot=function(t,e){if(!md(t))throw Error(Te(299));var n=!1,i="",r=Qv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=hd(t,1,!1,null,null,n,!1,i,r),t[Bi]=e.current,ha(t.nodeType===8?t.parentNode:t),new pd(e)};Hn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Te(188)):(t=Object.keys(t).join(","),Error(Te(268,t)));return t=xg(e),t=t===null?null:t.stateNode,t};Hn.flushSync=function(t){return Qr(t)};Hn.hydrate=function(t,e,n){if(!Wc(e))throw Error(Te(200));return Xc(null,t,e,!0,n)};Hn.hydrateRoot=function(t,e,n){if(!md(t))throw Error(Te(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=Qv;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Jv(e,null,t,1,n??null,r,!1,s,o),t[Bi]=e.current,ha(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Vc(e)};Hn.render=function(t,e,n){if(!Wc(e))throw Error(Te(200));return Xc(null,t,e,!1,n)};Hn.unmountComponentAtNode=function(t){if(!Wc(t))throw Error(Te(40));return t._reactRootContainer?(Qr(function(){Xc(null,null,t,!1,function(){t._reactRootContainer=null,t[Bi]=null})}),!0):!1};Hn.unstable_batchedUpdates=ld;Hn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Wc(n))throw Error(Te(200));if(t==null||t._reactInternals===void 0)throw Error(Te(38));return Xc(t,e,n,!1,i)};Hn.version="18.3.1-next-f1338f8080-20240426";function $v(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($v)}catch(t){console.error(t)}}$v(),$0.exports=Hn;var w1=$0.exports,e_,jp=w1;e_=jp.createRoot,jp.hydrateRoot;/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gd="160",os={ROTATE:0,DOLLY:1,PAN:2},as={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},T1=0,Yp=1,A1=2,t_=1,C1=2,Ri=3,Vi=0,En=1,dt=2,ki=0,Js=1,ar=2,qp=3,Zp=4,b1=5,kr=100,R1=101,P1=102,Kp=103,Jp=104,L1=200,D1=201,N1=202,I1=203,rh=204,sh=205,U1=206,O1=207,F1=208,k1=209,z1=210,B1=211,G1=212,H1=213,V1=214,W1=0,X1=1,j1=2,gc=3,Y1=4,q1=5,Z1=6,K1=7,n_=0,J1=1,Q1=2,yr=0,$1=1,eS=2,tS=3,vd=4,nS=5,iS=6,i_=300,oo=301,ao=302,oh=303,ah=304,jc=306,lh=1e3,li=1001,ch=1002,Sn=1003,Qp=1004,Ru=1005,bn=1006,rS=1007,lo=1008,xr=1009,sS=1010,oS=1011,_d=1012,r_=1013,lr=1014,cr=1015,co=1016,s_=1017,o_=1018,Xr=1020,aS=1021,ci=1023,lS=1024,cS=1025,jr=1026,uo=1027,uS=1028,a_=1029,fS=1030,l_=1031,c_=1033,Pu=33776,Lu=33777,Du=33778,Nu=33779,$p=35840,em=35841,tm=35842,nm=35843,u_=36196,im=37492,rm=37496,sm=37808,om=37809,am=37810,lm=37811,cm=37812,um=37813,fm=37814,hm=37815,dm=37816,pm=37817,mm=37818,gm=37819,vm=37820,_m=37821,Iu=36492,ym=36494,xm=36495,hS=36283,Sm=36284,Mm=36285,Em=36286,f_=3e3,Yr=3001,dS=3200,pS=3201,h_=0,mS=1,Kn="",Xt="srgb",Wi="srgb-linear",yd="display-p3",Yc="display-p3-linear",vc="linear",At="srgb",_c="rec709",yc="p3",ls=7680,wm=519,gS=512,vS=513,_S=514,d_=515,yS=516,xS=517,SS=518,MS=519,uh=35044,Tm="300 es",fh=1035,Ui=2e3,xc=2001;class ns{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Am=1234567;const Jo=Math.PI/180,Sa=180/Math.PI;function xi(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[t&255]+dn[t>>8&255]+dn[t>>16&255]+dn[t>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[n&63|128]+dn[n>>8&255]+"-"+dn[n>>16&255]+dn[n>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function qt(t,e,n){return Math.max(e,Math.min(n,t))}function xd(t,e){return(t%e+e)%e}function ES(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function wS(t,e,n){return t!==e?(n-t)/(e-t):0}function Qo(t,e,n){return(1-n)*t+n*e}function TS(t,e,n,i){return Qo(t,e,1-Math.exp(-n*i))}function AS(t,e=1){return e-Math.abs(xd(t,e*2)-e)}function CS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function bS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function RS(t,e){return t+Math.floor(Math.random()*(e-t+1))}function PS(t,e){return t+Math.random()*(e-t)}function LS(t){return t*(.5-Math.random())}function DS(t){t!==void 0&&(Am=t);let e=Am+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function NS(t){return t*Jo}function IS(t){return t*Sa}function hh(t){return(t&t-1)===0&&t!==0}function US(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Sc(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function OS(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),_=o((i-e)/2);switch(r){case"XYX":t.set(a*u,l*h,l*d,a*c);break;case"YZY":t.set(l*d,a*u,l*h,a*c);break;case"ZXZ":t.set(l*h,l*d,a*u,a*c);break;case"XZX":t.set(a*u,l*_,l*p,a*c);break;case"YXY":t.set(l*p,a*u,l*_,a*c);break;case"ZYZ":t.set(l*_,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function vi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function xt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const Vl={DEG2RAD:Jo,RAD2DEG:Sa,generateUUID:xi,clamp:qt,euclideanModulo:xd,mapLinear:ES,inverseLerp:wS,lerp:Qo,damp:TS,pingpong:AS,smoothstep:CS,smootherstep:bS,randInt:RS,randFloat:PS,randFloatSpread:LS,seededRandom:DS,degToRad:NS,radToDeg:IS,isPowerOfTwo:hh,ceilPowerOfTwo:US,floorPowerOfTwo:Sc,setQuaternionFromProperEuler:OS,normalize:xt,denormalize:vi};class ge{constructor(e=0,n=0){ge.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ut{constructor(e,n,i,r,s,o,a,l,c){ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],_=i[8],y=r[0],v=r[3],f=r[6],m=r[1],g=r[4],x=r[7],C=r[2],w=r[5],E=r[8];return s[0]=o*y+a*m+l*C,s[3]=o*v+a*g+l*w,s[6]=o*f+a*x+l*E,s[1]=c*y+u*m+h*C,s[4]=c*v+u*g+h*w,s[7]=c*f+u*x+h*E,s[2]=d*y+p*m+_*C,s[5]=d*v+p*g+_*w,s[8]=d*f+p*x+_*E,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,p=c*s-o*l,_=n*h+i*d+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=h*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(u*n-r*l)*y,e[5]=(r*s-a*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Uu.makeScale(e,n)),this}rotate(e){return this.premultiply(Uu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Uu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Uu=new ut;function p_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ma(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function FS(){const t=Ma("canvas");return t.style.display="block",t}const Cm={};function $o(t){t in Cm||(Cm[t]=!0,console.warn(t))}const bm=new ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Rm=new ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ka={[Wi]:{transfer:vc,primaries:_c,toReference:t=>t,fromReference:t=>t},[Xt]:{transfer:At,primaries:_c,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[Yc]:{transfer:vc,primaries:yc,toReference:t=>t.applyMatrix3(Rm),fromReference:t=>t.applyMatrix3(bm)},[yd]:{transfer:At,primaries:yc,toReference:t=>t.convertSRGBToLinear().applyMatrix3(Rm),fromReference:t=>t.applyMatrix3(bm).convertLinearToSRGB()}},kS=new Set([Wi,Yc]),St={enabled:!0,_workingColorSpace:Wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!kS.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=Ka[e].toReference,r=Ka[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return Ka[t].primaries},getTransfer:function(t){return t===Kn?vc:Ka[t].transfer}};function Qs(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ou(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let cs;class m_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cs===void 0&&(cs=Ma("canvas")),cs.width=e.width,cs.height=e.height;const i=cs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=cs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ma("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Qs(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Qs(n[i]/255)*255):n[i]=Qs(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zS=0;class g_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zS++}),this.uuid=xi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Fu(r[o].image)):s.push(Fu(r[o]))}else s=Fu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Fu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?m_.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let BS=0;class wn extends ns{constructor(e=wn.DEFAULT_IMAGE,n=wn.DEFAULT_MAPPING,i=li,r=li,s=bn,o=lo,a=ci,l=xr,c=wn.DEFAULT_ANISOTROPY,u=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:BS++}),this.uuid=xi(),this.name="",this.source=new g_(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:($o("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Yr?Xt:Kn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==i_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lh:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lh:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return $o("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Xt?Yr:f_}set encoding(e){$o("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Yr?Xt:Kn}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=i_;wn.DEFAULT_ANISOTROPY=1;class Pt{constructor(e=0,n=0,i=0,r=1){Pt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],_=l[9],y=l[2],v=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(_-v)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(_+v)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const g=(c+1)/2,x=(p+1)/2,C=(f+1)/2,w=(u+d)/4,E=(h+y)/4,P=(_+v)/4;return g>x&&g>C?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=w/i,s=E/i):x>C?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=w/r,s=P/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=E/s,r=P/s),this.set(i,r,s,n),this}let m=Math.sqrt((v-_)*(v-_)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(m)<.001&&(m=1),this.x=(v-_)/m,this.y=(h-y)/m,this.z=(d-u)/m,this.w=Math.acos((c+p+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class GS extends ns{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Pt(0,0,e,n),this.scissorTest=!1,this.viewport=new Pt(0,0,e,n);const r={width:e,height:n,depth:1};i.encoding!==void 0&&($o("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Yr?Xt:Kn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new wn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new g_(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Er extends GS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class v_ extends wn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class HS extends wn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xi{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const d=s[o+0],p=s[o+1],_=s[o+2],y=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h;return}if(a===1){e[n+0]=d,e[n+1]=p,e[n+2]=_,e[n+3]=y;return}if(h!==y||l!==d||c!==p||u!==_){let v=1-a;const f=l*d+c*p+u*_+h*y,m=f>=0?1:-1,g=1-f*f;if(g>Number.EPSILON){const C=Math.sqrt(g),w=Math.atan2(C,f*m);v=Math.sin(v*w)/C,a=Math.sin(a*w)/C}const x=a*m;if(l=l*v+d*x,c=c*v+p*x,u=u*v+_*x,h=h*v+y*x,v===1-a){const C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],p=s[o+2],_=s[o+3];return e[n]=a*_+u*h+l*p-c*d,e[n+1]=l*_+u*d+c*h-a*p,e[n+2]=c*_+u*p+a*d-l*h,e[n+3]=u*_-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),p=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*p*_,this._y=c*p*h-d*u*_,this._z=c*u*_+d*p*h,this._w=c*u*h-d*p*_;break;case"YXZ":this._x=d*u*h+c*p*_,this._y=c*p*h-d*u*_,this._z=c*u*_-d*p*h,this._w=c*u*h+d*p*_;break;case"ZXY":this._x=d*u*h-c*p*_,this._y=c*p*h+d*u*_,this._z=c*u*_+d*p*h,this._w=c*u*h-d*p*_;break;case"ZYX":this._x=d*u*h-c*p*_,this._y=c*p*h+d*u*_,this._z=c*u*_-d*p*h,this._w=c*u*h+d*p*_;break;case"YZX":this._x=d*u*h+c*p*_,this._y=c*p*h+d*u*_,this._z=c*u*_-d*p*h,this._w=c*u*h-d*p*_;break;case"XZY":this._x=d*u*h-c*p*_,this._y=c*p*h-d*u*_,this._z=c*u*_+d*p*h,this._w=c*u*h+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],h=n[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-n)*u)/c,d=Math.sin(n*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(r),i*Math.sin(s),i*Math.cos(s),n*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,n=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Pm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Pm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ku.copy(this).projectOnVector(e),this.sub(ku)}reflect(e){return this.sub(ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ku=new L,Pm=new Xi;class is{constructor(e=new L(1/0,1/0,1/0),n=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ni.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ni.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ni.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(s,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ja.copy(i.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bo),Qa.subVectors(this.max,bo),us.subVectors(e.a,bo),fs.subVectors(e.b,bo),hs.subVectors(e.c,bo),Zi.subVectors(fs,us),Ki.subVectors(hs,fs),Pr.subVectors(us,hs);let n=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-Pr.z,Pr.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,Pr.z,0,-Pr.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-Pr.y,Pr.x,0];return!zu(n,us,fs,hs,Qa)||(n=[1,0,0,0,1,0,0,0,1],!zu(n,us,fs,hs,Qa))?!1:($a.crossVectors(Zi,Ki),n=[$a.x,$a.y,$a.z],zu(n,us,fs,hs,Qa))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ei=[new L,new L,new L,new L,new L,new L,new L,new L],ni=new L,Ja=new is,us=new L,fs=new L,hs=new L,Zi=new L,Ki=new L,Pr=new L,bo=new L,Qa=new L,$a=new L,Lr=new L;function zu(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Lr.fromArray(t,s);const a=r.x*Math.abs(Lr.x)+r.y*Math.abs(Lr.y)+r.z*Math.abs(Lr.z),l=e.dot(Lr),c=n.dot(Lr),u=i.dot(Lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const VS=new is,Ro=new L,Bu=new L;class vo{constructor(e=new L,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):VS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);const n=Ro.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ro,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(Bu)),this.expandByPoint(Ro.copy(e.center).sub(Bu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new L,Gu=new L,el=new L,Ji=new L,Hu=new L,tl=new L,Vu=new L;class qc{constructor(e=new L,n=new L(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=wi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,n),wi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Gu.copy(e).add(n).multiplyScalar(.5),el.copy(n).sub(e).normalize(),Ji.copy(this.origin).sub(Gu);const s=e.distanceTo(n)*.5,o=-this.direction.dot(el),a=Ji.dot(this.direction),l=-Ji.dot(el),c=Ji.lengthSq(),u=Math.abs(1-o*o);let h,d,p,_;if(u>0)if(h=o*l-a,d=o*a-l,_=s*u,h>=0)if(d>=-_)if(d<=_){const y=1/u;h*=y,d*=y,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Gu).addScaledVector(el,d),p}intersectSphere(e,n){wi.subVectors(e.center,this.origin);const i=wi.dot(this.direction),r=wi.dot(wi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,n,i,r,s){Hu.subVectors(n,e),tl.subVectors(i,e),Vu.crossVectors(Hu,tl);let o=this.direction.dot(Vu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);const l=a*this.direction.dot(tl.crossVectors(Ji,tl));if(l<0)return null;const c=a*this.direction.dot(Hu.cross(Ji));if(c<0||l+c>o)return null;const u=-a*Ji.dot(Vu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mt{constructor(e,n,i,r,s,o,a,l,c,u,h,d,p,_,y,v){Mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,h,d,p,_,y,v)}set(e,n,i,r,s,o,a,l,c,u,h,d,p,_,y,v){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=_,f[11]=y,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/ds.setFromMatrixColumn(e,0).length(),s=1/ds.setFromMatrixColumn(e,1).length(),o=1/ds.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,p=o*h,_=a*u,y=a*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=p+_*c,n[5]=d-y*c,n[9]=-a*l,n[2]=y-d*c,n[6]=_+p*c,n[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,_=c*u,y=c*h;n[0]=d+y*a,n[4]=_*a-p,n[8]=o*c,n[1]=o*h,n[5]=o*u,n[9]=-a,n[2]=p*a-_,n[6]=y+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,_=c*u,y=c*h;n[0]=d-y*a,n[4]=-o*h,n[8]=_+p*a,n[1]=p+_*a,n[5]=o*u,n[9]=y-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*h,_=a*u,y=a*h;n[0]=l*u,n[4]=_*c-p,n[8]=d*c+y,n[1]=l*h,n[5]=y*c+d,n[9]=p*c-_,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,_=a*l,y=a*c;n[0]=l*u,n[4]=y-d*h,n[8]=_*h+p,n[1]=h,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*h+_,n[10]=d-y*h}else if(e.order==="XZY"){const d=o*l,p=o*c,_=a*l,y=a*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=d*h+y,n[5]=o*u,n[9]=p*h-_,n[2]=_*h-p,n[6]=a*u,n[10]=y*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(WS,e,XS)}lookAt(e,n,i){const r=this.elements;return Un.subVectors(e,n),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Qi.crossVectors(i,Un),Qi.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Qi.crossVectors(i,Un)),Qi.normalize(),nl.crossVectors(Un,Qi),r[0]=Qi.x,r[4]=nl.x,r[8]=Un.x,r[1]=Qi.y,r[5]=nl.y,r[9]=Un.y,r[2]=Qi.z,r[6]=nl.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],_=i[2],y=i[6],v=i[10],f=i[14],m=i[3],g=i[7],x=i[11],C=i[15],w=r[0],E=r[4],P=r[8],S=r[12],M=r[1],F=r[5],X=r[9],te=r[13],U=r[2],W=r[6],Y=r[10],ie=r[14],B=r[3],q=r[7],J=r[11],re=r[15];return s[0]=o*w+a*M+l*U+c*B,s[4]=o*E+a*F+l*W+c*q,s[8]=o*P+a*X+l*Y+c*J,s[12]=o*S+a*te+l*ie+c*re,s[1]=u*w+h*M+d*U+p*B,s[5]=u*E+h*F+d*W+p*q,s[9]=u*P+h*X+d*Y+p*J,s[13]=u*S+h*te+d*ie+p*re,s[2]=_*w+y*M+v*U+f*B,s[6]=_*E+y*F+v*W+f*q,s[10]=_*P+y*X+v*Y+f*J,s[14]=_*S+y*te+v*ie+f*re,s[3]=m*w+g*M+x*U+C*B,s[7]=m*E+g*F+x*W+C*q,s[11]=m*P+g*X+x*Y+C*J,s[15]=m*S+g*te+x*ie+C*re,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],_=e[3],y=e[7],v=e[11],f=e[15];return _*(+s*l*h-r*c*h-s*a*d+i*c*d+r*a*p-i*l*p)+y*(+n*l*p-n*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+v*(+n*c*h-n*a*p-s*o*h+i*o*p+s*a*u-i*c*u)+f*(-r*a*u-n*l*h+n*a*d+r*o*h-i*o*d+i*l*u)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],_=e[12],y=e[13],v=e[14],f=e[15],m=h*v*c-y*d*c+y*l*p-a*v*p-h*l*f+a*d*f,g=_*d*c-u*v*c-_*l*p+o*v*p+u*l*f-o*d*f,x=u*y*c-_*h*c+_*a*p-o*y*p-u*a*f+o*h*f,C=_*h*l-u*y*l-_*a*d+o*y*d+u*a*v-o*h*v,w=n*m+i*g+r*x+s*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=m*E,e[1]=(y*d*s-h*v*s-y*r*p+i*v*p+h*r*f-i*d*f)*E,e[2]=(a*v*s-y*l*s+y*r*c-i*v*c-a*r*f+i*l*f)*E,e[3]=(h*l*s-a*d*s-h*r*c+i*d*c+a*r*p-i*l*p)*E,e[4]=g*E,e[5]=(u*v*s-_*d*s+_*r*p-n*v*p-u*r*f+n*d*f)*E,e[6]=(_*l*s-o*v*s-_*r*c+n*v*c+o*r*f-n*l*f)*E,e[7]=(o*d*s-u*l*s+u*r*c-n*d*c-o*r*p+n*l*p)*E,e[8]=x*E,e[9]=(_*h*s-u*y*s-_*i*p+n*y*p+u*i*f-n*h*f)*E,e[10]=(o*y*s-_*a*s+_*i*c-n*y*c-o*i*f+n*a*f)*E,e[11]=(u*a*s-o*h*s-u*i*c+n*h*c+o*i*p-n*a*p)*E,e[12]=C*E,e[13]=(u*y*r-_*h*r+_*i*d-n*y*d-u*i*v+n*h*v)*E,e[14]=(_*a*r-o*y*r-_*i*l+n*y*l+o*i*v-n*a*v)*E,e[15]=(o*h*r-u*a*r+u*i*l-n*h*l-o*i*d+n*a*d)*E,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,h=a+a,d=s*c,p=s*u,_=s*h,y=o*u,v=o*h,f=a*h,m=l*c,g=l*u,x=l*h,C=i.x,w=i.y,E=i.z;return r[0]=(1-(y+f))*C,r[1]=(p+x)*C,r[2]=(_-g)*C,r[3]=0,r[4]=(p-x)*w,r[5]=(1-(d+f))*w,r[6]=(v+m)*w,r[7]=0,r[8]=(_+g)*E,r[9]=(v-m)*E,r[10]=(1-(d+y))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=ds.set(r[0],r[1],r[2]).length();const o=ds.set(r[4],r[5],r[6]).length(),a=ds.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ii.copy(this);const c=1/s,u=1/o,h=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,n.setFromRotationMatrix(ii),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Ui){const l=this.elements,c=2*s/(n-e),u=2*s/(i-r),h=(n+e)/(n-e),d=(i+r)/(i-r);let p,_;if(a===Ui)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===xc)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ui){const l=this.elements,c=1/(n-e),u=1/(i-r),h=1/(o-s),d=(n+e)*c,p=(i+r)*u;let _,y;if(a===Ui)_=(o+s)*h,y=-2*h;else if(a===xc)_=s*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const ds=new L,ii=new Mt,WS=new L(0,0,0),XS=new L(1,1,1),Qi=new L,nl=new L,Un=new L,Lm=new Mt,Dm=new Xi;class Da{constructor(e=0,n=0,i=0,r=Da.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Lm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Dm.setFromEuler(this),this.setFromQuaternion(Dm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Da.DEFAULT_ORDER="XYZ";class Sd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jS=0;const Nm=new L,ps=new Xi,Ti=new Mt,il=new L,Po=new L,YS=new L,qS=new Xi,Im=new L(1,0,0),Um=new L(0,1,0),Om=new L(0,0,1),ZS={type:"added"},KS={type:"removed"};class Gt extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jS++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new L,n=new Da,i=new Xi,r=new L(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new ut}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ps.setFromAxisAngle(e,n),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,n){return ps.setFromAxisAngle(e,n),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(Im,e)}rotateY(e){return this.rotateOnAxis(Um,e)}rotateZ(e){return this.rotateOnAxis(Om,e)}translateOnAxis(e,n){return Nm.copy(e).applyQuaternion(this.quaternion),this.position.add(Nm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Im,e)}translateY(e){return this.translateOnAxis(Um,e)}translateZ(e){return this.translateOnAxis(Om,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?il.copy(e):il.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Po,il,this.up):Ti.lookAt(il,Po,this.up),this.quaternion.setFromRotationMatrix(Ti),r&&(Ti.extractRotation(r.matrixWorld),ps.setFromRotationMatrix(Ti),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ZS)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(KS)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,YS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,qS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++){const s=n[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Gt.DEFAULT_UP=new L(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ri=new L,Ai=new L,Wu=new L,Ci=new L,ms=new L,gs=new L,Fm=new L,Xu=new L,ju=new L,Yu=new L;let rl=!1;class Zn{constructor(e=new L,n=new L,i=new L){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ri.subVectors(e,n),r.cross(ri);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ri.subVectors(r,n),Ai.subVectors(i,n),Wu.subVectors(e,n);const o=ri.dot(ri),a=ri.dot(Ai),l=ri.dot(Wu),c=Ai.dot(Ai),u=Ai.dot(Wu),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(c*l-a*u)*d,_=(o*u-a*l)*d;return s.set(1-p-_,_,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getUV(e,n,i,r,s,o,a,l){return rl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),rl=!0),this.getInterpolation(e,n,i,r,s,o,a,l)}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static isFrontFacing(e,n,i,r){return ri.subVectors(i,n),Ai.subVectors(e,n),ri.cross(Ai).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ri.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Zn.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,r,s){return rl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),rl=!0),Zn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}getInterpolation(e,n,i,r,s){return Zn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;ms.subVectors(r,i),gs.subVectors(s,i),Xu.subVectors(e,i);const l=ms.dot(Xu),c=gs.dot(Xu);if(l<=0&&c<=0)return n.copy(i);ju.subVectors(e,r);const u=ms.dot(ju),h=gs.dot(ju);if(u>=0&&h<=u)return n.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(ms,o);Yu.subVectors(e,s);const p=ms.dot(Yu),_=gs.dot(Yu);if(_>=0&&p<=_)return n.copy(s);const y=p*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),n.copy(i).addScaledVector(gs,a);const v=u*_-p*h;if(v<=0&&h-u>=0&&p-_>=0)return Fm.subVectors(s,r),a=(h-u)/(h-u+(p-_)),n.copy(r).addScaledVector(Fm,a);const f=1/(v+y+d);return o=y*f,a=d*f,n.copy(i).addScaledVector(ms,o).addScaledVector(gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const __={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},sl={h:0,s:0,l:0};function qu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=St.workingColorSpace){return this.r=e,this.g=n,this.b=i,St.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=St.workingColorSpace){if(e=xd(e,1),n=qt(n,0,1),i=qt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=qu(o,s,e+1/3),this.g=qu(o,s,e),this.b=qu(o,s,e-1/3)}return St.toWorkingColorSpace(this,r),this}setStyle(e,n=Xt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Xt){const i=__[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}copyLinearToSRGB(e){return this.r=Ou(e.r),this.g=Ou(e.g),this.b=Ou(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return St.fromWorkingColorSpace(pn.copy(this),e),Math.round(qt(pn.r*255,0,255))*65536+Math.round(qt(pn.g*255,0,255))*256+Math.round(qt(pn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=St.workingColorSpace){St.fromWorkingColorSpace(pn.copy(this),n);const i=pn.r,r=pn.g,s=pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=St.workingColorSpace){return St.fromWorkingColorSpace(pn.copy(this),n),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Xt){St.fromWorkingColorSpace(pn.copy(this),e);const n=pn.r,i=pn.g,r=pn.b;return e!==Xt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+n,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL($i),e.getHSL(sl);const i=Qo($i.h,sl.h,n),r=Qo($i.s,sl.s,n),s=Qo($i.l,sl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new qe;qe.NAMES=__;let JS=0;class rs extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JS++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Js,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=sh,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=gc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rh&&(i.blendSrc=this.blendSrc),this.blendDst!==sh&&(i.blendDst=this.blendDst),this.blendEquation!==kr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Zc extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=n_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vt=new L,ol=new ge;class tn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=uh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=cr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ol.fromBufferAttribute(this,n),ol.applyMatrix3(e),this.setXY(n,ol.x,ol.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix3(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix4(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.applyNormalMatrix(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.transformDirection(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=xt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=vi(n,this.array)),n}setX(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=vi(n,this.array)),n}setY(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=vi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=vi(n,this.array)),n}setW(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array),s=xt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uh&&(e.usage=this.usage),e}}class y_ extends tn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class x_ extends tn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class gt extends tn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let QS=0;const Xn=new Mt,Zu=new Gt,vs=new L,On=new is,Lo=new is,$t=new L;class Ht extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QS++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(p_(e)?x_:y_)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ut().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,n,i){return Xn.makeTranslation(e,n,i),this.applyMatrix4(Xn),this}scale(e,n,i){return Xn.makeScale(e,n,i),this.applyMatrix4(Xn),this}lookAt(e){return Zu.lookAt(e),Zu.updateMatrix(),this.applyMatrix4(Zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new gt(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];On.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(On.min,Lo.min),On.expandByPoint($t),$t.addVectors(On.max,Lo.max),On.expandByPoint($t)):(On.expandByPoint(Lo.min),On.expandByPoint(Lo.max))}On.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)$t.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared($t));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$t.fromBufferAttribute(a,c),l&&(vs.fromBufferAttribute(e,c),$t.add(vs)),r=Math.max(r,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=n.position.array,s=n.normal.array,o=n.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let M=0;M<a;M++)c[M]=new L,u[M]=new L;const h=new L,d=new L,p=new L,_=new ge,y=new ge,v=new ge,f=new L,m=new L;function g(M,F,X){h.fromArray(r,M*3),d.fromArray(r,F*3),p.fromArray(r,X*3),_.fromArray(o,M*2),y.fromArray(o,F*2),v.fromArray(o,X*2),d.sub(h),p.sub(h),y.sub(_),v.sub(_);const te=1/(y.x*v.y-v.x*y.y);isFinite(te)&&(f.copy(d).multiplyScalar(v.y).addScaledVector(p,-y.y).multiplyScalar(te),m.copy(p).multiplyScalar(y.x).addScaledVector(d,-v.x).multiplyScalar(te),c[M].add(f),c[F].add(f),c[X].add(f),u[M].add(m),u[F].add(m),u[X].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:i.length}]);for(let M=0,F=x.length;M<F;++M){const X=x[M],te=X.start,U=X.count;for(let W=te,Y=te+U;W<Y;W+=3)g(i[W+0],i[W+1],i[W+2])}const C=new L,w=new L,E=new L,P=new L;function S(M){E.fromArray(s,M*3),P.copy(E);const F=c[M];C.copy(F),C.sub(E.multiplyScalar(E.dot(F))).normalize(),w.crossVectors(P,F);const te=w.dot(u[M])<0?-1:1;l[M*4]=C.x,l[M*4+1]=C.y,l[M*4+2]=C.z,l[M*4+3]=te}for(let M=0,F=x.length;M<F;++M){const X=x[M],te=X.start,U=X.count;for(let W=te,Y=te+U;W<Y;W+=3)S(i[W+0]),S(i[W+1]),S(i[W+2])}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new L,s=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){const _=e.getX(d+0),y=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,v),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,v),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)$t.fromBufferAttribute(e,n),$t.normalize(),e.setXYZ(n,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let p=0,_=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let f=0;f<u;f++)d[_++]=c[p++]}return new tn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ht,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const km=new Mt,Dr=new qc,al=new vo,zm=new L,_s=new L,ys=new L,xs=new L,Ku=new L,ll=new L,cl=new ge,ul=new ge,fl=new ge,Bm=new L,Gm=new L,Hm=new L,hl=new L,dl=new L;class we extends Gt{constructor(e=new Ht,n=new Zc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ll.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Ku.fromBufferAttribute(h,e),o?ll.addScaledVector(Ku,u):ll.addScaledVector(Ku.sub(n),u))}n.add(ll)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(s),Dr.copy(e.ray).recast(e.near),!(al.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(al,zm)===null||Dr.origin.distanceToSquared(zm)>(e.far-e.near)**2))&&(km.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(km),!(i.boundingBox!==null&&Dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Dr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=d.length;_<y;_++){const v=d[_],f=o[v.materialIndex],m=Math.max(v.start,p.start),g=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let x=m,C=g;x<C;x+=3){const w=a.getX(x),E=a.getX(x+1),P=a.getX(x+2);r=pl(this,f,e,i,c,u,h,w,E,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let v=_,f=y;v<f;v+=3){const m=a.getX(v),g=a.getX(v+1),x=a.getX(v+2);r=pl(this,o,e,i,c,u,h,m,g,x),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=d.length;_<y;_++){const v=d[_],f=o[v.materialIndex],m=Math.max(v.start,p.start),g=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let x=m,C=g;x<C;x+=3){const w=x,E=x+1,P=x+2;r=pl(this,f,e,i,c,u,h,w,E,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=_,f=y;v<f;v+=3){const m=v,g=v+1,x=v+2;r=pl(this,o,e,i,c,u,h,m,g,x),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function $S(t,e,n,i,r,s,o,a){let l;if(e.side===En?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Vi,a),l===null)return null;dl.copy(a),dl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(dl);return c<n.near||c>n.far?null:{distance:c,point:dl.clone(),object:t}}function pl(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,_s),t.getVertexPosition(l,ys),t.getVertexPosition(c,xs);const u=$S(t,e,n,i,_s,ys,xs,hl);if(u){r&&(cl.fromBufferAttribute(r,a),ul.fromBufferAttribute(r,l),fl.fromBufferAttribute(r,c),u.uv=Zn.getInterpolation(hl,_s,ys,xs,cl,ul,fl,new ge)),s&&(cl.fromBufferAttribute(s,a),ul.fromBufferAttribute(s,l),fl.fromBufferAttribute(s,c),u.uv1=Zn.getInterpolation(hl,_s,ys,xs,cl,ul,fl,new ge),u.uv2=u.uv1),o&&(Bm.fromBufferAttribute(o,a),Gm.fromBufferAttribute(o,l),Hm.fromBufferAttribute(o,c),u.normal=Zn.getInterpolation(hl,_s,ys,xs,Bm,Gm,Hm,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new L,materialIndex:0};Zn.getNormal(_s,ys,xs,h.normal),u.face=h}return u}class wr extends Ht{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,p=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function _(y,v,f,m,g,x,C,w,E,P,S){const M=x/E,F=C/P,X=x/2,te=C/2,U=w/2,W=E+1,Y=P+1;let ie=0,B=0;const q=new L;for(let J=0;J<Y;J++){const re=J*F-te;for(let ue=0;ue<W;ue++){const $=ue*M-X;q[y]=$*m,q[v]=re*g,q[f]=U,c.push(q.x,q.y,q.z),q[y]=0,q[v]=0,q[f]=w>0?1:-1,u.push(q.x,q.y,q.z),h.push(ue/E),h.push(1-J/P),ie+=1}}for(let J=0;J<P;J++)for(let re=0;re<E;re++){const ue=d+re+W*J,$=d+re+W*(J+1),de=d+(re+1)+W*(J+1),be=d+(re+1)+W*J;l.push(ue,$,be),l.push($,de,be),B+=6}a.addGroup(p,B,S),p+=B,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function yn(t){const e={};for(let n=0;n<t.length;n++){const i=fo(t[n]);for(const r in i)e[r]=i[r]}return e}function eM(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function S_(t){return t.getRenderTarget()===null?t.outputColorSpace:St.workingColorSpace}const M_={clone:fo,merge:yn};var tM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ji extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tM,this.fragmentShader=nM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fo(e.uniforms),this.uniformsGroups=eM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class E_ extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Ui}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Rn extends E_{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Jo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ss=-90,Ms=1;class iM extends Gt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Rn(Ss,Ms,e,n);r.layers=this.layers,this.add(r);const s=new Rn(Ss,Ms,e,n);s.layers=this.layers,this.add(s);const o=new Rn(Ss,Ms,e,n);o.layers=this.layers,this.add(o);const a=new Rn(Ss,Ms,e,n);a.layers=this.layers,this.add(a);const l=new Rn(Ss,Ms,e,n);l.layers=this.layers,this.add(l);const c=new Rn(Ss,Ms,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(h,d,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class w_ extends wn{constructor(e,n,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],n=n!==void 0?n:oo,super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rM extends Er{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];n.encoding!==void 0&&($o("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Yr?Xt:Kn),this.texture=new w_(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:bn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wr(5,5,5),s=new ji({name:"CubemapFromEquirect",uniforms:fo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:ki});s.uniforms.tEquirect.value=n;const o=new we(r,s),a=n.minFilter;return n.minFilter===lo&&(n.minFilter=bn),new iM(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Ju=new L,sM=new L,oM=new ut;class nr{constructor(e=new L(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Ju.subVectors(i,n).cross(sM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Ju),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||oM.getNormalMatrix(e),r=this.coplanarPoint(Ju).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Nr=new vo,ml=new L;class Md{constructor(e=new nr,n=new nr,i=new nr,r=new nr,s=new nr,o=new nr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ui){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],p=r[8],_=r[9],y=r[10],v=r[11],f=r[12],m=r[13],g=r[14],x=r[15];if(i[0].setComponents(l-s,d-c,v-p,x-f).normalize(),i[1].setComponents(l+s,d+c,v+p,x+f).normalize(),i[2].setComponents(l+o,d+u,v+_,x+m).normalize(),i[3].setComponents(l-o,d-u,v-_,x-m).normalize(),i[4].setComponents(l-a,d-h,v-y,x-g).normalize(),n===Ui)i[5].setComponents(l+a,d+h,v+y,x+g).normalize();else if(n===xc)i[5].setComponents(a,h,y,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){return Nr.center.set(0,0,0),Nr.radius=.7071067811865476,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(ml.x=r.normal.x>0?e.max.x:e.min.x,ml.y=r.normal.y>0?e.max.y:e.min.y,ml.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ml)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function T_(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function aM(t,e){const n=e.isWebGL2,i=new WeakMap;function r(c,u){const h=c.array,d=c.usage,p=h.byteLength,_=t.createBuffer();t.bindBuffer(u,_),t.bufferData(u,h,d),c.onUploadCallback();let y;if(h instanceof Float32Array)y=t.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)y=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=t.SHORT;else if(h instanceof Uint32Array)y=t.UNSIGNED_INT;else if(h instanceof Int32Array)y=t.INT;else if(h instanceof Int8Array)y=t.BYTE;else if(h instanceof Uint8Array)y=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function s(c,u,h){const d=u.array,p=u._updateRange,_=u.updateRanges;if(t.bindBuffer(h,c),p.count===-1&&_.length===0&&t.bufferSubData(h,0,d),_.length!==0){for(let y=0,v=_.length;y<v;y++){const f=_[y];n?t.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):t.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}u.clearUpdateRanges()}p.count!==-1&&(n?t.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):t.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);u&&(t.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);if(h===void 0)i.set(c,r(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}class Si extends Ht{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=n/l,p=[],_=[],y=[],v=[];for(let f=0;f<u;f++){const m=f*d-o;for(let g=0;g<c;g++){const x=g*h-s;_.push(x,-m,0),y.push(0,0,1),v.push(g/a),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<a;m++){const g=m+c*f,x=m+c*(f+1),C=m+1+c*(f+1),w=m+1+c*f;p.push(g,x,w),p.push(x,C,w)}this.setIndex(p),this.setAttribute("position",new gt(_,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.width,e.height,e.widthSegments,e.heightSegments)}}var lM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cM=`#ifdef USE_ALPHAHASH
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
#endif`,uM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hM=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,dM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pM=`#ifdef USE_AOMAP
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
#endif`,mM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gM=`#ifdef USE_BATCHING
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
#endif`,vM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,_M=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,SM=`#ifdef USE_IRIDESCENCE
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
#endif`,MM=`#ifdef USE_BUMPMAP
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
#endif`,EM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,TM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,AM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,RM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,PM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,LM=`#define PI 3.141592653589793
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
} // validated`,DM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,NM=`vec3 transformedNormal = objectNormal;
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
#endif`,IM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,UM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,FM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kM="gl_FragColor = linearToOutputTexel( gl_FragColor );",zM=`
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
}`,BM=`#ifdef USE_ENVMAP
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
#endif`,GM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,HM=`#ifdef USE_ENVMAP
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
#endif`,VM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WM=`#ifdef USE_ENVMAP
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
#endif`,XM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ZM=`#ifdef USE_GRADIENTMAP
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
}`,KM=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,JM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,QM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eE=`uniform bool receiveShadow;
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
#endif`,tE=`#ifdef USE_ENVMAP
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
#endif`,nE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oE=`PhysicalMaterial material;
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
#endif`,aE=`struct PhysicalMaterial {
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
}`,lE=`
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
#endif`,cE=`#if defined( RE_IndirectDiffuse )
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
#endif`,uE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,pE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,mE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_E=`#if defined( USE_POINTS_UV )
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
#endif`,xE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SE=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ME=`#ifdef USE_MORPHNORMALS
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
#endif`,EE=`#ifdef USE_MORPHTARGETS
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
#endif`,wE=`#ifdef USE_MORPHTARGETS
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
#endif`,TE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,AE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,CE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,PE=`#ifdef USE_NORMALMAP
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
#endif`,LE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,NE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,IE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,FE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,BE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,HE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,VE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,XE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jE=`float getShadowMask() {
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
}`,YE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qE=`#ifdef USE_SKINNING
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
#endif`,ZE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,KE=`#ifdef USE_SKINNING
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
#endif`,JE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,QE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$E=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ew=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tw=`#ifdef USE_TRANSMISSION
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
#endif`,nw=`#ifdef USE_TRANSMISSION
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
#endif`,iw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ow=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const aw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lw=`uniform sampler2D t2D;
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
}`,cw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dw=`#include <common>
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
}`,pw=`#if DEPTH_PACKING == 3200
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
}`,mw=`#define DISTANCE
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
}`,gw=`#define DISTANCE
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
}`,vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_w=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yw=`uniform float scale;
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
}`,xw=`uniform vec3 diffuse;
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
}`,Sw=`#include <common>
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
}`,Mw=`uniform vec3 diffuse;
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
}`,Ew=`#define LAMBERT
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
}`,ww=`#define LAMBERT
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
}`,Tw=`#define MATCAP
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
}`,Aw=`#define MATCAP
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
}`,Cw=`#define NORMAL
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
}`,bw=`#define NORMAL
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
}`,Rw=`#define PHONG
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
}`,Pw=`#define PHONG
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
}`,Lw=`#define STANDARD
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
}`,Dw=`#define STANDARD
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
}`,Nw=`#define TOON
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
}`,Iw=`#define TOON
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
}`,Uw=`uniform float size;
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
}`,Ow=`uniform vec3 diffuse;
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
}`,Fw=`#include <common>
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
}`,kw=`uniform vec3 color;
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
}`,zw=`uniform float rotation;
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
}`,Bw=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:lM,alphahash_pars_fragment:cM,alphamap_fragment:uM,alphamap_pars_fragment:fM,alphatest_fragment:hM,alphatest_pars_fragment:dM,aomap_fragment:pM,aomap_pars_fragment:mM,batching_pars_vertex:gM,batching_vertex:vM,begin_vertex:_M,beginnormal_vertex:yM,bsdfs:xM,iridescence_fragment:SM,bumpmap_pars_fragment:MM,clipping_planes_fragment:EM,clipping_planes_pars_fragment:wM,clipping_planes_pars_vertex:TM,clipping_planes_vertex:AM,color_fragment:CM,color_pars_fragment:bM,color_pars_vertex:RM,color_vertex:PM,common:LM,cube_uv_reflection_fragment:DM,defaultnormal_vertex:NM,displacementmap_pars_vertex:IM,displacementmap_vertex:UM,emissivemap_fragment:OM,emissivemap_pars_fragment:FM,colorspace_fragment:kM,colorspace_pars_fragment:zM,envmap_fragment:BM,envmap_common_pars_fragment:GM,envmap_pars_fragment:HM,envmap_pars_vertex:VM,envmap_physical_pars_fragment:tE,envmap_vertex:WM,fog_vertex:XM,fog_pars_vertex:jM,fog_fragment:YM,fog_pars_fragment:qM,gradientmap_pars_fragment:ZM,lightmap_fragment:KM,lightmap_pars_fragment:JM,lights_lambert_fragment:QM,lights_lambert_pars_fragment:$M,lights_pars_begin:eE,lights_toon_fragment:nE,lights_toon_pars_fragment:iE,lights_phong_fragment:rE,lights_phong_pars_fragment:sE,lights_physical_fragment:oE,lights_physical_pars_fragment:aE,lights_fragment_begin:lE,lights_fragment_maps:cE,lights_fragment_end:uE,logdepthbuf_fragment:fE,logdepthbuf_pars_fragment:hE,logdepthbuf_pars_vertex:dE,logdepthbuf_vertex:pE,map_fragment:mE,map_pars_fragment:gE,map_particle_fragment:vE,map_particle_pars_fragment:_E,metalnessmap_fragment:yE,metalnessmap_pars_fragment:xE,morphcolor_vertex:SE,morphnormal_vertex:ME,morphtarget_pars_vertex:EE,morphtarget_vertex:wE,normal_fragment_begin:TE,normal_fragment_maps:AE,normal_pars_fragment:CE,normal_pars_vertex:bE,normal_vertex:RE,normalmap_pars_fragment:PE,clearcoat_normal_fragment_begin:LE,clearcoat_normal_fragment_maps:DE,clearcoat_pars_fragment:NE,iridescence_pars_fragment:IE,opaque_fragment:UE,packing:OE,premultiplied_alpha_fragment:FE,project_vertex:kE,dithering_fragment:zE,dithering_pars_fragment:BE,roughnessmap_fragment:GE,roughnessmap_pars_fragment:HE,shadowmap_pars_fragment:VE,shadowmap_pars_vertex:WE,shadowmap_vertex:XE,shadowmask_pars_fragment:jE,skinbase_vertex:YE,skinning_pars_vertex:qE,skinning_vertex:ZE,skinnormal_vertex:KE,specularmap_fragment:JE,specularmap_pars_fragment:QE,tonemapping_fragment:$E,tonemapping_pars_fragment:ew,transmission_fragment:tw,transmission_pars_fragment:nw,uv_pars_fragment:iw,uv_pars_vertex:rw,uv_vertex:sw,worldpos_vertex:ow,background_vert:aw,background_frag:lw,backgroundCube_vert:cw,backgroundCube_frag:uw,cube_vert:fw,cube_frag:hw,depth_vert:dw,depth_frag:pw,distanceRGBA_vert:mw,distanceRGBA_frag:gw,equirect_vert:vw,equirect_frag:_w,linedashed_vert:yw,linedashed_frag:xw,meshbasic_vert:Sw,meshbasic_frag:Mw,meshlambert_vert:Ew,meshlambert_frag:ww,meshmatcap_vert:Tw,meshmatcap_frag:Aw,meshnormal_vert:Cw,meshnormal_frag:bw,meshphong_vert:Rw,meshphong_frag:Pw,meshphysical_vert:Lw,meshphysical_frag:Dw,meshtoon_vert:Nw,meshtoon_frag:Iw,points_vert:Uw,points_frag:Ow,shadow_vert:Fw,shadow_frag:kw,sprite_vert:zw,sprite_frag:Bw},Ie={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},mi={basic:{uniforms:yn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:yn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:yn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:yn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:yn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:yn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:yn([Ie.points,Ie.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:yn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:yn([Ie.common,Ie.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:yn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:yn([Ie.sprite,Ie.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:yn([Ie.common,Ie.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:yn([Ie.lights,Ie.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};mi.physical={uniforms:yn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const gl={r:0,b:0,g:0};function Gw(t,e,n,i,r,s,o){const a=new qe(0);let l=s===!0?0:1,c,u,h=null,d=0,p=null;function _(v,f){let m=!1,g=f.isScene===!0?f.background:null;g&&g.isTexture&&(g=(f.backgroundBlurriness>0?n:e).get(g)),g===null?y(a,l):g&&g.isColor&&(y(g,1),m=!0);const x=t.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||m)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),g&&(g.isCubeTexture||g.mapping===jc)?(u===void 0&&(u=new we(new wr(1,1,1),new ji({name:"BackgroundCubeMaterial",uniforms:fo(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,u.material.toneMapped=St.getTransfer(g.colorSpace)!==At,(h!==g||d!==g.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,h=g,d=g.version,p=t.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new we(new Si(2,2),new ji({name:"BackgroundMaterial",uniforms:fo(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=St.getTransfer(g.colorSpace)!==At,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,p=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function y(v,f){v.getRGB(gl,S_(t)),i.buffers.color.setClear(gl.r,gl.g,gl.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(v,f=1){a.set(v),l=f,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,y(a,l)},render:_}}function Hw(t,e,n,i){const r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=v(null);let c=l,u=!1;function h(U,W,Y,ie,B){let q=!1;if(o){const J=y(ie,Y,W);c!==J&&(c=J,p(c.object)),q=f(U,ie,Y,B),q&&m(U,ie,Y,B)}else{const J=W.wireframe===!0;(c.geometry!==ie.id||c.program!==Y.id||c.wireframe!==J)&&(c.geometry=ie.id,c.program=Y.id,c.wireframe=J,q=!0)}B!==null&&n.update(B,t.ELEMENT_ARRAY_BUFFER),(q||u)&&(u=!1,P(U,W,Y,ie),B!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(B).buffer))}function d(){return i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()}function p(U){return i.isWebGL2?t.bindVertexArray(U):s.bindVertexArrayOES(U)}function _(U){return i.isWebGL2?t.deleteVertexArray(U):s.deleteVertexArrayOES(U)}function y(U,W,Y){const ie=Y.wireframe===!0;let B=a[U.id];B===void 0&&(B={},a[U.id]=B);let q=B[W.id];q===void 0&&(q={},B[W.id]=q);let J=q[ie];return J===void 0&&(J=v(d()),q[ie]=J),J}function v(U){const W=[],Y=[],ie=[];for(let B=0;B<r;B++)W[B]=0,Y[B]=0,ie[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:Y,attributeDivisors:ie,object:U,attributes:{},index:null}}function f(U,W,Y,ie){const B=c.attributes,q=W.attributes;let J=0;const re=Y.getAttributes();for(const ue in re)if(re[ue].location>=0){const de=B[ue];let be=q[ue];if(be===void 0&&(ue==="instanceMatrix"&&U.instanceMatrix&&(be=U.instanceMatrix),ue==="instanceColor"&&U.instanceColor&&(be=U.instanceColor)),de===void 0||de.attribute!==be||be&&de.data!==be.data)return!0;J++}return c.attributesNum!==J||c.index!==ie}function m(U,W,Y,ie){const B={},q=W.attributes;let J=0;const re=Y.getAttributes();for(const ue in re)if(re[ue].location>=0){let de=q[ue];de===void 0&&(ue==="instanceMatrix"&&U.instanceMatrix&&(de=U.instanceMatrix),ue==="instanceColor"&&U.instanceColor&&(de=U.instanceColor));const be={};be.attribute=de,de&&de.data&&(be.data=de.data),B[ue]=be,J++}c.attributes=B,c.attributesNum=J,c.index=ie}function g(){const U=c.newAttributes;for(let W=0,Y=U.length;W<Y;W++)U[W]=0}function x(U){C(U,0)}function C(U,W){const Y=c.newAttributes,ie=c.enabledAttributes,B=c.attributeDivisors;Y[U]=1,ie[U]===0&&(t.enableVertexAttribArray(U),ie[U]=1),B[U]!==W&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,W),B[U]=W)}function w(){const U=c.newAttributes,W=c.enabledAttributes;for(let Y=0,ie=W.length;Y<ie;Y++)W[Y]!==U[Y]&&(t.disableVertexAttribArray(Y),W[Y]=0)}function E(U,W,Y,ie,B,q,J){J===!0?t.vertexAttribIPointer(U,W,Y,B,q):t.vertexAttribPointer(U,W,Y,ie,B,q)}function P(U,W,Y,ie){if(i.isWebGL2===!1&&(U.isInstancedMesh||ie.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();const B=ie.attributes,q=Y.getAttributes(),J=W.defaultAttributeValues;for(const re in q){const ue=q[re];if(ue.location>=0){let $=B[re];if($===void 0&&(re==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),re==="instanceColor"&&U.instanceColor&&($=U.instanceColor)),$!==void 0){const de=$.normalized,be=$.itemSize,Fe=n.get($);if(Fe===void 0)continue;const Pe=Fe.buffer,Ye=Fe.type,nt=Fe.bytesPerElement,Be=i.isWebGL2===!0&&(Ye===t.INT||Ye===t.UNSIGNED_INT||$.gpuType===r_);if($.isInterleavedBufferAttribute){const Qe=$.data,I=Qe.stride,Ce=$.offset;if(Qe.isInstancedInterleavedBuffer){for(let oe=0;oe<ue.locationSize;oe++)C(ue.location+oe,Qe.meshPerAttribute);U.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=Qe.meshPerAttribute*Qe.count)}else for(let oe=0;oe<ue.locationSize;oe++)x(ue.location+oe);t.bindBuffer(t.ARRAY_BUFFER,Pe);for(let oe=0;oe<ue.locationSize;oe++)E(ue.location+oe,be/ue.locationSize,Ye,de,I*nt,(Ce+be/ue.locationSize*oe)*nt,Be)}else{if($.isInstancedBufferAttribute){for(let Qe=0;Qe<ue.locationSize;Qe++)C(ue.location+Qe,$.meshPerAttribute);U.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Qe=0;Qe<ue.locationSize;Qe++)x(ue.location+Qe);t.bindBuffer(t.ARRAY_BUFFER,Pe);for(let Qe=0;Qe<ue.locationSize;Qe++)E(ue.location+Qe,be/ue.locationSize,Ye,de,be*nt,be/ue.locationSize*Qe*nt,Be)}}else if(J!==void 0){const de=J[re];if(de!==void 0)switch(de.length){case 2:t.vertexAttrib2fv(ue.location,de);break;case 3:t.vertexAttrib3fv(ue.location,de);break;case 4:t.vertexAttrib4fv(ue.location,de);break;default:t.vertexAttrib1fv(ue.location,de)}}}}w()}function S(){X();for(const U in a){const W=a[U];for(const Y in W){const ie=W[Y];for(const B in ie)_(ie[B].object),delete ie[B];delete W[Y]}delete a[U]}}function M(U){if(a[U.id]===void 0)return;const W=a[U.id];for(const Y in W){const ie=W[Y];for(const B in ie)_(ie[B].object),delete ie[B];delete W[Y]}delete a[U.id]}function F(U){for(const W in a){const Y=a[W];if(Y[U.id]===void 0)continue;const ie=Y[U.id];for(const B in ie)_(ie[B].object),delete ie[B];delete Y[U.id]}}function X(){te(),u=!0,c!==l&&(c=l,p(c.object))}function te(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:X,resetDefaultState:te,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:F,initAttributes:g,enableAttribute:x,disableUnusedAttributes:w}}function Vw(t,e,n,i){const r=i.isWebGL2;let s;function o(u){s=u}function a(u,h){t.drawArrays(s,u,h),n.update(h,s,1)}function l(u,h,d){if(d===0)return;let p,_;if(r)p=t,_="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[_](s,u,h,d),n.update(h,s,d)}function c(u,h,d){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<d;_++)this.render(u[_],h[_]);else{p.multiDrawArraysWEBGL(s,u,0,h,0,d);let _=0;for(let y=0;y<d;y++)_+=h[y];n.update(_,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Ww(t,e,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext";let a=n.precision!==void 0?n.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=n.logarithmicDepthBuffer===!0,h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),y=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),f=t.getParameter(t.MAX_VARYING_VECTORS),m=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),g=d>0,x=o||e.has("OES_texture_float"),C=g&&x,w=o?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:v,maxVaryings:f,maxFragmentUniforms:m,vertexTextures:g,floatFragmentTextures:x,floatVertexTextures:C,maxSamples:w}}function Xw(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new nr,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,p){const _=h.clippingPlanes,y=h.clipIntersection,v=h.clipShadows,f=t.get(h);if(!r||_===null||_.length===0||s&&!v)s?u(null):c();else{const m=s?0:i,g=m*4;let x=f.clippingState||null;l.value=x,x=u(_,d,g,p);for(let C=0;C!==g;++C)x[C]=n[C];f.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,_){const y=h!==null?h.length:0;let v=null;if(y!==0){if(v=l.value,_!==!0||v===null){const f=p+y*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<f)&&(v=new Float32Array(f));for(let g=0,x=p;g!==y;++g,x+=4)o.copy(h[g]).applyMatrix4(m,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}function jw(t){let e=new WeakMap;function n(o,a){return a===oh?o.mapping=oo:a===ah&&(o.mapping=ao),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===oh||a===ah)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new rM(l.height/2);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Ed extends E_{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Hs=4,Vm=[.125,.215,.35,.446,.526,.582],zr=20,Qu=new Ed,Wm=new qe;let $u=null,ef=0,tf=0;const Or=(1+Math.sqrt(5))/2,Es=1/Or,Xm=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Or,Es),new L(0,Or,-Es),new L(Es,0,Or),new L(-Es,0,Or),new L(Or,Es,0),new L(-Or,Es,0)];class Mc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){$u=this._renderer.getRenderTarget(),ef=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($u,ef,tf),e.scissorTest=!1,vl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===oo||e.mapping===ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$u=this._renderer.getRenderTarget(),ef=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel();const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:co,format:ci,colorSpace:Wi,depthBuffer:!1},r=jm(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jm(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yw(s)),this._blurMaterial=qw(s,e,n)}return r}_compileMaterial(e){const n=new we(this._lodPlanes[0],e);this._renderer.compile(n,Qu)}_sceneToCubeUV(e,n,i,r){const a=new Rn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Wm),u.toneMapping=yr,u.autoClear=!1;const p=new Zc({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),_=new we(new wr,p);let y=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,y=!0):(p.color.copy(Wm),y=!0);for(let f=0;f<6;f++){const m=f%3;m===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):m===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const g=this._cubeSize;vl(r,m*g,f>2?g:0,g,g),u.setRenderTarget(r),y&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=v}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===oo||e.mapping===ao;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ym());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;vl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Qu)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xm[(r-1)%Xm.length];this._blur(e,r-1,r,s,o)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new we(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*zr-1),y=s/_,v=isFinite(s)?1+Math.floor(u*y):zr;v>zr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${zr}`);const f=[];let m=0;for(let E=0;E<zr;++E){const P=E/y,S=Math.exp(-P*P/2);f.push(S),E===0?m+=S:E<v&&(m+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/m;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:g}=this;d.dTheta.value=_,d.mipInt.value=g-i;const x=this._sizeLods[r],C=3*x*(r>g-Hs?r-g+Hs:0),w=4*(this._cubeSize-x);vl(n,C,w,3*x,2*x),l.setRenderTarget(n),l.render(h,Qu)}}function Yw(t){const e=[],n=[],i=[];let r=t;const s=t-Hs+1+Vm.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>t-Hs?l=Vm[o-t+Hs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,_=6,y=3,v=2,f=1,m=new Float32Array(y*_*p),g=new Float32Array(v*_*p),x=new Float32Array(f*_*p);for(let w=0;w<p;w++){const E=w%3*2/3-1,P=w>2?0:-1,S=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];m.set(S,y*_*w),g.set(d,v*_*w);const M=[w,w,w,w,w,w];x.set(M,f*_*w)}const C=new Ht;C.setAttribute("position",new tn(m,y)),C.setAttribute("uv",new tn(g,v)),C.setAttribute("faceIndex",new tn(x,f)),e.push(C),r>Hs&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function jm(t,e,n){const i=new Er(t,e,n);return i.texture.mapping=jc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vl(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function qw(t,e,n){const i=new Float32Array(zr),r=new L(0,1,0);return new ji({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wd(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Ym(){return new ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wd(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function qm(){return new ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function wd(){return`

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
	`}function Zw(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===oh||l===ah,u=l===oo||l===ao;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return n===null&&(n=new Mc(t)),h=c?n.fromEquirectangular(a,h):n.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{const h=a.image;if(c&&h&&h.height>0||u&&h&&r(h)){n===null&&(n=new Mc(t));const d=c?n.fromEquirectangular(a):n.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function Kw(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){const r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Jw(t,e,n,i){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);for(const _ in d.morphAttributes){const y=d.morphAttributes[_];for(let v=0,f=y.length;v<f;v++)e.remove(y[v])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(h){const d=h.attributes;for(const _ in d)e.update(d[_],t.ARRAY_BUFFER);const p=h.morphAttributes;for(const _ in p){const y=p[_];for(let v=0,f=y.length;v<f;v++)e.update(y[v],t.ARRAY_BUFFER)}}function c(h){const d=[],p=h.index,_=h.attributes.position;let y=0;if(p!==null){const m=p.array;y=p.version;for(let g=0,x=m.length;g<x;g+=3){const C=m[g+0],w=m[g+1],E=m[g+2];d.push(C,w,w,E,E,C)}}else if(_!==void 0){const m=_.array;y=_.version;for(let g=0,x=m.length/3-1;g<x;g+=3){const C=g+0,w=g+1,E=g+2;d.push(C,w,w,E,E,C)}}else return;const v=new(p_(d)?x_:y_)(d,1);v.version=y;const f=s.get(h);f&&e.remove(f),s.set(h,v)}function u(h){const d=s.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Qw(t,e,n,i){const r=i.isWebGL2;let s;function o(p){s=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function u(p,_){t.drawElements(s,_,a,p*l),n.update(_,s,1)}function h(p,_,y){if(y===0)return;let v,f;if(r)v=t,f="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[f](s,_,a,p*l,y),n.update(_,s,y)}function d(p,_,y){if(y===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let f=0;f<y;f++)this.render(p[f]/l,_[f]);else{v.multiDrawElementsWEBGL(s,_,0,a,p,0,y);let f=0;for(let m=0;m<y;m++)f+=_[m];n.update(f,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function $w(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function e2(t,e){return t[0]-e[0]}function t2(t,e){return Math.abs(e[1])-Math.abs(t[1])}function n2(t,e,n){const i={},r=new Float32Array(8),s=new WeakMap,o=new Pt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){const d=c.morphTargetInfluences;if(e.isWebGL2===!0){const _=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=_!==void 0?_.length:0;let v=s.get(u);if(v===void 0||v.count!==y){let W=function(){te.dispose(),s.delete(u),u.removeEventListener("dispose",W)};var p=W;v!==void 0&&v.texture.dispose();const g=u.morphAttributes.position!==void 0,x=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,w=u.morphAttributes.position||[],E=u.morphAttributes.normal||[],P=u.morphAttributes.color||[];let S=0;g===!0&&(S=1),x===!0&&(S=2),C===!0&&(S=3);let M=u.attributes.position.count*S,F=1;M>e.maxTextureSize&&(F=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const X=new Float32Array(M*F*4*y),te=new v_(X,M,F,y);te.type=cr,te.needsUpdate=!0;const U=S*4;for(let Y=0;Y<y;Y++){const ie=w[Y],B=E[Y],q=P[Y],J=M*F*4*Y;for(let re=0;re<ie.count;re++){const ue=re*U;g===!0&&(o.fromBufferAttribute(ie,re),X[J+ue+0]=o.x,X[J+ue+1]=o.y,X[J+ue+2]=o.z,X[J+ue+3]=0),x===!0&&(o.fromBufferAttribute(B,re),X[J+ue+4]=o.x,X[J+ue+5]=o.y,X[J+ue+6]=o.z,X[J+ue+7]=0),C===!0&&(o.fromBufferAttribute(q,re),X[J+ue+8]=o.x,X[J+ue+9]=o.y,X[J+ue+10]=o.z,X[J+ue+11]=q.itemSize===4?o.w:1)}}v={count:y,texture:te,size:new ge(M,F)},s.set(u,v),u.addEventListener("dispose",W)}let f=0;for(let g=0;g<d.length;g++)f+=d[g];const m=u.morphTargetsRelative?1:1-f;h.getUniforms().setValue(t,"morphTargetBaseInfluence",m),h.getUniforms().setValue(t,"morphTargetInfluences",d),h.getUniforms().setValue(t,"morphTargetsTexture",v.texture,n),h.getUniforms().setValue(t,"morphTargetsTextureSize",v.size)}else{const _=d===void 0?0:d.length;let y=i[u.id];if(y===void 0||y.length!==_){y=[];for(let x=0;x<_;x++)y[x]=[x,0];i[u.id]=y}for(let x=0;x<_;x++){const C=y[x];C[0]=x,C[1]=d[x]}y.sort(t2);for(let x=0;x<8;x++)x<_&&y[x][1]?(a[x][0]=y[x][0],a[x][1]=y[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(e2);const v=u.morphAttributes.position,f=u.morphAttributes.normal;let m=0;for(let x=0;x<8;x++){const C=a[x],w=C[0],E=C[1];w!==Number.MAX_SAFE_INTEGER&&E?(v&&u.getAttribute("morphTarget"+x)!==v[w]&&u.setAttribute("morphTarget"+x,v[w]),f&&u.getAttribute("morphNormal"+x)!==f[w]&&u.setAttribute("morphNormal"+x,f[w]),r[x]=E,m+=E):(v&&u.hasAttribute("morphTarget"+x)===!0&&u.deleteAttribute("morphTarget"+x),f&&u.hasAttribute("morphNormal"+x)===!0&&u.deleteAttribute("morphNormal"+x),r[x]=0)}const g=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(t,"morphTargetBaseInfluence",g),h.getUniforms().setValue(t,"morphTargetInfluences",r)}}return{update:l}}function i2(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}class A_ extends wn{constructor(e,n,i,r,s,o,a,l,c,u){if(u=u!==void 0?u:jr,u!==jr&&u!==uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===jr&&(i=lr),i===void 0&&u===uo&&(i=Xr),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const C_=new wn,b_=new A_(1,1);b_.compareFunction=d_;const R_=new v_,P_=new HS,L_=new w_,Zm=[],Km=[],Jm=new Float32Array(16),Qm=new Float32Array(9),$m=new Float32Array(4);function _o(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Zm[r];if(s===void 0&&(s=new Float32Array(r),Zm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Kt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Kc(t,e){let n=Km[e];n===void 0&&(n=new Int32Array(e),Km[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function r2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function s2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;t.uniform2fv(this.addr,e),Jt(n,e)}}function o2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Kt(n,e))return;t.uniform3fv(this.addr,e),Jt(n,e)}}function a2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;t.uniform4fv(this.addr,e),Jt(n,e)}}function l2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Kt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Jt(n,e)}else{if(Kt(n,i))return;$m.set(i),t.uniformMatrix2fv(this.addr,!1,$m),Jt(n,i)}}function c2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Kt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Jt(n,e)}else{if(Kt(n,i))return;Qm.set(i),t.uniformMatrix3fv(this.addr,!1,Qm),Jt(n,i)}}function u2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Kt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Jt(n,e)}else{if(Kt(n,i))return;Jm.set(i),t.uniformMatrix4fv(this.addr,!1,Jm),Jt(n,i)}}function f2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function h2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;t.uniform2iv(this.addr,e),Jt(n,e)}}function d2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Kt(n,e))return;t.uniform3iv(this.addr,e),Jt(n,e)}}function p2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;t.uniform4iv(this.addr,e),Jt(n,e)}}function m2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function g2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;t.uniform2uiv(this.addr,e),Jt(n,e)}}function v2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Kt(n,e))return;t.uniform3uiv(this.addr,e),Jt(n,e)}}function _2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;t.uniform4uiv(this.addr,e),Jt(n,e)}}function y2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);const s=this.type===t.SAMPLER_2D_SHADOW?b_:C_;n.setTexture2D(e||s,r)}function x2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||P_,r)}function S2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||L_,r)}function M2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||R_,r)}function E2(t){switch(t){case 5126:return r2;case 35664:return s2;case 35665:return o2;case 35666:return a2;case 35674:return l2;case 35675:return c2;case 35676:return u2;case 5124:case 35670:return f2;case 35667:case 35671:return h2;case 35668:case 35672:return d2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return v2;case 36296:return _2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return x2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return M2}}function w2(t,e){t.uniform1fv(this.addr,e)}function T2(t,e){const n=_o(e,this.size,2);t.uniform2fv(this.addr,n)}function A2(t,e){const n=_o(e,this.size,3);t.uniform3fv(this.addr,n)}function C2(t,e){const n=_o(e,this.size,4);t.uniform4fv(this.addr,n)}function b2(t,e){const n=_o(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function R2(t,e){const n=_o(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function P2(t,e){const n=_o(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function L2(t,e){t.uniform1iv(this.addr,e)}function D2(t,e){t.uniform2iv(this.addr,e)}function N2(t,e){t.uniform3iv(this.addr,e)}function I2(t,e){t.uniform4iv(this.addr,e)}function U2(t,e){t.uniform1uiv(this.addr,e)}function O2(t,e){t.uniform2uiv(this.addr,e)}function F2(t,e){t.uniform3uiv(this.addr,e)}function k2(t,e){t.uniform4uiv(this.addr,e)}function z2(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Kt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||C_,s[o])}function B2(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Kt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||P_,s[o])}function G2(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Kt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||L_,s[o])}function H2(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Kt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||R_,s[o])}function V2(t){switch(t){case 5126:return w2;case 35664:return T2;case 35665:return A2;case 35666:return C2;case 35674:return b2;case 35675:return R2;case 35676:return P2;case 5124:case 35670:return L2;case 35667:case 35671:return D2;case 35668:case 35672:return N2;case 35669:case 35673:return I2;case 5125:return U2;case 36294:return O2;case 36295:return F2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return z2;case 35679:case 36299:case 36307:return B2;case 35680:case 36300:case 36308:case 36293:return G2;case 36289:case 36303:case 36311:case 36292:return H2}}class W2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=E2(n.type)}}class X2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=V2(n.type)}}class j2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const nf=/(\w+)(\])?(\[|\.)?/g;function e0(t,e){t.seq.push(e),t.map[e.id]=e}function Y2(t,e,n){const i=t.name,r=i.length;for(nf.lastIndex=0;;){const s=nf.exec(i),o=nf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){e0(n,c===void 0?new W2(a,t,e):new X2(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new j2(a),e0(n,h)),n=h}}}class Wl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);Y2(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function t0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const q2=37297;let Z2=0;function K2(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function J2(t){const e=St.getPrimaries(St.workingColorSpace),n=St.getPrimaries(t);let i;switch(e===n?i="":e===yc&&n===_c?i="LinearDisplayP3ToLinearSRGB":e===_c&&n===yc&&(i="LinearSRGBToLinearDisplayP3"),t){case Wi:case Yc:return[i,"LinearTransferOETF"];case Xt:case yd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function n0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+K2(t.getShaderSource(e),o)}else return r}function Q2(t,e){const n=J2(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function $2(t,e){let n;switch(e){case $1:n="Linear";break;case eS:n="Reinhard";break;case tS:n="OptimizedCineon";break;case vd:n="ACESFilmic";break;case iS:n="AgX";break;case nS:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function eT(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Vs).join(`
`)}function tT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Vs).join(`
`)}function nT(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function iT(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Vs(t){return t!==""}function i0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function r0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rT=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(t){return t.replace(rT,oT)}const sT=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function oT(t,e){let n=lt[e];if(n===void 0){const i=sT.get(e);if(i!==void 0)n=lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return dh(n)}const aT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(t){return t.replace(aT,lT)}function lT(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function o0(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cT(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===t_?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===C1?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function uT(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case oo:case ao:e="ENVMAP_TYPE_CUBE";break;case jc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fT(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case ao:e="ENVMAP_MODE_REFRACTION";break}return e}function hT(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case n_:e="ENVMAP_BLENDING_MULTIPLY";break;case J1:e="ENVMAP_BLENDING_MIX";break;case Q1:e="ENVMAP_BLENDING_ADD";break}return e}function dT(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function pT(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=cT(n),c=uT(n),u=fT(n),h=hT(n),d=dT(n),p=n.isWebGL2?"":eT(n),_=tT(n),y=nT(s),v=r.createProgram();let f,m,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Vs).join(`
`),f.length>0&&(f+=`
`),m=[p,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Vs).join(`
`),m.length>0&&(m+=`
`)):(f=[o0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),m=[p,o0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==yr?"#define TONE_MAPPING":"",n.toneMapping!==yr?lt.tonemapping_pars_fragment:"",n.toneMapping!==yr?$2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Q2("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Vs).join(`
`)),o=dh(o),o=i0(o,n),o=r0(o,n),a=dh(a),a=i0(a,n),a=r0(a,n),o=s0(o),a=s0(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,f=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===Tm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Tm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+f+o,C=g+m+a,w=t0(r,r.VERTEX_SHADER,x),E=t0(r,r.FRAGMENT_SHADER,C);r.attachShader(v,w),r.attachShader(v,E),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function P(X){if(t.debug.checkShaderErrors){const te=r.getProgramInfoLog(v).trim(),U=r.getShaderInfoLog(w).trim(),W=r.getShaderInfoLog(E).trim();let Y=!0,ie=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Y=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,w,E);else{const B=n0(r,w,"vertex"),q=n0(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Program Info Log: `+te+`
`+B+`
`+q)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(U===""||W==="")&&(ie=!1);ie&&(X.diagnostics={runnable:Y,programLog:te,vertexShader:{log:U,prefix:f},fragmentShader:{log:W,prefix:m}})}r.deleteShader(w),r.deleteShader(E),S=new Wl(r,v),M=iT(r,v)}let S;this.getUniforms=function(){return S===void 0&&P(this),S};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let F=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(v,q2)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Z2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}let mT=0;class gT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new vT(e),n.set(e,i)),i}}class vT{constructor(e){this.id=mT++,this.code=e,this.usedTimes=0}}function _T(t,e,n,i,r,s,o){const a=new Sd,l=new gT,c=[],u=r.isWebGL2,h=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return S===0?"uv":`uv${S}`}function v(S,M,F,X,te){const U=X.fog,W=te.geometry,Y=S.isMeshStandardMaterial?X.environment:null,ie=(S.isMeshStandardMaterial?n:e).get(S.envMap||Y),B=ie&&ie.mapping===jc?ie.image.height:null,q=_[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const J=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,re=J!==void 0?J.length:0;let ue=0;W.morphAttributes.position!==void 0&&(ue=1),W.morphAttributes.normal!==void 0&&(ue=2),W.morphAttributes.color!==void 0&&(ue=3);let $,de,be,Fe;if(q){const it=mi[q];$=it.vertexShader,de=it.fragmentShader}else $=S.vertexShader,de=S.fragmentShader,l.update(S),be=l.getVertexShaderID(S),Fe=l.getFragmentShaderID(S);const Pe=t.getRenderTarget(),Ye=te.isInstancedMesh===!0,nt=te.isBatchedMesh===!0,Be=!!S.map,Qe=!!S.matcap,I=!!ie,Ce=!!S.aoMap,oe=!!S.lightMap,xe=!!S.bumpMap,ne=!!S.normalMap,Ge=!!S.displacementMap,Re=!!S.emissiveMap,b=!!S.metalnessMap,T=!!S.roughnessMap,V=S.anisotropy>0,he=S.clearcoat>0,D=S.iridescence>0,k=S.sheen>0,ee=S.transmission>0,Z=V&&!!S.anisotropyMap,K=he&&!!S.clearcoatMap,Q=he&&!!S.clearcoatNormalMap,ae=he&&!!S.clearcoatRoughnessMap,z=D&&!!S.iridescenceMap,ce=D&&!!S.iridescenceThicknessMap,le=k&&!!S.sheenColorMap,_e=k&&!!S.sheenRoughnessMap,ve=!!S.specularMap,pe=!!S.specularColorMap,R=!!S.specularIntensityMap,se=ee&&!!S.transmissionMap,Le=ee&&!!S.thicknessMap,Ue=!!S.gradientMap,ye=!!S.alphaMap,O=S.alphaTest>0,Me=!!S.alphaHash,Ne=!!S.extensions,me=!!W.attributes.uv1,Ee=!!W.attributes.uv2,De=!!W.attributes.uv3;let Se=yr;return S.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(Se=t.toneMapping),{isWebGL2:u,shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:$,fragmentShader:de,defines:S.defines,customVertexShaderID:be,customFragmentShaderID:Fe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:nt,instancing:Ye,instancingColor:Ye&&te.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Pe===null?t.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Wi,map:Be,matcap:Qe,envMap:I,envMapMode:I&&ie.mapping,envMapCubeUVHeight:B,aoMap:Ce,lightMap:oe,bumpMap:xe,normalMap:ne,displacementMap:d&&Ge,emissiveMap:Re,normalMapObjectSpace:ne&&S.normalMapType===mS,normalMapTangentSpace:ne&&S.normalMapType===h_,metalnessMap:b,roughnessMap:T,anisotropy:V,anisotropyMap:Z,clearcoat:he,clearcoatMap:K,clearcoatNormalMap:Q,clearcoatRoughnessMap:ae,iridescence:D,iridescenceMap:z,iridescenceThicknessMap:ce,sheen:k,sheenColorMap:le,sheenRoughnessMap:_e,specularMap:ve,specularColorMap:pe,specularIntensityMap:R,transmission:ee,transmissionMap:se,thicknessMap:Le,gradientMap:Ue,opaque:S.transparent===!1&&S.blending===Js,alphaMap:ye,alphaTest:O,alphaHash:Me,combine:S.combine,mapUv:Be&&y(S.map.channel),aoMapUv:Ce&&y(S.aoMap.channel),lightMapUv:oe&&y(S.lightMap.channel),bumpMapUv:xe&&y(S.bumpMap.channel),normalMapUv:ne&&y(S.normalMap.channel),displacementMapUv:Ge&&y(S.displacementMap.channel),emissiveMapUv:Re&&y(S.emissiveMap.channel),metalnessMapUv:b&&y(S.metalnessMap.channel),roughnessMapUv:T&&y(S.roughnessMap.channel),anisotropyMapUv:Z&&y(S.anisotropyMap.channel),clearcoatMapUv:K&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:Q&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:le&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:_e&&y(S.sheenRoughnessMap.channel),specularMapUv:ve&&y(S.specularMap.channel),specularColorMapUv:pe&&y(S.specularColorMap.channel),specularIntensityMapUv:R&&y(S.specularIntensityMap.channel),transmissionMapUv:se&&y(S.transmissionMap.channel),thicknessMapUv:Le&&y(S.thicknessMap.channel),alphaMapUv:ye&&y(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ne||V),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,vertexUv1s:me,vertexUv2s:Ee,vertexUv3s:De,pointsUvs:te.isPoints===!0&&!!W.attributes.uv&&(Be||ye),fog:!!U,useFog:S.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:te.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&F.length>0,shadowMapType:t.shadowMap.type,toneMapping:Se,useLegacyLights:t._useLegacyLights,decodeVideoTexture:Be&&S.map.isVideoTexture===!0&&St.getTransfer(S.map.colorSpace)===At,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dt,flipSided:S.side===En,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:Ne&&S.extensions.derivatives===!0,extensionFragDepth:Ne&&S.extensions.fragDepth===!0,extensionDrawBuffers:Ne&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ne&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ne&&S.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function f(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const F in S.defines)M.push(F),M.push(S.defines[F]);return S.isRawShaderMaterial===!1&&(m(M,S),g(M,S),M.push(t.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function m(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function g(S,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function x(S){const M=_[S.type];let F;if(M){const X=mi[M];F=M_.clone(X.uniforms)}else F=S.uniforms;return F}function C(S,M){let F;for(let X=0,te=c.length;X<te;X++){const U=c[X];if(U.cacheKey===M){F=U,++F.usedTimes;break}}return F===void 0&&(F=new pT(t,M,S,s),c.push(F)),F}function w(S){if(--S.usedTimes===0){const M=c.indexOf(S);c[M]=c[c.length-1],c.pop(),S.destroy()}}function E(S){l.remove(S)}function P(){l.dispose()}return{getParameters:v,getProgramCacheKey:f,getUniforms:x,acquireProgram:C,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:P}}function yT(){let t=new WeakMap;function e(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function n(s){t.delete(s)}function i(s,o,a){t.get(s)[o]=a}function r(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:r}}function xT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function a0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function l0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(h,d,p,_,y,v){let f=t[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:_,renderOrder:h.renderOrder,z:y,group:v},t[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=_,f.renderOrder=h.renderOrder,f.z=y,f.group=v),e++,f}function a(h,d,p,_,y,v){const f=o(h,d,p,_,y,v);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):n.push(f)}function l(h,d,p,_,y,v){const f=o(h,d,p,_,y,v);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):n.unshift(f)}function c(h,d){n.length>1&&n.sort(h||xT),i.length>1&&i.sort(d||a0),r.length>1&&r.sort(d||a0)}function u(){for(let h=e,d=t.length;h<d;h++){const p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function ST(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new l0,t.set(i,[o])):r>=s.length?(o=new l0,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function MT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new L,color:new qe};break;case"SpotLight":n={position:new L,direction:new L,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new L,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new L,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new L,halfWidth:new L,halfHeight:new L};break}return t[e.id]=n,n}}}function ET(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let wT=0;function TT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function AT(t,e){const n=new MT,i=ET(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new L);const s=new L,o=new Mt,a=new Mt;function l(u,h){let d=0,p=0,_=0;for(let X=0;X<9;X++)r.probe[X].set(0,0,0);let y=0,v=0,f=0,m=0,g=0,x=0,C=0,w=0,E=0,P=0,S=0;u.sort(TT);const M=h===!0?Math.PI:1;for(let X=0,te=u.length;X<te;X++){const U=u[X],W=U.color,Y=U.intensity,ie=U.distance,B=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=W.r*Y*M,p+=W.g*Y*M,_+=W.b*Y*M;else if(U.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(U.sh.coefficients[q],Y);S++}else if(U.isDirectionalLight){const q=n.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity*M),U.castShadow){const J=U.shadow,re=i.get(U);re.shadowBias=J.bias,re.shadowNormalBias=J.normalBias,re.shadowRadius=J.radius,re.shadowMapSize=J.mapSize,r.directionalShadow[y]=re,r.directionalShadowMap[y]=B,r.directionalShadowMatrix[y]=U.shadow.matrix,x++}r.directional[y]=q,y++}else if(U.isSpotLight){const q=n.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(W).multiplyScalar(Y*M),q.distance=ie,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,r.spot[f]=q;const J=U.shadow;if(U.map&&(r.spotLightMap[E]=U.map,E++,J.updateMatrices(U),U.castShadow&&P++),r.spotLightMatrix[f]=J.matrix,U.castShadow){const re=i.get(U);re.shadowBias=J.bias,re.shadowNormalBias=J.normalBias,re.shadowRadius=J.radius,re.shadowMapSize=J.mapSize,r.spotShadow[f]=re,r.spotShadowMap[f]=B,w++}f++}else if(U.isRectAreaLight){const q=n.get(U);q.color.copy(W).multiplyScalar(Y),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),r.rectArea[m]=q,m++}else if(U.isPointLight){const q=n.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity*M),q.distance=U.distance,q.decay=U.decay,U.castShadow){const J=U.shadow,re=i.get(U);re.shadowBias=J.bias,re.shadowNormalBias=J.normalBias,re.shadowRadius=J.radius,re.shadowMapSize=J.mapSize,re.shadowCameraNear=J.camera.near,re.shadowCameraFar=J.camera.far,r.pointShadow[v]=re,r.pointShadowMap[v]=B,r.pointShadowMatrix[v]=U.shadow.matrix,C++}r.point[v]=q,v++}else if(U.isHemisphereLight){const q=n.get(U);q.skyColor.copy(U.color).multiplyScalar(Y*M),q.groundColor.copy(U.groundColor).multiplyScalar(Y*M),r.hemi[g]=q,g++}}m>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ie.LTC_FLOAT_1,r.rectAreaLTC2=Ie.LTC_FLOAT_2):(r.rectAreaLTC1=Ie.LTC_HALF_1,r.rectAreaLTC2=Ie.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ie.LTC_FLOAT_1,r.rectAreaLTC2=Ie.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Ie.LTC_HALF_1,r.rectAreaLTC2=Ie.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=_;const F=r.hash;(F.directionalLength!==y||F.pointLength!==v||F.spotLength!==f||F.rectAreaLength!==m||F.hemiLength!==g||F.numDirectionalShadows!==x||F.numPointShadows!==C||F.numSpotShadows!==w||F.numSpotMaps!==E||F.numLightProbes!==S)&&(r.directional.length=y,r.spot.length=f,r.rectArea.length=m,r.point.length=v,r.hemi.length=g,r.directionalShadow.length=x,r.directionalShadowMap.length=x,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=x,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=w+E-P,r.spotLightMap.length=E,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=S,F.directionalLength=y,F.pointLength=v,F.spotLength=f,F.rectAreaLength=m,F.hemiLength=g,F.numDirectionalShadows=x,F.numPointShadows=C,F.numSpotShadows=w,F.numSpotMaps=E,F.numLightProbes=S,r.version=wT++)}function c(u,h){let d=0,p=0,_=0,y=0,v=0;const f=h.matrixWorldInverse;for(let m=0,g=u.length;m<g;m++){const x=u[m];if(x.isDirectionalLight){const C=r.directional[d];C.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),d++}else if(x.isSpotLight){const C=r.spot[_];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),_++}else if(x.isRectAreaLight){const C=r.rectArea[y];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(f),a.identity(),o.copy(x.matrixWorld),o.premultiply(f),a.extractRotation(o),C.halfWidth.set(x.width*.5,0,0),C.halfHeight.set(0,x.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){const C=r.point[p];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(f),p++}else if(x.isHemisphereLight){const C=r.hemi[v];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(f),v++}}}return{setup:l,setupView:c,state:r}}function c0(t,e){const n=new AT(t,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(h){i.push(h)}function a(h){r.push(h)}function l(h){n.setup(i,h)}function c(h){n.setupView(i,h)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function CT(t,e){let n=new WeakMap;function i(s,o=0){const a=n.get(s);let l;return a===void 0?(l=new c0(t,e),n.set(s,[l])):o>=a.length?(l=new c0(t,e),a.push(l)):l=a[o],l}function r(){n=new WeakMap}return{get:i,dispose:r}}class bT extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class RT extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const PT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LT=`uniform sampler2D shadow_pass;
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
}`;function DT(t,e,n){let i=new Md;const r=new ge,s=new ge,o=new Pt,a=new bT({depthPacking:pS}),l=new RT,c={},u=n.maxTextureSize,h={[Vi]:En,[En]:Vi,[dt]:dt},d=new ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:PT,fragmentShader:LT}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new Ht;_.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new we(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=t_;let f=this.type;this.render=function(w,E,P){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;const S=t.getRenderTarget(),M=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),X=t.state;X.setBlending(ki),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const te=f!==Ri&&this.type===Ri,U=f===Ri&&this.type!==Ri;for(let W=0,Y=w.length;W<Y;W++){const ie=w[W],B=ie.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const q=B.getFrameExtents();if(r.multiply(q),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/q.x),r.x=s.x*q.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/q.y),r.y=s.y*q.y,B.mapSize.y=s.y)),B.map===null||te===!0||U===!0){const re=this.type!==Ri?{minFilter:Sn,magFilter:Sn}:{};B.map!==null&&B.map.dispose(),B.map=new Er(r.x,r.y,re),B.map.texture.name=ie.name+".shadowMap",B.camera.updateProjectionMatrix()}t.setRenderTarget(B.map),t.clear();const J=B.getViewportCount();for(let re=0;re<J;re++){const ue=B.getViewport(re);o.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),X.viewport(o),B.updateMatrices(ie,re),i=B.getFrustum(),x(E,P,B.camera,ie,this.type)}B.isPointLightShadow!==!0&&this.type===Ri&&m(B,P),B.needsUpdate=!1}f=this.type,v.needsUpdate=!1,t.setRenderTarget(S,M,F)};function m(w,E){const P=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Er(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(E,null,P,d,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(E,null,P,p,y,null)}function g(w,E,P,S){let M=null;const F=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)M=F;else if(M=P.isPointLight===!0?l:a,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const X=M.uuid,te=E.uuid;let U=c[X];U===void 0&&(U={},c[X]=U);let W=U[te];W===void 0&&(W=M.clone(),U[te]=W,E.addEventListener("dispose",C)),M=W}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Ri?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const X=t.properties.get(M);X.light=P}return M}function x(w,E,P,S,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ri)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const te=e.update(w),U=w.material;if(Array.isArray(U)){const W=te.groups;for(let Y=0,ie=W.length;Y<ie;Y++){const B=W[Y],q=U[B.materialIndex];if(q&&q.visible){const J=g(w,q,S,M);w.onBeforeShadow(t,w,E,P,te,J,B),t.renderBufferDirect(P,null,te,J,w,B),w.onAfterShadow(t,w,E,P,te,J,B)}}}else if(U.visible){const W=g(w,U,S,M);w.onBeforeShadow(t,w,E,P,te,W,null),t.renderBufferDirect(P,null,te,W,w,null),w.onAfterShadow(t,w,E,P,te,W,null)}}const X=w.children;for(let te=0,U=X.length;te<U;te++)x(X[te],E,P,S,M)}function C(w){w.target.removeEventListener("dispose",C);for(const P in c){const S=c[P],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}function NT(t,e,n){const i=n.isWebGL2;function r(){let O=!1;const Me=new Pt;let Ne=null;const me=new Pt(0,0,0,0);return{setMask:function(Ee){Ne!==Ee&&!O&&(t.colorMask(Ee,Ee,Ee,Ee),Ne=Ee)},setLocked:function(Ee){O=Ee},setClear:function(Ee,De,Se,Ze,it){it===!0&&(Ee*=Ze,De*=Ze,Se*=Ze),Me.set(Ee,De,Se,Ze),me.equals(Me)===!1&&(t.clearColor(Ee,De,Se,Ze),me.copy(Me))},reset:function(){O=!1,Ne=null,me.set(-1,0,0,0)}}}function s(){let O=!1,Me=null,Ne=null,me=null;return{setTest:function(Ee){Ee?nt(t.DEPTH_TEST):Be(t.DEPTH_TEST)},setMask:function(Ee){Me!==Ee&&!O&&(t.depthMask(Ee),Me=Ee)},setFunc:function(Ee){if(Ne!==Ee){switch(Ee){case W1:t.depthFunc(t.NEVER);break;case X1:t.depthFunc(t.ALWAYS);break;case j1:t.depthFunc(t.LESS);break;case gc:t.depthFunc(t.LEQUAL);break;case Y1:t.depthFunc(t.EQUAL);break;case q1:t.depthFunc(t.GEQUAL);break;case Z1:t.depthFunc(t.GREATER);break;case K1:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ne=Ee}},setLocked:function(Ee){O=Ee},setClear:function(Ee){me!==Ee&&(t.clearDepth(Ee),me=Ee)},reset:function(){O=!1,Me=null,Ne=null,me=null}}}function o(){let O=!1,Me=null,Ne=null,me=null,Ee=null,De=null,Se=null,Ze=null,it=null;return{setTest:function(Xe){O||(Xe?nt(t.STENCIL_TEST):Be(t.STENCIL_TEST))},setMask:function(Xe){Me!==Xe&&!O&&(t.stencilMask(Xe),Me=Xe)},setFunc:function(Xe,ot,Ke){(Ne!==Xe||me!==ot||Ee!==Ke)&&(t.stencilFunc(Xe,ot,Ke),Ne=Xe,me=ot,Ee=Ke)},setOp:function(Xe,ot,Ke){(De!==Xe||Se!==ot||Ze!==Ke)&&(t.stencilOp(Xe,ot,Ke),De=Xe,Se=ot,Ze=Ke)},setLocked:function(Xe){O=Xe},setClear:function(Xe){it!==Xe&&(t.clearStencil(Xe),it=Xe)},reset:function(){O=!1,Me=null,Ne=null,me=null,Ee=null,De=null,Se=null,Ze=null,it=null}}}const a=new r,l=new s,c=new o,u=new WeakMap,h=new WeakMap;let d={},p={},_=new WeakMap,y=[],v=null,f=!1,m=null,g=null,x=null,C=null,w=null,E=null,P=null,S=new qe(0,0,0),M=0,F=!1,X=null,te=null,U=null,W=null,Y=null;const ie=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const J=t.getParameter(t.VERSION);J.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(J)[1]),B=q>=1):J.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),B=q>=2);let re=null,ue={};const $=t.getParameter(t.SCISSOR_BOX),de=t.getParameter(t.VIEWPORT),be=new Pt().fromArray($),Fe=new Pt().fromArray(de);function Pe(O,Me,Ne,me){const Ee=new Uint8Array(4),De=t.createTexture();t.bindTexture(O,De),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Se=0;Se<Ne;Se++)i&&(O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY)?t.texImage3D(Me,0,t.RGBA,1,1,me,0,t.RGBA,t.UNSIGNED_BYTE,Ee):t.texImage2D(Me+Se,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ee);return De}const Ye={};Ye[t.TEXTURE_2D]=Pe(t.TEXTURE_2D,t.TEXTURE_2D,1),Ye[t.TEXTURE_CUBE_MAP]=Pe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ye[t.TEXTURE_2D_ARRAY]=Pe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ye[t.TEXTURE_3D]=Pe(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),nt(t.DEPTH_TEST),l.setFunc(gc),Re(!1),b(Yp),nt(t.CULL_FACE),ne(ki);function nt(O){d[O]!==!0&&(t.enable(O),d[O]=!0)}function Be(O){d[O]!==!1&&(t.disable(O),d[O]=!1)}function Qe(O,Me){return p[O]!==Me?(t.bindFramebuffer(O,Me),p[O]=Me,i&&(O===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=Me),O===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=Me)),!0):!1}function I(O,Me){let Ne=y,me=!1;if(O)if(Ne=_.get(Me),Ne===void 0&&(Ne=[],_.set(Me,Ne)),O.isWebGLMultipleRenderTargets){const Ee=O.texture;if(Ne.length!==Ee.length||Ne[0]!==t.COLOR_ATTACHMENT0){for(let De=0,Se=Ee.length;De<Se;De++)Ne[De]=t.COLOR_ATTACHMENT0+De;Ne.length=Ee.length,me=!0}}else Ne[0]!==t.COLOR_ATTACHMENT0&&(Ne[0]=t.COLOR_ATTACHMENT0,me=!0);else Ne[0]!==t.BACK&&(Ne[0]=t.BACK,me=!0);me&&(n.isWebGL2?t.drawBuffers(Ne):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ne))}function Ce(O){return v!==O?(t.useProgram(O),v=O,!0):!1}const oe={[kr]:t.FUNC_ADD,[R1]:t.FUNC_SUBTRACT,[P1]:t.FUNC_REVERSE_SUBTRACT};if(i)oe[Kp]=t.MIN,oe[Jp]=t.MAX;else{const O=e.get("EXT_blend_minmax");O!==null&&(oe[Kp]=O.MIN_EXT,oe[Jp]=O.MAX_EXT)}const xe={[L1]:t.ZERO,[D1]:t.ONE,[N1]:t.SRC_COLOR,[rh]:t.SRC_ALPHA,[z1]:t.SRC_ALPHA_SATURATE,[F1]:t.DST_COLOR,[U1]:t.DST_ALPHA,[I1]:t.ONE_MINUS_SRC_COLOR,[sh]:t.ONE_MINUS_SRC_ALPHA,[k1]:t.ONE_MINUS_DST_COLOR,[O1]:t.ONE_MINUS_DST_ALPHA,[B1]:t.CONSTANT_COLOR,[G1]:t.ONE_MINUS_CONSTANT_COLOR,[H1]:t.CONSTANT_ALPHA,[V1]:t.ONE_MINUS_CONSTANT_ALPHA};function ne(O,Me,Ne,me,Ee,De,Se,Ze,it,Xe){if(O===ki){f===!0&&(Be(t.BLEND),f=!1);return}if(f===!1&&(nt(t.BLEND),f=!0),O!==b1){if(O!==m||Xe!==F){if((g!==kr||w!==kr)&&(t.blendEquation(t.FUNC_ADD),g=kr,w=kr),Xe)switch(O){case Js:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ar:t.blendFunc(t.ONE,t.ONE);break;case qp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Zp:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Js:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ar:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case qp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Zp:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,C=null,E=null,P=null,S.set(0,0,0),M=0,m=O,F=Xe}return}Ee=Ee||Me,De=De||Ne,Se=Se||me,(Me!==g||Ee!==w)&&(t.blendEquationSeparate(oe[Me],oe[Ee]),g=Me,w=Ee),(Ne!==x||me!==C||De!==E||Se!==P)&&(t.blendFuncSeparate(xe[Ne],xe[me],xe[De],xe[Se]),x=Ne,C=me,E=De,P=Se),(Ze.equals(S)===!1||it!==M)&&(t.blendColor(Ze.r,Ze.g,Ze.b,it),S.copy(Ze),M=it),m=O,F=!1}function Ge(O,Me){O.side===dt?Be(t.CULL_FACE):nt(t.CULL_FACE);let Ne=O.side===En;Me&&(Ne=!Ne),Re(Ne),O.blending===Js&&O.transparent===!1?ne(ki):ne(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),a.setMask(O.colorWrite);const me=O.stencilWrite;c.setTest(me),me&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),V(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?nt(t.SAMPLE_ALPHA_TO_COVERAGE):Be(t.SAMPLE_ALPHA_TO_COVERAGE)}function Re(O){X!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),X=O)}function b(O){O!==T1?(nt(t.CULL_FACE),O!==te&&(O===Yp?t.cullFace(t.BACK):O===A1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Be(t.CULL_FACE),te=O}function T(O){O!==U&&(B&&t.lineWidth(O),U=O)}function V(O,Me,Ne){O?(nt(t.POLYGON_OFFSET_FILL),(W!==Me||Y!==Ne)&&(t.polygonOffset(Me,Ne),W=Me,Y=Ne)):Be(t.POLYGON_OFFSET_FILL)}function he(O){O?nt(t.SCISSOR_TEST):Be(t.SCISSOR_TEST)}function D(O){O===void 0&&(O=t.TEXTURE0+ie-1),re!==O&&(t.activeTexture(O),re=O)}function k(O,Me,Ne){Ne===void 0&&(re===null?Ne=t.TEXTURE0+ie-1:Ne=re);let me=ue[Ne];me===void 0&&(me={type:void 0,texture:void 0},ue[Ne]=me),(me.type!==O||me.texture!==Me)&&(re!==Ne&&(t.activeTexture(Ne),re=Ne),t.bindTexture(O,Me||Ye[O]),me.type=O,me.texture=Me)}function ee(){const O=ue[re];O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Z(){try{t.compressedTexImage2D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{t.compressedTexImage3D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{t.texSubImage2D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{t.texSubImage3D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{t.texStorage2D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{t.texStorage3D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{t.texImage2D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{t.texImage3D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function R(O){be.equals(O)===!1&&(t.scissor(O.x,O.y,O.z,O.w),be.copy(O))}function se(O){Fe.equals(O)===!1&&(t.viewport(O.x,O.y,O.z,O.w),Fe.copy(O))}function Le(O,Me){let Ne=h.get(Me);Ne===void 0&&(Ne=new WeakMap,h.set(Me,Ne));let me=Ne.get(O);me===void 0&&(me=t.getUniformBlockIndex(Me,O.name),Ne.set(O,me))}function Ue(O,Me){const me=h.get(Me).get(O);u.get(Me)!==me&&(t.uniformBlockBinding(Me,me,O.__bindingPointIndex),u.set(Me,me))}function ye(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},re=null,ue={},p={},_=new WeakMap,y=[],v=null,f=!1,m=null,g=null,x=null,C=null,w=null,E=null,P=null,S=new qe(0,0,0),M=0,F=!1,X=null,te=null,U=null,W=null,Y=null,be.set(0,0,t.canvas.width,t.canvas.height),Fe.set(0,0,t.canvas.width,t.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:nt,disable:Be,bindFramebuffer:Qe,drawBuffers:I,useProgram:Ce,setBlending:ne,setMaterial:Ge,setFlipSided:Re,setCullFace:b,setLineWidth:T,setPolygonOffset:V,setScissorTest:he,activeTexture:D,bindTexture:k,unbindTexture:ee,compressedTexImage2D:Z,compressedTexImage3D:K,texImage2D:ve,texImage3D:pe,updateUBOMapping:Le,uniformBlockBinding:Ue,texStorage2D:le,texStorage3D:_e,texSubImage2D:Q,texSubImage3D:ae,compressedTexSubImage2D:z,compressedTexSubImage3D:ce,scissor:R,viewport:se,reset:ye}}function IT(t,e,n,i,r,s,o){const a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,T){return p?new OffscreenCanvas(b,T):Ma("canvas")}function y(b,T,V,he){let D=1;if((b.width>he||b.height>he)&&(D=he/Math.max(b.width,b.height)),D<1||T===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){const k=T?Sc:Math.floor,ee=k(D*b.width),Z=k(D*b.height);h===void 0&&(h=_(ee,Z));const K=V?_(ee,Z):h;return K.width=ee,K.height=Z,K.getContext("2d").drawImage(b,0,0,ee,Z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+ee+"x"+Z+")."),K}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function v(b){return hh(b.width)&&hh(b.height)}function f(b){return a?!1:b.wrapS!==li||b.wrapT!==li||b.minFilter!==Sn&&b.minFilter!==bn}function m(b,T){return b.generateMipmaps&&T&&b.minFilter!==Sn&&b.minFilter!==bn}function g(b){t.generateMipmap(b)}function x(b,T,V,he,D=!1){if(a===!1)return T;if(b!==null){if(t[b]!==void 0)return t[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let k=T;if(T===t.RED&&(V===t.FLOAT&&(k=t.R32F),V===t.HALF_FLOAT&&(k=t.R16F),V===t.UNSIGNED_BYTE&&(k=t.R8)),T===t.RED_INTEGER&&(V===t.UNSIGNED_BYTE&&(k=t.R8UI),V===t.UNSIGNED_SHORT&&(k=t.R16UI),V===t.UNSIGNED_INT&&(k=t.R32UI),V===t.BYTE&&(k=t.R8I),V===t.SHORT&&(k=t.R16I),V===t.INT&&(k=t.R32I)),T===t.RG&&(V===t.FLOAT&&(k=t.RG32F),V===t.HALF_FLOAT&&(k=t.RG16F),V===t.UNSIGNED_BYTE&&(k=t.RG8)),T===t.RGBA){const ee=D?vc:St.getTransfer(he);V===t.FLOAT&&(k=t.RGBA32F),V===t.HALF_FLOAT&&(k=t.RGBA16F),V===t.UNSIGNED_BYTE&&(k=ee===At?t.SRGB8_ALPHA8:t.RGBA8),V===t.UNSIGNED_SHORT_4_4_4_4&&(k=t.RGBA4),V===t.UNSIGNED_SHORT_5_5_5_1&&(k=t.RGB5_A1)}return(k===t.R16F||k===t.R32F||k===t.RG16F||k===t.RG32F||k===t.RGBA16F||k===t.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function C(b,T,V){return m(b,V)===!0||b.isFramebufferTexture&&b.minFilter!==Sn&&b.minFilter!==bn?Math.log2(Math.max(T.width,T.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?T.mipmaps.length:1}function w(b){return b===Sn||b===Qp||b===Ru?t.NEAREST:t.LINEAR}function E(b){const T=b.target;T.removeEventListener("dispose",E),S(T),T.isVideoTexture&&u.delete(T)}function P(b){const T=b.target;T.removeEventListener("dispose",P),F(T)}function S(b){const T=i.get(b);if(T.__webglInit===void 0)return;const V=b.source,he=d.get(V);if(he){const D=he[T.__cacheKey];D.usedTimes--,D.usedTimes===0&&M(b),Object.keys(he).length===0&&d.delete(V)}i.remove(b)}function M(b){const T=i.get(b);t.deleteTexture(T.__webglTexture);const V=b.source,he=d.get(V);delete he[T.__cacheKey],o.memory.textures--}function F(b){const T=b.texture,V=i.get(b),he=i.get(T);if(he.__webglTexture!==void 0&&(t.deleteTexture(he.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(V.__webglFramebuffer[D]))for(let k=0;k<V.__webglFramebuffer[D].length;k++)t.deleteFramebuffer(V.__webglFramebuffer[D][k]);else t.deleteFramebuffer(V.__webglFramebuffer[D]);V.__webglDepthbuffer&&t.deleteRenderbuffer(V.__webglDepthbuffer[D])}else{if(Array.isArray(V.__webglFramebuffer))for(let D=0;D<V.__webglFramebuffer.length;D++)t.deleteFramebuffer(V.__webglFramebuffer[D]);else t.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&t.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&t.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let D=0;D<V.__webglColorRenderbuffer.length;D++)V.__webglColorRenderbuffer[D]&&t.deleteRenderbuffer(V.__webglColorRenderbuffer[D]);V.__webglDepthRenderbuffer&&t.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let D=0,k=T.length;D<k;D++){const ee=i.get(T[D]);ee.__webglTexture&&(t.deleteTexture(ee.__webglTexture),o.memory.textures--),i.remove(T[D])}i.remove(T),i.remove(b)}let X=0;function te(){X=0}function U(){const b=X;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),X+=1,b}function W(b){const T=[];return T.push(b.wrapS),T.push(b.wrapT),T.push(b.wrapR||0),T.push(b.magFilter),T.push(b.minFilter),T.push(b.anisotropy),T.push(b.internalFormat),T.push(b.format),T.push(b.type),T.push(b.generateMipmaps),T.push(b.premultiplyAlpha),T.push(b.flipY),T.push(b.unpackAlignment),T.push(b.colorSpace),T.join()}function Y(b,T){const V=i.get(b);if(b.isVideoTexture&&Ge(b),b.isRenderTargetTexture===!1&&b.version>0&&V.__version!==b.version){const he=b.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{be(V,b,T);return}}n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+T)}function ie(b,T){const V=i.get(b);if(b.version>0&&V.__version!==b.version){be(V,b,T);return}n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+T)}function B(b,T){const V=i.get(b);if(b.version>0&&V.__version!==b.version){be(V,b,T);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+T)}function q(b,T){const V=i.get(b);if(b.version>0&&V.__version!==b.version){Fe(V,b,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+T)}const J={[lh]:t.REPEAT,[li]:t.CLAMP_TO_EDGE,[ch]:t.MIRRORED_REPEAT},re={[Sn]:t.NEAREST,[Qp]:t.NEAREST_MIPMAP_NEAREST,[Ru]:t.NEAREST_MIPMAP_LINEAR,[bn]:t.LINEAR,[rS]:t.LINEAR_MIPMAP_NEAREST,[lo]:t.LINEAR_MIPMAP_LINEAR},ue={[gS]:t.NEVER,[MS]:t.ALWAYS,[vS]:t.LESS,[d_]:t.LEQUAL,[_S]:t.EQUAL,[SS]:t.GEQUAL,[yS]:t.GREATER,[xS]:t.NOTEQUAL};function $(b,T,V){if(V?(t.texParameteri(b,t.TEXTURE_WRAP_S,J[T.wrapS]),t.texParameteri(b,t.TEXTURE_WRAP_T,J[T.wrapT]),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,J[T.wrapR]),t.texParameteri(b,t.TEXTURE_MAG_FILTER,re[T.magFilter]),t.texParameteri(b,t.TEXTURE_MIN_FILTER,re[T.minFilter])):(t.texParameteri(b,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(b,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(T.wrapS!==li||T.wrapT!==li)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(b,t.TEXTURE_MAG_FILTER,w(T.magFilter)),t.texParameteri(b,t.TEXTURE_MIN_FILTER,w(T.minFilter)),T.minFilter!==Sn&&T.minFilter!==bn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(t.texParameteri(b,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(b,t.TEXTURE_COMPARE_FUNC,ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const he=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===Sn||T.minFilter!==Ru&&T.minFilter!==lo||T.type===cr&&e.has("OES_texture_float_linear")===!1||a===!1&&T.type===co&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(t.texParameterf(b,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function de(b,T){let V=!1;b.__webglInit===void 0&&(b.__webglInit=!0,T.addEventListener("dispose",E));const he=T.source;let D=d.get(he);D===void 0&&(D={},d.set(he,D));const k=W(T);if(k!==b.__cacheKey){D[k]===void 0&&(D[k]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,V=!0),D[k].usedTimes++;const ee=D[b.__cacheKey];ee!==void 0&&(D[b.__cacheKey].usedTimes--,ee.usedTimes===0&&M(T)),b.__cacheKey=k,b.__webglTexture=D[k].texture}return V}function be(b,T,V){let he=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=t.TEXTURE_3D);const D=de(b,T),k=T.source;n.bindTexture(he,b.__webglTexture,t.TEXTURE0+V);const ee=i.get(k);if(k.version!==ee.__version||D===!0){n.activeTexture(t.TEXTURE0+V);const Z=St.getPrimaries(St.workingColorSpace),K=T.colorSpace===Kn?null:St.getPrimaries(T.colorSpace),Q=T.colorSpace===Kn||Z===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ae=f(T)&&v(T.image)===!1;let z=y(T.image,ae,!1,r.maxTextureSize);z=Re(T,z);const ce=v(z)||a,le=s.convert(T.format,T.colorSpace);let _e=s.convert(T.type),ve=x(T.internalFormat,le,_e,T.colorSpace,T.isVideoTexture);$(he,T,ce);let pe;const R=T.mipmaps,se=a&&T.isVideoTexture!==!0&&ve!==u_,Le=ee.__version===void 0||D===!0,Ue=C(T,z,ce);if(T.isDepthTexture)ve=t.DEPTH_COMPONENT,a?T.type===cr?ve=t.DEPTH_COMPONENT32F:T.type===lr?ve=t.DEPTH_COMPONENT24:T.type===Xr?ve=t.DEPTH24_STENCIL8:ve=t.DEPTH_COMPONENT16:T.type===cr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===jr&&ve===t.DEPTH_COMPONENT&&T.type!==_d&&T.type!==lr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=lr,_e=s.convert(T.type)),T.format===uo&&ve===t.DEPTH_COMPONENT&&(ve=t.DEPTH_STENCIL,T.type!==Xr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Xr,_e=s.convert(T.type))),Le&&(se?n.texStorage2D(t.TEXTURE_2D,1,ve,z.width,z.height):n.texImage2D(t.TEXTURE_2D,0,ve,z.width,z.height,0,le,_e,null));else if(T.isDataTexture)if(R.length>0&&ce){se&&Le&&n.texStorage2D(t.TEXTURE_2D,Ue,ve,R[0].width,R[0].height);for(let ye=0,O=R.length;ye<O;ye++)pe=R[ye],se?n.texSubImage2D(t.TEXTURE_2D,ye,0,0,pe.width,pe.height,le,_e,pe.data):n.texImage2D(t.TEXTURE_2D,ye,ve,pe.width,pe.height,0,le,_e,pe.data);T.generateMipmaps=!1}else se?(Le&&n.texStorage2D(t.TEXTURE_2D,Ue,ve,z.width,z.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,z.width,z.height,le,_e,z.data)):n.texImage2D(t.TEXTURE_2D,0,ve,z.width,z.height,0,le,_e,z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){se&&Le&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ue,ve,R[0].width,R[0].height,z.depth);for(let ye=0,O=R.length;ye<O;ye++)pe=R[ye],T.format!==ci?le!==null?se?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ye,0,0,0,pe.width,pe.height,z.depth,le,pe.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ye,ve,pe.width,pe.height,z.depth,0,pe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?n.texSubImage3D(t.TEXTURE_2D_ARRAY,ye,0,0,0,pe.width,pe.height,z.depth,le,_e,pe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ye,ve,pe.width,pe.height,z.depth,0,le,_e,pe.data)}else{se&&Le&&n.texStorage2D(t.TEXTURE_2D,Ue,ve,R[0].width,R[0].height);for(let ye=0,O=R.length;ye<O;ye++)pe=R[ye],T.format!==ci?le!==null?se?n.compressedTexSubImage2D(t.TEXTURE_2D,ye,0,0,pe.width,pe.height,le,pe.data):n.compressedTexImage2D(t.TEXTURE_2D,ye,ve,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?n.texSubImage2D(t.TEXTURE_2D,ye,0,0,pe.width,pe.height,le,_e,pe.data):n.texImage2D(t.TEXTURE_2D,ye,ve,pe.width,pe.height,0,le,_e,pe.data)}else if(T.isDataArrayTexture)se?(Le&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ue,ve,z.width,z.height,z.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,le,_e,z.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,ve,z.width,z.height,z.depth,0,le,_e,z.data);else if(T.isData3DTexture)se?(Le&&n.texStorage3D(t.TEXTURE_3D,Ue,ve,z.width,z.height,z.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,le,_e,z.data)):n.texImage3D(t.TEXTURE_3D,0,ve,z.width,z.height,z.depth,0,le,_e,z.data);else if(T.isFramebufferTexture){if(Le)if(se)n.texStorage2D(t.TEXTURE_2D,Ue,ve,z.width,z.height);else{let ye=z.width,O=z.height;for(let Me=0;Me<Ue;Me++)n.texImage2D(t.TEXTURE_2D,Me,ve,ye,O,0,le,_e,null),ye>>=1,O>>=1}}else if(R.length>0&&ce){se&&Le&&n.texStorage2D(t.TEXTURE_2D,Ue,ve,R[0].width,R[0].height);for(let ye=0,O=R.length;ye<O;ye++)pe=R[ye],se?n.texSubImage2D(t.TEXTURE_2D,ye,0,0,le,_e,pe):n.texImage2D(t.TEXTURE_2D,ye,ve,le,_e,pe);T.generateMipmaps=!1}else se?(Le&&n.texStorage2D(t.TEXTURE_2D,Ue,ve,z.width,z.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,le,_e,z)):n.texImage2D(t.TEXTURE_2D,0,ve,le,_e,z);m(T,ce)&&g(he),ee.__version=k.version,T.onUpdate&&T.onUpdate(T)}b.__version=T.version}function Fe(b,T,V){if(T.image.length!==6)return;const he=de(b,T),D=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,b.__webglTexture,t.TEXTURE0+V);const k=i.get(D);if(D.version!==k.__version||he===!0){n.activeTexture(t.TEXTURE0+V);const ee=St.getPrimaries(St.workingColorSpace),Z=T.colorSpace===Kn?null:St.getPrimaries(T.colorSpace),K=T.colorSpace===Kn||ee===Z?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const Q=T.isCompressedTexture||T.image[0].isCompressedTexture,ae=T.image[0]&&T.image[0].isDataTexture,z=[];for(let ye=0;ye<6;ye++)!Q&&!ae?z[ye]=y(T.image[ye],!1,!0,r.maxCubemapSize):z[ye]=ae?T.image[ye].image:T.image[ye],z[ye]=Re(T,z[ye]);const ce=z[0],le=v(ce)||a,_e=s.convert(T.format,T.colorSpace),ve=s.convert(T.type),pe=x(T.internalFormat,_e,ve,T.colorSpace),R=a&&T.isVideoTexture!==!0,se=k.__version===void 0||he===!0;let Le=C(T,ce,le);$(t.TEXTURE_CUBE_MAP,T,le);let Ue;if(Q){R&&se&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Le,pe,ce.width,ce.height);for(let ye=0;ye<6;ye++){Ue=z[ye].mipmaps;for(let O=0;O<Ue.length;O++){const Me=Ue[O];T.format!==ci?_e!==null?R?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,O,0,0,Me.width,Me.height,_e,Me.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,O,pe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,O,0,0,Me.width,Me.height,_e,ve,Me.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,O,pe,Me.width,Me.height,0,_e,ve,Me.data)}}}else{Ue=T.mipmaps,R&&se&&(Ue.length>0&&Le++,n.texStorage2D(t.TEXTURE_CUBE_MAP,Le,pe,z[0].width,z[0].height));for(let ye=0;ye<6;ye++)if(ae){R?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,z[ye].width,z[ye].height,_e,ve,z[ye].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,pe,z[ye].width,z[ye].height,0,_e,ve,z[ye].data);for(let O=0;O<Ue.length;O++){const Ne=Ue[O].image[ye].image;R?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,O+1,0,0,Ne.width,Ne.height,_e,ve,Ne.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,O+1,pe,Ne.width,Ne.height,0,_e,ve,Ne.data)}}else{R?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,_e,ve,z[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,pe,_e,ve,z[ye]);for(let O=0;O<Ue.length;O++){const Me=Ue[O];R?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,O+1,0,0,_e,ve,Me.image[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,O+1,pe,_e,ve,Me.image[ye])}}}m(T,le)&&g(t.TEXTURE_CUBE_MAP),k.__version=D.version,T.onUpdate&&T.onUpdate(T)}b.__version=T.version}function Pe(b,T,V,he,D,k){const ee=s.convert(V.format,V.colorSpace),Z=s.convert(V.type),K=x(V.internalFormat,ee,Z,V.colorSpace);if(!i.get(T).__hasExternalTextures){const ae=Math.max(1,T.width>>k),z=Math.max(1,T.height>>k);D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?n.texImage3D(D,k,K,ae,z,T.depth,0,ee,Z,null):n.texImage2D(D,k,K,ae,z,0,ee,Z,null)}n.bindFramebuffer(t.FRAMEBUFFER,b),ne(T)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,he,D,i.get(V).__webglTexture,0,xe(T)):(D===t.TEXTURE_2D||D>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,he,D,i.get(V).__webglTexture,k),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ye(b,T,V){if(t.bindRenderbuffer(t.RENDERBUFFER,b),T.depthBuffer&&!T.stencilBuffer){let he=a===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(V||ne(T)){const D=T.depthTexture;D&&D.isDepthTexture&&(D.type===cr?he=t.DEPTH_COMPONENT32F:D.type===lr&&(he=t.DEPTH_COMPONENT24));const k=xe(T);ne(T)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,k,he,T.width,T.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,k,he,T.width,T.height)}else t.renderbufferStorage(t.RENDERBUFFER,he,T.width,T.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,b)}else if(T.depthBuffer&&T.stencilBuffer){const he=xe(T);V&&ne(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,he,t.DEPTH24_STENCIL8,T.width,T.height):ne(T)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,he,t.DEPTH24_STENCIL8,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,b)}else{const he=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let D=0;D<he.length;D++){const k=he[D],ee=s.convert(k.format,k.colorSpace),Z=s.convert(k.type),K=x(k.internalFormat,ee,Z,k.colorSpace),Q=xe(T);V&&ne(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,K,T.width,T.height):ne(T)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Q,K,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,K,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function nt(b,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,b),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Y(T.depthTexture,0);const he=i.get(T.depthTexture).__webglTexture,D=xe(T);if(T.depthTexture.format===jr)ne(T)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,he,0,D):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,he,0);else if(T.depthTexture.format===uo)ne(T)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,he,0,D):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Be(b){const T=i.get(b),V=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");nt(T.__webglFramebuffer,b)}else if(V){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]=t.createRenderbuffer(),Ye(T.__webglDepthbuffer[he],b,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=t.createRenderbuffer(),Ye(T.__webglDepthbuffer,b,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Qe(b,T,V){const he=i.get(b);T!==void 0&&Pe(he.__webglFramebuffer,b,b.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),V!==void 0&&Be(b)}function I(b){const T=b.texture,V=i.get(b),he=i.get(T);b.addEventListener("dispose",P),b.isWebGLMultipleRenderTargets!==!0&&(he.__webglTexture===void 0&&(he.__webglTexture=t.createTexture()),he.__version=T.version,o.memory.textures++);const D=b.isWebGLCubeRenderTarget===!0,k=b.isWebGLMultipleRenderTargets===!0,ee=v(b)||a;if(D){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(a&&T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let K=0;K<T.mipmaps.length;K++)V.__webglFramebuffer[Z][K]=t.createFramebuffer()}else V.__webglFramebuffer[Z]=t.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)V.__webglFramebuffer[Z]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(k)if(r.drawBuffers){const Z=b.texture;for(let K=0,Q=Z.length;K<Q;K++){const ae=i.get(Z[K]);ae.__webglTexture===void 0&&(ae.__webglTexture=t.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&ne(b)===!1){const Z=k?T:[T];V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<Z.length;K++){const Q=Z[K];V.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[K]);const ae=s.convert(Q.format,Q.colorSpace),z=s.convert(Q.type),ce=x(Q.internalFormat,ae,z,Q.colorSpace,b.isXRRenderTarget===!0),le=xe(b);t.renderbufferStorageMultisample(t.RENDERBUFFER,le,ce,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,V.__webglColorRenderbuffer[K])}t.bindRenderbuffer(t.RENDERBUFFER,null),b.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),Ye(V.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(D){n.bindTexture(t.TEXTURE_CUBE_MAP,he.__webglTexture),$(t.TEXTURE_CUBE_MAP,T,ee);for(let Z=0;Z<6;Z++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Pe(V.__webglFramebuffer[Z][K],b,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else Pe(V.__webglFramebuffer[Z],b,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);m(T,ee)&&g(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(k){const Z=b.texture;for(let K=0,Q=Z.length;K<Q;K++){const ae=Z[K],z=i.get(ae);n.bindTexture(t.TEXTURE_2D,z.__webglTexture),$(t.TEXTURE_2D,ae,ee),Pe(V.__webglFramebuffer,b,ae,t.COLOR_ATTACHMENT0+K,t.TEXTURE_2D,0),m(ae,ee)&&g(t.TEXTURE_2D)}n.unbindTexture()}else{let Z=t.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?Z=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(Z,he.__webglTexture),$(Z,T,ee),a&&T.mipmaps&&T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Pe(V.__webglFramebuffer[K],b,T,t.COLOR_ATTACHMENT0,Z,K);else Pe(V.__webglFramebuffer,b,T,t.COLOR_ATTACHMENT0,Z,0);m(T,ee)&&g(Z),n.unbindTexture()}b.depthBuffer&&Be(b)}function Ce(b){const T=v(b)||a,V=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let he=0,D=V.length;he<D;he++){const k=V[he];if(m(k,T)){const ee=b.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,Z=i.get(k).__webglTexture;n.bindTexture(ee,Z),g(ee),n.unbindTexture()}}}function oe(b){if(a&&b.samples>0&&ne(b)===!1){const T=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],V=b.width,he=b.height;let D=t.COLOR_BUFFER_BIT;const k=[],ee=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Z=i.get(b),K=b.isWebGLMultipleRenderTargets===!0;if(K)for(let Q=0;Q<T.length;Q++)n.bindFramebuffer(t.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Z.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let Q=0;Q<T.length;Q++){k.push(t.COLOR_ATTACHMENT0+Q),b.depthBuffer&&k.push(ee);const ae=Z.__ignoreDepthValues!==void 0?Z.__ignoreDepthValues:!1;if(ae===!1&&(b.depthBuffer&&(D|=t.DEPTH_BUFFER_BIT),b.stencilBuffer&&(D|=t.STENCIL_BUFFER_BIT)),K&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Z.__webglColorRenderbuffer[Q]),ae===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[ee]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[ee])),K){const z=i.get(T[Q]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,z,0)}t.blitFramebuffer(0,0,V,he,0,0,V,he,D,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,k)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let Q=0;Q<T.length;Q++){n.bindFramebuffer(t.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,Z.__webglColorRenderbuffer[Q]);const ae=i.get(T[Q]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Z.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.TEXTURE_2D,ae,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}}function xe(b){return Math.min(r.maxSamples,b.samples)}function ne(b){const T=i.get(b);return a&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ge(b){const T=o.render.frame;u.get(b)!==T&&(u.set(b,T),b.update())}function Re(b,T){const V=b.colorSpace,he=b.format,D=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===fh||V!==Wi&&V!==Kn&&(St.getTransfer(V)===At?a===!1?e.has("EXT_sRGB")===!0&&he===ci?(b.format=fh,b.minFilter=bn,b.generateMipmaps=!1):T=m_.sRGBToLinear(T):(he!==ci||D!==xr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}this.allocateTextureUnit=U,this.resetTextureUnits=te,this.setTexture2D=Y,this.setTexture2DArray=ie,this.setTexture3D=B,this.setTextureCube=q,this.rebindTextures=Qe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ne}function UT(t,e,n){const i=n.isWebGL2;function r(s,o=Kn){let a;const l=St.getTransfer(o);if(s===xr)return t.UNSIGNED_BYTE;if(s===s_)return t.UNSIGNED_SHORT_4_4_4_4;if(s===o_)return t.UNSIGNED_SHORT_5_5_5_1;if(s===sS)return t.BYTE;if(s===oS)return t.SHORT;if(s===_d)return t.UNSIGNED_SHORT;if(s===r_)return t.INT;if(s===lr)return t.UNSIGNED_INT;if(s===cr)return t.FLOAT;if(s===co)return i?t.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===aS)return t.ALPHA;if(s===ci)return t.RGBA;if(s===lS)return t.LUMINANCE;if(s===cS)return t.LUMINANCE_ALPHA;if(s===jr)return t.DEPTH_COMPONENT;if(s===uo)return t.DEPTH_STENCIL;if(s===fh)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===uS)return t.RED;if(s===a_)return t.RED_INTEGER;if(s===fS)return t.RG;if(s===l_)return t.RG_INTEGER;if(s===c_)return t.RGBA_INTEGER;if(s===Pu||s===Lu||s===Du||s===Nu)if(l===At)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Pu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Lu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Du)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Nu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Pu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Lu)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Du)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Nu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===$p||s===em||s===tm||s===nm)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===$p)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===em)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===tm)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===nm)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===u_)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===im||s===rm)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===im)return l===At?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===rm)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===sm||s===om||s===am||s===lm||s===cm||s===um||s===fm||s===hm||s===dm||s===pm||s===mm||s===gm||s===vm||s===_m)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===sm)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===om)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===am)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===lm)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===cm)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===um)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===fm)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===hm)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===dm)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===pm)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===mm)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===gm)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===vm)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===_m)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Iu||s===ym||s===xm)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Iu)return l===At?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===ym)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===xm)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===hS||s===Sm||s===Mm||s===Em)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Iu)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Sm)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Mm)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Em)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Xr?i?t.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):t[s]!==void 0?t[s]:null}return{convert:r}}class OT extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ke extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const FT={type:"move"};class rf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const v=n.getJointPose(y,i),f=this._getHandJoint(c,y);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(FT)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class kT extends ns{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,_=null;const y=n.getContextAttributes();let v=null,f=null;const m=[],g=[],x=new ge;let C=null;const w=new Rn;w.layers.enable(1),w.viewport=new Pt;const E=new Rn;E.layers.enable(2),E.viewport=new Pt;const P=[w,E],S=new OT;S.layers.enable(1),S.layers.enable(2);let M=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let de=m[$];return de===void 0&&(de=new rf,m[$]=de),de.getTargetRaySpace()},this.getControllerGrip=function($){let de=m[$];return de===void 0&&(de=new rf,m[$]=de),de.getGripSpace()},this.getHand=function($){let de=m[$];return de===void 0&&(de=new rf,m[$]=de),de.getHandSpace()};function X($){const de=g.indexOf($.inputSource);if(de===-1)return;const be=m[de];be!==void 0&&(be.update($.inputSource,$.frame,c||o),be.dispatchEvent({type:$.type,data:$.inputSource}))}function te(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",te),r.removeEventListener("inputsourceschange",U);for(let $=0;$<m.length;$++){const de=g[$];de!==null&&(g[$]=null,m[$].disconnect(de))}M=null,F=null,e.setRenderTarget(v),p=null,d=null,h=null,r=null,f=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",te),r.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await n.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(x),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const de={antialias:r.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new Er(p.framebufferWidth,p.framebufferHeight,{format:ci,type:xr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let de=null,be=null,Fe=null;y.depth&&(Fe=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=y.stencil?uo:jr,be=y.stencil?Xr:lr);const Pe={colorFormat:n.RGBA8,depthFormat:Fe,scaleFactor:s};h=new XRWebGLBinding(r,n),d=h.createProjectionLayer(Pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),f=new Er(d.textureWidth,d.textureHeight,{format:ci,type:xr,depthTexture:new A_(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});const Ye=e.properties.get(f);Ye.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ue.setContext(r),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function U($){for(let de=0;de<$.removed.length;de++){const be=$.removed[de],Fe=g.indexOf(be);Fe>=0&&(g[Fe]=null,m[Fe].disconnect(be))}for(let de=0;de<$.added.length;de++){const be=$.added[de];let Fe=g.indexOf(be);if(Fe===-1){for(let Ye=0;Ye<m.length;Ye++)if(Ye>=g.length){g.push(be),Fe=Ye;break}else if(g[Ye]===null){g[Ye]=be,Fe=Ye;break}if(Fe===-1)break}const Pe=m[Fe];Pe&&Pe.connect(be)}}const W=new L,Y=new L;function ie($,de,be){W.setFromMatrixPosition(de.matrixWorld),Y.setFromMatrixPosition(be.matrixWorld);const Fe=W.distanceTo(Y),Pe=de.projectionMatrix.elements,Ye=be.projectionMatrix.elements,nt=Pe[14]/(Pe[10]-1),Be=Pe[14]/(Pe[10]+1),Qe=(Pe[9]+1)/Pe[5],I=(Pe[9]-1)/Pe[5],Ce=(Pe[8]-1)/Pe[0],oe=(Ye[8]+1)/Ye[0],xe=nt*Ce,ne=nt*oe,Ge=Fe/(-Ce+oe),Re=Ge*-Ce;de.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Re),$.translateZ(Ge),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();const b=nt+Ge,T=Be+Ge,V=xe-Re,he=ne+(Fe-Re),D=Qe*Be/T*b,k=I*Be/T*b;$.projectionMatrix.makePerspective(V,he,D,k,b,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function B($,de){de===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(de.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;S.near=E.near=w.near=$.near,S.far=E.far=w.far=$.far,(M!==S.near||F!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),M=S.near,F=S.far);const de=$.parent,be=S.cameras;B(S,de);for(let Fe=0;Fe<be.length;Fe++)B(be[Fe],de);be.length===2?ie(S,w,E):S.projectionMatrix.copy(w.projectionMatrix),q($,S,de)};function q($,de,be){be===null?$.matrix.copy(de.matrixWorld):($.matrix.copy(be.matrixWorld),$.matrix.invert(),$.matrix.multiply(de.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(de.projectionMatrix),$.projectionMatrixInverse.copy(de.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Sa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)};let J=null;function re($,de){if(u=de.getViewerPose(c||o),_=de,u!==null){const be=u.views;p!==null&&(e.setRenderTargetFramebuffer(f,p.framebuffer),e.setRenderTarget(f));let Fe=!1;be.length!==S.cameras.length&&(S.cameras.length=0,Fe=!0);for(let Pe=0;Pe<be.length;Pe++){const Ye=be[Pe];let nt=null;if(p!==null)nt=p.getViewport(Ye);else{const Qe=h.getViewSubImage(d,Ye);nt=Qe.viewport,Pe===0&&(e.setRenderTargetTextures(f,Qe.colorTexture,d.ignoreDepthValues?void 0:Qe.depthStencilTexture),e.setRenderTarget(f))}let Be=P[Pe];Be===void 0&&(Be=new Rn,Be.layers.enable(Pe),Be.viewport=new Pt,P[Pe]=Be),Be.matrix.fromArray(Ye.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ye.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(nt.x,nt.y,nt.width,nt.height),Pe===0&&(S.matrix.copy(Be.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Fe===!0&&S.cameras.push(Be)}}for(let be=0;be<m.length;be++){const Fe=g[be],Pe=m[be];Fe!==null&&Pe!==void 0&&Pe.update(Fe,de,c||o)}J&&J($,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),_=null}const ue=new T_;ue.setAnimationLoop(re),this.setAnimationLoop=function($){J=$},this.dispose=function(){}}}function zT(t,e){function n(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,S_(t)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,m,g,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(v,f):f.isMeshToonMaterial?(s(v,f),h(v,f)):f.isMeshPhongMaterial?(s(v,f),u(v,f)):f.isMeshStandardMaterial?(s(v,f),d(v,f),f.isMeshPhysicalMaterial&&p(v,f,x)):f.isMeshMatcapMaterial?(s(v,f),_(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),y(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&a(v,f)):f.isPointsMaterial?l(v,f,m,g):f.isSpriteMaterial?c(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,n(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===En&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,n(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===En&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,n(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,n(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const m=e.get(f).envMap;if(m&&(v.envMap.value=m,v.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap){v.lightMap.value=f.lightMap;const g=t._useLegacyLights===!0?Math.PI:1;v.lightMapIntensity.value=f.lightMapIntensity*g,n(f.lightMap,v.lightMapTransform)}f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform))}function a(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,m,g){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*m,v.scale.value=g*.5,f.map&&(v.map.value=f.map,n(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function h(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,v.roughnessMapTransform)),e.get(f).envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function p(v,f,m){v.ior.value=f.ior,f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===En&&v.clearcoatNormalScale.value.negate())),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,f){f.matcap&&(v.matcap.value=f.matcap)}function y(v,f){const m=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function BT(t,e,n,i){let r={},s={},o=[];const a=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(m,g){const x=g.program;i.uniformBlockBinding(m,x)}function c(m,g){let x=r[m.id];x===void 0&&(_(m),x=u(m),r[m.id]=x,m.addEventListener("dispose",v));const C=g.program;i.updateUBOMapping(m,C);const w=e.render.frame;s[m.id]!==w&&(d(m),s[m.id]=w)}function u(m){const g=h();m.__bindingPointIndex=g;const x=t.createBuffer(),C=m.__size,w=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,C,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,g,x),x}function h(){for(let m=0;m<a;m++)if(o.indexOf(m)===-1)return o.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(m){const g=r[m.id],x=m.uniforms,C=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,g);for(let w=0,E=x.length;w<E;w++){const P=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,M=P.length;S<M;S++){const F=P[S];if(p(F,w,S,C)===!0){const X=F.__offset,te=Array.isArray(F.value)?F.value:[F.value];let U=0;for(let W=0;W<te.length;W++){const Y=te[W],ie=y(Y);typeof Y=="number"||typeof Y=="boolean"?(F.__data[0]=Y,t.bufferSubData(t.UNIFORM_BUFFER,X+U,F.__data)):Y.isMatrix3?(F.__data[0]=Y.elements[0],F.__data[1]=Y.elements[1],F.__data[2]=Y.elements[2],F.__data[3]=0,F.__data[4]=Y.elements[3],F.__data[5]=Y.elements[4],F.__data[6]=Y.elements[5],F.__data[7]=0,F.__data[8]=Y.elements[6],F.__data[9]=Y.elements[7],F.__data[10]=Y.elements[8],F.__data[11]=0):(Y.toArray(F.__data,U),U+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,X,F.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(m,g,x,C){const w=m.value,E=g+"_"+x;if(C[E]===void 0)return typeof w=="number"||typeof w=="boolean"?C[E]=w:C[E]=w.clone(),!0;{const P=C[E];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return C[E]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function _(m){const g=m.uniforms;let x=0;const C=16;for(let E=0,P=g.length;E<P;E++){const S=Array.isArray(g[E])?g[E]:[g[E]];for(let M=0,F=S.length;M<F;M++){const X=S[M],te=Array.isArray(X.value)?X.value:[X.value];for(let U=0,W=te.length;U<W;U++){const Y=te[U],ie=y(Y),B=x%C;B!==0&&C-B<ie.boundary&&(x+=C-B),X.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=x,x+=ie.storage}}}const w=x%C;return w>0&&(x+=C-w),m.__size=x,m.__cache={},this}function y(m){const g={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(g.boundary=4,g.storage=4):m.isVector2?(g.boundary=8,g.storage=8):m.isVector3||m.isColor?(g.boundary=16,g.storage=12):m.isVector4?(g.boundary=16,g.storage=16):m.isMatrix3?(g.boundary=48,g.storage=48):m.isMatrix4?(g.boundary=64,g.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),g}function v(m){const g=m.target;g.removeEventListener("dispose",v);const x=o.indexOf(g.__bindingPointIndex);o.splice(x,1),t.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function f(){for(const m in r)t.deleteBuffer(r[m]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}class Td{constructor(e={}){const{canvas:n=FS(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;const p=new Uint32Array(4),_=new Int32Array(4);let y=null,v=null;const f=[],m=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this._useLegacyLights=!1,this.toneMapping=yr,this.toneMappingExposure=1;const g=this;let x=!1,C=0,w=0,E=null,P=-1,S=null;const M=new Pt,F=new Pt;let X=null;const te=new qe(0);let U=0,W=n.width,Y=n.height,ie=1,B=null,q=null;const J=new Pt(0,0,W,Y),re=new Pt(0,0,W,Y);let ue=!1;const $=new Md;let de=!1,be=!1,Fe=null;const Pe=new Mt,Ye=new ge,nt=new L,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Qe(){return E===null?ie:1}let I=i;function Ce(A,H){for(let N=0;N<A.length;N++){const G=A[N],j=n.getContext(G,H);if(j!==null)return j}return null}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${gd}`),n.addEventListener("webglcontextlost",ye,!1),n.addEventListener("webglcontextrestored",O,!1),n.addEventListener("webglcontextcreationerror",Me,!1),I===null){const H=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&H.shift(),I=Ce(H,A),I===null)throw Ce(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let oe,xe,ne,Ge,Re,b,T,V,he,D,k,ee,Z,K,Q,ae,z,ce,le,_e,ve,pe,R,se;function Le(){oe=new Kw(I),xe=new Ww(I,oe,e),oe.init(xe),pe=new UT(I,oe,xe),ne=new NT(I,oe,xe),Ge=new $w(I),Re=new yT,b=new IT(I,oe,ne,Re,xe,pe,Ge),T=new jw(g),V=new Zw(g),he=new aM(I,xe),R=new Hw(I,oe,he,xe),D=new Jw(I,he,Ge,R),k=new i2(I,D,he,Ge),le=new n2(I,xe,b),ae=new Xw(Re),ee=new _T(g,T,V,oe,xe,R,ae),Z=new zT(g,Re),K=new ST,Q=new CT(oe,xe),ce=new Gw(g,T,V,ne,k,d,l),z=new DT(g,k,xe),se=new BT(I,Ge,xe,ne),_e=new Vw(I,oe,Ge,xe),ve=new Qw(I,oe,Ge,xe),Ge.programs=ee.programs,g.capabilities=xe,g.extensions=oe,g.properties=Re,g.renderLists=K,g.shadowMap=z,g.state=ne,g.info=Ge}Le();const Ue=new kT(g,I);this.xr=Ue,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A!==void 0&&(ie=A,this.setSize(W,Y,!1))},this.getSize=function(A){return A.set(W,Y)},this.setSize=function(A,H,N=!0){if(Ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,Y=H,n.width=Math.floor(A*ie),n.height=Math.floor(H*ie),N===!0&&(n.style.width=A+"px",n.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(W*ie,Y*ie).floor()},this.setDrawingBufferSize=function(A,H,N){W=A,Y=H,ie=N,n.width=Math.floor(A*N),n.height=Math.floor(H*N),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(M)},this.getViewport=function(A){return A.copy(J)},this.setViewport=function(A,H,N,G){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,H,N,G),ne.viewport(M.copy(J).multiplyScalar(ie).floor())},this.getScissor=function(A){return A.copy(re)},this.setScissor=function(A,H,N,G){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,H,N,G),ne.scissor(F.copy(re).multiplyScalar(ie).floor())},this.getScissorTest=function(){return ue},this.setScissorTest=function(A){ne.setScissorTest(ue=A)},this.setOpaqueSort=function(A){B=A},this.setTransparentSort=function(A){q=A},this.getClearColor=function(A){return A.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(A=!0,H=!0,N=!0){let G=0;if(A){let j=!1;if(E!==null){const Oe=E.texture.format;j=Oe===c_||Oe===l_||Oe===a_}if(j){const Oe=E.texture.type,Ve=Oe===xr||Oe===lr||Oe===_d||Oe===Xr||Oe===s_||Oe===o_,et=ce.getClearColor(),rt=ce.getClearAlpha(),at=et.r,je=et.g,st=et.b;Ve?(p[0]=at,p[1]=je,p[2]=st,p[3]=rt,I.clearBufferuiv(I.COLOR,0,p)):(_[0]=at,_[1]=je,_[2]=st,_[3]=rt,I.clearBufferiv(I.COLOR,0,_))}else G|=I.COLOR_BUFFER_BIT}H&&(G|=I.DEPTH_BUFFER_BIT),N&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ye,!1),n.removeEventListener("webglcontextrestored",O,!1),n.removeEventListener("webglcontextcreationerror",Me,!1),K.dispose(),Q.dispose(),Re.dispose(),T.dispose(),V.dispose(),k.dispose(),R.dispose(),se.dispose(),ee.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",it),Ue.removeEventListener("sessionend",Xe),Fe&&(Fe.dispose(),Fe=null),ot.stop()};function ye(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const A=Ge.autoReset,H=z.enabled,N=z.autoUpdate,G=z.needsUpdate,j=z.type;Le(),Ge.autoReset=A,z.enabled=H,z.autoUpdate=N,z.needsUpdate=G,z.type=j}function Me(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ne(A){const H=A.target;H.removeEventListener("dispose",Ne),me(H)}function me(A){Ee(A),Re.remove(A)}function Ee(A){const H=Re.get(A).programs;H!==void 0&&(H.forEach(function(N){ee.releaseProgram(N)}),A.isShaderMaterial&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,N,G,j,Oe){H===null&&(H=Be);const Ve=j.isMesh&&j.matrixWorld.determinant()<0,et=Ae(A,H,N,G,j);ne.setMaterial(G,Ve);let rt=N.index,at=1;if(G.wireframe===!0){if(rt=D.getWireframeAttribute(N),rt===void 0)return;at=2}const je=N.drawRange,st=N.attributes.position;let Et=je.start*at,cn=(je.start+je.count)*at;Oe!==null&&(Et=Math.max(Et,Oe.start*at),cn=Math.min(cn,(Oe.start+Oe.count)*at)),rt!==null?(Et=Math.max(Et,0),cn=Math.min(cn,rt.count)):st!=null&&(Et=Math.max(Et,0),cn=Math.min(cn,st.count));const Lt=cn-Et;if(Lt<0||Lt===1/0)return;R.setup(j,G,et,N,rt);let Dt,ct=_e;if(rt!==null&&(Dt=he.get(rt),ct=ve,ct.setIndex(Dt)),j.isMesh)G.wireframe===!0?(ne.setLineWidth(G.wireframeLinewidth*Qe()),ct.setMode(I.LINES)):ct.setMode(I.TRIANGLES);else if(j.isLine){let $e=G.linewidth;$e===void 0&&($e=1),ne.setLineWidth($e*Qe()),j.isLineSegments?ct.setMode(I.LINES):j.isLineLoop?ct.setMode(I.LINE_LOOP):ct.setMode(I.LINE_STRIP)}else j.isPoints?ct.setMode(I.POINTS):j.isSprite&&ct.setMode(I.TRIANGLES);if(j.isBatchedMesh)ct.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)ct.renderInstances(Et,Lt,j.count);else if(N.isInstancedBufferGeometry){const $e=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,In=Math.min(N.instanceCount,$e);ct.renderInstances(Et,Lt,In)}else ct.render(Et,Lt)};function De(A,H,N){A.transparent===!0&&A.side===dt&&A.forceSinglePass===!1?(A.side=En,A.needsUpdate=!0,zt(A,H,N),A.side=Vi,A.needsUpdate=!0,zt(A,H,N),A.side=dt):zt(A,H,N)}this.compile=function(A,H,N=null){N===null&&(N=A),v=Q.get(N),v.init(),m.push(v),N.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(v.pushLight(j),j.castShadow&&v.pushShadow(j))}),A!==N&&A.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(v.pushLight(j),j.castShadow&&v.pushShadow(j))}),v.setupLights(g._useLegacyLights);const G=new Set;return A.traverse(function(j){const Oe=j.material;if(Oe)if(Array.isArray(Oe))for(let Ve=0;Ve<Oe.length;Ve++){const et=Oe[Ve];De(et,N,j),G.add(et)}else De(Oe,N,j),G.add(Oe)}),m.pop(),v=null,G},this.compileAsync=function(A,H,N=null){const G=this.compile(A,H,N);return new Promise(j=>{function Oe(){if(G.forEach(function(Ve){Re.get(Ve).currentProgram.isReady()&&G.delete(Ve)}),G.size===0){j(A);return}setTimeout(Oe,10)}oe.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Se=null;function Ze(A){Se&&Se(A)}function it(){ot.stop()}function Xe(){ot.start()}const ot=new T_;ot.setAnimationLoop(Ze),typeof self<"u"&&ot.setContext(self),this.setAnimationLoop=function(A){Se=A,Ue.setAnimationLoop(A),A===null?ot.stop():ot.start()},Ue.addEventListener("sessionstart",it),Ue.addEventListener("sessionend",Xe),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(H),H=Ue.getCamera()),A.isScene===!0&&A.onBeforeRender(g,A,H,E),v=Q.get(A,m.length),v.init(),m.push(v),Pe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$.setFromProjectionMatrix(Pe),be=this.localClippingEnabled,de=ae.init(this.clippingPlanes,be),y=K.get(A,f.length),y.init(),f.push(y),Ke(A,H,0,g.sortObjects),y.finish(),g.sortObjects===!0&&y.sort(B,q),this.info.render.frame++,de===!0&&ae.beginShadows();const N=v.state.shadowsArray;if(z.render(N,A,H),de===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),ce.render(y,A),v.setupLights(g._useLegacyLights),H.isArrayCamera){const G=H.cameras;for(let j=0,Oe=G.length;j<Oe;j++){const Ve=G[j];He(y,A,Ve,Ve.viewport)}}else He(y,A,H);E!==null&&(b.updateMultisampleRenderTarget(E),b.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(g,A,H),R.resetDefaultState(),P=-1,S=null,m.pop(),m.length>0?v=m[m.length-1]:v=null,f.pop(),f.length>0?y=f[f.length-1]:y=null};function Ke(A,H,N,G){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)N=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){G&&nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pe);const Ve=k.update(A),et=A.material;et.visible&&y.push(A,Ve,et,N,nt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){const Ve=k.update(A),et=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),nt.copy(A.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),nt.copy(Ve.boundingSphere.center)),nt.applyMatrix4(A.matrixWorld).applyMatrix4(Pe)),Array.isArray(et)){const rt=Ve.groups;for(let at=0,je=rt.length;at<je;at++){const st=rt[at],Et=et[st.materialIndex];Et&&Et.visible&&y.push(A,Ve,Et,N,nt.z,st)}}else et.visible&&y.push(A,Ve,et,N,nt.z,null)}}const Oe=A.children;for(let Ve=0,et=Oe.length;Ve<et;Ve++)Ke(Oe[Ve],H,N,G)}function He(A,H,N,G){const j=A.opaque,Oe=A.transmissive,Ve=A.transparent;v.setupLightsView(N),de===!0&&ae.setGlobalState(g.clippingPlanes,N),Oe.length>0&&Je(j,Oe,H,N),G&&ne.viewport(M.copy(G)),j.length>0&&bt(j,H,N),Oe.length>0&&bt(Oe,H,N),Ve.length>0&&bt(Ve,H,N),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Je(A,H,N,G){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;const Oe=xe.isWebGL2;Fe===null&&(Fe=new Er(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")?co:xr,minFilter:lo,samples:Oe?4:0})),g.getDrawingBufferSize(Ye),Oe?Fe.setSize(Ye.x,Ye.y):Fe.setSize(Sc(Ye.x),Sc(Ye.y));const Ve=g.getRenderTarget();g.setRenderTarget(Fe),g.getClearColor(te),U=g.getClearAlpha(),U<1&&g.setClearColor(16777215,.5),g.clear();const et=g.toneMapping;g.toneMapping=yr,bt(A,N,G),b.updateMultisampleRenderTarget(Fe),b.updateRenderTargetMipmap(Fe);let rt=!1;for(let at=0,je=H.length;at<je;at++){const st=H[at],Et=st.object,cn=st.geometry,Lt=st.material,Dt=st.group;if(Lt.side===dt&&Et.layers.test(G.layers)){const ct=Lt.side;Lt.side=En,Lt.needsUpdate=!0,kt(Et,N,G,cn,Lt,Dt),Lt.side=ct,Lt.needsUpdate=!0,rt=!0}}rt===!0&&(b.updateMultisampleRenderTarget(Fe),b.updateRenderTargetMipmap(Fe)),g.setRenderTarget(Ve),g.setClearColor(te,U),g.toneMapping=et}function bt(A,H,N){const G=H.isScene===!0?H.overrideMaterial:null;for(let j=0,Oe=A.length;j<Oe;j++){const Ve=A[j],et=Ve.object,rt=Ve.geometry,at=G===null?Ve.material:G,je=Ve.group;et.layers.test(N.layers)&&kt(et,H,N,rt,at,je)}}function kt(A,H,N,G,j,Oe){A.onBeforeRender(g,H,N,G,j,Oe),A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(g,H,N,G,A,Oe),j.transparent===!0&&j.side===dt&&j.forceSinglePass===!1?(j.side=En,j.needsUpdate=!0,g.renderBufferDirect(N,H,G,j,A,Oe),j.side=Vi,j.needsUpdate=!0,g.renderBufferDirect(N,H,G,j,A,Oe),j.side=dt):g.renderBufferDirect(N,H,G,j,A,Oe),A.onAfterRender(g,H,N,G,j,Oe)}function zt(A,H,N){H.isScene!==!0&&(H=Be);const G=Re.get(A),j=v.state.lights,Oe=v.state.shadowsArray,Ve=j.state.version,et=ee.getParameters(A,j.state,Oe,H,N),rt=ee.getProgramCacheKey(et);let at=G.programs;G.environment=A.isMeshStandardMaterial?H.environment:null,G.fog=H.fog,G.envMap=(A.isMeshStandardMaterial?V:T).get(A.envMap||G.environment),at===void 0&&(A.addEventListener("dispose",Ne),at=new Map,G.programs=at);let je=at.get(rt);if(je!==void 0){if(G.currentProgram===je&&G.lightsStateVersion===Ve)return fe(A,et),je}else et.uniforms=ee.getUniforms(A),A.onBuild(N,et,g),A.onBeforeCompile(et,g),je=ee.acquireProgram(et,rt),at.set(rt,je),G.uniforms=et.uniforms;const st=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(st.clippingPlanes=ae.uniform),fe(A,et),G.needsLights=ft(A),G.lightsStateVersion=Ve,G.needsLights&&(st.ambientLightColor.value=j.state.ambient,st.lightProbe.value=j.state.probe,st.directionalLights.value=j.state.directional,st.directionalLightShadows.value=j.state.directionalShadow,st.spotLights.value=j.state.spot,st.spotLightShadows.value=j.state.spotShadow,st.rectAreaLights.value=j.state.rectArea,st.ltc_1.value=j.state.rectAreaLTC1,st.ltc_2.value=j.state.rectAreaLTC2,st.pointLights.value=j.state.point,st.pointLightShadows.value=j.state.pointShadow,st.hemisphereLights.value=j.state.hemi,st.directionalShadowMap.value=j.state.directionalShadowMap,st.directionalShadowMatrix.value=j.state.directionalShadowMatrix,st.spotShadowMap.value=j.state.spotShadowMap,st.spotLightMatrix.value=j.state.spotLightMatrix,st.spotLightMap.value=j.state.spotLightMap,st.pointShadowMap.value=j.state.pointShadowMap,st.pointShadowMatrix.value=j.state.pointShadowMatrix),G.currentProgram=je,G.uniformsList=null,je}function Qt(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=Wl.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function fe(A,H){const N=Re.get(A);N.outputColorSpace=H.outputColorSpace,N.batching=H.batching,N.instancing=H.instancing,N.instancingColor=H.instancingColor,N.skinning=H.skinning,N.morphTargets=H.morphTargets,N.morphNormals=H.morphNormals,N.morphColors=H.morphColors,N.morphTargetsCount=H.morphTargetsCount,N.numClippingPlanes=H.numClippingPlanes,N.numIntersection=H.numClipIntersection,N.vertexAlphas=H.vertexAlphas,N.vertexTangents=H.vertexTangents,N.toneMapping=H.toneMapping}function Ae(A,H,N,G,j){H.isScene!==!0&&(H=Be),b.resetTextureUnits();const Oe=H.fog,Ve=G.isMeshStandardMaterial?H.environment:null,et=E===null?g.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Wi,rt=(G.isMeshStandardMaterial?V:T).get(G.envMap||Ve),at=G.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,je=!!N.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),st=!!N.morphAttributes.position,Et=!!N.morphAttributes.normal,cn=!!N.morphAttributes.color;let Lt=yr;G.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Lt=g.toneMapping);const Dt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ct=Dt!==void 0?Dt.length:0,$e=Re.get(G),In=v.state.lights;if(de===!0&&(be===!0||A!==S)){const Wn=A===S&&G.id===P;ae.setState(G,A,Wn)}let _t=!1;G.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==In.state.version||$e.outputColorSpace!==et||j.isBatchedMesh&&$e.batching===!1||!j.isBatchedMesh&&$e.batching===!0||j.isInstancedMesh&&$e.instancing===!1||!j.isInstancedMesh&&$e.instancing===!0||j.isSkinnedMesh&&$e.skinning===!1||!j.isSkinnedMesh&&$e.skinning===!0||j.isInstancedMesh&&$e.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&$e.instancingColor===!1&&j.instanceColor!==null||$e.envMap!==rt||G.fog===!0&&$e.fog!==Oe||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ae.numPlanes||$e.numIntersection!==ae.numIntersection)||$e.vertexAlphas!==at||$e.vertexTangents!==je||$e.morphTargets!==st||$e.morphNormals!==Et||$e.morphColors!==cn||$e.toneMapping!==Lt||xe.isWebGL2===!0&&$e.morphTargetsCount!==ct)&&(_t=!0):(_t=!0,$e.__version=G.version);let br=$e.currentProgram;_t===!0&&(br=zt(G,H,j));let Od=!1,yo=!1,eu=!1;const un=br.getUniforms(),Rr=$e.uniforms;if(ne.useProgram(br.program)&&(Od=!0,yo=!0,eu=!0),G.id!==P&&(P=G.id,yo=!0),Od||S!==A){un.setValue(I,"projectionMatrix",A.projectionMatrix),un.setValue(I,"viewMatrix",A.matrixWorldInverse);const Wn=un.map.cameraPosition;Wn!==void 0&&Wn.setValue(I,nt.setFromMatrixPosition(A.matrixWorld)),xe.logarithmicDepthBuffer&&un.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&un.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,yo=!0,eu=!0)}if(j.isSkinnedMesh){un.setOptional(I,j,"bindMatrix"),un.setOptional(I,j,"bindMatrixInverse");const Wn=j.skeleton;Wn&&(xe.floatVertexTextures?(Wn.boneTexture===null&&Wn.computeBoneTexture(),un.setValue(I,"boneTexture",Wn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(un.setOptional(I,j,"batchingTexture"),un.setValue(I,"batchingTexture",j._matricesTexture,b));const tu=N.morphAttributes;if((tu.position!==void 0||tu.normal!==void 0||tu.color!==void 0&&xe.isWebGL2===!0)&&le.update(j,N,br),(yo||$e.receiveShadow!==j.receiveShadow)&&($e.receiveShadow=j.receiveShadow,un.setValue(I,"receiveShadow",j.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Rr.envMap.value=rt,Rr.flipEnvMap.value=rt.isCubeTexture&&rt.isRenderTargetTexture===!1?-1:1),yo&&(un.setValue(I,"toneMappingExposure",g.toneMappingExposure),$e.needsLights&&ze(Rr,eu),Oe&&G.fog===!0&&Z.refreshFogUniforms(Rr,Oe),Z.refreshMaterialUniforms(Rr,G,ie,Y,Fe),Wl.upload(I,Qt($e),Rr,b)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Wl.upload(I,Qt($e),Rr,b),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&un.setValue(I,"center",j.center),un.setValue(I,"modelViewMatrix",j.modelViewMatrix),un.setValue(I,"normalMatrix",j.normalMatrix),un.setValue(I,"modelMatrix",j.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Wn=G.uniformsGroups;for(let nu=0,Q_=Wn.length;nu<Q_;nu++)if(xe.isWebGL2){const Fd=Wn[nu];se.update(Fd,br),se.bind(Fd,br)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return br}function ze(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function ft(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,H,N){Re.get(A.texture).__webglTexture=H,Re.get(A.depthTexture).__webglTexture=N;const G=Re.get(A);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=N===void 0,G.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,H){const N=Re.get(A);N.__webglFramebuffer=H,N.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,N=0){E=A,C=H,w=N;let G=!0,j=null,Oe=!1,Ve=!1;if(A){const rt=Re.get(A);rt.__useDefaultFramebuffer!==void 0?(ne.bindFramebuffer(I.FRAMEBUFFER,null),G=!1):rt.__webglFramebuffer===void 0?b.setupRenderTarget(A):rt.__hasExternalTextures&&b.rebindTextures(A,Re.get(A.texture).__webglTexture,Re.get(A.depthTexture).__webglTexture);const at=A.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Ve=!0);const je=Re.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(je[H])?j=je[H][N]:j=je[H],Oe=!0):xe.isWebGL2&&A.samples>0&&b.useMultisampledRTT(A)===!1?j=Re.get(A).__webglMultisampledFramebuffer:Array.isArray(je)?j=je[N]:j=je,M.copy(A.viewport),F.copy(A.scissor),X=A.scissorTest}else M.copy(J).multiplyScalar(ie).floor(),F.copy(re).multiplyScalar(ie).floor(),X=ue;if(ne.bindFramebuffer(I.FRAMEBUFFER,j)&&xe.drawBuffers&&G&&ne.drawBuffers(A,j),ne.viewport(M),ne.scissor(F),ne.setScissorTest(X),Oe){const rt=Re.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,rt.__webglTexture,N)}else if(Ve){const rt=Re.get(A.texture),at=H||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,rt.__webglTexture,N||0,at)}P=-1},this.readRenderTargetPixels=function(A,H,N,G,j,Oe,Ve){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=Re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(et=et[Ve]),et){ne.bindFramebuffer(I.FRAMEBUFFER,et);try{const rt=A.texture,at=rt.format,je=rt.type;if(at!==ci&&pe.convert(at)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const st=je===co&&(oe.has("EXT_color_buffer_half_float")||xe.isWebGL2&&oe.has("EXT_color_buffer_float"));if(je!==xr&&pe.convert(je)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(je===cr&&(xe.isWebGL2||oe.has("OES_texture_float")||oe.has("WEBGL_color_buffer_float")))&&!st){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-G&&N>=0&&N<=A.height-j&&I.readPixels(H,N,G,j,pe.convert(at),pe.convert(je),Oe)}finally{const rt=E!==null?Re.get(E).__webglFramebuffer:null;ne.bindFramebuffer(I.FRAMEBUFFER,rt)}}},this.copyFramebufferToTexture=function(A,H,N=0){const G=Math.pow(2,-N),j=Math.floor(H.image.width*G),Oe=Math.floor(H.image.height*G);b.setTexture2D(H,0),I.copyTexSubImage2D(I.TEXTURE_2D,N,0,0,A.x,A.y,j,Oe),ne.unbindTexture()},this.copyTextureToTexture=function(A,H,N,G=0){const j=H.image.width,Oe=H.image.height,Ve=pe.convert(N.format),et=pe.convert(N.type);b.setTexture2D(N,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment),H.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,G,A.x,A.y,j,Oe,Ve,et,H.image.data):H.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,G,A.x,A.y,H.mipmaps[0].width,H.mipmaps[0].height,Ve,H.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,G,A.x,A.y,Ve,et,H.image),G===0&&N.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),ne.unbindTexture()},this.copyTextureToTexture3D=function(A,H,N,G,j=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Oe=A.max.x-A.min.x+1,Ve=A.max.y-A.min.y+1,et=A.max.z-A.min.z+1,rt=pe.convert(G.format),at=pe.convert(G.type);let je;if(G.isData3DTexture)b.setTexture3D(G,0),je=I.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)b.setTexture2DArray(G,0),je=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);const st=I.getParameter(I.UNPACK_ROW_LENGTH),Et=I.getParameter(I.UNPACK_IMAGE_HEIGHT),cn=I.getParameter(I.UNPACK_SKIP_PIXELS),Lt=I.getParameter(I.UNPACK_SKIP_ROWS),Dt=I.getParameter(I.UNPACK_SKIP_IMAGES),ct=N.isCompressedTexture?N.mipmaps[j]:N.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,ct.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ct.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,A.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,A.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,A.min.z),N.isDataTexture||N.isData3DTexture?I.texSubImage3D(je,j,H.x,H.y,H.z,Oe,Ve,et,rt,at,ct.data):N.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(je,j,H.x,H.y,H.z,Oe,Ve,et,rt,ct.data)):I.texSubImage3D(je,j,H.x,H.y,H.z,Oe,Ve,et,rt,at,ct),I.pixelStorei(I.UNPACK_ROW_LENGTH,st),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Et),I.pixelStorei(I.UNPACK_SKIP_PIXELS,cn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Lt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Dt),j===0&&G.generateMipmaps&&I.generateMipmap(je),ne.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?b.setTextureCube(A,0):A.isData3DTexture?b.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?b.setTexture2DArray(A,0):b.setTexture2D(A,0),ne.unbindTexture()},this.resetState=function(){C=0,w=0,E=null,ne.reset(),R.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===yd?"display-p3":"srgb",n.unpackColorSpace=St.workingColorSpace===Yc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Xt?Yr:f_}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Yr?Xt:Wi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class GT extends Td{}GT.prototype.isWebGL1Renderer=!0;class Ad extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}}class HT{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=uh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new L;class Ec{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)_n.fromBufferAttribute(this,n),_n.applyMatrix4(e),this.setXYZ(n,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)_n.fromBufferAttribute(this,n),_n.applyNormalMatrix(e),this.setXYZ(n,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)_n.fromBufferAttribute(this,n),_n.transformDirection(e),this.setXYZ(n,_n.x,_n.y,_n.z);return this}setX(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=vi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=vi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=vi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=vi(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array),s=xt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new tn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ec(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wc extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ws;const Do=new L,Ts=new L,As=new L,Cs=new ge,No=new ge,D_=new Mt,_l=new L,Io=new L,yl=new L,u0=new ge,sf=new ge,f0=new ge;class ph extends Gt{constructor(e=new wc){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new Ht;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new HT(n,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new Ec(i,3,0,!1)),ws.setAttribute("uv",new Ec(i,2,3,!1))}this.geometry=ws,this.material=e,this.center=new ge(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),D_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-As.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;xl(_l.set(-.5,-.5,0),As,o,Ts,r,s),xl(Io.set(.5,-.5,0),As,o,Ts,r,s),xl(yl.set(.5,.5,0),As,o,Ts,r,s),u0.set(0,0),sf.set(1,0),f0.set(1,1);let a=e.ray.intersectTriangle(_l,Io,yl,!1,Do);if(a===null&&(xl(Io.set(-.5,.5,0),As,o,Ts,r,s),sf.set(0,1),a=e.ray.intersectTriangle(_l,yl,Io,!1,Do),a===null))return;const l=e.ray.origin.distanceTo(Do);l<e.near||l>e.far||n.push({distance:l,point:Do.clone(),uv:Zn.getInterpolation(Do,_l,Io,yl,u0,sf,f0,new ge),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function xl(t,e,n,i,r,s){Cs.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(No.x=s*Cs.x-r*Cs.y,No.y=r*Cs.x+s*Cs.y):No.copy(Cs),t.copy(e),t.x+=No.x,t.y+=No.y,t.applyMatrix4(D_)}class h0 extends tn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bs=new Mt,d0=new Mt,Sl=[],p0=new is,VT=new Mt,Uo=new we,Oo=new vo;class N_ extends we{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new h0(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,VT)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bs),p0.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(p0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new vo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bs),Oo.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Oo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(i),e.ray.intersectsSphere(Oo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bs),d0.multiplyMatrices(i,bs),Uo.matrixWorld=d0,Uo.raycast(e,Sl);for(let o=0,a=Sl.length;o<a;o++){const l=Sl[o];l.instanceId=s,l.object=this,n.push(l)}Sl.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new h0(new Float32Array(this.instanceMatrix.count*3),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class ea extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const m0=new Mt,mh=new qc,Ml=new vo,El=new L;class Xl extends Gt{constructor(e=new Ht,n=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),Ml.radius+=s,e.ray.intersectsSphere(Ml)===!1)return;m0.copy(r).invert(),mh.copy(e.ray).applyMatrix4(m0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=d,y=p;_<y;_++){const v=c.getX(_);El.fromBufferAttribute(h,v),g0(El,v,l,r,e,n,this)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,y=p;_<y;_++)El.fromBufferAttribute(h,_),g0(El,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function g0(t,e,n,i,r,s,o){const a=mh.distanceSqToPoint(t);if(a<n){const l=new L;mh.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class ho extends wn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],d=i[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new ge:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){const i=new L,r=[],s=[],o=[],a=new L,l=new Mt;for(let p=0;p<=e;p++){const _=p/e;r[p]=this.getTangentAt(_,new L)}s[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(qt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(qt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],p*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Cd extends Mi{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n){const i=n||new ge,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class WT extends Cd{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function bd(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,p*=u,r(o,a,d,p)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const wl=new L,of=new bd,af=new bd,lf=new bd;class ur extends Mi{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new L){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(wl.subVectors(r[0],r[1]).add(r[0]),c=wl);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(wl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=wl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),_<1e-4&&(_=y),v<1e-4&&(v=y),of.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,y,v),af.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,y,v),lf.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,y,v)}else this.curveType==="catmullrom"&&(of.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),af.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),lf.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(of.calc(l),af.calc(l),lf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function v0(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function XT(t,e){const n=1-t;return n*n*e}function jT(t,e){return 2*(1-t)*t*e}function YT(t,e){return t*t*e}function ta(t,e,n,i){return XT(t,e)+jT(t,n)+YT(t,i)}function qT(t,e){const n=1-t;return n*n*n*e}function ZT(t,e){const n=1-t;return 3*n*n*t*e}function KT(t,e){return 3*(1-t)*t*t*e}function JT(t,e){return t*t*t*e}function na(t,e,n,i,r){return qT(t,e)+ZT(t,n)+KT(t,i)+JT(t,r)}class I_ extends Mi{constructor(e=new ge,n=new ge,i=new ge,r=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new ge){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(na(e,r.x,s.x,o.x,a.x),na(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class QT extends Mi{constructor(e=new L,n=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new L){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(na(e,r.x,s.x,o.x,a.x),na(e,r.y,s.y,o.y,a.y),na(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class U_ extends Mi{constructor(e=new ge,n=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new ge){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new ge){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $T extends Mi{constructor(e=new L,n=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new L){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new L){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class O_ extends Mi{constructor(e=new ge,n=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new ge){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(ta(e,r.x,s.x,o.x),ta(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class F_ extends Mi{constructor(e=new L,n=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new L){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(ta(e,r.x,s.x,o.x),ta(e,r.y,s.y,o.y),ta(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class k_ extends Mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new ge){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(v0(a,l.x,c.x,u.x,h.x),v0(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new ge().fromArray(r))}return this}}var Tc=Object.freeze({__proto__:null,ArcCurve:WT,CatmullRomCurve3:ur,CubicBezierCurve:I_,CubicBezierCurve3:QT,EllipseCurve:Cd,LineCurve:U_,LineCurve3:$T,QuadraticBezierCurve:O_,QuadraticBezierCurve3:F_,SplineCurve:k_});class eA extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new Tc[r.type]().fromJSON(r))}return this}}class Ac extends eA{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new U_(this.currentPoint.clone(),new ge(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new O_(this.currentPoint.clone(),new ge(e,n),new ge(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,o){const a=new I_(this.currentPoint.clone(),new ge(e,n),new ge(i,r),new ge(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new k_(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,n+l,i,r,s,o),this}absarc(e,n,i,r,s,o){return this.absellipse(e,n,i,i,r,s,o),this}ellipse(e,n,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,n+u,i,r,s,o,a,l),this}absellipse(e,n,i,r,s,o,a,l){const c=new Cd(e,n,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Rd extends Ht{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=qt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/n,h=new L,d=new ge,p=new L,_=new L,y=new L;let v=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-v,p.z=f*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-v,p.z=f*0,_.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(_)}for(let m=0;m<=n;m++){const g=i+m*u*r,x=Math.sin(g),C=Math.cos(g);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*x,h.y=e[w].y,h.z=e[w].x*C,o.push(h.x,h.y,h.z),d.x=m/n,d.y=w/(e.length-1),a.push(d.x,d.y);const E=l[3*w+0]*x,P=l[3*w+1],S=l[3*w+0]*C;c.push(E,P,S)}}for(let m=0;m<n;m++)for(let g=0;g<e.length-1;g++){const x=g+m*e.length,C=x,w=x+e.length,E=x+e.length+1,P=x+1;s.push(C,w,P),s.push(E,P,w)}this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rd(e.points,e.segments,e.phiStart,e.phiLength)}}class Pd extends Rd{constructor(e=1,n=1,i=4,r=8){const s=new Ac;s.absarc(0,-n/2,e,Math.PI*1.5,0),s.absarc(0,n/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:n,capSegments:i,radialSegments:r}}static fromJSON(e){return new Pd(e.radius,e.length,e.capSegments,e.radialSegments)}}class Cc extends Ht{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new L,u=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){const p=i+h/n*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class sn extends Ht{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],p=[];let _=0;const y=[],v=i/2;let f=0;m(),o===!1&&(e>0&&g(!0),n>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2));function m(){const x=new L,C=new L;let w=0;const E=(n-e)/i;for(let P=0;P<=s;P++){const S=[],M=P/s,F=M*(n-e)+e;for(let X=0;X<=r;X++){const te=X/r,U=te*l+a,W=Math.sin(U),Y=Math.cos(U);C.x=F*W,C.y=-M*i+v,C.z=F*Y,h.push(C.x,C.y,C.z),x.set(W,E,Y).normalize(),d.push(x.x,x.y,x.z),p.push(te,1-M),S.push(_++)}y.push(S)}for(let P=0;P<r;P++)for(let S=0;S<s;S++){const M=y[S][P],F=y[S+1][P],X=y[S+1][P+1],te=y[S][P+1];u.push(M,F,te),u.push(F,X,te),w+=6}c.addGroup(f,w,0),f+=w}function g(x){const C=_,w=new ge,E=new L;let P=0;const S=x===!0?e:n,M=x===!0?1:-1;for(let X=1;X<=r;X++)h.push(0,v*M,0),d.push(0,M,0),p.push(.5,.5),_++;const F=_;for(let X=0;X<=r;X++){const U=X/r*l+a,W=Math.cos(U),Y=Math.sin(U);E.x=S*Y,E.y=v*M,E.z=S*W,h.push(E.x,E.y,E.z),d.push(0,M,0),w.x=W*.5+.5,w.y=Y*.5*M+.5,p.push(w.x,w.y),_++}for(let X=0;X<r;X++){const te=C+X,U=F+X;x===!0?u.push(U,U+1,te):u.push(U+1,U,te),P+=3}c.addGroup(f,P,x===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ld extends sn{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ld(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dd extends Ht{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(s.slice(),3)),this.setAttribute("uv",new gt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const g=new L,x=new L,C=new L;for(let w=0;w<n.length;w+=3)p(n[w+0],g),p(n[w+1],x),p(n[w+2],C),l(g,x,C,m)}function l(m,g,x,C){const w=C+1,E=[];for(let P=0;P<=w;P++){E[P]=[];const S=m.clone().lerp(x,P/w),M=g.clone().lerp(x,P/w),F=w-P;for(let X=0;X<=F;X++)X===0&&P===w?E[P][X]=S:E[P][X]=S.clone().lerp(M,X/F)}for(let P=0;P<w;P++)for(let S=0;S<2*(w-P)-1;S++){const M=Math.floor(S/2);S%2===0?(d(E[P][M+1]),d(E[P+1][M]),d(E[P][M])):(d(E[P][M+1]),d(E[P+1][M+1]),d(E[P+1][M]))}}function c(m){const g=new L;for(let x=0;x<s.length;x+=3)g.x=s[x+0],g.y=s[x+1],g.z=s[x+2],g.normalize().multiplyScalar(m),s[x+0]=g.x,s[x+1]=g.y,s[x+2]=g.z}function u(){const m=new L;for(let g=0;g<s.length;g+=3){m.x=s[g+0],m.y=s[g+1],m.z=s[g+2];const x=v(m)/2/Math.PI+.5,C=f(m)/Math.PI+.5;o.push(x,1-C)}_(),h()}function h(){for(let m=0;m<o.length;m+=6){const g=o[m+0],x=o[m+2],C=o[m+4],w=Math.max(g,x,C),E=Math.min(g,x,C);w>.9&&E<.1&&(g<.2&&(o[m+0]+=1),x<.2&&(o[m+2]+=1),C<.2&&(o[m+4]+=1))}}function d(m){s.push(m.x,m.y,m.z)}function p(m,g){const x=m*3;g.x=e[x+0],g.y=e[x+1],g.z=e[x+2]}function _(){const m=new L,g=new L,x=new L,C=new L,w=new ge,E=new ge,P=new ge;for(let S=0,M=0;S<s.length;S+=9,M+=6){m.set(s[S+0],s[S+1],s[S+2]),g.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),w.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),C.copy(m).add(g).add(x).divideScalar(3);const F=v(C);y(w,M+0,m,F),y(E,M+2,g,F),y(P,M+4,x,F)}}function y(m,g,x,C){C<0&&m.x===1&&(o[g]=m.x-1),x.x===0&&x.z===0&&(o[g]=C/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function f(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dd(e.vertices,e.indices,e.radius,e.details)}}class gh extends Ac{constructor(e){super(e),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new Ac().fromJSON(r))}return this}}const tA={triangulate:function(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=z_(t,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,h,d,p;if(i&&(s=oA(t,e,s,n)),t.length>80*n){a=c=t[0],l=u=t[1];for(let _=n;_<r;_+=n)h=t[_],d=t[_+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);p=Math.max(c-a,u-l),p=p!==0?32767/p:0}return Ea(s,o,n,a,l,p,0),o}};function z_(t,e,n,i,r){let s,o;if(r===vA(t,e,n,i)>0)for(s=e;s<n;s+=i)o=_0(s,t[s],t[s+1],o);else for(s=n-i;s>=e;s-=i)o=_0(s,t[s],t[s+1],o);return o&&Jc(o,o.next)&&(Ta(o),o=o.next),o}function $r(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Jc(n,n.next)||It(n.prev,n,n.next)===0)){if(Ta(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Ea(t,e,n,i,r,s,o){if(!t)return;!o&&s&&fA(t,i,r,s);let a=t,l,c;for(;t.prev!==t.next;){if(l=t.prev,c=t.next,s?iA(t,i,r,s):nA(t)){e.push(l.i/n|0),e.push(t.i/n|0),e.push(c.i/n|0),Ta(t),t=c.next,a=c.next;continue}if(t=c,t===a){o?o===1?(t=rA($r(t),e,n),Ea(t,e,n,i,r,s,2)):o===2&&sA(t,e,n,i,r,s):Ea($r(t),e,n,i,r,s,1);break}}}function nA(t){const e=t.prev,n=t,i=t.next;if(It(e,n,i)>=0)return!1;const r=e.x,s=n.x,o=i.x,a=e.y,l=n.y,c=i.y,u=r<s?r<o?r:o:s<o?s:o,h=a<l?a<c?a:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c;let _=i.next;for(;_!==e;){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=p&&Ws(r,a,s,l,o,c,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function iA(t,e,n,i){const r=t.prev,s=t,o=t.next;if(It(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,_=u<h?u<d?u:d:h<d?h:d,y=a>l?a>c?a:c:l>c?l:c,v=u>h?u>d?u:d:h>d?h:d,f=vh(p,_,e,n,i),m=vh(y,v,e,n,i);let g=t.prevZ,x=t.nextZ;for(;g&&g.z>=f&&x&&x.z<=m;){if(g.x>=p&&g.x<=y&&g.y>=_&&g.y<=v&&g!==r&&g!==o&&Ws(a,u,l,h,c,d,g.x,g.y)&&It(g.prev,g,g.next)>=0||(g=g.prevZ,x.x>=p&&x.x<=y&&x.y>=_&&x.y<=v&&x!==r&&x!==o&&Ws(a,u,l,h,c,d,x.x,x.y)&&It(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;g&&g.z>=f;){if(g.x>=p&&g.x<=y&&g.y>=_&&g.y<=v&&g!==r&&g!==o&&Ws(a,u,l,h,c,d,g.x,g.y)&&It(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;x&&x.z<=m;){if(x.x>=p&&x.x<=y&&x.y>=_&&x.y<=v&&x!==r&&x!==o&&Ws(a,u,l,h,c,d,x.x,x.y)&&It(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function rA(t,e,n){let i=t;do{const r=i.prev,s=i.next.next;!Jc(r,s)&&B_(r,i,i.next,s)&&wa(r,s)&&wa(s,r)&&(e.push(r.i/n|0),e.push(i.i/n|0),e.push(s.i/n|0),Ta(i),Ta(i.next),i=t=s),i=i.next}while(i!==t);return $r(i)}function sA(t,e,n,i,r,s){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pA(o,a)){let l=G_(o,a);o=$r(o,o.next),l=$r(l,l.next),Ea(o,e,n,i,r,s,0),Ea(l,e,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==t)}function oA(t,e,n,i){const r=[];let s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*i,l=s<o-1?e[s+1]*i:t.length,c=z_(t,a,l,i,!1),c===c.next&&(c.steiner=!0),r.push(dA(c));for(r.sort(aA),s=0;s<r.length;s++)n=lA(r[s],n);return n}function aA(t,e){return t.x-e.x}function lA(t,e){const n=cA(t,e);if(!n)return e;const i=G_(n,t);return $r(i,i.next),$r(n,n.next)}function cA(t,e){let n=e,i=-1/0,r;const s=t.x,o=t.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){const d=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=s&&d>i&&(i=d,r=n.x<n.next.x?n:n.next,d===s))return r}n=n.next}while(n!==e);if(!r)return null;const a=r,l=r.x,c=r.y;let u=1/0,h;n=r;do s>=n.x&&n.x>=l&&s!==n.x&&Ws(o<c?s:i,o,l,c,o<c?i:s,o,n.x,n.y)&&(h=Math.abs(o-n.y)/(s-n.x),wa(n,t)&&(h<u||h===u&&(n.x>r.x||n.x===r.x&&uA(r,n)))&&(r=n,u=h)),n=n.next;while(n!==a);return r}function uA(t,e){return It(t.prev,t,e.prev)<0&&It(e.next,t,t.next)<0}function fA(t,e,n,i){let r=t;do r.z===0&&(r.z=vh(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,hA(r)}function hA(t){let e,n,i,r,s,o,a,l,c=1;do{for(n=t,t=null,s=null,o=0;n;){for(o++,i=n,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||n.z<=i.z)?(r=n,n=n.nextZ,a--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;n=i}s.nextZ=null,c*=2}while(o>1);return t}function vh(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function dA(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Ws(t,e,n,i,r,s,o,a){return(r-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function pA(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!mA(t,e)&&(wa(t,e)&&wa(e,t)&&gA(t,e)&&(It(t.prev,t,e.prev)||It(t,e.prev,e))||Jc(t,e)&&It(t.prev,t,t.next)>0&&It(e.prev,e,e.next)>0)}function It(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Jc(t,e){return t.x===e.x&&t.y===e.y}function B_(t,e,n,i){const r=Al(It(t,e,n)),s=Al(It(t,e,i)),o=Al(It(n,i,t)),a=Al(It(n,i,e));return!!(r!==s&&o!==a||r===0&&Tl(t,n,e)||s===0&&Tl(t,i,e)||o===0&&Tl(n,t,i)||a===0&&Tl(n,e,i))}function Tl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Al(t){return t>0?1:t<0?-1:0}function mA(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&B_(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function wa(t,e){return It(t.prev,t,t.next)<0?It(t,e,t.next)>=0&&It(t,t.prev,e)>=0:It(t,e,t.prev)<0||It(t,t.next,e)<0}function gA(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function G_(t,e){const n=new _h(t.i,t.x,t.y),i=new _h(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function _0(t,e,n,i){const r=new _h(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ta(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function _h(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vA(t,e,n,i){let r=0;for(let s=e,o=n-i;s<n;s+=i)r+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return r}class ia{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return ia.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];y0(e),x0(i,e);let o=e.length;n.forEach(y0);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,x0(i,n[l]);const a=tA.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function y0(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function x0(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class bc extends Ht{constructor(e=new gh([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1;let d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,_=n.bevelSize!==void 0?n.bevelSize:p-.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,v=n.bevelSegments!==void 0?n.bevelSegments:3;const f=n.extrudePath,m=n.UVGenerator!==void 0?n.UVGenerator:_A;let g,x=!1,C,w,E,P;f&&(g=f.getSpacedPoints(u),x=!0,d=!1,C=f.computeFrenetFrames(u,!1),w=new L,E=new L,P=new L),d||(v=0,p=0,_=0,y=0);const S=a.extractPoints(c);let M=S.shape;const F=S.holes;if(!ia.isClockWise(M)){M=M.reverse();for(let I=0,Ce=F.length;I<Ce;I++){const oe=F[I];ia.isClockWise(oe)&&(F[I]=oe.reverse())}}const te=ia.triangulateShape(M,F),U=M;for(let I=0,Ce=F.length;I<Ce;I++){const oe=F[I];M=M.concat(oe)}function W(I,Ce,oe){return Ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(Ce,oe)}const Y=M.length,ie=te.length;function B(I,Ce,oe){let xe,ne,Ge;const Re=I.x-Ce.x,b=I.y-Ce.y,T=oe.x-I.x,V=oe.y-I.y,he=Re*Re+b*b,D=Re*V-b*T;if(Math.abs(D)>Number.EPSILON){const k=Math.sqrt(he),ee=Math.sqrt(T*T+V*V),Z=Ce.x-b/k,K=Ce.y+Re/k,Q=oe.x-V/ee,ae=oe.y+T/ee,z=((Q-Z)*V-(ae-K)*T)/(Re*V-b*T);xe=Z+Re*z-I.x,ne=K+b*z-I.y;const ce=xe*xe+ne*ne;if(ce<=2)return new ge(xe,ne);Ge=Math.sqrt(ce/2)}else{let k=!1;Re>Number.EPSILON?T>Number.EPSILON&&(k=!0):Re<-Number.EPSILON?T<-Number.EPSILON&&(k=!0):Math.sign(b)===Math.sign(V)&&(k=!0),k?(xe=-b,ne=Re,Ge=Math.sqrt(he)):(xe=Re,ne=b,Ge=Math.sqrt(he/2))}return new ge(xe/Ge,ne/Ge)}const q=[];for(let I=0,Ce=U.length,oe=Ce-1,xe=I+1;I<Ce;I++,oe++,xe++)oe===Ce&&(oe=0),xe===Ce&&(xe=0),q[I]=B(U[I],U[oe],U[xe]);const J=[];let re,ue=q.concat();for(let I=0,Ce=F.length;I<Ce;I++){const oe=F[I];re=[];for(let xe=0,ne=oe.length,Ge=ne-1,Re=xe+1;xe<ne;xe++,Ge++,Re++)Ge===ne&&(Ge=0),Re===ne&&(Re=0),re[xe]=B(oe[xe],oe[Ge],oe[Re]);J.push(re),ue=ue.concat(re)}for(let I=0;I<v;I++){const Ce=I/v,oe=p*Math.cos(Ce*Math.PI/2),xe=_*Math.sin(Ce*Math.PI/2)+y;for(let ne=0,Ge=U.length;ne<Ge;ne++){const Re=W(U[ne],q[ne],xe);Pe(Re.x,Re.y,-oe)}for(let ne=0,Ge=F.length;ne<Ge;ne++){const Re=F[ne];re=J[ne];for(let b=0,T=Re.length;b<T;b++){const V=W(Re[b],re[b],xe);Pe(V.x,V.y,-oe)}}}const $=_+y;for(let I=0;I<Y;I++){const Ce=d?W(M[I],ue[I],$):M[I];x?(E.copy(C.normals[0]).multiplyScalar(Ce.x),w.copy(C.binormals[0]).multiplyScalar(Ce.y),P.copy(g[0]).add(E).add(w),Pe(P.x,P.y,P.z)):Pe(Ce.x,Ce.y,0)}for(let I=1;I<=u;I++)for(let Ce=0;Ce<Y;Ce++){const oe=d?W(M[Ce],ue[Ce],$):M[Ce];x?(E.copy(C.normals[I]).multiplyScalar(oe.x),w.copy(C.binormals[I]).multiplyScalar(oe.y),P.copy(g[I]).add(E).add(w),Pe(P.x,P.y,P.z)):Pe(oe.x,oe.y,h/u*I)}for(let I=v-1;I>=0;I--){const Ce=I/v,oe=p*Math.cos(Ce*Math.PI/2),xe=_*Math.sin(Ce*Math.PI/2)+y;for(let ne=0,Ge=U.length;ne<Ge;ne++){const Re=W(U[ne],q[ne],xe);Pe(Re.x,Re.y,h+oe)}for(let ne=0,Ge=F.length;ne<Ge;ne++){const Re=F[ne];re=J[ne];for(let b=0,T=Re.length;b<T;b++){const V=W(Re[b],re[b],xe);x?Pe(V.x,V.y+g[u-1].y,g[u-1].x+oe):Pe(V.x,V.y,h+oe)}}}de(),be();function de(){const I=r.length/3;if(d){let Ce=0,oe=Y*Ce;for(let xe=0;xe<ie;xe++){const ne=te[xe];Ye(ne[2]+oe,ne[1]+oe,ne[0]+oe)}Ce=u+v*2,oe=Y*Ce;for(let xe=0;xe<ie;xe++){const ne=te[xe];Ye(ne[0]+oe,ne[1]+oe,ne[2]+oe)}}else{for(let Ce=0;Ce<ie;Ce++){const oe=te[Ce];Ye(oe[2],oe[1],oe[0])}for(let Ce=0;Ce<ie;Ce++){const oe=te[Ce];Ye(oe[0]+Y*u,oe[1]+Y*u,oe[2]+Y*u)}}i.addGroup(I,r.length/3-I,0)}function be(){const I=r.length/3;let Ce=0;Fe(U,Ce),Ce+=U.length;for(let oe=0,xe=F.length;oe<xe;oe++){const ne=F[oe];Fe(ne,Ce),Ce+=ne.length}i.addGroup(I,r.length/3-I,1)}function Fe(I,Ce){let oe=I.length;for(;--oe>=0;){const xe=oe;let ne=oe-1;ne<0&&(ne=I.length-1);for(let Ge=0,Re=u+v*2;Ge<Re;Ge++){const b=Y*Ge,T=Y*(Ge+1),V=Ce+xe+b,he=Ce+ne+b,D=Ce+ne+T,k=Ce+xe+T;nt(V,he,D,k)}}}function Pe(I,Ce,oe){l.push(I),l.push(Ce),l.push(oe)}function Ye(I,Ce,oe){Be(I),Be(Ce),Be(oe);const xe=r.length/3,ne=m.generateTopUV(i,r,xe-3,xe-2,xe-1);Qe(ne[0]),Qe(ne[1]),Qe(ne[2])}function nt(I,Ce,oe,xe){Be(I),Be(Ce),Be(xe),Be(Ce),Be(oe),Be(xe);const ne=r.length/3,Ge=m.generateSideWallUV(i,r,ne-6,ne-3,ne-2,ne-1);Qe(Ge[0]),Qe(Ge[1]),Qe(Ge[3]),Qe(Ge[1]),Qe(Ge[2]),Qe(Ge[3])}function Be(I){r.push(l[I*3+0]),r.push(l[I*3+1]),r.push(l[I*3+2])}function Qe(I){s.push(I.x),s.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return yA(n,i,e)}static fromJSON(e,n){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=n[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Tc[r.type]().fromJSON(r)),new bc(i,e.options)}}const _A={generateTopUV:function(t,e,n,i,r){const s=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new ge(s,o),new ge(a,l),new ge(c,u)]},generateSideWallUV:function(t,e,n,i,r,s){const o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[r*3],p=e[r*3+1],_=e[r*3+2],y=e[s*3],v=e[s*3+1],f=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-h),new ge(d,1-_),new ge(y,1-f)]:[new ge(a,1-l),new ge(u,1-h),new ge(p,1-_),new ge(v,1-f)]}};function yA(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){const s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class Qc extends Dd{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Qc(e.radius,e.detail)}}class on extends Ht{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new L,d=new L,p=[],_=[],y=[],v=[];for(let f=0;f<=i;f++){const m=[],g=f/i;let x=0;f===0&&o===0?x=.5/n:f===i&&l===Math.PI&&(x=-.5/n);for(let C=0;C<=n;C++){const w=C/n;h.x=-e*Math.cos(r+w*s)*Math.sin(o+g*a),h.y=e*Math.cos(o+g*a),h.z=e*Math.sin(r+w*s)*Math.sin(o+g*a),_.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),v.push(w+x,1-g),m.push(c++)}u.push(m)}for(let f=0;f<i;f++)for(let m=0;m<n;m++){const g=u[f][m+1],x=u[f][m],C=u[f+1][m],w=u[f+1][m+1];(f!==0||o>0)&&p.push(g,x,w),(f!==i-1||l<Math.PI)&&p.push(x,C,w)}this.setIndex(p),this.setAttribute("position",new gt(_,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Oi extends Ht{constructor(e=new F_(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(n,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new ge;let u=new L;const h=[],d=[],p=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2));function y(){for(let g=0;g<n;g++)v(g);v(s===!1?n:0),m(),f()}function v(g){u=e.getPointAt(g/n,u);const x=o.normals[g],C=o.binormals[g];for(let w=0;w<=r;w++){const E=w/r*Math.PI*2,P=Math.sin(E),S=-Math.cos(E);l.x=S*x.x+P*C.x,l.y=S*x.y+P*C.y,l.z=S*x.z+P*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function f(){for(let g=1;g<=n;g++)for(let x=1;x<=r;x++){const C=(r+1)*(g-1)+(x-1),w=(r+1)*g+(x-1),E=(r+1)*g+x,P=(r+1)*(g-1)+x;_.push(C,w,P),_.push(w,E,P)}}function m(){for(let g=0;g<=n;g++)for(let x=0;x<=r;x++)c.x=g/n,c.y=x/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Oi(new Tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class tt extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=h_,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const S0={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class xA{constructor(e,n,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const p=c[h],_=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null}}}const SA=new xA;class Nd{constructor(e){this.manager=e!==void 0?e:SA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Nd.DEFAULT_MATERIAL_NAME="__DEFAULT";class MA extends Nd{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=S0.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){n&&n(o),s.manager.itemEnd(e)},0),o;const a=Ma("img");function l(){u(),S0.add(e,this),n&&n(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class EA extends Nd{constructor(e){super(e)}load(e,n,i,r){const s=new wn,o=new MA(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}}class Id extends Gt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}}class H_ extends Id{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const cf=new Mt,M0=new L,E0=new L;class V_{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Md,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;M0.setFromMatrixPosition(e.matrixWorld),n.position.copy(M0),E0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(E0),n.updateMatrixWorld(),cf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(cf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const w0=new Mt,Fo=new L,uf=new L;class wA extends V_{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new Pt(2,1,1,1),new Pt(0,1,1,1),new Pt(3,1,1,1),new Pt(1,1,1,1),new Pt(3,0,1,1),new Pt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,n=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Fo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Fo),uf.copy(i.position),uf.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(uf),i.updateMatrixWorld(),r.makeTranslation(-Fo.x,-Fo.y,-Fo.z),w0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(w0)}}class W_ extends Id{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new wA}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class TA extends V_{constructor(){super(new Ed(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rc extends Id{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new TA}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class AA{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=T0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=T0();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function T0(){return(typeof performance>"u"?Date:performance).now()}class CA{constructor(e,n,i=0,r=1/0){this.ray=new qc(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Sd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}intersectObject(e,n=!0,i=[]){return yh(e,this,i,n),i.sort(A0),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)yh(e[r],this,i,n);return i.sort(A0),i}}function A0(t,e){return t.distance-e.distance}function yh(t,e,n,i){if(t.layers.test(e.layers)&&t.raycast(e,n),i===!0){const r=t.children;for(let s=0,o=r.length;s<o;s++)yh(r[s],e,n,!0)}}class C0{constructor(e=1,n=0,i=0){return this.radius=e,this.phi=n,this.theta=i,this}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qt(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gd);const b0={type:"change"},ff={type:"start"},R0={type:"end"},Cl=new qc,P0=new nr,bA=Math.cos(70*Vl.DEG2RAD);class X_ extends ns{constructor(e,n){super(),this.object=e,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:os.ROTATE,MIDDLE:os.DOLLY,RIGHT:os.PAN},this.touches={ONE:as.ROTATE,TWO:as.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(R){R.addEventListener("keydown",Q),this._domElementKeyEvents=R},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Q),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(b0),i.update(),s=r.NONE},this.update=function(){const R=new L,se=new Xi().setFromUnitVectors(e.up,new L(0,1,0)),Le=se.clone().invert(),Ue=new L,ye=new Xi,O=new L,Me=2*Math.PI;return function(me=null){const Ee=i.object.position;R.copy(Ee).sub(i.target),R.applyQuaternion(se),a.setFromVector3(R),i.autoRotate&&s===r.NONE&&X(M(me)),i.enableDamping?(a.theta+=l.theta*i.dampingFactor,a.phi+=l.phi*i.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let De=i.minAzimuthAngle,Se=i.maxAzimuthAngle;isFinite(De)&&isFinite(Se)&&(De<-Math.PI?De+=Me:De>Math.PI&&(De-=Me),Se<-Math.PI?Se+=Me:Se>Math.PI&&(Se-=Me),De<=Se?a.theta=Math.max(De,Math.min(Se,a.theta)):a.theta=a.theta>(De+Se)/2?Math.max(De,a.theta):Math.min(Se,a.theta)),a.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,a.phi)),a.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(u,i.dampingFactor):i.target.add(u),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&w||i.object.isOrthographicCamera?a.radius=J(a.radius):a.radius=J(a.radius*c),R.setFromSpherical(a),R.applyQuaternion(Le),Ee.copy(i.target).add(R),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,u.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),u.set(0,0,0));let Ze=!1;if(i.zoomToCursor&&w){let it=null;if(i.object.isPerspectiveCamera){const Xe=R.length();it=J(Xe*c);const ot=Xe-it;i.object.position.addScaledVector(x,ot),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){const Xe=new L(C.x,C.y,0);Xe.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Ze=!0;const ot=new L(C.x,C.y,0);ot.unproject(i.object),i.object.position.sub(ot).add(Xe),i.object.updateMatrixWorld(),it=R.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;it!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(it).add(i.object.position):(Cl.origin.copy(i.object.position),Cl.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(Cl.direction))<bA?e.lookAt(i.target):(P0.setFromNormalAndCoplanarPoint(i.object.up,i.target),Cl.intersectPlane(P0,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Ze=!0);return c=1,w=!1,Ze||Ue.distanceToSquared(i.object.position)>o||8*(1-ye.dot(i.object.quaternion))>o||O.distanceToSquared(i.target)>0?(i.dispatchEvent(b0),Ue.copy(i.object.position),ye.copy(i.object.quaternion),O.copy(i.target),!0):!1}}(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",ce),i.domElement.removeEventListener("pointerdown",b),i.domElement.removeEventListener("pointercancel",V),i.domElement.removeEventListener("wheel",k),i.domElement.removeEventListener("pointermove",T),i.domElement.removeEventListener("pointerup",V),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",Q),i._domElementKeyEvents=null)};const i=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=r.NONE;const o=1e-6,a=new C0,l=new C0;let c=1;const u=new L,h=new ge,d=new ge,p=new ge,_=new ge,y=new ge,v=new ge,f=new ge,m=new ge,g=new ge,x=new L,C=new ge;let w=!1;const E=[],P={};let S=!1;function M(R){return R!==null?2*Math.PI/60*i.autoRotateSpeed*R:2*Math.PI/60/60*i.autoRotateSpeed}function F(R){const se=Math.abs(R*.01);return Math.pow(.95,i.zoomSpeed*se)}function X(R){l.theta-=R}function te(R){l.phi-=R}const U=function(){const R=new L;return function(Le,Ue){R.setFromMatrixColumn(Ue,0),R.multiplyScalar(-Le),u.add(R)}}(),W=function(){const R=new L;return function(Le,Ue){i.screenSpacePanning===!0?R.setFromMatrixColumn(Ue,1):(R.setFromMatrixColumn(Ue,0),R.crossVectors(i.object.up,R)),R.multiplyScalar(Le),u.add(R)}}(),Y=function(){const R=new L;return function(Le,Ue){const ye=i.domElement;if(i.object.isPerspectiveCamera){const O=i.object.position;R.copy(O).sub(i.target);let Me=R.length();Me*=Math.tan(i.object.fov/2*Math.PI/180),U(2*Le*Me/ye.clientHeight,i.object.matrix),W(2*Ue*Me/ye.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(U(Le*(i.object.right-i.object.left)/i.object.zoom/ye.clientWidth,i.object.matrix),W(Ue*(i.object.top-i.object.bottom)/i.object.zoom/ye.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}}();function ie(R){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c/=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function B(R){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c*=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function q(R,se){if(!i.zoomToCursor)return;w=!0;const Le=i.domElement.getBoundingClientRect(),Ue=R-Le.left,ye=se-Le.top,O=Le.width,Me=Le.height;C.x=Ue/O*2-1,C.y=-(ye/Me)*2+1,x.set(C.x,C.y,1).unproject(i.object).sub(i.object.position).normalize()}function J(R){return Math.max(i.minDistance,Math.min(i.maxDistance,R))}function re(R){h.set(R.clientX,R.clientY)}function ue(R){q(R.clientX,R.clientX),f.set(R.clientX,R.clientY)}function $(R){_.set(R.clientX,R.clientY)}function de(R){d.set(R.clientX,R.clientY),p.subVectors(d,h).multiplyScalar(i.rotateSpeed);const se=i.domElement;X(2*Math.PI*p.x/se.clientHeight),te(2*Math.PI*p.y/se.clientHeight),h.copy(d),i.update()}function be(R){m.set(R.clientX,R.clientY),g.subVectors(m,f),g.y>0?ie(F(g.y)):g.y<0&&B(F(g.y)),f.copy(m),i.update()}function Fe(R){y.set(R.clientX,R.clientY),v.subVectors(y,_).multiplyScalar(i.panSpeed),Y(v.x,v.y),_.copy(y),i.update()}function Pe(R){q(R.clientX,R.clientY),R.deltaY<0?B(F(R.deltaY)):R.deltaY>0&&ie(F(R.deltaY)),i.update()}function Ye(R){let se=!1;switch(R.code){case i.keys.UP:R.ctrlKey||R.metaKey||R.shiftKey?te(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):Y(0,i.keyPanSpeed),se=!0;break;case i.keys.BOTTOM:R.ctrlKey||R.metaKey||R.shiftKey?te(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):Y(0,-i.keyPanSpeed),se=!0;break;case i.keys.LEFT:R.ctrlKey||R.metaKey||R.shiftKey?X(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):Y(i.keyPanSpeed,0),se=!0;break;case i.keys.RIGHT:R.ctrlKey||R.metaKey||R.shiftKey?X(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):Y(-i.keyPanSpeed,0),se=!0;break}se&&(R.preventDefault(),i.update())}function nt(R){if(E.length===1)h.set(R.pageX,R.pageY);else{const se=pe(R),Le=.5*(R.pageX+se.x),Ue=.5*(R.pageY+se.y);h.set(Le,Ue)}}function Be(R){if(E.length===1)_.set(R.pageX,R.pageY);else{const se=pe(R),Le=.5*(R.pageX+se.x),Ue=.5*(R.pageY+se.y);_.set(Le,Ue)}}function Qe(R){const se=pe(R),Le=R.pageX-se.x,Ue=R.pageY-se.y,ye=Math.sqrt(Le*Le+Ue*Ue);f.set(0,ye)}function I(R){i.enableZoom&&Qe(R),i.enablePan&&Be(R)}function Ce(R){i.enableZoom&&Qe(R),i.enableRotate&&nt(R)}function oe(R){if(E.length==1)d.set(R.pageX,R.pageY);else{const Le=pe(R),Ue=.5*(R.pageX+Le.x),ye=.5*(R.pageY+Le.y);d.set(Ue,ye)}p.subVectors(d,h).multiplyScalar(i.rotateSpeed);const se=i.domElement;X(2*Math.PI*p.x/se.clientHeight),te(2*Math.PI*p.y/se.clientHeight),h.copy(d)}function xe(R){if(E.length===1)y.set(R.pageX,R.pageY);else{const se=pe(R),Le=.5*(R.pageX+se.x),Ue=.5*(R.pageY+se.y);y.set(Le,Ue)}v.subVectors(y,_).multiplyScalar(i.panSpeed),Y(v.x,v.y),_.copy(y)}function ne(R){const se=pe(R),Le=R.pageX-se.x,Ue=R.pageY-se.y,ye=Math.sqrt(Le*Le+Ue*Ue);m.set(0,ye),g.set(0,Math.pow(m.y/f.y,i.zoomSpeed)),ie(g.y),f.copy(m);const O=(R.pageX+se.x)*.5,Me=(R.pageY+se.y)*.5;q(O,Me)}function Ge(R){i.enableZoom&&ne(R),i.enablePan&&xe(R)}function Re(R){i.enableZoom&&ne(R),i.enableRotate&&oe(R)}function b(R){i.enabled!==!1&&(E.length===0&&(i.domElement.setPointerCapture(R.pointerId),i.domElement.addEventListener("pointermove",T),i.domElement.addEventListener("pointerup",V)),le(R),R.pointerType==="touch"?ae(R):he(R))}function T(R){i.enabled!==!1&&(R.pointerType==="touch"?z(R):D(R))}function V(R){_e(R),E.length===0&&(i.domElement.releasePointerCapture(R.pointerId),i.domElement.removeEventListener("pointermove",T),i.domElement.removeEventListener("pointerup",V)),i.dispatchEvent(R0),s=r.NONE}function he(R){let se;switch(R.button){case 0:se=i.mouseButtons.LEFT;break;case 1:se=i.mouseButtons.MIDDLE;break;case 2:se=i.mouseButtons.RIGHT;break;default:se=-1}switch(se){case os.DOLLY:if(i.enableZoom===!1)return;ue(R),s=r.DOLLY;break;case os.ROTATE:if(R.ctrlKey||R.metaKey||R.shiftKey){if(i.enablePan===!1)return;$(R),s=r.PAN}else{if(i.enableRotate===!1)return;re(R),s=r.ROTATE}break;case os.PAN:if(R.ctrlKey||R.metaKey||R.shiftKey){if(i.enableRotate===!1)return;re(R),s=r.ROTATE}else{if(i.enablePan===!1)return;$(R),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(ff)}function D(R){switch(s){case r.ROTATE:if(i.enableRotate===!1)return;de(R);break;case r.DOLLY:if(i.enableZoom===!1)return;be(R);break;case r.PAN:if(i.enablePan===!1)return;Fe(R);break}}function k(R){i.enabled===!1||i.enableZoom===!1||s!==r.NONE||(R.preventDefault(),i.dispatchEvent(ff),Pe(ee(R)),i.dispatchEvent(R0))}function ee(R){const se=R.deltaMode,Le={clientX:R.clientX,clientY:R.clientY,deltaY:R.deltaY};switch(se){case 1:Le.deltaY*=16;break;case 2:Le.deltaY*=100;break}return R.ctrlKey&&!S&&(Le.deltaY*=10),Le}function Z(R){R.key==="Control"&&(S=!0,document.addEventListener("keyup",K,{passive:!0,capture:!0}))}function K(R){R.key==="Control"&&(S=!1,document.removeEventListener("keyup",K,{passive:!0,capture:!0}))}function Q(R){i.enabled===!1||i.enablePan===!1||Ye(R)}function ae(R){switch(ve(R),E.length){case 1:switch(i.touches.ONE){case as.ROTATE:if(i.enableRotate===!1)return;nt(R),s=r.TOUCH_ROTATE;break;case as.PAN:if(i.enablePan===!1)return;Be(R),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(i.touches.TWO){case as.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;I(R),s=r.TOUCH_DOLLY_PAN;break;case as.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;Ce(R),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(ff)}function z(R){switch(ve(R),s){case r.TOUCH_ROTATE:if(i.enableRotate===!1)return;oe(R),i.update();break;case r.TOUCH_PAN:if(i.enablePan===!1)return;xe(R),i.update();break;case r.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Ge(R),i.update();break;case r.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;Re(R),i.update();break;default:s=r.NONE}}function ce(R){i.enabled!==!1&&R.preventDefault()}function le(R){E.push(R.pointerId)}function _e(R){delete P[R.pointerId];for(let se=0;se<E.length;se++)if(E[se]==R.pointerId){E.splice(se,1);return}}function ve(R){let se=P[R.pointerId];se===void 0&&(se=new ge,P[R.pointerId]=se),se.set(R.pageX,R.pageY)}function pe(R){const se=R.pointerId===E[0]?E[1]:E[0];return P[se]}i.domElement.addEventListener("contextmenu",ce),i.domElement.addEventListener("pointerdown",b),i.domElement.addEventListener("pointercancel",V),i.domElement.addEventListener("wheel",k,{passive:!1}),document.addEventListener("keydown",Z,{passive:!0,capture:!0}),this.update()}}const RA={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class $c{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const PA=new Ed(-1,1,1,-1,0,1);class LA extends Ht{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}}const DA=new LA;class NA{constructor(e){this._mesh=new we(DA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,PA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Aa extends $c{constructor(e,n){super(),this.textureID=n!==void 0?n:"tDiffuse",e instanceof ji?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=M_.clone(e.uniforms),this.material=new ji({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new NA(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class L0 extends $c{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class IA extends $c{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class j_{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new ge);this._width=i.width,this._height=i.height,n=new Er(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:co}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Aa(RA),this.copyPass.material.blending=ki,this.clock=new AA}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}L0!==void 0&&(o instanceof L0?i=!0:o instanceof IA&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Y_ extends $c{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qe}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}class q_ extends Ad{constructor(e=null){super();const n=new wr;n.deleteAttribute("uv");const i=new tt({side:En}),r=new tt;let s=5;e!==null&&e._useLegacyLights===!1&&(s=900);const o=new W_(16777215,s,28,2);o.position.set(.418,16.199,.3),this.add(o);const a=new we(n,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const l=new we(n,r);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);const c=new we(n,r);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);const u=new we(n,r);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);const h=new we(n,r);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);const d=new we(n,r);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);const p=new we(n,r);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);const _=new we(n,Rs(50));_.position.set(-16.116,14.37,8.208),_.scale.set(.1,2.428,2.739),this.add(_);const y=new we(n,Rs(50));y.position.set(-16.109,18.021,-8.207),y.scale.set(.1,2.425,2.751),this.add(y);const v=new we(n,Rs(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const f=new we(n,Rs(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const m=new we(n,Rs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const g=new we(n,Rs(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(n=>{n.isMesh&&(e.add(n.geometry),e.add(n.material))});for(const n of e)n.dispose()}}function Rs(t){const e=new Zc;return e.color.setScalar(t),e}const Z_={uniforms:{tDiffuse:{value:null},time:{value:0},res:{value:[1,1]}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float time; uniform vec2 res; varying vec2 vUv;
    float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
    void main(){
      vec2 uv=vUv;
      // per-line jitter
      float line=floor(uv.y*240.0);
      float j=(hash(vec2(line,floor(time*14.0)))-0.5)*0.0016;
      uv.x+=j;
      // slow rolling tracking band
      float by=fract(1.0-time*0.06);
      float band=smoothstep(0.07,0.0,abs(uv.y-by));
      uv.x+=band*sin(uv.y*90.0+time*40.0)*0.006;
      // rare glitch tear
      float tear=step(0.985,hash(vec2(floor(time*3.0),7.0)));
      float ty=hash(vec2(floor(time*3.0),3.0));
      uv.x+=tear*smoothstep(0.04,0.0,abs(uv.y-ty))*0.03;
      // head-switching wobble at bottom
      float bot=smoothstep(0.05,0.0,uv.y);
      uv.x+=bot*sin(uv.y*60.0+time*20.0)*0.005;
      // chromatic aberration + horizontal colour bleed
      float ca=0.0013+band*0.004;
      vec3 c;
      c.r=texture2D(tDiffuse,uv+vec2(ca,0.0)).r;
      c.g=texture2D(tDiffuse,uv).g;
      c.b=texture2D(tDiffuse,uv-vec2(ca,0.0)).b;
      vec3 bleed=texture2D(tDiffuse,uv+vec2(0.004,0.0)).rgb*0.5+texture2D(tDiffuse,uv-vec2(0.004,0.0)).rgb*0.5;
      c=mix(c,bleed,0.15);
      // tape tone: soft desat, warm lift
      float l=dot(c,vec3(0.299,0.587,0.114));
      c=mix(vec3(l),c,1.06);
      c*=vec3(1.06,1.0,1.05);
      // scanlines
      float sl=0.94+0.06*sin(uv.y*res.y*3.14159);
      c*=sl;
      // grain
      float g=hash(uv*res+fract(time)*100.0);
      c+=(g-0.5)*0.07;
      // bottom noise strip
      c+=bot*hash(vec2(floor(uv.x*res.x*0.5),floor(time*30.0)))*0.14;
      // vignette
      vec2 q=vUv-0.5; float v=1.0-dot(q,q)*0.7;
      c*=clamp(v,0.0,1.0);
      gl_FragColor=vec4(c,1.0);
    }`},xh=" .,:;-~=+*xo#%@";function UA(){const t=xh.length,e=24,n=document.createElement("canvas");n.width=t*e,n.height=e;const i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,n.width,n.height),i.fillStyle="#fff",i.font=`bold ${Math.round(e*.9)}px "Courier New", monospace`,i.textAlign="center",i.textBaseline="middle";for(let s=0;s<t;s++)i.fillText(xh[s],s*e+e/2,e/2+1);const r=new ho(n);return r.minFilter=bn,r.magFilter=bn,r.generateMipmaps=!1,r}const K_=()=>({uniforms:{tDiffuse:{value:null},res:{value:new ge(1,1)},cell:{value:7},atlas:{value:UA()},n:{value:xh.length},amount:{value:.6}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse, atlas; uniform vec2 res; uniform float cell, n, amount; varying vec2 vUv;
    void main(){
      vec4 o = texture2D(tDiffuse, vUv);
      vec2 px = vUv * res;
      vec2 id = floor(px / cell);
      vec2 ctr = (id + 0.5) * cell / res;
      vec2 d = 0.25 * cell / res;
      vec3 c = (texture2D(tDiffuse, ctr + vec2(-d.x,-d.y)).rgb + texture2D(tDiffuse, ctr + vec2(d.x,-d.y)).rgb + texture2D(tDiffuse, ctr + vec2(-d.x,d.y)).rgb + texture2D(tDiffuse, ctr + vec2(d.x,d.y)).rgb) * 0.25;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      float idx = floor(clamp(pow(l, 0.8) * 1.6, 0.0, 0.999) * n);
      vec2 f = fract(px / cell);
      float m = texture2D(atlas, vec2((idx + f.x) / n, f.y)).r;
      vec3 a = c * (0.25 + 1.9 * m) * (0.5 + 0.9 * l + 0.4);
      gl_FragColor = vec4(mix(o.rgb, a, amount), 1.0);
    }`});function Sh(t=16171987,e=16774382,n=15765424){const i=new ke,r=1.5,s=.09,o=.98,a=(E,P,S,M,F,X,te)=>{const U=new sn(E,s,P,72,14,!0),W=U.attributes.position;for(let ie=0;ie<W.count;ie++){const B=W.getX(ie),q=W.getY(ie),J=W.getZ(ie),re=Math.atan2(J,B),ue=(q+P/2)/P,$=1+F*Math.sin(S*re+ue*1.5)*(.15+ue)+.02*Math.sin(re*3+ue*9);W.setXYZ(ie,B*$,q+(ue>.97?M*Math.abs(Math.sin(S*.5*re))-M*.5:0),J*$)}U.computeVertexNormals();const Y=new we(U,X);return Y.position.y=te+P/2,Y},l=new tt({color:t,roughness:.85,side:dt}),c=new tt({color:e,roughness:.7,side:dt,transparent:!0,opacity:.93});i.add(a(o,r,14,.14,.1,l,-.55));const u=a(o*.8,r*.72,18,.1,.06,c,-.55+.08);u.scale.setScalar(1.015),i.add(u);const h=new tt({color:n,roughness:.25,metalness:.1,emissive:n,emissiveIntensity:.06});new tt({color:16774904,roughness:.4});const d=-.02,p=s+(d+.55)/r*(o-s)+.03,_=new we(new sn(p+.02,p-.015,.1,48,1,!0),h);_.material.side=dt,_.position.y=d,i.add(_);const y=new ke;y.position.set(0,d+.02,p+.04),y.scale.setScalar(1.15);const f=(E=>{const P=new gh;P.moveTo(0,0),P.bezierCurveTo(.08,.3,.38,.36,.5,.18),P.bezierCurveTo(.58,.04,.56,-.14,.46,-.22),P.bezierCurveTo(.3,-.3,.08,-.14,0,0);const S=new Ac,M=[.3,.08],F=[];for(let X=0;X<24;X++){const te=X/24*Math.PI*2;F.push([M[0]+Math.cos(te)*.15*E,M[1]+Math.sin(te)*.085*E*(1+.25*Math.cos(te))])}return S.moveTo(F[0][0],F[0][1]),F.slice(1).forEach(X=>S.lineTo(X[0],X[1])),S.closePath(),P.holes.push(S),new bc(P,{depth:.02,bevelEnabled:!0,bevelSize:.012,bevelThickness:.014,bevelSegments:3,curveSegments:20})})(1),m=new gh;m.moveTo(-.05,0),m.lineTo(.05,0),m.bezierCurveTo(.07,-.2,.08,-.35,.09,-.52),m.lineTo(0,-.43),m.lineTo(-.09,-.52),m.bezierCurveTo(-.08,-.35,-.07,-.2,-.05,0);const g=new bc(m,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),x=h.clone();x.side=dt,[-1,1].forEach(E=>{const P=new we(g,x);P.position.set(E*.05,-.04,-.005),P.rotation.z=E*.28,y.add(P);const S=new we(f,x);S.scale.x=E,S.rotation.z=E*.12,S.position.z=.012,y.add(S)});const C=new we(new on(.075,16,12),h);C.scale.set(1.15,1,.75),C.position.set(0,0,.04),y.add(C),i.add(y);const w=new tt({color:16775925,roughness:.2,metalness:.2});for(let E=0;E<18;E++){const P=E/18*Math.PI*2,S=new we(new on(.028,8,6),w),M=o*.8*1.02*.99;S.position.set(Math.cos(P)*M,-.55+.08+r*.72,Math.sin(P)*M),i.add(S)}return i}const Fr=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),bi=t=>(t=Fr(t),t*t*(3-2*t)),D0=[13111342,15622042,15908884,11111128,15624716,16052196,8130350,15900798,9226319];function jn(t,e,n,i,r=0){const s=new Si(1,1,14,16),o=s.attributes.position,a=[];for(let l=0;l<o.count;l++){const c=o.getX(l)+.5,u=o.getY(l)+.5,h=r?Math.pow(Math.sin(Math.PI*(.1+.8*Math.pow(u,1.15))),1):Math.pow(Math.sin(Math.PI*(.04+.92*Math.pow(u,.8))),.42),d=e*(r?.15+.85*h:.12+.88*h),p=(c-.5)*2*d,_=u*t;let y=-n*Math.pow((c-.5)*2,2)*e*(.4+u)+i*Math.pow(u,3)*t;r||(y+=.045*t*Math.sin(c*11+t*7)*Math.pow(u,2.2)),o.setXYZ(l,p,_,y);let v;r?v=.62+.38*(1-Math.abs(c-.5)*2)*.6+.15*Math.pow(Math.cos((c-.5)*40),2)*u:(v=.34+.66*Math.pow(u,.75),v*=.93+.07*Math.cos(c*34+u*3),v+=.1*Math.pow(Math.abs(c-.5)*2,3)*u),v=Math.min(1,v),a.push(v,v,v)}return s.setAttribute("color",new gt(a,3)),s.computeVertexNormals(),s}function OA(t,e,n={}){const i=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=new Td({canvas:t,antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),r.toneMapping=vd,r.toneMappingExposure=1;const s=new Ad;s.background=new qe(1311759);const o=new Rn(38,1,.1,60);{const fe=new Mc(r);s.environment=fe.fromScene(new q_,.04).texture,s.environmentIntensity=.75}s.add(new H_(16771312,1706516,.5));const a=new Rc(16773344,1.8);a.position.set(3,5,5),s.add(a);const l=new Rc(16740256,1);l.position.set(-5,2,-4),s.add(l);const c=new W_(16762024,3,12);c.position.set(-2,0,4),s.add(c);const u=new ke;s.add(u),u.position.y=.15;const h=[],d=[],p=new Array(40).fill(0),_=new Array(40).fill(0),y=new L(0,-.55,0),v=1.62,f=[],m=(fe,Ae)=>f.push(new L(Math.sin(fe)*Math.cos(Ae),Math.cos(fe),Math.sin(fe)*Math.sin(Ae)));[[0,1],[.5,6],[.98,10],[1.4,13]].forEach(([fe,Ae],ze)=>{for(let ft=0;ft<Ae;ft++)m(fe,ft/Ae*Math.PI*2+ze*.5)});const x=f.map((fe,Ae)=>D0[Ae*4%9]),C=f.map((fe,Ae)=>Ae===0?.74:Ae<7?.7:Ae<17?.66:.6),w=new tt({color:3894060,roughness:.65,metalness:0}),E=new tt({color:7027242,roughness:.6}),P=new tt({color:3115580,roughness:.5,side:dt,vertexColors:!0}),S=jn(.55,.2,.15,-.3,1),M=[jn(.36,.24,.7,0),jn(.46,.32,.55,.05),jn(.56,.4,.42,.12),jn(.64,.48,.3,.2)],F=new L(0,-2.3,0),X=new Ld(.022,.08,5);f.forEach((fe,Ae)=>{const ze=x[Ae],ft=[.55,.72,.88,1].map(Dt=>new tt({color:new qe(ze).multiplyScalar(Dt),roughness:.42,metalness:0,side:dt,vertexColors:!0,emissive:new qe(ze),emissiveIntensity:.04})),A=new ke;A.position.copy(F),u.add(A);const H=new ke;H.position.copy(F).multiplyScalar(-1),A.add(H),d.push(A);const N=C[Ae]*.62,G=y.clone().addScaledVector(fe,v),j=G.clone().addScaledVector(fe,-.18),Oe=F.clone().lerp(j,.55);Oe.x+=(Ae%2?.15:-.15)*.5,Oe.z+=(Ae%3-1)*.12;const Ve=F.clone().add(new L((Math.random()-.5)*.14,0,(Math.random()-.5)*.14)),et=new ur([Ve,Ve.clone().lerp(j,.3),Oe,j]),rt=new we(new Oi(et,48,.042,8,!1),w);H.add(rt);const at=[];for(let Dt=0;Dt<6;Dt++){const ct=.12+Dt*.07+Math.random()*.03,$e=new we(X,E);$e.position.copy(et.getPoint(ct));const In=Math.random()*Math.PI*2,_t=new L(Math.cos(In),.5,Math.sin(In)).normalize();$e.position.addScaledVector(_t,.03),$e.quaternion.setFromUnitVectors(new L(0,1,0),_t),$e.visible=!1,H.add($e),at.push({m:$e,u:ct})}const je=new ke;H.add(je),je.quaternion.setFromUnitVectors(new L(0,1,0),fe);const st={group:H,head:je,petals:[],curve:et,stem:rt,leaves:[],thorns:at,delay:.15+Ae*.07,size:N,hover:0,pulse:0,pick:null,dir:fe,color:ze},Et=24;for(let Dt=0;Dt<Et;Dt++){const ct=Dt/(Et-1),$e=new ke;$e.rotation.y=Dt*2.39996;const In=new ke;In.position.set(0,-.02+.06*(1-ct),.02+.13*ct);const _t=new we(M[Math.min(3,Math.floor(ct*4))],ft[Math.min(3,Math.floor(ct*4))]);_t.scale.setScalar(N*(.7+.3*Math.sin(ct*3))),In.add(_t),$e.add(In),je.add($e),st.petals.push({piv:In,k:ct,closed:.06+.2*ct,open:.2+1.2*Math.pow(ct,1.1)})}const cn=new we(new on(.07,12,8),w);cn.position.y=-.02,je.add(cn),[.35,.58].forEach((Dt,ct)=>{const $e=new we(S,P),In=et.getPoint(Dt);$e.position.copy(In),$e.rotation.set(0,Ae*1.9+ct*3.1,0),$e.rotateX(1-ct*.2),$e.scale.setScalar(.001),H.add($e),st.leaves.push({m:$e,u:Dt,s:1-ct*.15})});const Lt=new we(new on(.5*N,12,8),new Zc({visible:!1}));Lt.position.copy(G),Lt.userData.rose=Ae,H.add(Lt),st.pick=Lt,h.push(st)});const te=Sh();te.position.set(0,-1.85,0),te.scale.setScalar(.001),u.add(te);const U=new ke,W=new ke;W.position.copy(F),u.add(W);const Y=new ke;Y.position.copy(F).multiplyScalar(-1),W.add(Y);const ie=640,B=new N_(new Qc(.026,1),new tt({color:16777215,roughness:.7,emissive:8943496,emissiveIntensity:.25}),ie),q=[],J=new tt({color:5208634,roughness:.8}),re=[16777215,16777215,16777215,16771314,15129855,16775120];for(let fe=0;fe<68;fe++){const Ae=Math.random()*1.5,ze=Math.random()*Math.PI*2,ft=v-.05+Math.random()*.55,A=new L(Math.sin(Ae)*Math.cos(ze)*ft,y.y+Math.cos(Ae)*ft,Math.sin(Ae)*Math.sin(ze)*ft),H=F.clone().add(new L((Math.random()-.5)*.1,0,(Math.random()-.5)*.1)),N=new ur([H,H.clone().lerp(A,.45),A]);Y.add(new we(new Oi(N,12,.009,4,!1),J));for(let G=0;G<9;G++)q.push(A.clone().add(new L((Math.random()-.5)*.34,(Math.random()-.5)*.3,(Math.random()-.5)*.34)))}{const fe=new qe;for(let Ae=0;Ae<ie&&Ae<q.length;Ae++)fe.setHex(re[Ae%re.length]),B.setColorAt(Ae,fe)}B.count=Math.min(ie,q.length),Y.add(B);const ue=[],$=jn(.22,.14,.4,.2);for(let fe=0;fe<60;fe++){const Ae=new we($,new tt({color:16777215,side:dt,vertexColors:!0,roughness:.5}));Ae.visible=!1,s.add(Ae),ue.push({m:Ae,v:new L,spin:new L,born:-99})}let de=0;const be=90,Fe=new Ht,Pe=new Float32Array(be*3),Ye=[];for(let fe=0;fe<be;fe++)Pe[fe*3]=(Math.random()-.5)*7,Pe[fe*3+1]=(Math.random()-.5)*6,Pe[fe*3+2]=(Math.random()-.5)*4,Ye.push(Math.random()*10);Fe.setAttribute("position",new tn(Pe,3));const nt=new Xl(Fe,new ea({color:16763352,size:.02,transparent:!0,opacity:0,depthWrite:!1,blending:ar}));s.add(nt);const Be=new ke;Be.position.copy(F),u.add(Be);const Qe=jn(1.1,.34,.12,-.25,1),I=[];for(let fe=0;fe<26;fe++){const Ae=new we(Qe,P),ze=fe/26*Math.PI*2+fe%2*.12;Ae.rotation.order="YXZ",Ae.rotation.y=ze,Ae.rotation.x=1.15-fe%3*.28,Ae.position.set(0,1.3+fe%3*.12,0),Ae.scale.setScalar(.001),Be.add(Ae),I.push({m:Ae,d:1.6+fe*.04})}const Ce=(fe,Ae)=>{const ze=document.createElement("canvas");ze.width=ze.height=128;const ft=ze.getContext("2d"),A=ft.createRadialGradient(64,64,0,64,64,64);return A.addColorStop(0,fe),A.addColorStop(1,Ae),ft.fillStyle=A,ft.fillRect(0,0,128,128),new ho(ze)},oe=new ph(new wc({map:Ce("rgba(255,90,150,0.55)","rgba(255,90,150,0)"),transparent:!0,depthWrite:!1,blending:ar}));oe.scale.set(11,11,1),oe.position.set(0,.3,-3),s.add(oe);const xe=new ph(new wc({map:Ce("rgba(255,170,60,0.35)","rgba(255,170,60,0)"),transparent:!0,depthWrite:!1,blending:ar}));xe.scale.set(7,7,1),xe.position.set(-1.5,1.2,-2.5),s.add(xe);const ne=70,Ge=new Ht,Re=new Float32Array(ne*3),b=new Float32Array(ne*3),T=[],V=new qe;for(let fe=0;fe<ne;fe++)Re[fe*3]=(Math.random()-.5)*9,Re[fe*3+1]=(Math.random()-.5)*7,Re[fe*3+2]=-2+Math.random()*5,V.setHex(D0[fe%9]),b.set([V.r,V.g,V.b],fe*3),T.push(Math.random()*10);Ge.setAttribute("position",new tn(Re,3)),Ge.setAttribute("color",new tn(b,3));const he=new Xl(Ge,new ea({size:.22,map:Ce("rgba(255,255,255,0.9)","rgba(255,255,255,0)"),vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:ar}));s.add(he);const D=(()=>{const fe=document.createElement("canvas");fe.width=fe.height=64;const Ae=fe.getContext("2d");return Ae.fillStyle="#fff",Ae.beginPath(),Ae.moveTo(32,56),Ae.bezierCurveTo(4,36,6,10,24,12),Ae.bezierCurveTo(30,13,32,18,32,20),Ae.bezierCurveTo(32,18,34,13,40,12),Ae.bezierCurveTo(58,10,60,36,32,56),Ae.fill(),new ho(fe)})(),k=7,ee=new Ht,Z=new Float32Array(k*3),K=new Float32Array(k*3),Q=[],ae=[16732072,16719691,16752762,12029183,16769562];for(let fe=0;fe<k;fe++)Z[fe*3]=(Math.random()-.5)*8,Z[fe*3+1]=(Math.random()-.5)*6.5,Z[fe*3+2]=-1+Math.random()*4,V.setHex(ae[fe%5]),K.set([V.r,V.g,V.b],fe*3),Q.push(Math.random()*10);ee.setAttribute("position",new tn(Z,3)),ee.setAttribute("color",new tn(K,3));const z=new Xl(ee,new ea({size:.26,map:D,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,alphaTest:.2}));s.add(z),window.matchMedia("(pointer: coarse)").matches&&(he.visible=!1,nt.visible=!1,z.visible=!1);const ce=new X_(o,t);ce.enablePan=!1,ce.enableZoom=!1,ce.enableDamping=!0,ce.dampingFactor=.07,ce.minPolarAngle=1.05,ce.maxPolarAngle=1.75,ce.autoRotateSpeed=1.1,ce.target.set(0,-.05,0);const le=new CA,_e=new ge;let ve=-1,pe=0,R=0,se=0,Le=0;const Ue=fe=>{se=fe.clientX/window.innerWidth*2-1,Le=fe.clientY/window.innerHeight*2-1};window.addEventListener("pointermove",Ue);let ye=0,O=0;const Me=(fe,Ae)=>{const ze=t.getBoundingClientRect();_e.set((fe-ze.left)/ze.width*2-1,-((Ae-ze.top)/ze.height)*2+1),le.setFromCamera(_e,o);const ft=le.intersectObjects(h.map(A=>A.pick),!1);return ft.length?ft[0].object.userData.rose:-1},Ne=fe=>{fe.pointerType==="mouse"&&(ve=Me(fe.clientX,fe.clientY),t.style.cursor=ve>=0?"pointer":"grab")},me=fe=>{ye=fe.clientX,O=fe.clientY};let Ee=0;const De=fe=>{const Ae=h[fe];Ae.pulse=1;const ze=new L;Ae.pick.getWorldPosition(ze);for(let ft=0;ft<9;ft++){const A=ue[de++%ue.length];A.m.material.color.setHex(Ae.color),A.m.position.copy(ze).add(new L((Math.random()-.5)*.4,(Math.random()-.2)*.3,(Math.random()-.5)*.4)),A.v.set((Math.random()-.5)*.5,.25+Math.random()*.45,(Math.random()-.5)*.5),A.spin.set(Math.random()*1.2,Math.random()*1.2,Math.random()*1.2),A.m.scale.setScalar(1),A.m.visible=!0,A.born=Ee}},Se=fe=>{if(Math.hypot(fe.clientX-ye,fe.clientY-O)>6)return;const Ae=Me(fe.clientX,fe.clientY);Ae>=0&&De(Ae)};t.addEventListener("pointermove",Ne),t.addEventListener("pointerdown",me),t.addEventListener("pointerup",Se);const Ze=new j_(r);Ze.addPass(new Y_(s,o));const it=!/noascii/.test(location.search),Xe=new Aa(K_());Xe.enabled=it,Ze.addPass(Xe);const ot=new Aa(Z_);Ze.addPass(ot);const Ke=()=>{const fe=t.clientWidth||window.innerWidth,Ae=t.clientHeight||window.innerHeight;r.setSize(fe,Ae,!1),Ze.setSize(fe,Ae),o.aspect=fe/Ae;const ze=8.7+Math.max(0,.95-o.aspect)*7.5,ft=o.position.clone().sub(ce.target);ft.lengthSq()<.01&&ft.set(0,.35,1),o.position.copy(ce.target).add(ft.normalize().multiplyScalar(ze)),o.updateProjectionMatrix(),ot.uniforms.res.value=[fe*r.getPixelRatio(),Ae*r.getPixelRatio()],Xe.uniforms.res.value.set(fe*r.getPixelRatio(),Ae*r.getPixelRatio()),Xe.uniforms.cell.value=Math.max(4,Math.round(4.5*r.getPixelRatio()))};o.position.set(0,1.6,8.7),Ke(),window.addEventListener("resize",Ke);let He=0,Je=!1;const bt=performance.now();let kt=bt;new L;const zt=new Gt,Qt=fe=>{const Ae=Math.min(.05,(fe-kt)/1e3);kt=fe;const ze=n.freezeAt??(i?99:(fe-bt)/1e3);Ee=ze;const ft=Math.sin(ze*.9)*.012;h.forEach((N,G)=>{const j=bi((ze-N.delay)/1.8);N.stem.geometry.setDrawRange(0,Math.floor(j*48)*36),N.stem.visible=j>.01,N.thorns.forEach(je=>{je.m.visible=j>je.u+.02});const Oe=N.curve.getPoint(Fr(j)),Ve=Fr((ze-N.delay-1.3)/2.3);N.head.visible=j>.05,N.head.position.copy(Oe).addScaledVector(N.dir,.18*bi(j));const et=ve===G?1:0;N.hover+=(et-N.hover)*Math.min(1,Ae*8),N.pulse=Math.max(0,N.pulse-Ae*1.4);const rt=.28+.1*j,at=(rt+(1-rt)*bi(Ve))*bi(j)*(1+.07*N.hover+.1*Math.sin(N.pulse*Math.PI))*(1+.012*Math.sin(ze*1.6+G));N.head.scale.setScalar(Math.max(.001,at)),N.petals.forEach(je=>{const st=bi(Fr(Ve*1.7-(1-je.k)*.7)),Et=je.closed+(je.open-je.closed)*st+.12*N.hover*je.k+.25*Math.sin(N.pulse*Math.PI)*je.k;je.piv.rotation.x=Et+Math.sin(ze*2.2+G*1.7+je.k*7)*.03*Ve}),N.leaves.forEach(je=>{const st=bi((j-je.u)*4+.05);je.m.scale.setScalar(Math.max(.001,st*je.s))})}),pe+=(se-pe)*Math.min(1,Ae*3),R+=(Le-R)*Math.min(1,Ae*3);for(let N=0;N<p.length;N++){const G=Math.min(1,Ae*(2.2+N%5*.5));p[N]+=(pe-p[N])*G,_[N]+=(R-_[N])*G}d.forEach((N,G)=>{const j=G*.9,Oe=p[G%p.length];N.rotation.z=-Oe*.16+Math.sin(ze*1.15+j)*.04+Math.sin(ze*.5)*.02,N.rotation.x=_[G%_.length]*.07+Math.cos(ze*.9+j*1.3)*.03}),Be.rotation.z=-pe*.06+Math.sin(ze*1+1)*.03,u.rotation.z=ft,u.rotation.y=Math.sin(ze*.45)*.28+pe*.22;{const N=bi((ze-3)/1);te.scale.setScalar(Math.max(.001,N)),U.scale.setScalar(Math.max(.001,N))}I.forEach((N,G)=>{const j=bi((ze-2.2-G*.05)/1.2);N.m.scale.setScalar(Math.max(.001,j*.9))}),oe.material.opacity=.75+.25*Math.sin(ze*1.3),xe.material.opacity=.7+.3*Math.sin(ze*.9+2);{const N=Ge.attributes.position;for(let G=0;G<ne;G++)N.setY(G,(Re[G*3+1]+3.5+ze*(.04+G%5*.012))%7-3.5),N.setX(G,Re[G*3]+Math.sin(ze*.5+T[G])*.3);N.needsUpdate=!0,he.material.opacity=.85*Fr((ze-1)/2)}{const N=ee.attributes.position;for(let G=0;G<k;G++)N.setY(G,(Z[G*3+1]+3.25+ze*(.07+G%4*.016))%6.5-3.25),N.setX(G,Z[G*3]+Math.sin(ze*.8+Q[G])*.35);N.needsUpdate=!0,z.material.opacity=Fr((ze-5.5)/1.5)}const A=bi((ze-2.8)/2.2);W.rotation.z=-p[3]*.12+Math.sin(ze*1+.7)*.035,W.rotation.x=_[3]*.06;for(let N=0;N<B.count;N++)zt.position.copy(q[N]),zt.scale.setScalar(Math.max(.001,A)),zt.updateMatrix(),B.setMatrixAt(N,zt.matrix);B.instanceMatrix.needsUpdate=!0,ue.forEach(N=>{if(!N.m.visible)return;const G=ze-N.born;N.v.y-=.4*Ae,N.m.position.addScaledVector(N.v,Ae),N.v.multiplyScalar(1-Ae*1.4),N.m.rotation.x+=N.spin.x*Ae,N.m.rotation.y+=N.spin.y*Ae,N.m.rotation.z+=N.spin.z*Ae,G>5&&(N.m.scale.multiplyScalar(.9),N.m.scale.x<.02&&(N.m.visible=!1))});const H=Fe.attributes.position;for(let N=0;N<be;N++)H.setY(N,(Pe[N*3+1]+3+ze*.05+Ye[N]*.2)%6-3),H.setX(N,Pe[N*3]+Math.sin(ze*.6+Ye[N])*.15);H.needsUpdate=!0,nt.material.opacity=.9*Fr((ze-4.5)/2),ze>6&&(ce.autoRotate=!1),ce.update(),ot.uniforms.time.value=n.freezeAt?3.7:fe/1e3,Ze.render(),ze>6.6&&!Je&&(Je=!0,e()),He=requestAnimationFrame(Qt)};return He=requestAnimationFrame(Qt),()=>{cancelAnimationFrame(He),window.removeEventListener("resize",Ke),window.removeEventListener("pointermove",Ue),t.removeEventListener("pointermove",Ne),t.removeEventListener("pointerdown",me),t.removeEventListener("pointerup",Se),ce.dispose(),Ze.dispose(),r.dispose()}}const yt=(()=>{let t=12345;return()=>(t=t*16807%2147483647)/2147483647})();function Di(t,e=128,n=256){const i=document.createElement("canvas");i.width=e,i.height=n;const r=i.getContext("2d");t(r,e,n);const s=new ho(i);return s.anisotropy=4,s.colorSpace=Xt,s}const Wt=t=>{const e=Math.round(t*255);return`rgb(${e},${e},${e})`},FA=()=>Di((t,e,n)=>{t.fillStyle=Wt(.98),t.fillRect(0,0,e,n);const i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,Wt(1)),i.addColorStop(.6,Wt(.93)),i.addColorStop(1,Wt(.55)),t.fillStyle=i,t.fillRect(0,0,e,n),t.strokeStyle=Wt(.72),t.lineWidth=5,t.beginPath(),t.moveTo(e/2,n*.08),t.lineTo(e/2,n),t.stroke(),t.strokeStyle=Wt(.85),t.lineWidth=1.5;for(let r=-3;r<=3;r++)r&&(t.beginPath(),t.moveTo(e/2,n),t.quadraticCurveTo(e/2+r*14,n*.5,e/2+r*9,n*.1),t.stroke());for(let r=0;r<70;r++){const s=e/2+(yt()-.5)*e*.55,o=n*(.45+yt()*.45);t.fillStyle=Wt(.38+yt()*.15),t.beginPath(),t.arc(s,o,1.2+yt()*2.2,0,7),t.fill()}}),kA=()=>Di((t,e,n)=>{const i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,Wt(1)),i.addColorStop(.55,Wt(.9)),i.addColorStop(1,Wt(.6)),t.fillStyle=i,t.fillRect(0,0,e,n);for(let s=0;s<22;s++){const o=yt()*e;t.strokeStyle=Wt(.8+yt()*.12),t.lineWidth=1+yt()*2,t.beginPath(),t.moveTo(o,n),t.quadraticCurveTo(o+(e/2-o)*.3,n*.5,e/2+(o-e/2)*.35,0),t.stroke()}const r=t.createLinearGradient(0,0,e,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,0.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,e,n*.8)}),zA=(t,e)=>Di((n,i,r)=>{const s=n.createLinearGradient(0,0,0,r);s.addColorStop(0,t),s.addColorStop(.45,"#ffc3d9"),s.addColorStop(1,e),n.fillStyle=s,n.fillRect(0,0,i,r),n.strokeStyle="rgba(190,70,120,0.28)",n.lineWidth=1.4;for(let a=-5;a<=5;a++)n.beginPath(),n.moveTo(i/2+a*3,r),n.quadraticCurveTo(i/2+a*13,r*.5,i/2+a*5,r*.04),n.stroke();const o=n.createLinearGradient(0,0,i,0);o.addColorStop(0,"rgba(255,255,255,0.25)"),o.addColorStop(.5,"rgba(255,255,255,0)"),o.addColorStop(1,"rgba(255,255,255,0.2)"),n.fillStyle=o,n.fillRect(0,0,i,r)});function Fn(t,e,n,i){const r=new Si(1,1,12,24),s=r.attributes.position;for(let o=0;o<s.count;o++){const a=s.getX(o)+.5,l=s.getY(o)+.5,c=Math.abs(a-.5)*2,u=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(l,.7))),.6),h=e*(.12+.88*u)*(l>.93?1-(l-.93)*6:1),d=-n*e*c*c*(.5+l)+i*Math.pow(l,3)*t;s.setXYZ(o,(a-.5)*2*h,l*t,d)}return r.computeVertexNormals(),r}function N0(t,e,n,i){const r=new Si(1,1,16,32),s=r.attributes.position;for(let o=0;o<s.count;o++){const a=s.getX(o)+.5,l=s.getY(o)+.5,c=Math.abs(a-.5)*2,u=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(l,.82))),.55),h=l>.94?1-Math.pow((l-.94)/.06,1.6)*.85:1,d=e*(.22+.78*u)*h,p=-n*e*c*c*(.55+.45*l)+i*Math.pow(l,2.2)*t+.012*t*Math.sin(l*10+c*1.5)*Math.pow(c,2)*Math.pow(l,3);s.setXYZ(o,(a-.5)*2*d,l*t,p)}return r.computeVertexNormals(),r}function I0(t,e,n,i){const r=new Si(1,1,12,26),s=r.attributes.position;for(let o=0;o<s.count;o++){const a=s.getX(o)+.5,l=s.getY(o)+.5,c=Math.abs(a-.5)*2,u=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(l,.6))),.62),h=l>.86?1-Math.pow((l-.86)/.14,1.5)*.8:1,d=e*(.16+.84*u)*h,p=n*t*Math.pow(l,1.7)-i*e*c*c*(.3+.7*l);s.setXYZ(o,(a-.5)*2*d,-l*t,p)}return r.computeVertexNormals(),r}function bl(t,e,n){const i=new Si(1,1,14,30),r=i.attributes.position;for(let s=0;s<r.count;s++){const o=r.getX(s)+.5,a=r.getY(s)+.5,l=Math.abs(o-.5)*2,c=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(a,.72))),.75),u=e*(.16+.84*c)*(a>.97?.3:1),h=n*Math.pow(a,2.4)*t+.05*t*Math.sin(a*17+l*2)*Math.pow(l,1.6)*a-.05*t*Math.exp(-Math.pow((o-.5)*7,2))*(1-a*.5)-.12*e*l*l;r.setXYZ(s,(o-.5)*2*u,a*t,h)}return i.computeVertexNormals(),i}function U0(t,e,n){const i=new Si(1,1,12,20),r=i.attributes.position;for(let s=0;s<r.count;s++){const o=r.getX(s)+.5,a=r.getY(s)+.5,l=Math.abs(o-.5)*2,c=Math.pow(Math.max(0,Math.sin(Math.PI*(.05+.9*Math.pow(a,.8)))),.5),u=e*(.22+.78*c)*(a>.96?.55:1),h=-.5*e*l*l*(.6+a)+n*Math.pow(a,3)*t;r.setXYZ(s,(o-.5)*2*u,a*t,h)}return i.computeVertexNormals(),i}const BA=new tt({color:15921368,roughness:.6}),GA=new tt({color:11028239,roughness:.8}),O0=new tt({color:10209386,roughness:.6});function HA(t=!1){const e=new WeakMap,n=(D,k,ee,Z)=>{if(!t)return;let K=e.get(D);K||(K=[],e.set(D,K)),K.push({tilt:k,closedAngle:ee,openAngle:k.rotation.x,delay:Z})},i=FA(),r=kA(),s=bl(1,.3,.75),o=U0(.95,.3,.06),a=(D,k=1)=>new tt({color:new qe(D).multiplyScalar(k),map:i,roughness:.42,side:dt,emissive:new qe(D),emissiveIntensity:.05}),l=(D,k=1)=>new tt({color:new qe(D).multiplyScalar(k),map:r,roughness:.3,side:dt,emissive:new qe(D),emissiveIntensity:.05}),c=(D,k=1)=>{const ee=new ke,Z=a(D,1),K=a(D,.9);for(let Q=0;Q<6;Q++){const ae=new ke;ae.rotation.y=Q*(Math.PI/3);const z=new ke;z.position.z=.02,z.rotation.x=.28+.62*k+Q%2*.1*k;const ce=new we(s,Q%2?K:Z);ce.scale.set(Q%2?.82:.95,.8,1),z.add(ce),ae.add(z),ee.add(ae),n(ee,z,-.45,Q%2?0:.12)}if(k>.5){for(let ae=0;ae<6;ae++){const z=ae*(Math.PI/3)+.3,ce=new L(Math.sin(z)*(.3+.12*(ae%2)),.6,Math.cos(z)*(.3+.12*(ae%2))),le=new we(new sn(.007,.01,.75,5),BA);le.position.copy(ce.clone().multiplyScalar(.5)),le.quaternion.setFromUnitVectors(new L(0,1,0),ce.clone().normalize()),ee.add(le);const _e=new we(new Pd(.018,.07,3,6),GA);_e.position.copy(ce.clone().multiplyScalar(1)),_e.quaternion.setFromUnitVectors(new L(0,1,0),new L(ce.z,.2,-ce.x).normalize()),ee.add(_e)}const Q=new we(new sn(.01,.014,.8,5),O0);Q.position.set(0,.42,.04),Q.rotation.x=.1,ee.add(Q)}return ee},u=D=>{const k=new ke,ee=l(D,1),Z=l(D,.85);for(let Q=0;Q<6;Q++){const ae=Q>=3,z=new ke;z.rotation.y=Q%3*(Math.PI*2/3)+(ae?Math.PI/3:0);const ce=new ke;ce.position.z=ae?.06:.1,ce.rotation.x=ae?.02:.1;const le=new we(o,ae?Z:ee);le.scale.set(ae?.95:1.05,ae?1:.96,1),ce.add(le),z.add(ce),k.add(z),n(k,ce,-.35,ae?0:.15)}const K=new we(new on(.07,12,8),new tt({color:5012018,roughness:.6}));return K.position.y=-.02,k.add(K),k},h={},d=(D,k,ee)=>h[D]??(h[D]=new tt({map:zA(k,ee),roughness:.38,side:dt,emissive:new qe(16743080),emissiveIntensity:.05})),p=[Fn(1,.27,.6,-.35),Fn(.92,.25,.8,-.2),Fn(.78,.22,1,-.1)],_=new tt({color:15321402,roughness:.55}),y=(D=!1)=>{const k=new ke,ee=D?d("d","#ff3d8a","#ffe9f1"):d("p","#ff8fbe","#fff6f2");[[7,.95,0,0,0],[7,.68,1,.45,0],[6,.42,1,.2,.05],[5,.2,2,.5,.1]].forEach(([ae,z,ce,le,_e],ve)=>{for(let pe=0;pe<ae;pe++){const R=new ke;R.rotation.y=pe/ae*Math.PI*2+ve*.4+le;const se=new ke;se.position.set(0,_e*.3,.04+.03*ve),se.rotation.x=z;const Le=new we(p[ce],ee);Le.scale.set(1,.95-ve*.03,1),se.add(Le),R.add(se),k.add(R)}});const K=new we(new sn(.1,.05,.1,14),_);K.position.y=.2,k.add(K);const Q=new we(new Cc(.1,14),new tt({color:12178282,roughness:.7}));Q.rotation.x=-Math.PI/2,Q.position.y=.255,k.add(Q);for(let ae=0;ae<22;ae++){const z=ae/22*Math.PI*2,ce=.13+.06*(ae%2),le=new we(new sn(.006,.008,.2,4),_);le.position.set(Math.sin(z)*ce,.2,Math.cos(z)*ce),le.rotation.set(Math.cos(z)*.35,0,-Math.sin(z)*.35),k.add(le)}return k},v=Di((D,k,ee)=>{const Z=D.createLinearGradient(0,0,0,ee);Z.addColorStop(0,"#ffd21f"),Z.addColorStop(.6,"#ffbf0a"),Z.addColorStop(1,"#d98a00"),D.fillStyle=Z,D.fillRect(0,0,k,ee),D.strokeStyle="rgba(150,80,0,0.3)",D.lineWidth=1.5;for(let K=-3;K<=3;K++)D.beginPath(),D.moveTo(k/2+K*4,ee),D.lineTo(k/2+K*10,ee*.05),D.stroke()}),f=Di((D,k,ee)=>{D.fillStyle="#3a1d08",D.fillRect(0,0,k,ee);const Z=D.createRadialGradient(k/2,ee/2,0,k/2,ee/2,k/2);Z.addColorStop(0,"#2a1204"),Z.addColorStop(.55,"#4b2a0c"),Z.addColorStop(.85,"#7a4a14"),Z.addColorStop(1,"#a8741f"),D.fillStyle=Z,D.fillRect(0,0,k,ee);for(let K=0;K<420;K++){const Q=K*2.39996,ae=Math.sqrt(K/420)*k*.47;D.fillStyle=K%3?"rgba(20,8,0,0.55)":"rgba(210,150,50,0.45)",D.beginPath(),D.arc(k/2+Math.cos(Q)*ae,ee/2+Math.sin(Q)*ae,2+ae*.012,0,7),D.fill()}},256,256),m=new tt({map:v,roughness:.45,side:dt,emissive:new qe(16754688),emissiveIntensity:.06}),g=[Fn(.62,.11,.25,-.45),Fn(.56,.1,.3,-.3)],x=new tt({map:f,roughness:.85}),C=()=>{const D=new ke;[[17,1.3,0,0],[17,1.15,1,.18]].forEach(([Z,K,Q,ae],z)=>{for(let ce=0;ce<Z;ce++){const le=new ke;le.rotation.y=ce/Z*Math.PI*2+ae;const _e=new ke;_e.position.set(0,z*.02,.2),_e.rotation.x=K+(ce%3-1)*.06;const ve=new we(g[Q],m);_e.add(ve),le.add(_e),D.add(le),n(D,_e,-.25,z*.15)}});const k=new we(new sn(.27,.24,.1,28),[x,x,new tt({color:4880938}).clone()].map((Z,K)=>K===0?new tt({color:5911824,roughness:.9}):Z)[0]);k.position.y=.03,D.add(k);const ee=new we(new Cc(.27,28),x);return ee.rotation.x=-Math.PI/2,ee.position.y=.085,D.add(ee),D},w=Di((D,k,ee)=>{const Z=D.createLinearGradient(0,0,0,ee);Z.addColorStop(0,"#ff3fa4"),Z.addColorStop(.55,"#e0198a"),Z.addColorStop(1,"#a50f66"),D.fillStyle=Z,D.fillRect(0,0,k,ee),D.strokeStyle="rgba(255,200,230,0.35)",D.lineWidth=1;for(let K=-6;K<=6;K++)D.beginPath(),D.moveTo(k/2+K,ee),D.quadraticCurveTo(k/2+K*12,ee*.5,k/2+K*7,ee*.06),D.stroke();for(let K=0;K<160;K++)D.fillStyle=`rgba(255,255,255,${.02+yt()*.05})`,D.fillRect(yt()*k,yt()*ee,2,2)}),E=new tt({map:w,roughness:.75,side:dt,emissive:new qe(16722586),emissiveIntensity:.07}),P=Fn(.5,.3,.35,.15),S=new tt({color:16774894,roughness:.6}),M=()=>{const D=new ke;return[[0,.12,0],[.34,-.05,.1],[-.3,.02,-.12],[.1,-.2,.3],[-.12,.3,.22]].forEach(([ee,Z,K],Q)=>{const ae=new ke;ae.position.set(ee,Z,K),ae.rotation.set(.5*Math.sin(Q*2.1),Q*1.3,.25*Math.cos(Q));for(let z=0;z<3;z++){const ce=new ke;ce.rotation.y=z/3*Math.PI*2+.4;const le=new ke;le.rotation.x=.85+.12*((Q+z)%3),le.position.z=.02;const _e=new we(P,E);_e.scale.setScalar(.85+.15*((Q*3+z)%3)/2),le.add(_e),ce.add(le),ae.add(ce);const ve=new we(new sn(.012,.02,.16,6),S);ve.position.set(Math.sin(ce.rotation.y)*.03,.09,Math.cos(ce.rotation.y)*.03),ae.add(ve)}D.add(ae)}),D},F=[Fn(1,.34,.85,-.12),Fn(.9,.3,.6,-.06),Fn(.72,.26,.4,0)],X=D=>{const k=new ke,ee=[l(D,1),l(D,.95),l(D,.88)];[[10,1.15,0,0],[8,.8,1,.06],[6,.5,1,.12],[5,.28,2,.18]].forEach(([Q,ae,z,ce],le)=>{for(let _e=0;_e<Q;_e++){const ve=new ke;ve.rotation.y=_e/Q*Math.PI*2+le*.45;const pe=new ke;pe.position.set(0,ce*.5,.05-le*.012),pe.rotation.x=ae;const R=new we(F[z],ee[le===0?0:le===3?2:1]);R.scale.set(1,.92-le*.04,1),pe.add(R),ve.add(pe),k.add(ve),n(k,pe,.1,le*.12)}});const K=new we(new on(.09,12,8),O0);return K.position.y=-.02,k.add(K),k},te=[bl(.9,.16,.3),bl(.72,.14,.22)],U=D=>{const k=new ke,ee=a(D,1),Z=a(D,.94);[[13,1.45,0],[10,1.18,0],[7,.85,1]].forEach(([ae,z,ce],le)=>{for(let _e=0;_e<ae;_e++){const ve=new ke;ve.rotation.y=_e/ae*Math.PI*2+le*.33;const pe=new ke;pe.position.set(0,.03*le,.02),pe.rotation.x=z;const R=new we(te[ce],le===2?Z:ee);pe.add(R),ve.add(pe),k.add(ve),n(k,pe,-.2,le*.12)}});const Q=new we(new sn(.09,.13,.1,12),_);Q.position.y=.08,k.add(Q);for(let ae=0;ae<16;ae++){const z=ae/16*Math.PI*2,ce=new we(new sn(.008,.012,.16,4),_);ce.position.set(Math.sin(z)*.13,.1,Math.cos(z)*.13),ce.rotation.set(Math.cos(z)*.55,0,-Math.sin(z)*.55),k.add(ce)}return k},W=U0(.2,.105,.32),Y=()=>{const D=new ke,k=new tt({color:4881715,roughness:.6}),ee=a(16711412,1),Z=new ur([new L(0,0,0),new L(.1,.45,0),new L(.28,.75,.02),new L(.5,.9,.04)]);D.add(new we(new Oi(Z,24,.014,6,!1),k));const K=7;for(let z=0;z<K;z++){const ce=.34+z*.1,le=Z.getPoint(ce),_e=new we(new sn(.005,.005,.08,4),k);_e.position.set(le.x+.03,le.y-.03,le.z),_e.rotation.z=.6,D.add(_e);const ve=new ke;ve.position.set(le.x+.06,le.y-.09,le.z);for(let pe=0;pe<5;pe++){const R=new ke;R.rotation.y=pe/5*Math.PI*2;const se=new ke;se.position.y=.03,se.rotation.x=Math.PI-.42;const Le=new we(W,ee);se.add(Le),R.add(se),ve.add(R),n(D,se,Math.PI-.2,z*.055)}D.add(ve)}const Q=bl(.65,.14,.25),ae=new tt({color:3115580,roughness:.5,side:dt});return[[.5,.15],[-.6,2.6]].forEach(([z,ce])=>{const le=new we(Q,ae);le.rotation.set(0,ce,z),le.position.y=.02,D.add(le)}),D},ie=()=>{const D=new ke,k=Fn(.36,.068,.22,-.07),ee=new tt({color:16776954,roughness:.55,side:dt});for(let K=0;K<15;K++){const Q=new ke;Q.rotation.y=K*Math.PI*2/15;const ae=new ke;ae.position.z=.085,ae.rotation.x=1.43+K%3*.06,ae.add(new we(k,ee)),Q.add(ae),D.add(Q),n(D,ae,-.18,K%3*.06)}const Z=new we(new on(.135,24,12),new tt({color:16761371,roughness:.85}));return Z.scale.y=.48,Z.position.y=.025,D.add(Z),D},B=()=>{const D=new ke,k=new we(new sn(.009,.022,1.36,7),new tt({color:5666631}));k.position.y=.68,D.add(k);const ee=new on(1,8,6),Z=[7685306,9986271,12028660].map(K=>new tt({color:K,roughness:.6}));for(let K=0;K<11;K++){const Q=K/10,ae=1-.42*Q;for(let z=0;z<5;z++){const ce=new ke;ce.rotation.y=z*Math.PI*2/5+K*.61;const le=new ke;le.position.y=.32+1.02*Q+z%2*.018,le.rotation.x=.91-.46*Q;const _e=new we(ee,Z[(z+K)%3]);_e.scale.set(.051,.103,.051).multiplyScalar(ae),_e.position.y=.092*ae,le.add(_e),ce.add(le),D.add(ce),n(D,le,.18,Q*.22)}}return D},q=Di((D,k,ee)=>{const Z=D.createLinearGradient(0,0,0,ee);Z.addColorStop(0,Wt(1)),Z.addColorStop(.5,Wt(1)),Z.addColorStop(.88,Wt(.96)),Z.addColorStop(1,Wt(.9)),D.fillStyle=Z,D.fillRect(0,0,k,ee);for(let Q=0;Q<340;Q++){const ae=yt()*k,z=yt()*ee;D.strokeStyle=`rgba(255,255,255,${.18+yt()*.45})`,D.lineWidth=.8+yt(),D.beginPath(),D.moveTo(ae,z),D.lineTo(ae+(yt()-.5)*8,z+(yt()-.5)*8),D.stroke()}for(let Q=0;Q<150;Q++)D.fillStyle=`rgba(232,231,220,${.03+yt()*.08})`,D.beginPath(),D.arc(yt()*k,yt()*ee,1+yt()*2.4,0,7),D.fill();const K=D.createLinearGradient(0,0,k,0);K.addColorStop(0,"rgba(226,224,210,0.10)"),K.addColorStop(.45,"rgba(255,255,255,0.16)"),K.addColorStop(1,"rgba(226,224,210,0.10)"),D.fillStyle=K,D.fillRect(0,0,k,ee),D.strokeStyle=Wt(.9),D.lineWidth=5,D.beginPath(),D.moveTo(k/2,ee*.06),D.lineTo(k/2,ee),D.stroke()}),J=(D=1)=>new tt({color:new qe(15924223).multiplyScalar(D),map:q,roughness:.55,side:dt,emissive:new qe(16186879),emissiveIntensity:.52}),re=[N0(.58,.132,.44,.07),N0(.48,.115,.4,.055)],ue=new tt({color:14667636,roughness:.95}),$=[16765210,15776010,16770663].map(D=>new tt({color:D,roughness:.78,emissive:new qe(D),emissiveIntensity:.12})),de=new tt({color:15329234,roughness:.98}),be=()=>{const D=new ke,k=J(1),ee=J(.96);[[11,1.3,0,0],[9,1.1,1,.015]].forEach(([z,ce,le,_e],ve)=>{for(let pe=0;pe<z;pe++){const R=new ke;R.rotation.y=pe/z*Math.PI*2+ve*.39;const se=new ke;se.position.set(0,_e,.03+.02*ve),se.rotation.x=ce+(pe%3-1)*.045;const Le=new we(re[le],ve===0?k:ee);Le.scale.set(ve===0?1:.94,ve===0?1:.9,1),se.add(Le),R.add(se),D.add(R),n(D,se,-.1,ve*.12)}});const K=new we(new on(.16,20,12),de);K.scale.y=.34,K.position.y=.095,D.add(K);const Q=new we(new on(.135,20,12),ue);Q.scale.y=.38,Q.position.y=.125,D.add(Q);for(let z=0;z<46;z++){const ce=z*2.39996,le=Math.sqrt((z+.6)/46)*.122,_e=new we(new on(.031,8,6),$[z%3]);_e.position.set(Math.cos(ce)*le,.168+.03*(1-le/.122*(le/.122)),Math.sin(ce)*le),_e.scale.y=.8,D.add(_e)}const ae=new we(new on(.075,12,8),new tt({color:9412730,roughness:.9}));ae.scale.y=.7,ae.position.y=.02,D.add(ae);for(let z=0;z<12;z++){const ce=z/12*Math.PI*2+.2,le=new we(new sn(.0035,.0035,.1,3),de);le.position.set(Math.cos(ce)*.15,.12,Math.sin(ce)*.15),le.rotation.set(Math.cos(ce)*.95,0,-Math.sin(ce)*.95),D.add(le)}return D},Fe=(D,k,ee)=>Di((Z,K,Q)=>{Z.fillStyle=D,Z.fillRect(0,0,K,Q);const ae=3,z=K/ae,ce=Q/ae;for(let _e=0;_e<ae;_e++)for(let ve=0;ve<ae;ve++)Z.globalAlpha=.8,Z.fillStyle=(_e+ve)%2?k:ee,Z.fillRect(ve*z+1.5,_e*ce+1.5,z-3,ce-3);Z.globalAlpha=1;for(let _e=0;_e<90;_e++)Z.fillStyle=`rgba(255,255,255,${.02+yt()*.05})`,Z.beginPath(),Z.arc(yt()*K,yt()*Q,1+yt()*3,0,7),Z.fill();const le=Z.createLinearGradient(0,0,0,Q);le.addColorStop(0,"rgba(255,255,255,0.12)"),le.addColorStop(.5,"rgba(0,0,0,0)"),le.addColorStop(1,"rgba(0,0,0,0.22)"),Z.fillStyle=le,Z.fillRect(0,0,K,Q)},128,128),Pe=Fe("#a23470","#e79cc4","#54163c"),Ye=Fe("#f6f0e6","#ffffff","#c8bab2"),nt=new tt({map:Pe,roughness:.45,side:dt,emissive:new qe(11549308),emissiveIntensity:.5}),Be=new tt({color:15120080,map:Pe,roughness:.45,side:dt,emissive:new qe(12868756),emissiveIntensity:.42}),Qe=new tt({map:Ye,roughness:.5,side:dt,emissive:new qe(16774114),emissiveIntensity:.14}),I=[I0(.52,.15,.26,.5),I0(.42,.125,.24,.5)],Ce=new tt({color:5074747,roughness:.85}),oe=(D=!1)=>{const k=new ke;return[{a:.4,r:.08,y:.02,s:1.12,mat:D?Qe:nt,d:0},{a:3.4,r:.1,y:-.05,s:.92,mat:D?Qe:Be,d:.18},{a:5.2,r:.09,y:-.12,s:.78,mat:D?Qe:nt,d:.32}].forEach(({a:Z,r:K,y:Q,s:ae,mat:z,d:ce})=>{const le=new ke;le.position.set(Math.sin(Z)*K,Q,Math.cos(Z)*K),le.rotation.y=Z,k.add(le);const _e=new we(new sn(.006,.009,.12,5),Ce);_e.position.y=-.055,le.add(_e);const ve=new ke;ve.position.y=-.11,le.add(ve);for(let R=0;R<6;R++){const se=new ke;se.rotation.y=R/6*Math.PI*2,ve.add(se);const Le=new ke;Le.rotation.x=-.36,se.add(Le);const Ue=new we(I[0],z);Ue.scale.setScalar(ae),Le.add(Ue),n(k,Le,-.03,ce+R*.015)}for(let R=0;R<6;R++){const se=new ke;se.rotation.y=R/6*Math.PI*2+Math.PI/6,ve.add(se);const Le=new ke;Le.position.y=-.012,Le.rotation.x=-.3,se.add(Le);const Ue=new we(I[1],z);Ue.scale.setScalar(ae*.9),Le.add(Ue),n(k,Le,-.03,ce+.05+R*.015)}const pe=new we(new on(.022*ae,8,6),Ce);pe.position.y=.008,ve.add(pe)}),k},xe=Di((D,k,ee)=>{const Z=D.createLinearGradient(0,0,0,ee);Z.addColorStop(0,Wt(1)),Z.addColorStop(.5,Wt(.95)),Z.addColorStop(1,Wt(.74)),D.fillStyle=Z,D.fillRect(0,0,k,ee),D.strokeStyle=Wt(.82),D.lineWidth=2;for(let Q=-4;Q<=4;Q++)D.beginPath(),D.moveTo(k/2,ee),D.quadraticCurveTo(k/2+Q*15,ee*.55,k/2+Q*9,ee*.1),D.stroke();for(let Q=0;Q<130;Q++)D.fillStyle=`rgba(255,255,255,${.05+yt()*.13})`,D.beginPath(),D.arc(yt()*k,yt()*ee,1+yt()*2.4,0,7),D.fill();const K=D.createLinearGradient(0,0,k,0);K.addColorStop(0,"rgba(255,255,255,0.16)"),K.addColorStop(.5,"rgba(255,255,255,0.02)"),K.addColorStop(1,"rgba(255,255,255,0.16)"),D.fillStyle=K,D.fillRect(0,0,k,ee)}),ne=Fn(.66,.46,.32,-.14),Ge=Fn(.48,.34,.34,-.1),Re=Fn(.26,.32,.95,.2),b=(D=1)=>new tt({color:new qe(11032032).multiplyScalar(D),map:xe,roughness:.4,side:dt,emissive:new qe(9123016),emissiveIntensity:.3}),T=new tt({color:15904502,map:xe,roughness:.45,side:dt,emissive:new qe(13654736),emissiveIntensity:.3}),V=new tt({color:16180991,roughness:.5});return{makeLily:c,makeTulip:u,makeLotus:y,makeSunflower:C,makeBougain:M,makePeony:X,makeWaterlily:U,makeLotv:Y,makeDaisy:ie,makeLavender:B,makeEdelweiss:be,makeFritillary:oe,makeOrchid:()=>{const D=new ke,k=b(1),ee=b(.9);[[0,.78,ne,k,1,0],[Math.PI*.66,.84,Ge,ee,.94,.06],[-Math.PI*.66,.84,Ge,ee,.94,.06],[Math.PI*.32,1.18,ne,k,1.05,.12],[-Math.PI*.32,1.18,ne,k,1.05,.12]].forEach(([z,ce,le,_e,ve,pe])=>{const R=new ke;R.rotation.y=z;const se=new ke;se.position.set(0,.02,.06),se.rotation.x=ce;const Le=new we(le,_e);Le.scale.setScalar(ve),se.add(Le),R.add(se),D.add(R),n(D,se,-.15,pe)});const K=new ke;K.rotation.y=Math.PI;const Q=new ke;Q.position.set(0,0,.1),Q.rotation.x=1.15,Q.add(new we(Re,T)),K.add(Q),D.add(K),n(D,Q,.1,.18),[-1,1].forEach(z=>{const ce=new ke;ce.rotation.y=z*.5,ce.position.set(z*.02,.02,.09);const le=new we(Re,T);le.scale.setScalar(.55),ce.add(le),D.add(ce)});const ae=new we(new on(.055,12,8),V);return ae.scale.set(.7,.9,1.3),ae.position.set(0,.05,.16),D.add(ae),D},petalBlooms:e}}const VA="/assets/raspberry-LqVwQUDq.webp",WA="/assets/dark-CW0diC61.webp",XA="/assets/caramel-6AHa_ZVL.webp",jA="/assets/orange-BYALvInG.webp",YA="/assets/party-ice-BbrUq1so.webp",qA="/assets/golden-CK4fdlfG.webp",ZA="/assets/sakura-CRKDN2P6.webp",KA="/assets/deep-matcha-BfRi8I-B.webp",JA="/assets/peach-DVsEe085.webp",QA="/assets/cheesecake-Z1DQLMWw.webp",$A="/assets/ocean-salt-BHoExdzQ.webp",eC="/assets/strawberry-BgT1F9Vt.webp",tC="/assets/daifuku-Cx20rVwm.webp",nC="/assets/double-berry-eaXg6-b2.webp",iC="/assets/apple-cinn-CpV3jZw5.webp",rC="/assets/baskin-robbins-DoTwTDsM.webp",sC="/assets/ruby-nuts-Dsj4U5e8.webp",oC="/assets/gateau-chocolat-DPYuLKeR.webp",aC="/assets/iyokan-C24MasFr.webp",lC="/assets/wheat-biscuit-CjVpN3hR.webp",cC="/assets/nuts-cran-BTR42aGk.webp",uC="/assets/white-C9Fb9cXG.webp",fC="/assets/onsen-CgaoA093.webp",hC="/assets/straw-milk-DhY6EWBm.webp",dC="/assets/yogurt-BgJeMKV5.webp",pC=[VA,WA,XA,jA,YA,qA,ZA,KA,JA,QA,$A,eC,tC,nC,iC,rC,sC,oC,aC,lC,cC,uC,fC,hC,dC],Ud=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Rl=t=>(t=Ud(t),t*t*(3-2*t)),F0=t=>(t=Ud(t),t===0||t===1?t:Math.pow(2,-9*t)*Math.sin((t*10-.75)*(2*Math.PI)/3)+1),k0=[["Original","#d3122b","#ffffff","#ffffff"],["Dark","#2b1a17","#d3122b","#ffffff"],["Sakura","#f7b6cd","#ffffff","#8a1f4a"],["Green Tea","#7cc243","#f4ffe4","#17420f"],["Deep Matcha","#2f6b34","#a8dc72","#ffffff"],["Orange","#ff8a1c","#fff1d6","#ffffff"],["Chunky Caramel","#c9822b","#f6dfae","#3e2108"],["Baskin Robbins","#ff5fa2","#4ec3e8","#ffffff"],["Golden","#e8b923","#fff3b8","#4a3500"],["Milo","#1f8a4c","#e9f7e2","#ffffff"],["Cheesecake","#fff0c9","#f19ab5","#7a2d45"],["Strawberry","#f0476b","#ffd6df","#ffffff"],["Mango","#ffb400","#ff7a00","#ffffff"],["Wheat Biscuit","#8a5a37","#e9c9a5","#ffffff"],["Peanut Butter","#d99a3a","#7a4a16","#ffffff"],["Mint","#52c9b0","#e6fff8","#0c4a3e"],["Gateau Chocolat","#b3125f","#ff9ec8","#ffffff"],["Double Berry","#5b5fd1","#d8d9ff","#ffffff"]];function mC(t,e,n){const i=(l,c,u,h,d=0)=>{t.save(),t.translate(l,c),t.rotate(d),t.fillStyle=h;for(let p=0;p<5;p++)t.rotate(Math.PI*2/5),t.beginPath(),t.ellipse(0,-u*.55,u*.38,u*.6,0,0,7),t.fill();t.fillStyle="#f7d36b",t.beginPath(),t.arc(0,0,u*.16,0,7),t.fill(),t.restore()},r=(l,c,u,h,d)=>{t.save(),t.translate(l,c),t.rotate(h),t.fillStyle=d,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(u*.5,-u*.38,u,0),t.quadraticCurveTo(u*.5,u*.38,0,0),t.fill(),t.strokeStyle="rgba(255,255,255,.5)",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,0),t.lineTo(u*.9,0),t.stroke(),t.restore()},s=(l,c,u,h)=>{t.fillStyle=h,t.beginPath(),t.arc(l,c,u,0,7),t.fill()},o=(l,c,u)=>{t.strokeStyle=u,t.lineWidth=9,t.lineCap="round",t.beginPath();for(let h=0;h<11;h+=.1){const d=3+h*5;t.lineTo(l+Math.cos(h)*d,c+Math.sin(h)*d*.8)}t.stroke()},a=(l,c,u,h)=>{t.fillStyle=h,t.beginPath();for(let d=0;d<8;d++){const p=d*Math.PI/4,_=d%2?u*.35:u;t.lineTo(l+Math.cos(p)*_,c+Math.sin(p)*_)}t.closePath(),t.fill()};switch(t.save(),t.globalAlpha=.95,e){case"Sakura":i(40,150,26,"#ffffff"),i(115,190,20,"#fde0ea",.5),i(90,130,14,"#ffffff",1),i(30,215,14,"#fde0ea"),i(130,120,10,"#ffffff");break;case"Green Tea":r(30,210,70,-.8,"#2f8a2f"),r(70,220,80,-1.2,"#4aa63a"),r(100,170,55,-2.2,"#2f8a2f"),s(120,130,8,"#e9ffd0");break;case"Deep Matcha":r(25,215,85,-.9,"#173f1d"),r(70,225,90,-1.3,"#245c2b"),r(105,190,60,-2.1,"#173f1d");for(let l=0;l<14;l++)s(20+Math.random()*120,120+Math.random()*80,2.5,"#d6f5a8");break;case"Orange":s(80,175,44,"#ffffff"),s(80,175,38,"#ff9d2e");for(let l=0;l<8;l++)t.save(),t.translate(80,175),t.rotate(l*Math.PI/4),t.fillStyle="#ffd37a",t.beginPath(),t.moveTo(0,0),t.lineTo(-8,-34),t.lineTo(8,-34),t.fill(),t.restore();r(100,120,40,-.6,"#3a9a3a");break;case"Chunky Caramel":o(80,175,"#8a4a12"),o(80,175,"#f6dfae");for(let l=0;l<6;l++)s(30+l*20,232+l%2*6,6,"#8a4a12");break;case"Baskin Robbins":s(55,180,28,"#ffffff"),s(105,170,28,"#ff9ec7"),s(80,140,28,"#7fd8f2"),t.fillStyle="#e8b86b",t.beginPath(),t.moveTo(40,205),t.lineTo(120,205),t.lineTo(80,262),t.fill();for(let l=0;l<10;l++)s(30+Math.random()*100,120+Math.random()*80,2,"#ffffff");break;case"Golden":for(let l=0;l<9;l++)a(20+l%3*60,130+Math.floor(l/3)*42,14+l%2*6,"#fff3b8");break;case"Milo":t.fillStyle="#ffffff";for(let l=0;l<5;l++)t.beginPath(),t.ellipse(80,130+l*24,70,8,0,0,7),t.globalAlpha=.25,t.fill();t.globalAlpha=1,t.fillStyle="#e4ff9a",t.font="800 28px Georgia",t.textAlign="center",t.fillText("malt",80,195);break;case"Cheesecake":t.fillStyle="#f4d27a",t.beginPath(),t.moveTo(25,230),t.lineTo(135,230),t.lineTo(115,160),t.lineTo(45,160),t.fill(),t.fillStyle="#f19ab5",t.beginPath(),t.ellipse(80,160,36,12,0,0,7),t.fill(),s(80,150,8,"#c4204f");break;case"Strawberry":t.fillStyle="#d0143c",t.beginPath(),t.moveTo(80,235),t.quadraticCurveTo(20,180,40,140),t.quadraticCurveTo(80,120,120,140),t.quadraticCurveTo(140,180,80,235),t.fill();for(let l=0;l<12;l++)s(55+l%4*16,150+Math.floor(l/4)*22,2.4,"#ffe48a");r(70,135,24,-.8,"#2f8a2f"),r(90,135,24,-2.3,"#2f8a2f");break;case"Mango":t.fillStyle="#ffcb2e",t.beginPath(),t.ellipse(80,185,38,52,.5,0,7),t.fill(),t.fillStyle="#ff7a2a",t.beginPath(),t.ellipse(95,200,24,38,.5,0,7),t.globalAlpha=.6,t.fill(),t.globalAlpha=1,r(70,128,36,-.6,"#2f8a2f");break;case"Hojicha":r(30,220,80,-.9,"#5a3414"),r(75,225,85,-1.3,"#7a4a22"),r(110,180,60,-2.2,"#5a3414");for(let l=0;l<12;l++)s(20+Math.random()*120,120+Math.random()*90,2.2,"#f1d4ac");break;case"Peanut Butter":t.fillStyle="#b9772a";for(let l=0;l<6;l++)t.beginPath(),t.ellipse(35+l%3*45,150+Math.floor(l/3)*55,18,11,l,0,7),t.fill(),t.fillStyle=l%2?"#b9772a":"#e6b36a";o(80,235,"#fff2cf");break;case"Mint":r(40,220,75,-.9,"#2e9d85"),r(80,225,75,-1.4,"#bff3e4"),r(105,175,55,-2.2,"#2e9d85");for(let l=0;l<8;l++)s(20+Math.random()*120,120+Math.random()*60,2.4,"#ffffff");break;case"Ruby":t.fillStyle="#ff7fb7",t.beginPath(),t.moveTo(80,235),t.bezierCurveTo(10,180,30,120,80,160),t.bezierCurveTo(130,120,150,180,80,235),t.fill(),a(40,125,8,"#ffe6f1"),a(125,140,10,"#ffe6f1");break;case"Blueberry":for(let l=0;l<10;l++){const c=30+l%4*32+Math.floor(l/4)%2*14,u=140+Math.floor(l/4)*34;s(c,u,15,"#3238a0"),s(c-4,u-4,4,"#9aa0ff")}break;case"Dark":t.strokeStyle=n,t.lineWidth=6,t.globalAlpha=.55;for(let l=-4;l<8;l++)t.beginPath(),t.moveTo(l*24,250),t.lineTo(l*24+90,120),t.stroke();break;default:t.fillStyle=n,t.globalAlpha=.9,t.beginPath(),t.moveTo(0,190),t.quadraticCurveTo(45,150,90,190),t.quadraticCurveTo(125,220,160,180),t.lineTo(160,215),t.quadraticCurveTo(125,255,90,225),t.quadraticCurveTo(45,185,0,225),t.fill()}t.restore()}function gC(t){const e=document.createElement("canvas");e.width=160,e.height=400;const n=e.getContext("2d");n.fillStyle=t[1],n.fillRect(0,0,160,400),n.fillStyle=t[2],n.globalAlpha=.9,n.beginPath(),n.moveTo(0,250),n.quadraticCurveTo(80,200,160,262),n.lineTo(160,400),n.lineTo(0,400),n.fill(),n.globalAlpha=.35,n.beginPath(),n.moveTo(0,60),n.quadraticCurveTo(90,100,160,30),n.lineTo(160,80),n.quadraticCurveTo(90,150,0,110),n.fill(),n.globalAlpha=1,mC(n,t[0],t[2]),n.fillStyle="#d3122b",n.beginPath(),n.ellipse(80,78,62,30,-.08,0,Math.PI*2),n.fill(),n.strokeStyle="#fff",n.lineWidth=3,n.stroke(),n.fillStyle="#fff",n.font="italic 800 32px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText("KitKat",80,80),n.fillStyle=t[3],n.font="800 30px Georgia, serif";const i=t[0].split(" "),r=i.length===1?[300]:[276,316];i.forEach((o,a)=>{let l=30;for(n.font=`800 ${l}px Georgia, serif`;n.measureText(o).width>140&&l>14;)l-=2,n.font=`800 ${l}px Georgia, serif`;n.fillText(o,80,r[a])}),n.font="600 14px Georgia, serif",n.globalAlpha=.85,n.fillText("~ flavour ~",80,366),n.globalAlpha=1;const s=new ho(e);return s.colorSpace=Xt,s.anisotropy=4,s}function vC(t,e,n={}){const i=n.variant??"a",r=i==="s"||i==="k"||i==="t"||i==="u"||i==="v"||i==="w"||i==="x",s=i==="b"||i==="c"||i==="e"||i==="f"||i==="g"||i==="i"||r,o=i==="d",a=i==="a"||o||i==="e"||i==="f"||i==="g"||i==="h"||i==="i"||r,l=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=new Td({canvas:t,antialias:!0,powerPreference:"high-performance"});c.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),c.toneMapping=vd,c.toneMappingExposure=1;const u=new Ad;u.background=new qe(1311759);const h=new Rn(38,1,.1,80);{const me=new Mc(c);u.environment=me.fromScene(new q_,.04).texture,u.environmentIntensity=.8}u.add(new H_(16771312,1706516,.5));const d=new Rc(16773344,1.8);d.position.set(3,5,6),u.add(d);const p=new Rc(16740256,1);p.position.set(-5,2,-4),u.add(p);const _=new ke;u.add(_);const y=new ke,v=new ke;_.add(y,v);const f=[],m=new L(0,-2.3,0),g=new tt({color:3894060,roughness:.65}),x=new tt({color:3115580,roughness:.5,side:dt,vertexColors:!0}),C=jn(.6,.2,.15,-.3,1);new tt({color:13214571,roughness:1,side:dt});const w=me=>{const Ee=[];return me.forEach(([De,Se],Ze)=>{for(let it=0;it<Se;it++){const Xe=it/Se*Math.PI*2+Ze*.55;Ee.push(new L(Math.sin(De)*Math.cos(Xe),Math.cos(De),Math.sin(De)*Math.sin(Xe)))}}),Ee},E=new L(0,-.6,0),P=s?1.95:1.6,S=(me,Ee,De,Se,Ze)=>{const it=m.clone().add(new L((Math.random()-.5)*.14,0,(Math.random()-.5)*.14)),Xe=it.clone().lerp(Ee,.55);Xe.x+=(Ze%2?.12:-.12)*.5;const ot=new ur([it,it.clone().lerp(Ee,.3),Xe,Ee]);me.add(new we(new Oi(ot,32,De,8,!1),g)),[.38,.6].forEach((Ke,He)=>{const Je=new we(C,x);Je.position.copy(ot.getPoint(Ke)),Je.rotation.set(0,Ze*1.9+He*3.1,0),Je.rotateX(1-He*.2),me.add(Je)})},M=(me,Ee,De=.42)=>new tt({color:new qe(me).multiplyScalar(Ee),roughness:De,side:dt,vertexColors:!0,emissive:new qe(me),emissiveIntensity:.04}),F=[jn(.36,.24,.7,0),jn(.46,.32,.55,.05),jn(.56,.4,.42,.12),jn(.64,.48,.3,.2)],X=(me,Ee)=>{const De=new ke,Se=[.55,.72,.88,1].map(Xe=>M(me,Xe)),Ze=22;for(let Xe=0;Xe<Ze;Xe++){const ot=Xe/(Ze-1),Ke=new ke;Ke.rotation.y=Xe*2.39996;const He=new ke;He.position.set(0,-.02+.06*(1-ot),.02+.13*ot),He.rotation.x=.2+1.15*Math.pow(ot,1.1);const Je=new we(F[Math.min(3,Math.floor(ot*4))],Se[Math.min(3,Math.floor(ot*4))]);if(Je.scale.setScalar(Ee*.62*(.7+.3*Math.sin(ot*3))),He.add(Je),Ke.add(He),De.add(Ke),i==="k"||i==="t"||i==="v"||i==="x"){const bt=be.get(De)??[];bt.push({tilt:He,closedAngle:-.25,openAngle:He.rotation.x,delay:ot*.25}),be.set(De,bt)}}const it=new we(new on(.07,12,8),g);return it.position.y=-.02,De.add(it),De},{makeLily:te,makeTulip:U,makeLotus:W,makeSunflower:Y,makeBougain:ie,makePeony:B,makeWaterlily:q,makeLotv:J,makeDaisy:re,makeLavender:ue,makeFritillary:$,makeOrchid:de,petalBlooms:be}=HA(r),Fe=(me,Ee)=>{const De=w(s?[[0,1],[.55,6],[1.05,9]]:[[0,1],[.5,5],[.98,8],[1.4,10]]),Se=[13111342,15622042,15908884,11111128,15624716,16052196,8130350,15900798,9226319],Ze=[15212604,16748472,16762656,16742938,11561686,16773344],it=s?[16748472,16774380,16756874,16747050,16767050,15884442,13609200]:[16752322,16774380,16751164,15887008],Xe=["rose","tulip","rose","lily","rose","tulip","rose","lily","rose"];De.forEach((Ke,He)=>{const Je=Ee??(i==="x"?["sunflower","lily","rose","orchid"][He%4]:i==="w"?"frit":i==="v"?["tulip","rose","rose"][He%3]:i==="u"?["lily","daisy","lavender"][He%3]:i==="t"?["tulip","lily","rose"][He%3]:i==="k"?["rose","sunflower","tulip","lily"][He%4]:i==="s"?He%4===0?"peony":He%4===1?"lily":He%4===2?"wlily":"lotv":i==="i"?He%3===0?"lotus":He%3===1?"tulip":"sunflower":i==="h"?He%2===0?"tulip":"lily":i==="g"?He%2===0?"rose":"lily":i==="f"?He%2===0?"bougain":"tulip":i==="e"?He%2===0?"sunflower":"tulip":i==="c"?"tulip":s||He===0?"lily":Xe[He%Xe.length]),bt=new ke;bt.position.copy(m),me.add(bt);const kt=new ke;kt.position.copy(m).multiplyScalar(-1),bt.add(kt);const zt=E.clone().addScaledVector(Ke,P+(Je==="tulip"?.05:Je==="lotv"?.35:Je==="frit"?.12:0));Je==="frit"&&(zt.y+=.34);const Qt=zt.clone().addScaledVector(Ke,Je==="frit"?-.02:-.15);if(Je==="frit"){const ze=new L(Ke.x,0,Ke.z);ze.lengthSq()<.02?ze.set(0,0,0):ze.normalize();const ft=m.clone().add(new L((Math.random()-.5)*.14,0,(Math.random()-.5)*.14)),A=new L(0,1,0),H=ft.clone().addScaledVector(A,1.62).addScaledVector(ze,.3),N=Qt.clone().addScaledVector(A,.5).addScaledVector(ze,.14),G=new ur([ft,H,N,Qt]);kt.add(new we(new Oi(G,36,.032,8,!1),g)),[.26,.48].forEach((j,Oe)=>{const Ve=new we(C,x);Ve.position.copy(G.getPoint(j)),Ve.rotation.set(0,He*1.9+Oe*3.1,0),Ve.rotateX(1-Oe*.2),kt.add(Ve)})}else S(kt,Qt,Je==="rose"?.042:.036,!0,He);const fe=Je==="orchid"?de():Je==="frit"?$(He%5===3):Je==="daisy"?re():Je==="lavender"?ue():Je==="peony"?B(He===0?16756938:[16753344,16762070][(He>>2)%2]):Je==="wlily"?q([16766950,16760022][(He>>2)%2]):Je==="lotv"?J():Je==="bougain"?ie():Je==="sunflower"?Y():Je==="lotus"?W(He%3===1):Je==="rose"?X(i==="x"?16249577:i==="g"?[16752056,16747947,16756932][He%3]:i==="v"?He%3===2?4878292:16744366:Se[He*4%9],.7-(He>7?.05:0)):Je==="tulip"?U(i==="v"?[16748472,16773344,16757711][(He>>2)%3]:Ze[He%Ze.length]):te(i==="x"?16774636:i==="s"?[16767462,16756422,16506056,16749242][(He>>2)%4]:i==="g"?[16774380,16766687,16773363][He%3]:it[He%it.length],!r&&s&&He%4===3?.45:1);Je==="lily"&&fe.scale.setScalar(s?.7:.72),Je==="peony"&&fe.scale.setScalar(.62),Je==="wlily"&&fe.scale.setScalar(.7),Je==="lotv"&&fe.scale.setScalar(1),Je==="lotus"&&fe.scale.setScalar(.66),Je==="sunflower"&&fe.scale.setScalar(i==="x"?.8:.95),Je==="bougain"&&fe.scale.setScalar(.8),Je==="edel"&&fe.scale.setScalar(1.18),Je==="frit"&&fe.scale.setScalar(1.15),Je==="orchid"&&fe.scale.setScalar(.95),fe.position.copy(Qt);const Ae=new L(0,1,0);fe.quaternion.setFromUnitVectors(Ae,Je==="lavender"?Ke.clone().lerp(Ae,.78).normalize():Je==="frit"?new L(0,.82,0).addScaledVector(Ke.x*Ke.x+Ke.z*Ke.z>.02?new L(Ke.x,0,Ke.z).normalize():new L,-.5).normalize():Ke),kt.add(fe),f.push({pivot:bt,delay:.2+He*(r?.145:a?.12:.07),seed:He,head:fe,hs:fe.scale.clone(),hq:fe.quaternion.clone(),petals:be.get(fe)})});{const Ke=new ke;Ke.position.copy(m),me.add(Ke);const He=new ke;He.position.copy(m).multiplyScalar(-1),Ke.add(He);const Je=i==="w"?360:s?760:520,bt=new N_(new Qc(.024,1),new tt({color:16777215,roughness:.7,emissive:8943496,emissiveIntensity:i==="s"?.07:.25}),Je),kt=new Gt;let zt=0;for(let Qt=0;Qt<(i==="w"?44:s?90:62);Qt++){const fe=Math.random()*1.5,Ae=Math.random()*6.28,ze=P+.05+Math.random()*.45,ft=new L(Math.sin(fe)*Math.cos(Ae)*ze,E.y+Math.cos(fe)*ze,Math.sin(fe)*Math.sin(Ae)*ze),A=new ur([m.clone(),m.clone().lerp(ft,.5),ft]);He.add(new we(new Oi(A,10,.008,4,!1),g));for(let H=0;H<9&&zt<Je;H++,zt++)kt.position.copy(ft).add(new L((Math.random()-.5)*.32,(Math.random()-.5)*.28,(Math.random()-.5)*.32)),kt.updateMatrix(),bt.setMatrixAt(zt,kt.matrix)}bt.count=zt,He.add(bt),f.push({pivot:Ke,delay:a?1.5:1,seed:77,grow:!0})}const ot=Sh();ot.position.set(0,-1.85,0),me.add(ot)};i==="d"?(Fe(y,"lotus"),Fe(v,"lily")):Fe(y);const Pe=w([[0,1],[.45,6],[.9,10],[1.28,8]]),Ye=new tt({color:13620188,metalness:.7,roughness:.35}),nt=new tt({color:13145946,roughness:.8}),Be=.5,Qe=.95,I=.075,Ce=new wr(Be,Qe,I),oe=new wr(Be,.06,I*.6),xe=1.75;if((o?[]:Pe).forEach((me,Ee)=>{const De=k0[Ee%k0.length],Se=new ke;Se.position.copy(m),v.add(Se);const Ze=new ke;Ze.position.copy(m).multiplyScalar(-1),Se.add(Ze);const it=pC[Ee];let Xe=Be,ot=Qe,Ke=null,He=null;it&&(Ke=new EA().load(it,G=>{G.colorSpace=Xt,G.anisotropy=16,G.minFilter=lo,G.generateMipmaps=!0,G.needsUpdate=!0;const j=G.image;He&&(He.scale.y=1.15*j.height/j.width/.66)}),Xe=1.15,ot=.8);const Je=me.clone().multiplyScalar(.55).add(new L(0,.9,0)).normalize(),bt=E.clone().addScaledVector(me,xe),kt=bt.clone().addScaledVector(Je,-ot/2),zt=new ur([m.clone().add(new L((Math.random()-.5)*.1,0,(Math.random()-.5)*.1)),m.clone().lerp(kt,.5),kt]);Ze.add(new we(new Oi(zt,20,.022,6,!1),nt));const Qt=Ke??gC(De),fe=new tt({map:Qt,roughness:Ke?.4:.28,metalness:Ke?0:.15,transparent:!!Ke,alphaTest:Ke?.5:0,side:Ke?dt:Vi}),Ae=Ke?He=new we(new Si(Xe,.66),fe):new we(Ce,[Ye,Ye,Ye,Ye,fe,fe]),ze=Je,ft=new L(me.x*.6,0,me.z*.6+1),A=ft.clone().addScaledVector(ze,-ft.dot(ze)).normalize(),H=new L().crossVectors(ze,A).normalize(),N=new Xi().setFromRotationMatrix(new Mt().makeBasis(H,ze,A));Ae.quaternion.copy(N),Ae.position.copy(bt),Ke||[-1,1].forEach(G=>{const j=new we(oe,Ye);j.position.set(0,G*(Qe/2),0),Ae.add(j)}),Ze.add(Ae),f.push({pivot:Se,delay:.3+Ee*(a?.1:.07),seed:40+Ee,grow:!0})}),i!=="d"){const me=Sh(15881071,16774134);me.position.set(0,-1.85,0),v.add(me)}const ne=(me,Ee)=>{const De=document.createElement("canvas");De.width=De.height=128;const Se=De.getContext("2d"),Ze=Se.createRadialGradient(64,64,0,64,64,64);return Ze.addColorStop(0,me),Ze.addColorStop(1,Ee),Se.fillStyle=Ze,Se.fillRect(0,0,128,128),new ho(De)},Ge=new ph(new wc({map:ne("rgba(255,90,150,0.5)","rgba(255,90,150,0)"),transparent:!0,depthWrite:!1,blending:ar}));Ge.scale.set(16,16,1),Ge.position.set(0,0,-4),u.add(Ge);const Re=90,b=new Ht,T=new Float32Array(Re*3);for(let me=0;me<Re;me++)T[me*3]=(Math.random()-.5)*10,T[me*3+1]=(Math.random()-.5)*9,T[me*3+2]=(Math.random()-.5)*4;b.setAttribute("position",new tn(T,3));const V=new Xl(b,new ea({color:16763352,size:.025,transparent:!0,opacity:.7,depthWrite:!1,blending:ar}));V.visible=!window.matchMedia("(pointer: coarse)").matches,u.add(V);const he=new X_(h,t);he.enablePan=!1,he.enableZoom=!1,he.enableDamping=!0,he.dampingFactor=.07,he.minPolarAngle=1.2,he.maxPolarAngle=1.75,he.target.set(0,0,0);let D=0,k=0,ee=0,Z=0;const K=me=>{ee=me.clientX/window.innerWidth*2-1,Z=me.clientY/window.innerHeight*2-1};window.addEventListener("pointermove",K);const Q=new j_(c);Q.addPass(new Y_(u,h));const ae=!/noascii/.test(location.search),z=new Aa(K_());z.enabled=ae,Q.addPass(z);const ce=new Aa(Z_);Q.addPass(ce);const le=()=>{const me=t.clientWidth||window.innerWidth,Ee=t.clientHeight||window.innerHeight;c.setSize(me,Ee,!1),Q.setSize(me,Ee),h.aspect=me/Ee;const De=h.aspect<1;if(s){y.position.set(0,0,0),y.scale.setScalar(1.12),v.visible=!1;const He=Math.max(6.4/(2*.344),5.8/(2*.344*h.aspect))*1.04,Je=h.position.clone().sub(he.target);Je.lengthSq()<.01&&Je.set(0,.2,1),h.position.copy(he.target).add(Je.normalize().multiplyScalar(He)),h.updateProjectionMatrix(),ce.uniforms.res.value=[me*c.getPixelRatio(),Ee*c.getPixelRatio()],z.uniforms.res.value.set(me*c.getPixelRatio(),Ee*c.getPixelRatio()),z.uniforms.cell.value=Math.max(4,Math.round(4.5*c.getPixelRatio())),z.uniforms.amount.value=i==="s"?.32:i==="w"?.22:.6;return}De?(y.position.set(0,2.4,0),v.position.set(0,-2.5,0),y.scale.setScalar(.88)):(y.position.set(-2.8,0,0),v.position.set(2.6,0,0),y.scale.setScalar(1));const Se=De?10.6:5.6,Ze=De?5:12,it=Math.max(Se/(2*.344),Ze/(2*.344*h.aspect))*1.04,Xe=h.position.clone().sub(he.target);Xe.lengthSq()<.01&&Xe.set(0,.2,1),h.position.copy(he.target).add(Xe.normalize().multiplyScalar(it)),h.updateProjectionMatrix(),ce.uniforms.res.value=[me*c.getPixelRatio(),Ee*c.getPixelRatio()],z.uniforms.res.value.set(me*c.getPixelRatio(),Ee*c.getPixelRatio()),z.uniforms.cell.value=Math.max(4,Math.round(4.5*c.getPixelRatio())),z.uniforms.amount.value=.2};h.position.set(0,1,12),le(),window.addEventListener("resize",le);const _e=new Da,ve=new Xi,pe=r?2.15:1.4,R=2.5,se=new Map;if(r)for(const{pivot:me}of f){if(me.parent!==y)continue;const Ee=new Map;me.traverse(De=>{if(!(De instanceof we)||Array.isArray(De.material))return;const Se=De.material;let Ze=Ee.get(Se);Ze||(Ze=Se.clone(),Ee.set(Se,Ze)),De.material=Ze}),se.set(me,[...Ee.values()])}const Le=r?Math.max(...f.flatMap(me=>(me.petals??[]).map(Ee=>me.delay+pe+Ee.delay+R))):a?5.2:4.2;let Ue=0,ye=!1;const O=performance.now();let Me;const Ne=me=>{const Ee=r?Me??me:O,De=n.freezeAt??(l?99:(me-Ee)/1e3);D+=(ee-D)*.05,k+=(Z-k)*.05,f.forEach((Se,Ze)=>{if(r&&Se.pivot.parent===y){const it=De-Se.delay,Xe=Ud(it/pe);Se.pivot.visible=Xe>0,Se.pivot.scale.setScalar(Xe);const ot=se.get(Se.pivot);if(ot){const Ke=Rl(it/.65);for(const He of ot)He.opacity=Ke,He.transparent=Ke<1}if(Se.head&&Se.hs&&Se.petals){const Ke=it-pe,He=Rl(Ke/R);Se.head.scale.copy(Se.hs).multiplyScalar(Vl.lerp(.34,1,He));for(const{tilt:Je,closedAngle:bt,openAngle:kt,delay:zt}of Se.petals){const Qt=Rl((Ke-zt)/R);Je.rotation.x=Vl.lerp(bt,kt,Qt),Je.scale.setScalar(Vl.lerp(.64,1,Qt))}}}else if(a&&(Se.head||Se.grow)){const it=Math.min(1,Math.max(0,(De-Se.delay)/pe)),Xe=Math.max(.001,1-Math.pow(1-it,3)),ot=Math.max(.001,Math.min(1,it*3));if(Se.pivot.scale.set(ot,Xe,ot),Se.head&&Se.hs){const Ke=Math.max(.001,F0((De-Se.delay-.95)/1.5));Se.head.scale.copy(Se.hs).multiplyScalar(Ke)}}else{const it=Math.max(.001,F0((De-Se.delay)/1.6));Se.pivot.scale.setScalar(it)}Se.pivot.rotation.z=-D*(.1+Ze%5*.012)+Math.sin(De*.9+Se.seed*.7)*.014+(r?Math.sin(De*1.7+Se.seed*1.9)*.006:0),Se.pivot.rotation.x=k*.05+Math.sin(De*.7+Se.seed)*(r?.01:.008),r&&Se.head&&Se.hq&&(_e.set(Math.sin(De*.8+Se.seed*1.3)*.035,0,Math.cos(De*.62+Se.seed*.9)*.028),ve.setFromEuler(_e),Se.head.quaternion.copy(Se.hq).multiply(ve))}),_.rotation.y=Math.sin(De*.35)*.1*(1-Rl((De-8)/2)),he.update(),ce.uniforms.time.value=n.freezeAt?3.7:me/1e3,Q.render(),r&&Me===void 0&&(Me=performance.now()),De>Le&&!ye&&(ye=!0,e()),Ue=requestAnimationFrame(Ne)};return Ue=requestAnimationFrame(Ne),()=>{cancelAnimationFrame(Ue);for(const me of se.values())for(const Ee of me)Ee.dispose();window.removeEventListener("resize",le),window.removeEventListener("pointermove",K),he.dispose(),Q.dispose(),c.dispose()}}function _C(){let t=null,e,n=!1,i=0,r=0,s=0,o=!1;const a=66,l=60/a,c=C=>440*Math.pow(2,(C-69)/12),u=[[41,53,57,60,64,67],[40,52,55,59,62,66],[38,50,53,57,60,64],[36,48,52,55,59,62]],h=[72,74,76,79,81,76,72,69];let d,p;const _=(C,w,E,P,S)=>{C.gain.setValueAtTime(1e-4,w),C.gain.linearRampToValueAtTime(S,w+E),C.gain.exponentialRampToValueAtTime(1e-4,w+E+P)},y=(C,w,E,P)=>{const S=t,M=S.createBiquadFilter();M.type="lowpass",M.frequency.value=2200;const F=S.createGain();_(F,w,.012,P,E),M.connect(F),F.connect(e),F.connect(d),[[1,1,0],[2,.22,3],[3,.06,-3]].forEach(([X,te,U])=>{const W=S.createOscillator(),Y=S.createGain();W.type="sine",W.frequency.value=c(C)*X,W.detune.value=U,Y.gain.setValueAtTime(te,w),Y.gain.exponentialRampToValueAtTime(Math.max(.001,te*(X===1?.5:.05)),w+P*.6),W.connect(Y),Y.connect(M),W.start(w),W.stop(w+P+.2)})},v=(C,w)=>{const E=t,P=E.createBiquadFilter();P.type="lowpass",P.frequency.value=650;const S=E.createGain();S.gain.setValueAtTime(1e-4,w),S.gain.linearRampToValueAtTime(.055,w+1.8),S.gain.linearRampToValueAtTime(1e-4,w+l*4+1.2),P.connect(S),S.connect(e),S.connect(d),C.slice(2,5).forEach((M,F)=>{[-7,7].forEach(X=>{const te=E.createOscillator();te.type="sawtooth",te.frequency.value=c(M),te.detune.value=X+F*2,te.connect(P),te.start(w),te.stop(w+l*4+1.4)})})},f=(C,w,E,P)=>{const S=t,M=S.createOscillator(),F=S.createGain();M.type="sine",M.frequency.value=c(C),_(F,w,.02,P,E),M.connect(F),F.connect(e),M.start(w),M.stop(w+P+.1)},m=(C,w,E)=>{const P=t,S=P.createBufferSource();S.buffer=p;const M=P.createBiquadFilter();M.type="bandpass",M.frequency.value=E,M.Q.value=.7;const F=P.createGain();_(F,C,.004,.16,w),S.connect(M),M.connect(F),F.connect(e),S.start(C,Math.random()),S.stop(C+.3)},g=C=>{const w=t,E=w.createOscillator(),P=w.createGain();E.frequency.setValueAtTime(90,C),E.frequency.exponentialRampToValueAtTime(40,C+.2),_(P,C,.006,.32,.2),E.connect(P),P.connect(e),E.start(C),E.stop(C+.4)},x=()=>{const C=t;for(;s<C.currentTime+.35;){const w=Math.floor(r/8)%4,E=r%8,P=u[w],S=E%2?l*.12:0,M=s+S+(Math.random()-.5)*.012;E===0&&(v(P,M),f(P[0],M,.34,2.2),g(M),P.slice(1).forEach((F,X)=>y(F+(F<55?12:0),M+X*.035,.05,2.4))),E===3&&P.slice(2,5).forEach((F,X)=>y(F+12,M+X*.03,.03,1.4)),E===5&&(f(P[0]+7,M,.2,1.2),g(M)),E===4&&m(M,.05,1800),E%2&&m(M,.014,6500),(E===2||E===6||E===7)&&Math.random()<.55&&y(h[Math.floor(Math.random()*h.length)],M+.02,.06,2),s+=l/2,r++}};return{start(){if(o){t&&t.state==="suspended"&&!n&&t.resume();return}o=!0;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;t=new C,e=t.createGain(),e.gain.value=1e-4,e.gain.linearRampToValueAtTime(n?1e-4:.55,t.currentTime+2.5);const w=t.createBiquadFilter();w.type="lowpass",w.frequency.value=3400,e.connect(w),w.connect(t.destination),p=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const E=p.getChannelData(0);for(let U=0;U<E.length;U++)E[U]=Math.random()*2-1;const P=t.sampleRate*3.4,S=t.createBuffer(2,P,t.sampleRate);for(let U=0;U<2;U++){const W=S.getChannelData(U);for(let Y=0;Y<P;Y++)W[Y]=(Math.random()*2-1)*Math.pow(1-Y/P,2.1)}d=t.createConvolver(),d.buffer=S;const M=t.createGain();M.gain.value=.55,d.connect(M),M.connect(e);const F=t.createBufferSource();F.buffer=p,F.loop=!0;const X=t.createBiquadFilter();X.type="bandpass",X.frequency.value=3e3;const te=t.createGain();te.gain.value=.004,F.connect(X),X.connect(te),te.connect(e),F.start(),s=t.currentTime+.1,i=window.setInterval(x,120),document.addEventListener("visibilitychange",()=>{t&&(document.hidden?t.suspend():n||t.resume())})},setMuted(C){n=C,t&&(!C&&t.state==="suspended"&&t.resume(),e.gain.cancelScheduledValues(t.currentTime),e.gain.setTargetAtTime(C?1e-4:.55,t.currentTime,.25))},stop(){clearInterval(i),t==null||t.close()}}}const yC="data:image/gif;base64,R0lGODlhAAGAAJECAAAAAP///wAAAAAAACH5BAEAAAIALAAAAAAAAYAAAAL/lH8AtizbkJy02ouz3ljxD4biSDJBACXPWrbuCwIoTNd2fEKKp0faDvTdhiTZjIgkel4y4Cm3wz0VKGGyEi1ZJcbj9etqbqXdJ/QjLkOz4ESuKIybl7exiF6ftpq5uf6nBmXm1fZwFtLElRBICJPIVDVUZgc45ffWATFHNVnI9cdhFGcyOKc1IQp5OMJmuMnaNQmaIds36+naeBGrKFqKedfIuzdI2bH2EGiM9ftrB5RbfIubu0w15aOJ0rxskUo6LfWKWMyom+lUDk0huuMcDrjOiu3NvWjpXPSnHMpmroOm2TZToQSWehbLXJ9uE/wgkHdsUxxlmK5hK6bvYr4f/9gsHnzEUWAnNNdi0duV8B+wGDIk9NnwLwKjb9o8LoRIyyDBkDoFMYwm8tyuKmrcWVOIryKeoewCMKCEdIbKI9p6nuSpk6HCoiBzJr3082nPpewo8im3EkuQh06gjo0q1US6rDCDwmt68GOkukmLInKn7idcaUIRlGJx0a1ViZ1kxtwYEe1OrAMlF/4kslVBuv0Wf2OZ7e5gqz22GrSWF2NAsAknDyXalxxpcadX0TIa5CrmxSLBcRvLlgvgTWtwohpeWZDreu/SRp692m5Xb75sybIymlurILU4G5KjV+NdoPlsap27drNn2Vlto7qk3A/45tqZES25/vNTTh2Ri/82upFf4gzD13rsGfjeV6c5pl1WCLFlU2bTmBehampZBttykVnUDQ+8SRXWVAfZZ8tbbqjjWYjZ/QcYhyOiUyE/6r041FwO6vccYRbultyCDbRTUoyTqPhhhygKSBl8zjH3EVYVYihYbTueqOA7j4hx337c9UhkFc5odhx5Ch4lZolLCkdeKmTx+OGZTH7kEXZ5+TfQlZzE4+V4Wtqo54lxKnmZK39+teZD8eWZpzHDpYNeoa9BRiCVhJp00yJkRPqeixIViGhreg7Z10hvagoZSjIBA2Z0O+IoZlHSTPfXfsc8GRZQlHKZ462ivlnZVqkyWSuMkbIqoiWcwPoFd9z/gdYXPspusWiz9xmXjK5cchhdsHzJAa12WyZKTQ3mrVFcqckQ1iKdwriaIZzBsuqIc4V+y5h12oar1rOl6Ysdv9Xy26++/yoLBxLwwkTwwI7iy3DDDhMT6MMST0wxvgtXjHHGuKQg01OOXKwxSyGPjMYKHR+c77f3kvzJyiwzoW0U+wo6I3ovQ+wyxr+SAQtyy97GX3Ix/2zDzmoZ6qYWRNfBIcjAzjPVg6TuyoE0RSfUjw7lwJGFMk4jrG7EeIl9odALZUKohjAZIu5MHYZNNps/apqzb8UZ/drKpPaKGn1xN9QSDVEdNfgd2JKCsqpbGx7k12yl7d7Yp+kzEd6S/9tjqplqF9hi5AfWp/iUXgGX45eWfyKAU4a9FDrmwX2neZ+PkltnP4uM5jhcguUWGMhIcfV2em7Q5p1ccp1FYzDQ5fQjosXPPnkly0OPoAW/3J57m3NXJJ7orduzsJqxa24kb+dVx3dn2pMwyLa/oYgqhtsIz6mDhODhaY/69z0+1fX4ZxTiTS8MwCqWjM6lvSh55gx3kpSO9Bcxk7gKU9Qx0YyqR4xuvaFYkEJgkS74vviExi4QVBSlTqgbU3nNcXbD4NqQpsHmhdB1+2lQ8kpHHB2NMIQHLMtCpDU/z7HJXKNbX0BOJS/ukTA1lUsNDXEIwdr5CXL745XZujMe3P+RJIfPiwjv9uIGGS4RXZfTnfoAlTz0daeHwvki7fqzsxWFqEq9AZp85PO6Fk7qhJIbTK3YVcfO2WtvcfMjCKO3reyYkHwTpF6JgDQO4YyPiFCkoRy9RyJEFpF0nEvRo3CnGOIYsixPalLNphYXQZEGk5d7YlnKBD6tTNKUJAIlSso1ygqaL3RqBKMfY6MeQCrqPilKnJ+0mElQIuSR4ekT8gaYNydOB0voctaAdPicUnbvPM5TTjvKSBpkqbJdyKBfjQ4lHgUWro30CmLSxsYu37WJlT4cF6NaSU20iJOaXPkb9vi0QQoyJ0JiGNUd/Wk3ruCpXMRExhZ9FtAk6hD/lWtaQhpaFAxCboeF1VjUMCf1zrJZiSRIdMy9AJgeYvmNS/NDh5+g9g9xMUacMBTkSavVkZA+TRXFOVqCnGgsLJFJVlwTmEyVGEGTFvQOJoOGMXcKM2rVD47p0unNoPrUfBXBZCrIKl7qpgQ3MvSbV81ISS3GVQc00HBXfdaeOFrW42QDrKxIK1fpGte86pWAJ2PBXv8K2MBeQapME6xhw6SzdiZMpng9LEnygFCgmfN/z5QPTZXX2ImdzqxFs2pn4hQS/DjLqzx5FztKprQmOlRw/tOCZ6lDpwB6kYqkveUthskt283jft6C66gE99pMdlOIUzQTHyG2OL/a56x1/4nZbdsZ3E8CN7I/nd+fHFXZoOTsdw7Aquxolq181bGo/SFvljLCzKRQNrZtQS4ZQymVze1GgULRZnQdeMOpynd0KqFWdn+z3felQLgAvE0koSrJcDpmk66s5HfhaTp49dK490WaNJ9BTth8NL/3cBMoqRIoRR6SksxbUArDiFLZupaLxL2O0KKZ3BpuDpDvTdqKxCZHMnjrxMUVMOOClkOaVoduMLYQraxIERHObib79Q2Ts2hRNNISnnE63BkXiJAhd6TIGFlndanIYSpVFnnlc6exsojOIHrNwWEWbm+l2EfyWbGZ4x1irzSZ4Do5i8cW1rN1ZjzLBrdS0G4erv+SkynnZMKtzkO8FSXxY60fgvGnke4VlxdUEFpd1s507CmwjOvIeRYmyWazTqMPGrsxOPqZAhVLFOnpQxZPOo+w7PSntslgUWNYh/DBkbLgR1VVMzKe/ws0QuOJSZD8kqoLJQrYbpzsiYq2TtiF5nJXeY5p4zlJ6AuH+LDNO/qeNGxbIfAHQw1rVy97KTd2bjW9l78bzfWC7jbxl768bjZbFci1IQsHH9znP0c7gStOd55vxOFKb3u+2PSKRjUyHynfN8lsDLiDCt7m48i6off86p71yd+Gz+rh5Ip4oOv9cfkCNFHjhiVAoHfRjUK6lkJb1tvIJzsA4fwmO2woiXP/zeg5u3Uzg/LmqNIQ2l2z2uCuHtNqaAxnMeMX4BYH6O6EOeujh0pDnvrjR4ue9XOCLmu+quhKYopepE4cwLLstdNJ6TFJDLK2iGvagEFj92rz9m7u7fnQ/AU2IKaEsEk4Fh18qyanKvfHRgJPYynYajCMK0M0zizYpnt3jm1MTtRdruct5i+AbfZlBe2r5TF7NZQ49rCaV+viLVbh1cueqZl/fcN8O/vc676NTMN9rHYviQVbSmd3I7xcqzx6HJx+96VXSueV0J8mc3r54AX+UWuCuB/UlTa+MH6Ha+F7BPvutKzF62KfDl6vjgIVD1FeeiMRPtq2bWt4m+bzOxx2/5K+aLJ9Lkk0tBJGLdNdB7JG/LNG0xVhXvRSSnNvmLVltqJ13SQY2UeBaYd26MZ0bGY0BBJ5QEd1xYVEzjZngmZ28SMvbddFx7dC4Td11AZfVUFdZmQ4g5Rzu0QdPAKD8yZZMoiB0gd03ccrBXaDnJZx15ZhZcZJQwg8XUY4D1SEYkYo8WIlQmZtAWhxQdeDNehCWUg20NaFKcaCLWhllCZyXyVGWzh89vVdudRJvZYkFiQ9Y/cXOtc9ozYmt/ZGnaYfh5dhC+dxTJQyDOeGWkKEWJgyPrM0cWg+u8ZS70RqUWRlzWds0td9r/JajmZp+vaE6iYl2UNwjOiHLaiH1f9Qd1hkiAkyYbXFhoOWhJfWHCi4cau1XjQIXytFEDRRJdoUJZW2aS0jWirGiq04UGOhU78DJ/qlcrPEXenXHj/XFC5mLAIEa340JM2FZR74diMWYsrIGVfSjAemiEf4LqcoitKkjeSoR0D1LnbncDllazo4OBn4OHCof7IobClyiefGhdSGXjfnjhIHisKYCR6EaXCFKciiho/0PYTWdPKWdhG0SgR1WmT2j5G1aA9IPMx1cJ0ojeQoRy4zE9gYVEFyISgkj3kmTCinBwfzYf6UY4WWGRiXbv3Ea/kHO6kWeyRnkyMYdfPYDnqBeGjYUV9CXANZbuHjVBQyZDBpTQXFJ0yPZRrzgkuSoTe/w4ge4i7eV1NK4n+ZFk/7lF1dyYCA4olgJ5bHNE4lt13p4jv4M3leAotT01oDlRtzo0s+B1b/dTZOoitUQxNilXx5w1MgRxkK55Ko4jQx54MOZ3f7VpO4giakNJeykZcAkzWCF2yXF3doA2KxV11udD6YKYtkF4YV+DCTJ0hRaDAmeH+Y4XgIgy7atpOeQHeFF3qiR30VWJsKCEPPRjCWqVm5yXxzZXlLdQ/CaX3JCXqvpJzN6ZzUUAAAOw==",z0={idle:[[-3,-3]],alert:[[-7,-3]],scratchSelf:[[-5,0],[-6,0],[-7,0]],scratchWallN:[[0,0],[0,-1]],scratchWallS:[[-7,-1],[-6,-2]],scratchWallE:[[-2,-2],[-2,-3]],scratchWallW:[[-4,0],[-4,-1]],tired:[[-3,-2]],sleeping:[[-2,0],[-2,-1]],N:[[-1,-2],[-1,-3]],NE:[[0,-2],[0,-3]],E:[[-3,0],[-3,-1]],SE:[[-5,-1],[-5,-2]],S:[[-6,-3],[-7,-2]],SW:[[-5,-3],[-6,-1]],W:[[-4,-2],[-4,-3]],NW:[[-1,0],[-1,-1]]};function xC(){if(!window.matchMedia("(pointer: fine)").matches||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>{};const t=document.createElement("div");let e=48,n=48,i=160,r=160,s=0,o=0,a=null,l=0,c=0,u=0;const h=10;Object.assign(t.style,{width:"32px",height:"32px",position:"fixed",pointerEvents:"none",imageRendering:"pixelated",zIndex:"60",transform:"scale(1.5)",backgroundImage:`url(${yC})`,left:`${e-16}px`,top:`${n-16}px`,filter:"drop-shadow(0 0 6px rgba(255,150,200,.45))"}),t.setAttribute("aria-hidden","true"),document.body.appendChild(t);const d=m=>{i=m.clientX,r=m.clientY};document.addEventListener("mousemove",d);const p=(m,g)=>{const x=z0[m][g%z0[m].length];t.style.backgroundPosition=`${x[0]*32}px ${x[1]*32}px`},_=()=>{a=null,l=0},y=()=>{if(o++,o>10&&Math.floor(Math.random()*200)===0&&a==null){const m=["sleeping","scratchSelf"];e<32&&m.push("scratchWallW"),n<32&&m.push("scratchWallN"),e>innerWidth-32&&m.push("scratchWallE"),n>innerHeight-32&&m.push("scratchWallS"),a=m[Math.floor(Math.random()*m.length)]}switch(a){case"sleeping":if(l<8){p("tired",0);break}p("sleeping",Math.floor(l/4)),l>192&&_();break;case"scratchWallN":case"scratchWallS":case"scratchWallE":case"scratchWallW":case"scratchSelf":p(a,l),l>9&&_();break;default:p("idle",0);return}l++},v=()=>{s++;const m=e-i,g=n-r,x=Math.hypot(m,g);if(x<h||x<48){y();return}if(a=null,l=0,o>1){p("alert",0),o=Math.min(o,7),o-=1;return}let C=g/x>.5?"N":"";C+=g/x<-.5?"S":"",C+=m/x>.5?"W":"",C+=m/x<-.5?"E":"",p(C,s),e-=m/x*h,n-=g/x*h,e=Math.min(Math.max(16,e),innerWidth-16),n=Math.min(Math.max(16,n),innerHeight-16),t.style.left=`${e-16}px`,t.style.top=`${n-16}px`},f=m=>{m-c>100&&(c=m,v()),u=requestAnimationFrame(f)};return u=requestAnimationFrame(f),()=>{cancelAnimationFrame(u),document.removeEventListener("mousemove",d),t.remove()}}const SC=["5oJAfUeeeI9AlQHoqDP+vTNJ9K0QBSnjSsIVUYPVaKHmicNocC+UAVMINygatkssYFjEt7d5D9PQ7QYrrtQiW0F5hWcxycubCL0TE5x53pbI2/r4f33B4lEatAqa7rEsY92zAQ/cg+GjsCxeNz8pOXTdMNEx5QgFrfcVBvKPA7M6BofjHp3LCwQji/ghuCxdOQ3ufMeF1Pq+gxvKiYO0c4do1QmLbuCKtGv7dLFFIpvZMjmZiw==","/L74JGZa8l9dMVGFp/7+ieqUneKfPxERZak1NyE4CG94fZSkPMahFHEP5RrQFv5LPZCsOIfS+mpflWKgGxepoBFR4B6+Pm/0H14M1tB3JceauV/5c0eYAzdzsURCVMlI9Gl+kfLdXSm+jtMHTNcCiUfooD+PFfw3JvoesobP2bIWXvNZpyNojnje2covqMU+SH6Ru5hpNA+ac0kXFUyqYc42Zb+pP4fLDJWAAGtVow==","1SxN8REft7aDd50x1sgggUqE/lbWYKnJ28DPKpSi7ya42ZRMPRT0NTBMY3ktH6hd8Qn2tkFhFhjPhwVDbYYaT12hiuvjFCZVkCZRmN9aH9u2ns4Sp++dpKGHDaeI8TracjP//0XsxRyeKRzmd3dXn+bV806awXwBB9XtWcBFpz+5oTyxRfRi/060R4UnlYJ1HHBECoFoIVrS/X7jBr4lKOVA5o4hi33K","uhtUYKxKKX9G2KThD3CCC9gpNG1DpJUvOoR/TwSE9NJkp2b2JW4aQY1K0zHDvk7u3sBfk0Zp591Flp5E2ohnKFPGxENOyvv4izXqFZ3U0aGeYBl9Y1SBwp1XhoSFlYj3eTKFJm1ebuR6nY2uevPDGIoP6Al9H9afGpY56FrKAX+Ax+QX1oXIVQ4FXCH0lls1wGkCREm945PFMuUqGPLiaVy+bk+pQz7jxLO3HOkktDs1QybcNxnWQ9o=","pmVs3+AldlW03vB5b//Qoo+ZHDc1Y7GnTvG1MuJSewSK0N/7/4HwoEKxODNmiEqop5swcd58zP5QeVC+YicpdQF5jbjV3WANnqERh4Pgp1dPg78Dbatf3QRoG7vUcjnU69eqG7E7UIGLZ2IEjcvdZ5ACTy1n4KV2cQC1WQkpdvHRqioryOS56K5Gu1mgznLDKryqp0JlLt1Tg8xhE3/eoE0MJDMFZQHEoF6jku4=","zEa8nwlk+Nv0vygH8ItuOidkEY44dOZ5tnLYiPhlnFNd1doHHBewzch+NvJT7Y6LinacgmWM2XoVYv5NTVTPVO2qJ3ICQZSM2bd1Rd5j06LOZbLKzZc2ea5q3n6LelDayCg0nhPHyYvOUzz97qRJxGXYBu49GZft0GbEYwLNyU5Mkl6o4ODSbWnLXQnq9t4IzTUeQvA53+CC/pwoCcYFTU/hZzMfWXt/rUajS9hNpJSC+qs=","pX2BdVGcmfeI+0VAHNtwnRlz80Nbuwo0hpGvNq0kH5OpJR4vd0g0EGQrehSTZJ4PkPURWc8Ba7qK8BQZ6td6/AoHgaelBQfIyxUMJ9kchNPbMDDTP3V/LaYGu7PBgv8JHWIjdTCb+xjGxThIdG4r3DmONy46e4CTjlP5qwyi4q5f2LsYSgcbsfN+QTrEDfHYGpIRJ4haK9lez2QOKD4f3Q4yUw==","hShuRwmz4y0hVlUwQogjjcZms2q9+xbVcs/mx2Tlau8y27bgdqDhY5OoI9p42D6rkW6bvnUHOSQduA/kov5JAcoTl8W8XCB6BM+e7+/rRe6zGewqv4061q7XD5eXsZOUNYNUMtx9XIgGqholaXAd75+nI6ncRUK9wHQCq9B0DnYoS+iKJ/WbhSKnw8k4x6Xb62FgAkdpcxIh7eiFJMqDH9xc59dnOZ3UFDo1XwR8IdPXO94tBA==","ikKIlPYAXNM/GEwYjVooSWUA6eUVcGjHOu6yzg+SwFymRCVE4EkxXgGK82sPmdywjE8D04dJW+7QVkdsfPKTwF6N7sy+R2a4d0ncNObWK1CAxxCK7El6qmZfdQec3bPQHpBt7HWqgwBO0Yzt41WaSNblXfIPwXrLxHcqMiBDgffSadyI4PaxIKPyKNWuHPoJkxeSb6P1E2xmi9JbKFAikraPU5PKv67zRQkrOKopebGwsp4f+Q==","xNTP/ePnxuxdd/yPq8V7JvTQJwJT48Bz0vvrbVe4t4CWFY6fDfqytZNd5pGgKc/6xWVho5/Y6kC7rqlBJLAbeG8zKZV9RLVxmjGGfGT1Pzse2pnX2FWB2Apg8oKHuuIZYBmyFtEjAkMh9strjpknFXBsIPy142SODsEmezrqgbGS0u7S6dWS8n+1o0q/5VGn3z6JnKNCgu0MP9ltZigWjMhxLsrRkuqpO+SX9GyCTVsdT2bQZA==","GsW7yrz1EXtcoHYtkl6MR3/f/yy3y/W6IidSJ1EnjEEzBQtX4JORO+LIUuAQk1IC2IYx+jHL4eHgzHgH5Zw9WsZUpjtDYYAaxLZstXqHq8KzNVgukcjOPW+mCKF4fiupIyKmBzMsNj7fRJwmofdgmmABpzqniHdN0GFjnk9IjOGyTrxWMT/g9lbb8VIJ6+oHjxkd/TqcUeFWirnEtXMjAtpjMolwbZmCGTyxkjHxfbnWCHzxzg==","FL8IiW8EaeanF+TjcS8NGas0Pkr84hjYi16EafADOXqMAz2XkUnxM4YupTDiNMOahEbB3LDTFm+k5pV+VGZiERyQpWEJOZ4ZkvGPEIBmeqtItavJdQMVMftflwTFPQgb8BqVaVP3YixaDrhcMNhelpdfQP966U8waMXPWwyAQTCeCTMhOyyHZH0FQmK723d3QE2+2bQR9mU4FoygC5eL30Jp1PGgnJIkj7Lm6HzUwdoNIqUEr1q6YorjEgtMA4W9Lj0QjCLr3vMF4I10m/OWlz4TxQsy3w==","cK4GIaan9G3+q2IWIUA1FavDt47c2qbir5MIfmDXwYT//zEP1/Auk5nlGFVZeTMb9ukIjV2Fsa4N6m+AAUiggPsaTOhPZ1GlcnYwpxqGNDS0buH42cYwmE20taPy+5zNyLNj9pR+GxycMm0+JsfhBbOiEKIJOOlzef1M5XDzhZVz0zGkDj4Gxw/BKGKzid+9rBqYuGSzBMvOuMNrA9h7UYGK9GK6zFt1YQ==","+j3eBMVpO+FcSS9yhSWcd1O21ujJdnhaTsmUvM/mq6ilyJCwHjc2A4wOrlPm5vnG1P12sVxVW7m/LZT7Tp1jsuqgPWJgivonhBKUnQHrV4yHXJ8qJQTHM0DLrHtoco/IYlxWvqFTTxIh/ZWuaW/6IG4bhhdDdfl3XJo9cBRuwsv5Qk3Wj8wEA8Z737Wa3onZXfyaGsKJ7ZvR0ihBcmF+V4s=","sbpknVEcRar9V0MNErmuvLe181/0XLB2rfPJjR3RcDf3A81KUjHVM3+DZTk9kCLKbOoiBwK8SqEGXX4U2BTvAuyIRqeTOkpVcQTiw5X9wxuREZRDZBWgjZJ9GGXUB9TDvuVNZguVjaQaABwnnXfCTalzA3d3gPyR/XgItWQsFkazLi9i5AxGfrUVsWfJndMiU40hHZ2odPglWA6wpM5bnsc=","xSWWdd5ppG9i4zRxsa7w/MF5Mr2kc8UVAE0/yZC1Zf9yHqGP/QX/oB8rzMgOxB/9N2inBELZZeW4TH+nXWtOkDuLLQdmZYlLfJGjISitZNWP590pDxXM8OJPu+w7ca3m3fpkfZ9k8nnXQUcvz5aGApCM2xYYoMjW4+5KN5+CzcXXx/9Fke7x1sDTxti1ox0fLLeaJoWknoHFTg==","COtt/n8xvgJhz/ssWMmPlkrMrBNu5YGXfDZHLs4j1j8Iu/47rrr/80bNSdbXSJ+yaaDZYpVVwSXc13K/POsFhbSlUtcbZ+BQgwmmIWxAZmPbyUoO6uT9u135Lyaw2GJsSNnHJfjds1eiIA+71hBo4ORp7HHQvH/iFK5A2JZD8xT5j1XqebdlqrRER1DCxbTr1HSWI8X+","cUxhO5nm+WL7B6mG/uwe2ICt4srwT/6BV1ez05pwEHPwOTbw8e7NtJ82DdepYmF1vCjHqTnPMOGgrkdDwpQ6yg4aBoUaohUzfvXNnB/+iXTjM9SX4wO8Sl+VA6z5JA2/5AlttRM6fL4zXUMpwXje05oXZ13G302YZvGLSyCvX2mMK1JI3Cy6x/7jF+QCQzrEQd2a5O7tipapZA==","odNXIpTEqUu8lVwYY/uRNXQAGXM4HwDsQSzhrXAmFKIFCBQ2M+GmPfZbz2mJ9870vlkwQSHRlZADovkfPm1PjrFqiS8wtCA5hvB8iUPhcBtHLP3UfJzu+otSxR85pG8ea9+/sEKmCe3ygGScueWmBPbIqPUIz51wau1qVtlSEYigfVW5o2/NYBbu5hobLb8dXlJEjMg=","qSHYjseW+CUhnz9ZyJl4VamG+C+14b+oNc/JaACUEsdcRxVK6kqMEa4h04Ju9SkzGQ7fy/YtBzIYY2X2K2+BtkRt3LaaZcdv0aee4PQdPl+zgNaahlQZZAPMt7sAFgGwI8heP2MVR3T3n9OpPSc9u6dv/sMMiopg8zvwfA3EXNUf2UjryHi1jX9Ux3V2cDJdSGyp2I+5Vnjh0FFLjHUWJvmgBdPAHKICfw==","Eh+qkXXyz+buUyui4CeKexE6FxGy670h2HM2tb6u32ZlgxhTWhozt9cMQoaSlnOJ54LmilASDHL+EkMa4/sqEpObkqtUyj3WOiSE1WA8XWm9dylaSk3If1ayaug89XqzcCXRAgLevcg5HHMq1bnXbs4e3NlzMIbN2yOv3ubabs8nbb4gkjptVPMT2+zXUzOqEvGQcRdEo4HNIsEDLoitcqbuvrfUNw==","VnF9O7RDqxwFApJ9FPgK1sDKwzXxuuiZkVPfOGMhlGCwVX0UyMUAPKl9TH/Vexq6vTXVar/qSs9eTeFQfQgsf3YsujCxHxqI0kM3yIie0OAAsf9/AUuBJxECKhu5eDfcFkuOtwVPWm6+wc1pqy2oVCTncIPKAwyzeqBFV/pIXEw7syPdmuR2ce2st9XYb8wWaqfxVYogj0qQzwjREhWbXPmfvN/0z8pc/Z8Y/d1mVJE=","zAlIY1AGbkW9YL8OoM0eiblqBCE5V0xmMn4GUmLkn4UTtNpvZrl3O08I+vcvR9FlymGDjMHyFSTmgCdufCjAqNjCIOrfjfh7FgTQF3xJpKMr5vwRfqdYqHO3+hLsCk2bDLfZcXS9e83cj8rC0V9WkO+dTNoGH9jb1kH8s3CDIiLpWC+6oe4gLYUsAthQ1VCw/5+Y1qqLkl20mWkKIsnUvNBRO0Q=","JoekNhy3fl8k4WkPri4Qf6A/wCKIkIIk7yn8fY92UxSI8LPE+RQm/ILSoFfgkbH3gHzHM4o///slBntA+FBadXWSbiddESi5kNmyVKaez+Vbo3IyjolmpNvAdyuqd9c02CKyw+mo6V/np7/B8mpJFxPX8+dd9I0h7W82noNlsjcWOrnxeVf8YGWp5pCHEZyVuFa3kUk3zPfalaqeAyfwFZ7twcdRhw=="],J_=t=>t.trim().toLowerCase().replace(/[^a-z]/g,""),MC=new TextEncoder;async function EC(t){const e=J_(t);if(!e)return null;try{const n=await crypto.subtle.digest("SHA-256",MC.encode("fl|"+e)),i=await crypto.subtle.importKey("raw",n,"AES-GCM",!1,["decrypt"]);for(const r of SC){const s=Uint8Array.from(atob(r),o=>o.charCodeAt(0));try{const o=await crypto.subtle.decrypt({name:"AES-GCM",iv:s.slice(0,12)},i,s.slice(12));return JSON.parse(new TextDecoder().decode(o))}catch{}}}catch{}return null}function wC(t,e){return t.mode==="exact"?t.ans.includes(J_(e)):t.ans.some(n=>e.trim().toLowerCase().includes(n))}const TC="/assets/wrong-closeup-D_WlAve4.png",AC="/assets/wrong-fullbody-CTuYsHu6.png",B0="/assets/right-wink-DsDbJs6S.png",CC="/assets/right-pillow-D15a1uhH.png",Pl=_C(),bC="who are you?",RC="you're not my twin.",G0=t=>t[Math.floor(Math.random()*t.length)];function PC({onDone:t,who:e}){const n=mn.useRef(null);return mn.useEffect(()=>{const i=/[?&]t=(\d+(\.\d+)?)/.exec(location.search),r={freezeAt:i?parseFloat(i[1]):void 0};return e==="l"?OA(n.current,t,r):vC(n.current,t,{...r,variant:e})},[]),mt.jsx("canvas",{ref:n,className:"bq-canvas","aria-label":"A bouquet of roses you can turn and touch"})}function LC(){const[t,e]=mn.useState(0);mn.useEffect(()=>{const i=setInterval(()=>e(r=>r+1),1e3);return()=>clearInterval(i)},[]);const n=i=>String(i).padStart(2,"0");return mt.jsxs("span",{children:["0:",n(Math.floor(t/60)),":",n(t%60)]})}function DC(){const t=/demo=(l|a|b|c|d|e|f|g|h|i|s|k|t|u|v|w|x)\b/.exec(location.search),e=!!t,[n,i]=mn.useState(e?"bloom":"intro"),[r,s]=mn.useState(e?"yes":""),[o,a]=mn.useState(1),[l,c]=mn.useState(null),u=t?t[1]:(l==null?void 0:l.v)??"l",[h,d]=mn.useState(!1),[p,_]=mn.useState(!1),[y,v]=mn.useState(B0),f=async()=>{if(r.trim()){if(Pl.start(),o===1){const x=await EC(r);if(x){c(x),a(2),s("");return}}else if(l&&wC(l,r)){v(G0([B0,CC])),i("bloom");return}v(G0([TC,AC])),i("wrong")}},m=()=>{const x=!p;_(x),Pl.setMuted(x),Pl.start()};mn.useEffect(()=>xC(),[]);const g=mn.useRef(null);return mn.useEffect(()=>{n==="ask"&&setTimeout(()=>{var x;return(x=g.current)==null?void 0:x.focus()},900)},[n]),mt.jsxs("main",{className:"stage",children:[n==="intro"&&mt.jsxs("section",{className:"screen intro",children:[mt.jsx("p",{className:"l1",children:"intended for"}),mt.jsxs("h1",{className:"l2",children:["my ",mt.jsx("em",{children:"twin"})]}),mt.jsx("p",{className:"l3",children:"are you my twin?"}),mt.jsx("button",{className:"go",onClick:()=>{Pl.start(),i("ask")},children:"that's me →"})]},"intro"),n==="ask"&&mt.jsxs("div",{className:"screen ask",children:[mt.jsx("p",{className:"l1",children:o===1?"hold on a sec":"ok. last one"}),mt.jsx("h2",{className:"q",children:o===1?bC:l==null?void 0:l.q2}),mt.jsx("input",{ref:g,className:"ans",value:r,onChange:x=>s(x.target.value),placeholder:o===1?"your name…":l==null?void 0:l.ph,maxLength:140,"aria-label":"Your answer",onKeyDown:x=>{x.key==="Enter"&&f()}}),mt.jsx("button",{className:"go",type:"button",disabled:!r.trim(),onClick:f,children:"say it"})]},"ask"+o),n==="wrong"&&mt.jsxs("section",{className:"screen wrong",children:[mt.jsx("img",{className:"kid shake",src:y,alt:""}),mt.jsx("h2",{className:"nope",children:RC}),mt.jsxs("p",{className:"l3 on",children:["(you said “",r.trim(),"”. no.)"]}),mt.jsx("button",{className:"go on",onClick:()=>{s(""),a(1),i("ask")},children:"try again"})]},"wrong"),n==="bloom"&&mt.jsxs("section",{className:"screen bloom",children:[mt.jsx(PC,{who:u,onDone:()=>d(!0)}),mt.jsxs("div",{className:"osd tl",children:[mt.jsx("b",{className:"rec",children:"▶"})," PLAY"]}),mt.jsx("div",{className:"osd tr",children:"SP"}),mt.jsx("div",{className:"osd br",children:mt.jsx(LC,{})}),mt.jsx("img",{className:"kid pop"+(h?" on":""),src:y,alt:""}),mt.jsx("p",{className:"from"+(h?" on":""),children:e?"":l==null?void 0:l.sign}),mt.jsx("p",{className:"hint"+(h?" on":""),children:"drag to turn"})]},"bloom"),mt.jsx("button",{className:"mute",onClick:m,"aria-label":p?"Unmute music":"Mute music",children:p?"♪ off":"♪ on"}),mt.jsx("div",{className:"vhs","aria-hidden":"true"})]})}e_(document.getElementById("root")).render(mt.jsx(DC,{}));
