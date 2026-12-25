var sT=Object.defineProperty;var rT=(l,t,i)=>t in l?sT(l,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):l[t]=i;var de=(l,t,i)=>rT(l,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(o){if(o.ep)return;o.ep=!0;const u=i(o);fetch(o.href,u)}})();var Vd={exports:{}},wl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jv;function oT(){if(Jv)return wl;Jv=1;var l=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,o,u){var f=null;if(u!==void 0&&(f=""+u),o.key!==void 0&&(f=""+o.key),"key"in o){u={};for(var d in o)d!=="key"&&(u[d]=o[d])}else u=o;return o=u.ref,{$$typeof:l,type:s,key:f,ref:o!==void 0?o:null,props:u}}return wl.Fragment=t,wl.jsx=i,wl.jsxs=i,wl}var $v;function lT(){return $v||($v=1,Vd.exports=oT()),Vd.exports}var ni=lT(),kd={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ty;function uT(){if(ty)return ne;ty=1;var l=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),f=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(N){return N===null||typeof N!="object"?null:(N=S&&N[S]||N["@@iterator"],typeof N=="function"?N:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function U(N,Y,mt){this.props=N,this.context=Y,this.refs=y,this.updater=mt||T}U.prototype.isReactComponent={},U.prototype.setState=function(N,Y){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,Y,"setState")},U.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function O(){}O.prototype=U.prototype;function C(N,Y,mt){this.props=N,this.context=Y,this.refs=y,this.updater=mt||T}var F=C.prototype=new O;F.constructor=C,M(F,U.prototype),F.isPureReactComponent=!0;var B=Array.isArray;function L(){}var z={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function R(N,Y,mt){var ct=mt.ref;return{$$typeof:l,type:N,key:Y,ref:ct!==void 0?ct:null,props:mt}}function H(N,Y){return R(N.type,Y,N.props)}function st(N){return typeof N=="object"&&N!==null&&N.$$typeof===l}function $(N){var Y={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(mt){return Y[mt]})}var lt=/\/+/g;function ft(N,Y){return typeof N=="object"&&N!==null&&N.key!=null?$(""+N.key):Y.toString(36)}function X(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(L,L):(N.status="pending",N.then(function(Y){N.status==="pending"&&(N.status="fulfilled",N.value=Y)},function(Y){N.status==="pending"&&(N.status="rejected",N.reason=Y)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function at(N,Y,mt,ct,Tt){var wt=typeof N;(wt==="undefined"||wt==="boolean")&&(N=null);var zt=!1;if(N===null)zt=!0;else switch(wt){case"bigint":case"string":case"number":zt=!0;break;case"object":switch(N.$$typeof){case l:case t:zt=!0;break;case _:return zt=N._init,at(zt(N._payload),Y,mt,ct,Tt)}}if(zt)return Tt=Tt(N),zt=ct===""?"."+ft(N,0):ct,B(Tt)?(mt="",zt!=null&&(mt=zt.replace(lt,"$&/")+"/"),at(Tt,Y,mt,"",function(Ue){return Ue})):Tt!=null&&(st(Tt)&&(Tt=H(Tt,mt+(Tt.key==null||N&&N.key===Tt.key?"":(""+Tt.key).replace(lt,"$&/")+"/")+zt)),Y.push(Tt)),1;zt=0;var Et=ct===""?".":ct+":";if(B(N))for(var bt=0;bt<N.length;bt++)ct=N[bt],wt=Et+ft(ct,bt),zt+=at(ct,Y,mt,wt,Tt);else if(bt=E(N),typeof bt=="function")for(N=bt.call(N),bt=0;!(ct=N.next()).done;)ct=ct.value,wt=Et+ft(ct,bt++),zt+=at(ct,Y,mt,wt,Tt);else if(wt==="object"){if(typeof N.then=="function")return at(X(N),Y,mt,ct,Tt);throw Y=String(N),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return zt}function j(N,Y,mt){if(N==null)return N;var ct=[],Tt=0;return at(N,ct,"","",function(wt){return Y.call(mt,wt,Tt++)}),ct}function yt(N){if(N._status===-1){var Y=N._result,mt=Y();mt.then(function(ct){(N._status===0||N._status===-1)&&(N._status=1,N._result=ct,mt.status===void 0&&(mt.status="fulfilled",mt.value=ct))},function(ct){(N._status===0||N._status===-1)&&(N._status=2,N._result=ct,mt.status===void 0&&(mt.status="rejected",mt.reason=ct))}),N._status===-1&&(N._status=0,N._result=mt)}if(N._status===1)return N._result.default;throw N._result}var _t=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function Bt(N){var Y=z.T,mt={};mt.types=Y!==null?Y.types:null,z.T=mt;try{var ct=N(),Tt=z.S;Tt!==null&&Tt(mt,ct),typeof ct=="object"&&ct!==null&&typeof ct.then=="function"&&ct.then(L,_t)}catch(wt){_t(wt)}finally{Y!==null&&mt.types!==null&&(Y.types=mt.types),z.T=Y}}function te(N){var Y=z.T;if(Y!==null){var mt=Y.types;mt===null?Y.types=[N]:mt.indexOf(N)===-1&&mt.push(N)}else Bt(te.bind(null,N))}var ve={map:j,forEach:function(N,Y,mt){j(N,function(){Y.apply(this,arguments)},mt)},count:function(N){var Y=0;return j(N,function(){Y++}),Y},toArray:function(N){return j(N,function(Y){return Y})||[]},only:function(N){if(!st(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return ne.Activity=g,ne.Children=ve,ne.Component=U,ne.Fragment=i,ne.Profiler=o,ne.PureComponent=C,ne.StrictMode=s,ne.Suspense=p,ne.ViewTransition=v,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,ne.__COMPILER_RUNTIME={__proto__:null,c:function(N){return z.H.useMemoCache(N)}},ne.addTransitionType=te,ne.cache=function(N){return function(){return N.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(N,Y,mt){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var ct=M({},N.props),Tt=N.key;if(Y!=null)for(wt in Y.key!==void 0&&(Tt=""+Y.key),Y)!D.call(Y,wt)||wt==="key"||wt==="__self"||wt==="__source"||wt==="ref"&&Y.ref===void 0||(ct[wt]=Y[wt]);var wt=arguments.length-2;if(wt===1)ct.children=mt;else if(1<wt){for(var zt=Array(wt),Et=0;Et<wt;Et++)zt[Et]=arguments[Et+2];ct.children=zt}return R(N.type,Tt,ct)},ne.createContext=function(N){return N={$$typeof:f,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:u,_context:N},N},ne.createElement=function(N,Y,mt){var ct,Tt={},wt=null;if(Y!=null)for(ct in Y.key!==void 0&&(wt=""+Y.key),Y)D.call(Y,ct)&&ct!=="key"&&ct!=="__self"&&ct!=="__source"&&(Tt[ct]=Y[ct]);var zt=arguments.length-2;if(zt===1)Tt.children=mt;else if(1<zt){for(var Et=Array(zt),bt=0;bt<zt;bt++)Et[bt]=arguments[bt+2];Tt.children=Et}if(N&&N.defaultProps)for(ct in zt=N.defaultProps,zt)Tt[ct]===void 0&&(Tt[ct]=zt[ct]);return R(N,wt,Tt)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(N){return{$$typeof:d,render:N}},ne.isValidElement=st,ne.lazy=function(N){return{$$typeof:_,_payload:{_status:-1,_result:N},_init:yt}},ne.memo=function(N,Y){return{$$typeof:m,type:N,compare:Y===void 0?null:Y}},ne.startTransition=Bt,ne.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},ne.use=function(N){return z.H.use(N)},ne.useActionState=function(N,Y,mt){return z.H.useActionState(N,Y,mt)},ne.useCallback=function(N,Y){return z.H.useCallback(N,Y)},ne.useContext=function(N){return z.H.useContext(N)},ne.useDebugValue=function(){},ne.useDeferredValue=function(N,Y){return z.H.useDeferredValue(N,Y)},ne.useEffect=function(N,Y){return z.H.useEffect(N,Y)},ne.useEffectEvent=function(N){return z.H.useEffectEvent(N)},ne.useId=function(){return z.H.useId()},ne.useImperativeHandle=function(N,Y,mt){return z.H.useImperativeHandle(N,Y,mt)},ne.useInsertionEffect=function(N,Y){return z.H.useInsertionEffect(N,Y)},ne.useLayoutEffect=function(N,Y){return z.H.useLayoutEffect(N,Y)},ne.useMemo=function(N,Y){return z.H.useMemo(N,Y)},ne.useOptimistic=function(N,Y){return z.H.useOptimistic(N,Y)},ne.useReducer=function(N,Y,mt){return z.H.useReducer(N,Y,mt)},ne.useRef=function(N){return z.H.useRef(N)},ne.useState=function(N){return z.H.useState(N)},ne.useSyncExternalStore=function(N,Y,mt){return z.H.useSyncExternalStore(N,Y,mt)},ne.useTransition=function(){return z.H.useTransition()},ne.version="19.3.1",ne}var ey;function Em(){return ey||(ey=1,kd.exports=uT()),kd.exports}var Ia=Em(),Xd={exports:{}},Cl={},qd={exports:{}},Wd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ny;function cT(){return ny||(ny=1,(function(l){function t(X,at){var j=X.length;X.push(at);t:for(;0<j;){var yt=j-1>>>1,_t=X[yt];if(0<o(_t,at))X[yt]=at,X[j]=_t,j=yt;else break t}}function i(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var at=X[0],j=X.pop();if(j!==at){X[0]=j;t:for(var yt=0,_t=X.length,Bt=_t>>>1;yt<Bt;){var te=2*(yt+1)-1,ve=X[te],N=te+1,Y=X[N];if(0>o(ve,j))N<_t&&0>o(Y,ve)?(X[yt]=Y,X[N]=j,yt=N):(X[yt]=ve,X[te]=j,yt=te);else if(N<_t&&0>o(Y,j))X[yt]=Y,X[N]=j,yt=N;else break t}}return at}function o(X,at){var j=X.sortIndex-at.sortIndex;return j!==0?j:X.id-at.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;l.unstable_now=function(){return u.now()}}else{var f=Date,d=f.now();l.unstable_now=function(){return f.now()-d}}var p=[],m=[],_=1,g=null,v=3,S=!1,E=!1,T=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function C(X){for(var at=i(m);at!==null;){if(at.callback===null)s(m);else if(at.startTime<=X)s(m),at.sortIndex=at.expirationTime,t(p,at);else break;at=i(m)}}function F(X){if(T=!1,C(X),!E)if(i(p)!==null)E=!0,B||(B=!0,st());else{var at=i(m);at!==null&&ft(F,at.startTime-X)}}var B=!1,L=-1,z=5,D=-1;function R(){return M?!0:!(l.unstable_now()-D<z)}function H(){if(M=!1,B){var X=l.unstable_now();D=X;var at=!0;try{t:{E=!1,T&&(T=!1,U(L),L=-1),S=!0;var j=v;try{e:{for(C(X),g=i(p);g!==null&&!(g.expirationTime>X&&R());){var yt=g.callback;if(typeof yt=="function"){g.callback=null,v=g.priorityLevel;var _t=yt(g.expirationTime<=X);if(X=l.unstable_now(),typeof _t=="function"){g.callback=_t,C(X),at=!0;break e}g===i(p)&&s(p),C(X)}else s(p);g=i(p)}if(g!==null)at=!0;else{var Bt=i(m);Bt!==null&&ft(F,Bt.startTime-X),at=!1}}break t}finally{g=null,v=j,S=!1}at=void 0}}finally{at?st():B=!1}}}var st;if(typeof O=="function")st=function(){O(H)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,lt=$.port2;$.port1.onmessage=H,st=function(){lt.postMessage(null)}}else st=function(){y(H,0)};function ft(X,at){L=y(function(){X(l.unstable_now())},at)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(X){X.callback=null},l.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<X?Math.floor(1e3/X):5},l.unstable_getCurrentPriorityLevel=function(){return v},l.unstable_next=function(X){switch(v){case 1:case 2:case 3:var at=3;break;default:at=v}var j=v;v=at;try{return X()}finally{v=j}},l.unstable_requestPaint=function(){M=!0},l.unstable_runWithPriority=function(X,at){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var j=v;v=X;try{return at()}finally{v=j}},l.unstable_scheduleCallback=function(X,at,j){var yt=l.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?yt+j:yt):j=yt,X){case 1:var _t=-1;break;case 2:_t=250;break;case 5:_t=1073741823;break;case 4:_t=1e4;break;default:_t=5e3}return _t=j+_t,X={id:_++,callback:at,priorityLevel:X,startTime:j,expirationTime:_t,sortIndex:-1},j>yt?(X.sortIndex=j,t(m,X),i(p)===null&&X===i(m)&&(T?(U(L),L=-1):T=!0,ft(F,j-yt))):(X.sortIndex=_t,t(p,X),E||S||(E=!0,B||(B=!0,st()))),X},l.unstable_shouldYield=R,l.unstable_wrapCallback=function(X){var at=v;return function(){var j=v;v=at;try{return X.apply(this,arguments)}finally{v=j}}}})(Wd)),Wd}var iy;function fT(){return iy||(iy=1,qd.exports=cT()),qd.exports}var Yd={exports:{}},Cn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ay;function hT(){if(ay)return Cn;ay=1;var l=Em();function t(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),f=Symbol.for("react.optimistic_key");function d(_,g,v){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:S==null?null:S===f?f:""+S,children:_,containerInfo:g,implementation:v}}var p=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Cn.browser=function(_){return{$$typeof:u,_reason:_}},Cn.createPortal=function(_,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(_,g,null,v)},Cn.flushSync=function(_){var g=p.T,v=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=g,s.p=v,s.d.f()}},Cn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},Cn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Cn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var v=g.as,S=m(v,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,T=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:T}):v==="script"&&s.d.X(_,{crossOrigin:S,integrity:E,fetchPriority:T,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Cn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=m(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},Cn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,S=m(v,g.crossOrigin);s.d.L(_,v,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Cn.preloadModule=function(_,g){if(typeof _=="string")if(g){var v=m(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},Cn.requestFormReset=function(_){s.d.r(_)},Cn.unstable_batchedUpdates=function(_,g){return _(g)},Cn.useFormState=function(_,g,v){return p.H.useFormState(_,g,v)},Cn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Cn.version="19.3.1",Cn}var sy;function dT(){if(sy)return Yd.exports;sy=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(t){console.error(t)}}return l(),Yd.exports=hT(),Yd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ry;function pT(){if(ry)return Cl;ry=1;var l=fT(),t=Em(),i=dT();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var h=c.alternate;if(h===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===h.child){for(h=c.child;h;){if(h===a)return p(c),e;if(h===r)return p(c),n;h=h.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=h;else{for(var x=!1,b=c.child;b;){if(b===a){x=!0,a=c,r=h;break}if(b===r){x=!0,r=c,a=h;break}b=b.sibling}if(!x){for(b=h.child;b;){if(b===a){x=!0,a=h,r=c;break}if(b===r){x=!0,r=h,a=c;break}b=b.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,r,c,h){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,c,h)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,r,c,h))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function S(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function E(e){var n=[null,null],a=v(e);return a===null||T(n,e,a.child,{foundSelf:!1}),n}function T(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(e,n,a.child,r))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,U=null;function O(e,n,a){return e===a?!0:e===n?(y=e,!0):!1}function C(e,n,a){return e===a?(U=e,!1):e===n?(U!==null&&(y=e),!0):!1}function F(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function B(e,n,a){for(var r=0,c=e;c;c=a(c))r++;c=0;for(var h=n;h;h=a(h))c++;for(;0<r-c;)e=a(e),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var L=Object.assign,z=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),st=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),lt=Symbol.for("react.consumer"),ft=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),_t=Symbol.for("react.lazy"),Bt=Symbol.for("react.activity"),te=Symbol.for("react.legacy_hidden"),ve=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),Y=Symbol.for("react.recoverable"),mt=Symbol.iterator;function ct(e){return e===null||typeof e!="object"?null:(e=mt&&e[mt]||e["@@iterator"],typeof e=="function"?e:null)}var Tt=Symbol.for("react.client.reference");function wt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Tt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case H:return"Fragment";case $:return"Profiler";case st:return"StrictMode";case at:return"Suspense";case j:return"SuspenseList";case Bt:return"Activity";case N:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case R:return"Portal";case ft:return e.displayName||"Context";case lt:return(e._context.displayName||"Context")+".Consumer";case X:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case yt:return n=e.displayName||null,n!==null?n:wt(e.type)||"Memo";case _t:n=e._payload,e=e._init;try{return wt(e(n))}catch{}}return null}var zt=Array.isArray,Et=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,bt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ue={pending:!1,data:null,method:null,action:null},J=[],fn=-1;function ae(e){return{current:e}}function Qt(e){0>fn||(e.current=J[fn],J[fn]=null,fn--)}function Rt(e,n){fn++,J[fn]=e.current,e.current=n}var Ee=ae(null),Kt=ae(null),I=ae(null),A=ae(null);function nt(e,n){switch(Rt(I,n),Rt(Kt,e),Rt(Ee,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?ov(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=ov(n),e=lv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Qt(Ee),Rt(Ee,e)}function gt(){Qt(Ee),Qt(Kt),Qt(I)}function xt(e){var n=e.memoizedState;n!==null&&(Qr._currentValue=n.memoizedState,Rt(A,e)),n=Ee.current;var a=lv(n,e.type);n!==a&&(Rt(Kt,e),Rt(Ee,a))}function pt(e){Kt.current===e&&(Qt(Ee),Qt(Kt)),A.current===e&&(Qt(A),Qr._currentValue=Ue)}var Wt,Dt;function Ot(e){if(Wt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Wt=n&&n[1]||"",Dt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Wt+e+Dt}var ye=!1;function St(e,n){if(!e||ye)return"";ye=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var dt=function(){throw Error()};if(Object.defineProperty(dt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(dt,[])}catch(At){var k=At}Reflect.construct(e,[],dt)}else{try{dt.call()}catch(At){k=At}dt=!1;try{var et=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),dt=!0,new e}finally{dt&&(et!==void 0?Object.defineProperty(e.prototype,"props",et):delete e.prototype.props)}}}else{try{throw Error()}catch(At){k=At}(dt=e())&&typeof dt.catch=="function"&&dt.catch(function(){})}}catch(At){if(At&&k&&typeof At.stack=="string")return[At.stack,k.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=r.DetermineComponentFrameRoot(),x=h[0],b=h[1];if(x&&b){var P=x.split(`
`),W=b.split(`
`);for(c=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;c<W.length&&!W[c].includes("DetermineComponentFrameRoot");)c++;if(r===P.length||c===W.length)for(r=P.length-1,c=W.length-1;1<=r&&0<=c&&P[r]!==W[c];)c--;for(;1<=r&&0<=c;r--,c--)if(P[r]!==W[c]){if(r!==1||c!==1)do if(r--,c--,0>c||P[r]!==W[c]){var it=`
`+P[r].replace(" at new "," at ");return e.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",e.displayName)),it}while(1<=r&&0<=c);break}}}finally{ye=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ot(a):""}function Gt(e,n){switch(e.tag){case 26:case 27:case 5:return Ot(e.type);case 16:return Ot("Lazy");case 13:return e.child!==n&&n!==null?Ot("Suspense Fallback"):Ot("Suspense");case 19:return Ot("SuspenseList");case 0:case 15:return St(e.type,!1);case 11:return St(e.type.render,!1);case 1:return St(e.type,!0);case 31:return Ot("Activity");case 30:return Ot("ViewTransition");default:return""}}function Jt(e){try{var n="",a=null;do n+=Gt(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ee=Object.prototype.hasOwnProperty,Ht=l.unstable_scheduleCallback,_e=l.unstable_cancelCallback,oe=l.unstable_shouldYield,Ve=l.unstable_requestPaint,V=l.unstable_now,Nt=l.unstable_getCurrentPriorityLevel,ut=l.unstable_ImmediatePriority,vt=l.unstable_UserBlockingPriority,Ut=l.unstable_NormalPriority,Pt=l.unstable_LowPriority,se=l.unstable_IdlePriority,Ze=l.log,_n=l.unstable_setDisableYieldValue,Ae=null,Ke=null;function vn(e){if(typeof Ze=="function"&&_n(e),Ke&&typeof Ke.setStrictMode=="function")try{Ke.setStrictMode(Ae,e)}catch{}}var Un=Math.clz32?Math.clz32:Bo,nu=Math.log,fa=Math.LN2;function Bo(e){return e>>>=0,e===0?32:31-(nu(e)/fa|0)|0}var Ls=256,Os=262144,ha=4194304;function Wi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function da(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,h=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var b=r&134217727;return b!==0?(r=b&~h,r!==0?c=Wi(r):(x&=b,x!==0?c=Wi(x):a||(a=b&~e,a!==0&&(c=Wi(a))))):(b=r&~h,b!==0?c=Wi(b):x!==0?c=Wi(x):a||(a=r&~e,a!==0&&(c=Wi(a)))),c===0?0:n!==0&&n!==c&&(n&h)===0&&(h=c&-c,a=n&-n,h>=a||h===32&&(a&4194048)!==0)?n:c}function qa(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function zo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-Un(a),c=1<<r;n|=e[r],a&=~c}return n}function _f(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function iu(){var e=ha;return ha<<=1,(ha&62914560)===0&&(ha=4194304),e}function Fo(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function w(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function K(e,n,a,r,c,h){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var b=e.entanglements,P=e.expirationTimes,W=e.hiddenUpdates;for(a=x&~a;0<a;){var it=31-Un(a),dt=1<<it;b[it]=0,P[it]=-1;var k=W[it];if(k!==null)for(W[it]=null,it=0;it<k.length;it++){var et=k[it];et!==null&&(et.lane&=-536870913)}a&=~dt}r!==0&&rt(e,r,0),h!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=h&~(x&~n))}function rt(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-Un(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function ot(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-Un(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function Z(e,n){var a=n&-n;return a=(a&42)!==0?1:Mt(a),(a&(e.suspendedLanes|n))!==0?0:a}function Mt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Lt(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Xt(){var e=bt.p;return e!==0?e:(e=window.event,e===void 0?32:qv(e.type))}function qt(e,n){var a=bt.p;try{return bt.p=e,n()}finally{bt.p=a}}var Zt=Math.random().toString(36).slice(2),Yt="__reactFiber$"+Zt,It="__reactProps$"+Zt,me="__reactContainer$"+Zt,Pe="__reactEvents$"+Zt,qe="__reactListeners$"+Zt,Ln="__reactHandles$"+Zt,De="__reactResources$"+Zt,kt="__reactMarker$"+Zt,Zn="__reactLoad$"+Zt;function Re(e){delete e[Yt],delete e[It],delete e[qe],delete e[Ln]}function hn(e){var n;if(n=e[Yt])return n;for(var a=e.parentNode;a;){if(n=a[me]||a[Yt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=bv(e);e!==null;){if(a=e[Yt])return a;e=bv(e)}return n}e=a,a=e.parentNode}return null}function si(e){if(e=e[Yt]||e[me]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function dn(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function yi(e){var n=e[De];return n||(n=e[De]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function re(e){e[kt]=!0}function ri(e){e[Zn]=void 0}var Wa=new Set,Fn={};function On(e,n){Hn(e,n),Hn(e+"Capture",n)}function Hn(e,n){for(Fn[e]=n,e=0;e<n.length;e++)Wa.add(n[e])}var au=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),qm={},Wm={};function TS(e){return ee.call(Wm,e)?!0:ee.call(qm,e)?!1:au.test(e)?Wm[e]=!0:(qm[e]=!0,!1)}var Ne=!1;function Ym(){var e=Ne;return Ne=!1,e}function su(e,n,a){if(TS(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function ru(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function pa(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function oi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function jm(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function bS(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,h=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,h.call(this,x)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function vf(e){if(!e._valueTracker){var n=jm(e)?"checked":"value";e._valueTracker=bS(e,n,""+e[n])}}function Km(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=jm(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var AS=/[\n"\\]/g;function xi(e){return e.replace(AS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function yf(e,n,a,r,c,h,x,b){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+oi(n)):e.value!==""+oi(n)&&(e.value=""+oi(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?x==="number"&&e.value==n?xf(e,oi(e.value)):xf(e,oi(n)):a!=null?xf(e,oi(a)):r!=null&&e.removeAttribute("value"),c==null&&h!=null&&(e.defaultChecked=!!h),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?e.name=""+oi(b):e.removeAttribute("name")}function Zm(e,n,a,r,c,h,x,b){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),n!=null||a!=null){if(!(h!=="submit"&&h!=="reset"||n!=null)){vf(e);return}a=a!=null?""+oi(a):"",n=n!=null?""+oi(n):a,b||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=b?e.checked:!!r,e.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),vf(e)}function xf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function mr(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+oi(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function Qm(e,n,a){if(n!=null&&(n=""+oi(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+oi(a):""}function Jm(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(zt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=oi(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),vf(e)}function gr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var RS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function $m(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||RS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function tg(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",Ne=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&($m(e,c,r),Ne=!0)}else for(var h in n)n.hasOwnProperty(h)&&$m(e,h,n[h])}function Sf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),CS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ou(e){return CS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Yi(){}var Mf=null;function Ef(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _r=null,vr=null;function eg(e){var n=si(e);if(n&&(e=n.stateNode)){var a=e[It]||null;t:switch(e=n.stateNode,n.type){case"input":if(yf(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+xi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[It]||null;if(!c)throw Error(s(90));yf(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&Km(r)}break t;case"textarea":Qm(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&mr(e,!!a.multiple,n,!1)}}}var Tf=!1;function ng(e,n,a){if(Tf)return e(n,a);Tf=!0;try{var r=e(n);return r}finally{if(Tf=!1,(_r!==null||vr!==null)&&(oc(),_r&&(n=_r,e=vr,vr=_r=null,eg(n),e)))for(n=0;n<e.length;n++)eg(e[n])}}function Ho(e,n){var a=e.stateNode;if(a===null)return null;var r=a[It]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ma=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bf=!1;if(ma)try{var Go={};Object.defineProperty(Go,"passive",{get:function(){bf=!0}}),window.addEventListener("test",Go,Go),window.removeEventListener("test",Go,Go)}catch{bf=!1}var Ya=null,Af=null,lu=null;function ig(){if(lu)return lu;var e,n=Af,a=n.length,r,c="value"in Ya?Ya.value:Ya.textContent,h=c.length;for(e=0;e<a&&n[e]===c[e];e++);var x=a-e;for(r=1;r<=x&&n[a-r]===c[h-r];r++);return lu=c.slice(e,1<r?1-r:void 0)}function uu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function cu(){return!0}function ag(){return!1}function Gn(e){function n(a,r,c,h,x){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=h,this.target=x,this.currentTarget=null;for(var b in e)e.hasOwnProperty(b)&&(a=e[b],this[b]=a?a(h):h[b]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?cu:ag,this.isPropagationStopped=ag,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=cu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=cu)},persist:function(){},isPersistent:cu}),n}var ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fu=Gn(ja),Vo=L({},ja,{view:0,detail:0}),DS=Gn(Vo),Rf,wf,ko,hu=L({},Vo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Df,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ko&&(ko&&e.type==="mousemove"?(Rf=e.screenX-ko.screenX,wf=e.screenY-ko.screenY):wf=Rf=0,ko=e),Rf)},movementY:function(e){return"movementY"in e?e.movementY:wf}}),sg=Gn(hu),NS=L({},hu,{dataTransfer:0}),US=Gn(NS),LS=L({},Vo,{relatedTarget:0}),Cf=Gn(LS),OS=L({},ja,{animationName:0,elapsedTime:0,pseudoElement:0}),IS=Gn(OS),PS=L({},ja,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),BS=Gn(PS),zS=L({},ja,{data:0}),rg=Gn(zS),FS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},HS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},GS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function VS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=GS[e])?!!n[e]:!1}function Df(){return VS}var kS=L({},Vo,{key:function(e){if(e.key){var n=FS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=uu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?HS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Df,charCode:function(e){return e.type==="keypress"?uu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?uu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),XS=Gn(kS),qS=L({},hu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),og=Gn(qS),WS=L({},ja,{submitter:0}),YS=Gn(WS),jS=L({},Vo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Df}),KS=Gn(jS),ZS=L({},ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),QS=Gn(ZS),JS=L({},hu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),$S=Gn(JS),tM=L({},ja,{newState:0,oldState:0,source:0}),eM=Gn(tM),nM=[9,13,27,32],Nf=ma&&"CompositionEvent"in window,Xo=null;ma&&"documentMode"in document&&(Xo=document.documentMode);var iM=ma&&"TextEvent"in window&&!Xo,lg=ma&&(!Nf||Xo&&8<Xo&&11>=Xo),ug=" ",cg=!1;function fg(e,n){switch(e){case"keyup":return nM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yr=!1;function aM(e,n){switch(e){case"compositionend":return hg(n);case"keypress":return n.which!==32?null:(cg=!0,ug);case"textInput":return e=n.data,e===ug&&cg?null:e;default:return null}}function sM(e,n){if(yr)return e==="compositionend"||!Nf&&fg(e,n)?(e=ig(),lu=Af=Ya=null,yr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return lg&&n.locale!=="ko"?null:n.data;default:return null}}var rM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dg(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!rM[e.type]:n==="textarea"}function pg(e,n,a,r){_r?vr?vr.push(r):vr=[r]:_r=r,n=dc(n,"onChange"),0<n.length&&(a=new fu("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var qo=null,Wo=null;function oM(e){ev(e,0)}function du(e){var n=dn(e);if(Km(n))return e}function mg(e,n){if(e==="change")return n}var gg=!1;if(ma){var Uf;if(ma){var Lf="oninput"in document;if(!Lf){var _g=document.createElement("div");_g.setAttribute("oninput","return;"),Lf=typeof _g.oninput=="function"}Uf=Lf}else Uf=!1;gg=Uf&&(!document.documentMode||9<document.documentMode)}function vg(){qo&&(qo.detachEvent("onpropertychange",yg),Wo=qo=null)}function yg(e){if(e.propertyName==="value"&&du(Wo)){var n=[];pg(n,Wo,e,Ef(e)),ng(oM,n)}}function lM(e,n,a){e==="focusin"?(vg(),qo=n,Wo=a,qo.attachEvent("onpropertychange",yg)):e==="focusout"&&vg()}function uM(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return du(Wo)}function cM(e,n){if(e==="click")return du(n)}function fM(e,n){if(e==="input"||e==="change")return du(n)}function hM(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var li=typeof Object.is=="function"?Object.is:hM;function Yo(e,n){if(li(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ee.call(n,c)||!li(e[c],n[c]))return!1}return!0}function Of(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function xg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Sg(e,n){var a=xg(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=xg(a)}}function Mg(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Mg(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Eg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Of(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Of(e.document)}return n}function If(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var dM=ma&&"documentMode"in document&&11>=document.documentMode,xr=null,Pf=null,jo=null,Bf=!1;function Tg(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Bf||xr==null||xr!==Of(r)||(r=xr,"selectionStart"in r&&If(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),jo&&Yo(jo,r)||(jo=r,r=dc(Pf,"onSelect"),0<r.length&&(n=new fu("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=xr)))}function Is(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Sr={animationend:Is("Animation","AnimationEnd"),animationiteration:Is("Animation","AnimationIteration"),animationstart:Is("Animation","AnimationStart"),transitionrun:Is("Transition","TransitionRun"),transitionstart:Is("Transition","TransitionStart"),transitioncancel:Is("Transition","TransitionCancel"),transitionend:Is("Transition","TransitionEnd")},zf={},bg={};ma&&(bg=document.createElement("div").style,"AnimationEvent"in window||(delete Sr.animationend.animation,delete Sr.animationiteration.animation,delete Sr.animationstart.animation),"TransitionEvent"in window||delete Sr.transitionend.transition);function Ps(e){if(zf[e])return zf[e];if(!Sr[e])return e;var n=Sr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in bg)return zf[e]=n[a];return e}var Ag=Ps("animationend"),Rg=Ps("animationiteration"),wg=Ps("animationstart"),pM=Ps("transitionrun"),mM=Ps("transitionstart"),gM=Ps("transitioncancel"),Cg=Ps("transitionend"),Dg=new Map,Ff="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ff.push("scrollEnd");function Li(e,n){Dg.set(e,n),On(n,[e])}var _M=0;function ga(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Bi.identifierPrefix;var a=_M++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function Ng(e){if(e==null||typeof e=="string")return e;var n=null,a=Gr;if(a!==null)for(var r=0;r<a.length;r++){var c=e[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function _a(e,n){return e=Ng(e),n=Ng(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var pu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Si=[],Mr=0,Hf=0;function mu(){for(var e=Mr,n=Hf=Mr=0;n<e;){var a=Si[n];Si[n++]=null;var r=Si[n];Si[n++]=null;var c=Si[n];Si[n++]=null;var h=Si[n];if(Si[n++]=null,r!==null&&c!==null){var x=r.pending;x===null?c.next=c:(c.next=x.next,x.next=c),r.pending=c}h!==0&&Ug(a,c,h)}}function gu(e,n,a,r){Si[Mr++]=e,Si[Mr++]=n,Si[Mr++]=a,Si[Mr++]=r,Hf|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Gf(e,n,a,r){return gu(e,n,a,r),_u(e)}function Bs(e,n){return gu(e,null,null,n),_u(e)}function Ug(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,h=e.return;h!==null;)h.childLanes|=a,r=h.alternate,r!==null&&(r.childLanes|=a),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(c=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,c&&n!==null&&(c=31-Un(a),e=h.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),h):null}function _u(e){if(50<gl)throw gl=0,rc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Er={};function vM(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(e,n,a,r){return new vM(e,n,a,r)}function Vf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function va(e,n){var a=e.alternate;return a===null?(a=Qn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Lg(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function vu(e,n,a,r,c,h){var x=0;if(r=e,typeof r=="function")Vf(r)&&(x=1);else if(typeof r=="string")x=WE(e,a,Ee.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(r){case Bt:return e=Qn(31,a,n,c),e.elementType=Bt,e.lanes=h,e;case H:return zs(a.children,c,h,n);case st:x=8,c|=24;break;case $:return e=Qn(12,a,n,c|2),e.elementType=$,e.lanes=h,e;case at:return e=Qn(13,a,n,c),e.elementType=at,e.lanes=h,e;case j:return e=Qn(19,a,n,c),e.elementType=j,e.lanes=h,e;case te:case N:return e=c|32,e=Qn(30,a,n,e),e.elementType=N,e.lanes=h,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ft:x=10;break t;case lt:x=9;break t;case X:x=11;break t;case yt:x=14;break t;case _t:x=16,r=null;break t}x=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=Qn(x,a,n,c),n.elementType=e,n.type=r,n.lanes=h,n}function zs(e,n,a,r){return e=Qn(7,e,r,n),e.lanes=a,e}function kf(e,n,a){return e=Qn(6,e,null,n),e.lanes=a,e}function Og(e){var n=Qn(18,null,null,0);return n.stateNode=e,n}function Xf(e,n,a){return n=Qn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Ig=new WeakMap;function Mi(e,n){if(typeof e=="object"&&e!==null){var a=Ig.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Jt(n)},Ig.set(e,n),n)}return{value:e,source:n,stack:Jt(n)}}var Tr=[],br=0,yu=null,Ko=0,Ei=[],Ti=0,Ka=null,ji=1,Ki="";function ya(e,n){Tr[br++]=Ko,Tr[br++]=yu,yu=e,Ko=n}function Pg(e,n,a){Ei[Ti++]=ji,Ei[Ti++]=Ki,Ei[Ti++]=Ka,Ka=e;var r=ji;e=Ki;var c=32-Un(r)-1;r&=~(1<<c),a+=1;var h=32-Un(n)+c;if(30<h){var x=c-c%5;h=(r&(1<<x)-1).toString(32),r>>=x,c-=x,ji=1<<32-Un(n)+c|a<<c|r,Ki=h+e}else ji=1<<h|a<<c|r,Ki=e}function xu(e){e.return!==null&&(ya(e,1),Pg(e,1,0))}function qf(e){for(;e===yu;)yu=Tr[--br],Tr[br]=null,Ko=Tr[--br],Tr[br]=null;for(;e===Ka;)Ka=Ei[--Ti],Ei[Ti]=null,Ki=Ei[--Ti],Ei[Ti]=null,ji=Ei[--Ti],Ei[Ti]=null}function Bg(e,n){Ei[Ti++]=ji,Ei[Ti++]=Ki,Ei[Ti++]=Ka,ji=n.id,Ki=n.overflow,Ka=e}var yn=null,Ye=null,ge=!1,Za=null,bi=!1,Wf=Error(s(519));function Qa(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Zo(Mi(n,e)),Wf}function zg(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Yt]=e,n[It]=r,a){case"dialog":Se("cancel",n),Se("close",n);break;case"iframe":case"object":case"embed":Se("load",n);break;case"video":case"audio":for(a=0;a<vl.length;a++)Se(vl[a],n);break;case"source":Se("error",n);break;case"img":case"image":case"link":Se("error",n),Se("load",n);break;case"details":Se("toggle",n);break;case"input":Se("invalid",n),Zm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Se("invalid",n);break;case"textarea":Se("invalid",n),Jm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||sv(n.textContent,a)?(r.popover!=null&&(Se("beforetoggle",n),Se("toggle",n)),r.onScroll!=null&&Se("scroll",n),r.onScrollEnd!=null&&Se("scrollend",n),r.onClick!=null&&(n.onclick=Yi),n=!0):n=!1,n||Qa(e,!0)}function Su(e){for(yn=e.return;yn;)switch(yn.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:yn=yn.return}}function Ar(e){if(e!==yn)return!1;if(!ge)return Su(e),ge=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Md(e.type,e.memoizedProps)),a=!a),a&&Ye&&Qa(e),Su(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ye=Tv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ye=Tv(e)}else n===27?(n=Ye,ds(e.type)?(e=Nd,Nd=null,Ye=e):Ye=n):Ye=yn?Ri(e.stateNode.nextSibling):null;return!0}function Fs(){Ye=yn=null,ge=!1}function Yf(){var e=Za;return e!==null&&(ti===null?ti=e:ti.push.apply(ti,e),Za=null),e}function Zo(e){Za===null?Za=[e]:Za.push(e)}var jf=ae(null),Hs=null,xa=null;function Ja(e,n,a){Rt(jf,n._currentValue),n._currentValue=a}function Sa(e){e._currentValue=jf.current,Qt(jf)}function Mu(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Kf(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var h=c.dependencies;if(h!==null){var x=c.child;h=h.firstContext;t:for(;h!==null;){var b=h;h=c;for(var P=0;P<n.length;P++)if(b.context===n[P]){h.lanes|=a,b=h.alternate,b!==null&&(b.lanes|=a),Mu(h.return,a,e),r||(x=null);break t}h=b.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,h=x.alternate,h!==null&&(h.lanes|=a),Mu(x,a,e),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),Mu(c.return,a,e),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===e){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Gs(e,n,a,r){e=null;for(var c=n,h=!1;c!==null;){if(!h){if((c.flags&524288)!==0)h=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var b=c.type;li(c.pendingProps.value,x.value)||(e!==null?e.push(b):e=[b])}}else if(c===A.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Qr):e=[Qr])}c=c.return}return e!==null&&Kf(n,e,a,r),n.flags|=262144,e!==null}function Eu(e){for(e=e.firstContext;e!==null;){if(!li(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Vs(e){Hs=e,xa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Tn(e){return Fg(Hs,e)}function Tu(e,n){return Hs===null&&Vs(e),Fg(e,n)}function Fg(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},xa===null){if(e===null)throw Error(s(308));xa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else xa=xa.next=n;return a}var yM=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},xM=l.unstable_scheduleCallback,SM=l.unstable_NormalPriority,rn={$$typeof:ft,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Zf(){return{controller:new yM,data:new Map,refCount:0}}function Qo(e){e.refCount--,e.refCount===0&&xM(SM,function(){e.controller.abort()})}function Hg(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Jo=null;function MM(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var $o=null,Qf=0,ks=0,Rr=null;function EM(e,n){if($o===null){var a=$o=[];Qf=0,ks=dd(),Rr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Qf++,n.then(Gg,Gg),n}function Gg(){if(--Qf===0&&(Jo=null,$o!==null)){Rr!==null&&(Rr.status="fulfilled");var e=$o;$o=null,ks=0,Rr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function TM(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var Vg=Et.S;Et.S=function(e,n){if(O0=V(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&EM(e,n),Jo!==null)for(var a=qr;a!==null;)Hg(a,Jo),a=a.next;if(a=e.types,a!==null){for(var r=qr;r!==null;)Hg(r,a),r=r.next;if(ks!==0){r=Jo,r===null&&(r=Jo=[]);for(var c=0;c<a.length;c++){var h=a[c];r.indexOf(h)===-1&&r.push(h)}}}Vg!==null&&Vg(e,n)};var Xs=ae(null);function Jf(){var e=Xs.current;return e!==null?e:We.pooledCache}function bu(e,n){n===null?Rt(Xs,Xs.current):Rt(Xs,n.pool)}function kg(){var e=Jf();return e===null?null:{parent:rn._currentValue,pool:e}}var wr=Error(s(460)),$f=Error(s(474)),Au=Error(s(542)),Ru={then:function(){}};function Xg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function qg(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Yi,Yi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Yg(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Yi,Yi);else{if(e=We,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Yg(e),e}throw Ws=n,wr}}function qs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ws=a,wr):a}}var Ws=null;function Wg(){if(Ws===null)throw Error(s(459));var e=Ws;return Ws=null,e}function Yg(e){if(e===wr||e===Au)throw Error(s(483))}var Cr=null,tl=0;function wu(e){var n=tl;return tl+=1,Cr===null&&(Cr=[]),qg(Cr,e,n)}function $a(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Cu(e,n){throw n.$$typeof===z?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function jg(e){function n(q,G){if(e){var tt=q.deletions;tt===null?(q.deletions=[G],q.flags|=16):tt.push(G)}}function a(q,G){if(!e)return null;for(;G!==null;)n(q,G),G=G.sibling;return null}function r(q){for(var G=new Map;q!==null;)q.key===null?G.set(q.index,q):G.set(q.key,q),q=q.sibling;return G}function c(q,G){return q=va(q,G),q.index=0,q.sibling=null,q}function h(q,G,tt){return q.index=tt,e?(tt=q.alternate,tt!==null?(tt=tt.index,tt<G?(q.flags|=2,G):tt):(q.flags|=134217730,G)):(q.flags|=1048576,G)}function x(q){return e&&q.alternate===null&&(q.flags|=134217730),q}function b(q,G,tt,ht){return G===null||G.tag!==6?(G=kf(tt,q.mode,ht),G.return=q,G):(G=c(G,tt),G.return=q,G)}function P(q,G,tt,ht){var Ft=tt.type;return Ft===H?(q=it(q,G,tt.props.children,ht,tt.key),$a(q,tt),q):G!==null&&(G.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===_t&&qs(Ft)===G.type)?(G=c(G,tt.props),$a(G,tt),G.return=q,G):(G=vu(tt.type,tt.key,tt.props,null,q.mode,ht),$a(G,tt),G.return=q,G)}function W(q,G,tt,ht){return G===null||G.tag!==4||G.stateNode.containerInfo!==tt.containerInfo||G.stateNode.implementation!==tt.implementation?(G=Xf(tt,q.mode,ht),G.return=q,G):(G=c(G,tt.children||[]),G.return=q,G)}function it(q,G,tt,ht,Ft){return G===null||G.tag!==7?(G=zs(tt,q.mode,ht,Ft),G.return=q,G):(G=c(G,tt),G.return=q,G)}function dt(q,G,tt){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=kf(""+G,q.mode,tt),G.return=q,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case D:return tt=vu(G.type,G.key,G.props,null,q.mode,tt),$a(tt,G),tt.return=q,tt;case R:return G=Xf(G,q.mode,tt),G.return=q,G;case _t:return G=qs(G),dt(q,G,tt)}if(zt(G)||ct(G))return G=zs(G,q.mode,tt,null),G.return=q,G;if(typeof G.then=="function")return dt(q,wu(G),tt);if(G.$$typeof===ft)return dt(q,Tu(q,G),tt);Cu(q,G)}return null}function k(q,G,tt,ht){var Ft=G!==null?G.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Ft!==null?null:b(q,G,""+tt,ht);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case D:return tt.key===Ft?P(q,G,tt,ht):null;case R:return tt.key===Ft?W(q,G,tt,ht):null;case _t:return tt=qs(tt),k(q,G,tt,ht)}if(zt(tt)||ct(tt))return Ft!==null?null:it(q,G,tt,ht,null);if(typeof tt.then=="function")return k(q,G,wu(tt),ht);if(tt.$$typeof===ft)return k(q,G,Tu(q,tt),ht);Cu(q,tt)}return null}function et(q,G,tt,ht,Ft){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return q=q.get(tt)||null,b(G,q,""+ht,Ft);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case D:return q=q.get(ht.key===null?tt:ht.key)||null,P(G,q,ht,Ft);case R:return q=q.get(ht.key===null?tt:ht.key)||null,W(G,q,ht,Ft);case _t:return ht=qs(ht),et(q,G,tt,ht,Ft)}if(zt(ht)||ct(ht))return q=q.get(tt)||null,it(G,q,ht,Ft,null);if(typeof ht.then=="function")return et(q,G,tt,wu(ht),Ft);if(ht.$$typeof===ft)return et(q,G,tt,Tu(G,ht),Ft);Cu(G,ht)}return null}function At(q,G,tt,ht){for(var Ft=null,be=null,jt=G,$t=G=0,un=null;jt!==null&&$t<tt.length;$t++){jt.index>$t?(un=jt,jt=null):un=jt.sibling;var Ce=k(q,jt,tt[$t],ht);if(Ce===null){jt===null&&(jt=un);break}e&&jt&&Ce.alternate===null&&n(q,jt),G=h(Ce,G,$t),be===null?Ft=Ce:be.sibling=Ce,be=Ce,jt=un}if($t===tt.length)return a(q,jt),ge&&ya(q,$t),Ft;if(jt===null){for(;$t<tt.length;$t++)jt=dt(q,tt[$t],ht),jt!==null&&(G=h(jt,G,$t),be===null?Ft=jt:be.sibling=jt,be=jt);return ge&&ya(q,$t),Ft}for(jt=r(jt);$t<tt.length;$t++)un=et(jt,q,$t,tt[$t],ht),un!==null&&(e&&(Ce=un.alternate,Ce!==null&&jt.delete(Ce.key===null?$t:Ce.key)),G=h(un,G,$t),be===null?Ft=un:be.sibling=un,be=un);return e&&jt.forEach(function(vs){return n(q,vs)}),ge&&ya(q,$t),Ft}function Vt(q,G,tt,ht){if(tt==null)throw Error(s(151));for(var Ft=null,be=null,jt=G,$t=G=0,un=null,Ce=tt.next();jt!==null&&!Ce.done;$t++,Ce=tt.next()){jt.index>$t?(un=jt,jt=null):un=jt.sibling;var vs=k(q,jt,Ce.value,ht);if(vs===null){jt===null&&(jt=un);break}e&&jt&&vs.alternate===null&&n(q,jt),G=h(vs,G,$t),be===null?Ft=vs:be.sibling=vs,be=vs,jt=un}if(Ce.done)return a(q,jt),ge&&ya(q,$t),Ft;if(jt===null){for(;!Ce.done;$t++,Ce=tt.next())Ce=dt(q,Ce.value,ht),Ce!==null&&(G=h(Ce,G,$t),be===null?Ft=Ce:be.sibling=Ce,be=Ce);return ge&&ya(q,$t),Ft}for(jt=r(jt);!Ce.done;$t++,Ce=tt.next())Ce=et(jt,q,$t,Ce.value,ht),Ce!==null&&(e&&(un=Ce.alternate,un!==null&&jt.delete(un.key===null?$t:un.key)),G=h(Ce,G,$t),be===null?Ft=Ce:be.sibling=Ce,be=Ce);return e&&jt.forEach(function(aT){return n(q,aT)}),ge&&ya(q,$t),Ft}function ue(q,G,tt,ht){if(typeof tt=="object"&&tt!==null&&tt.type===H&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case D:t:{for(var Ft=tt.key;G!==null;){if(G.key===Ft){if(Ft=tt.type,Ft===H){if(G.tag===7){a(q,G.sibling),ht=c(G,tt.props.children),$a(ht,tt),ht.return=q,q=ht;break t}}else if(G.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===_t&&qs(Ft)===G.type){a(q,G.sibling),ht=c(G,tt.props),$a(ht,tt),ht.return=q,q=ht;break t}a(q,G);break}else n(q,G);G=G.sibling}tt.type===H?(ht=zs(tt.props.children,q.mode,ht,tt.key),$a(ht,tt),ht.return=q,q=ht):(ht=vu(tt.type,tt.key,tt.props,null,q.mode,ht),$a(ht,tt),ht.return=q,q=ht)}return x(q);case R:t:{for(Ft=tt.key;G!==null;){if(G.key===Ft)if(G.tag===4&&G.stateNode.containerInfo===tt.containerInfo&&G.stateNode.implementation===tt.implementation){a(q,G.sibling),ht=c(G,tt.children||[]),ht.return=q,q=ht;break t}else{a(q,G);break}else n(q,G);G=G.sibling}ht=Xf(tt,q.mode,ht),ht.return=q,q=ht}return x(q);case _t:return tt=qs(tt),ue(q,G,tt,ht)}if(zt(tt))return At(q,G,tt,ht);if(ct(tt)){if(Ft=ct(tt),typeof Ft!="function")throw Error(s(150));return tt=Ft.call(tt),Vt(q,G,tt,ht)}if(typeof tt.then=="function")return ue(q,G,wu(tt),ht);if(tt.$$typeof===ft)return ue(q,G,Tu(q,tt),ht);Cu(q,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,G!==null&&G.tag===6?(a(q,G.sibling),ht=c(G,tt),ht.return=q,q=ht):(a(q,G),ht=kf(tt,q.mode,ht),ht.return=q,q=ht),x(q)):a(q,G)}return function(q,G,tt,ht){try{tl=0;var Ft=ue(q,G,tt,ht);return Cr=null,Ft}catch(jt){if(jt===wr||jt===Au)throw jt;var be=Qn(29,jt,null,q.mode);return be.lanes=ht,be.return=q,be}finally{}}}var Ys=jg(!0),Kg=jg(!1),ts=!1;function th(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function eh(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function es(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ns(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Le&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=_u(e),Ug(e,null,a),n}return gu(e,r,n,a),_u(e)}function el(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,ot(e,a)}}function nh(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,h=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};h===null?c=h=x:h=h.next=x,a=a.next}while(a!==null);h===null?c=h=n:h=h.next=n}else c=h=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:h,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var ih=!1;function nl(){if(ih){var e=Rr;if(e!==null)throw e}}function il(e,n,a,r){ih=!1;var c=e.updateQueue;ts=!1;var h=c.firstBaseUpdate,x=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var P=b,W=P.next;P.next=null,x===null?h=W:x.next=W,x=P;var it=e.alternate;it!==null&&(it=it.updateQueue,b=it.lastBaseUpdate,b!==x&&(b===null?it.firstBaseUpdate=W:b.next=W,it.lastBaseUpdate=P))}if(h!==null){var dt=c.baseState;x=0,it=W=P=null,b=h;do{var k=b.lane&-536870913,et=k!==b.lane;if(et?(Te&k)===k:(r&k)===k){k!==0&&k===ks&&(ih=!0),it!==null&&(it=it.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var At=e,Vt=b;k=n;var ue=a;switch(Vt.tag){case 1:if(At=Vt.payload,typeof At=="function"){dt=At.call(ue,dt,k);break t}dt=At;break t;case 3:At.flags=At.flags&-65537|128;case 0:if(At=Vt.payload,k=typeof At=="function"?At.call(ue,dt,k):At,k==null)break t;dt=L({},dt,k);break t;case 2:ts=!0}}k=b.callback,k!==null&&(e.flags|=64,et&&(e.flags|=8192),et=c.callbacks,et===null?c.callbacks=[k]:et.push(k))}else et={lane:k,tag:b.tag,payload:b.payload,callback:b.callback,next:null},it===null?(W=it=et,P=dt):it=it.next=et,x|=k;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;et=b,b=et.next,et.next=null,c.lastBaseUpdate=et,c.shared.pending=null}}while(!0);it===null&&(P=dt),c.baseState=P,c.firstBaseUpdate=W,c.lastBaseUpdate=it,h===null&&(c.shared.lanes=0),us|=x,e.lanes=x,e.memoizedState=dt}}function Zg(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function Qg(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Zg(a[e],n)}var is=ae(null),Du=ae(0);function Jg(e,n){e=Aa,Rt(Du,e),Rt(is,n),Aa=e|n.baseLanes}function ah(){Rt(Du,Aa),Rt(is,is.current)}function sh(){Aa=Du.current,Qt(is),Qt(Du)}var bn=ae(null),In=null;function as(e){var n=e.alternate;Rt(An,An.current&1),Rt(bn,e),In===null&&(n===null||is.current!==null||n.memoizedState!==null)&&(In=e)}function rh(e){Rt(An,An.current),Rt(bn,e),In===null&&(In=e)}function $g(e){e.tag===22?(Rt(An,An.current),Rt(bn,e),In===null&&(In=e)):ss()}function ss(){Rt(An,An.current),Rt(bn,bn.current)}function ui(e){Qt(bn),In===e&&(In=null),Qt(An)}var An=ae(0);function al(e,n){Rt(bn,bn.current),Rt(An,n)}function oh(e){Qt(An),Qt(bn),In===e&&(In=null)}function Nu(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Cd(a)||Dd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ma=0,le=null,ke=null,on=null,Uu=!1,Dr=!1,js=!1,Lu=0,sl=0,Nr=null,bM=0;function nn(){throw Error(s(321))}function lh(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!li(e[a],n[a]))return!1;return!0}function uh(e,n,a,r,c,h){return Ma=h,le=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Et.H=e===null||e.memoizedState===null?P_:B_,js=!1,h=a(r,c),js=!1,Dr&&(h=e_(n,a,r,c)),t_(e),h}function t_(e){Et.H=Hu;var n=ke!==null&&ke.next!==null;if(Ma=0,on=ke=le=null,Uu=!1,sl=0,Nr=null,n)throw Error(s(300));e===null||ln||(e=e.dependencies,e!==null&&Eu(e)&&(ln=!0))}function e_(e,n,a,r){le=e;var c=0;do{if(Dr&&(Nr=null),sl=0,Dr=!1,25<=c)throw Error(s(301));if(c+=1,on=ke=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}Et.H=LM,h=n(a,r)}while(Dr);return h}function AM(){var e=Et.H,n=e.useState()[0];return n=typeof n.then=="function"?rl(n):n,e=e.useState()[0],(ke!==null?ke.memoizedState:null)!==e&&(le.flags|=1024),n}function ch(){var e=Lu!==0;return Lu=0,e}function fh(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function hh(e){if(Uu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Uu=!1}Ma=0,on=ke=le=null,Dr=!1,sl=Lu=0,Nr=null}function Vn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?le.memoizedState=on=e:on=on.next=e,on}function sn(){if(ke===null){var e=le.alternate;e=e!==null?e.memoizedState:null}else e=ke.next;var n=on===null?le.memoizedState:on.next;if(n!==null)on=n,ke=e;else{if(e===null)throw le.alternate===null?Error(s(467)):Error(s(310));ke=e,e={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},on===null?le.memoizedState=on=e:on=on.next=e}return on}function Ou(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function rl(e){var n=sl;return sl+=1,Nr===null&&(Nr=[]),e=qg(Nr,e,n),n=le,(on===null?n.memoizedState:on.next)===null&&(n=n.alternate,Et.H=n===null||n.memoizedState===null?P_:B_),e}function Iu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return rl(e);if(e.$$typeof===Y)return;if(e.$$typeof===ft)return Tn(e)}throw Error(s(438,String(e)))}function dh(e){var n=null,a=le.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=le.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Ou(),le.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=ve;return n.index++,a}function Ea(e,n){return typeof n=="function"?n(e):n}function Pu(e){var n=sn();return ph(n,ke,e)}function ph(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,h=r.pending;if(h!==null){if(c!==null){var x=c.next;c.next=h.next,h.next=x}n.baseQueue=c=h,r.pending=null}if(h=e.baseState,c===null)e.memoizedState=h;else{n=c.next;var b=x=null,P=null,W=n,it=!1;do{var dt=W.lane&-536870913;if(dt!==W.lane?(Te&dt)===dt:(Ma&dt)===dt){var k=W.revertLane;if(k===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),dt===ks&&(it=!0);else if((Ma&k)===k){W=W.next,k===ks&&(it=!0);continue}else dt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},P===null?(b=P=dt,x=h):P=P.next=dt,le.lanes|=k,us|=k;dt=W.action,js&&a(h,dt),h=W.hasEagerState?W.eagerState:a(h,dt)}else k={lane:dt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},P===null?(b=P=k,x=h):P=P.next=k,le.lanes|=dt,us|=dt;W=W.next}while(W!==null&&W!==n);if(P===null?x=h:P.next=b,!li(h,e.memoizedState)&&(ln=!0,it&&(a=Rr,a!==null)))throw a;e.memoizedState=h,e.baseState=x,e.baseQueue=P,r.lastRenderedState=h}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function mh(e){var n=sn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,h=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do h=e(h,x.action),x=x.next;while(x!==c);li(h,n.memoizedState)||(ln=!0),n.memoizedState=h,n.baseQueue===null&&(n.baseState=h),a.lastRenderedState=h}return[h,r]}function n_(e,n,a){var r=le,c=sn(),h=ge;if(h){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!li((ke||c).memoizedState,a);if(x&&(c.memoizedState=a,ln=!0),c=c.queue,vh(s_.bind(null,r,c,e),[e]),e=c.getSnapshot!==n||x||on!==null&&(on.memoizedState.tag&1)!==0,Ur(e?9:8,{destroy:void 0},a_.bind(null,r,c,a,n),null),e){if(r.flags|=2048,We===null)throw Error(s(349));h||(Ma&127)!==0||i_(r,n,a)}return a}function i_(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=le.updateQueue,n===null?(n=Ou(),le.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function a_(e,n,a,r){n.value=a,n.getSnapshot=r,r_(n)&&o_(e)}function s_(e,n,a){return a(function(){r_(n)&&o_(e)})}function r_(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!li(e,a)}catch{return!0}}function o_(e){var n=Bs(e,2);n!==null&&ei(n,e,2)}function gh(e){var n=Vn();if(typeof e=="function"){var a=e;if(e=a(),js){vn(!0);try{a()}finally{vn(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:e},n}function l_(e,n,a,r){return e.baseState=a,ph(e,ke,typeof r=="function"?r:Ea)}function RM(e,n,a,r,c){if(Fu(e))throw Error(s(485));if(e=n.action,e!==null){var h={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){h.listeners.push(x)}};Et.T!==null?a(!0):h.isTransition=!1,r(h),a=n.pending,a===null?(h.next=n.pending=h,u_(n,h)):(h.next=a.next,n.pending=a.next=h)}}function u_(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var h=Et.T,x={};x.types=h!==null?h.types:null,Et.T=x;try{var b=a(c,r),P=Et.S;P!==null&&P(x,b),c_(e,n,b)}catch(W){_h(e,n,W)}finally{h!==null&&x.types!==null&&(h.types=x.types),Et.T=h}}else try{h=a(c,r),c_(e,n,h)}catch(W){_h(e,n,W)}}function c_(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){f_(e,n,r)},function(r){return _h(e,n,r)}):f_(e,n,a)}function f_(e,n,a){n.status="fulfilled",n.value=a,h_(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,u_(e,a)))}function _h(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,h_(n),n=n.next;while(n!==r)}e.action=null}function h_(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function d_(e,n){return n}function p_(e,n){if(ge){var a=We.formState;if(a!==null){t:{var r=le;if(ge){if(Ye){e:{for(var c=Ye,h=bi;c.nodeType!==8;){if(!h){c=null;break e}if(c=Ri(c.nextSibling),c===null){c=null;break e}}h=c.data,c=h==="F!"||h==="F"?c:null}if(c){Ye=Ri(c.nextSibling),r=c.data==="F!";break t}}Qa(r)}r=!1}r&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:d_,lastRenderedState:n},a.queue=r,a=L_.bind(null,le,r),r.dispatch=a,r=gh(!1),h=Eh.bind(null,le,!1,r.queue),r=Vn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=RM.bind(null,le,c,h,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function m_(e){var n=sn();return g_(n,ke,e)}function g_(e,n,a){if(n=ph(e,n,d_)[0],e=Pu(Ea)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=rl(n)}catch(x){throw x===wr?Au:x}else r=n;n=sn();var c=n.queue,h=c.dispatch;return a!==n.memoizedState&&(le.flags|=2048,Ur(9,{destroy:void 0},wM.bind(null,c,a),null)),[r,h,e]}function wM(e,n){e.action=n}function __(e){var n=sn(),a=ke;if(a!==null)return g_(n,a,e);sn(),n=n.memoizedState,a=sn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Ur(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=le.updateQueue,n===null&&(n=Ou(),le.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function v_(){return sn().memoizedState}function Bu(e,n,a,r){var c=Vn();le.flags|=e,c.memoizedState=Ur(1|n,{destroy:void 0},a,r===void 0?null:r)}function zu(e,n,a,r){var c=sn();r=r===void 0?null:r;var h=c.memoizedState.inst;ke!==null&&r!==null&&lh(r,ke.memoizedState.deps)?c.memoizedState=Ur(n,h,a,r):(le.flags|=e,c.memoizedState=Ur(1|n,h,a,r))}function y_(e,n){Bu(8390656,8,e,n)}function vh(e,n){zu(2048,8,e,n)}function CM(e){le.flags|=4;var n=le.updateQueue;if(n===null)n=Ou(),le.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function x_(e){var n=sn().memoizedState;return CM({ref:n,nextImpl:e}),function(){if((Le&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function S_(e,n){return zu(4,2,e,n)}function M_(e,n){return zu(4,4,e,n)}function E_(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function T_(e,n,a){a=a!=null?a.concat([e]):null,zu(4,4,E_.bind(null,n,e),a)}function yh(){}function b_(e,n){var a=sn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&lh(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function A_(e,n){var a=sn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&lh(n,r[1]))return r[0];if(r=e(),js){vn(!0);try{e()}finally{vn(!1)}}return a.memoizedState=[r,n],r}function xh(e,n,a){return a===void 0||(Ma&1073741824)!==0&&(Te&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=P0(),le.lanes|=e,us|=e,a)}function R_(e,n,a,r){return li(a,n)?a:is.current!==null?(e=xh(e,a,r),li(e,n)||(ln=!0),e):(Ma&106)===0||(Ma&1073741824)!==0&&(Te&261930)===0?(ln=!0,e.memoizedState=a):(e=P0(),le.lanes|=e,us|=e,n)}function w_(e,n,a,r,c){var h=bt.p;bt.p=h!==0&&8>h?h:8;var x=Et.T,b={};b.types=x!==null?x.types:null,Et.T=b,Eh(e,!1,n,a);try{var P=c(),W=Et.S;if(W!==null&&W(b,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var it=TM(P,r);ol(e,n,it,di(e))}else ol(e,n,r,di(e))}catch(dt){ol(e,n,{then:function(){},status:"rejected",reason:dt},di())}finally{bt.p=h,x!==null&&b.types!==null&&(x.types=b.types),Et.T=x}}function DM(){}function Sh(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=C_(e).queue;w_(e,c,n,Ue,a===null?DM:function(){return D_(e),a(r)})}function C_(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Ue,baseState:Ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:Ue},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function D_(e){var n=C_(e);n.next===null&&(n=e.alternate.memoizedState),ol(e,n.next.queue,{},di())}function Mh(){return Tn(Qr)}function N_(){return sn().memoizedState}function U_(){return sn().memoizedState}function NM(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=di();e=es(a);var r=ns(n,e,a);r!==null&&(ei(r,n,a),el(r,n,a)),n={cache:Zf()},e.payload=n;return}n=n.return}}function UM(e,n,a){var r=di();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Fu(e)?O_(n,a):(a=Gf(e,n,a,r),a!==null&&(ei(a,e,r),I_(a,n,r)))}function L_(e,n,a){var r=di();ol(e,n,a,r)}function ol(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Fu(e))O_(n,c);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=n.lastRenderedReducer,h!==null))try{var x=n.lastRenderedState,b=h(x,a);if(c.hasEagerState=!0,c.eagerState=b,li(b,x))return gu(e,n,c,0),We===null&&mu(),!1}catch{}finally{}if(a=Gf(e,n,c,r),a!==null)return ei(a,e,r),I_(a,n,r),!0}return!1}function Eh(e,n,a,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Fu(e)){if(n)throw Error(s(479))}else n=Gf(e,a,r,2),n!==null&&ei(n,e,2)}function Fu(e){var n=e.alternate;return e===le||n!==null&&n===le}function O_(e,n){Dr=Uu=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function I_(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,ot(e,a)}}var Hu={readContext:Tn,use:Iu,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},P_={readContext:Tn,use:Iu,useCallback:function(e,n){return Vn().memoizedState=[e,n===void 0?null:n],e},useContext:Tn,useEffect:y_,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Bu(4194308,4,E_.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Bu(4194308,4,e,n)},useInsertionEffect:function(e,n){Bu(4,2,e,n)},useMemo:function(e,n){var a=Vn();n=n===void 0?null:n;var r=e();if(js){vn(!0);try{e()}finally{vn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Vn();if(a!==void 0){var c=a(n);if(js){vn(!0);try{a(n)}finally{vn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=UM.bind(null,le,e),[r.memoizedState,e]},useRef:function(e){var n=Vn();return e={current:e},n.memoizedState=e},useState:function(e){e=gh(e);var n=e.queue,a=L_.bind(null,le,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:yh,useDeferredValue:function(e,n){var a=Vn();return xh(a,e,n)},useTransition:function(){var e=gh(!1);return e=w_.bind(null,le,e.queue,!0,!1),Vn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=le,c=Vn();if(ge){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),We===null)throw Error(s(349));(Te&127)!==0||i_(r,n,a)}c.memoizedState=a;var h={value:a,getSnapshot:n};return c.queue=h,y_(s_.bind(null,r,h,e),[e]),r.flags|=2048,Ur(9,{destroy:void 0},a_.bind(null,r,h,a,n),null),a},useId:function(){var e=Vn(),n=We.identifierPrefix;if(ge){var a=Ki,r=ji;a=(r&~(1<<32-Un(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Lu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=bM++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Mh,useFormState:p_,useActionState:p_,useOptimistic:function(e){var n=Vn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Eh.bind(null,le,!0,a),a.dispatch=n,[e,n]},useMemoCache:dh,useCacheRefresh:function(){return Vn().memoizedState=NM.bind(null,le)},useEffectEvent:function(e){var n=Vn(),a={impl:e};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},B_={readContext:Tn,use:Iu,useCallback:b_,useContext:Tn,useEffect:vh,useImperativeHandle:T_,useInsertionEffect:S_,useLayoutEffect:M_,useMemo:A_,useReducer:Pu,useRef:v_,useState:function(){return Pu(Ea)},useDebugValue:yh,useDeferredValue:function(e,n){var a=sn();return R_(a,ke.memoizedState,e,n)},useTransition:function(){var e=Pu(Ea)[0],n=sn().memoizedState;return[typeof e=="boolean"?e:rl(e),n]},useSyncExternalStore:n_,useId:N_,useHostTransitionStatus:Mh,useFormState:m_,useActionState:m_,useOptimistic:function(e,n){var a=sn();return l_(a,ke,e,n)},useMemoCache:dh,useCacheRefresh:U_,useEffectEvent:x_},LM={readContext:Tn,use:Iu,useCallback:b_,useContext:Tn,useEffect:vh,useImperativeHandle:T_,useInsertionEffect:S_,useLayoutEffect:M_,useMemo:A_,useReducer:mh,useRef:v_,useState:function(){return mh(Ea)},useDebugValue:yh,useDeferredValue:function(e,n){var a=sn();return ke===null?xh(a,e,n):R_(a,ke.memoizedState,e,n)},useTransition:function(){var e=mh(Ea)[0],n=sn().memoizedState;return[typeof e=="boolean"?e:rl(e),n]},useSyncExternalStore:n_,useId:N_,useHostTransitionStatus:Mh,useFormState:__,useActionState:__,useOptimistic:function(e,n){var a=sn();return ke!==null?l_(a,ke,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:dh,useCacheRefresh:U_,useEffectEvent:x_};function Th(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:L({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var bh={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=di(),c=es(r);c.payload=n,a!=null&&(c.callback=a),n=ns(e,c,r),n!==null&&(ei(n,e,r),el(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=di(),c=es(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ns(e,c,r),n!==null&&(ei(n,e,r),el(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=di(),r=es(a);r.tag=2,n!=null&&(r.callback=n),n=ns(e,r,a),n!==null&&(ei(n,e,a),el(n,e,a))}};function z_(e,n,a,r,c,h,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,h,x):n.prototype&&n.prototype.isPureReactComponent?!Yo(a,r)||!Yo(c,h):!0}function F_(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&bh.enqueueReplaceState(n,n.state,null)}function Ks(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=L({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function H_(e){pu(e)}function G_(e){console.error(e)}function V_(e){pu(e)}function Gu(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function k_(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Ah(e,n,a){return a=es(a),a.tag=3,a.payload={element:null},a.callback=function(){Gu(e,n)},a}function X_(e){return e=es(e),e.tag=3,e}function q_(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var h=r.value;e.payload=function(){return c(h)},e.callback=function(){k_(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){k_(n,a,r),typeof c!="function"&&(cs===null?cs=new Set([this]):cs.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function OM(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Gs(n,a,c,!0),a=bn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return In===null?lc():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===Ru?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),cd(e,r,c)),!1;case 22:return a.flags|=65536,r===Ru?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),cd(e,r,c)),!1}throw Error(s(435,a.tag))}return cd(e,r,c),lc(),!1}if(ge)return n=bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Wf&&(e=Error(s(422),{cause:r}),Zo(Mi(e,a)))):(r!==Wf&&(n=Error(s(423),{cause:r}),Zo(Mi(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=Mi(r,a),c=Ah(e.stateNode,r,c),nh(e,c),an!==4&&(an=2)),!1;var h=Error(s(520),{cause:r});if(h=Mi(h,a),ml===null?ml=[h]:ml.push(h),an!==4&&(an=2),n===null)return!0;r=Mi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=Ah(a.stateNode,r,e),nh(a,e),!1;case 1:if(n=a.type,h=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(cs===null||!cs.has(h))))return a.flags|=65536,c&=-c,a.lanes|=c,c=X_(c),q_(c,e,a,r),nh(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Rh=Error(s(461)),ln=!1;function pn(e,n,a,r){n.child=e===null?Kg(n,null,a,r):Ys(n,e.child,a,r)}function W_(e,n,a,r,c){a=a.render;var h=n.ref;if("ref"in r){var x={};for(var b in r)b!=="ref"&&(x[b]=r[b])}else x=r;return Vs(n),r=uh(e,n,a,x,h,c),b=ch(),e!==null&&!ln?(fh(e,n,c),Ta(e,n,c)):(ge&&b&&xu(n),n.flags|=1,pn(e,n,r,c),n.child)}function Y_(e,n,a,r,c){if(e===null){var h=a.type;return typeof h=="function"&&!Vf(h)&&h.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=h,j_(e,n,h,r,c)):(e=vu(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(h=e.child,!Ih(e,c)){var x=h.memoizedProps;if(a=a.compare,a=a!==null?a:Yo,a(x,r)&&e.ref===n.ref)return Ta(e,n,c)}return n.flags|=1,e=va(h,r),e.ref=n.ref,e.return=n,n.child=e}function j_(e,n,a,r,c){if(e!==null){var h=e.memoizedProps;if(Yo(h,r)&&e.ref===n.ref)if(ln=!1,n.pendingProps=r=h,Ih(e,c))(e.flags&131072)!==0&&(ln=!0);else return n.lanes=e.lanes,Ta(e,n,c)}return wh(e,n,a,r,c)}function K_(e,n,a,r){var c=r.children,h=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(h=h!==null?h.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~h}else r=0,n.child=null;return Z_(e,n,h,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&bu(n,h!==null?h.cachePool:null),h!==null?Jg(n,h):ah(),$g(n);else return r=n.lanes=536870912,Z_(e,n,h!==null?h.baseLanes|a:a,a,r)}else h!==null?(bu(n,h.cachePool),Jg(n,h),ss(),n.memoizedState=null):(e!==null&&bu(n,null),ah(),ss());return pn(e,n,c,a),n.child}function ll(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Z_(e,n,a,r,c){var h=Jf();return h=h===null?null:{parent:rn._currentValue,pool:h},n.memoizedState={baseLanes:a,cachePool:h},e!==null&&bu(n,null),ah(),$g(n),e!==null&&Gs(e,n,r,!0),n.childLanes=c,null}function Vu(e,n){return n=ku({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Q_(e,n,a){return Ys(n,e.child,null,a),e=Vu(n,n.pendingProps),e.flags|=2,ui(n),n.memoizedState=null,e}function IM(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(ge){if(r.mode==="hidden")return e=Vu(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ll(null,e);if(rh(n),(e=Ye)?(e=Ev(e,bi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ka!==null?{id:ji,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},a=Og(e),a.return=n,n.child=a,yn=n,Ye=null)):e=null,e===null)throw Qa(n);return n.lanes=536870912,null}return Vu(n,r)}var h=e.memoizedState;if(h!==null){var x=h.dehydrated;if(rh(n),c)if(n.flags&256)n.flags&=-257,n=Q_(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(ln||Gs(e,n,a,!1),c=(a&e.childLanes)!==0,ln||c){if(is.current===null){if(r=We,r!==null&&(x=Z(r,a),x!==0&&x!==h.retryLane))throw h.retryLane=x,Bs(e,x),ei(r,e,x),Rh;lc()}n=Q_(e,n,a)}else e=h.treeContext,Ye=Ri(x.nextSibling),yn=n,ge=!0,Za=null,bi=!1,e!==null&&Bg(n,e),n=Vu(n,r),n.flags|=134221824;return n}return e=va(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Lr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function wh(e,n,a,r,c){return Vs(n),a=uh(e,n,a,r,void 0,c),r=ch(),e!==null&&!ln?(fh(e,n,c),Ta(e,n,c)):(ge&&r&&xu(n),n.flags|=1,pn(e,n,a,c),n.child)}function J_(e,n,a,r,c,h){return Vs(n),n.updateQueue=null,a=e_(n,r,a,c),t_(e),r=ch(),e!==null&&!ln?(fh(e,n,h),Ta(e,n,h)):(ge&&r&&xu(n),n.flags|=1,pn(e,n,a,h),n.child)}function $_(e,n,a,r,c){if(Vs(n),n.stateNode===null){var h=Er,x=a.contextType;typeof x=="object"&&x!==null&&(h=Tn(x)),h=new a(r,h),n.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=bh,n.stateNode=h,h._reactInternals=n,h=n.stateNode,h.props=r,h.state=n.memoizedState,h.refs={},th(n),x=a.contextType,h.context=typeof x=="object"&&x!==null?Tn(x):Er,h.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Th(n,a,x,r),h.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(x=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),x!==h.state&&bh.enqueueReplaceState(h,h.state,null),il(n,r,h,c),nl(),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){h=n.stateNode;var b=n.memoizedProps,P=Ks(a,b);h.props=P;var W=h.context,it=a.contextType;x=Er,typeof it=="object"&&it!==null&&(x=Tn(it));var dt=a.getDerivedStateFromProps;it=typeof dt=="function"||typeof h.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,it||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(b||W!==x)&&F_(n,h,r,x),ts=!1;var k=n.memoizedState;h.state=k,il(n,r,h,c),nl(),W=n.memoizedState,b||k!==W||ts?(typeof dt=="function"&&(Th(n,a,dt,r),W=n.memoizedState),(P=ts||z_(n,a,P,r,k,W,x))?(it||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=W),h.props=r,h.state=W,h.context=x,r=P):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{h=n.stateNode,eh(e,n),x=n.memoizedProps,it=Ks(a,x),h.props=it,dt=n.pendingProps,k=h.context,W=a.contextType,P=Er,typeof W=="object"&&W!==null&&(P=Tn(W)),b=a.getDerivedStateFromProps,(W=typeof b=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(x!==dt||k!==P)&&F_(n,h,r,P),ts=!1,k=n.memoizedState,h.state=k,il(n,r,h,c),nl();var et=n.memoizedState;x!==dt||k!==et||ts||e!==null&&e.dependencies!==null&&Eu(e.dependencies)?(typeof b=="function"&&(Th(n,a,b,r),et=n.memoizedState),(it=ts||z_(n,a,it,r,k,et,P)||e!==null&&e.dependencies!==null&&Eu(e.dependencies))?(W||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(r,et,P),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(r,et,P)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||x===e.memoizedProps&&k===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&k===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=et),h.props=r,h.state=et,h.context=P,r=it):(typeof h.componentDidUpdate!="function"||x===e.memoizedProps&&k===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&k===e.memoizedState||(n.flags|=1024),r=!1)}return h=r,Lr(e,n),r=(n.flags&128)!==0,h||r?(h=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:h.render(),n.flags|=1,e!==null&&r?(n.child=Ys(n,e.child,null,c),n.child=Ys(n,null,a,c)):pn(e,n,a,c),n.memoizedState=h.state,e=n.child):e=Ta(e,n,c),e}function t0(e,n,a,r){return Fs(),n.flags|=256,pn(e,n,a,r),n.child}var Ch={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Dh(e){return{baseLanes:e,cachePool:kg()}}function Nh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=hi),e}function e0(e,n,a){var r=n.pendingProps,c=!1,h=(n.flags&128)!==0,x;if((x=h)||(x=e!==null&&e.memoizedState===null?!1:(An.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(ge){if(c?as(n):ss(),(e=Ye)?(e=Ev(e,bi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ka!==null?{id:ji,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},a=Og(e),a.return=n,n.child=a,yn=n,Ye=null)):e=null,e===null)throw Qa(n);return Dd(e)?n.lanes=32:n.lanes=536870912,null}return h=r.children,r=r.fallback,c?(ss(),c=n.mode,h=ku({mode:"hidden",children:h},c),r=zs(r,c,a,null),h.return=n,r.return=n,h.sibling=r,n.child=h,r=n.child,r.memoizedState=Dh(a),r.childLanes=Nh(e,x,a),n.memoizedState=Ch,ll(null,r)):(as(n),Uh(n,h))}var b=e.memoizedState;if(b!==null){var P=b.dehydrated;if(P!==null)return PM(e,n,h,x,r,P,b,a)}return c?(ss(),c=r.fallback,h=n.mode,b=e.child,P=b.sibling,r=va(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,P!==null?c=va(P,c):(c=zs(c,h,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,ll(null,r),r=n.child,c=e.child.memoizedState,c===null?c=Dh(a):(h=c.cachePool,h!==null?(b=rn._currentValue,h=h.parent!==b?{parent:b,pool:b}:h):h=kg(),c={baseLanes:c.baseLanes|a,cachePool:h}),r.memoizedState=c,r.childLanes=Nh(e,x,a),n.memoizedState=Ch,ll(e.child,r)):(as(n),a=e.child,e=a.sibling,a=va(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function Uh(e,n){return n=ku({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function ku(e,n){return e=Qn(22,e,null,n),e.lanes=0,e}function Xu(e,n,a){return Ys(n,e.child,null,a),e=Uh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function PM(e,n,a,r,c,h,x,b){if(a)return n.flags&256?(as(n),n.flags&=-257,Xu(e,n,b)):n.memoizedState!==null?(ss(),n.child=e.child,n.flags|=128,null):(ss(),h=c.fallback,x=n.mode,c=ku({mode:"visible",children:c.children},x),h=zs(h,x,b,null),h.flags|=2,c.return=n,h.return=n,c.sibling=h,n.child=c,Ys(n,e.child,null,b),c=n.child,c.memoizedState=Dh(b),c.childLanes=Nh(e,r,b),n.memoizedState=Ch,ll(null,c));if(as(n),Dd(h)){if(r=h.nextSibling&&h.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Zo({value:c,source:null,stack:null})),Xu(e,n,b)}if(ln||Gs(e,n,b,!1),r=(b&e.childLanes)!==0,ln||r){if(is.current!==null)return Xu(e,n,b);if(r=We,r!==null&&(c=Z(r,b),c!==0&&c!==x.retryLane))throw x.retryLane=c,Bs(e,c),ei(r,e,c),Rh;return Cd(h)||lc(),Xu(e,n,b)}return Cd(h)?(n.flags|=192,n.child=e.child,null):(e=x.treeContext,Ye=Ri(h.nextSibling),yn=n,ge=!0,Za=null,bi=!1,e!==null&&Bg(n,e),n=Uh(n,c.children),n.flags|=134221824,n)}function n0(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Mu(e.return,n,a)}function i0(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&Nu(a)===null&&(n=e),e=e.sibling}return n}function qu(e,n,a,r,c,h){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:h}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=c,x.treeForkCount=h)}function Lh(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Oh(e,n,a){var r=n.pendingProps,c=r.revealOrder,h=r.tail;r=r.children;var x=An.current;if(n.flags&128)return al(n,x),null;var b=(x&2)!==0;if(b?(x=x&1|2,n.flags|=128):x&=1,al(n,x),c==="backwards"&&e!==null?(Lh(e),pn(e,n,r,a),Lh(e)):pn(e,n,r,a),r=ge?Ko:0,!b&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&n0(e,a,n);else if(e.tag===19)n0(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=i0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Lh(n)),qu(n,!0,c,null,h,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&Nu(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}qu(n,!0,a,null,h,r);break;case"together":qu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=i0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),qu(n,!1,c,a,h,r)}return n.child}function a0(e,n,a){var r=n.pendingProps;return Ja(n,n.type,r.value),pn(e,n,r.children,a),n.child}function Ta(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),us|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Gs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=va(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=va(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Ih(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Eu(e)))}function BM(e,n,a){switch(n.tag){case 3:nt(n,n.stateNode.containerInfo),Ja(n,rn,e.memoizedState.cache),Fs();break;case 27:case 5:xt(n);break;case 4:nt(n,n.stateNode.containerInfo);break;case 10:Ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,rh(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return as(n),n.flags|=128,null;r=Gs(e,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?e0(e,n,a):(as(n),e=Ta(e,n,a),e!==null?e.sibling:null)}as(n);break;case 19:if(n.flags&128)return Oh(e,n,a);if(c=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Gs(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Oh(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),al(n,An.current),r)break;return null;case 22:return n.lanes=0,K_(e,n,a,n.pendingProps);case 24:Ja(n,rn,e.memoizedState.cache)}return Ta(e,n,a)}function s0(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)ln=!0;else{if(!Ih(e,a)&&(n.flags&128)===0)return ln=!1,BM(e,n,a);ln=(e.flags&131072)!==0}else ln=!1,ge&&(n.flags&1048576)!==0&&Pg(n,Ko,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=qs(n.elementType),n.type=e,typeof e=="function")Vf(e)?(r=Ks(e,r),n.tag=1,n=$_(null,n,e,r,a)):(n.tag=0,n=wh(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===X){n.tag=11,n=W_(null,n,e,r,a);break t}else if(c===yt){n.tag=14,n=Y_(null,n,e,r,a);break t}else if(c===ft){n.tag=10,n.type=e,n=a0(null,n,a);break t}}throw n=wt(e)||e,Error(s(306,n,""))}}return n;case 0:return wh(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Ks(r,n.pendingProps),$_(e,n,r,c,a);case 3:t:{if(nt(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var h=n.memoizedState;c=h.element,eh(e,n),il(n,r,null,a);var x=n.memoizedState;if(r=x.cache,Ja(n,rn,r),r!==h.cache&&Kf(n,[rn],a,!0),nl(),r=x.element,h.isDehydrated)if(h={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=h,n.memoizedState=h,n.flags&256){n=t0(e,n,r,a);break t}else if(r!==c){c=Mi(Error(s(424)),n),Zo(c),n=t0(e,n,r,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ye=Ri(e.firstChild),yn=n,ge=!0,Za=null,bi=!0,a=Kg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Fs(),r===c){n=Ta(e,n,a);break t}pn(e,n,r,a)}n=n.child}return n;case 26:return Lr(e,n),e===null?(a=Dv(n.type,null,n.pendingProps,null))?n.memoizedState=a:ge||(n.stateNode=uv(n.type,n.pendingProps,I.current,n)):n.memoizedState=Dv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return xt(n),e===null&&ge&&(r=n.stateNode=Av(n.type,n.pendingProps,I.current),yn=n,bi=!0,c=Ye,ds(n.type)?(Nd=c,Ye=Ri(r.firstChild)):Ye=c),pn(e,n,n.pendingProps.children,a),Lr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&ge&&((c=r=Ye)&&(r=NE(r,n.type,n.pendingProps,bi),r!==null?(n.stateNode=r,yn=n,Ye=Ri(r.firstChild),bi=!1,c=!0):c=!1),c||Qa(n)),xt(n),c=n.type,h=n.pendingProps,x=e!==null?e.memoizedProps:null,r=h.children,Md(c,h)?r=null:x!==null&&Md(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=uh(e,n,AM,null,null,a),Qr._currentValue=c),Lr(e,n),pn(e,n,r,a),n.child;case 6:return e===null&&ge&&((e=a=Ye)&&(a=UE(a,n.pendingProps,bi),a!==null?(n.stateNode=a,yn=n,Ye=null,e=!0):e=!1),e||Qa(n)),null;case 13:return e0(e,n,a);case 4:return nt(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Ys(n,null,r,a):pn(e,n,r,a),n.child;case 11:return W_(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Lr(e,n),pn(e,n,r,a),n.child;case 8:return pn(e,n,n.pendingProps.children,a),n.child;case 12:return pn(e,n,n.pendingProps.children,a),n.child;case 10:return a0(e,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Vs(n),c=Tn(c),r=r(c),n.flags|=1,pn(e,n,r,a),n.child;case 14:return Y_(e,n,n.type,n.pendingProps,a);case 15:return j_(e,n,n.type,n.pendingProps,a);case 19:return Oh(e,n,a);case 31:return IM(e,n,a);case 22:return K_(e,n,a,n.pendingProps);case 24:return Vs(n),r=Tn(rn),e===null?(c=Jf(),c===null&&(c=We,h=Zf(),c.pooledCache=h,h.refCount++,h!==null&&(c.pooledCacheLanes|=a),c=h),n.memoizedState={parent:r,cache:c},th(n),Ja(n,rn,c)):((e.lanes&a)!==0&&(eh(e,n),il(n,null,null,a),nl()),c=e.memoizedState,h=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ja(n,rn,r)):(r=h.cache,Ja(n,rn,r),r!==c.cache&&Kf(n,[rn],a,!0))),pn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:ge&&xu(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Lr(e,n),pn(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ba(e){e.flags|=4}function Ph(e,n,a,r,c){var h;if((h=(e.mode&32)!==0)&&(h=a===null?Ov(n,r):Ov(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),h){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(H0())e.flags|=8192;else throw Ws=Ru,$f}else e.flags&=-16777217}function r0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Iv(n))if(H0())e.flags|=8192;else throw Ws=Ru,$f}function Wu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?iu():536870912,e.lanes|=n,zr|=n)}function ul(e,n){if(!ge)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function je(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function zM(e,n,a){var r=n.pendingProps;switch(qf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(n),null;case 1:return je(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Sa(rn),gt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ar(n)?ba(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Yf())),je(n),null;case 26:var c=n.type,h=n.memoizedState;return e===null?(ba(n),h!==null?(je(n),r0(n,h)):(je(n),Ph(n,c,null,r,a))):h?h!==e.memoizedState?(ba(n),je(n),r0(n,h)):(je(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&ba(n),je(n),Ph(n,c,e,r,a)),null;case 27:if(pt(n),a=I.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&ba(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return je(n),n.subtreeFlags&=-33554433,null}e=Ee.current,Ar(n)?zg(n):(e=Av(c,r,a),n.stateNode=e,ba(n))}return je(n),n.subtreeFlags&=-33554433,null;case 5:if(pt(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&ba(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return je(n),n.subtreeFlags&=-33554433,null}if(h=Ee.current,Ar(n))zg(n);else{var x=xl(I.current);switch(h){case 1:h=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:h=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":h=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":h=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":h=x.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?h.multiple=!0:r.size&&(h.size=r.size);break;default:h=typeof r.is=="string"?x.createElement(c,{is:r.is}):x.createElement(c)}}h[Yt]=n,h[It]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)h.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=h;t:switch(wn(h,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ba(n)}}return je(n),n.subtreeFlags&=-33554433,Ph(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&ba(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=I.current,Ar(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=yn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[Yt]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||sv(e.nodeValue,a)),e||Qa(n,!0)}else e=xl(e).createTextNode(r),e[Yt]=n,n.stateNode=e}return je(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Ar(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Yt]=n}else Fs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),e=!1}else a=Yf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(ui(n),n):(ui(n),null);if((n.flags&128)!==0)throw Error(s(558))}return je(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Ar(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Yt]=n}else Fs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),c=!1}else c=Yf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ui(n),n):(ui(n),null)}return ui(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),h=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(h=r.memoizedState.cachePool.pool),h!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Wu(n,n.updateQueue),je(n),null);case 4:return gt(),e===null&&_d(n.stateNode.containerInfo),n.flags|=67108864,je(n),null;case 10:return Sa(n.type),je(n),null;case 19:if(oh(n),r=n.memoizedState,r===null)return je(n),null;if(c=(n.flags&128)!==0,h=r.rendering,h===null)if(c)ul(r,!1);else{if(an!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(h=Nu(e),h!==null){for(n.flags|=128,ul(r,!1),e=h.updateQueue,n.updateQueue=e,Wu(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Lg(a,e),a=a.sibling;return al(n,An.current&1|2),ge&&ya(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&V()>ac&&(n.flags|=128,c=!0,ul(r,!1),n.lanes=4194304)}else{if(!c)if(e=Nu(h),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Wu(n,e),ul(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!h.alternate&&!ge)return je(n),null}else 2*V()-r.renderingStartTime>ac&&a!==536870912&&(n.flags|=128,c=!0,ul(r,!1),n.lanes=4194304);r.isBackwards?(h.sibling=n.child,n.child=h):(e=r.last,e!==null?e.sibling=h:n.child=h,r.last=h)}if(r.tail!==null){e=r.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=V(),e.sibling=null,h=An.current,h=c?h&1|2:h&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ge?al(n,h):(a=h,Rt(bn,n),Rt(An,a),In===null&&(In=n)),ge&&ya(n,r.treeForkCount),e}return je(n),null;case 22:case 23:return ui(n),sh(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(je(n),n.subtreeFlags&6&&(n.flags|=8192)):je(n),a=n.updateQueue,a!==null&&Wu(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&Qt(Xs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Sa(rn),je(n),null;case 25:return null;case 30:return n.flags|=33554432,je(n),null}throw Error(s(156,n.tag))}function FM(e,n){switch(qf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Sa(rn),gt(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 31:if(n.memoizedState!==null){if(ui(n),n.alternate===null)throw Error(s(340));Fs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ui(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Fs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return oh(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return gt(),null;case 10:return Sa(n.type),null;case 22:case 23:return ui(n),sh(),e!==null&&Qt(Xs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Sa(rn),null;case 25:return null;default:return null}}function o0(e,n){switch(qf(n),n.tag){case 3:Sa(rn),gt();break;case 26:case 27:case 5:pt(n);break;case 4:gt();break;case 31:n.memoizedState!==null&&ui(n);break;case 13:ui(n);break;case 19:oh(n);break;case 10:Sa(n.type);break;case 22:case 23:ui(n),sh(),e!==null&&Qt(Xs);break;case 24:Sa(rn)}}function cl(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var h=a.create,x=a.inst;r=h(),x.destroy=r}a=a.next}while(a!==c)}}catch(b){ze(n,n.return,b)}}function rs(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var h=c.next;r=h;do{if((r.tag&e)===e){var x=r.inst,b=x.destroy;if(b!==void 0){x.destroy=void 0,c=n;var P=a,W=b;try{W()}catch(it){ze(c,P,it)}}}r=r.next}while(r!==h)}}catch(it){ze(n,n.return,it)}}function l0(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Qg(n,a)}catch(r){ze(e,e.return,r)}}}function u0(e,n,a){a.props=Ks(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){ze(e,n,r)}}function Zi(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var c=e.stateNode,h=ga(e.memoizedProps,c);(c.ref===null||c.ref.name!==h)&&(c.ref=gv(h)),r=c.ref;break;case 7:if(e.stateNode===null){var x=new pi(e);g(e.child,!1,CE,x,void 0,void 0),e.stateNode=x}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(b){ze(e,n,b)}}function Rn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){ze(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){ze(e,n,c)}else a.current=null}function Yu(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Mv(e.stateNode,n[a])}function c0(e){for(var n=e.return;n!==null&&(zh(n)&&Mv(e.stateNode,n.stateNode),!Bh(n));)n=n.return}function fl(e){for(var n=e.return;n!==null&&(zh(n)&&DE(e.stateNode,n.stateNode),!Bh(n));)n=n.return}function Bh(e){return e.tag===5||e.tag===3||e.tag===27}function zh(e){return e&&e.tag===7&&e.stateNode!==null}function Fh(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){ze(e,e.return,c)}}function Hh(e,n,a){try{var r=e.stateNode;fE(r,e.type,a,n),r[It]=n}catch(c){ze(e,e.return,c)}}function f0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ds(e.type)||e.tag===4}function Gh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||f0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ds(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Vh(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Yi)),Yu(e,r),Ne=!0;else if(c!==4&&(c===27&&(Yu(e,r),r=null,ds(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(Vh(e,n,a,r),e=e.sibling;e!==null;)Vh(e,n,a,r),e=e.sibling}function ju(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Yu(e,r),Ne=!0;else if(c!==4&&(c===27&&(Yu(e,r),r=null,ds(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(ju(e,n,a,r),e=e.sibling;e!==null;)ju(e,n,a,r),e=e.sibling}function h0(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);wn(n,r,a),n[Yt]=e,n[It]=a}catch(h){ze(e,e.return,h)}}var Ku=!1,ci=null;function d0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ku=!0)}var Qi=null;function p0(){var e=Qi;return Qi=null,e}var Jn=0;function Or(e,n,a,r,c){return Jn=0,m0(e.child,n,a,r,c)}function m0(e,n,a,r,c){for(var h=!1;e!==null;){if(e.tag===5){var x=e.stateNode;if(r!==null){var b=bd(x);r.push(b),b.view&&(h=!0)}else h||bd(x).view&&(h=!0);Ku=!0,pv(x,Jn===0?n:n+"_"+Jn,a),Jn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||m0(e.child,n,a,r,c)&&(h=!0));e=e.sibling}return h}function Ji(e,n){for(;e!==null;)e.tag===5?mv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Ji(e.child,n)),e=e.sibling}function Zu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=_a(n.default,n.share),n!=="none"&&(Or(e,a,n,null,!1)||Ji(e.child,!1))}e=e.sibling}}function kh(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,c=ga(r,a),h=_a(r.default,a.paired?r.share:r.enter);h!=="none"?Or(e,c,h,null,!1)?(Zu(e),a.paired||n||Vr(e,r.onEnter)):Ji(e.child,!1):Zu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)kh(e,n),e=e.sibling;else Zu(e)}function Xh(e){if(ci!==null&&ci.size!==0){var n=ci;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var h=_a(a.default,a.share);if(h!=="none"&&(Or(e,r,h,null,!1)?(h=e.stateNode,c.paired=h,h.paired=c,Vr(e,a.onShare)):Ji(e.child,!1)),n.delete(r),n.size===0)break}}}Xh(e)}e=e.sibling}}}function qh(e){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode),r=ci!==null?ci.get(a):void 0,c=_a(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Or(e,a,c,null,!1)?r!==void 0?(c=e.stateNode,r.paired=c,c.paired=r,ci.delete(a),Vr(e,n.onShare)):Vr(e,n.onExit):Ji(e.child,!1)),ci!==null&&Xh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)qh(e),e=e.sibling;else ci!==null&&Xh(e)}function g0(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode);n=_a(n.default,n.update),e.flags&=-5,n!=="none"&&Or(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&g0(e);e=e.sibling}}function Wh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Ji(e.child,!1))}Wh(e)}e=e.sibling}}function Qu(e){if(e.tag===30)e.stateNode.paired=null,Ji(e.child,!1),Wh(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Qu(e),e=e.sibling;else Wh(e)}function _0(e){for(e=e.child;e!==null;)e.tag===30?Ji(e.child,!1):(e.subtreeFlags&33554432)!==0&&_0(e),e=e.sibling}function Yh(e,n,a,r,c,h,x){for(var b=!1;n!==null;){if(n.tag===5){var P=n.stateNode;if(h!==null&&Jn<h.length){var W=h[Jn],it=bd(P);(W.view||it.view)&&(b=!0);var dt;if(dt=(e.flags&4)===0)if(it.clip)dt=!0;else{dt=W.rect;var k=it.rect;dt=dt.y!==k.y||dt.x!==k.x||dt.height!==k.height||dt.width!==k.width}dt&&(e.flags|=4),it.abs?it=!W.abs:(W=W.rect,it=it.rect,it=W.height!==it.height||W.width!==it.width),it&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&pv(P,Jn===0?a:a+"_"+Jn,c),b&&(e.flags&4)!==0||(Qi===null&&(Qi=[]),Qi.push(P,Jn===0?r:r+"_"+Jn,n.memoizedProps)),Jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?e.flags|=n.flags&32:Yh(e,n.child,a,r,c,h,x)&&(b=!0));n=n.sibling}return b}function v0(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,c=ga(a,r),h=_a(a.default,a.update),x;x=e.memoizedState,e.memoizedState=null,r=e;var b=e.child;Jn=0,c=Yh(r,b,c,c,h,x,!1),(e.flags&4)!==0&&c&&Vr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&v0(e);e=e.sibling}}var xn=!1,Ie=!1,$i=!1,jh=!1,y0=typeof WeakSet=="function"?WeakSet:Set,Sn=null,ta=!1,hl=!1,Ju=!1,Kh=!1;function HM(e,n,a){if(e=e.containerInfo,xd=Jr,e=Eg(e),If(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var h=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break t}var b=0,P=-1,W=-1,it=0,dt=0,k=e,et=null;e:for(;;){for(var At;k!==r||h!==0&&k.nodeType!==3||(P=b+h),k!==x||c!==0&&k.nodeType!==3||(W=b+c),k.nodeType===3&&(b+=k.nodeValue.length),(At=k.firstChild)!==null;)et=k,k=At;for(;;){if(k===e)break e;if(et===r&&++it===h&&(P=b),et===x&&++dt===c&&(W=b),(At=k.nextSibling)!==null)break;k=et,et=k.parentNode}k=At}r=P===-1||W===-1?null:{start:P,end:W}}else r=null}r=r||{start:0,end:0}}else r=null;for(Sd={focusedElem:e,selectionRange:r},Jr=!1,a=(a&335544064)===a,Sn=n,n=a?9270:1024;Sn!==null;){if(e=Sn,a&&(r=e.deletions,r!==null))for(h=0;h<r.length;h++)a&&qh(r[h]);if(e.alternate===null&&(e.flags&2)!==0)a&&d0(e),$u(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&qh(r),$u(a);continue}else if(r!==null&&r.memoizedState!==null){a&&d0(e),$u(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,Sn=r):(a&&g0(e),$u(a))}}ci=null}function $u(e){for(;Sn!==null;){var n=Sn,a=e,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var h=n.stateNode;try{var x=Ks(n.type,c);a=h.getSnapshotBeforeUpdate(x,r),h.__reactInternalSnapshotBeforeUpdate=a}catch(b){ze(n,n.return,b)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)wd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":wd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ga(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=_a(c.default,c.update),c!=="none"&&Or(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Sn=r;break}Sn=n.return}}function x0(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ea(e,a),r&4&&cl(5,a);break;case 1:if(ea(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){ze(a,a.return,x)}else{var c=Ks(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){ze(a,a.return,x)}}r&64&&l0(a),r&512&&Zi(a,a.return);break;case 3:if(ea(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Qg(e,n)}catch(x){ze(a,a.return,x)}}break;case 27:n===null&&r&4&&h0(a);case 26:case 5:ea(e,a),n===null&&r&4&&Fh(a),r&512&&Zi(a,a.return);break;case 12:ea(e,a);break;case 31:ea(e,a),r&4&&T0(e,a);break;case 13:ea(e,a),r&4&&b0(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=JM.bind(null,a),LE(e,a))));break;case 22:if(r=a.memoizedState!==null||xn,!r){var h=n!==null&&n.memoizedState!==null||Ie;n=xn,c=Ie,xn=r,(Ie=h)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Pi(e,a,r)):ea(e,a),xn=n,Ie=c}break;case 30:ea(e,a),r&512&&Zi(a,a.return);break;case 7:r&512&&Zi(a,a.return);default:ea(e,a)}}function Zh(e,n){for(e=e.child;e!==null;)S0(e,n),e=e.sibling}function S0(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=e.stateNode,h=e.memoizedProps.style,x=h!=null&&h.hasOwnProperty("display")?h.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(P){ze(e,e.return,P)}Qh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Ne=!0}catch(P){ze(e,e.return,P)}break;case 18:try{var b=e.stateNode;n?dv(b,!0):dv(e.stateNode,!1)}catch(P){ze(e,e.return,P)}break;case 22:case 23:e.memoizedState===null&&Zh(e,n);break;default:Zh(e,n)}}function Qh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,r=n;switch(a.tag){case 4:S0(a,r);break t;case 22:a.memoizedState===null&&Qh(a,r);break t;default:Qh(a,r)}}e=e.sibling}}function M0(e){var n=e.alternate;n!==null&&(e.alternate=null,M0(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Re(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Qe=null,$n=!1;function Oi(e,n,a){for(a=a.child;a!==null;)E0(e,n,a),a=a.sibling}function E0(e,n,a){if(Ke&&typeof Ke.onCommitFiberUnmount=="function")try{Ke.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Ie||Rn(a,n),Oi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||Rn(a,n),fl(a);var r=Qe,c=$n;ds(a.type)&&(Qe=a.stateNode,$n=!1),Oi(e,n,a),Rv(a.stateNode,a.type,a.memoizedProps),Qe=r,$n=c;break;case 5:Ie||Rn(a,n),fl(a);case 6:if(a.tag===6&&fl(a),r=Qe,c=$n,Qe=null,Oi(e,n,a),Qe=r,$n=c,Qe!==null)if($n)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(a.stateNode),Ne=!0}catch(h){ze(a,n,h)}else try{Qe.removeChild(a.stateNode),Ne=!0}catch(h){ze(a,n,h)}break;case 18:Qe!==null&&($n?(e=Qe,hv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),$r(e)):hv(Qe,a.stateNode));break;case 4:r=Qe,c=$n,Qe=a.stateNode.containerInfo,$n=!0,Oi(e,n,a),Qe=r,$n=c;break;case 0:case 11:case 14:case 15:rs(2,a,n),Ie||rs(4,a,n),Oi(e,n,a);break;case 1:Ie||(Rn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&u0(a,n,r)),Oi(e,n,a);break;case 21:Oi(e,n,a);break;case 22:Ie=(r=Ie)||a.memoizedState!==null,Oi(e,n,a),Ie=r;break;case 30:Rn(a,n),Oi(e,n,a);break;case 7:Ie||Rn(a,n),Oi(e,n,a);break;default:Oi(e,n,a)}}function T0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{$r(e)}catch(a){ze(n,n.return,a)}}}function b0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{$r(e)}catch(a){ze(n,n.return,a)}}function GM(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new y0),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new y0),n;default:throw Error(s(435,e.tag))}}function tc(e,n){var a=GM(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=$M.bind(null,e,r);r.then(c,c)}})}function kn(e,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var h=r[c],x=e,b=n,P=b;t:for(;P!==null;){switch(P.tag){case 27:if(ds(P.type)){Qe=P.stateNode,$n=!1;break t}break;case 5:Qe=P.stateNode,$n=!1;break t;case 3:case 4:Qe=P.stateNode.containerInfo,$n=!0;break t}P=P.return}if(Qe===null)throw Error(s(160));E0(x,b,h),Qe=null,$n=!1,x=h.alternate,x!==null&&(x.return=null),h.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)A0(n,e,a),n=n.sibling}var Ii=null;function A0(e,n,a){var r=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var h=0;h<r.length;h++){var x=r[h];x.ref.impl=x.nextImpl}kn(n,e,a),Xn(e),c&4&&(rs(3,e,e.return),cl(3,e),rs(5,e,e.return));break;case 1:kn(n,e,a),Xn(e),c&512&&(Ie||r===null||Rn(r,r.return)),c&64&&xn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(h=Ii,kn(n,e,a),Xn(e),c&512&&(Ie||r===null||Rn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(xn)e.stateNode=uv(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,c=h.ownerDocument||h;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[kt]||r[Yt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),wn(r,n,a),r[Yt]=e,re(r),n=r;break t;case"link":if(h=Lv("link","href",c).get(n+(a.href||""))){for(x=0;x<h.length;x++)if(r=h[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){h.splice(x,1);break e}}r=c.createElement(n),wn(r,n,a),c.head.appendChild(r);break;case"meta":if(h=Lv("meta","content",c).get(n+(a.content||""))){for(x=0;x<h.length;x++)if(r=h[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){h.splice(x,1);break e}}r=c.createElement(n),wn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Yt]=e,re(r),n=r}e.stateNode=n}else xn||Id(h,e.type,e.stateNode);else e.stateNode=Uv(h,a,e.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Ie||n.parentNode.removeChild(n)):c.count--,a===null?xn||Id(h,e.type,e.stateNode):Uv(h,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Hh(e,e.memoizedProps,r.memoizedProps);break;case 27:kn(n,e,a),Xn(e),c&512&&(Ie||r===null||Rn(r,r.return)),r!==null&&c&4&&Hh(e,e.memoizedProps,r.memoizedProps);break;case 5:if(h=$i,$i=!1,kn(n,e,a),$i=h,Xn(e),c&512&&(Ie||r===null||Rn(r,r.return)),e.flags&32){n=e.stateNode;try{gr(n,""),Ne=!0}catch(it){ze(e,e.return,it)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,Hh(e,n,r!==null?r.memoizedProps:n)),c&1024&&(jh=!0);break;case 6:if(kn(n,e,a),Xn(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,Ne=!0}catch(it){ze(e,e.return,it)}}break;case 3:if(Ne=!1,mc=null,h=Ii,Ii=Sl(n.containerInfo),kn(n,e,a),Ii=h,Xn(e),c&4&&r!==null&&r.memoizedState.isDehydrated)try{$r(n.containerInfo)}catch(it){ze(e,e.return,it)}jh&&(jh=!1,R0(e)),Ne=!1;break;case 4:c=$i,$i=xn,r=Ym(),h=Ii,Ii=Sl(e.stateNode.containerInfo),kn(n,e,a),Xn(e),Ii=h,Ne&&hl&&(Ju=!0),Ne=r,$i=c;break;case 12:kn(n,e,a),Xn(e);break;case 31:kn(n,e,a),Xn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,tc(e,n)));break;case 13:kn(n,e,a),Xn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(ic=V()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,tc(e,n)));break;case 22:h=e.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var b=xn,P=Ie,W=$i;xn=b||h,$i=W||h,Ie=P||x,kn(n,e,a),Ie=P,$i=W,xn=b,Xn(e),c&8192&&(n=e.stateNode,n._visibility=h?n._visibility&-2:n._visibility|1,!h||r===null||x||xn||Ie||(n=x||Ie,a=xn,r=Ie,xn=h||xn,Ie=n,os(e,2),xn=a,Ie=r),!h&&$i||Zh(e,h)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,tc(e,a))));break;case 19:kn(n,e,a),Xn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,tc(e,n)));break;case 30:c&512&&(Ie||r===null||Rn(r,r.return)),c=Ym(),h=hl,x=(a&335544064)===a,b=e.memoizedProps,hl=x&&_a(b.default,b.update)!=="none",kn(n,e,a),Xn(e),x&&r!==null&&Ne&&(e.flags|=4),hl=h,Ne=c;break;case 21:break;case 7:c&512&&(Ie||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:kn(n,e,a),Xn(e)}}function Xn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(f0(r)){a=r;break}r=r.return}r=null;for(var c=e.return;c!==null;){if(zh(c)){var h=c.stateNode;r===null?r=[h]:r.push(h)}if(Bh(c))break;c=c.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,P=Gh(e);ju(e,P,b,x);break;case 5:var W=a.stateNode;a.flags&32&&(gr(W,""),a.flags&=-33);var it=Gh(e);ju(e,it,W,x);break;case 3:case 4:var dt=a.stateNode.containerInfo,k=Gh(e);Vh(e,k,dt,x);break;default:throw Error(s(161))}}catch(et){ze(e,e.return,et)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function R0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;R0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Jr=!0,n.reset(),Jr=!1),e=e.sibling}}function Ir(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)w0(n,e),n=n.sibling;else v0(n)}function w0(e,n){var a=e.alternate;if(a===null)kh(e,!1);else switch(e.tag){case 3:if(Kh=ta=!1,p0(),Ir(n,e),!ta&&!Ju){if(e=Qi,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var c=e[r+1];mv(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Kh=!0}Qi=null;break;case 5:Ir(n,e);break;case 4:r=ta,ta=!1,Ir(n,e),ta&&(Ju=!0),ta=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?kh(e,!1):Ir(n,e));break;case 30:r=ta,c=p0(),ta=!1,Ir(n,e),ta&&(e.flags|=4);var h=e.memoizedProps,x=e.stateNode;n=ga(h,x),x=ga(a.memoizedProps,x);var b=_a(h.default,h.update);b==="none"?n=!1:(h=a.memoizedState,a.memoizedState=null,a=e.child,Jn=0,n=Yh(e,a,n,x,b,h,!0),Jn!==(h===null?0:h.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Vr(e,e.memoizedProps.onUpdate),Qi=c):c!==null&&(c.push.apply(c,Qi),Qi=c),ta=(e.flags&32)!==0?!0:r;break;default:Ir(n,e)}}function ea(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)x0(e,n.alternate,n),n=n.sibling}function os(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:rs(4,a,a.return),os(a,r);break;case 1:Rn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&u0(a,a.return,c),os(a,r);break;case 27:(r&2)!==0&&Rv(a.stateNode,a.type,a.memoizedProps);case 5:Rn(a,a.return),a.tag!==5&&a.tag!==27||fl(a),os(a,r);break;case 6:fl(a);break;case 26:Rn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ie||c.parentNode.removeChild(c),os(a,r);break;case 22:a.memoizedState===null&&os(a,r);break;case 30:Rn(a,a.return),os(a,r);break;case 7:Rn(a,a.return);default:os(a,r)}e=e.sibling}}function Pi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=e,h=n,x=h.flags,b=(a&1)!==0;switch(h.tag){case 0:case 11:case 15:Pi(c,h,a),cl(4,h);break;case 1:if(Pi(c,h,a),r=h,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(it){ze(r,r.return,it)}if(r=h,c=r.updateQueue,c!==null){var P=r.stateNode;try{var W=c.shared.hiddenCallbacks;if(W!==null)for(c.shared.hiddenCallbacks=null,c=0;c<W.length;c++)Zg(W[c],P)}catch(it){ze(r,r.return,it)}}b&&x&64&&l0(h),Zi(h,h.return);break;case 27:(a&2)!==0&&h0(h);case 5:h.tag!==5&&h.tag!==27||c0(h),Pi(c,h,a),b&&r===null&&x&4&&Fh(h),Zi(h,h.return);break;case 6:c0(h);break;case 26:P=h.stateNode,h.memoizedState!==null||P===null||xn||Id(Sl(P.ownerDocument),h.type,P),Pi(c,h,a),b&&r===null&&x&4&&Fh(h),Zi(h,h.return);break;case 12:Pi(c,h,a);break;case 31:Pi(c,h,a),b&&x&4&&T0(c,h);break;case 13:Pi(c,h,a),b&&x&4&&b0(c,h);break;case 22:h.memoizedState===null&&Pi(c,h,a),Zi(h,h.return);break;case 30:Pi(c,h,a),Zi(h,h.return);break;case 7:Zi(h,h.return);default:Pi(c,h,a)}n=n.sibling}}function Jh(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Qo(a))}function $h(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Qo(e))}function Ai(e,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)C0(e,n,a,r),n=n.sibling;else c&&_0(n)}function C0(e,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Qu(n);var h=n.flags;switch(n.tag){case 0:case 11:case 15:Ai(e,n,a,r),h&2048&&cl(9,n);break;case 1:Ai(e,n,a,r);break;case 3:Ai(e,n,a,r),c&&Kh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),h&2048&&(h=null,n.alternate!==null&&(h=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==h&&(n.refCount++,h!=null&&Qo(h)));break;case 12:if(h&2048){Ai(e,n,a,r),h=n.stateNode;try{var x=n.memoizedProps,b=x.id,P=x.onPostCommit;typeof P=="function"&&P(b,n.alternate===null?"mount":"update",h.passiveEffectDuration,-0)}catch(W){ze(n,n.return,W)}}else Ai(e,n,a,r);break;case 31:Ai(e,n,a,r);break;case 13:Ai(e,n,a,r);break;case 23:break;case 22:x=n.stateNode,b=n.alternate,n.memoizedState!==null?(c&&b!==null&&b.memoizedState===null&&Qu(b),x._visibility&2?Ai(e,n,a,r):dl(e,n)):(c&&b!==null&&b.memoizedState!==null&&Qu(n),x._visibility&2?Ai(e,n,a,r):(x._visibility|=2,Pr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),h&2048&&Jh(b,n);break;case 24:Ai(e,n,a,r),h&2048&&$h(n.alternate,n);break;case 30:c&&(h=n.alternate,h!==null&&(Ji(h.child,!0),Ji(n.child,!0))),Ai(e,n,a,r);break;default:Ai(e,n,a,r)}}function Pr(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var h=e,x=n,b=a,P=r,W=x.flags;switch(x.tag){case 0:case 11:case 15:Pr(h,x,b,P,c),cl(8,x);break;case 23:break;case 22:var it=x.stateNode;x.memoizedState!==null?it._visibility&2?Pr(h,x,b,P,c):dl(h,x):(it._visibility|=2,Pr(h,x,b,P,c)),c&&W&2048&&Jh(x.alternate,x);break;case 24:Pr(h,x,b,P,c),c&&W&2048&&$h(x.alternate,x);break;default:Pr(h,x,b,P,c)}n=n.sibling}}function dl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:dl(a,r),c&2048&&Jh(r.alternate,r);break;case 24:dl(a,r),c&2048&&$h(r.alternate,r);break;default:dl(a,r)}n=n.sibling}}var Zs=8192;function Qs(e,n,a){if(e.subtreeFlags&Zs)for(e=e.child;e!==null;)D0(e,n,a),e=e.sibling}function D0(e,n,a){switch(e.tag){case 26:Qs(e,n,a),e.flags&Zs&&(e.memoizedState!==null?YE(a,Ii,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Bv(a,e)));break;case 5:Qs(e,n,a),e.flags&Zs&&(e=e.stateNode,(n&335544128)===n&&Bv(a,e));break;case 3:case 4:var r=Ii;Ii=Sl(e.stateNode.containerInfo),Qs(e,n,a),Ii=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Zs,Zs=16777216,Qs(e,n,a),Zs=r):Qs(e,n,a));break;case 30:if((e.flags&Zs)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var c=e.stateNode;c.paired=null,ci===null&&(ci=new Map),ci.set(r,c)}Qs(e,n,a);break;default:Qs(e,n,a)}}function N0(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function pl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Sn=r,L0(r,e)}N0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)U0(e),e=e.sibling}function U0(e){switch(e.tag){case 0:case 11:case 15:pl(e),e.flags&2048&&rs(9,e,e.return);break;case 3:pl(e);break;case 12:pl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,ec(e)):pl(e);break;default:pl(e)}}function ec(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Sn=r,L0(r,e)}N0(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:rs(8,n,n.return),ec(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,ec(n));break;default:ec(n)}e=e.sibling}}function L0(e,n){for(;Sn!==null;){var a=Sn;switch(a.tag){case 0:case 11:case 15:rs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Qo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Sn=r;else t:for(a=e;Sn!==null;){r=Sn;var c=r.sibling,h=r.return;if(M0(r),r===a){Sn=null;break t}if(c!==null){c.return=h,Sn=c;break t}Sn=h}}}var VM={getCacheForType:function(e){var n=Tn(rn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Tn(rn).controller.signal}},kM=typeof WeakMap=="function"?WeakMap:Map,Le=0,We=null,xe=null,Te=0,Be=0,fi=null,ls=!1,Br=!1,td=!1,Aa=0,an=0,us=0,Js=0,nc=0,hi=0,zr=0,ml=null,ti=null,ed=!1,ic=0,O0=0,ac=1/0,sc=null,cs=null,Je=0,Bi=null,$s=null,na=0,nd=0,id=null,I0=null,Fr=null,Hr=null,Gr=null,gl=0,rc=null;function di(){return(Le&2)!==0&&Te!==0?Te&-Te:Et.T!==null?dd():Xt()}function P0(){if(hi===0)if((Te&536870912)===0||ge){var e=Os;Os<<=1,(Os&3932160)===0&&(Os=262144),hi=e}else hi=536870912;return e=bn.current,e!==null&&(e.flags|=32),hi}function Vr(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=gv(ga(e.memoizedProps,a))),Hr===null&&(Hr=[]),Hr.push(n.bind(null,r))}}function ei(e,n,a){(e===We&&(Be===2||Be===9)||e.cancelPendingCommit!==null)&&(kr(e,0),fs(e,Te,hi,!1)),w(e,a),((Le&2)===0||e!==We)&&(e===We&&((Le&2)===0&&(Js|=a),an===4&&fs(e,Te,hi,!1)),ia(e))}function B0(e,n,a){if((Le&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||qa(e,n),c=r?WM(e,n):sd(e,n,!0),h=r;do{if(c===0){Br&&!r&&fs(e,n,0,!1);break}else{if(a=e.current.alternate,h&&!XM(a)){c=sd(e,n,!1),h=!1;continue}if(c===2){if(h=n,e.errorRecoveryDisabledLanes&h)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var b=e;c=ml;var P=b.current.memoizedState.isDehydrated;if(P&&(kr(b,x).flags|=256),x=sd(b,x,!1),x!==2&&x!==6){if(td&&!P){b.errorRecoveryDisabledLanes|=h,Js|=h,c=4;break t}h=ti,ti=c,h!==null&&(ti===null?ti=h:ti.push.apply(ti,h))}c=x}if(h=!1,c!==2)continue}}if(c===1){kr(e,0),fs(e,n,0,!0);break}t:{switch(r=e,h=c,h){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:fs(r,n,hi,!ls);break t;case 2:ti=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=ic+300-V(),10<c)){if(fs(r,n,hi,!ls),da(r,0,!0)!==0)break t;na=n,r.timeoutHandle=Td(z0.bind(null,r,a,ti,sc,ed,n,hi,Js,zr,ls,h,"Throttled",-0,0),c);break t}z0(r,a,ti,sc,ed,n,hi,Js,zr,ls,h,null,-0,0)}}break}while(!0);ia(e)}function z0(e,n,a,r,c,h,x,b,P,W,it,dt,k,et){e.timeoutHandle=-1;var At=n.subtreeFlags,Vt=(h&335544064)===h;if(dt=null,(Vt||At&8192||(At&16785408)===16785408)&&(dt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Yi},ci=null,D0(n,h,dt),Vt&&(At=dt,Vt=e.containerInfo,Vt=(Vt.nodeType===9?Vt:Vt.ownerDocument).__reactViewTransition,Vt!=null&&(At.count++,At.waitingForViewTransition=!0,At=Tl.bind(At),Vt.finished.then(At,At))),At=(h&62914560)===h?ic-V():(h&4194048)===h?O0-V():0,At=jE(dt,At),At!==null)){na=h,e.cancelPendingCommit=At(W0.bind(null,e,n,h,a,r,c,x,b,P,W,it,dt,null,k,et)),fs(e,h,x,!W);return}W0(e,n,h,a,r,c,x,b,P,W,it,dt)}function XM(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],h=c.getSnapshot;c=c.value;try{if(!li(h(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function fs(e,n,a,r){n=zo(e,n),n&=~nc,n&=~Js,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var h=31-Un(c),x=1<<h;r[h]=-1,c&=~x}a!==0&&rt(e,a,n)}function oc(){return(Le&6)===0?(_l(0),!1):!0}function ad(){if(xe!==null){if(Be===0)var e=xe.return;else e=xe,xa=Hs=null,hh(e),Cr=null,tl=0,e=xe;for(;e!==null;)o0(e.alternate,e),e=e.return;xe=null}}function kr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,pE(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),na=0,ad(),We=e,xe=a=va(e.current,null),Te=n,Be=0,fi=null,ls=!1,Br=qa(e,n),td=!1,zr=hi=nc=Js=us=an=0,ti=ml=null,ed=!1,Aa=zo(e,n),mu(),a}function F0(e,n){le=null,Et.H=Hu,n===wr||n===Au?(n=Wg(),Be=3):n===$f?(n=Wg(),Be=4):Be=n===Rh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,fi=n,xe===null&&(an=1,Gu(e,Mi(n,e.current)))}function H0(){var e=bn.current;return e===null?!0:(Te&4194048)===Te?In===null:(Te&62914560)===Te||(Te&536870912)!==0?e===In:!1}function G0(){var e=Et.H;return Et.H=Hu,e===null?Hu:e}function V0(){var e=Et.A;return Et.A=VM,e}function lc(){an=4,ls||(Te&4194048)!==Te&&bn.current!==null||(Br=!0),(us&134217727)===0&&(Js&134217727)===0||We===null||fs(We,Te,hi,!1)}function sd(e,n,a){var r=Le;Le|=2;var c=G0(),h=V0();(We!==e||Te!==n)&&(sc=null,kr(e,n)),n=!1;var x=an;t:do try{if(Be!==0&&xe!==null){var b=xe,P=fi;switch(Be){case 8:ad(),x=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(n=!0);var W=Be;if(Be=0,fi=null,Xr(e,b,P,W),a&&Br){x=0;break t}break;default:W=Be,Be=0,fi=null,Xr(e,b,P,W)}}qM(),x=an;break}catch(it){F0(e,it)}while(!0);return n&&e.shellSuspendCounter++,xa=Hs=null,Le=r,Et.H=c,Et.A=h,xe===null&&(We=null,Te=0,mu()),x}function qM(){for(;xe!==null;)k0(xe)}function WM(e,n){var a=Le;Le|=2;var r=G0(),c=V0();We!==e||Te!==n?(sc=null,ac=V()+500,kr(e,n)):Br=qa(e,n);t:do try{if(Be!==0&&xe!==null){n=xe;var h=fi;e:switch(Be){case 1:Be=0,fi=null,Xr(e,n,h,1);break;case 2:case 9:if(Xg(h)){Be=0,fi=null,X0(n);break}n=function(){Be!==2&&Be!==9||We!==e||(Be=7),ia(e)},h.then(n,n);break t;case 3:Be=7;break t;case 4:Be=5;break t;case 7:Xg(h)?(Be=0,fi=null,X0(n)):(Be=0,fi=null,Xr(e,n,h,7));break;case 5:var x=null;switch(xe.tag){case 26:x=xe.memoizedState;case 5:case 27:var b=xe;if(x?Iv(x):b.stateNode.complete){Be=0,fi=null;var P=b.sibling;if(P!==null)xe=P;else{var W=b.return;W!==null?(xe=W,uc(W)):xe=null}break e}}Be=0,fi=null,Xr(e,n,h,5);break;case 6:Be=0,fi=null,Xr(e,n,h,6);break;case 8:ad(),an=6;break t;default:throw Error(s(462))}}YM();break}catch(it){F0(e,it)}while(!0);return xa=Hs=null,Et.H=r,Et.A=c,Le=a,xe!==null?0:(We=null,Te=0,mu(),an)}function YM(){for(;xe!==null&&!oe();)k0(xe)}function k0(e){var n=s0(e.alternate,e,Aa);e.memoizedProps=e.pendingProps,n===null?uc(e):xe=n}function X0(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=J_(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=J_(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:hh(n);var r=n;r===yn&&(ge?(Su(r),r.tag===5&&r.stateNode!=null&&(Ye=r.stateNode)):(Su(r),ge=!0));default:o0(a,n),n=xe=Lg(n,Aa),n=s0(a,n,Aa)}e.memoizedProps=e.pendingProps,n===null?uc(e):xe=n}function Xr(e,n,a,r){xa=Hs=null,hh(n),Cr=null,tl=0;var c=n.return;try{if(OM(e,c,n,a,Te)){an=1,Gu(e,Mi(a,e.current)),xe=null;return}}catch(h){if(c!==null)throw xe=c,h;an=1,Gu(e,Mi(a,e.current)),xe=null;return}n.flags&32768?(ge||r===1?e=!0:Br||(Te&536870912)!==0?e=!1:(ls=e=!0,(r===2||r===9||r===3||r===6)&&(r=bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),q0(n,e)):uc(n)}function uc(e){var n=e;do{if((n.flags&32768)!==0){q0(n,ls);return}e=n.return;var a=zM(n.alternate,n,Aa);if(a!==null){xe=a;return}if(n=n.sibling,n!==null){xe=n;return}xe=n=e}while(n!==null);an===0&&(an=5)}function q0(e,n){do{var a=FM(e.alternate,e);if(a!==null){a.flags&=32767,xe=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){xe=e;return}xe=e=a}while(e!==null);an=6,xe=null}function W0(e,n,a,r,c,h,x,b,P,W,it,dt){e.cancelPendingCommit=null;do cc();while(Je!==0);if((Le&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===We&&(xe=We=null,Te=0),$s=n,Bi=e,na=a,id=c,I0=r,jM(e,n,a,x,b,P,dt)}}function jM(e,n,a,r,c,h,x){var b=n.lanes|n.childLanes;if(nd=b,b|=Hf,K(e,a,b,r,c,h),Hr=null,(a&335544064)===a?(Gr=MM(e),r=10262):(Gr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,tE(Ut,function(){return ud(),null})):(e.callbackNode=null,e.callbackPriority=0),Ku=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null,c=bt.p,bt.p=2,h=Le,Le|=4;try{HM(e,n,a)}finally{Le=h,bt.p=c,Et.T=r}}Je=1,Ku?Fr=xE(x,e.containerInfo,Gr,rd,od,ZM,ld,ud,KM):(rd(),od(),ld())}function KM(e){if(Je!==0){var n=Bi.onRecoverableError;n(e,{componentStack:null})}}function ZM(){Je===3&&(Je=0,w0($s,Bi),Je=4)}function rd(){if(Je===1){Je=0;var e=Bi,n=$s,a=na,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null;var c=bt.p;bt.p=2;var h=Le;Le|=4;try{hl=Ju=!1,A0(n,e,a),a=Sd;var x=Eg(e.containerInfo),b=a.focusedElem,P=a.selectionRange;if(x!==b&&b&&b.ownerDocument&&Mg(b.ownerDocument.documentElement,b)){if(P!==null&&If(b)){var W=P.start,it=P.end;if(it===void 0&&(it=W),"selectionStart"in b)b.selectionStart=W,b.selectionEnd=Math.min(it,b.value.length);else{var dt=b.ownerDocument||document,k=dt&&dt.defaultView||window;if(k.getSelection){var et=k.getSelection(),At=b.textContent.length,Vt=Math.min(P.start,At),ue=P.end===void 0?Vt:Math.min(P.end,At);!et.extend&&Vt>ue&&(x=ue,ue=Vt,Vt=x);var q=Sg(b,Vt),G=Sg(b,ue);if(q&&G&&(et.rangeCount!==1||et.anchorNode!==q.node||et.anchorOffset!==q.offset||et.focusNode!==G.node||et.focusOffset!==G.offset)){var tt=dt.createRange();tt.setStart(q.node,q.offset),et.removeAllRanges(),Vt>ue?(et.addRange(tt),et.extend(G.node,G.offset)):(tt.setEnd(G.node,G.offset),et.addRange(tt))}}}}for(dt=[],et=b;et=et.parentNode;)et.nodeType===1&&dt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<dt.length;b++){var ht=dt[b];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}Jr=!!xd,Sd=xd=null}finally{Le=h,bt.p=c,Et.T=r}}e.current=n,Je=2}}function od(){if(Je===2){Je=0;var e=Bi,n=$s,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Et.T,Et.T=null;var r=bt.p;bt.p=2;var c=Le;Le|=4;try{x0(e,n.alternate,n)}finally{Le=c,bt.p=r,Et.T=a}}Je=3}}function ld(){if(Je===4||Je===3){Je=0;var e=Fr;Fr=null,Ve();var n=Bi,a=$s,r=na,c=I0,h=(r&335544064)===r?10262:10256;if((a.subtreeFlags&h)!==0||(a.flags&h)!==0?Je=5:(Je=0,$s=Bi=null,Y0(n,n.pendingLanes)),h=n.pendingLanes,h===0&&(cs=null),Lt(r),a=a.stateNode,Ke&&typeof Ke.onCommitFiberRoot=="function")try{Ke.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Et.T,h=bt.p,bt.p=2,Et.T=null;try{for(var x=n.onRecoverableError,b=0;b<c.length;b++){var P=c[b];x(P.value,{componentStack:P.stack})}}finally{Et.T=a,bt.p=h}}if(c=Hr,x=Gr,Gr=null,c!==null&&(Hr=null,x===null&&(x=[]),e!==null))for(P=0;P<c.length;P++)a=(0,c[P])(x),a!==void 0&&e.finished.finally(a);(na&3)!==0&&cc(),ia(n),h=n.pendingLanes,(r&261930)!==0&&(h&42)!==0?n===rc?gl++:(gl=0,rc=n):(gl=0,rc=null),_l(0)}}function Y0(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Qo(n)))}function cc(){return Fr!==null&&(Fr.skipTransition(),Fr=null),rd(),od(),ld(),ud()}function ud(){if(Je!==5)return!1;var e=Bi,n=nd;nd=0;var a=Lt(na),r=Et.T,c=bt.p;try{bt.p=32>a?32:a,Et.T=null,a=id,id=null;var h=Bi,x=na;if(Je=0,$s=Bi=null,na=0,(Le&6)!==0)throw Error(s(331));var b=Le;if(Le|=4,U0(h.current),C0(h,h.current,x,a),Le=b,_l(0,!1),Ke&&typeof Ke.onPostCommitFiberRoot=="function")try{Ke.onPostCommitFiberRoot(Ae,h)}catch{}return!0}finally{bt.p=c,Et.T=r,Y0(e,n)}}function j0(e,n,a){n=Mi(a,n),n=Ah(e.stateNode,n,2),e=ns(e,n,2),e!==null&&(w(e,2),ia(e))}function ze(e,n,a){if(e.tag===3)j0(e,e,a);else for(;n!==null;){if(n.tag===3){j0(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(cs===null||!cs.has(r))){e=Mi(a,e),a=X_(2),r=ns(n,a,2),r!==null&&(q_(a,r,n,e),w(r,2),ia(r));break}}n=n.return}}function cd(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new kM;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(td=!0,c.add(a),e=QM.bind(null,e,n,a),n.then(e,e))}function QM(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,We===e&&(Te&a)===a&&((an===4||an===3&&(Te&62914560)===Te&&300>V()-ic)&&(Le&2)===0?kr(e,0):nc|=a,zr===Te&&(zr=0)),ia(e)}function K0(e,n){n===0&&(n=iu()),e=Bs(e,n),e!==null&&(w(e,n),ia(e))}function JM(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),K0(e,a)}function $M(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),K0(e,a)}function tE(e,n){return Ht(e,n)}var qr=null,Wr=null,fd=!1,fc=!1,hd=!1,hs=0;function ia(e){e!==Wr&&e.next===null&&(Wr===null?qr=Wr=e:Wr=Wr.next=e),fc=!0,fd||(fd=!0,nE())}function _l(e,n){if(!hd&&fc){hd=!0;do for(var a=!1,r=qr;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var h=0;else{var x=r.suspendedLanes,b=r.pingedLanes;h=(1<<31-Un(42|e)+1)-1,h&=c&~(x&~b),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(a=!0,$0(r,h))}else h=Te,h=da(r,r===We?h:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(h&3)===0||qa(r,h)||(a=!0,$0(r,h));r=r.next}while(a);hd=!1}}function eE(){Z0()}function Z0(){fc=fd=!1;var e=0;hs!==0&&dE()&&(e=hs);for(var n=V(),a=null,r=qr;r!==null;){var c=r.next,h=Q0(r,n);h===0?(r.next=null,a===null?qr=c:a.next=c,c===null&&(Wr=a)):(a=r,(e!==0||(h&3)!==0)&&(fc=!0)),r=c}Je!==0&&Je!==5||_l(e),hs!==0&&(hs=0)}function Q0(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var x=31-Un(h),b=1<<x,P=c[x];P===-1?((b&a)===0||(b&r)!==0)&&(c[x]=_f(b,n)):P<=n&&(e.expiredLanes|=b),h&=~b}if(n=We,a=Te,a=da(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Be===2||Be===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&_e(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||qa(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&_e(r),Lt(a)){case 2:case 8:a=vt;break;case 32:a=Ut;break;case 268435456:a=se;break;default:a=Ut}return r=J0.bind(null,e),a=Ht(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&_e(r),e.callbackPriority=2,e.callbackNode=null,2}function J0(e,n){if(Je!==0&&Je!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(cc()&&e.callbackNode!==a)return null;var r=Te;return r=da(e,e===We?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(B0(e,r,n),Q0(e,V()),e.callbackNode!=null&&e.callbackNode===a?J0.bind(null,e):null)}function $0(e,n){if(cc())return null;B0(e,n,!0)}function nE(){mE(function(){(Le&6)!==0?Ht(ut,eE):Z0()})}function dd(){if(hs===0){var e=ks;e===0&&(e=Ls,Ls<<=1,(Ls&261888)===0&&(Ls=256)),hs=e}return hs}function tv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ou(e)}function iE(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var h=tv((c[It]||null).action),x=r.submitter;x&&(n=(n=x[It]||null)?tv(n.formAction):x.getAttribute("formAction"),n!==null&&(h=n,x=null));var b=new fu("action","action",null,r,c);e.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(hs!==0){var P=new FormData(c,x);Sh(a,{pending:!0,data:P,method:c.method,action:h},null,P)}}else typeof h=="function"&&(b.preventDefault(),P=new FormData(c,x),Sh(a,{pending:!0,data:P,method:c.method,action:h},h,P))},currentTarget:c}]})}}for(var pd=0;pd<Ff.length;pd++){var md=Ff[pd],aE=md.toLowerCase(),sE=md[0].toUpperCase()+md.slice(1);Li(aE,"on"+sE)}Li(Ag,"onAnimationEnd"),Li(Rg,"onAnimationIteration"),Li(wg,"onAnimationStart"),Li("dblclick","onDoubleClick"),Li("focusin","onFocus"),Li("focusout","onBlur"),Li(pM,"onTransitionRun"),Li(mM,"onTransitionStart"),Li(gM,"onTransitionCancel"),Li(Cg,"onTransitionEnd"),Hn("onMouseEnter",["mouseout","mouseover"]),Hn("onMouseLeave",["mouseout","mouseover"]),Hn("onPointerEnter",["pointerout","pointerover"]),Hn("onPointerLeave",["pointerout","pointerover"]),On("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),On("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),On("onBeforeInput",["compositionend","keypress","textInput","paste"]),On("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),On("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),On("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(vl));function ev(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;t:{var h=void 0;if(n)for(var x=r.length-1;0<=x;x--){var b=r[x],P=b.instance,W=b.currentTarget;if(b=b.listener,P!==h&&c.isPropagationStopped())break t;h=b,c.currentTarget=W;try{h(c)}catch(it){pu(it)}c.currentTarget=null,h=P}else for(x=0;x<r.length;x++){if(b=r[x],P=b.instance,W=b.currentTarget,b=b.listener,P!==h&&c.isPropagationStopped())break t;h=b,c.currentTarget=W;try{h(c)}catch(it){pu(it)}c.currentTarget=null,h=P}}}}function Se(e,n){var a=n[Pe];a===void 0&&(a=n[Pe]=new Set);var r=e+"__bubble";a.has(r)||(nv(n,e,2,!1),a.add(r))}function gd(e,n,a){var r=0;n&&(r|=4),nv(a,e,r,n)}var hc="_reactListening"+Math.random().toString(36).slice(2);function _d(e){if(!e[hc]){e[hc]=!0,Wa.forEach(function(a){a!=="selectionchange"&&(rE.has(a)||gd(a,!1,e),gd(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[hc]||(n[hc]=!0,gd("selectionchange",!1,n))}}function nv(e,n,a,r){switch(qv(n)){case 2:var c=JE;break;case 8:c=$E;break;default:c=Bd}a=c.bind(null,n,a,e),c=void 0,!bf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function vd(e,n,a,r,c){var h=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var b=r.stateNode.containerInfo;if(b===c)break;if(x===4)for(x=r.return;x!==null;){var P=x.tag;if((P===3||P===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;b!==null;){if(x=hn(b),x===null)return;if(P=x.tag,P===5||P===6||P===26||P===27){r=h=x;continue t}b=b.parentNode}}r=r.return}ng(function(){var W=h,it=Ef(a),dt=[];t:{var k=Dg.get(e);if(k!==void 0){var et=fu,At=e;switch(e){case"keypress":if(uu(a)===0)break t;case"keydown":case"keyup":et=XS;break;case"focusin":At="focus",et=Cf;break;case"focusout":At="blur",et=Cf;break;case"beforeblur":case"afterblur":et=Cf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=sg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=US;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=KS;break;case Ag:case Rg:case wg:et=IS;break;case Cg:et=QS;break;case"scroll":case"scrollend":et=DS;break;case"wheel":et=$S;break;case"copy":case"cut":case"paste":et=BS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=og;break;case"submit":et=YS;break;case"toggle":case"beforetoggle":et=eM}var Vt=(n&4)!==0,ue=!Vt&&(e==="scroll"||e==="scrollend"),q=Vt?k!==null?k+"Capture":null:k;Vt=[];for(var G=W,tt;G!==null;){var ht=G;if(tt=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||tt===null||q===null||(ht=Ho(G,q),ht!=null&&Vt.push(yl(G,ht,tt))),ue)break;G=G.return}0<Vt.length&&(k=new et(k,At,null,a,it),dt.push({event:k,listeners:Vt}))}}if((n&7)===0){t:{if(et=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",et&&a!==Mf&&(At=a.relatedTarget||a.fromElement)&&(hn(At)||At[me]))break t;(k||et)&&(At=it.window===it?it:(et=it.ownerDocument)?et.defaultView||et.parentWindow:window,k?(et=a.relatedTarget||a.toElement,k=W,et=et?hn(et):null,et!==null&&(ue=u(et),Vt=et.tag,et!==ue||Vt!==5&&Vt!==27&&Vt!==6)&&(et=null)):(k=null,et=W),k!==et&&(Vt=sg,ht="onMouseLeave",q="onMouseEnter",G="mouse",(e==="pointerout"||e==="pointerover")&&(Vt=og,ht="onPointerLeave",q="onPointerEnter",G="pointer"),ue=k==null?At:dn(k),tt=et==null?At:dn(et),At=new Vt(ht,G+"leave",k,a,it),At.target=ue,At.relatedTarget=tt,ht=null,hn(it)===W&&(Vt=new Vt(q,G+"enter",et,a,it),Vt.target=tt,Vt.relatedTarget=ue,ht=Vt),ue=ht,Vt=k&&et?B(k,et,oE):null,k!==null&&iv(dt,At,k,Vt,!1),et!==null&&ue!==null&&iv(dt,ue,et,Vt,!0)))}t:{if(k=W?dn(W):window,et=k.nodeName&&k.nodeName.toLowerCase(),et==="select"||et==="input"&&k.type==="file")var Ft=mg;else if(dg(k))if(gg)Ft=fM;else{Ft=uM;var be=lM}else et=k.nodeName,!et||et.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?W&&Sf(W.elementType)&&(Ft=mg):Ft=cM;if(Ft&&(Ft=Ft(e,W))){pg(dt,Ft,a,it);break t}be&&be(e,k,W)}switch(be=W?dn(W):window,e){case"focusin":(dg(be)||be.contentEditable==="true")&&(xr=be,Pf=W,jo=null);break;case"focusout":jo=Pf=xr=null;break;case"mousedown":Bf=!0;break;case"contextmenu":case"mouseup":case"dragend":Bf=!1,Tg(dt,a,it);break;case"selectionchange":if(dM)break;case"keydown":case"keyup":Tg(dt,a,it)}var jt;if(Nf)t:{switch(e){case"compositionstart":var $t="onCompositionStart";break t;case"compositionend":$t="onCompositionEnd";break t;case"compositionupdate":$t="onCompositionUpdate";break t}$t=void 0}else yr?fg(e,a)&&($t="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&($t="onCompositionStart");$t&&(lg&&a.locale!=="ko"&&(yr||$t!=="onCompositionStart"?$t==="onCompositionEnd"&&yr&&(jt=ig()):(Ya=it,Af="value"in Ya?Ya.value:Ya.textContent,yr=!0)),be=dc(W,$t),0<be.length&&($t=new rg($t,e,null,a,it),dt.push({event:$t,listeners:be}),jt?$t.data=jt:(jt=hg(a),jt!==null&&($t.data=jt)))),(jt=iM?aM(e,a):sM(e,a))&&($t=dc(W,"onBeforeInput"),0<$t.length&&(be=new rg("onBeforeInput","beforeinput",null,a,it),dt.push({event:be,listeners:$t}),be.data=jt)),iE(dt,e,W,a,it)}ev(dt,n)})}function yl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function dc(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,h=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||h===null||(c=Ho(e,a),c!=null&&r.unshift(yl(e,c,h)),c=Ho(e,n),c!=null&&r.push(yl(e,c,h))),e.tag===3)return r;e=e.return}return[]}function oE(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function iv(e,n,a,r,c){for(var h=n._reactName,x=[];a!==null&&a!==r;){var b=a,P=b.alternate,W=b.stateNode;if(b=b.tag,P!==null&&P===r)break;b!==5&&b!==26&&b!==27||W===null||(P=W,c?(W=Ho(a,h),W!=null&&x.unshift(yl(a,W,P))):c||(W=Ho(a,h),W!=null&&x.push(yl(a,W,P)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var lE=/\r\n?/g,uE=/\u0000|\uFFFD/g;function av(e){return(typeof e=="string"?e:""+e).replace(lE,`
`).replace(uE,"")}function sv(e,n){return n=av(n),av(e)===n}function Fe(e,n,a,r,c,h){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||gr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&gr(e,""+r);else return;break;case"className":ru(e,"class",r);break;case"tabIndex":ru(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":ru(e,a,r);break;case"style":tg(e,r,h);return;case"data":if(n!=="object"){ru(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=ou(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(a==="formAction"?(n!=="input"&&Fe(e,n,"name",c.name,c,null),Fe(e,n,"formEncType",c.formEncType,c,null),Fe(e,n,"formMethod",c.formMethod,c,null),Fe(e,n,"formTarget",c.formTarget,c,null)):(Fe(e,n,"encType",c.encType,c,null),Fe(e,n,"method",c.method,c,null),Fe(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=ou(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Yi);return;case"onScroll":r!=null&&Se("scroll",e);return;case"onScrollEnd":r!=null&&Se("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(h!=null?h.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=ou(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Se("beforetoggle",e),Se("toggle",e),su(e,"popover",r);break;case"xlinkActuate":pa(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":pa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":pa(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":pa(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":pa(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":pa(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":pa(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":pa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":pa(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":su(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=wS.get(a)||a,su(e,a,r);else return}Ne=!0}function yd(e,n,a,r,c,h){switch(a){case"style":tg(e,r,h);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(h!=null?h.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")gr(e,r);else if(typeof r=="number"||typeof r=="bigint")gr(e,""+r);else return;break;case"onScroll":r!=null&&Se("scroll",e);return;case"onScrollEnd":r!=null&&Se("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Yi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Fn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),h=a.slice(2,c?a.length-7:void 0),n=e[It]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(h,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(h,r,c);break t}Ne=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):su(e,a,r)}return}Ne=!0}function wn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",e),Se("load",e);var r=!1,c=!1,h;for(h in a)if(a.hasOwnProperty(h)){var x=a[h];if(x!=null)switch(h){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(e,n,h,x,a,null)}}c&&Fe(e,n,"srcSet",a.srcSet,a,null),r&&Fe(e,n,"src",a.src,a,null);return;case"input":Se("invalid",e);var b=h=x=c=null,P=null,W=null;for(r in a)if(a.hasOwnProperty(r)){var it=a[r];if(it!=null)switch(r){case"name":c=it;break;case"type":x=it;break;case"checked":P=it;break;case"defaultChecked":W=it;break;case"value":h=it;break;case"defaultValue":b=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:Fe(e,n,r,it,a,null)}}Zm(e,h,b,P,W,x,c,!1);return;case"select":Se("invalid",e),r=x=h=null;for(c in a)if(a.hasOwnProperty(c)&&(b=a[c],b!=null))switch(c){case"value":h=b;break;case"defaultValue":x=b;break;case"multiple":r=b;default:Fe(e,n,c,b,a,null)}n=h,a=x,e.multiple=!!r,n!=null?mr(e,!!r,n,!1):a!=null&&mr(e,!!r,a,!0);return;case"textarea":Se("invalid",e),h=c=r=null;for(x in a)if(a.hasOwnProperty(x)&&(b=a[x],b!=null))switch(x){case"value":r=b;break;case"defaultValue":c=b;break;case"children":h=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Fe(e,n,x,b,a,null)}Jm(e,r,c,h);return;case"option":for(P in a)if(a.hasOwnProperty(P)&&(r=a[P],r!=null))switch(P){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Fe(e,n,P,r,a,null)}return;case"dialog":Se("beforetoggle",e),Se("toggle",e),Se("cancel",e),Se("close",e);break;case"iframe":case"object":Se("load",e);break;case"video":case"audio":for(r=0;r<vl.length;r++)Se(vl[r],e);break;case"image":Se("error",e),Se("load",e);break;case"details":Se("toggle",e);break;case"embed":case"source":case"link":Se("error",e),Se("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in a)if(a.hasOwnProperty(W)&&(r=a[W],r!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(e,n,W,r,a,null)}return;default:if(Sf(n)){for(it in a)a.hasOwnProperty(it)&&(r=a[it],r!==void 0&&yd(e,n,it,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&Fe(e,n,b,r,a,null))}var cE={};function fE(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,h=null,x=null,b=null,P=null,W=null,it=null;for(et in a){var dt=a[et];if(a.hasOwnProperty(et)&&dt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":P=dt;default:r.hasOwnProperty(et)||Fe(e,n,et,null,r,dt)}}for(var k in r){var et=r[k];if(dt=a[k],r.hasOwnProperty(k)&&(et!=null||dt!=null))switch(k){case"type":et!==dt&&(Ne=!0),h=et;break;case"name":et!==dt&&(Ne=!0),c=et;break;case"checked":et!==dt&&(Ne=!0),W=et;break;case"defaultChecked":et!==dt&&(Ne=!0),it=et;break;case"value":et!==dt&&(Ne=!0),x=et;break;case"defaultValue":et!==dt&&(Ne=!0),b=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,n));break;default:et!==dt&&Fe(e,n,k,et,r,dt)}}yf(e,x,b,P,W,it,h,c);return;case"select":et=x=b=k=null;for(h in a)if(P=a[h],a.hasOwnProperty(h)&&P!=null)switch(h){case"value":break;case"multiple":et=P;default:r.hasOwnProperty(h)||Fe(e,n,h,null,r,P)}for(c in r)if(h=r[c],P=a[c],r.hasOwnProperty(c)&&(h!=null||P!=null))switch(c){case"value":h!==P&&(Ne=!0),k=h;break;case"defaultValue":h!==P&&(Ne=!0),b=h;break;case"multiple":h!==P&&(Ne=!0),x=h;default:h!==P&&Fe(e,n,c,h,r,P)}n=b,a=x,r=et,k!=null?mr(e,!!a,k,!1):!!r!=!!a&&(n!=null?mr(e,!!a,n,!0):mr(e,!!a,a?[]:"",!1));return;case"textarea":et=k=null;for(b in a)if(c=a[b],a.hasOwnProperty(b)&&c!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Fe(e,n,b,null,r,c)}for(x in r)if(c=r[x],h=a[x],r.hasOwnProperty(x)&&(c!=null||h!=null))switch(x){case"value":c!==h&&(Ne=!0),k=c;break;case"defaultValue":c!==h&&(Ne=!0),et=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==h&&Fe(e,n,x,c,r,h)}Qm(e,k,et);return;case"option":for(var At in a)if(k=a[At],a.hasOwnProperty(At)&&k!=null&&!r.hasOwnProperty(At))switch(At){case"selected":e.selected=!1;break;default:Fe(e,n,At,null,r,k)}for(P in r)if(k=r[P],et=a[P],r.hasOwnProperty(P)&&k!==et&&(k!=null||et!=null))switch(P){case"selected":k!==et&&(Ne=!0),e.selected=k&&typeof k!="function"&&typeof k!="symbol";break;default:Fe(e,n,P,k,r,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Vt in a)k=a[Vt],a.hasOwnProperty(Vt)&&k!=null&&!r.hasOwnProperty(Vt)&&Fe(e,n,Vt,null,r,k);for(W in r)if(k=r[W],et=a[W],r.hasOwnProperty(W)&&k!==et&&(k!=null||et!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(s(137,n));break;default:Fe(e,n,W,k,r,et)}return;default:if(Sf(n)){for(var ue in a)k=a[ue],a.hasOwnProperty(ue)&&k!==void 0&&!r.hasOwnProperty(ue)&&yd(e,n,ue,void 0,r,k);for(it in r)k=r[it],et=a[it],!r.hasOwnProperty(it)||k===et||k===void 0&&et===void 0||yd(e,n,it,k,r,et);return}}for(var q in a)k=a[q],a.hasOwnProperty(q)&&k!=null&&!r.hasOwnProperty(q)&&Fe(e,n,q,null,r,k);for(dt in r)k=r[dt],et=a[dt],!r.hasOwnProperty(dt)||k===et||k==null&&et==null||Fe(e,n,dt,k,r,et)}function rv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hE(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],h=c.transferSize,x=c.initiatorType,b=c.duration;if(h&&b&&rv(x)){for(x=0,b=c.responseEnd,r+=1;r<a.length;r++){var P=a[r],W=P.startTime;if(W>b)break;var it=P.transferSize,dt=P.initiatorType;it&&rv(dt)&&(P=P.responseEnd,x+=it*(P<b?1:(b-W)/(P-W)))}if(--r,n+=8*(h+x)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var xd=null,Sd=null;function xl(e){return e.nodeType===9?e:e.ownerDocument}function ov(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function lv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function uv(e,n,a,r){return a=xl(a).createElement(e),a[Yt]=r,a[It]=n,wn(a,e,n),re(a),a}function Md(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Ed=null;function dE(){var e=window.event;return e&&e.type==="popstate"?e===Ed?!1:(Ed=e,!0):(Ed=null,!1)}var Td=typeof setTimeout=="function"?setTimeout:void 0,pE=typeof clearTimeout=="function"?clearTimeout:void 0,cv=typeof Promise=="function"?Promise:void 0,fv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Td,mE=typeof queueMicrotask=="function"?queueMicrotask:typeof cv<"u"?function(e){return cv.resolve(null).then(e).catch(gE)}:Td;function gE(e){setTimeout(function(){throw e})}function ds(e){return e==="head"}function hv(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),$r(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Ud(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Ud(a);for(var h=a.firstChild;h;){var x=h.nextSibling,b=h.nodeName;h[kt]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&h.rel.toLowerCase()==="stylesheet"||a.removeChild(h),h=x}}else a==="body"&&Ud(e.ownerDocument.body);a=c}while(a);$r(n)}function dv(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function pv(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var h=n[c];0<h.width&&0<h.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function mv(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function _E(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function bd(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return _E(n,a,e)}function vE(e){return e.documentElement.clientHeight}function yE(e){this.addEventListener("load",e),this.addEventListener("error",e)}function xE(e,n,a,r,c,h,x,b,P){var W=n.nodeType===9?n:n.ownerDocument;try{var it=W.startViewTransition({update:function(){var k=W.defaultView,et=k.navigation&&k.navigation.transition,At=W.fonts.status;r();var Vt=[];if(At==="loaded"&&(vE(W),W.fonts.status==="loading"&&Vt.push(W.fonts.ready)),At=Vt.length,e!==null)for(var ue=e.suspenseyImages,q=0,G=0;G<ue.length;G++){var tt=ue[G];if(!tt.complete){var ht=tt.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<k.innerHeight&&ht.left<k.innerWidth){if(q+=Pv(tt),q>gc){Vt.length=At;break}tt=new Promise(yE.bind(tt)),Vt.push(tt)}}}if(0<Vt.length)return k=Promise.race([Promise.all(Vt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(c,c),(et?Promise.allSettled([et.finished,k]):k).then(h,h);if(c(),et)return et.finished.then(h,h);h()},types:a});W.__reactViewTransition=it;var dt=[];return it.ready.then(function(){for(var k=W.documentElement.getAnimations({subtree:!0}),et=0;et<k.length;et++){var At=k[et],Vt=At.effect,ue=Vt.pseudoElement;if(ue!=null&&ue.startsWith("::view-transition")){dt.push(At),At=Vt.getKeyframes();for(var q=ue=void 0,G=!0,tt=0;tt<At.length;tt++){var ht=At[tt],Ft=ht.width;if(ue===void 0)ue=Ft;else if(ue!==Ft){G=!1;break}if(Ft=ht.height,q===void 0)q=Ft;else if(q!==Ft){G=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}G&&ue!==void 0&&q!==void 0&&(Vt.setKeyframes(At),G=getComputedStyle(Vt.target,Vt.pseudoElement),G.width!==ue||G.height!==q)&&(G=At[0],G.width=ue,G.height=q,G=At[At.length-1],G.width=ue,G.height=q,Vt.setKeyframes(At))}}x()},function(k){W.__reactViewTransition===it&&(W.__reactViewTransition=null);try{if(typeof k=="object"&&k!==null)switch(k.name){case"InvalidStateError":(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null)}k!==null&&P(k)}finally{r(),c(),x()}}),it.finished.finally(function(){for(var k=0;k<dt.length;k++)dt[k].cancel();W.__reactViewTransition===it&&(W.__reactViewTransition=null),b()}),it}catch{return r(),c(),x(),null}}function tr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}tr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},tr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var h=a[c].effect;h!==null&&h.target===e&&h.pseudoElement===n&&r.push(a[c])}return r},tr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function gv(e){return{name:e,group:new tr("group",e),imagePair:new tr("image-pair",e),old:new tr("old",e),new:new tr("new",e)}}function pi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}pi.prototype.addEventListener=function(e,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var h=this._eventListeners;if(vv(h,e,n,a)===-1){var x=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(P){x.removeEventListener(e,n,a),typeof n=="function"?n.call(this,P):n.handleEvent(P)}),r!==null&&(c=x.removeEventListener.bind(x,e,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Yr(a),h.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:c}),g(this._fragmentFiber.child,!1,SE,e,b,r)}this._eventListeners=h}};function SE(e,n,a,r){return M(e).addEventListener(n,a,r),!1}pi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=vv(r,e,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var h=c.cleanup;c=Yr(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,ME,e,a,c),r.splice(n,1),h!==null&&h()}};function ME(e,n,a,r){return M(e).removeEventListener(n,a,r),!1}function Yr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function _v(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function vv(e,n,a,r){if(e.length===0)return-1;r=_v(r);for(var c=0;c<e.length;c++){var h=e[c];if(h.type===n&&h.listener===a&&_v(h.optionsOrUseCapture)===r)return c}return-1}pi.prototype.dispatchEvent=function(e){var n=v(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var h=a[c];r.addEventListener(h.type,h.attachedListener,Yr(h.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(c=0;c<a.length;c++)h=a[c],r.removeEventListener(h.type,h.attachedListener,Yr(h.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},pi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,yv,e,void 0,void 0)};function yv(e,n){return e.tag===6?!1:(e=M(e),OE(e,n))}pi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,Ad,n,void 0,void 0);for(var a=n.length-1;0<=a&&!yv(n[a],e);a--);};function Ad(e,n){return n.push(e),!1}pi.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=M(e),e=xl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,EE,e,void 0,void 0))};function EE(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}pi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,TE,e,void 0,void 0)};function TE(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}pi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,bE,e,void 0,void 0);for(var a=n=0;a<zi.length;a++){var r=zi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):zi[n++]=r}zi.length=n}};function bE(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var zi=[],Rd=!1;function AE(e,n,a){zi.push({fragmentInstance:e,observer:n,instance:a}),Rd||(Rd=!0,IE(function(){Rd=!1;var r=zi;zi=[];for(var c=0;c<r.length;c++){var h=r[c];h.observer.unobserve(h.instance)}}))}pi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,RE,e,void 0,void 0),e};function RE(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}pi.prototype.getRootNode=function(e){var n=v(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},pi.prototype.compareDocumentPosition=function(e){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,Ad,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var h=S(this._fragmentFiber)?n.parentElement:r;if(h==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=h.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,h=h.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(e),b=c.compareDocumentPosition(e),P=x&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&h&&x&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||h&&c===e||P||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!h&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||wE(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function wE(e,n,a,r,c){var h=hn(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!h)t:{for(;h!==null;){if(h.tag===7&&(h===n||h.alternate===n)){a=!0;break t}h=h.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(h===null)return h=c.ownerDocument,c===h||c===h.documentElement||c===h.body;t:{for(h=n,n=v(n);h!==null;){if(!(h.tag!==5&&h.tag!==3&&h.tag!==27||h!==n&&h.alternate!==n)){h=!0;break t}h=h.return}h=!1}return h}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!h)&&!(n=h===a)&&(n=B(a,h,F),n===null?n=!1:(g(n,!0,O,h,a),h=y,y=null,n=h!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!h)&&!(n=h===r)&&(n=B(r,h,F),n===null?n=!1:(g(n,!0,C,h,r),h=y,U=y=null,n=h!==null)),n):!1}function xv(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}pi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,Ad,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=M(r),xv(e,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),xv(c,a)):M(c).scrollIntoView(e),r+=a?-1:1}};function CE(e,n){return e=M(e),Sv(e,n),!1}function Sv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Mv(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.addEventListener(c.type,c.attachedListener,Yr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(h){for(var x=0,b=0;b<zi.length;b++){var P=zi[b];(P.fragmentInstance!==n||P.observer!==h||P.instance!==e)&&(zi[x++]=P)}zi.length=x,h.observe(e)}),Sv(e,n))}function DE(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.removeEventListener(c.type,c.attachedListener,Yr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(h){typeof h.rootMargin=="string"?AE(n,h,e):h.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function wd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":wd(a),Re(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function NE(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[kt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var h=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=Ri(e.nextSibling),e===null)break}return null}function UE(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ri(e.nextSibling),e===null))return null;return e}function Ev(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ri(e.nextSibling),e===null))return null;return e}function Cd(e){return e.data==="$?"||e.data==="$~"}function Dd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function LE(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Ri(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Nd=null;function Tv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ri(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function bv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function OE(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function IE(e){fv(function(){fv(function(n){return e(n)})})}function Av(e,n,a){switch(n=xl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Rv(e,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Fe(e,n,r,null,cE,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Yi&&(e.onclick=null),Re(e)}function Ud(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Re(e)}var wi=new Map,wv=new Set;function Sl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ra=bt.d;bt.d={f:PE,r:BE,D:zE,C:FE,L:HE,m:GE,X:kE,S:VE,M:XE};function PE(){var e=Ra.f(),n=oc();return e||n}function BE(e){var n=si(e);n!==null&&n.tag===5&&n.type==="form"?D_(n):Ra.r(e)}var jr=typeof document>"u"?null:document;function Cv(e,n,a){var r=jr;if(r&&typeof n=="string"&&n){var c=xi(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),wv.has(c)||(wv.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),wn(n,"link",e),re(n),r.head.appendChild(n)))}}function zE(e){Ra.D(e),Cv("dns-prefetch",e,null)}function FE(e,n){Ra.C(e,n),Cv("preconnect",e,n)}function HE(e,n,a){Ra.L(e,n,a);var r=jr;if(r&&e&&n){var c='link[rel="preload"][as="'+xi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+xi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+xi(a.imageSizes)+'"]')):c+='[href="'+xi(e)+'"]';var h=c;switch(n){case"style":h=Kr(e);break;case"script":h=Zr(e)}if(!(wi.has(h)||(e=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),wi.set(h,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(Ml(h))||n==="script"&&r.querySelector(El(h))))){var x=r.createElement("link");wn(x,"link",e),n==="style"&&(x[Zn]=!0,x.onload=x.onerror=function(){ri(x)}),re(x),r.head.appendChild(x)}}}function GE(e,n){Ra.m(e,n);var a=jr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+xi(r)+'"][href="'+xi(e)+'"]',h=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Zr(e)}if(!wi.has(h)&&(e=L({rel:"modulepreload",href:e},n),wi.set(h,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(El(h)))return}r=a.createElement("link"),wn(r,"link",e),re(r),a.head.appendChild(r)}}}function VE(e,n,a){Ra.S(e,n,a);var r=jr;if(r&&e){var c=yi(r).hoistableStyles,h=Kr(e);n=n||"default";var x=c.get(h);if(!x){var b={loading:0,preload:null};if(x=r.querySelector(Ml(h)))b.loading=5;else{e=L({rel:"stylesheet",href:e,"data-precedence":n},a),(a=wi.get(h))&&Ld(e,a);var P=x=r.createElement("link");re(P),wn(P,"link",e),P._p=new Promise(function(W,it){P.onload=W,P.onerror=it}),P.addEventListener("load",function(){b.loading|=1}),P.addEventListener("error",function(){b.loading|=2}),b.loading|=4,pc(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:b},c.set(h,x)}}}function kE(e,n){Ra.X(e,n);var a=jr;if(a&&e){var r=yi(a).hoistableScripts,c=Zr(e),h=r.get(c);h||(h=a.querySelector(El(c)),h||(e=L({src:e,async:!0},n),(n=wi.get(c))&&Od(e,n),h=a.createElement("script"),re(h),wn(h,"link",e),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},r.set(c,h))}}function XE(e,n){Ra.M(e,n);var a=jr;if(a&&e){var r=yi(a).hoistableScripts,c=Zr(e),h=r.get(c);h||(h=a.querySelector(El(c)),h||(e=L({src:e,async:!0,type:"module"},n),(n=wi.get(c))&&Od(e,n),h=a.createElement("script"),re(h),wn(h,"link",e),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},r.set(c,h))}}function Dv(e,n,a,r){var c=(c=I.current)?Sl(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Kr(a.href),n=yi(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Kr(a.href);var h=yi(c).hoistableStyles,x=h.get(e);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,x),(h=c.querySelector(Ml(e)))?h._p||(x.instance=h,x.state.loading=5):(h=wi.get(e),h||(h={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},wi.set(e,h)),qE(c,e,h,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Zr(a),n=yi(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Kr(e){return'href="'+xi(e)+'"'}function Ml(e){return'link[rel="stylesheet"]['+e+"]"}function Nv(e){return L({},e,{"data-precedence":e.precedence,precedence:null})}function qE(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Zn]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[Zn]=!0,n.onload=n.onerror=ri.bind(null,n),wn(n,"link",a),re(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Zr(e){return'[src="'+xi(e)+'"]'}function El(e){return"script[async]"+e}function Uv(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+xi(a.href)+'"]');if(r)return n.instance=r,re(r),r;var c=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),re(r),wn(r,"style",c),pc(r,a.precedence,e),n.instance=r;case"stylesheet":c=Kr(a.href);var h=e.querySelector(Ml(c));if(h)return n.state.loading|=4,n.instance=h,re(h),h;r=Nv(a),(c=wi.get(c))&&Ld(r,c),h=(e.ownerDocument||e).createElement("link"),re(h);var x=h;return x._p=new Promise(function(b,P){x.onload=b,x.onerror=P}),wn(h,"link",r),n.state.loading|=4,pc(h,a.precedence,e),n.instance=h;case"script":return h=Zr(a.src),(c=e.querySelector(El(h)))?(n.instance=c,re(c),c):(r=a,(c=wi.get(h))&&(r=L({},a),Od(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),re(c),wn(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,pc(r,a.precedence,e));return n.instance}function pc(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,h=c,x=0;x<r.length;x++){var b=r[x];if(b.dataset.precedence===n)h=b;else if(h!==c)break}h?h.parentNode.insertBefore(e,h.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Ld(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Od(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var mc=null;function Lv(e,n,a){if(mc===null){var r=new Map,c=mc=new Map;c.set(a,r)}else c=mc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var h=a[c];if(!(h[kt]||h[Yt]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var x=h.getAttribute(n)||"";x=e+x;var b=r.get(x);b?b.push(h):r.set(x,[h])}}return r}function Id(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function WE(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Ov(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Iv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Pv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Bv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Pv(n),e.suspenseyImages.push(n)),e=KE.bind(e),n.decode().then(e,e))}function YE(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Kr(r.href),h=n.querySelector(Ml(c));if(h){n=h._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Tl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=h,re(h);return}h=n.ownerDocument||n,r=Nv(r),(c=wi.get(c))&&Ld(r,c),h=h.createElement("link"),re(h);var x=h;x._p=new Promise(function(b,P){x.onload=b,x.onerror=P}),wn(h,"link",r),a.instance=h}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Tl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var gc=0;function jE(e,n){return e.stylesheets&&e.count===0&&vc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&vc(e,e.stylesheets),e.unsuspend){var h=e.unsuspend;e.unsuspend=null,h()}},6e4+n);0<e.imgBytes&&gc===0&&(gc=62500*hE());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&vc(e,e.stylesheets),e.unsuspend)){var h=e.unsuspend;e.unsuspend=null,h()}},(e.imgBytes>gc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function zv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)vc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Tl(){this.count--,zv(this)}function KE(){this.imgCount--,zv(this)}var _c=null;function vc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,_c=new Map,n.forEach(ZE,e),_c=null,Tl.call(e))}function ZE(e,n){if(!(n.state.loading&4)){var a=_c.get(e);if(a)var r=a.get(null);else{a=new Map,_c.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<c.length;h++){var x=c[h];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}c=n.instance,x=c.getAttribute("data-precedence"),h=a.get(x)||r,h===r&&a.set(null,c),a.set(x,c),this.count++,r=Tl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),h?h.parentNode.insertBefore(c,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Qr={$$typeof:ft,Provider:null,Consumer:null,_currentValue:Ue,_currentValue2:Ue,_threadCount:0};function QE(e,n,a,r,c,h,x,b,P){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fo(0),this.hiddenUpdates=Fo(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=h,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function Fv(e,n,a,r,c,h,x,b,P,W,it,dt){return e=new QE(e,n,a,x,P,W,it,dt,b),n=1,h===!0&&(n|=24),h=Qn(3,null,null,n),e.current=h,h.stateNode=e,n=Zf(),n.refCount++,e.pooledCache=n,n.refCount++,h.memoizedState={element:r,isDehydrated:a,cache:n},th(h),e}function Hv(e){return e?(e=Er,e):Er}function Gv(e,n,a,r,c,h){c=Hv(c),r.context===null?r.context=c:r.pendingContext=c,r=es(n),r.payload={element:a},h=h===void 0?null:h,h!==null&&(r.callback=h),a=ns(e,r,n),a!==null&&(ei(a,e,n),el(a,e,n))}function Vv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Pd(e,n){Vv(e,n),(e=e.alternate)&&Vv(e,n)}function kv(e){if(e.tag===13||e.tag===31){var n=Bs(e,67108864);n!==null&&ei(n,e,67108864),Pd(e,67108864)}}function Xv(e){if(e.tag===13||e.tag===31){var n=di();n=Mt(n);var a=Bs(e,n);a!==null&&ei(a,e,n),Pd(e,n)}}var Jr=!0;function JE(e,n,a,r){var c=Et.T;Et.T=null;var h=bt.p;try{bt.p=2,Bd(e,n,a,r)}finally{bt.p=h,Et.T=c}}function $E(e,n,a,r){var c=Et.T;Et.T=null;var h=bt.p;try{bt.p=8,Bd(e,n,a,r)}finally{bt.p=h,Et.T=c}}function Bd(e,n,a,r){if(Jr){var c=zd(r);if(c===null)vd(e,n,r,yc,a),Wv(e,r);else if(eT(c,e,n,a,r))r.stopPropagation();else if(Wv(e,r),n&4&&-1<tT.indexOf(e)){for(;c!==null;){var h=si(c);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var x=Wi(h.pendingLanes);if(x!==0){var b=h;for(b.pendingLanes|=2,b.entangledLanes|=2;x;){var P=1<<31-Un(x);b.entanglements[1]|=P,x&=~P}ia(h),(Le&6)===0&&(ac=V()+500,_l(0))}}break;case 31:case 13:b=Bs(h,2),b!==null&&ei(b,h,2),oc(),Pd(h,2)}if(h=zd(r),h===null&&vd(e,n,r,yc,a),h===c)break;c=h}c!==null&&r.stopPropagation()}else vd(e,n,r,null,a)}}function zd(e){return e=Ef(e),Fd(e)}var yc=null;function Fd(e){if(yc=null,e=hn(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=f(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return yc=e,null}function qv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Nt()){case ut:return 2;case vt:return 8;case Ut:case Pt:return 32;case se:return 268435456;default:return 32}default:return 32}}var Hd=!1,ps=null,ms=null,gs=null,bl=new Map,Al=new Map,_s=[],tT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wv(e,n){switch(e){case"focusin":case"focusout":ps=null;break;case"dragenter":case"dragleave":ms=null;break;case"mouseover":case"mouseout":gs=null;break;case"pointerover":case"pointerout":bl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Al.delete(n.pointerId)}}function Rl(e,n,a,r,c,h){return e===null||e.nativeEvent!==h?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:h,targetContainers:[c]},n!==null&&(n=si(n),n!==null&&kv(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function eT(e,n,a,r,c){switch(n){case"focusin":return ps=Rl(ps,e,n,a,r,c),!0;case"dragenter":return ms=Rl(ms,e,n,a,r,c),!0;case"mouseover":return gs=Rl(gs,e,n,a,r,c),!0;case"pointerover":var h=c.pointerId;return bl.set(h,Rl(bl.get(h)||null,e,n,a,r,c)),!0;case"gotpointercapture":return h=c.pointerId,Al.set(h,Rl(Al.get(h)||null,e,n,a,r,c)),!0}return!1}function Yv(e){var n=hn(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){e.blockedOn=n,qt(e.priority,function(){Xv(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,qt(e.priority,function(){Xv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function xc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=zd(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Mf=r,a.target.dispatchEvent(r),Mf=null}else return n=si(a),n!==null&&kv(n),e.blockedOn=a,!1;n.shift()}return!0}function jv(e,n,a){xc(e)&&a.delete(n)}function nT(){Hd=!1,ps!==null&&xc(ps)&&(ps=null),ms!==null&&xc(ms)&&(ms=null),gs!==null&&xc(gs)&&(gs=null),bl.forEach(jv),Al.forEach(jv)}function Sc(e,n){e.blockedOn===n&&(e.blockedOn=null,Hd||(Hd=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,nT)))}var Mc=null;function Kv(e){Mc!==e&&(Mc=e,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){Mc===e&&(Mc=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(Fd(r||a)===null)continue;break}var h=si(a);h!==null&&(e.splice(n,3),n-=3,Sh(h,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function $r(e){function n(P){return Sc(P,e)}ps!==null&&Sc(ps,e),ms!==null&&Sc(ms,e),gs!==null&&Sc(gs,e),bl.forEach(n),Al.forEach(n);for(var a=0;a<_s.length;a++){var r=_s[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<_s.length&&(a=_s[0],a.blockedOn===null);)Yv(a),a.blockedOn===null&&_s.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],h=a[r+1],x=c[It]||null;if(typeof h=="function")x||Kv(a);else if(x){var b=null;if(h&&h.hasAttribute("formAction")){if(c=h,x=h[It]||null)b=x.formAction;else if(Fd(c)!==null)continue}else b=x.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),Kv(a)}}}function Zv(){function e(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Gd(e){this._internalRoot=e}Ec.prototype.render=Gd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=di();Gv(a,r,e,n,null,null)},Ec.prototype.unmount=Gd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Gv(e.current,2,null,e,null,null),oc(),n[me]=null}};function Ec(e){this._internalRoot=e}Ec.prototype.unstable_scheduleHydration=function(e){if(e){var n=Xt();e={blockedOn:null,target:e,priority:n};for(var a=0;a<_s.length&&n!==0&&n<_s[a].priority;a++);_s.splice(a,0,e),a===0&&Yv(e)}};var Qv=t.version;if(Qv!=="19.3.1")throw Error(s(527,Qv,"19.3.1"));bt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var iT={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Tc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Tc.isDisabled&&Tc.supportsFiber)try{Ae=Tc.inject(iT),Ke=Tc}catch{}}return Cl.createRoot=function(e,n){if(!o(e))throw Error(s(299));var a=!1,r="",c=H_,h=G_,x=V_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=Fv(e,1,!1,null,null,a,r,null,c,h,x,Zv),e[me]=n.current,_d(e),new Gd(n)},Cl.hydrateRoot=function(e,n,a){if(!o(e))throw Error(s(299));var r=!1,c="",h=H_,x=G_,b=V_,P=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(h=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(P=a.formState)),n=Fv(e,1,!0,n,a??null,r,c,P,h,x,b,Zv),n.context=Hv(null),a=n.current,r=di(),r=Mt(r),c=es(r),c.callback=null,ns(a,c,r),a=r,n.current.lanes=a,w(n,a),ia(n),e[me]=n.current,_d(e),new Ec(n)},Cl.version="19.3.1",Cl}var oy;function mT(){if(oy)return Xd.exports;oy=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(t){console.error(t)}}return l(),Xd.exports=pT(),Xd.exports}var gT=mT();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tm="170",_T=0,ly=1,vT=2,zx=1,yT=2,Pa=3,Va=0,ai=1,sa=2,Ds=0,_o=1,kl=2,uy=3,cy=4,xT=5,ur=100,ST=101,MT=102,ET=103,TT=104,bT=200,AT=201,RT=202,wT=203,Up=204,Lp=205,CT=206,DT=207,NT=208,UT=209,LT=210,OT=211,IT=212,PT=213,BT=214,Op=0,Ip=1,Pp=2,So=3,Bp=4,zp=5,Fp=6,Hp=7,Fx=0,zT=1,FT=2,Ns=0,HT=1,GT=2,VT=3,kT=4,XT=5,qT=6,WT=7,fy="attached",YT="detached",Hx=300,Mo=301,Eo=302,Gp=303,Vp=304,df=306,To=1e3,ws=1001,uf=1002,jn=1003,Gx=1004,Hl=1005,_i=1006,tf=1007,za=1008,ka=1009,Vx=1010,kx=1011,jl=1012,bm=1013,dr=1014,ki=1015,Jl=1016,Am=1017,Rm=1018,bo=1020,Xx=35902,qx=1021,Wx=1022,Ui=1023,Yx=1024,jx=1025,vo=1026,Ao=1027,wm=1028,Cm=1029,Kx=1030,Dm=1031,Nm=1033,ef=33776,nf=33777,af=33778,sf=33779,kp=35840,Xp=35841,qp=35842,Wp=35843,Yp=36196,jp=37492,Kp=37496,Zp=37808,Qp=37809,Jp=37810,$p=37811,tm=37812,em=37813,nm=37814,im=37815,am=37816,sm=37817,rm=37818,om=37819,lm=37820,um=37821,rf=36492,cm=36494,fm=36495,Zx=36283,hm=36284,dm=36285,pm=36286,Kl=2300,Zl=2301,jd=2302,hy=2400,dy=2401,py=2402,jT=2500,KT=0,Qx=1,mm=2,ZT=3200,QT=3201,Jx=0,JT=1,Rs="",Nn="srgb",Kn="srgb-linear",pf="linear",Xe="srgb",to=7680,my=519,$T=512,tb=513,eb=514,$x=515,nb=516,ib=517,ab=518,sb=519,gm=35044,gy="300 es",Fa=2e3,cf=2001;class Uo{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const u=o.indexOf(i);u!==-1&&o.splice(u,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const o=s.slice(0);for(let u=0,f=o.length;u<f;u++)o[u].call(this,t);t.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _y=1234567;const Xl=Math.PI/180,Ro=180/Math.PI;function Xi(){const l=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Pn[l&255]+Pn[l>>8&255]+Pn[l>>16&255]+Pn[l>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[i&63|128]+Pn[i>>8&255]+"-"+Pn[i>>16&255]+Pn[i>>24&255]+Pn[s&255]+Pn[s>>8&255]+Pn[s>>16&255]+Pn[s>>24&255]).toLowerCase()}function zn(l,t,i){return Math.max(t,Math.min(i,l))}function Um(l,t){return(l%t+t)%t}function rb(l,t,i,s,o){return s+(l-t)*(o-s)/(i-t)}function ob(l,t,i){return l!==t?(i-l)/(t-l):0}function ql(l,t,i){return(1-i)*l+i*t}function lb(l,t,i,s){return ql(l,t,1-Math.exp(-i*s))}function ub(l,t=1){return t-Math.abs(Um(l,t*2)-t)}function cb(l,t,i){return l<=t?0:l>=i?1:(l=(l-t)/(i-t),l*l*(3-2*l))}function fb(l,t,i){return l<=t?0:l>=i?1:(l=(l-t)/(i-t),l*l*l*(l*(l*6-15)+10))}function hb(l,t){return l+Math.floor(Math.random()*(t-l+1))}function db(l,t){return l+Math.random()*(t-l)}function pb(l){return l*(.5-Math.random())}function mb(l){l!==void 0&&(_y=l);let t=_y+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gb(l){return l*Xl}function _b(l){return l*Ro}function vb(l){return(l&l-1)===0&&l!==0}function yb(l){return Math.pow(2,Math.ceil(Math.log(l)/Math.LN2))}function xb(l){return Math.pow(2,Math.floor(Math.log(l)/Math.LN2))}function Sb(l,t,i,s,o){const u=Math.cos,f=Math.sin,d=u(i/2),p=f(i/2),m=u((t+s)/2),_=f((t+s)/2),g=u((t-s)/2),v=f((t-s)/2),S=u((s-t)/2),E=f((s-t)/2);switch(o){case"XYX":l.set(d*_,p*g,p*v,d*m);break;case"YZY":l.set(p*v,d*_,p*g,d*m);break;case"ZXZ":l.set(p*g,p*v,d*_,d*m);break;case"XZX":l.set(d*_,p*E,p*S,d*m);break;case"YXY":l.set(p*S,d*_,p*E,d*m);break;case"ZYZ":l.set(p*E,p*S,d*_,d*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Vi(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return l/4294967295;case Uint16Array:return l/65535;case Uint8Array:return l/255;case Int32Array:return Math.max(l/2147483647,-1);case Int16Array:return Math.max(l/32767,-1);case Int8Array:return Math.max(l/127,-1);default:throw new Error("Invalid component type.")}}function He(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return Math.round(l*4294967295);case Uint16Array:return Math.round(l*65535);case Uint8Array:return Math.round(l*255);case Int32Array:return Math.round(l*2147483647);case Int16Array:return Math.round(l*32767);case Int8Array:return Math.round(l*127);default:throw new Error("Invalid component type.")}}const Mb={DEG2RAD:Xl,RAD2DEG:Ro,generateUUID:Xi,clamp:zn,euclideanModulo:Um,mapLinear:rb,inverseLerp:ob,lerp:ql,damp:lb,pingpong:ub,smoothstep:cb,smootherstep:fb,randInt:hb,randFloat:db,randFloatSpread:pb,seededRandom:mb,degToRad:gb,radToDeg:_b,isPowerOfTwo:vb,ceilPowerOfTwo:yb,floorPowerOfTwo:xb,setQuaternionFromProperEuler:Sb,normalize:He,denormalize:Vi};class he{constructor(t=0,i=0){he.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,o=t.elements;return this.x=o[0]*i+o[3]*s+o[6],this.y=o[1]*i+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(zn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),o=Math.sin(i),u=this.x-t.x,f=this.y-t.y;return this.x=u*s-f*o+t.x,this.y=u*o+f*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,i,s,o,u,f,d,p,m){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,o,u,f,d,p,m)}set(t,i,s,o,u,f,d,p,m){const _=this.elements;return _[0]=t,_[1]=o,_[2]=d,_[3]=i,_[4]=u,_[5]=p,_[6]=s,_[7]=f,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,o=i.elements,u=this.elements,f=s[0],d=s[3],p=s[6],m=s[1],_=s[4],g=s[7],v=s[2],S=s[5],E=s[8],T=o[0],M=o[3],y=o[6],U=o[1],O=o[4],C=o[7],F=o[2],B=o[5],L=o[8];return u[0]=f*T+d*U+p*F,u[3]=f*M+d*O+p*B,u[6]=f*y+d*C+p*L,u[1]=m*T+_*U+g*F,u[4]=m*M+_*O+g*B,u[7]=m*y+_*C+g*L,u[2]=v*T+S*U+E*F,u[5]=v*M+S*O+E*B,u[8]=v*y+S*C+E*L,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],o=t[2],u=t[3],f=t[4],d=t[5],p=t[6],m=t[7],_=t[8];return i*f*_-i*d*m-s*u*_+s*d*p+o*u*m-o*f*p}invert(){const t=this.elements,i=t[0],s=t[1],o=t[2],u=t[3],f=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=_*f-d*m,v=d*p-_*u,S=m*u-f*p,E=i*g+s*v+o*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=g*T,t[1]=(o*m-_*s)*T,t[2]=(d*s-o*f)*T,t[3]=v*T,t[4]=(_*i-o*p)*T,t[5]=(o*u-d*i)*T,t[6]=S*T,t[7]=(s*p-m*i)*T,t[8]=(f*i-s*u)*T,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,o,u,f,d){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*f+m*d)+f+t,-o*m,o*p,-o*(-m*f+p*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(Kd.makeScale(t,i)),this}rotate(t){return this.premultiply(Kd.makeRotation(-t)),this}translate(t,i){return this.premultiply(Kd.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let o=0;o<9;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Kd=new fe;function tS(l){for(let t=l.length-1;t>=0;--t)if(l[t]>=65535)return!0;return!1}function Ql(l){return document.createElementNS("http://www.w3.org/1999/xhtml",l)}function Eb(){const l=Ql("canvas");return l.style.display="block",l}const vy={};function Gl(l){l in vy||(vy[l]=!0,console.warn(l))}function Tb(l,t,i){return new Promise(function(s,o){function u(){switch(l.clientWaitSync(t,l.SYNC_FLUSH_COMMANDS_BIT,0)){case l.WAIT_FAILED:o();break;case l.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function bb(l){const t=l.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ab(l){const t=l.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const we={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(l,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===Xe&&(l.r=Ha(l.r),l.g=Ha(l.g),l.b=Ha(l.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(l.applyMatrix3(this.spaces[t].toXYZ),l.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Xe&&(l.r=yo(l.r),l.g=yo(l.g),l.b=yo(l.b))),l},fromWorkingColorSpace:function(l,t){return this.convert(l,this.workingColorSpace,t)},toWorkingColorSpace:function(l,t){return this.convert(l,t,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Rs?pf:this.spaces[l].transfer},getLuminanceCoefficients:function(l,t=this.workingColorSpace){return l.fromArray(this.spaces[t].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,t,i){return l.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}};function Ha(l){return l<.04045?l*.0773993808:Math.pow(l*.9478672986+.0521327014,2.4)}function yo(l){return l<.0031308?l*12.92:1.055*Math.pow(l,.41666)-.055}const yy=[.64,.33,.3,.6,.15,.06],xy=[.2126,.7152,.0722],Sy=[.3127,.329],My=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ey=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[Kn]:{primaries:yy,whitePoint:Sy,transfer:pf,toXYZ:My,fromXYZ:Ey,luminanceCoefficients:xy,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:yy,whitePoint:Sy,transfer:Xe,toXYZ:My,fromXYZ:Ey,luminanceCoefficients:xy,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}});let eo;class Rb{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{eo===void 0&&(eo=Ql("canvas")),eo.width=t.width,eo.height=t.height;const s=eo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=eo}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Ql("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const o=s.getImageData(0,0,t.width,t.height),u=o.data;for(let f=0;f<u.length;f++)u[f]=Ha(u[f]/255)*255;return s.putImageData(o,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ha(i[s]/255)*255):i[s]=Ha(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wb=0;class eS{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let u;if(Array.isArray(o)){u=[];for(let f=0,d=o.length;f<d;f++)o[f].isDataTexture?u.push(Zd(o[f].image)):u.push(Zd(o[f]))}else u=Zd(o);s.url=u}return i||(t.images[this.uuid]=s),s}}function Zd(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap?Rb.getDataURL(l):l.data?{data:Array.from(l.data),width:l.width,height:l.height,type:l.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cb=0;class En extends Uo{constructor(t=En.DEFAULT_IMAGE,i=En.DEFAULT_MAPPING,s=ws,o=ws,u=_i,f=za,d=Ui,p=ka,m=En.DEFAULT_ANISOTROPY,_=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cb++}),this.uuid=Xi(),this.name="",this.source=new eS(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=u,this.minFilter=f,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hx)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case To:t.x=t.x-Math.floor(t.x);break;case ws:t.x=t.x<0?0:1;break;case uf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case To:t.y=t.y-Math.floor(t.y);break;case ws:t.y=t.y<0?0:1;break;case uf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Hx;En.DEFAULT_ANISOTROPY=1;class Oe{constructor(t=0,i=0,s=0,o=1){Oe.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,o){return this.x=t,this.y=i,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,o=this.z,u=this.w,f=t.elements;return this.x=f[0]*i+f[4]*s+f[8]*o+f[12]*u,this.y=f[1]*i+f[5]*s+f[9]*o+f[13]*u,this.z=f[2]*i+f[6]*s+f[10]*o+f[14]*u,this.w=f[3]*i+f[7]*s+f[11]*o+f[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,o,u;const p=t.elements,m=p[0],_=p[4],g=p[8],v=p[1],S=p[5],E=p[9],T=p[2],M=p[6],y=p[10];if(Math.abs(_-v)<.01&&Math.abs(g-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+T)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(m+1)/2,C=(S+1)/2,F=(y+1)/2,B=(_+v)/4,L=(g+T)/4,z=(E+M)/4;return O>C&&O>F?O<.01?(s=0,o=.707106781,u=.707106781):(s=Math.sqrt(O),o=B/s,u=L/s):C>F?C<.01?(s=.707106781,o=0,u=.707106781):(o=Math.sqrt(C),s=B/o,u=z/o):F<.01?(s=.707106781,o=.707106781,u=0):(u=Math.sqrt(F),s=L/u,o=z/u),this.set(s,o,u,i),this}let U=Math.sqrt((M-E)*(M-E)+(g-T)*(g-T)+(v-_)*(v-_));return Math.abs(U)<.001&&(U=1),this.x=(M-E)/U,this.y=(g-T)/U,this.z=(v-_)/U,this.w=Math.acos((m+S+y-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Db extends Uo{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Oe(0,0,t,i),this.scissorTest=!1,this.viewport=new Oe(0,0,t,i);const o={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const u=new En(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);u.flipY=!1,u.generateMipmaps=s.generateMipmaps,u.internalFormat=s.internalFormat,this.textures=[];const f=s.count;for(let d=0;d<f;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let o=0,u=this.textures.length;o<u;o++)this.textures[o].image.width=t,this.textures[o].image.height=i,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,o=t.textures.length;s<o;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new eS(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pr extends Db{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class nS extends En{constructor(t=null,i=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=jn,this.minFilter=jn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nb extends En{constructor(t=null,i=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=jn,this.minFilter=jn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Us{constructor(t=0,i=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=o}static slerpFlat(t,i,s,o,u,f,d){let p=s[o+0],m=s[o+1],_=s[o+2],g=s[o+3];const v=u[f+0],S=u[f+1],E=u[f+2],T=u[f+3];if(d===0){t[i+0]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g;return}if(d===1){t[i+0]=v,t[i+1]=S,t[i+2]=E,t[i+3]=T;return}if(g!==T||p!==v||m!==S||_!==E){let M=1-d;const y=p*v+m*S+_*E+g*T,U=y>=0?1:-1,O=1-y*y;if(O>Number.EPSILON){const F=Math.sqrt(O),B=Math.atan2(F,y*U);M=Math.sin(M*B)/F,d=Math.sin(d*B)/F}const C=d*U;if(p=p*M+v*C,m=m*M+S*C,_=_*M+E*C,g=g*M+T*C,M===1-d){const F=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=F,m*=F,_*=F,g*=F}}t[i]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,o,u,f){const d=s[o],p=s[o+1],m=s[o+2],_=s[o+3],g=u[f],v=u[f+1],S=u[f+2],E=u[f+3];return t[i]=d*E+_*g+p*S-m*v,t[i+1]=p*E+_*v+m*g-d*S,t[i+2]=m*E+_*S+d*v-p*g,t[i+3]=_*E-d*g-p*v-m*S,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,o){return this._x=t,this._y=i,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,o=t._y,u=t._z,f=t._order,d=Math.cos,p=Math.sin,m=d(s/2),_=d(o/2),g=d(u/2),v=p(s/2),S=p(o/2),E=p(u/2);switch(f){case"XYZ":this._x=v*_*g+m*S*E,this._y=m*S*g-v*_*E,this._z=m*_*E+v*S*g,this._w=m*_*g-v*S*E;break;case"YXZ":this._x=v*_*g+m*S*E,this._y=m*S*g-v*_*E,this._z=m*_*E-v*S*g,this._w=m*_*g+v*S*E;break;case"ZXY":this._x=v*_*g-m*S*E,this._y=m*S*g+v*_*E,this._z=m*_*E+v*S*g,this._w=m*_*g-v*S*E;break;case"ZYX":this._x=v*_*g-m*S*E,this._y=m*S*g+v*_*E,this._z=m*_*E-v*S*g,this._w=m*_*g+v*S*E;break;case"YZX":this._x=v*_*g+m*S*E,this._y=m*S*g+v*_*E,this._z=m*_*E-v*S*g,this._w=m*_*g-v*S*E;break;case"XZY":this._x=v*_*g-m*S*E,this._y=m*S*g-v*_*E,this._z=m*_*E+v*S*g,this._w=m*_*g+v*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],o=i[4],u=i[8],f=i[1],d=i[5],p=i[9],m=i[2],_=i[6],g=i[10],v=s+d+g;if(v>0){const S=.5/Math.sqrt(v+1);this._w=.25/S,this._x=(_-p)*S,this._y=(u-m)*S,this._z=(f-o)*S}else if(s>d&&s>g){const S=2*Math.sqrt(1+s-d-g);this._w=(_-p)/S,this._x=.25*S,this._y=(o+f)/S,this._z=(u+m)/S}else if(d>g){const S=2*Math.sqrt(1+d-s-g);this._w=(u-m)/S,this._x=(o+f)/S,this._y=.25*S,this._z=(p+_)/S}else{const S=2*Math.sqrt(1+g-s-d);this._w=(f-o)/S,this._x=(u+m)/S,this._y=(p+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zn(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const o=Math.min(1,i/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,o=t._y,u=t._z,f=t._w,d=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+f*d+o*m-u*p,this._y=o*_+f*p+u*d-s*m,this._z=u*_+f*m+s*p-o*d,this._w=f*_-s*d-o*p-u*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,o=this._y,u=this._z,f=this._w;let d=f*t._w+s*t._x+o*t._y+u*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=f,this._x=s,this._y=o,this._z=u,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*f+i*this._w,this._x=S*s+i*this._x,this._y=S*o+i*this._y,this._z=S*u+i*this._z,this.normalize(),this}const m=Math.sqrt(p),_=Math.atan2(m,d),g=Math.sin((1-i)*_)/m,v=Math.sin(i*_)/m;return this._w=f*g+this._w*v,this._x=s*g+this._x*v,this._y=o*g+this._y*v,this._z=u*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(t=0,i=0,s=0){Q.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Ty.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Ty.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,o=this.z,u=t.elements;return this.x=u[0]*i+u[3]*s+u[6]*o,this.y=u[1]*i+u[4]*s+u[7]*o,this.z=u[2]*i+u[5]*s+u[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,o=this.z,u=t.elements,f=1/(u[3]*i+u[7]*s+u[11]*o+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*o+u[12])*f,this.y=(u[1]*i+u[5]*s+u[9]*o+u[13])*f,this.z=(u[2]*i+u[6]*s+u[10]*o+u[14])*f,this}applyQuaternion(t){const i=this.x,s=this.y,o=this.z,u=t.x,f=t.y,d=t.z,p=t.w,m=2*(f*o-d*s),_=2*(d*i-u*o),g=2*(u*s-f*i);return this.x=i+p*m+f*g-d*_,this.y=s+p*_+d*m-u*g,this.z=o+p*g+u*_-f*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,o=this.z,u=t.elements;return this.x=u[0]*i+u[4]*s+u[8]*o,this.y=u[1]*i+u[5]*s+u[9]*o,this.z=u[2]*i+u[6]*s+u[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,o=t.y,u=t.z,f=i.x,d=i.y,p=i.z;return this.x=o*p-u*d,this.y=u*f-s*p,this.z=s*d-o*f,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Qd.copy(this).projectOnVector(t),this.sub(Qd)}reflect(t){return this.sub(Qd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(zn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return i*i+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const o=Math.sin(i)*t;return this.x=o*Math.sin(s),this.y=Math.cos(i)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=o,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qd=new Q,Ty=new Us;class Xa{constructor(t=new Q(1/0,1/0,1/0),i=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Fi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Fi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Fi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0)for(let f=0,d=u.count;f<d;f++)t.isMesh===!0?t.getVertexPosition(f,Fi):Fi.fromBufferAttribute(u,f),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),bc.copy(s.boundingBox)),bc.applyMatrix4(t.matrixWorld),this.union(bc)}const o=t.children;for(let u=0,f=o.length;u<f;u++)this.expandByObject(o[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dl),Ac.subVectors(this.max,Dl),no.subVectors(t.a,Dl),io.subVectors(t.b,Dl),ao.subVectors(t.c,Dl),ys.subVectors(io,no),xs.subVectors(ao,io),er.subVectors(no,ao);let i=[0,-ys.z,ys.y,0,-xs.z,xs.y,0,-er.z,er.y,ys.z,0,-ys.x,xs.z,0,-xs.x,er.z,0,-er.x,-ys.y,ys.x,0,-xs.y,xs.x,0,-er.y,er.x,0];return!Jd(i,no,io,ao,Ac)||(i=[1,0,0,0,1,0,0,0,1],!Jd(i,no,io,ao,Ac))?!1:(Rc.crossVectors(ys,xs),i=[Rc.x,Rc.y,Rc.z],Jd(i,no,io,ao,Ac))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const wa=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Fi=new Q,bc=new Xa,no=new Q,io=new Q,ao=new Q,ys=new Q,xs=new Q,er=new Q,Dl=new Q,Ac=new Q,Rc=new Q,nr=new Q;function Jd(l,t,i,s,o){for(let u=0,f=l.length-3;u<=f;u+=3){nr.fromArray(l,u);const d=o.x*Math.abs(nr.x)+o.y*Math.abs(nr.y)+o.z*Math.abs(nr.z),p=t.dot(nr),m=i.dot(nr),_=s.dot(nr);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const Ub=new Xa,Nl=new Q,$d=new Q;class la{constructor(t=new Q,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):Ub.setFromPoints(t).getCenter(s);let o=0;for(let u=0,f=t.length;u<f;u++)o=Math.max(o,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nl.subVectors(t,this.center);const i=Nl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),o=(s-this.radius)*.5;this.center.addScaledVector(Nl,o/s),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($d.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nl.copy(t.center).add($d)),this.expandByPoint(Nl.copy(t.center).sub($d))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ca=new Q,tp=new Q,wc=new Q,Ss=new Q,ep=new Q,Cc=new Q,np=new Q;class $l{constructor(t=new Q,i=new Q(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ca)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ca.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ca.copy(this.origin).addScaledVector(this.direction,i),Ca.distanceToSquared(t))}distanceSqToSegment(t,i,s,o){tp.copy(t).add(i).multiplyScalar(.5),wc.copy(i).sub(t).normalize(),Ss.copy(this.origin).sub(tp);const u=t.distanceTo(i)*.5,f=-this.direction.dot(wc),d=Ss.dot(this.direction),p=-Ss.dot(wc),m=Ss.lengthSq(),_=Math.abs(1-f*f);let g,v,S,E;if(_>0)if(g=f*p-d,v=f*d-p,E=u*_,g>=0)if(v>=-E)if(v<=E){const T=1/_;g*=T,v*=T,S=g*(g+f*v+2*d)+v*(f*g+v+2*p)+m}else v=u,g=Math.max(0,-(f*v+d)),S=-g*g+v*(v+2*p)+m;else v=-u,g=Math.max(0,-(f*v+d)),S=-g*g+v*(v+2*p)+m;else v<=-E?(g=Math.max(0,-(-f*u+d)),v=g>0?-u:Math.min(Math.max(-u,-p),u),S=-g*g+v*(v+2*p)+m):v<=E?(g=0,v=Math.min(Math.max(-u,-p),u),S=v*(v+2*p)+m):(g=Math.max(0,-(f*u+d)),v=g>0?u:Math.min(Math.max(-u,-p),u),S=-g*g+v*(v+2*p)+m);else v=f>0?-u:u,g=Math.max(0,-(f*v+d)),S=-g*g+v*(v+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(tp).addScaledVector(wc,v),S}intersectSphere(t,i){Ca.subVectors(t.center,this.origin);const s=Ca.dot(this.direction),o=Ca.dot(Ca)-s*s,u=t.radius*t.radius;if(o>u)return null;const f=Math.sqrt(u-o),d=s-f,p=s+f;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,o,u,f,d,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(s=(t.min.x-v.x)*m,o=(t.max.x-v.x)*m):(s=(t.max.x-v.x)*m,o=(t.min.x-v.x)*m),_>=0?(u=(t.min.y-v.y)*_,f=(t.max.y-v.y)*_):(u=(t.max.y-v.y)*_,f=(t.min.y-v.y)*_),s>f||u>o||((u>s||isNaN(s))&&(s=u),(f<o||isNaN(o))&&(o=f),g>=0?(d=(t.min.z-v.z)*g,p=(t.max.z-v.z)*g):(d=(t.max.z-v.z)*g,p=(t.min.z-v.z)*g),s>p||d>o)||((d>s||s!==s)&&(s=d),(p<o||o!==o)&&(o=p),o<0)?null:this.at(s>=0?s:o,i)}intersectsBox(t){return this.intersectBox(t,Ca)!==null}intersectTriangle(t,i,s,o,u){ep.subVectors(i,t),Cc.subVectors(s,t),np.crossVectors(ep,Cc);let f=this.direction.dot(np),d;if(f>0){if(o)return null;d=1}else if(f<0)d=-1,f=-f;else return null;Ss.subVectors(this.origin,t);const p=d*this.direction.dot(Cc.crossVectors(Ss,Cc));if(p<0)return null;const m=d*this.direction.dot(ep.cross(Ss));if(m<0||p+m>f)return null;const _=-d*Ss.dot(np);return _<0?null:this.at(_/f,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,i,s,o,u,f,d,p,m,_,g,v,S,E,T,M){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,o,u,f,d,p,m,_,g,v,S,E,T,M)}set(t,i,s,o,u,f,d,p,m,_,g,v,S,E,T,M){const y=this.elements;return y[0]=t,y[4]=i,y[8]=s,y[12]=o,y[1]=u,y[5]=f,y[9]=d,y[13]=p,y[2]=m,y[6]=_,y[10]=g,y[14]=v,y[3]=S,y[7]=E,y[11]=T,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,o=1/so.setFromMatrixColumn(t,0).length(),u=1/so.setFromMatrixColumn(t,1).length(),f=1/so.setFromMatrixColumn(t,2).length();return i[0]=s[0]*o,i[1]=s[1]*o,i[2]=s[2]*o,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*f,i[9]=s[9]*f,i[10]=s[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,o=t.y,u=t.z,f=Math.cos(s),d=Math.sin(s),p=Math.cos(o),m=Math.sin(o),_=Math.cos(u),g=Math.sin(u);if(t.order==="XYZ"){const v=f*_,S=f*g,E=d*_,T=d*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=S+E*m,i[5]=v-T*m,i[9]=-d*p,i[2]=T-v*m,i[6]=E+S*m,i[10]=f*p}else if(t.order==="YXZ"){const v=p*_,S=p*g,E=m*_,T=m*g;i[0]=v+T*d,i[4]=E*d-S,i[8]=f*m,i[1]=f*g,i[5]=f*_,i[9]=-d,i[2]=S*d-E,i[6]=T+v*d,i[10]=f*p}else if(t.order==="ZXY"){const v=p*_,S=p*g,E=m*_,T=m*g;i[0]=v-T*d,i[4]=-f*g,i[8]=E+S*d,i[1]=S+E*d,i[5]=f*_,i[9]=T-v*d,i[2]=-f*m,i[6]=d,i[10]=f*p}else if(t.order==="ZYX"){const v=f*_,S=f*g,E=d*_,T=d*g;i[0]=p*_,i[4]=E*m-S,i[8]=v*m+T,i[1]=p*g,i[5]=T*m+v,i[9]=S*m-E,i[2]=-m,i[6]=d*p,i[10]=f*p}else if(t.order==="YZX"){const v=f*p,S=f*m,E=d*p,T=d*m;i[0]=p*_,i[4]=T-v*g,i[8]=E*g+S,i[1]=g,i[5]=f*_,i[9]=-d*_,i[2]=-m*_,i[6]=S*g+E,i[10]=v-T*g}else if(t.order==="XZY"){const v=f*p,S=f*m,E=d*p,T=d*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=v*g+T,i[5]=f*_,i[9]=S*g-E,i[2]=E*g-S,i[6]=d*_,i[10]=T*g+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lb,t,Ob)}lookAt(t,i,s){const o=this.elements;return mi.subVectors(t,i),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Ms.crossVectors(s,mi),Ms.lengthSq()===0&&(Math.abs(s.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Ms.crossVectors(s,mi)),Ms.normalize(),Dc.crossVectors(mi,Ms),o[0]=Ms.x,o[4]=Dc.x,o[8]=mi.x,o[1]=Ms.y,o[5]=Dc.y,o[9]=mi.y,o[2]=Ms.z,o[6]=Dc.z,o[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,o=i.elements,u=this.elements,f=s[0],d=s[4],p=s[8],m=s[12],_=s[1],g=s[5],v=s[9],S=s[13],E=s[2],T=s[6],M=s[10],y=s[14],U=s[3],O=s[7],C=s[11],F=s[15],B=o[0],L=o[4],z=o[8],D=o[12],R=o[1],H=o[5],st=o[9],$=o[13],lt=o[2],ft=o[6],X=o[10],at=o[14],j=o[3],yt=o[7],_t=o[11],Bt=o[15];return u[0]=f*B+d*R+p*lt+m*j,u[4]=f*L+d*H+p*ft+m*yt,u[8]=f*z+d*st+p*X+m*_t,u[12]=f*D+d*$+p*at+m*Bt,u[1]=_*B+g*R+v*lt+S*j,u[5]=_*L+g*H+v*ft+S*yt,u[9]=_*z+g*st+v*X+S*_t,u[13]=_*D+g*$+v*at+S*Bt,u[2]=E*B+T*R+M*lt+y*j,u[6]=E*L+T*H+M*ft+y*yt,u[10]=E*z+T*st+M*X+y*_t,u[14]=E*D+T*$+M*at+y*Bt,u[3]=U*B+O*R+C*lt+F*j,u[7]=U*L+O*H+C*ft+F*yt,u[11]=U*z+O*st+C*X+F*_t,u[15]=U*D+O*$+C*at+F*Bt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],o=t[8],u=t[12],f=t[1],d=t[5],p=t[9],m=t[13],_=t[2],g=t[6],v=t[10],S=t[14],E=t[3],T=t[7],M=t[11],y=t[15];return E*(+u*p*g-o*m*g-u*d*v+s*m*v+o*d*S-s*p*S)+T*(+i*p*S-i*m*v+u*f*v-o*f*S+o*m*_-u*p*_)+M*(+i*m*g-i*d*S-u*f*g+s*f*S+u*d*_-s*m*_)+y*(-o*d*_-i*p*g+i*d*v+o*f*g-s*f*v+s*p*_)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=i,o[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],o=t[2],u=t[3],f=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=t[9],v=t[10],S=t[11],E=t[12],T=t[13],M=t[14],y=t[15],U=g*M*m-T*v*m+T*p*S-d*M*S-g*p*y+d*v*y,O=E*v*m-_*M*m-E*p*S+f*M*S+_*p*y-f*v*y,C=_*T*m-E*g*m+E*d*S-f*T*S-_*d*y+f*g*y,F=E*g*p-_*T*p-E*d*v+f*T*v+_*d*M-f*g*M,B=i*U+s*O+o*C+u*F;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/B;return t[0]=U*L,t[1]=(T*v*u-g*M*u-T*o*S+s*M*S+g*o*y-s*v*y)*L,t[2]=(d*M*u-T*p*u+T*o*m-s*M*m-d*o*y+s*p*y)*L,t[3]=(g*p*u-d*v*u-g*o*m+s*v*m+d*o*S-s*p*S)*L,t[4]=O*L,t[5]=(_*M*u-E*v*u+E*o*S-i*M*S-_*o*y+i*v*y)*L,t[6]=(E*p*u-f*M*u-E*o*m+i*M*m+f*o*y-i*p*y)*L,t[7]=(f*v*u-_*p*u+_*o*m-i*v*m-f*o*S+i*p*S)*L,t[8]=C*L,t[9]=(E*g*u-_*T*u-E*s*S+i*T*S+_*s*y-i*g*y)*L,t[10]=(f*T*u-E*d*u+E*s*m-i*T*m-f*s*y+i*d*y)*L,t[11]=(_*d*u-f*g*u-_*s*m+i*g*m+f*s*S-i*d*S)*L,t[12]=F*L,t[13]=(_*T*o-E*g*o+E*s*v-i*T*v-_*s*M+i*g*M)*L,t[14]=(E*d*o-f*T*o-E*s*p+i*T*p+f*s*M-i*d*M)*L,t[15]=(f*g*o-_*d*o+_*s*p-i*g*p-f*s*v+i*d*v)*L,this}scale(t){const i=this.elements,s=t.x,o=t.y,u=t.z;return i[0]*=s,i[4]*=o,i[8]*=u,i[1]*=s,i[5]*=o,i[9]*=u,i[2]*=s,i[6]*=o,i[10]*=u,i[3]*=s,i[7]*=o,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,o))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),o=Math.sin(i),u=1-s,f=t.x,d=t.y,p=t.z,m=u*f,_=u*d;return this.set(m*f+s,m*d-o*p,m*p+o*d,0,m*d+o*p,_*d+s,_*p-o*f,0,m*p-o*d,_*p+o*f,u*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,o,u,f){return this.set(1,s,u,0,t,1,f,0,i,o,1,0,0,0,0,1),this}compose(t,i,s){const o=this.elements,u=i._x,f=i._y,d=i._z,p=i._w,m=u+u,_=f+f,g=d+d,v=u*m,S=u*_,E=u*g,T=f*_,M=f*g,y=d*g,U=p*m,O=p*_,C=p*g,F=s.x,B=s.y,L=s.z;return o[0]=(1-(T+y))*F,o[1]=(S+C)*F,o[2]=(E-O)*F,o[3]=0,o[4]=(S-C)*B,o[5]=(1-(v+y))*B,o[6]=(M+U)*B,o[7]=0,o[8]=(E+O)*L,o[9]=(M-U)*L,o[10]=(1-(v+T))*L,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,i,s){const o=this.elements;let u=so.set(o[0],o[1],o[2]).length();const f=so.set(o[4],o[5],o[6]).length(),d=so.set(o[8],o[9],o[10]).length();this.determinant()<0&&(u=-u),t.x=o[12],t.y=o[13],t.z=o[14],Hi.copy(this);const m=1/u,_=1/f,g=1/d;return Hi.elements[0]*=m,Hi.elements[1]*=m,Hi.elements[2]*=m,Hi.elements[4]*=_,Hi.elements[5]*=_,Hi.elements[6]*=_,Hi.elements[8]*=g,Hi.elements[9]*=g,Hi.elements[10]*=g,i.setFromRotationMatrix(Hi),s.x=u,s.y=f,s.z=d,this}makePerspective(t,i,s,o,u,f,d=Fa){const p=this.elements,m=2*u/(i-t),_=2*u/(s-o),g=(i+t)/(i-t),v=(s+o)/(s-o);let S,E;if(d===Fa)S=-(f+u)/(f-u),E=-2*f*u/(f-u);else if(d===cf)S=-f/(f-u),E=-f*u/(f-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=_,p[9]=v,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,o,u,f,d=Fa){const p=this.elements,m=1/(i-t),_=1/(s-o),g=1/(f-u),v=(i+t)*m,S=(s+o)*_;let E,T;if(d===Fa)E=(f+u)*g,T=-2*g;else if(d===cf)E=u*g,T=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-v,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let o=0;o<16;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const so=new Q,Hi=new ce,Lb=new Q(0,0,0),Ob=new Q(1,1,1),Ms=new Q,Dc=new Q,mi=new Q,by=new ce,Ay=new Us;class oa{constructor(t=0,i=0,s=0,o=oa.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,o=this._order){return this._x=t,this._y=i,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const o=t.elements,u=o[0],f=o[4],d=o[8],p=o[1],m=o[5],_=o[9],g=o[2],v=o[6],S=o[10];switch(i){case"XYZ":this._y=Math.asin(zn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-f,u)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-zn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(zn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-zn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,S),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(zn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-zn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return by.makeRotationFromQuaternion(t),this.setFromRotationMatrix(by,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Ay.setFromEuler(this),this.setFromQuaternion(Ay,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oa.DEFAULT_ORDER="XYZ";class Lm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ib=0;const Ry=new Q,ro=new Us,Da=new ce,Nc=new Q,Ul=new Q,Pb=new Q,Bb=new Us,wy=new Q(1,0,0),Cy=new Q(0,1,0),Dy=new Q(0,0,1),Ny={type:"added"},zb={type:"removed"},oo={type:"childadded",child:null},ip={type:"childremoved",child:null};class en extends Uo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const t=new Q,i=new oa,s=new Us,o=new Q(1,1,1);function u(){s.setFromEuler(i,!1)}function f(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new ce},normalMatrix:{value:new fe}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ro.setFromAxisAngle(t,i),this.quaternion.multiply(ro),this}rotateOnWorldAxis(t,i){return ro.setFromAxisAngle(t,i),this.quaternion.premultiply(ro),this}rotateX(t){return this.rotateOnAxis(wy,t)}rotateY(t){return this.rotateOnAxis(Cy,t)}rotateZ(t){return this.rotateOnAxis(Dy,t)}translateOnAxis(t,i){return Ry.copy(t).applyQuaternion(this.quaternion),this.position.add(Ry.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(wy,t)}translateY(t){return this.translateOnAxis(Cy,t)}translateZ(t){return this.translateOnAxis(Dy,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Da.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?Nc.copy(t):Nc.set(t,i,s);const o=this.parent;this.updateWorldMatrix(!0,!1),Ul.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Da.lookAt(Ul,Nc,this.up):Da.lookAt(Nc,Ul,this.up),this.quaternion.setFromRotationMatrix(Da),o&&(Da.extractRotation(o.matrixWorld),ro.setFromRotationMatrix(Da),this.quaternion.premultiply(ro.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ny),oo.child=t,this.dispatchEvent(oo),oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(zb),ip.child=t,this.dispatchEvent(ip),ip.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Da.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Da.multiply(t.parent.matrixWorld)),t.applyMatrix4(Da),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ny),oo.child=t,this.dispatchEvent(oo),oo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,o=this.children.length;s<o;s++){const f=this.children[s].getObjectByProperty(t,i);if(f!==void 0)return f}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const o=this.children;for(let u=0,f=o.length;u<f;u++)o[u].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ul,t,Pb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ul,Bb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const o=this.children;for(let u=0,f=o.length;u<f;u++)o[u].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=u(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];u(t.shapes,g)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(t.materials,this.material[p]));o.material=d}else o.material=u(t.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];o.animations.push(u(t.animations,p))}}if(i){const d=f(t.geometries),p=f(t.materials),m=f(t.textures),_=f(t.images),g=f(t.shapes),v=f(t.skeletons),S=f(t.animations),E=f(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),v.length>0&&(s.skeletons=v),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=o,s;function f(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const o=t.children[s];this.add(o.clone())}return this}}en.DEFAULT_UP=new Q(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gi=new Q,Na=new Q,ap=new Q,Ua=new Q,lo=new Q,uo=new Q,Uy=new Q,sp=new Q,rp=new Q,op=new Q,lp=new Oe,up=new Oe,cp=new Oe;class Ni{constructor(t=new Q,i=new Q,s=new Q){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,o){o.subVectors(s,i),Gi.subVectors(t,i),o.cross(Gi);const u=o.lengthSq();return u>0?o.multiplyScalar(1/Math.sqrt(u)):o.set(0,0,0)}static getBarycoord(t,i,s,o,u){Gi.subVectors(o,i),Na.subVectors(s,i),ap.subVectors(t,i);const f=Gi.dot(Gi),d=Gi.dot(Na),p=Gi.dot(ap),m=Na.dot(Na),_=Na.dot(ap),g=f*m-d*d;if(g===0)return u.set(0,0,0),null;const v=1/g,S=(m*p-d*_)*v,E=(f*_-d*p)*v;return u.set(1-S-E,E,S)}static containsPoint(t,i,s,o){return this.getBarycoord(t,i,s,o,Ua)===null?!1:Ua.x>=0&&Ua.y>=0&&Ua.x+Ua.y<=1}static getInterpolation(t,i,s,o,u,f,d,p){return this.getBarycoord(t,i,s,o,Ua)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Ua.x),p.addScaledVector(f,Ua.y),p.addScaledVector(d,Ua.z),p)}static getInterpolatedAttribute(t,i,s,o,u,f){return lp.setScalar(0),up.setScalar(0),cp.setScalar(0),lp.fromBufferAttribute(t,i),up.fromBufferAttribute(t,s),cp.fromBufferAttribute(t,o),f.setScalar(0),f.addScaledVector(lp,u.x),f.addScaledVector(up,u.y),f.addScaledVector(cp,u.z),f}static isFrontFacing(t,i,s,o){return Gi.subVectors(s,i),Na.subVectors(t,i),Gi.cross(Na).dot(o)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,o){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,i,s,o){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),Na.subVectors(this.a,this.b),Gi.cross(Na).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ni.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,o,u){return Ni.getInterpolation(t,this.a,this.b,this.c,i,s,o,u)}containsPoint(t){return Ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,o=this.b,u=this.c;let f,d;lo.subVectors(o,s),uo.subVectors(u,s),sp.subVectors(t,s);const p=lo.dot(sp),m=uo.dot(sp);if(p<=0&&m<=0)return i.copy(s);rp.subVectors(t,o);const _=lo.dot(rp),g=uo.dot(rp);if(_>=0&&g<=_)return i.copy(o);const v=p*g-_*m;if(v<=0&&p>=0&&_<=0)return f=p/(p-_),i.copy(s).addScaledVector(lo,f);op.subVectors(t,u);const S=lo.dot(op),E=uo.dot(op);if(E>=0&&S<=E)return i.copy(u);const T=S*m-p*E;if(T<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(uo,d);const M=_*E-S*g;if(M<=0&&g-_>=0&&S-E>=0)return Uy.subVectors(u,o),d=(g-_)/(g-_+(S-E)),i.copy(o).addScaledVector(Uy,d);const y=1/(M+T+v);return f=T*y,d=v*y,i.copy(s).addScaledVector(lo,f).addScaledVector(uo,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const iS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},Uc={h:0,s:0,l:0};function fp(l,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?l+(t-l)*6*i:i<1/2?t:i<2/3?l+(t-l)*6*(2/3-i):l}class ie{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,i),this}setRGB(t,i,s,o=we.workingColorSpace){return this.r=t,this.g=i,this.b=s,we.toWorkingColorSpace(this,o),this}setHSL(t,i,s,o=we.workingColorSpace){if(t=Um(t,1),i=zn(i,0,1),s=zn(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,f=2*s-u;this.r=fp(f,u,t+1/3),this.g=fp(f,u,t),this.b=fp(f,u,t-1/3)}return we.toWorkingColorSpace(this,o),this}setStyle(t,i=Nn){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const f=o[1],d=o[2];switch(f){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=o[1],f=u.length;if(f===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Nn){const s=iS[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ha(t.r),this.g=Ha(t.g),this.b=Ha(t.b),this}copyLinearToSRGB(t){return this.r=yo(t.r),this.g=yo(t.g),this.b=yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return we.fromWorkingColorSpace(Bn.copy(this),t),Math.round(zn(Bn.r*255,0,255))*65536+Math.round(zn(Bn.g*255,0,255))*256+Math.round(zn(Bn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=we.workingColorSpace){we.fromWorkingColorSpace(Bn.copy(this),i);const s=Bn.r,o=Bn.g,u=Bn.b,f=Math.max(s,o,u),d=Math.min(s,o,u);let p,m;const _=(d+f)/2;if(d===f)p=0,m=0;else{const g=f-d;switch(m=_<=.5?g/(f+d):g/(2-f-d),f){case s:p=(o-u)/g+(o<u?6:0);break;case o:p=(u-s)/g+2;break;case u:p=(s-o)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=_,t}getRGB(t,i=we.workingColorSpace){return we.fromWorkingColorSpace(Bn.copy(this),i),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=Nn){we.fromWorkingColorSpace(Bn.copy(this),t);const i=Bn.r,s=Bn.g,o=Bn.b;return t!==Nn?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,i,s){return this.getHSL(Es),this.setHSL(Es.h+t,Es.s+i,Es.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Es),t.getHSL(Uc);const s=ql(Es.h,Uc.h,i),o=ql(Es.s,Uc.s,i),u=ql(Es.l,Uc.l,i);return this.setHSL(s,o,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,o=this.b,u=t.elements;return this.r=u[0]*i+u[3]*s+u[6]*o,this.g=u[1]*i+u[4]*s+u[7]*o,this.b=u[2]*i+u[5]*s+u[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new ie;ie.NAMES=iS;let Fb=0;class ra extends Uo{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fb++}),this.uuid=Xi(),this.name="",this.blending=_o,this.side=Va,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Up,this.blendDst=Lp,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=my,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const o=this[i];if(o===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==_o&&(s.blending=this.blending),this.side!==Va&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Up&&(s.blendSrc=this.blendSrc),this.blendDst!==Lp&&(s.blendDst=this.blendDst),this.blendEquation!==ur&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==my&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==to&&(s.stencilFail=this.stencilFail),this.stencilZFail!==to&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==to&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(u){const f=[];for(const d in u){const p=u[d];delete p.metadata,f.push(p)}return f}if(i){const u=o(t.textures),f=o(t.images);u.length>0&&(s.textures=u),f.length>0&&(s.images=f)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const o=i.length;s=new Array(o);for(let u=0;u!==o;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fr extends ra{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oa,this.combine=Fx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const cn=new Q,Lc=new he;class tn{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=gm,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let o=0,u=this.itemSize;o<u;o++)this.array[t+o]=i.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Lc.fromBufferAttribute(this,i),Lc.applyMatrix3(t),this.setXY(i,Lc.x,Lc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.applyMatrix3(t),this.setXYZ(i,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.applyMatrix4(t),this.setXYZ(i,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.applyNormalMatrix(t),this.setXYZ(i,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.transformDirection(t),this.setXYZ(i,cn.x,cn.y,cn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Vi(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=He(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Vi(i,this.array)),i}setX(t,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Vi(i,this.array)),i}setY(t,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Vi(i,this.array)),i}setZ(t,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Vi(i,this.array)),i}setW(t,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=He(i,this.array),s=He(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,o){return t*=this.itemSize,this.normalized&&(i=He(i,this.array),s=He(s,this.array),o=He(o,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,i,s,o,u){return t*=this.itemSize,this.normalized&&(i=He(i,this.array),s=He(s,this.array),o=He(o,this.array),u=He(u,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gm&&(t.usage=this.usage),t}}class aS extends tn{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class sS extends tn{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Ga extends tn{constructor(t,i,s){super(new Float32Array(t),i,s)}}let Hb=0;const Ci=new ce,hp=new en,co=new Q,gi=new Xa,Ll=new Xa,Mn=new Q;class vi extends Uo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hb++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tS(t)?sS:aS)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new fe().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,i,s){return Ci.makeTranslation(t,i,s),this.applyMatrix4(Ci),this}scale(t,i,s){return Ci.makeScale(t,i,s),this.applyMatrix4(Ci),this}lookAt(t){return hp.lookAt(t),hp.updateMatrix(),this.applyMatrix4(hp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let o=0,u=t.length;o<u;o++){const f=t[o];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Ga(s,3))}else{for(let s=0,o=i.count;s<o;s++){const u=t[s];i.setXYZ(s,u.x,u.y,u.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xa);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,o=i.length;s<o;s++){const u=i[s];gi.setFromBufferAttribute(u),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new la);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){const s=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),i)for(let u=0,f=i.length;u<f;u++){const d=i[u];Ll.setFromBufferAttribute(d),this.morphTargetsRelative?(Mn.addVectors(gi.min,Ll.min),gi.expandByPoint(Mn),Mn.addVectors(gi.max,Ll.max),gi.expandByPoint(Mn)):(gi.expandByPoint(Ll.min),gi.expandByPoint(Ll.max))}gi.getCenter(s);let o=0;for(let u=0,f=t.count;u<f;u++)Mn.fromBufferAttribute(t,u),o=Math.max(o,s.distanceToSquared(Mn));if(i)for(let u=0,f=i.length;u<f;u++){const d=i[u],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)Mn.fromBufferAttribute(d,m),p&&(co.fromBufferAttribute(t,m),Mn.add(co)),o=Math.max(o,s.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,o=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*s.count),4));const f=this.getAttribute("tangent"),d=[],p=[];for(let z=0;z<s.count;z++)d[z]=new Q,p[z]=new Q;const m=new Q,_=new Q,g=new Q,v=new he,S=new he,E=new he,T=new Q,M=new Q;function y(z,D,R){m.fromBufferAttribute(s,z),_.fromBufferAttribute(s,D),g.fromBufferAttribute(s,R),v.fromBufferAttribute(u,z),S.fromBufferAttribute(u,D),E.fromBufferAttribute(u,R),_.sub(m),g.sub(m),S.sub(v),E.sub(v);const H=1/(S.x*E.y-E.x*S.y);isFinite(H)&&(T.copy(_).multiplyScalar(E.y).addScaledVector(g,-S.y).multiplyScalar(H),M.copy(g).multiplyScalar(S.x).addScaledVector(_,-E.x).multiplyScalar(H),d[z].add(T),d[D].add(T),d[R].add(T),p[z].add(M),p[D].add(M),p[R].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let z=0,D=U.length;z<D;++z){const R=U[z],H=R.start,st=R.count;for(let $=H,lt=H+st;$<lt;$+=3)y(t.getX($+0),t.getX($+1),t.getX($+2))}const O=new Q,C=new Q,F=new Q,B=new Q;function L(z){F.fromBufferAttribute(o,z),B.copy(F);const D=d[z];O.copy(D),O.sub(F.multiplyScalar(F.dot(D))).normalize(),C.crossVectors(B,D);const H=C.dot(p[z])<0?-1:1;f.setXYZW(z,O.x,O.y,O.z,H)}for(let z=0,D=U.length;z<D;++z){const R=U[z],H=R.start,st=R.count;for(let $=H,lt=H+st;$<lt;$+=3)L(t.getX($+0)),L(t.getX($+1)),L(t.getX($+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new tn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,S=s.count;v<S;v++)s.setXYZ(v,0,0,0);const o=new Q,u=new Q,f=new Q,d=new Q,p=new Q,m=new Q,_=new Q,g=new Q;if(t)for(let v=0,S=t.count;v<S;v+=3){const E=t.getX(v+0),T=t.getX(v+1),M=t.getX(v+2);o.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,M),_.subVectors(f,u),g.subVectors(o,u),_.cross(g),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,M),d.add(_),p.add(_),m.add(_),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let v=0,S=i.count;v<S;v+=3)o.fromBufferAttribute(i,v+0),u.fromBufferAttribute(i,v+1),f.fromBufferAttribute(i,v+2),_.subVectors(f,u),g.subVectors(o,u),_.cross(g),s.setXYZ(v+0,_.x,_.y,_.z),s.setXYZ(v+1,_.x,_.y,_.z),s.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Mn.fromBufferAttribute(t,i),Mn.normalize(),t.setXYZ(i,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(d,p){const m=d.array,_=d.itemSize,g=d.normalized,v=new m.constructor(p.length*_);let S=0,E=0;for(let T=0,M=p.length;T<M;T++){d.isInterleavedBufferAttribute?S=p[T]*d.data.stride+d.offset:S=p[T]*_;for(let y=0;y<_;y++)v[E++]=m[S++]}return new tn(v,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new vi,s=this.index.array,o=this.attributes;for(const d in o){const p=o[d],m=t(p,s);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let _=0,g=m.length;_<g;_++){const v=m[_],S=t(v,s);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let d=0,p=f.length;d<p;d++){const m=f[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const o={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,v=m.length;g<v;g++){const S=m[g];_.push(S.toJSON(t.data))}_.length>0&&(o[p]=_,u=!0)}u&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const o=t.attributes;for(const m in o){const _=o[m];this.setAttribute(m,_.clone(i))}const u=t.morphAttributes;for(const m in u){const _=[],g=u[m];for(let v=0,S=g.length;v<S;v++)_.push(g[v].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let m=0,_=f.length;m<_;m++){const g=f[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ly=new ce,ir=new $l,Oc=new la,Oy=new Q,Ic=new Q,Pc=new Q,Bc=new Q,dp=new Q,zc=new Q,Iy=new Q,Fc=new Q;class ii extends en{constructor(t=new vi,i=new fr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=o.length;u<f;u++){const d=o[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(t,i){const s=this.geometry,o=s.attributes.position,u=s.morphAttributes.position,f=s.morphTargetsRelative;i.fromBufferAttribute(o,t);const d=this.morphTargetInfluences;if(u&&d){zc.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const _=d[p],g=u[p];_!==0&&(dp.fromBufferAttribute(g,t),f?zc.addScaledVector(dp,_):zc.addScaledVector(dp.sub(i),_))}i.add(zc)}return i}raycast(t,i){const s=this.geometry,o=this.material,u=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Oc.copy(s.boundingSphere),Oc.applyMatrix4(u),ir.copy(t.ray).recast(t.near),!(Oc.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Oc,Oy)===null||ir.origin.distanceToSquared(Oy)>(t.far-t.near)**2))&&(Ly.copy(u).invert(),ir.copy(t.ray).applyMatrix4(Ly),!(s.boundingBox!==null&&ir.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,ir)))}_computeIntersections(t,i,s){let o;const u=this.geometry,f=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,g=u.attributes.normal,v=u.groups,S=u.drawRange;if(d!==null)if(Array.isArray(f))for(let E=0,T=v.length;E<T;E++){const M=v[E],y=f[M.materialIndex],U=Math.max(M.start,S.start),O=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let C=U,F=O;C<F;C+=3){const B=d.getX(C),L=d.getX(C+1),z=d.getX(C+2);o=Hc(this,y,t,s,m,_,g,B,L,z),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=M.materialIndex,i.push(o))}}else{const E=Math.max(0,S.start),T=Math.min(d.count,S.start+S.count);for(let M=E,y=T;M<y;M+=3){const U=d.getX(M),O=d.getX(M+1),C=d.getX(M+2);o=Hc(this,f,t,s,m,_,g,U,O,C),o&&(o.faceIndex=Math.floor(M/3),i.push(o))}}else if(p!==void 0)if(Array.isArray(f))for(let E=0,T=v.length;E<T;E++){const M=v[E],y=f[M.materialIndex],U=Math.max(M.start,S.start),O=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let C=U,F=O;C<F;C+=3){const B=C,L=C+1,z=C+2;o=Hc(this,y,t,s,m,_,g,B,L,z),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=M.materialIndex,i.push(o))}}else{const E=Math.max(0,S.start),T=Math.min(p.count,S.start+S.count);for(let M=E,y=T;M<y;M+=3){const U=M,O=M+1,C=M+2;o=Hc(this,f,t,s,m,_,g,U,O,C),o&&(o.faceIndex=Math.floor(M/3),i.push(o))}}}}function Gb(l,t,i,s,o,u,f,d){let p;if(t.side===ai?p=s.intersectTriangle(f,u,o,!0,d):p=s.intersectTriangle(o,u,f,t.side===Va,d),p===null)return null;Fc.copy(d),Fc.applyMatrix4(l.matrixWorld);const m=i.ray.origin.distanceTo(Fc);return m<i.near||m>i.far?null:{distance:m,point:Fc.clone(),object:l}}function Hc(l,t,i,s,o,u,f,d,p,m){l.getVertexPosition(d,Ic),l.getVertexPosition(p,Pc),l.getVertexPosition(m,Bc);const _=Gb(l,t,i,s,Ic,Pc,Bc,Iy);if(_){const g=new Q;Ni.getBarycoord(Iy,Ic,Pc,Bc,g),o&&(_.uv=Ni.getInterpolatedAttribute(o,d,p,m,g,new he)),u&&(_.uv1=Ni.getInterpolatedAttribute(u,d,p,m,g,new he)),f&&(_.normal=Ni.getInterpolatedAttribute(f,d,p,m,g,new Q),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const v={a:d,b:p,c:m,normal:new Q,materialIndex:0};Ni.getNormal(Ic,Pc,Bc,v.normal),_.face=v,_.barycoord=g}return _}class tu extends vi{constructor(t=1,i=1,s=1,o=1,u=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:o,heightSegments:u,depthSegments:f};const d=this;o=Math.floor(o),u=Math.floor(u),f=Math.floor(f);const p=[],m=[],_=[],g=[];let v=0,S=0;E("z","y","x",-1,-1,s,i,t,f,u,0),E("z","y","x",1,-1,s,i,-t,f,u,1),E("x","z","y",1,1,t,s,i,o,f,2),E("x","z","y",1,-1,t,s,-i,o,f,3),E("x","y","z",1,-1,t,i,s,o,u,4),E("x","y","z",-1,-1,t,i,-s,o,u,5),this.setIndex(p),this.setAttribute("position",new Ga(m,3)),this.setAttribute("normal",new Ga(_,3)),this.setAttribute("uv",new Ga(g,2));function E(T,M,y,U,O,C,F,B,L,z,D){const R=C/L,H=F/z,st=C/2,$=F/2,lt=B/2,ft=L+1,X=z+1;let at=0,j=0;const yt=new Q;for(let _t=0;_t<X;_t++){const Bt=_t*H-$;for(let te=0;te<ft;te++){const ve=te*R-st;yt[T]=ve*U,yt[M]=Bt*O,yt[y]=lt,m.push(yt.x,yt.y,yt.z),yt[T]=0,yt[M]=0,yt[y]=B>0?1:-1,_.push(yt.x,yt.y,yt.z),g.push(te/L),g.push(1-_t/z),at+=1}}for(let _t=0;_t<z;_t++)for(let Bt=0;Bt<L;Bt++){const te=v+Bt+ft*_t,ve=v+Bt+ft*(_t+1),N=v+(Bt+1)+ft*(_t+1),Y=v+(Bt+1)+ft*_t;p.push(te,ve,Y),p.push(ve,N,Y),j+=6}d.addGroup(S,j,D),S+=j,v+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tu(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function wo(l){const t={};for(const i in l){t[i]={};for(const s in l[i]){const o=l[i][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=o.clone():Array.isArray(o)?t[i][s]=o.slice():t[i][s]=o}}return t}function Wn(l){const t={};for(let i=0;i<l.length;i++){const s=wo(l[i]);for(const o in s)t[o]=s[o]}return t}function Vb(l){const t=[];for(let i=0;i<l.length;i++)t.push(l[i].clone());return t}function rS(l){const t=l.getRenderTarget();return t===null?l.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const kb={clone:wo,merge:Wn};var Xb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qi extends ra{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xb,this.fragmentShader=qb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wo(t.uniforms),this.uniformsGroups=Vb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const o in this.uniforms){const f=this.uniforms[o].value;f&&f.isTexture?i.uniforms[o]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?i.uniforms[o]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[o]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[o]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[o]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[o]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[o]={type:"m4",value:f.toArray()}:i.uniforms[o]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class oS extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Fa}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ts=new Q,Py=new he,By=new he;class Yn extends oS{constructor(t=50,i=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Ro*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,i){return this.getViewBounds(t,Py,By),i.subVectors(By,Py)}setViewOffset(t,i,s,o,u,f){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Xl*.5*this.fov)/this.zoom,s=2*i,o=this.aspect*s,u=-.5*o;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;u+=f.offsetX*o/p,i-=f.offsetY*s/m,o*=f.width/p,s*=f.height/m}const d=this.filmOffset;d!==0&&(u+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+o,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const fo=-90,ho=1;class Wb extends en{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Yn(fo,ho,t,i);o.layers=this.layers,this.add(o);const u=new Yn(fo,ho,t,i);u.layers=this.layers,this.add(u);const f=new Yn(fo,ho,t,i);f.layers=this.layers,this.add(f);const d=new Yn(fo,ho,t,i);d.layers=this.layers,this.add(d);const p=new Yn(fo,ho,t,i);p.layers=this.layers,this.add(p);const m=new Yn(fo,ho,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,o,u,f,d,p]=i;for(const m of i)this.remove(m);if(t===Fa)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===cf)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,f,d,p,m,_]=this.children,g=t.getRenderTarget(),v=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,o),t.render(i,u),t.setRenderTarget(s,1,o),t.render(i,f),t.setRenderTarget(s,2,o),t.render(i,d),t.setRenderTarget(s,3,o),t.render(i,p),t.setRenderTarget(s,4,o),t.render(i,m),s.texture.generateMipmaps=T,t.setRenderTarget(s,5,o),t.render(i,_),t.setRenderTarget(g,v,S),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class lS extends En{constructor(t,i,s,o,u,f,d,p,m,_){t=t!==void 0?t:[],i=i!==void 0?i:Mo,super(t,i,s,o,u,f,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yb extends pr{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new lS(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:_i}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new tu(5,5,5),u=new qi({name:"CubemapFromEquirect",uniforms:wo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ai,blending:Ds});u.uniforms.tEquirect.value=i;const f=new ii(o,u),d=i.minFilter;return i.minFilter===za&&(i.minFilter=_i),new Wb(1,10,this).update(t,f),i.minFilter=d,f.geometry.dispose(),f.material.dispose(),this}clear(t,i,s,o){const u=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(i,s,o);t.setRenderTarget(u)}}const pp=new Q,jb=new Q,Kb=new fe;class As{constructor(t=new Q(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,o){return this.normal.set(t,i,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const o=pp.subVectors(s,i).cross(jb.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(pp),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const u=-(t.start.dot(this.normal)+this.constant)/o;return u<0||u>1?null:i.copy(t.start).addScaledVector(s,u)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||Kb.getNormalMatrix(t),o=this.coplanarPoint(pp).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ar=new la,Gc=new Q;class Om{constructor(t=new As,i=new As,s=new As,o=new As,u=new As,f=new As){this.planes=[t,i,s,o,u,f]}set(t,i,s,o,u,f){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(o),d[4].copy(u),d[5].copy(f),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Fa){const s=this.planes,o=t.elements,u=o[0],f=o[1],d=o[2],p=o[3],m=o[4],_=o[5],g=o[6],v=o[7],S=o[8],E=o[9],T=o[10],M=o[11],y=o[12],U=o[13],O=o[14],C=o[15];if(s[0].setComponents(p-u,v-m,M-S,C-y).normalize(),s[1].setComponents(p+u,v+m,M+S,C+y).normalize(),s[2].setComponents(p+f,v+_,M+E,C+U).normalize(),s[3].setComponents(p-f,v-_,M-E,C-U).normalize(),s[4].setComponents(p-d,v-g,M-T,C-O).normalize(),i===Fa)s[5].setComponents(p+d,v+g,M+T,C+O).normalize();else if(i===cf)s[5].setComponents(d,g,T,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ar.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){return ar.center.set(0,0,0),ar.radius=.7071067811865476,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){const i=this.planes,s=t.center,o=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const o=i[s];if(Gc.x=o.normal.x>0?t.max.x:t.min.x,Gc.y=o.normal.y>0?t.max.y:t.min.y,Gc.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function uS(){let l=null,t=!1,i=null,s=null;function o(u,f){i(u,f),s=l.requestAnimationFrame(o)}return{start:function(){t!==!0&&i!==null&&(s=l.requestAnimationFrame(o),t=!0)},stop:function(){l.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){l=u}}}function Zb(l){const t=new WeakMap;function i(d,p){const m=d.array,_=d.usage,g=m.byteLength,v=l.createBuffer();l.bindBuffer(p,v),l.bufferData(p,m,_),d.onUploadCallback();let S;if(m instanceof Float32Array)S=l.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=l.HALF_FLOAT:S=l.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=l.SHORT;else if(m instanceof Uint32Array)S=l.UNSIGNED_INT;else if(m instanceof Int32Array)S=l.INT;else if(m instanceof Int8Array)S=l.BYTE;else if(m instanceof Uint8Array)S=l.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=l.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const _=p.array,g=p.updateRanges;if(l.bindBuffer(m,d),g.length===0)l.bufferSubData(m,0,_);else{g.sort((S,E)=>S.start-E.start);let v=0;for(let S=1;S<g.length;S++){const E=g[v],T=g[S];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++v,g[v]=T)}g.length=v+1;for(let S=0,E=g.length;S<E;S++){const T=g[S];l.bufferSubData(m,T.start*_.BYTES_PER_ELEMENT,_,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(l.deleteBuffer(p.buffer),t.delete(d))}function f(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:o,remove:u,update:f}}class mf extends vi{constructor(t=1,i=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:o};const u=t/2,f=i/2,d=Math.floor(s),p=Math.floor(o),m=d+1,_=p+1,g=t/d,v=i/p,S=[],E=[],T=[],M=[];for(let y=0;y<_;y++){const U=y*v-f;for(let O=0;O<m;O++){const C=O*g-u;E.push(C,-U,0),T.push(0,0,1),M.push(O/d),M.push(1-y/p)}}for(let y=0;y<p;y++)for(let U=0;U<d;U++){const O=U+m*y,C=U+m*(y+1),F=U+1+m*(y+1),B=U+1+m*y;S.push(O,C,B),S.push(C,F,B)}this.setIndex(S),this.setAttribute("position",new Ga(E,3)),this.setAttribute("normal",new Ga(T,3)),this.setAttribute("uv",new Ga(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mf(t.width,t.height,t.widthSegments,t.heightSegments)}}var Qb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jb=`#ifdef USE_ALPHAHASH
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
#endif`,$b=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iA=`#ifdef USE_AOMAP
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
#endif`,aA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sA=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,rA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cA=`#ifdef USE_IRIDESCENCE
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
#endif`,fA=`#ifdef USE_BUMPMAP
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
#endif`,hA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_A=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yA=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xA=`#define PI 3.141592653589793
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
} // validated`,SA=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,MA=`vec3 transformedNormal = objectNormal;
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
#endif`,EA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,RA="gl_FragColor = linearToOutputTexel( gl_FragColor );",wA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,CA=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,DA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,NA=`#ifdef USE_ENVMAP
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
#endif`,UA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,LA=`#ifdef USE_ENVMAP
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
#endif`,OA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zA=`#ifdef USE_GRADIENTMAP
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
}`,FA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VA=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,kA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,XA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,WA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jA=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,KA=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,ZA=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,QA=`#if defined( RE_IndirectDiffuse )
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
#endif`,JA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$A=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,o1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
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
#endif`,x1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,A1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,O1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,H1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X1=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nR=`#include <common>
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
}`,iR=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,aR=`#define DISTANCE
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
}`,sR=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,rR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lR=`uniform float scale;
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
}`,uR=`uniform vec3 diffuse;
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
}`,cR=`#include <common>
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
}`,fR=`uniform vec3 diffuse;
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
}`,hR=`#define LAMBERT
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
}`,dR=`#define LAMBERT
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
}`,pR=`#define MATCAP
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
}`,mR=`#define MATCAP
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
}`,gR=`#define NORMAL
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
}`,_R=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vR=`#define PHONG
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
}`,yR=`#define PHONG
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
}`,xR=`#define STANDARD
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
}`,SR=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,MR=`#define TOON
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
}`,ER=`#define TOON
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
}`,TR=`uniform float size;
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
}`,bR=`uniform vec3 diffuse;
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
}`,AR=`#include <common>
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
}`,RR=`uniform vec3 color;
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
}`,wR=`uniform float rotation;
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
}`,CR=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Qb,alphahash_pars_fragment:Jb,alphamap_fragment:$b,alphamap_pars_fragment:tA,alphatest_fragment:eA,alphatest_pars_fragment:nA,aomap_fragment:iA,aomap_pars_fragment:aA,batching_pars_vertex:sA,batching_vertex:rA,begin_vertex:oA,beginnormal_vertex:lA,bsdfs:uA,iridescence_fragment:cA,bumpmap_pars_fragment:fA,clipping_planes_fragment:hA,clipping_planes_pars_fragment:dA,clipping_planes_pars_vertex:pA,clipping_planes_vertex:mA,color_fragment:gA,color_pars_fragment:_A,color_pars_vertex:vA,color_vertex:yA,common:xA,cube_uv_reflection_fragment:SA,defaultnormal_vertex:MA,displacementmap_pars_vertex:EA,displacementmap_vertex:TA,emissivemap_fragment:bA,emissivemap_pars_fragment:AA,colorspace_fragment:RA,colorspace_pars_fragment:wA,envmap_fragment:CA,envmap_common_pars_fragment:DA,envmap_pars_fragment:NA,envmap_pars_vertex:UA,envmap_physical_pars_fragment:kA,envmap_vertex:LA,fog_vertex:OA,fog_pars_vertex:IA,fog_fragment:PA,fog_pars_fragment:BA,gradientmap_pars_fragment:zA,lightmap_pars_fragment:FA,lights_lambert_fragment:HA,lights_lambert_pars_fragment:GA,lights_pars_begin:VA,lights_toon_fragment:XA,lights_toon_pars_fragment:qA,lights_phong_fragment:WA,lights_phong_pars_fragment:YA,lights_physical_fragment:jA,lights_physical_pars_fragment:KA,lights_fragment_begin:ZA,lights_fragment_maps:QA,lights_fragment_end:JA,logdepthbuf_fragment:$A,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:n1,map_fragment:i1,map_pars_fragment:a1,map_particle_fragment:s1,map_particle_pars_fragment:r1,metalnessmap_fragment:o1,metalnessmap_pars_fragment:l1,morphinstance_vertex:u1,morphcolor_vertex:c1,morphnormal_vertex:f1,morphtarget_pars_vertex:h1,morphtarget_vertex:d1,normal_fragment_begin:p1,normal_fragment_maps:m1,normal_pars_fragment:g1,normal_pars_vertex:_1,normal_vertex:v1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:S1,clearcoat_pars_fragment:M1,iridescence_pars_fragment:E1,opaque_fragment:T1,packing:b1,premultiplied_alpha_fragment:A1,project_vertex:R1,dithering_fragment:w1,dithering_pars_fragment:C1,roughnessmap_fragment:D1,roughnessmap_pars_fragment:N1,shadowmap_pars_fragment:U1,shadowmap_pars_vertex:L1,shadowmap_vertex:O1,shadowmask_pars_fragment:I1,skinbase_vertex:P1,skinning_pars_vertex:B1,skinning_vertex:z1,skinnormal_vertex:F1,specularmap_fragment:H1,specularmap_pars_fragment:G1,tonemapping_fragment:V1,tonemapping_pars_fragment:k1,transmission_fragment:X1,transmission_pars_fragment:q1,uv_pars_fragment:W1,uv_pars_vertex:Y1,uv_vertex:j1,worldpos_vertex:K1,background_vert:Z1,background_frag:Q1,backgroundCube_vert:J1,backgroundCube_frag:$1,cube_vert:tR,cube_frag:eR,depth_vert:nR,depth_frag:iR,distanceRGBA_vert:aR,distanceRGBA_frag:sR,equirect_vert:rR,equirect_frag:oR,linedashed_vert:lR,linedashed_frag:uR,meshbasic_vert:cR,meshbasic_frag:fR,meshlambert_vert:hR,meshlambert_frag:dR,meshmatcap_vert:pR,meshmatcap_frag:mR,meshnormal_vert:gR,meshnormal_frag:_R,meshphong_vert:vR,meshphong_frag:yR,meshphysical_vert:xR,meshphysical_frag:SR,meshtoon_vert:MR,meshtoon_frag:ER,points_vert:TR,points_frag:bR,shadow_vert:AR,shadow_frag:RR,sprite_vert:wR,sprite_frag:CR},Ct={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},aa={basic:{uniforms:Wn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Wn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Wn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Wn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Wn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Wn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Wn([Ct.points,Ct.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Wn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Wn([Ct.common,Ct.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Wn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Wn([Ct.sprite,Ct.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Wn([Ct.common,Ct.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Wn([Ct.lights,Ct.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};aa.physical={uniforms:Wn([aa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Vc={r:0,b:0,g:0},sr=new oa,DR=new ce;function NR(l,t,i,s,o,u,f){const d=new ie(0);let p=u===!0?0:1,m,_,g=null,v=0,S=null;function E(U){let O=U.isScene===!0?U.background:null;return O&&O.isTexture&&(O=(U.backgroundBlurriness>0?i:t).get(O)),O}function T(U){let O=!1;const C=E(U);C===null?y(d,p):C&&C.isColor&&(y(C,1),O=!0);const F=l.xr.getEnvironmentBlendMode();F==="additive"?s.buffers.color.setClear(0,0,0,1,f):F==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,f),(l.autoClear||O)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),l.clear(l.autoClearColor,l.autoClearDepth,l.autoClearStencil))}function M(U,O){const C=E(O);C&&(C.isCubeTexture||C.mapping===df)?(_===void 0&&(_=new ii(new tu(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:wo(aa.backgroundCube.uniforms),vertexShader:aa.backgroundCube.vertexShader,fragmentShader:aa.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(F,B,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(_)),sr.copy(O.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),_.material.uniforms.envMap.value=C,_.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(DR.makeRotationFromEuler(sr)),_.material.toneMapped=we.getTransfer(C.colorSpace)!==Xe,(g!==C||v!==C.version||S!==l.toneMapping)&&(_.material.needsUpdate=!0,g=C,v=C.version,S=l.toneMapping),_.layers.enableAll(),U.unshift(_,_.geometry,_.material,0,0,null)):C&&C.isTexture&&(m===void 0&&(m=new ii(new mf(2,2),new qi({name:"BackgroundMaterial",uniforms:wo(aa.background.uniforms),vertexShader:aa.background.vertexShader,fragmentShader:aa.background.fragmentShader,side:Va,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=C,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.toneMapped=we.getTransfer(C.colorSpace)!==Xe,C.matrixAutoUpdate===!0&&C.updateMatrix(),m.material.uniforms.uvTransform.value.copy(C.matrix),(g!==C||v!==C.version||S!==l.toneMapping)&&(m.material.needsUpdate=!0,g=C,v=C.version,S=l.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null))}function y(U,O){U.getRGB(Vc,rS(l)),s.buffers.color.setClear(Vc.r,Vc.g,Vc.b,O,f)}return{getClearColor:function(){return d},setClearColor:function(U,O=1){d.set(U),p=O,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(U){p=U,y(d,p)},render:T,addToRenderList:M}}function UR(l,t){const i=l.getParameter(l.MAX_VERTEX_ATTRIBS),s={},o=v(null);let u=o,f=!1;function d(R,H,st,$,lt){let ft=!1;const X=g($,st,H);u!==X&&(u=X,m(u.object)),ft=S(R,$,st,lt),ft&&E(R,$,st,lt),lt!==null&&t.update(lt,l.ELEMENT_ARRAY_BUFFER),(ft||f)&&(f=!1,C(R,H,st,$),lt!==null&&l.bindBuffer(l.ELEMENT_ARRAY_BUFFER,t.get(lt).buffer))}function p(){return l.createVertexArray()}function m(R){return l.bindVertexArray(R)}function _(R){return l.deleteVertexArray(R)}function g(R,H,st){const $=st.wireframe===!0;let lt=s[R.id];lt===void 0&&(lt={},s[R.id]=lt);let ft=lt[H.id];ft===void 0&&(ft={},lt[H.id]=ft);let X=ft[$];return X===void 0&&(X=v(p()),ft[$]=X),X}function v(R){const H=[],st=[],$=[];for(let lt=0;lt<i;lt++)H[lt]=0,st[lt]=0,$[lt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:st,attributeDivisors:$,object:R,attributes:{},index:null}}function S(R,H,st,$){const lt=u.attributes,ft=H.attributes;let X=0;const at=st.getAttributes();for(const j in at)if(at[j].location>=0){const _t=lt[j];let Bt=ft[j];if(Bt===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(Bt=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(Bt=R.instanceColor)),_t===void 0||_t.attribute!==Bt||Bt&&_t.data!==Bt.data)return!0;X++}return u.attributesNum!==X||u.index!==$}function E(R,H,st,$){const lt={},ft=H.attributes;let X=0;const at=st.getAttributes();for(const j in at)if(at[j].location>=0){let _t=ft[j];_t===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(_t=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(_t=R.instanceColor));const Bt={};Bt.attribute=_t,_t&&_t.data&&(Bt.data=_t.data),lt[j]=Bt,X++}u.attributes=lt,u.attributesNum=X,u.index=$}function T(){const R=u.newAttributes;for(let H=0,st=R.length;H<st;H++)R[H]=0}function M(R){y(R,0)}function y(R,H){const st=u.newAttributes,$=u.enabledAttributes,lt=u.attributeDivisors;st[R]=1,$[R]===0&&(l.enableVertexAttribArray(R),$[R]=1),lt[R]!==H&&(l.vertexAttribDivisor(R,H),lt[R]=H)}function U(){const R=u.newAttributes,H=u.enabledAttributes;for(let st=0,$=H.length;st<$;st++)H[st]!==R[st]&&(l.disableVertexAttribArray(st),H[st]=0)}function O(R,H,st,$,lt,ft,X){X===!0?l.vertexAttribIPointer(R,H,st,lt,ft):l.vertexAttribPointer(R,H,st,$,lt,ft)}function C(R,H,st,$){T();const lt=$.attributes,ft=st.getAttributes(),X=H.defaultAttributeValues;for(const at in ft){const j=ft[at];if(j.location>=0){let yt=lt[at];if(yt===void 0&&(at==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),at==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor)),yt!==void 0){const _t=yt.normalized,Bt=yt.itemSize,te=t.get(yt);if(te===void 0)continue;const ve=te.buffer,N=te.type,Y=te.bytesPerElement,mt=N===l.INT||N===l.UNSIGNED_INT||yt.gpuType===bm;if(yt.isInterleavedBufferAttribute){const ct=yt.data,Tt=ct.stride,wt=yt.offset;if(ct.isInstancedInterleavedBuffer){for(let zt=0;zt<j.locationSize;zt++)y(j.location+zt,ct.meshPerAttribute);R.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let zt=0;zt<j.locationSize;zt++)M(j.location+zt);l.bindBuffer(l.ARRAY_BUFFER,ve);for(let zt=0;zt<j.locationSize;zt++)O(j.location+zt,Bt/j.locationSize,N,_t,Tt*Y,(wt+Bt/j.locationSize*zt)*Y,mt)}else{if(yt.isInstancedBufferAttribute){for(let ct=0;ct<j.locationSize;ct++)y(j.location+ct,yt.meshPerAttribute);R.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ct=0;ct<j.locationSize;ct++)M(j.location+ct);l.bindBuffer(l.ARRAY_BUFFER,ve);for(let ct=0;ct<j.locationSize;ct++)O(j.location+ct,Bt/j.locationSize,N,_t,Bt*Y,Bt/j.locationSize*ct*Y,mt)}}else if(X!==void 0){const _t=X[at];if(_t!==void 0)switch(_t.length){case 2:l.vertexAttrib2fv(j.location,_t);break;case 3:l.vertexAttrib3fv(j.location,_t);break;case 4:l.vertexAttrib4fv(j.location,_t);break;default:l.vertexAttrib1fv(j.location,_t)}}}}U()}function F(){z();for(const R in s){const H=s[R];for(const st in H){const $=H[st];for(const lt in $)_($[lt].object),delete $[lt];delete H[st]}delete s[R]}}function B(R){if(s[R.id]===void 0)return;const H=s[R.id];for(const st in H){const $=H[st];for(const lt in $)_($[lt].object),delete $[lt];delete H[st]}delete s[R.id]}function L(R){for(const H in s){const st=s[H];if(st[R.id]===void 0)continue;const $=st[R.id];for(const lt in $)_($[lt].object),delete $[lt];delete st[R.id]}}function z(){D(),f=!0,u!==o&&(u=o,m(u.object))}function D(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:z,resetDefaultState:D,dispose:F,releaseStatesOfGeometry:B,releaseStatesOfProgram:L,initAttributes:T,enableAttribute:M,disableUnusedAttributes:U}}function LR(l,t,i){let s;function o(m){s=m}function u(m,_){l.drawArrays(s,m,_),i.update(_,s,1)}function f(m,_,g){g!==0&&(l.drawArraysInstanced(s,m,_,g),i.update(_,s,g))}function d(m,_,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,g);let S=0;for(let E=0;E<g;E++)S+=_[E];i.update(S,s,1)}function p(m,_,g,v){if(g===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)f(m[E],_[E],v[E]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,_,0,v,0,g);let E=0;for(let T=0;T<g;T++)E+=_[T]*v[T];i.update(E,s,1)}}this.setMode=o,this.render=u,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function OR(l,t,i,s){let o;function u(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");o=l.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function f(L){return!(L!==Ui&&s.convert(L)!==l.getParameter(l.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const z=L===Jl&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==ka&&s.convert(L)!==l.getParameter(l.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ki&&!z)}function p(L){if(L==="highp"){if(l.getShaderPrecisionFormat(l.VERTEX_SHADER,l.HIGH_FLOAT).precision>0&&l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&l.getShaderPrecisionFormat(l.VERTEX_SHADER,l.MEDIUM_FLOAT).precision>0&&l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.logarithmicDepthBuffer===!0,v=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),S=l.getParameter(l.MAX_TEXTURE_IMAGE_UNITS),E=l.getParameter(l.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=l.getParameter(l.MAX_TEXTURE_SIZE),M=l.getParameter(l.MAX_CUBE_MAP_TEXTURE_SIZE),y=l.getParameter(l.MAX_VERTEX_ATTRIBS),U=l.getParameter(l.MAX_VERTEX_UNIFORM_VECTORS),O=l.getParameter(l.MAX_VARYING_VECTORS),C=l.getParameter(l.MAX_FRAGMENT_UNIFORM_VECTORS),F=E>0,B=l.getParameter(l.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:S,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:U,maxVaryings:O,maxFragmentUniforms:C,vertexTextures:F,maxSamples:B}}function IR(l){const t=this;let i=null,s=0,o=!1,u=!1;const f=new As,d=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const S=g.length!==0||v||s!==0||o;return o=v,s=g.length,S},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,v){i=_(g,v,0)},this.setState=function(g,v,S){const E=g.clippingPlanes,T=g.clipIntersection,M=g.clipShadows,y=l.get(g);if(!o||E===null||E.length===0||u&&!M)u?_(null):m();else{const U=u?0:s,O=U*4;let C=y.clippingState||null;p.value=C,C=_(E,v,O,S);for(let F=0;F!==O;++F)C[F]=i[F];y.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=U}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function _(g,v,S,E){const T=g!==null?g.length:0;let M=null;if(T!==0){if(M=p.value,E!==!0||M===null){const y=S+T*4,U=v.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<y)&&(M=new Float32Array(y));for(let O=0,C=S;O!==T;++O,C+=4)f.copy(g[O]).applyMatrix4(U,d),f.normal.toArray(M,C),M[C+3]=f.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,M}}function PR(l){let t=new WeakMap;function i(f,d){return d===Gp?f.mapping=Mo:d===Vp&&(f.mapping=Eo),f}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===Gp||d===Vp)if(t.has(f)){const p=t.get(f).texture;return i(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new Yb(p.height);return m.fromEquirectangularTexture(l,f),t.set(f,m),f.addEventListener("dispose",o),i(m.texture,f.mapping)}else return null}}return f}function o(f){const d=f.target;d.removeEventListener("dispose",o);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){t=new WeakMap}return{get:s,dispose:u}}class Im extends oS{constructor(t=-1,i=1,s=1,o=-1,u=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=o,this.near=u,this.far=f,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,o,u,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let u=s-t,f=s+t,d=o+i,p=o-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,f=u+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(u,f,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const go=4,zy=[.125,.215,.35,.446,.526,.582],cr=20,mp=new Im,Fy=new ie;let gp=null,_p=0,vp=0,yp=!1;const lr=(1+Math.sqrt(5))/2,po=1/lr,Hy=[new Q(-lr,po,0),new Q(lr,po,0),new Q(-po,0,lr),new Q(po,0,lr),new Q(0,lr,-po),new Q(0,lr,po),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)];class Gy{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,o=100){gp=this._renderer.getRenderTarget(),_p=this._renderer.getActiveCubeFace(),vp=this._renderer.getActiveMipmapLevel(),yp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(t,s,o,u),i>0&&this._blur(u,0,0,i),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ky(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gp,_p,vp),this._renderer.xr.enabled=yp,t.scissorTest=!1,kc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Mo||t.mapping===Eo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gp=this._renderer.getRenderTarget(),_p=this._renderer.getActiveCubeFace(),vp=this._renderer.getActiveMipmapLevel(),yp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:Jl,format:Ui,colorSpace:Kn,depthBuffer:!1},o=Vy(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vy(t,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=BR(u)),this._blurMaterial=zR(u,t,i)}return o}_compileMaterial(t){const i=new ii(this._lodPlanes[0],t);this._renderer.compile(i,mp)}_sceneToCubeUV(t,i,s,o){const d=new Yn(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,v=_.toneMapping;_.getClearColor(Fy),_.toneMapping=Ns,_.autoClear=!1;const S=new fr({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),E=new ii(new tu,S);let T=!1;const M=t.background;M?M.isColor&&(S.color.copy(M),t.background=null,T=!0):(S.color.copy(Fy),T=!0);for(let y=0;y<6;y++){const U=y%3;U===0?(d.up.set(0,p[y],0),d.lookAt(m[y],0,0)):U===1?(d.up.set(0,0,p[y]),d.lookAt(0,m[y],0)):(d.up.set(0,p[y],0),d.lookAt(0,0,m[y]));const O=this._cubeSize;kc(o,U*O,y>2?O:0,O,O),_.setRenderTarget(o),T&&_.render(E,d),_.render(t,d)}E.geometry.dispose(),E.material.dispose(),_.toneMapping=v,_.autoClear=g,t.background=M}_textureToCubeUV(t,i){const s=this._renderer,o=t.mapping===Mo||t.mapping===Eo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xy()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ky());const u=o?this._cubemapMaterial:this._equirectMaterial,f=new ii(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=t;const p=this._cubeSize;kc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(f,mp)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const o=this._lodPlanes.length;for(let u=1;u<o;u++){const f=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=Hy[(o-u-1)%Hy.length];this._blur(t,u-1,u,f,d)}i.autoClear=s}_blur(t,i,s,o,u){const f=this._pingPongRenderTarget;this._halfBlur(t,f,i,s,o,"latitudinal",u),this._halfBlur(f,t,s,s,o,"longitudinal",u)}_halfBlur(t,i,s,o,u,f,d){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new ii(this._lodPlanes[o],m),v=m.uniforms,S=this._sizeLods[s]-1,E=isFinite(u)?Math.PI/(2*S):2*Math.PI/(2*cr-1),T=u/E,M=isFinite(u)?1+Math.floor(_*T):cr;M>cr&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${cr}`);const y=[];let U=0;for(let L=0;L<cr;++L){const z=L/T,D=Math.exp(-z*z/2);y.push(D),L===0?U+=D:L<M&&(U+=2*D)}for(let L=0;L<y.length;L++)y[L]=y[L]/U;v.envMap.value=t.texture,v.samples.value=M,v.weights.value=y,v.latitudinal.value=f==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:O}=this;v.dTheta.value=E,v.mipInt.value=O-s;const C=this._sizeLods[o],F=3*C*(o>O-go?o-O+go:0),B=4*(this._cubeSize-C);kc(i,F,B,3*C,2*C),p.setRenderTarget(i),p.render(g,mp)}}function BR(l){const t=[],i=[],s=[];let o=l;const u=l-go+1+zy.length;for(let f=0;f<u;f++){const d=Math.pow(2,o);i.push(d);let p=1/d;f>l-go?p=zy[f-l+go-1]:f===0&&(p=0),s.push(p);const m=1/(d-2),_=-m,g=1+m,v=[_,_,g,_,g,g,_,_,g,g,_,g],S=6,E=6,T=3,M=2,y=1,U=new Float32Array(T*E*S),O=new Float32Array(M*E*S),C=new Float32Array(y*E*S);for(let B=0;B<S;B++){const L=B%3*2/3-1,z=B>2?0:-1,D=[L,z,0,L+2/3,z,0,L+2/3,z+1,0,L,z,0,L+2/3,z+1,0,L,z+1,0];U.set(D,T*E*B),O.set(v,M*E*B);const R=[B,B,B,B,B,B];C.set(R,y*E*B)}const F=new vi;F.setAttribute("position",new tn(U,T)),F.setAttribute("uv",new tn(O,M)),F.setAttribute("faceIndex",new tn(C,y)),t.push(F),o>go&&o--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function Vy(l,t,i){const s=new pr(l,t,i);return s.texture.mapping=df,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function kc(l,t,i,s,o){l.viewport.set(t,i,s,o),l.scissor.set(t,i,s,o)}function zR(l,t,i){const s=new Float32Array(cr),o=new Q(0,1,0);return new qi({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${l}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Pm(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function ky(){return new qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pm(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Xy(){return new qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Pm(){return`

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
	`}function FR(l){let t=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===Gp||p===Vp,_=p===Mo||p===Eo;if(m||_){let g=t.get(d);const v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return i===null&&(i=new Gy(l)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return m&&S&&S.height>0||_&&S&&o(S)?(i===null&&(i=new Gy(l)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d){let p=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function HR(l){const t={};function i(s){if(t[s]!==void 0)return t[s];let o;switch(s){case"WEBGL_depth_texture":o=l.getExtension("WEBGL_depth_texture")||l.getExtension("MOZ_WEBGL_depth_texture")||l.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=l.getExtension("EXT_texture_filter_anisotropic")||l.getExtension("MOZ_EXT_texture_filter_anisotropic")||l.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=l.getExtension("WEBGL_compressed_texture_s3tc")||l.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||l.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=l.getExtension("WEBGL_compressed_texture_pvrtc")||l.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=l.getExtension(s)}return t[s]=o,o}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const o=i(s);return o===null&&Gl("THREE.WebGLRenderer: "+s+" extension not supported."),o}}}function GR(l,t,i,s){const o={},u=new WeakMap;function f(g){const v=g.target;v.index!==null&&t.remove(v.index);for(const E in v.attributes)t.remove(v.attributes[E]);for(const E in v.morphAttributes){const T=v.morphAttributes[E];for(let M=0,y=T.length;M<y;M++)t.remove(T[M])}v.removeEventListener("dispose",f),delete o[v.id];const S=u.get(v);S&&(t.remove(S),u.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function d(g,v){return o[v.id]===!0||(v.addEventListener("dispose",f),o[v.id]=!0,i.memory.geometries++),v}function p(g){const v=g.attributes;for(const E in v)t.update(v[E],l.ARRAY_BUFFER);const S=g.morphAttributes;for(const E in S){const T=S[E];for(let M=0,y=T.length;M<y;M++)t.update(T[M],l.ARRAY_BUFFER)}}function m(g){const v=[],S=g.index,E=g.attributes.position;let T=0;if(S!==null){const U=S.array;T=S.version;for(let O=0,C=U.length;O<C;O+=3){const F=U[O+0],B=U[O+1],L=U[O+2];v.push(F,B,B,L,L,F)}}else if(E!==void 0){const U=E.array;T=E.version;for(let O=0,C=U.length/3-1;O<C;O+=3){const F=O+0,B=O+1,L=O+2;v.push(F,B,B,L,L,F)}}else return;const M=new(tS(v)?sS:aS)(v,1);M.version=T;const y=u.get(g);y&&t.remove(y),u.set(g,M)}function _(g){const v=u.get(g);if(v){const S=g.index;S!==null&&v.version<S.version&&m(g)}else m(g);return u.get(g)}return{get:d,update:p,getWireframeAttribute:_}}function VR(l,t,i){let s;function o(v){s=v}let u,f;function d(v){u=v.type,f=v.bytesPerElement}function p(v,S){l.drawElements(s,S,u,v*f),i.update(S,s,1)}function m(v,S,E){E!==0&&(l.drawElementsInstanced(s,S,u,v*f,E),i.update(S,s,E))}function _(v,S,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,u,v,0,E);let M=0;for(let y=0;y<E;y++)M+=S[y];i.update(M,s,1)}function g(v,S,E,T){if(E===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<v.length;y++)m(v[y]/f,S[y],T[y]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,u,v,0,T,0,E);let y=0;for(let U=0;U<E;U++)y+=S[U]*T[U];i.update(y,s,1)}}this.setMode=o,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function kR(l){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,f,d){switch(i.calls++,f){case l.TRIANGLES:i.triangles+=d*(u/3);break;case l.LINES:i.lines+=d*(u/2);break;case l.LINE_STRIP:i.lines+=d*(u-1);break;case l.LINE_LOOP:i.lines+=d*u;break;case l.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function o(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:o,update:s}}function XR(l,t,i){const s=new WeakMap,o=new Oe;function u(f,d,p){const m=f.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let v=s.get(d);if(v===void 0||v.count!==g){let R=function(){z.dispose(),s.delete(d),d.removeEventListener("dispose",R)};var S=R;v!==void 0&&v.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let C=0;E===!0&&(C=1),T===!0&&(C=2),M===!0&&(C=3);let F=d.attributes.position.count*C,B=1;F>t.maxTextureSize&&(B=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const L=new Float32Array(F*B*4*g),z=new nS(L,F,B,g);z.type=ki,z.needsUpdate=!0;const D=C*4;for(let H=0;H<g;H++){const st=y[H],$=U[H],lt=O[H],ft=F*B*4*H;for(let X=0;X<st.count;X++){const at=X*D;E===!0&&(o.fromBufferAttribute(st,X),L[ft+at+0]=o.x,L[ft+at+1]=o.y,L[ft+at+2]=o.z,L[ft+at+3]=0),T===!0&&(o.fromBufferAttribute($,X),L[ft+at+4]=o.x,L[ft+at+5]=o.y,L[ft+at+6]=o.z,L[ft+at+7]=0),M===!0&&(o.fromBufferAttribute(lt,X),L[ft+at+8]=o.x,L[ft+at+9]=o.y,L[ft+at+10]=o.z,L[ft+at+11]=lt.itemSize===4?o.w:1)}}v={count:g,texture:z,size:new he(F,B)},s.set(d,v),d.addEventListener("dispose",R)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(l,"morphTexture",f.morphTexture,i);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const T=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(l,"morphTargetBaseInfluence",T),p.getUniforms().setValue(l,"morphTargetInfluences",m)}p.getUniforms().setValue(l,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(l,"morphTargetsTextureSize",v.size)}return{update:u}}function qR(l,t,i,s){let o=new WeakMap;function u(p){const m=s.render.frame,_=p.geometry,g=t.get(p,_);if(o.get(g)!==m&&(t.update(g),o.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),o.get(p)!==m&&(i.update(p.instanceMatrix,l.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,l.ARRAY_BUFFER),o.set(p,m))),p.isSkinnedMesh){const v=p.skeleton;o.get(v)!==m&&(v.update(),o.set(v,m))}return g}function f(){o=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:u,dispose:f}}class cS extends En{constructor(t,i,s,o,u,f,d,p,m,_=vo){if(_!==vo&&_!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&_===vo&&(s=dr),s===void 0&&_===Ao&&(s=bo),super(null,o,u,f,d,p,_,s,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:jn,this.minFilter=p!==void 0?p:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const fS=new En,qy=new cS(1,1),hS=new nS,dS=new Nb,pS=new lS,Wy=[],Yy=[],jy=new Float32Array(16),Ky=new Float32Array(9),Zy=new Float32Array(4);function Lo(l,t,i){const s=l[0];if(s<=0||s>0)return l;const o=t*i;let u=Wy[o];if(u===void 0&&(u=new Float32Array(o),Wy[o]=u),t!==0){s.toArray(u,0);for(let f=1,d=0;f!==t;++f)d+=i,l[f].toArray(u,d)}return u}function mn(l,t){if(l.length!==t.length)return!1;for(let i=0,s=l.length;i<s;i++)if(l[i]!==t[i])return!1;return!0}function gn(l,t){for(let i=0,s=t.length;i<s;i++)l[i]=t[i]}function gf(l,t){let i=Yy[t];i===void 0&&(i=new Int32Array(t),Yy[t]=i);for(let s=0;s!==t;++s)i[s]=l.allocateTextureUnit();return i}function WR(l,t){const i=this.cache;i[0]!==t&&(l.uniform1f(this.addr,t),i[0]=t)}function YR(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(l.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(mn(i,t))return;l.uniform2fv(this.addr,t),gn(i,t)}}function jR(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(l.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(l.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(mn(i,t))return;l.uniform3fv(this.addr,t),gn(i,t)}}function KR(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(l.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(mn(i,t))return;l.uniform4fv(this.addr,t),gn(i,t)}}function ZR(l,t){const i=this.cache,s=t.elements;if(s===void 0){if(mn(i,t))return;l.uniformMatrix2fv(this.addr,!1,t),gn(i,t)}else{if(mn(i,s))return;Zy.set(s),l.uniformMatrix2fv(this.addr,!1,Zy),gn(i,s)}}function QR(l,t){const i=this.cache,s=t.elements;if(s===void 0){if(mn(i,t))return;l.uniformMatrix3fv(this.addr,!1,t),gn(i,t)}else{if(mn(i,s))return;Ky.set(s),l.uniformMatrix3fv(this.addr,!1,Ky),gn(i,s)}}function JR(l,t){const i=this.cache,s=t.elements;if(s===void 0){if(mn(i,t))return;l.uniformMatrix4fv(this.addr,!1,t),gn(i,t)}else{if(mn(i,s))return;jy.set(s),l.uniformMatrix4fv(this.addr,!1,jy),gn(i,s)}}function $R(l,t){const i=this.cache;i[0]!==t&&(l.uniform1i(this.addr,t),i[0]=t)}function tw(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(l.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(mn(i,t))return;l.uniform2iv(this.addr,t),gn(i,t)}}function ew(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(l.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(mn(i,t))return;l.uniform3iv(this.addr,t),gn(i,t)}}function nw(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(l.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(mn(i,t))return;l.uniform4iv(this.addr,t),gn(i,t)}}function iw(l,t){const i=this.cache;i[0]!==t&&(l.uniform1ui(this.addr,t),i[0]=t)}function aw(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(l.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(mn(i,t))return;l.uniform2uiv(this.addr,t),gn(i,t)}}function sw(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(l.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(mn(i,t))return;l.uniform3uiv(this.addr,t),gn(i,t)}}function rw(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(l.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(mn(i,t))return;l.uniform4uiv(this.addr,t),gn(i,t)}}function ow(l,t,i){const s=this.cache,o=i.allocateTextureUnit();s[0]!==o&&(l.uniform1i(this.addr,o),s[0]=o);let u;this.type===l.SAMPLER_2D_SHADOW?(qy.compareFunction=$x,u=qy):u=fS,i.setTexture2D(t||u,o)}function lw(l,t,i){const s=this.cache,o=i.allocateTextureUnit();s[0]!==o&&(l.uniform1i(this.addr,o),s[0]=o),i.setTexture3D(t||dS,o)}function uw(l,t,i){const s=this.cache,o=i.allocateTextureUnit();s[0]!==o&&(l.uniform1i(this.addr,o),s[0]=o),i.setTextureCube(t||pS,o)}function cw(l,t,i){const s=this.cache,o=i.allocateTextureUnit();s[0]!==o&&(l.uniform1i(this.addr,o),s[0]=o),i.setTexture2DArray(t||hS,o)}function fw(l){switch(l){case 5126:return WR;case 35664:return YR;case 35665:return jR;case 35666:return KR;case 35674:return ZR;case 35675:return QR;case 35676:return JR;case 5124:case 35670:return $R;case 35667:case 35671:return tw;case 35668:case 35672:return ew;case 35669:case 35673:return nw;case 5125:return iw;case 36294:return aw;case 36295:return sw;case 36296:return rw;case 35678:case 36198:case 36298:case 36306:case 35682:return ow;case 35679:case 36299:case 36307:return lw;case 35680:case 36300:case 36308:case 36293:return uw;case 36289:case 36303:case 36311:case 36292:return cw}}function hw(l,t){l.uniform1fv(this.addr,t)}function dw(l,t){const i=Lo(t,this.size,2);l.uniform2fv(this.addr,i)}function pw(l,t){const i=Lo(t,this.size,3);l.uniform3fv(this.addr,i)}function mw(l,t){const i=Lo(t,this.size,4);l.uniform4fv(this.addr,i)}function gw(l,t){const i=Lo(t,this.size,4);l.uniformMatrix2fv(this.addr,!1,i)}function _w(l,t){const i=Lo(t,this.size,9);l.uniformMatrix3fv(this.addr,!1,i)}function vw(l,t){const i=Lo(t,this.size,16);l.uniformMatrix4fv(this.addr,!1,i)}function yw(l,t){l.uniform1iv(this.addr,t)}function xw(l,t){l.uniform2iv(this.addr,t)}function Sw(l,t){l.uniform3iv(this.addr,t)}function Mw(l,t){l.uniform4iv(this.addr,t)}function Ew(l,t){l.uniform1uiv(this.addr,t)}function Tw(l,t){l.uniform2uiv(this.addr,t)}function bw(l,t){l.uniform3uiv(this.addr,t)}function Aw(l,t){l.uniform4uiv(this.addr,t)}function Rw(l,t,i){const s=this.cache,o=t.length,u=gf(i,o);mn(s,u)||(l.uniform1iv(this.addr,u),gn(s,u));for(let f=0;f!==o;++f)i.setTexture2D(t[f]||fS,u[f])}function ww(l,t,i){const s=this.cache,o=t.length,u=gf(i,o);mn(s,u)||(l.uniform1iv(this.addr,u),gn(s,u));for(let f=0;f!==o;++f)i.setTexture3D(t[f]||dS,u[f])}function Cw(l,t,i){const s=this.cache,o=t.length,u=gf(i,o);mn(s,u)||(l.uniform1iv(this.addr,u),gn(s,u));for(let f=0;f!==o;++f)i.setTextureCube(t[f]||pS,u[f])}function Dw(l,t,i){const s=this.cache,o=t.length,u=gf(i,o);mn(s,u)||(l.uniform1iv(this.addr,u),gn(s,u));for(let f=0;f!==o;++f)i.setTexture2DArray(t[f]||hS,u[f])}function Nw(l){switch(l){case 5126:return hw;case 35664:return dw;case 35665:return pw;case 35666:return mw;case 35674:return gw;case 35675:return _w;case 35676:return vw;case 5124:case 35670:return yw;case 35667:case 35671:return xw;case 35668:case 35672:return Sw;case 35669:case 35673:return Mw;case 5125:return Ew;case 36294:return Tw;case 36295:return bw;case 36296:return Aw;case 35678:case 36198:case 36298:case 36306:case 35682:return Rw;case 35679:case 36299:case 36307:return ww;case 35680:case 36300:case 36308:case 36293:return Cw;case 36289:case 36303:case 36311:case 36292:return Dw}}class Uw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=fw(i.type)}}class Lw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Nw(i.type)}}class Ow{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const o=this.seq;for(let u=0,f=o.length;u!==f;++u){const d=o[u];d.setValue(t,i[d.id],s)}}}const xp=/(\w+)(\])?(\[|\.)?/g;function Qy(l,t){l.seq.push(t),l.map[t.id]=t}function Iw(l,t,i){const s=l.name,o=s.length;for(xp.lastIndex=0;;){const u=xp.exec(s),f=xp.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&f+2===o){Qy(i,m===void 0?new Uw(d,l,t):new Lw(d,l,t));break}else{let g=i.map[d];g===void 0&&(g=new Ow(d),Qy(i,g)),i=g}}}class of{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){const u=t.getActiveUniform(i,o),f=t.getUniformLocation(i,u.name);Iw(u,f,this)}}setValue(t,i,s,o){const u=this.map[i];u!==void 0&&u.setValue(t,s,o)}setOptional(t,i,s){const o=i[s];o!==void 0&&this.setValue(t,s,o)}static upload(t,i,s,o){for(let u=0,f=i.length;u!==f;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,o)}}static seqWithValue(t,i){const s=[];for(let o=0,u=t.length;o!==u;++o){const f=t[o];f.id in i&&s.push(f)}return s}}function Jy(l,t,i){const s=l.createShader(t);return l.shaderSource(s,i),l.compileShader(s),s}const Pw=37297;let Bw=0;function zw(l,t){const i=l.split(`
`),s=[],o=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let f=o;f<u;f++){const d=f+1;s.push(`${d===t?">":" "} ${d}: ${i[f]}`)}return s.join(`
`)}const $y=new fe;function Fw(l){we._getMatrix($y,we.workingColorSpace,l);const t=`mat3( ${$y.elements.map(i=>i.toFixed(4))} )`;switch(we.getTransfer(l)){case pf:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",l),[t,"LinearTransferOETF"]}}function tx(l,t,i){const s=l.getShaderParameter(t,l.COMPILE_STATUS),o=l.getShaderInfoLog(t).trim();if(s&&o==="")return"";const u=/ERROR: 0:(\d+)/.exec(o);if(u){const f=parseInt(u[1]);return i.toUpperCase()+`

`+o+`

`+zw(l.getShaderSource(t),f)}else return o}function Hw(l,t){const i=Fw(t);return[`vec4 ${l}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Gw(l,t){let i;switch(t){case HT:i="Linear";break;case GT:i="Reinhard";break;case VT:i="Cineon";break;case kT:i="ACESFilmic";break;case qT:i="AgX";break;case WT:i="Neutral";break;case XT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+l+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Xc=new Q;function Vw(){we.getLuminanceCoefficients(Xc);const l=Xc.x.toFixed(4),t=Xc.y.toFixed(4),i=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${l}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kw(l){return[l.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",l.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vl).join(`
`)}function Xw(l){const t=[];for(const i in l){const s=l[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function qw(l,t){const i={},s=l.getProgramParameter(t,l.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const u=l.getActiveAttrib(t,o),f=u.name;let d=1;u.type===l.FLOAT_MAT2&&(d=2),u.type===l.FLOAT_MAT3&&(d=3),u.type===l.FLOAT_MAT4&&(d=4),i[f]={type:u.type,location:l.getAttribLocation(t,f),locationSize:d}}return i}function Vl(l){return l!==""}function ex(l,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return l.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nx(l,t){return l.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ww=/^[ \t]*#include +<([\w\d./]+)>/gm;function _m(l){return l.replace(Ww,jw)}const Yw=new Map;function jw(l,t){let i=pe[t];if(i===void 0){const s=Yw.get(t);if(s!==void 0)i=pe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return _m(i)}const Kw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ix(l){return l.replace(Kw,Zw)}function Zw(l,t,i,s){let o="";for(let u=parseInt(t);u<parseInt(i);u++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return o}function ax(l){let t=`precision ${l.precision} float;
	precision ${l.precision} int;
	precision ${l.precision} sampler2D;
	precision ${l.precision} samplerCube;
	precision ${l.precision} sampler3D;
	precision ${l.precision} sampler2DArray;
	precision ${l.precision} sampler2DShadow;
	precision ${l.precision} samplerCubeShadow;
	precision ${l.precision} sampler2DArrayShadow;
	precision ${l.precision} isampler2D;
	precision ${l.precision} isampler3D;
	precision ${l.precision} isamplerCube;
	precision ${l.precision} isampler2DArray;
	precision ${l.precision} usampler2D;
	precision ${l.precision} usampler3D;
	precision ${l.precision} usamplerCube;
	precision ${l.precision} usampler2DArray;
	`;return l.precision==="highp"?t+=`
#define HIGH_PRECISION`:l.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:l.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Qw(l){let t="SHADOWMAP_TYPE_BASIC";return l.shadowMapType===zx?t="SHADOWMAP_TYPE_PCF":l.shadowMapType===yT?t="SHADOWMAP_TYPE_PCF_SOFT":l.shadowMapType===Pa&&(t="SHADOWMAP_TYPE_VSM"),t}function Jw(l){let t="ENVMAP_TYPE_CUBE";if(l.envMap)switch(l.envMapMode){case Mo:case Eo:t="ENVMAP_TYPE_CUBE";break;case df:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $w(l){let t="ENVMAP_MODE_REFLECTION";if(l.envMap)switch(l.envMapMode){case Eo:t="ENVMAP_MODE_REFRACTION";break}return t}function tC(l){let t="ENVMAP_BLENDING_NONE";if(l.envMap)switch(l.combine){case Fx:t="ENVMAP_BLENDING_MULTIPLY";break;case zT:t="ENVMAP_BLENDING_MIX";break;case FT:t="ENVMAP_BLENDING_ADD";break}return t}function eC(l){const t=l.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function nC(l,t,i,s){const o=l.getContext(),u=i.defines;let f=i.vertexShader,d=i.fragmentShader;const p=Qw(i),m=Jw(i),_=$w(i),g=tC(i),v=eC(i),S=kw(i),E=Xw(u),T=o.createProgram();let M,y,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Vl).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Vl).join(`
`),y.length>0&&(y+=`
`)):(M=[ax(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vl).join(`
`),y=[ax(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ns?"#define TONE_MAPPING":"",i.toneMapping!==Ns?pe.tonemapping_pars_fragment:"",i.toneMapping!==Ns?Gw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Hw("linearToOutputTexel",i.outputColorSpace),Vw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Vl).join(`
`)),f=_m(f),f=ex(f,i),f=nx(f,i),d=_m(d),d=ex(d,i),d=nx(d,i),f=ix(f),d=ix(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",i.glslVersion===gy?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===gy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const O=U+M+f,C=U+y+d,F=Jy(o,o.VERTEX_SHADER,O),B=Jy(o,o.FRAGMENT_SHADER,C);o.attachShader(T,F),o.attachShader(T,B),i.index0AttributeName!==void 0?o.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function L(H){if(l.debug.checkShaderErrors){const st=o.getProgramInfoLog(T).trim(),$=o.getShaderInfoLog(F).trim(),lt=o.getShaderInfoLog(B).trim();let ft=!0,X=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(ft=!1,typeof l.debug.onShaderError=="function")l.debug.onShaderError(o,T,F,B);else{const at=tx(o,F,"vertex"),j=tx(o,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+st+`
`+at+`
`+j)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):($===""||lt==="")&&(X=!1);X&&(H.diagnostics={runnable:ft,programLog:st,vertexShader:{log:$,prefix:M},fragmentShader:{log:lt,prefix:y}})}o.deleteShader(F),o.deleteShader(B),z=new of(o,T),D=qw(o,T)}let z;this.getUniforms=function(){return z===void 0&&L(this),z};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=o.getProgramParameter(T,Pw)),R},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Bw++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=F,this.fragmentShader=B,this}let iC=0;class aC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,o=this._getShaderStage(i),u=this._getShaderStage(s),f=this._getShaderCacheForMaterial(t);return f.has(o)===!1&&(f.add(o),o.usedTimes++),f.has(u)===!1&&(f.add(u),u.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new sC(t),i.set(t,s)),s}}class sC{constructor(t){this.id=iC++,this.code=t,this.usedTimes=0}}function rC(l,t,i,s,o,u,f){const d=new Lm,p=new aC,m=new Set,_=[],g=o.logarithmicDepthBuffer,v=o.vertexTextures;let S=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(D){return m.add(D),D===0?"uv":`uv${D}`}function M(D,R,H,st,$){const lt=st.fog,ft=$.geometry,X=D.isMeshStandardMaterial?st.environment:null,at=(D.isMeshStandardMaterial?i:t).get(D.envMap||X),j=at&&at.mapping===df?at.image.height:null,yt=E[D.type];D.precision!==null&&(S=o.getMaxPrecision(D.precision),S!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",S,"instead."));const _t=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Bt=_t!==void 0?_t.length:0;let te=0;ft.morphAttributes.position!==void 0&&(te=1),ft.morphAttributes.normal!==void 0&&(te=2),ft.morphAttributes.color!==void 0&&(te=3);let ve,N,Y,mt;if(yt){const Ae=aa[yt];ve=Ae.vertexShader,N=Ae.fragmentShader}else ve=D.vertexShader,N=D.fragmentShader,p.update(D),Y=p.getVertexShaderID(D),mt=p.getFragmentShaderID(D);const ct=l.getRenderTarget(),Tt=l.state.buffers.depth.getReversed(),wt=$.isInstancedMesh===!0,zt=$.isBatchedMesh===!0,Et=!!D.map,bt=!!D.matcap,Ue=!!at,J=!!D.aoMap,fn=!!D.lightMap,ae=!!D.bumpMap,Qt=!!D.normalMap,Rt=!!D.displacementMap,Ee=!!D.emissiveMap,Kt=!!D.metalnessMap,I=!!D.roughnessMap,A=D.anisotropy>0,nt=D.clearcoat>0,gt=D.dispersion>0,xt=D.iridescence>0,pt=D.sheen>0,Wt=D.transmission>0,Dt=A&&!!D.anisotropyMap,Ot=nt&&!!D.clearcoatMap,ye=nt&&!!D.clearcoatNormalMap,St=nt&&!!D.clearcoatRoughnessMap,Gt=xt&&!!D.iridescenceMap,Jt=xt&&!!D.iridescenceThicknessMap,ee=pt&&!!D.sheenColorMap,Ht=pt&&!!D.sheenRoughnessMap,_e=!!D.specularMap,oe=!!D.specularColorMap,Ve=!!D.specularIntensityMap,V=Wt&&!!D.transmissionMap,Nt=Wt&&!!D.thicknessMap,ut=!!D.gradientMap,vt=!!D.alphaMap,Ut=D.alphaTest>0,Pt=!!D.alphaHash,se=!!D.extensions;let Ze=Ns;D.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ze=l.toneMapping);const _n={shaderID:yt,shaderType:D.type,shaderName:D.name,vertexShader:ve,fragmentShader:N,defines:D.defines,customVertexShaderID:Y,customFragmentShaderID:mt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:S,batching:zt,batchingColor:zt&&$._colorsTexture!==null,instancing:wt,instancingColor:wt&&$.instanceColor!==null,instancingMorph:wt&&$.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:ct===null?l.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Kn,alphaToCoverage:!!D.alphaToCoverage,map:Et,matcap:bt,envMap:Ue,envMapMode:Ue&&at.mapping,envMapCubeUVHeight:j,aoMap:J,lightMap:fn,bumpMap:ae,normalMap:Qt,displacementMap:v&&Rt,emissiveMap:Ee,normalMapObjectSpace:Qt&&D.normalMapType===JT,normalMapTangentSpace:Qt&&D.normalMapType===Jx,metalnessMap:Kt,roughnessMap:I,anisotropy:A,anisotropyMap:Dt,clearcoat:nt,clearcoatMap:Ot,clearcoatNormalMap:ye,clearcoatRoughnessMap:St,dispersion:gt,iridescence:xt,iridescenceMap:Gt,iridescenceThicknessMap:Jt,sheen:pt,sheenColorMap:ee,sheenRoughnessMap:Ht,specularMap:_e,specularColorMap:oe,specularIntensityMap:Ve,transmission:Wt,transmissionMap:V,thicknessMap:Nt,gradientMap:ut,opaque:D.transparent===!1&&D.blending===_o&&D.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ut,alphaHash:Pt,combine:D.combine,mapUv:Et&&T(D.map.channel),aoMapUv:J&&T(D.aoMap.channel),lightMapUv:fn&&T(D.lightMap.channel),bumpMapUv:ae&&T(D.bumpMap.channel),normalMapUv:Qt&&T(D.normalMap.channel),displacementMapUv:Rt&&T(D.displacementMap.channel),emissiveMapUv:Ee&&T(D.emissiveMap.channel),metalnessMapUv:Kt&&T(D.metalnessMap.channel),roughnessMapUv:I&&T(D.roughnessMap.channel),anisotropyMapUv:Dt&&T(D.anisotropyMap.channel),clearcoatMapUv:Ot&&T(D.clearcoatMap.channel),clearcoatNormalMapUv:ye&&T(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&T(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&T(D.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&T(D.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&T(D.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&T(D.sheenRoughnessMap.channel),specularMapUv:_e&&T(D.specularMap.channel),specularColorMapUv:oe&&T(D.specularColorMap.channel),specularIntensityMapUv:Ve&&T(D.specularIntensityMap.channel),transmissionMapUv:V&&T(D.transmissionMap.channel),thicknessMapUv:Nt&&T(D.thicknessMap.channel),alphaMapUv:vt&&T(D.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(Qt||A),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!ft.attributes.uv&&(Et||vt),fog:!!lt,useFog:D.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Tt,skinning:$.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:te,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:D.dithering,shadowMapEnabled:l.shadowMap.enabled&&H.length>0,shadowMapType:l.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Et&&D.map.isVideoTexture===!0&&we.getTransfer(D.map.colorSpace)===Xe,decodeVideoTextureEmissive:Ee&&D.emissiveMap.isVideoTexture===!0&&we.getTransfer(D.emissiveMap.colorSpace)===Xe,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===sa,flipSided:D.side===ai,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:se&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&D.extensions.multiDraw===!0||zt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return _n.vertexUv1s=m.has(1),_n.vertexUv2s=m.has(2),_n.vertexUv3s=m.has(3),m.clear(),_n}function y(D){const R=[];if(D.shaderID?R.push(D.shaderID):(R.push(D.customVertexShaderID),R.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)R.push(H),R.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(U(R,D),O(R,D),R.push(l.outputColorSpace)),R.push(D.customProgramCacheKey),R.join()}function U(D,R){D.push(R.precision),D.push(R.outputColorSpace),D.push(R.envMapMode),D.push(R.envMapCubeUVHeight),D.push(R.mapUv),D.push(R.alphaMapUv),D.push(R.lightMapUv),D.push(R.aoMapUv),D.push(R.bumpMapUv),D.push(R.normalMapUv),D.push(R.displacementMapUv),D.push(R.emissiveMapUv),D.push(R.metalnessMapUv),D.push(R.roughnessMapUv),D.push(R.anisotropyMapUv),D.push(R.clearcoatMapUv),D.push(R.clearcoatNormalMapUv),D.push(R.clearcoatRoughnessMapUv),D.push(R.iridescenceMapUv),D.push(R.iridescenceThicknessMapUv),D.push(R.sheenColorMapUv),D.push(R.sheenRoughnessMapUv),D.push(R.specularMapUv),D.push(R.specularColorMapUv),D.push(R.specularIntensityMapUv),D.push(R.transmissionMapUv),D.push(R.thicknessMapUv),D.push(R.combine),D.push(R.fogExp2),D.push(R.sizeAttenuation),D.push(R.morphTargetsCount),D.push(R.morphAttributeCount),D.push(R.numDirLights),D.push(R.numPointLights),D.push(R.numSpotLights),D.push(R.numSpotLightMaps),D.push(R.numHemiLights),D.push(R.numRectAreaLights),D.push(R.numDirLightShadows),D.push(R.numPointLightShadows),D.push(R.numSpotLightShadows),D.push(R.numSpotLightShadowsWithMaps),D.push(R.numLightProbes),D.push(R.shadowMapType),D.push(R.toneMapping),D.push(R.numClippingPlanes),D.push(R.numClipIntersection),D.push(R.depthPacking)}function O(D,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),D.push(d.mask)}function C(D){const R=E[D.type];let H;if(R){const st=aa[R];H=kb.clone(st.uniforms)}else H=D.uniforms;return H}function F(D,R){let H;for(let st=0,$=_.length;st<$;st++){const lt=_[st];if(lt.cacheKey===R){H=lt,++H.usedTimes;break}}return H===void 0&&(H=new nC(l,R,D,u),_.push(H)),H}function B(D){if(--D.usedTimes===0){const R=_.indexOf(D);_[R]=_[_.length-1],_.pop(),D.destroy()}}function L(D){p.remove(D)}function z(){p.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:C,acquireProgram:F,releaseProgram:B,releaseShaderCache:L,programs:_,dispose:z}}function oC(){let l=new WeakMap;function t(f){return l.has(f)}function i(f){let d=l.get(f);return d===void 0&&(d={},l.set(f,d)),d}function s(f){l.delete(f)}function o(f,d,p){l.get(f)[d]=p}function u(){l=new WeakMap}return{has:t,get:i,remove:s,update:o,dispose:u}}function lC(l,t){return l.groupOrder!==t.groupOrder?l.groupOrder-t.groupOrder:l.renderOrder!==t.renderOrder?l.renderOrder-t.renderOrder:l.material.id!==t.material.id?l.material.id-t.material.id:l.z!==t.z?l.z-t.z:l.id-t.id}function sx(l,t){return l.groupOrder!==t.groupOrder?l.groupOrder-t.groupOrder:l.renderOrder!==t.renderOrder?l.renderOrder-t.renderOrder:l.z!==t.z?t.z-l.z:l.id-t.id}function rx(){const l=[];let t=0;const i=[],s=[],o=[];function u(){t=0,i.length=0,s.length=0,o.length=0}function f(g,v,S,E,T,M){let y=l[t];return y===void 0?(y={id:g.id,object:g,geometry:v,material:S,groupOrder:E,renderOrder:g.renderOrder,z:T,group:M},l[t]=y):(y.id=g.id,y.object=g,y.geometry=v,y.material=S,y.groupOrder=E,y.renderOrder=g.renderOrder,y.z=T,y.group=M),t++,y}function d(g,v,S,E,T,M){const y=f(g,v,S,E,T,M);S.transmission>0?s.push(y):S.transparent===!0?o.push(y):i.push(y)}function p(g,v,S,E,T,M){const y=f(g,v,S,E,T,M);S.transmission>0?s.unshift(y):S.transparent===!0?o.unshift(y):i.unshift(y)}function m(g,v){i.length>1&&i.sort(g||lC),s.length>1&&s.sort(v||sx),o.length>1&&o.sort(v||sx)}function _(){for(let g=t,v=l.length;g<v;g++){const S=l[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:o,init:u,push:d,unshift:p,finish:_,sort:m}}function uC(){let l=new WeakMap;function t(s,o){const u=l.get(s);let f;return u===void 0?(f=new rx,l.set(s,[f])):o>=u.length?(f=new rx,u.push(f)):f=u[o],f}function i(){l=new WeakMap}return{get:t,dispose:i}}function cC(){const l={};return{get:function(t){if(l[t.id]!==void 0)return l[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new Q,color:new ie};break;case"SpotLight":i={position:new Q,direction:new Q,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Q,color:new ie,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Q,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":i={color:new ie,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return l[t.id]=i,i}}}function fC(){const l={};return{get:function(t){if(l[t.id]!==void 0)return l[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return l[t.id]=i,i}}}let hC=0;function dC(l,t){return(t.castShadow?2:0)-(l.castShadow?2:0)+(t.map?1:0)-(l.map?1:0)}function pC(l){const t=new cC,i=fC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new Q);const o=new Q,u=new ce,f=new ce;function d(m){let _=0,g=0,v=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let S=0,E=0,T=0,M=0,y=0,U=0,O=0,C=0,F=0,B=0,L=0;m.sort(dC);for(let D=0,R=m.length;D<R;D++){const H=m[D],st=H.color,$=H.intensity,lt=H.distance,ft=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)_+=st.r*$,g+=st.g*$,v+=st.b*$;else if(H.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(H.sh.coefficients[X],$);L++}else if(H.isDirectionalLight){const X=t.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const at=H.shadow,j=i.get(H);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,s.directionalShadow[S]=j,s.directionalShadowMap[S]=ft,s.directionalShadowMatrix[S]=H.shadow.matrix,U++}s.directional[S]=X,S++}else if(H.isSpotLight){const X=t.get(H);X.position.setFromMatrixPosition(H.matrixWorld),X.color.copy(st).multiplyScalar($),X.distance=lt,X.coneCos=Math.cos(H.angle),X.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),X.decay=H.decay,s.spot[T]=X;const at=H.shadow;if(H.map&&(s.spotLightMap[F]=H.map,F++,at.updateMatrices(H),H.castShadow&&B++),s.spotLightMatrix[T]=at.matrix,H.castShadow){const j=i.get(H);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,s.spotShadow[T]=j,s.spotShadowMap[T]=ft,C++}T++}else if(H.isRectAreaLight){const X=t.get(H);X.color.copy(st).multiplyScalar($),X.halfWidth.set(H.width*.5,0,0),X.halfHeight.set(0,H.height*.5,0),s.rectArea[M]=X,M++}else if(H.isPointLight){const X=t.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),X.distance=H.distance,X.decay=H.decay,H.castShadow){const at=H.shadow,j=i.get(H);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,j.shadowCameraNear=at.camera.near,j.shadowCameraFar=at.camera.far,s.pointShadow[E]=j,s.pointShadowMap[E]=ft,s.pointShadowMatrix[E]=H.shadow.matrix,O++}s.point[E]=X,E++}else if(H.isHemisphereLight){const X=t.get(H);X.skyColor.copy(H.color).multiplyScalar($),X.groundColor.copy(H.groundColor).multiplyScalar($),s.hemi[y]=X,y++}}M>0&&(l.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ct.LTC_FLOAT_1,s.rectAreaLTC2=Ct.LTC_FLOAT_2):(s.rectAreaLTC1=Ct.LTC_HALF_1,s.rectAreaLTC2=Ct.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=v;const z=s.hash;(z.directionalLength!==S||z.pointLength!==E||z.spotLength!==T||z.rectAreaLength!==M||z.hemiLength!==y||z.numDirectionalShadows!==U||z.numPointShadows!==O||z.numSpotShadows!==C||z.numSpotMaps!==F||z.numLightProbes!==L)&&(s.directional.length=S,s.spot.length=T,s.rectArea.length=M,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=C+F-B,s.spotLightMap.length=F,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=L,z.directionalLength=S,z.pointLength=E,z.spotLength=T,z.rectAreaLength=M,z.hemiLength=y,z.numDirectionalShadows=U,z.numPointShadows=O,z.numSpotShadows=C,z.numSpotMaps=F,z.numLightProbes=L,s.version=hC++)}function p(m,_){let g=0,v=0,S=0,E=0,T=0;const M=_.matrixWorldInverse;for(let y=0,U=m.length;y<U;y++){const O=m[y];if(O.isDirectionalLight){const C=s.directional[g];C.direction.setFromMatrixPosition(O.matrixWorld),o.setFromMatrixPosition(O.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(M),g++}else if(O.isSpotLight){const C=s.spot[S];C.position.setFromMatrixPosition(O.matrixWorld),C.position.applyMatrix4(M),C.direction.setFromMatrixPosition(O.matrixWorld),o.setFromMatrixPosition(O.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(M),S++}else if(O.isRectAreaLight){const C=s.rectArea[E];C.position.setFromMatrixPosition(O.matrixWorld),C.position.applyMatrix4(M),f.identity(),u.copy(O.matrixWorld),u.premultiply(M),f.extractRotation(u),C.halfWidth.set(O.width*.5,0,0),C.halfHeight.set(0,O.height*.5,0),C.halfWidth.applyMatrix4(f),C.halfHeight.applyMatrix4(f),E++}else if(O.isPointLight){const C=s.point[v];C.position.setFromMatrixPosition(O.matrixWorld),C.position.applyMatrix4(M),v++}else if(O.isHemisphereLight){const C=s.hemi[T];C.direction.setFromMatrixPosition(O.matrixWorld),C.direction.transformDirection(M),T++}}}return{setup:d,setupView:p,state:s}}function ox(l){const t=new pC(l),i=[],s=[];function o(_){m.camera=_,i.length=0,s.length=0}function u(_){i.push(_)}function f(_){s.push(_)}function d(){t.setup(i)}function p(_){t.setupView(i,_)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:m,setupLights:d,setupLightsView:p,pushLight:u,pushShadow:f}}function mC(l){let t=new WeakMap;function i(o,u=0){const f=t.get(o);let d;return f===void 0?(d=new ox(l),t.set(o,[d])):u>=f.length?(d=new ox(l),f.push(d)):d=f[u],d}function s(){t=new WeakMap}return{get:i,dispose:s}}class gC extends ra{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ZT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _C extends ra{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yC=`uniform sampler2D shadow_pass;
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
}`;function xC(l,t,i){let s=new Om;const o=new he,u=new he,f=new Oe,d=new gC({depthPacking:QT}),p=new _C,m={},_=i.maxTextureSize,g={[Va]:ai,[ai]:Va,[sa]:sa},v=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:vC,fragmentShader:yC}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const E=new vi;E.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new ii(E,v),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zx;let y=this.type;this.render=function(B,L,z){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||B.length===0)return;const D=l.getRenderTarget(),R=l.getActiveCubeFace(),H=l.getActiveMipmapLevel(),st=l.state;st.setBlending(Ds),st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);const $=y!==Pa&&this.type===Pa,lt=y===Pa&&this.type!==Pa;for(let ft=0,X=B.length;ft<X;ft++){const at=B[ft],j=at.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;o.copy(j.mapSize);const yt=j.getFrameExtents();if(o.multiply(yt),u.copy(j.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(u.x=Math.floor(_/yt.x),o.x=u.x*yt.x,j.mapSize.x=u.x),o.y>_&&(u.y=Math.floor(_/yt.y),o.y=u.y*yt.y,j.mapSize.y=u.y)),j.map===null||$===!0||lt===!0){const Bt=this.type!==Pa?{minFilter:jn,magFilter:jn}:{};j.map!==null&&j.map.dispose(),j.map=new pr(o.x,o.y,Bt),j.map.texture.name=at.name+".shadowMap",j.camera.updateProjectionMatrix()}l.setRenderTarget(j.map),l.clear();const _t=j.getViewportCount();for(let Bt=0;Bt<_t;Bt++){const te=j.getViewport(Bt);f.set(u.x*te.x,u.y*te.y,u.x*te.z,u.y*te.w),st.viewport(f),j.updateMatrices(at,Bt),s=j.getFrustum(),C(L,z,j.camera,at,this.type)}j.isPointLightShadow!==!0&&this.type===Pa&&U(j,z),j.needsUpdate=!1}y=this.type,M.needsUpdate=!1,l.setRenderTarget(D,R,H)};function U(B,L){const z=t.update(T);v.defines.VSM_SAMPLES!==B.blurSamples&&(v.defines.VSM_SAMPLES=B.blurSamples,S.defines.VSM_SAMPLES=B.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new pr(o.x,o.y)),v.uniforms.shadow_pass.value=B.map.texture,v.uniforms.resolution.value=B.mapSize,v.uniforms.radius.value=B.radius,l.setRenderTarget(B.mapPass),l.clear(),l.renderBufferDirect(L,null,z,v,T,null),S.uniforms.shadow_pass.value=B.mapPass.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,l.setRenderTarget(B.map),l.clear(),l.renderBufferDirect(L,null,z,S,T,null)}function O(B,L,z,D){let R=null;const H=z.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(H!==void 0)R=H;else if(R=z.isPointLight===!0?p:d,l.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const st=R.uuid,$=L.uuid;let lt=m[st];lt===void 0&&(lt={},m[st]=lt);let ft=lt[$];ft===void 0&&(ft=R.clone(),lt[$]=ft,L.addEventListener("dispose",F)),R=ft}if(R.visible=L.visible,R.wireframe=L.wireframe,D===Pa?R.side=L.shadowSide!==null?L.shadowSide:L.side:R.side=L.shadowSide!==null?L.shadowSide:g[L.side],R.alphaMap=L.alphaMap,R.alphaTest=L.alphaTest,R.map=L.map,R.clipShadows=L.clipShadows,R.clippingPlanes=L.clippingPlanes,R.clipIntersection=L.clipIntersection,R.displacementMap=L.displacementMap,R.displacementScale=L.displacementScale,R.displacementBias=L.displacementBias,R.wireframeLinewidth=L.wireframeLinewidth,R.linewidth=L.linewidth,z.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const st=l.properties.get(R);st.light=z}return R}function C(B,L,z,D,R){if(B.visible===!1)return;if(B.layers.test(L.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&R===Pa)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,B.matrixWorld);const $=t.update(B),lt=B.material;if(Array.isArray(lt)){const ft=$.groups;for(let X=0,at=ft.length;X<at;X++){const j=ft[X],yt=lt[j.materialIndex];if(yt&&yt.visible){const _t=O(B,yt,D,R);B.onBeforeShadow(l,B,L,z,$,_t,j),l.renderBufferDirect(z,null,$,_t,B,j),B.onAfterShadow(l,B,L,z,$,_t,j)}}}else if(lt.visible){const ft=O(B,lt,D,R);B.onBeforeShadow(l,B,L,z,$,ft,null),l.renderBufferDirect(z,null,$,ft,B,null),B.onAfterShadow(l,B,L,z,$,ft,null)}}const st=B.children;for(let $=0,lt=st.length;$<lt;$++)C(st[$],L,z,D,R)}function F(B){B.target.removeEventListener("dispose",F);for(const z in m){const D=m[z],R=B.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}const SC={[Op]:Ip,[Pp]:Fp,[Bp]:Hp,[So]:zp,[Ip]:Op,[Fp]:Pp,[Hp]:Bp,[zp]:So};function MC(l,t){function i(){let V=!1;const Nt=new Oe;let ut=null;const vt=new Oe(0,0,0,0);return{setMask:function(Ut){ut!==Ut&&!V&&(l.colorMask(Ut,Ut,Ut,Ut),ut=Ut)},setLocked:function(Ut){V=Ut},setClear:function(Ut,Pt,se,Ze,_n){_n===!0&&(Ut*=Ze,Pt*=Ze,se*=Ze),Nt.set(Ut,Pt,se,Ze),vt.equals(Nt)===!1&&(l.clearColor(Ut,Pt,se,Ze),vt.copy(Nt))},reset:function(){V=!1,ut=null,vt.set(-1,0,0,0)}}}function s(){let V=!1,Nt=!1,ut=null,vt=null,Ut=null;return{setReversed:function(Pt){if(Nt!==Pt){const se=t.get("EXT_clip_control");Nt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const Ze=Ut;Ut=null,this.setClear(Ze)}Nt=Pt},getReversed:function(){return Nt},setTest:function(Pt){Pt?ct(l.DEPTH_TEST):Tt(l.DEPTH_TEST)},setMask:function(Pt){ut!==Pt&&!V&&(l.depthMask(Pt),ut=Pt)},setFunc:function(Pt){if(Nt&&(Pt=SC[Pt]),vt!==Pt){switch(Pt){case Op:l.depthFunc(l.NEVER);break;case Ip:l.depthFunc(l.ALWAYS);break;case Pp:l.depthFunc(l.LESS);break;case So:l.depthFunc(l.LEQUAL);break;case Bp:l.depthFunc(l.EQUAL);break;case zp:l.depthFunc(l.GEQUAL);break;case Fp:l.depthFunc(l.GREATER);break;case Hp:l.depthFunc(l.NOTEQUAL);break;default:l.depthFunc(l.LEQUAL)}vt=Pt}},setLocked:function(Pt){V=Pt},setClear:function(Pt){Ut!==Pt&&(Nt&&(Pt=1-Pt),l.clearDepth(Pt),Ut=Pt)},reset:function(){V=!1,ut=null,vt=null,Ut=null,Nt=!1}}}function o(){let V=!1,Nt=null,ut=null,vt=null,Ut=null,Pt=null,se=null,Ze=null,_n=null;return{setTest:function(Ae){V||(Ae?ct(l.STENCIL_TEST):Tt(l.STENCIL_TEST))},setMask:function(Ae){Nt!==Ae&&!V&&(l.stencilMask(Ae),Nt=Ae)},setFunc:function(Ae,Ke,vn){(ut!==Ae||vt!==Ke||Ut!==vn)&&(l.stencilFunc(Ae,Ke,vn),ut=Ae,vt=Ke,Ut=vn)},setOp:function(Ae,Ke,vn){(Pt!==Ae||se!==Ke||Ze!==vn)&&(l.stencilOp(Ae,Ke,vn),Pt=Ae,se=Ke,Ze=vn)},setLocked:function(Ae){V=Ae},setClear:function(Ae){_n!==Ae&&(l.clearStencil(Ae),_n=Ae)},reset:function(){V=!1,Nt=null,ut=null,vt=null,Ut=null,Pt=null,se=null,Ze=null,_n=null}}}const u=new i,f=new s,d=new o,p=new WeakMap,m=new WeakMap;let _={},g={},v=new WeakMap,S=[],E=null,T=!1,M=null,y=null,U=null,O=null,C=null,F=null,B=null,L=new ie(0,0,0),z=0,D=!1,R=null,H=null,st=null,$=null,lt=null;const ft=l.getParameter(l.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,at=0;const j=l.getParameter(l.VERSION);j.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=at>=1):j.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=at>=2);let yt=null,_t={};const Bt=l.getParameter(l.SCISSOR_BOX),te=l.getParameter(l.VIEWPORT),ve=new Oe().fromArray(Bt),N=new Oe().fromArray(te);function Y(V,Nt,ut,vt){const Ut=new Uint8Array(4),Pt=l.createTexture();l.bindTexture(V,Pt),l.texParameteri(V,l.TEXTURE_MIN_FILTER,l.NEAREST),l.texParameteri(V,l.TEXTURE_MAG_FILTER,l.NEAREST);for(let se=0;se<ut;se++)V===l.TEXTURE_3D||V===l.TEXTURE_2D_ARRAY?l.texImage3D(Nt,0,l.RGBA,1,1,vt,0,l.RGBA,l.UNSIGNED_BYTE,Ut):l.texImage2D(Nt+se,0,l.RGBA,1,1,0,l.RGBA,l.UNSIGNED_BYTE,Ut);return Pt}const mt={};mt[l.TEXTURE_2D]=Y(l.TEXTURE_2D,l.TEXTURE_2D,1),mt[l.TEXTURE_CUBE_MAP]=Y(l.TEXTURE_CUBE_MAP,l.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[l.TEXTURE_2D_ARRAY]=Y(l.TEXTURE_2D_ARRAY,l.TEXTURE_2D_ARRAY,1,1),mt[l.TEXTURE_3D]=Y(l.TEXTURE_3D,l.TEXTURE_3D,1,1),u.setClear(0,0,0,1),f.setClear(1),d.setClear(0),ct(l.DEPTH_TEST),f.setFunc(So),ae(!1),Qt(ly),ct(l.CULL_FACE),J(Ds);function ct(V){_[V]!==!0&&(l.enable(V),_[V]=!0)}function Tt(V){_[V]!==!1&&(l.disable(V),_[V]=!1)}function wt(V,Nt){return g[V]!==Nt?(l.bindFramebuffer(V,Nt),g[V]=Nt,V===l.DRAW_FRAMEBUFFER&&(g[l.FRAMEBUFFER]=Nt),V===l.FRAMEBUFFER&&(g[l.DRAW_FRAMEBUFFER]=Nt),!0):!1}function zt(V,Nt){let ut=S,vt=!1;if(V){ut=v.get(Nt),ut===void 0&&(ut=[],v.set(Nt,ut));const Ut=V.textures;if(ut.length!==Ut.length||ut[0]!==l.COLOR_ATTACHMENT0){for(let Pt=0,se=Ut.length;Pt<se;Pt++)ut[Pt]=l.COLOR_ATTACHMENT0+Pt;ut.length=Ut.length,vt=!0}}else ut[0]!==l.BACK&&(ut[0]=l.BACK,vt=!0);vt&&l.drawBuffers(ut)}function Et(V){return E!==V?(l.useProgram(V),E=V,!0):!1}const bt={[ur]:l.FUNC_ADD,[ST]:l.FUNC_SUBTRACT,[MT]:l.FUNC_REVERSE_SUBTRACT};bt[ET]=l.MIN,bt[TT]=l.MAX;const Ue={[bT]:l.ZERO,[AT]:l.ONE,[RT]:l.SRC_COLOR,[Up]:l.SRC_ALPHA,[LT]:l.SRC_ALPHA_SATURATE,[NT]:l.DST_COLOR,[CT]:l.DST_ALPHA,[wT]:l.ONE_MINUS_SRC_COLOR,[Lp]:l.ONE_MINUS_SRC_ALPHA,[UT]:l.ONE_MINUS_DST_COLOR,[DT]:l.ONE_MINUS_DST_ALPHA,[OT]:l.CONSTANT_COLOR,[IT]:l.ONE_MINUS_CONSTANT_COLOR,[PT]:l.CONSTANT_ALPHA,[BT]:l.ONE_MINUS_CONSTANT_ALPHA};function J(V,Nt,ut,vt,Ut,Pt,se,Ze,_n,Ae){if(V===Ds){T===!0&&(Tt(l.BLEND),T=!1);return}if(T===!1&&(ct(l.BLEND),T=!0),V!==xT){if(V!==M||Ae!==D){if((y!==ur||C!==ur)&&(l.blendEquation(l.FUNC_ADD),y=ur,C=ur),Ae)switch(V){case _o:l.blendFuncSeparate(l.ONE,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE_MINUS_SRC_ALPHA);break;case kl:l.blendFunc(l.ONE,l.ONE);break;case uy:l.blendFuncSeparate(l.ZERO,l.ONE_MINUS_SRC_COLOR,l.ZERO,l.ONE);break;case cy:l.blendFuncSeparate(l.ZERO,l.SRC_COLOR,l.ZERO,l.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case _o:l.blendFuncSeparate(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE_MINUS_SRC_ALPHA);break;case kl:l.blendFunc(l.SRC_ALPHA,l.ONE);break;case uy:l.blendFuncSeparate(l.ZERO,l.ONE_MINUS_SRC_COLOR,l.ZERO,l.ONE);break;case cy:l.blendFunc(l.ZERO,l.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}U=null,O=null,F=null,B=null,L.set(0,0,0),z=0,M=V,D=Ae}return}Ut=Ut||Nt,Pt=Pt||ut,se=se||vt,(Nt!==y||Ut!==C)&&(l.blendEquationSeparate(bt[Nt],bt[Ut]),y=Nt,C=Ut),(ut!==U||vt!==O||Pt!==F||se!==B)&&(l.blendFuncSeparate(Ue[ut],Ue[vt],Ue[Pt],Ue[se]),U=ut,O=vt,F=Pt,B=se),(Ze.equals(L)===!1||_n!==z)&&(l.blendColor(Ze.r,Ze.g,Ze.b,_n),L.copy(Ze),z=_n),M=V,D=!1}function fn(V,Nt){V.side===sa?Tt(l.CULL_FACE):ct(l.CULL_FACE);let ut=V.side===ai;Nt&&(ut=!ut),ae(ut),V.blending===_o&&V.transparent===!1?J(Ds):J(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),f.setFunc(V.depthFunc),f.setTest(V.depthTest),f.setMask(V.depthWrite),u.setMask(V.colorWrite);const vt=V.stencilWrite;d.setTest(vt),vt&&(d.setMask(V.stencilWriteMask),d.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),d.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ee(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ct(l.SAMPLE_ALPHA_TO_COVERAGE):Tt(l.SAMPLE_ALPHA_TO_COVERAGE)}function ae(V){R!==V&&(V?l.frontFace(l.CW):l.frontFace(l.CCW),R=V)}function Qt(V){V!==_T?(ct(l.CULL_FACE),V!==H&&(V===ly?l.cullFace(l.BACK):V===vT?l.cullFace(l.FRONT):l.cullFace(l.FRONT_AND_BACK))):Tt(l.CULL_FACE),H=V}function Rt(V){V!==st&&(X&&l.lineWidth(V),st=V)}function Ee(V,Nt,ut){V?(ct(l.POLYGON_OFFSET_FILL),($!==Nt||lt!==ut)&&(l.polygonOffset(Nt,ut),$=Nt,lt=ut)):Tt(l.POLYGON_OFFSET_FILL)}function Kt(V){V?ct(l.SCISSOR_TEST):Tt(l.SCISSOR_TEST)}function I(V){V===void 0&&(V=l.TEXTURE0+ft-1),yt!==V&&(l.activeTexture(V),yt=V)}function A(V,Nt,ut){ut===void 0&&(yt===null?ut=l.TEXTURE0+ft-1:ut=yt);let vt=_t[ut];vt===void 0&&(vt={type:void 0,texture:void 0},_t[ut]=vt),(vt.type!==V||vt.texture!==Nt)&&(yt!==ut&&(l.activeTexture(ut),yt=ut),l.bindTexture(V,Nt||mt[V]),vt.type=V,vt.texture=Nt)}function nt(){const V=_t[yt];V!==void 0&&V.type!==void 0&&(l.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function gt(){try{l.compressedTexImage2D.apply(l,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{l.compressedTexImage3D.apply(l,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{l.texSubImage2D.apply(l,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(){try{l.texSubImage3D.apply(l,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{l.compressedTexSubImage2D.apply(l,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ot(){try{l.compressedTexSubImage3D.apply(l,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{l.texStorage2D.apply(l,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{l.texStorage3D.apply(l,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Gt(){try{l.texImage2D.apply(l,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Jt(){try{l.texImage3D.apply(l,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(V){ve.equals(V)===!1&&(l.scissor(V.x,V.y,V.z,V.w),ve.copy(V))}function Ht(V){N.equals(V)===!1&&(l.viewport(V.x,V.y,V.z,V.w),N.copy(V))}function _e(V,Nt){let ut=m.get(Nt);ut===void 0&&(ut=new WeakMap,m.set(Nt,ut));let vt=ut.get(V);vt===void 0&&(vt=l.getUniformBlockIndex(Nt,V.name),ut.set(V,vt))}function oe(V,Nt){const vt=m.get(Nt).get(V);p.get(Nt)!==vt&&(l.uniformBlockBinding(Nt,vt,V.__bindingPointIndex),p.set(Nt,vt))}function Ve(){l.disable(l.BLEND),l.disable(l.CULL_FACE),l.disable(l.DEPTH_TEST),l.disable(l.POLYGON_OFFSET_FILL),l.disable(l.SCISSOR_TEST),l.disable(l.STENCIL_TEST),l.disable(l.SAMPLE_ALPHA_TO_COVERAGE),l.blendEquation(l.FUNC_ADD),l.blendFunc(l.ONE,l.ZERO),l.blendFuncSeparate(l.ONE,l.ZERO,l.ONE,l.ZERO),l.blendColor(0,0,0,0),l.colorMask(!0,!0,!0,!0),l.clearColor(0,0,0,0),l.depthMask(!0),l.depthFunc(l.LESS),f.setReversed(!1),l.clearDepth(1),l.stencilMask(4294967295),l.stencilFunc(l.ALWAYS,0,4294967295),l.stencilOp(l.KEEP,l.KEEP,l.KEEP),l.clearStencil(0),l.cullFace(l.BACK),l.frontFace(l.CCW),l.polygonOffset(0,0),l.activeTexture(l.TEXTURE0),l.bindFramebuffer(l.FRAMEBUFFER,null),l.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),l.bindFramebuffer(l.READ_FRAMEBUFFER,null),l.useProgram(null),l.lineWidth(1),l.scissor(0,0,l.canvas.width,l.canvas.height),l.viewport(0,0,l.canvas.width,l.canvas.height),_={},yt=null,_t={},g={},v=new WeakMap,S=[],E=null,T=!1,M=null,y=null,U=null,O=null,C=null,F=null,B=null,L=new ie(0,0,0),z=0,D=!1,R=null,H=null,st=null,$=null,lt=null,ve.set(0,0,l.canvas.width,l.canvas.height),N.set(0,0,l.canvas.width,l.canvas.height),u.reset(),f.reset(),d.reset()}return{buffers:{color:u,depth:f,stencil:d},enable:ct,disable:Tt,bindFramebuffer:wt,drawBuffers:zt,useProgram:Et,setBlending:J,setMaterial:fn,setFlipSided:ae,setCullFace:Qt,setLineWidth:Rt,setPolygonOffset:Ee,setScissorTest:Kt,activeTexture:I,bindTexture:A,unbindTexture:nt,compressedTexImage2D:gt,compressedTexImage3D:xt,texImage2D:Gt,texImage3D:Jt,updateUBOMapping:_e,uniformBlockBinding:oe,texStorage2D:ye,texStorage3D:St,texSubImage2D:pt,texSubImage3D:Wt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Ot,scissor:ee,viewport:Ht,reset:Ve}}function lx(l,t,i,s){const o=EC(s);switch(i){case qx:return l*t;case Yx:return l*t;case jx:return l*t*2;case wm:return l*t/o.components*o.byteLength;case Cm:return l*t/o.components*o.byteLength;case Kx:return l*t*2/o.components*o.byteLength;case Dm:return l*t*2/o.components*o.byteLength;case Wx:return l*t*3/o.components*o.byteLength;case Ui:return l*t*4/o.components*o.byteLength;case Nm:return l*t*4/o.components*o.byteLength;case ef:case nf:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*8;case af:case sf:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case Xp:case Wp:return Math.max(l,16)*Math.max(t,8)/4;case kp:case qp:return Math.max(l,8)*Math.max(t,8)/2;case Yp:case jp:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*8;case Kp:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case Zp:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case Qp:return Math.floor((l+4)/5)*Math.floor((t+3)/4)*16;case Jp:return Math.floor((l+4)/5)*Math.floor((t+4)/5)*16;case $p:return Math.floor((l+5)/6)*Math.floor((t+4)/5)*16;case tm:return Math.floor((l+5)/6)*Math.floor((t+5)/6)*16;case em:return Math.floor((l+7)/8)*Math.floor((t+4)/5)*16;case nm:return Math.floor((l+7)/8)*Math.floor((t+5)/6)*16;case im:return Math.floor((l+7)/8)*Math.floor((t+7)/8)*16;case am:return Math.floor((l+9)/10)*Math.floor((t+4)/5)*16;case sm:return Math.floor((l+9)/10)*Math.floor((t+5)/6)*16;case rm:return Math.floor((l+9)/10)*Math.floor((t+7)/8)*16;case om:return Math.floor((l+9)/10)*Math.floor((t+9)/10)*16;case lm:return Math.floor((l+11)/12)*Math.floor((t+9)/10)*16;case um:return Math.floor((l+11)/12)*Math.floor((t+11)/12)*16;case rf:case cm:case fm:return Math.ceil(l/4)*Math.ceil(t/4)*16;case Zx:case hm:return Math.ceil(l/4)*Math.ceil(t/4)*8;case dm:case pm:return Math.ceil(l/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function EC(l){switch(l){case ka:case Vx:return{byteLength:1,components:1};case jl:case kx:case Jl:return{byteLength:2,components:1};case Am:case Rm:return{byteLength:2,components:4};case dr:case bm:case ki:return{byteLength:4,components:1};case Xx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${l}.`)}function TC(l,t,i,s,o,u,f){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new he,_=new WeakMap;let g;const v=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(I,A){return S?new OffscreenCanvas(I,A):Ql("canvas")}function T(I,A,nt){let gt=1;const xt=Kt(I);if((xt.width>nt||xt.height>nt)&&(gt=nt/Math.max(xt.width,xt.height)),gt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const pt=Math.floor(gt*xt.width),Wt=Math.floor(gt*xt.height);g===void 0&&(g=E(pt,Wt));const Dt=A?E(pt,Wt):g;return Dt.width=pt,Dt.height=Wt,Dt.getContext("2d").drawImage(I,0,0,pt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+pt+"x"+Wt+")."),Dt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),I;return I}function M(I){return I.generateMipmaps}function y(I){l.generateMipmap(I)}function U(I){return I.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?l.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function O(I,A,nt,gt,xt=!1){if(I!==null){if(l[I]!==void 0)return l[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pt=A;if(A===l.RED&&(nt===l.FLOAT&&(pt=l.R32F),nt===l.HALF_FLOAT&&(pt=l.R16F),nt===l.UNSIGNED_BYTE&&(pt=l.R8)),A===l.RED_INTEGER&&(nt===l.UNSIGNED_BYTE&&(pt=l.R8UI),nt===l.UNSIGNED_SHORT&&(pt=l.R16UI),nt===l.UNSIGNED_INT&&(pt=l.R32UI),nt===l.BYTE&&(pt=l.R8I),nt===l.SHORT&&(pt=l.R16I),nt===l.INT&&(pt=l.R32I)),A===l.RG&&(nt===l.FLOAT&&(pt=l.RG32F),nt===l.HALF_FLOAT&&(pt=l.RG16F),nt===l.UNSIGNED_BYTE&&(pt=l.RG8)),A===l.RG_INTEGER&&(nt===l.UNSIGNED_BYTE&&(pt=l.RG8UI),nt===l.UNSIGNED_SHORT&&(pt=l.RG16UI),nt===l.UNSIGNED_INT&&(pt=l.RG32UI),nt===l.BYTE&&(pt=l.RG8I),nt===l.SHORT&&(pt=l.RG16I),nt===l.INT&&(pt=l.RG32I)),A===l.RGB_INTEGER&&(nt===l.UNSIGNED_BYTE&&(pt=l.RGB8UI),nt===l.UNSIGNED_SHORT&&(pt=l.RGB16UI),nt===l.UNSIGNED_INT&&(pt=l.RGB32UI),nt===l.BYTE&&(pt=l.RGB8I),nt===l.SHORT&&(pt=l.RGB16I),nt===l.INT&&(pt=l.RGB32I)),A===l.RGBA_INTEGER&&(nt===l.UNSIGNED_BYTE&&(pt=l.RGBA8UI),nt===l.UNSIGNED_SHORT&&(pt=l.RGBA16UI),nt===l.UNSIGNED_INT&&(pt=l.RGBA32UI),nt===l.BYTE&&(pt=l.RGBA8I),nt===l.SHORT&&(pt=l.RGBA16I),nt===l.INT&&(pt=l.RGBA32I)),A===l.RGB&&nt===l.UNSIGNED_INT_5_9_9_9_REV&&(pt=l.RGB9_E5),A===l.RGBA){const Wt=xt?pf:we.getTransfer(gt);nt===l.FLOAT&&(pt=l.RGBA32F),nt===l.HALF_FLOAT&&(pt=l.RGBA16F),nt===l.UNSIGNED_BYTE&&(pt=Wt===Xe?l.SRGB8_ALPHA8:l.RGBA8),nt===l.UNSIGNED_SHORT_4_4_4_4&&(pt=l.RGBA4),nt===l.UNSIGNED_SHORT_5_5_5_1&&(pt=l.RGB5_A1)}return(pt===l.R16F||pt===l.R32F||pt===l.RG16F||pt===l.RG32F||pt===l.RGBA16F||pt===l.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function C(I,A){let nt;return I?A===null||A===dr||A===bo?nt=l.DEPTH24_STENCIL8:A===ki?nt=l.DEPTH32F_STENCIL8:A===jl&&(nt=l.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===dr||A===bo?nt=l.DEPTH_COMPONENT24:A===ki?nt=l.DEPTH_COMPONENT32F:A===jl&&(nt=l.DEPTH_COMPONENT16),nt}function F(I,A){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==jn&&I.minFilter!==_i?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function B(I){const A=I.target;A.removeEventListener("dispose",B),z(A),A.isVideoTexture&&_.delete(A)}function L(I){const A=I.target;A.removeEventListener("dispose",L),R(A)}function z(I){const A=s.get(I);if(A.__webglInit===void 0)return;const nt=I.source,gt=v.get(nt);if(gt){const xt=gt[A.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&D(I),Object.keys(gt).length===0&&v.delete(nt)}s.remove(I)}function D(I){const A=s.get(I);l.deleteTexture(A.__webglTexture);const nt=I.source,gt=v.get(nt);delete gt[A.__cacheKey],f.memory.textures--}function R(I){const A=s.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),s.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(A.__webglFramebuffer[gt]))for(let xt=0;xt<A.__webglFramebuffer[gt].length;xt++)l.deleteFramebuffer(A.__webglFramebuffer[gt][xt]);else l.deleteFramebuffer(A.__webglFramebuffer[gt]);A.__webglDepthbuffer&&l.deleteRenderbuffer(A.__webglDepthbuffer[gt])}else{if(Array.isArray(A.__webglFramebuffer))for(let gt=0;gt<A.__webglFramebuffer.length;gt++)l.deleteFramebuffer(A.__webglFramebuffer[gt]);else l.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&l.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&l.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let gt=0;gt<A.__webglColorRenderbuffer.length;gt++)A.__webglColorRenderbuffer[gt]&&l.deleteRenderbuffer(A.__webglColorRenderbuffer[gt]);A.__webglDepthRenderbuffer&&l.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const nt=I.textures;for(let gt=0,xt=nt.length;gt<xt;gt++){const pt=s.get(nt[gt]);pt.__webglTexture&&(l.deleteTexture(pt.__webglTexture),f.memory.textures--),s.remove(nt[gt])}s.remove(I)}let H=0;function st(){H=0}function $(){const I=H;return I>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),H+=1,I}function lt(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ft(I,A){const nt=s.get(I);if(I.isVideoTexture&&Rt(I),I.isRenderTargetTexture===!1&&I.version>0&&nt.__version!==I.version){const gt=I.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(nt,I,A);return}}i.bindTexture(l.TEXTURE_2D,nt.__webglTexture,l.TEXTURE0+A)}function X(I,A){const nt=s.get(I);if(I.version>0&&nt.__version!==I.version){N(nt,I,A);return}i.bindTexture(l.TEXTURE_2D_ARRAY,nt.__webglTexture,l.TEXTURE0+A)}function at(I,A){const nt=s.get(I);if(I.version>0&&nt.__version!==I.version){N(nt,I,A);return}i.bindTexture(l.TEXTURE_3D,nt.__webglTexture,l.TEXTURE0+A)}function j(I,A){const nt=s.get(I);if(I.version>0&&nt.__version!==I.version){Y(nt,I,A);return}i.bindTexture(l.TEXTURE_CUBE_MAP,nt.__webglTexture,l.TEXTURE0+A)}const yt={[To]:l.REPEAT,[ws]:l.CLAMP_TO_EDGE,[uf]:l.MIRRORED_REPEAT},_t={[jn]:l.NEAREST,[Gx]:l.NEAREST_MIPMAP_NEAREST,[Hl]:l.NEAREST_MIPMAP_LINEAR,[_i]:l.LINEAR,[tf]:l.LINEAR_MIPMAP_NEAREST,[za]:l.LINEAR_MIPMAP_LINEAR},Bt={[$T]:l.NEVER,[sb]:l.ALWAYS,[tb]:l.LESS,[$x]:l.LEQUAL,[eb]:l.EQUAL,[ab]:l.GEQUAL,[nb]:l.GREATER,[ib]:l.NOTEQUAL};function te(I,A){if(A.type===ki&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===_i||A.magFilter===tf||A.magFilter===Hl||A.magFilter===za||A.minFilter===_i||A.minFilter===tf||A.minFilter===Hl||A.minFilter===za)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),l.texParameteri(I,l.TEXTURE_WRAP_S,yt[A.wrapS]),l.texParameteri(I,l.TEXTURE_WRAP_T,yt[A.wrapT]),(I===l.TEXTURE_3D||I===l.TEXTURE_2D_ARRAY)&&l.texParameteri(I,l.TEXTURE_WRAP_R,yt[A.wrapR]),l.texParameteri(I,l.TEXTURE_MAG_FILTER,_t[A.magFilter]),l.texParameteri(I,l.TEXTURE_MIN_FILTER,_t[A.minFilter]),A.compareFunction&&(l.texParameteri(I,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(I,l.TEXTURE_COMPARE_FUNC,Bt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===jn||A.minFilter!==Hl&&A.minFilter!==za||A.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");l.texParameterf(I,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function ve(I,A){let nt=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",B));const gt=A.source;let xt=v.get(gt);xt===void 0&&(xt={},v.set(gt,xt));const pt=lt(A);if(pt!==I.__cacheKey){xt[pt]===void 0&&(xt[pt]={texture:l.createTexture(),usedTimes:0},f.memory.textures++,nt=!0),xt[pt].usedTimes++;const Wt=xt[I.__cacheKey];Wt!==void 0&&(xt[I.__cacheKey].usedTimes--,Wt.usedTimes===0&&D(A)),I.__cacheKey=pt,I.__webglTexture=xt[pt].texture}return nt}function N(I,A,nt){let gt=l.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(gt=l.TEXTURE_2D_ARRAY),A.isData3DTexture&&(gt=l.TEXTURE_3D);const xt=ve(I,A),pt=A.source;i.bindTexture(gt,I.__webglTexture,l.TEXTURE0+nt);const Wt=s.get(pt);if(pt.version!==Wt.__version||xt===!0){i.activeTexture(l.TEXTURE0+nt);const Dt=we.getPrimaries(we.workingColorSpace),Ot=A.colorSpace===Rs?null:we.getPrimaries(A.colorSpace),ye=A.colorSpace===Rs||Dt===Ot?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,A.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,A.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let St=T(A.image,!1,o.maxTextureSize);St=Ee(A,St);const Gt=u.convert(A.format,A.colorSpace),Jt=u.convert(A.type);let ee=O(A.internalFormat,Gt,Jt,A.colorSpace,A.isVideoTexture);te(gt,A);let Ht;const _e=A.mipmaps,oe=A.isVideoTexture!==!0,Ve=Wt.__version===void 0||xt===!0,V=pt.dataReady,Nt=F(A,St);if(A.isDepthTexture)ee=C(A.format===Ao,A.type),Ve&&(oe?i.texStorage2D(l.TEXTURE_2D,1,ee,St.width,St.height):i.texImage2D(l.TEXTURE_2D,0,ee,St.width,St.height,0,Gt,Jt,null));else if(A.isDataTexture)if(_e.length>0){oe&&Ve&&i.texStorage2D(l.TEXTURE_2D,Nt,ee,_e[0].width,_e[0].height);for(let ut=0,vt=_e.length;ut<vt;ut++)Ht=_e[ut],oe?V&&i.texSubImage2D(l.TEXTURE_2D,ut,0,0,Ht.width,Ht.height,Gt,Jt,Ht.data):i.texImage2D(l.TEXTURE_2D,ut,ee,Ht.width,Ht.height,0,Gt,Jt,Ht.data);A.generateMipmaps=!1}else oe?(Ve&&i.texStorage2D(l.TEXTURE_2D,Nt,ee,St.width,St.height),V&&i.texSubImage2D(l.TEXTURE_2D,0,0,0,St.width,St.height,Gt,Jt,St.data)):i.texImage2D(l.TEXTURE_2D,0,ee,St.width,St.height,0,Gt,Jt,St.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){oe&&Ve&&i.texStorage3D(l.TEXTURE_2D_ARRAY,Nt,ee,_e[0].width,_e[0].height,St.depth);for(let ut=0,vt=_e.length;ut<vt;ut++)if(Ht=_e[ut],A.format!==Ui)if(Gt!==null)if(oe){if(V)if(A.layerUpdates.size>0){const Ut=lx(Ht.width,Ht.height,A.format,A.type);for(const Pt of A.layerUpdates){const se=Ht.data.subarray(Pt*Ut/Ht.data.BYTES_PER_ELEMENT,(Pt+1)*Ut/Ht.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,ut,0,0,Pt,Ht.width,Ht.height,1,Gt,se)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,ut,0,0,0,Ht.width,Ht.height,St.depth,Gt,Ht.data)}else i.compressedTexImage3D(l.TEXTURE_2D_ARRAY,ut,ee,Ht.width,Ht.height,St.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?V&&i.texSubImage3D(l.TEXTURE_2D_ARRAY,ut,0,0,0,Ht.width,Ht.height,St.depth,Gt,Jt,Ht.data):i.texImage3D(l.TEXTURE_2D_ARRAY,ut,ee,Ht.width,Ht.height,St.depth,0,Gt,Jt,Ht.data)}else{oe&&Ve&&i.texStorage2D(l.TEXTURE_2D,Nt,ee,_e[0].width,_e[0].height);for(let ut=0,vt=_e.length;ut<vt;ut++)Ht=_e[ut],A.format!==Ui?Gt!==null?oe?V&&i.compressedTexSubImage2D(l.TEXTURE_2D,ut,0,0,Ht.width,Ht.height,Gt,Ht.data):i.compressedTexImage2D(l.TEXTURE_2D,ut,ee,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?V&&i.texSubImage2D(l.TEXTURE_2D,ut,0,0,Ht.width,Ht.height,Gt,Jt,Ht.data):i.texImage2D(l.TEXTURE_2D,ut,ee,Ht.width,Ht.height,0,Gt,Jt,Ht.data)}else if(A.isDataArrayTexture)if(oe){if(Ve&&i.texStorage3D(l.TEXTURE_2D_ARRAY,Nt,ee,St.width,St.height,St.depth),V)if(A.layerUpdates.size>0){const ut=lx(St.width,St.height,A.format,A.type);for(const vt of A.layerUpdates){const Ut=St.data.subarray(vt*ut/St.data.BYTES_PER_ELEMENT,(vt+1)*ut/St.data.BYTES_PER_ELEMENT);i.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,vt,St.width,St.height,1,Gt,Jt,Ut)}A.clearLayerUpdates()}else i.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Gt,Jt,St.data)}else i.texImage3D(l.TEXTURE_2D_ARRAY,0,ee,St.width,St.height,St.depth,0,Gt,Jt,St.data);else if(A.isData3DTexture)oe?(Ve&&i.texStorage3D(l.TEXTURE_3D,Nt,ee,St.width,St.height,St.depth),V&&i.texSubImage3D(l.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Gt,Jt,St.data)):i.texImage3D(l.TEXTURE_3D,0,ee,St.width,St.height,St.depth,0,Gt,Jt,St.data);else if(A.isFramebufferTexture){if(Ve)if(oe)i.texStorage2D(l.TEXTURE_2D,Nt,ee,St.width,St.height);else{let ut=St.width,vt=St.height;for(let Ut=0;Ut<Nt;Ut++)i.texImage2D(l.TEXTURE_2D,Ut,ee,ut,vt,0,Gt,Jt,null),ut>>=1,vt>>=1}}else if(_e.length>0){if(oe&&Ve){const ut=Kt(_e[0]);i.texStorage2D(l.TEXTURE_2D,Nt,ee,ut.width,ut.height)}for(let ut=0,vt=_e.length;ut<vt;ut++)Ht=_e[ut],oe?V&&i.texSubImage2D(l.TEXTURE_2D,ut,0,0,Gt,Jt,Ht):i.texImage2D(l.TEXTURE_2D,ut,ee,Gt,Jt,Ht);A.generateMipmaps=!1}else if(oe){if(Ve){const ut=Kt(St);i.texStorage2D(l.TEXTURE_2D,Nt,ee,ut.width,ut.height)}V&&i.texSubImage2D(l.TEXTURE_2D,0,0,0,Gt,Jt,St)}else i.texImage2D(l.TEXTURE_2D,0,ee,Gt,Jt,St);M(A)&&y(gt),Wt.__version=pt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Y(I,A,nt){if(A.image.length!==6)return;const gt=ve(I,A),xt=A.source;i.bindTexture(l.TEXTURE_CUBE_MAP,I.__webglTexture,l.TEXTURE0+nt);const pt=s.get(xt);if(xt.version!==pt.__version||gt===!0){i.activeTexture(l.TEXTURE0+nt);const Wt=we.getPrimaries(we.workingColorSpace),Dt=A.colorSpace===Rs?null:we.getPrimaries(A.colorSpace),Ot=A.colorSpace===Rs||Wt===Dt?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,A.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,A.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const ye=A.isCompressedTexture||A.image[0].isCompressedTexture,St=A.image[0]&&A.image[0].isDataTexture,Gt=[];for(let vt=0;vt<6;vt++)!ye&&!St?Gt[vt]=T(A.image[vt],!0,o.maxCubemapSize):Gt[vt]=St?A.image[vt].image:A.image[vt],Gt[vt]=Ee(A,Gt[vt]);const Jt=Gt[0],ee=u.convert(A.format,A.colorSpace),Ht=u.convert(A.type),_e=O(A.internalFormat,ee,Ht,A.colorSpace),oe=A.isVideoTexture!==!0,Ve=pt.__version===void 0||gt===!0,V=xt.dataReady;let Nt=F(A,Jt);te(l.TEXTURE_CUBE_MAP,A);let ut;if(ye){oe&&Ve&&i.texStorage2D(l.TEXTURE_CUBE_MAP,Nt,_e,Jt.width,Jt.height);for(let vt=0;vt<6;vt++){ut=Gt[vt].mipmaps;for(let Ut=0;Ut<ut.length;Ut++){const Pt=ut[Ut];A.format!==Ui?ee!==null?oe?V&&i.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut,0,0,Pt.width,Pt.height,ee,Pt.data):i.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut,_e,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?V&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut,0,0,Pt.width,Pt.height,ee,Ht,Pt.data):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut,_e,Pt.width,Pt.height,0,ee,Ht,Pt.data)}}}else{if(ut=A.mipmaps,oe&&Ve){ut.length>0&&Nt++;const vt=Kt(Gt[0]);i.texStorage2D(l.TEXTURE_CUBE_MAP,Nt,_e,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(St){oe?V&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Gt[vt].width,Gt[vt].height,ee,Ht,Gt[vt].data):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,_e,Gt[vt].width,Gt[vt].height,0,ee,Ht,Gt[vt].data);for(let Ut=0;Ut<ut.length;Ut++){const se=ut[Ut].image[vt].image;oe?V&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut+1,0,0,se.width,se.height,ee,Ht,se.data):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut+1,_e,se.width,se.height,0,ee,Ht,se.data)}}else{oe?V&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ee,Ht,Gt[vt]):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,_e,ee,Ht,Gt[vt]);for(let Ut=0;Ut<ut.length;Ut++){const Pt=ut[Ut];oe?V&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut+1,0,0,ee,Ht,Pt.image[vt]):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut+1,_e,ee,Ht,Pt.image[vt])}}}M(A)&&y(l.TEXTURE_CUBE_MAP),pt.__version=xt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function mt(I,A,nt,gt,xt,pt){const Wt=u.convert(nt.format,nt.colorSpace),Dt=u.convert(nt.type),Ot=O(nt.internalFormat,Wt,Dt,nt.colorSpace),ye=s.get(A),St=s.get(nt);if(St.__renderTarget=A,!ye.__hasExternalTextures){const Gt=Math.max(1,A.width>>pt),Jt=Math.max(1,A.height>>pt);xt===l.TEXTURE_3D||xt===l.TEXTURE_2D_ARRAY?i.texImage3D(xt,pt,Ot,Gt,Jt,A.depth,0,Wt,Dt,null):i.texImage2D(xt,pt,Ot,Gt,Jt,0,Wt,Dt,null)}i.bindFramebuffer(l.FRAMEBUFFER,I),Qt(A)?d.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,gt,xt,St.__webglTexture,0,ae(A)):(xt===l.TEXTURE_2D||xt>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,gt,xt,St.__webglTexture,pt),i.bindFramebuffer(l.FRAMEBUFFER,null)}function ct(I,A,nt){if(l.bindRenderbuffer(l.RENDERBUFFER,I),A.depthBuffer){const gt=A.depthTexture,xt=gt&&gt.isDepthTexture?gt.type:null,pt=C(A.stencilBuffer,xt),Wt=A.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,Dt=ae(A);Qt(A)?d.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Dt,pt,A.width,A.height):nt?l.renderbufferStorageMultisample(l.RENDERBUFFER,Dt,pt,A.width,A.height):l.renderbufferStorage(l.RENDERBUFFER,pt,A.width,A.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,Wt,l.RENDERBUFFER,I)}else{const gt=A.textures;for(let xt=0;xt<gt.length;xt++){const pt=gt[xt],Wt=u.convert(pt.format,pt.colorSpace),Dt=u.convert(pt.type),Ot=O(pt.internalFormat,Wt,Dt,pt.colorSpace),ye=ae(A);nt&&Qt(A)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,ye,Ot,A.width,A.height):Qt(A)?d.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,ye,Ot,A.width,A.height):l.renderbufferStorage(l.RENDERBUFFER,Ot,A.width,A.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Tt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(l.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(A.depthTexture);gt.__renderTarget=A,(!gt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ft(A.depthTexture,0);const xt=gt.__webglTexture,pt=ae(A);if(A.depthTexture.format===vo)Qt(A)?d.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,xt,0,pt):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,xt,0);else if(A.depthTexture.format===Ao)Qt(A)?d.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,xt,0,pt):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function wt(I){const A=s.get(I),nt=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const gt=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),gt){const xt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,gt.removeEventListener("dispose",xt)};gt.addEventListener("dispose",xt),A.__depthDisposeCallback=xt}A.__boundDepthTexture=gt}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Tt(A.__webglFramebuffer,I)}else if(nt){A.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(l.FRAMEBUFFER,A.__webglFramebuffer[gt]),A.__webglDepthbuffer[gt]===void 0)A.__webglDepthbuffer[gt]=l.createRenderbuffer(),ct(A.__webglDepthbuffer[gt],I,!1);else{const xt=I.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer[gt];l.bindRenderbuffer(l.RENDERBUFFER,pt),l.framebufferRenderbuffer(l.FRAMEBUFFER,xt,l.RENDERBUFFER,pt)}}else if(i.bindFramebuffer(l.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=l.createRenderbuffer(),ct(A.__webglDepthbuffer,I,!1);else{const gt=I.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,xt),l.framebufferRenderbuffer(l.FRAMEBUFFER,gt,l.RENDERBUFFER,xt)}i.bindFramebuffer(l.FRAMEBUFFER,null)}function zt(I,A,nt){const gt=s.get(I);A!==void 0&&mt(gt.__webglFramebuffer,I,I.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),nt!==void 0&&wt(I)}function Et(I){const A=I.texture,nt=s.get(I),gt=s.get(A);I.addEventListener("dispose",L);const xt=I.textures,pt=I.isWebGLCubeRenderTarget===!0,Wt=xt.length>1;if(Wt||(gt.__webglTexture===void 0&&(gt.__webglTexture=l.createTexture()),gt.__version=A.version,f.memory.textures++),pt){nt.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer[Dt]=[];for(let Ot=0;Ot<A.mipmaps.length;Ot++)nt.__webglFramebuffer[Dt][Ot]=l.createFramebuffer()}else nt.__webglFramebuffer[Dt]=l.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Dt=0;Dt<A.mipmaps.length;Dt++)nt.__webglFramebuffer[Dt]=l.createFramebuffer()}else nt.__webglFramebuffer=l.createFramebuffer();if(Wt)for(let Dt=0,Ot=xt.length;Dt<Ot;Dt++){const ye=s.get(xt[Dt]);ye.__webglTexture===void 0&&(ye.__webglTexture=l.createTexture(),f.memory.textures++)}if(I.samples>0&&Qt(I)===!1){nt.__webglMultisampledFramebuffer=l.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(l.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Dt=0;Dt<xt.length;Dt++){const Ot=xt[Dt];nt.__webglColorRenderbuffer[Dt]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt]);const ye=u.convert(Ot.format,Ot.colorSpace),St=u.convert(Ot.type),Gt=O(Ot.internalFormat,ye,St,Ot.colorSpace,I.isXRRenderTarget===!0),Jt=ae(I);l.renderbufferStorageMultisample(l.RENDERBUFFER,Jt,Gt,I.width,I.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Dt,l.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt])}l.bindRenderbuffer(l.RENDERBUFFER,null),I.depthBuffer&&(nt.__webglDepthRenderbuffer=l.createRenderbuffer(),ct(nt.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(l.FRAMEBUFFER,null)}}if(pt){i.bindTexture(l.TEXTURE_CUBE_MAP,gt.__webglTexture),te(l.TEXTURE_CUBE_MAP,A);for(let Dt=0;Dt<6;Dt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ot=0;Ot<A.mipmaps.length;Ot++)mt(nt.__webglFramebuffer[Dt][Ot],I,A,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ot);else mt(nt.__webglFramebuffer[Dt],I,A,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(A)&&y(l.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Wt){for(let Dt=0,Ot=xt.length;Dt<Ot;Dt++){const ye=xt[Dt],St=s.get(ye);i.bindTexture(l.TEXTURE_2D,St.__webglTexture),te(l.TEXTURE_2D,ye),mt(nt.__webglFramebuffer,I,ye,l.COLOR_ATTACHMENT0+Dt,l.TEXTURE_2D,0),M(ye)&&y(l.TEXTURE_2D)}i.unbindTexture()}else{let Dt=l.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Dt=I.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),i.bindTexture(Dt,gt.__webglTexture),te(Dt,A),A.mipmaps&&A.mipmaps.length>0)for(let Ot=0;Ot<A.mipmaps.length;Ot++)mt(nt.__webglFramebuffer[Ot],I,A,l.COLOR_ATTACHMENT0,Dt,Ot);else mt(nt.__webglFramebuffer,I,A,l.COLOR_ATTACHMENT0,Dt,0);M(A)&&y(Dt),i.unbindTexture()}I.depthBuffer&&wt(I)}function bt(I){const A=I.textures;for(let nt=0,gt=A.length;nt<gt;nt++){const xt=A[nt];if(M(xt)){const pt=U(I),Wt=s.get(xt).__webglTexture;i.bindTexture(pt,Wt),y(pt),i.unbindTexture()}}}const Ue=[],J=[];function fn(I){if(I.samples>0){if(Qt(I)===!1){const A=I.textures,nt=I.width,gt=I.height;let xt=l.COLOR_BUFFER_BIT;const pt=I.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,Wt=s.get(I),Dt=A.length>1;if(Dt)for(let Ot=0;Ot<A.length;Ot++)i.bindFramebuffer(l.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ot,l.RENDERBUFFER,null),i.bindFramebuffer(l.FRAMEBUFFER,Wt.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ot,l.TEXTURE_2D,null,0);i.bindFramebuffer(l.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.bindFramebuffer(l.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Ot=0;Ot<A.length;Ot++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(xt|=l.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(xt|=l.STENCIL_BUFFER_BIT)),Dt){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ot]);const ye=s.get(A[Ot]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,ye,0)}l.blitFramebuffer(0,0,nt,gt,0,0,nt,gt,xt,l.NEAREST),p===!0&&(Ue.length=0,J.length=0,Ue.push(l.COLOR_ATTACHMENT0+Ot),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ue.push(pt),J.push(pt),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,J)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ue))}if(i.bindFramebuffer(l.READ_FRAMEBUFFER,null),i.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),Dt)for(let Ot=0;Ot<A.length;Ot++){i.bindFramebuffer(l.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ot,l.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ot]);const ye=s.get(A[Ot]).__webglTexture;i.bindFramebuffer(l.FRAMEBUFFER,Wt.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ot,l.TEXTURE_2D,ye,0)}i.bindFramebuffer(l.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&p){const A=I.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[A])}}}function ae(I){return Math.min(o.maxSamples,I.samples)}function Qt(I){const A=s.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Rt(I){const A=f.render.frame;_.get(I)!==A&&(_.set(I,A),I.update())}function Ee(I,A){const nt=I.colorSpace,gt=I.format,xt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||nt!==Kn&&nt!==Rs&&(we.getTransfer(nt)===Xe?(gt!==Ui||xt!==ka)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),A}function Kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(m.width=I.naturalWidth||I.width,m.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(m.width=I.displayWidth,m.height=I.displayHeight):(m.width=I.width,m.height=I.height),m}this.allocateTextureUnit=$,this.resetTextureUnits=st,this.setTexture2D=ft,this.setTexture2DArray=X,this.setTexture3D=at,this.setTextureCube=j,this.rebindTextures=zt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=fn,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Qt}function bC(l,t){function i(s,o=Rs){let u;const f=we.getTransfer(o);if(s===ka)return l.UNSIGNED_BYTE;if(s===Am)return l.UNSIGNED_SHORT_4_4_4_4;if(s===Rm)return l.UNSIGNED_SHORT_5_5_5_1;if(s===Xx)return l.UNSIGNED_INT_5_9_9_9_REV;if(s===Vx)return l.BYTE;if(s===kx)return l.SHORT;if(s===jl)return l.UNSIGNED_SHORT;if(s===bm)return l.INT;if(s===dr)return l.UNSIGNED_INT;if(s===ki)return l.FLOAT;if(s===Jl)return l.HALF_FLOAT;if(s===qx)return l.ALPHA;if(s===Wx)return l.RGB;if(s===Ui)return l.RGBA;if(s===Yx)return l.LUMINANCE;if(s===jx)return l.LUMINANCE_ALPHA;if(s===vo)return l.DEPTH_COMPONENT;if(s===Ao)return l.DEPTH_STENCIL;if(s===wm)return l.RED;if(s===Cm)return l.RED_INTEGER;if(s===Kx)return l.RG;if(s===Dm)return l.RG_INTEGER;if(s===Nm)return l.RGBA_INTEGER;if(s===ef||s===nf||s===af||s===sf)if(f===Xe)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===ef)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===nf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===af)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===sf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===ef)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===nf)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===af)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===sf)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===kp||s===Xp||s===qp||s===Wp)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===kp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Xp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===qp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Wp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Yp||s===jp||s===Kp)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Yp||s===jp)return f===Xe?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Kp)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Zp||s===Qp||s===Jp||s===$p||s===tm||s===em||s===nm||s===im||s===am||s===sm||s===rm||s===om||s===lm||s===um)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Zp)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Qp)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Jp)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===$p)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===tm)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===em)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===nm)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===im)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===am)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===sm)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===rm)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===om)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===lm)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===um)return f===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===rf||s===cm||s===fm)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===rf)return f===Xe?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===cm)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===fm)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Zx||s===hm||s===dm||s===pm)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===rf)return u.COMPRESSED_RED_RGTC1_EXT;if(s===hm)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===dm)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===pm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===bo?l.UNSIGNED_INT_24_8:l[s]!==void 0?l[s]:null}return{convert:i}}class AC extends Yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class hr extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const RC={type:"move"};class Sp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let o=null,u=null,f=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){f=!0;for(const T of t.hand.values()){const M=i.getJointPose(T,s),y=this._getHandJoint(m,T);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=_.position.distanceTo(g.position),S=.02,E=.005;m.inputState.pinching&&v>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&v<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(o=i.getPose(t.targetRaySpace,s),o===null&&u!==null&&(o=u),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(RC)))}return d!==null&&(d.visible=o!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new hr;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const wC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CC=`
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

}`;class DC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const o=new En,u=t.properties.get(o);u.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new qi({vertexShader:wC,fragmentShader:CC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ii(new mf(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NC extends Uo{constructor(t,i){super();const s=this;let o=null,u=1,f=null,d="local-floor",p=1,m=null,_=null,g=null,v=null,S=null,E=null;const T=new DC,M=i.getContextAttributes();let y=null,U=null;const O=[],C=[],F=new he;let B=null;const L=new Yn;L.viewport=new Oe;const z=new Yn;z.viewport=new Oe;const D=[L,z],R=new AC;let H=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let Y=O[N];return Y===void 0&&(Y=new Sp,O[N]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(N){let Y=O[N];return Y===void 0&&(Y=new Sp,O[N]=Y),Y.getGripSpace()},this.getHand=function(N){let Y=O[N];return Y===void 0&&(Y=new Sp,O[N]=Y),Y.getHandSpace()};function $(N){const Y=C.indexOf(N.inputSource);if(Y===-1)return;const mt=O[Y];mt!==void 0&&(mt.update(N.inputSource,N.frame,m||f),mt.dispatchEvent({type:N.type,data:N.inputSource}))}function lt(){o.removeEventListener("select",$),o.removeEventListener("selectstart",$),o.removeEventListener("selectend",$),o.removeEventListener("squeeze",$),o.removeEventListener("squeezestart",$),o.removeEventListener("squeezeend",$),o.removeEventListener("end",lt),o.removeEventListener("inputsourceschange",ft);for(let N=0;N<O.length;N++){const Y=C[N];Y!==null&&(C[N]=null,O[N].disconnect(Y))}H=null,st=null,T.reset(),t.setRenderTarget(y),S=null,v=null,g=null,o=null,U=null,ve.stop(),s.isPresenting=!1,t.setPixelRatio(B),t.setSize(F.width,F.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){u=N,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){d=N,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(N){m=N},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(N){if(o=N,o!==null){if(y=t.getRenderTarget(),o.addEventListener("select",$),o.addEventListener("selectstart",$),o.addEventListener("selectend",$),o.addEventListener("squeeze",$),o.addEventListener("squeezestart",$),o.addEventListener("squeezeend",$),o.addEventListener("end",lt),o.addEventListener("inputsourceschange",ft),M.xrCompatible!==!0&&await i.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(F),o.renderState.layers===void 0){const Y={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:u};S=new XRWebGLLayer(o,i,Y),o.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),U=new pr(S.framebufferWidth,S.framebufferHeight,{format:Ui,type:ka,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let Y=null,mt=null,ct=null;M.depth&&(ct=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Y=M.stencil?Ao:vo,mt=M.stencil?bo:dr);const Tt={colorFormat:i.RGBA8,depthFormat:ct,scaleFactor:u};g=new XRWebGLBinding(o,i),v=g.createProjectionLayer(Tt),o.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),U=new pr(v.textureWidth,v.textureHeight,{format:Ui,type:ka,depthTexture:new cS(v.textureWidth,v.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await o.requestReferenceSpace(d),ve.setContext(o),ve.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ft(N){for(let Y=0;Y<N.removed.length;Y++){const mt=N.removed[Y],ct=C.indexOf(mt);ct>=0&&(C[ct]=null,O[ct].disconnect(mt))}for(let Y=0;Y<N.added.length;Y++){const mt=N.added[Y];let ct=C.indexOf(mt);if(ct===-1){for(let wt=0;wt<O.length;wt++)if(wt>=C.length){C.push(mt),ct=wt;break}else if(C[wt]===null){C[wt]=mt,ct=wt;break}if(ct===-1)break}const Tt=O[ct];Tt&&Tt.connect(mt)}}const X=new Q,at=new Q;function j(N,Y,mt){X.setFromMatrixPosition(Y.matrixWorld),at.setFromMatrixPosition(mt.matrixWorld);const ct=X.distanceTo(at),Tt=Y.projectionMatrix.elements,wt=mt.projectionMatrix.elements,zt=Tt[14]/(Tt[10]-1),Et=Tt[14]/(Tt[10]+1),bt=(Tt[9]+1)/Tt[5],Ue=(Tt[9]-1)/Tt[5],J=(Tt[8]-1)/Tt[0],fn=(wt[8]+1)/wt[0],ae=zt*J,Qt=zt*fn,Rt=ct/(-J+fn),Ee=Rt*-J;if(Y.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Ee),N.translateZ(Rt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Tt[10]===-1)N.projectionMatrix.copy(Y.projectionMatrix),N.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Kt=zt+Rt,I=Et+Rt,A=ae-Ee,nt=Qt+(ct-Ee),gt=bt*Et/I*Kt,xt=Ue*Et/I*Kt;N.projectionMatrix.makePerspective(A,nt,gt,xt,Kt,I),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function yt(N,Y){Y===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(Y.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(o===null)return;let Y=N.near,mt=N.far;T.texture!==null&&(T.depthNear>0&&(Y=T.depthNear),T.depthFar>0&&(mt=T.depthFar)),R.near=z.near=L.near=Y,R.far=z.far=L.far=mt,(H!==R.near||st!==R.far)&&(o.updateRenderState({depthNear:R.near,depthFar:R.far}),H=R.near,st=R.far),L.layers.mask=N.layers.mask|2,z.layers.mask=N.layers.mask|4,R.layers.mask=L.layers.mask|z.layers.mask;const ct=N.parent,Tt=R.cameras;yt(R,ct);for(let wt=0;wt<Tt.length;wt++)yt(Tt[wt],ct);Tt.length===2?j(R,L,z):R.projectionMatrix.copy(L.projectionMatrix),_t(N,R,ct)};function _t(N,Y,mt){mt===null?N.matrix.copy(Y.matrixWorld):(N.matrix.copy(mt.matrixWorld),N.matrix.invert(),N.matrix.multiply(Y.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(Y.projectionMatrix),N.projectionMatrixInverse.copy(Y.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ro*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(v===null&&S===null))return p},this.setFoveation=function(N){p=N,v!==null&&(v.fixedFoveation=N),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=N)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(R)};let Bt=null;function te(N,Y){if(_=Y.getViewerPose(m||f),E=Y,_!==null){const mt=_.views;S!==null&&(t.setRenderTargetFramebuffer(U,S.framebuffer),t.setRenderTarget(U));let ct=!1;mt.length!==R.cameras.length&&(R.cameras.length=0,ct=!0);for(let wt=0;wt<mt.length;wt++){const zt=mt[wt];let Et=null;if(S!==null)Et=S.getViewport(zt);else{const Ue=g.getViewSubImage(v,zt);Et=Ue.viewport,wt===0&&(t.setRenderTargetTextures(U,Ue.colorTexture,v.ignoreDepthValues?void 0:Ue.depthStencilTexture),t.setRenderTarget(U))}let bt=D[wt];bt===void 0&&(bt=new Yn,bt.layers.enable(wt),bt.viewport=new Oe,D[wt]=bt),bt.matrix.fromArray(zt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(zt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Et.x,Et.y,Et.width,Et.height),wt===0&&(R.matrix.copy(bt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ct===!0&&R.cameras.push(bt)}const Tt=o.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){const wt=g.getDepthInformation(mt[0]);wt&&wt.isValid&&wt.texture&&T.init(t,wt,o.renderState)}}for(let mt=0;mt<O.length;mt++){const ct=C[mt],Tt=O[mt];ct!==null&&Tt!==void 0&&Tt.update(ct,Y,m||f)}Bt&&Bt(N,Y),Y.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Y}),E=null}const ve=new uS;ve.setAnimationLoop(te),this.setAnimationLoop=function(N){Bt=N},this.dispose=function(){}}}const rr=new oa,UC=new ce;function LC(l,t){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,rS(l)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function o(M,y,U,O,C){y.isMeshBasicMaterial||y.isMeshLambertMaterial?u(M,y):y.isMeshToonMaterial?(u(M,y),g(M,y)):y.isMeshPhongMaterial?(u(M,y),_(M,y)):y.isMeshStandardMaterial?(u(M,y),v(M,y),y.isMeshPhysicalMaterial&&S(M,y,C)):y.isMeshMatcapMaterial?(u(M,y),E(M,y)):y.isMeshDepthMaterial?u(M,y):y.isMeshDistanceMaterial?(u(M,y),T(M,y)):y.isMeshNormalMaterial?u(M,y):y.isLineBasicMaterial?(f(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?p(M,y,U,O):y.isSpriteMaterial?m(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function u(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===ai&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===ai&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const U=t.get(y),O=U.envMap,C=U.envMapRotation;O&&(M.envMap.value=O,rr.copy(C),rr.x*=-1,rr.y*=-1,rr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),M.envMapRotation.value.setFromMatrix4(UC.makeRotationFromEuler(rr)),M.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function f(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function p(M,y,U,O){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*U,M.scale.value=O*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function m(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function _(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function g(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function v(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function S(M,y,U){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ai&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,y){y.matcap&&(M.matcap.value=y.matcap)}function T(M,y){const U=t.get(y).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function OC(l,t,i,s){let o={},u={},f=[];const d=l.getParameter(l.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,O){const C=O.program;s.uniformBlockBinding(U,C)}function m(U,O){let C=o[U.id];C===void 0&&(E(U),C=_(U),o[U.id]=C,U.addEventListener("dispose",M));const F=O.program;s.updateUBOMapping(U,F);const B=t.render.frame;u[U.id]!==B&&(v(U),u[U.id]=B)}function _(U){const O=g();U.__bindingPointIndex=O;const C=l.createBuffer(),F=U.__size,B=U.usage;return l.bindBuffer(l.UNIFORM_BUFFER,C),l.bufferData(l.UNIFORM_BUFFER,F,B),l.bindBuffer(l.UNIFORM_BUFFER,null),l.bindBufferBase(l.UNIFORM_BUFFER,O,C),C}function g(){for(let U=0;U<d;U++)if(f.indexOf(U)===-1)return f.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(U){const O=o[U.id],C=U.uniforms,F=U.__cache;l.bindBuffer(l.UNIFORM_BUFFER,O);for(let B=0,L=C.length;B<L;B++){const z=Array.isArray(C[B])?C[B]:[C[B]];for(let D=0,R=z.length;D<R;D++){const H=z[D];if(S(H,B,D,F)===!0){const st=H.__offset,$=Array.isArray(H.value)?H.value:[H.value];let lt=0;for(let ft=0;ft<$.length;ft++){const X=$[ft],at=T(X);typeof X=="number"||typeof X=="boolean"?(H.__data[0]=X,l.bufferSubData(l.UNIFORM_BUFFER,st+lt,H.__data)):X.isMatrix3?(H.__data[0]=X.elements[0],H.__data[1]=X.elements[1],H.__data[2]=X.elements[2],H.__data[3]=0,H.__data[4]=X.elements[3],H.__data[5]=X.elements[4],H.__data[6]=X.elements[5],H.__data[7]=0,H.__data[8]=X.elements[6],H.__data[9]=X.elements[7],H.__data[10]=X.elements[8],H.__data[11]=0):(X.toArray(H.__data,lt),lt+=at.storage/Float32Array.BYTES_PER_ELEMENT)}l.bufferSubData(l.UNIFORM_BUFFER,st,H.__data)}}}l.bindBuffer(l.UNIFORM_BUFFER,null)}function S(U,O,C,F){const B=U.value,L=O+"_"+C;if(F[L]===void 0)return typeof B=="number"||typeof B=="boolean"?F[L]=B:F[L]=B.clone(),!0;{const z=F[L];if(typeof B=="number"||typeof B=="boolean"){if(z!==B)return F[L]=B,!0}else if(z.equals(B)===!1)return z.copy(B),!0}return!1}function E(U){const O=U.uniforms;let C=0;const F=16;for(let L=0,z=O.length;L<z;L++){const D=Array.isArray(O[L])?O[L]:[O[L]];for(let R=0,H=D.length;R<H;R++){const st=D[R],$=Array.isArray(st.value)?st.value:[st.value];for(let lt=0,ft=$.length;lt<ft;lt++){const X=$[lt],at=T(X),j=C%F,yt=j%at.boundary,_t=j+yt;C+=yt,_t!==0&&F-_t<at.storage&&(C+=F-_t),st.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),st.__offset=C,C+=at.storage}}}const B=C%F;return B>0&&(C+=F-B),U.__size=C,U.__cache={},this}function T(U){const O={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(O.boundary=4,O.storage=4):U.isVector2?(O.boundary=8,O.storage=8):U.isVector3||U.isColor?(O.boundary=16,O.storage=12):U.isVector4?(O.boundary=16,O.storage=16):U.isMatrix3?(O.boundary=48,O.storage=48):U.isMatrix4?(O.boundary=64,O.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),O}function M(U){const O=U.target;O.removeEventListener("dispose",M);const C=f.indexOf(O.__bindingPointIndex);f.splice(C,1),l.deleteBuffer(o[O.id]),delete o[O.id],delete u[O.id]}function y(){for(const U in o)l.deleteBuffer(o[U]);f=[],o={},u={}}return{bind:p,update:m,dispose:y}}class IC{constructor(t={}){const{canvas:i=Eb(),context:s=null,depth:o=!0,stencil:u=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=t;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=f;const E=new Uint32Array(4),T=new Int32Array(4);let M=null,y=null;const U=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=Ns,this.toneMappingExposure=1;const C=this;let F=!1,B=0,L=0,z=null,D=-1,R=null;const H=new Oe,st=new Oe;let $=null;const lt=new ie(0);let ft=0,X=i.width,at=i.height,j=1,yt=null,_t=null;const Bt=new Oe(0,0,X,at),te=new Oe(0,0,X,at);let ve=!1;const N=new Om;let Y=!1,mt=!1;const ct=new ce,Tt=new ce,wt=new Q,zt=new Oe,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function Ue(){return z===null?j:1}let J=s;function fn(w,K){return i.getContext(w,K)}try{const w={alpha:!0,depth:o,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Tm}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ut,!1),i.addEventListener("webglcontextcreationerror",Pt,!1),J===null){const K="webgl2";if(J=fn(K,w),J===null)throw fn(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ae,Qt,Rt,Ee,Kt,I,A,nt,gt,xt,pt,Wt,Dt,Ot,ye,St,Gt,Jt,ee,Ht,_e,oe,Ve,V;function Nt(){ae=new HR(J),ae.init(),oe=new bC(J,ae),Qt=new OR(J,ae,t,oe),Rt=new MC(J,ae),Qt.reverseDepthBuffer&&v&&Rt.buffers.depth.setReversed(!0),Ee=new kR(J),Kt=new oC,I=new TC(J,ae,Rt,Kt,Qt,oe,Ee),A=new PR(C),nt=new FR(C),gt=new Zb(J),Ve=new UR(J,gt),xt=new GR(J,gt,Ee,Ve),pt=new qR(J,xt,gt,Ee),ee=new XR(J,Qt,I),St=new IR(Kt),Wt=new rC(C,A,nt,ae,Qt,Ve,St),Dt=new LC(C,Kt),Ot=new uC,ye=new mC(ae),Jt=new NR(C,A,nt,Rt,pt,S,p),Gt=new xC(C,pt,Qt),V=new OC(J,Ee,Qt,Rt),Ht=new LR(J,ae,Ee),_e=new VR(J,ae,Ee),Ee.programs=Wt.programs,C.capabilities=Qt,C.extensions=ae,C.properties=Kt,C.renderLists=Ot,C.shadowMap=Gt,C.state=Rt,C.info=Ee}Nt();const ut=new NC(C,J);this.xr=ut,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(X,at,!1))},this.getSize=function(w){return w.set(X,at)},this.setSize=function(w,K,rt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,at=K,i.width=Math.floor(w*j),i.height=Math.floor(K*j),rt===!0&&(i.style.width=w+"px",i.style.height=K+"px"),this.setViewport(0,0,w,K)},this.getDrawingBufferSize=function(w){return w.set(X*j,at*j).floor()},this.setDrawingBufferSize=function(w,K,rt){X=w,at=K,j=rt,i.width=Math.floor(w*rt),i.height=Math.floor(K*rt),this.setViewport(0,0,w,K)},this.getCurrentViewport=function(w){return w.copy(H)},this.getViewport=function(w){return w.copy(Bt)},this.setViewport=function(w,K,rt,ot){w.isVector4?Bt.set(w.x,w.y,w.z,w.w):Bt.set(w,K,rt,ot),Rt.viewport(H.copy(Bt).multiplyScalar(j).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,K,rt,ot){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,K,rt,ot),Rt.scissor(st.copy(te).multiplyScalar(j).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(w){Rt.setScissorTest(ve=w)},this.setOpaqueSort=function(w){yt=w},this.setTransparentSort=function(w){_t=w},this.getClearColor=function(w){return w.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(w=!0,K=!0,rt=!0){let ot=0;if(w){let Z=!1;if(z!==null){const Mt=z.texture.format;Z=Mt===Nm||Mt===Dm||Mt===Cm}if(Z){const Mt=z.texture.type,Lt=Mt===ka||Mt===dr||Mt===jl||Mt===bo||Mt===Am||Mt===Rm,Xt=Jt.getClearColor(),qt=Jt.getClearAlpha(),Zt=Xt.r,Yt=Xt.g,It=Xt.b;Lt?(E[0]=Zt,E[1]=Yt,E[2]=It,E[3]=qt,J.clearBufferuiv(J.COLOR,0,E)):(T[0]=Zt,T[1]=Yt,T[2]=It,T[3]=qt,J.clearBufferiv(J.COLOR,0,T))}else ot|=J.COLOR_BUFFER_BIT}K&&(ot|=J.DEPTH_BUFFER_BIT),rt&&(ot|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ut,!1),i.removeEventListener("webglcontextcreationerror",Pt,!1),Ot.dispose(),ye.dispose(),Kt.dispose(),A.dispose(),nt.dispose(),pt.dispose(),Ve.dispose(),V.dispose(),Wt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Un),ut.removeEventListener("sessionend",nu),fa.stop()};function vt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const w=Ee.autoReset,K=Gt.enabled,rt=Gt.autoUpdate,ot=Gt.needsUpdate,Z=Gt.type;Nt(),Ee.autoReset=w,Gt.enabled=K,Gt.autoUpdate=rt,Gt.needsUpdate=ot,Gt.type=Z}function Pt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){const K=w.target;K.removeEventListener("dispose",se),Ze(K)}function Ze(w){_n(w),Kt.remove(w)}function _n(w){const K=Kt.get(w).programs;K!==void 0&&(K.forEach(function(rt){Wt.releaseProgram(rt)}),w.isShaderMaterial&&Wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,K,rt,ot,Z,Mt){K===null&&(K=Et);const Lt=Z.isMesh&&Z.matrixWorld.determinant()<0,Xt=_f(w,K,rt,ot,Z);Rt.setMaterial(ot,Lt);let qt=rt.index,Zt=1;if(ot.wireframe===!0){if(qt=xt.getWireframeAttribute(rt),qt===void 0)return;Zt=2}const Yt=rt.drawRange,It=rt.attributes.position;let me=Yt.start*Zt,Pe=(Yt.start+Yt.count)*Zt;Mt!==null&&(me=Math.max(me,Mt.start*Zt),Pe=Math.min(Pe,(Mt.start+Mt.count)*Zt)),qt!==null?(me=Math.max(me,0),Pe=Math.min(Pe,qt.count)):It!=null&&(me=Math.max(me,0),Pe=Math.min(Pe,It.count));const qe=Pe-me;if(qe<0||qe===1/0)return;Ve.setup(Z,ot,Xt,rt,qt);let Ln,De=Ht;if(qt!==null&&(Ln=gt.get(qt),De=_e,De.setIndex(Ln)),Z.isMesh)ot.wireframe===!0?(Rt.setLineWidth(ot.wireframeLinewidth*Ue()),De.setMode(J.LINES)):De.setMode(J.TRIANGLES);else if(Z.isLine){let kt=ot.linewidth;kt===void 0&&(kt=1),Rt.setLineWidth(kt*Ue()),Z.isLineSegments?De.setMode(J.LINES):Z.isLineLoop?De.setMode(J.LINE_LOOP):De.setMode(J.LINE_STRIP)}else Z.isPoints?De.setMode(J.POINTS):Z.isSprite&&De.setMode(J.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)De.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))De.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const kt=Z._multiDrawStarts,Zn=Z._multiDrawCounts,Re=Z._multiDrawCount,hn=qt?gt.get(qt).bytesPerElement:1,si=Kt.get(ot).currentProgram.getUniforms();for(let dn=0;dn<Re;dn++)si.setValue(J,"_gl_DrawID",dn),De.render(kt[dn]/hn,Zn[dn])}else if(Z.isInstancedMesh)De.renderInstances(me,qe,Z.count);else if(rt.isInstancedBufferGeometry){const kt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Zn=Math.min(rt.instanceCount,kt);De.renderInstances(me,qe,Zn)}else De.render(me,qe)};function Ae(w,K,rt){w.transparent===!0&&w.side===sa&&w.forceSinglePass===!1?(w.side=ai,w.needsUpdate=!0,da(w,K,rt),w.side=Va,w.needsUpdate=!0,da(w,K,rt),w.side=sa):da(w,K,rt)}this.compile=function(w,K,rt=null){rt===null&&(rt=w),y=ye.get(rt),y.init(K),O.push(y),rt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),w!==rt&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),y.setupLights();const ot=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Mt=Z.material;if(Mt)if(Array.isArray(Mt))for(let Lt=0;Lt<Mt.length;Lt++){const Xt=Mt[Lt];Ae(Xt,rt,Z),ot.add(Xt)}else Ae(Mt,rt,Z),ot.add(Mt)}),O.pop(),y=null,ot},this.compileAsync=function(w,K,rt=null){const ot=this.compile(w,K,rt);return new Promise(Z=>{function Mt(){if(ot.forEach(function(Lt){Kt.get(Lt).currentProgram.isReady()&&ot.delete(Lt)}),ot.size===0){Z(w);return}setTimeout(Mt,10)}ae.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ke=null;function vn(w){Ke&&Ke(w)}function Un(){fa.stop()}function nu(){fa.start()}const fa=new uS;fa.setAnimationLoop(vn),typeof self<"u"&&fa.setContext(self),this.setAnimationLoop=function(w){Ke=w,ut.setAnimationLoop(w),w===null?fa.stop():fa.start()},ut.addEventListener("sessionstart",Un),ut.addEventListener("sessionend",nu),this.render=function(w,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(K),K=ut.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,K,z),y=ye.get(w,O.length),y.init(K),O.push(y),Tt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),N.setFromProjectionMatrix(Tt),mt=this.localClippingEnabled,Y=St.init(this.clippingPlanes,mt),M=Ot.get(w,U.length),M.init(),U.push(M),ut.enabled===!0&&ut.isPresenting===!0){const Mt=C.xr.getDepthSensingMesh();Mt!==null&&Bo(Mt,K,-1/0,C.sortObjects)}Bo(w,K,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(yt,_t),bt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,bt&&Jt.addToRenderList(M,w),this.info.render.frame++,Y===!0&&St.beginShadows();const rt=y.state.shadowsArray;Gt.render(rt,w,K),Y===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=M.opaque,Z=M.transmissive;if(y.setupLights(),K.isArrayCamera){const Mt=K.cameras;if(Z.length>0)for(let Lt=0,Xt=Mt.length;Lt<Xt;Lt++){const qt=Mt[Lt];Os(ot,Z,w,qt)}bt&&Jt.render(w);for(let Lt=0,Xt=Mt.length;Lt<Xt;Lt++){const qt=Mt[Lt];Ls(M,w,qt,qt.viewport)}}else Z.length>0&&Os(ot,Z,w,K),bt&&Jt.render(w),Ls(M,w,K);z!==null&&(I.updateMultisampleRenderTarget(z),I.updateRenderTargetMipmap(z)),w.isScene===!0&&w.onAfterRender(C,w,K),Ve.resetDefaultState(),D=-1,R=null,O.pop(),O.length>0?(y=O[O.length-1],Y===!0&&St.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function Bo(w,K,rt,ot){if(w.visible===!1)return;if(w.layers.test(K.layers)){if(w.isGroup)rt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(K);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||N.intersectsSprite(w)){ot&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Tt);const Lt=pt.update(w),Xt=w.material;Xt.visible&&M.push(w,Lt,Xt,rt,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||N.intersectsObject(w))){const Lt=pt.update(w),Xt=w.material;if(ot&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),zt.copy(Lt.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(Tt)),Array.isArray(Xt)){const qt=Lt.groups;for(let Zt=0,Yt=qt.length;Zt<Yt;Zt++){const It=qt[Zt],me=Xt[It.materialIndex];me&&me.visible&&M.push(w,Lt,me,rt,zt.z,It)}}else Xt.visible&&M.push(w,Lt,Xt,rt,zt.z,null)}}const Mt=w.children;for(let Lt=0,Xt=Mt.length;Lt<Xt;Lt++)Bo(Mt[Lt],K,rt,ot)}function Ls(w,K,rt,ot){const Z=w.opaque,Mt=w.transmissive,Lt=w.transparent;y.setupLightsView(rt),Y===!0&&St.setGlobalState(C.clippingPlanes,rt),ot&&Rt.viewport(H.copy(ot)),Z.length>0&&ha(Z,K,rt),Mt.length>0&&ha(Mt,K,rt),Lt.length>0&&ha(Lt,K,rt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Os(w,K,rt,ot){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ot.id]===void 0&&(y.state.transmissionRenderTarget[ot.id]=new pr(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Jl:ka,minFilter:za,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const Mt=y.state.transmissionRenderTarget[ot.id],Lt=ot.viewport||H;Mt.setSize(Lt.z,Lt.w);const Xt=C.getRenderTarget();C.setRenderTarget(Mt),C.getClearColor(lt),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),bt&&Jt.render(rt);const qt=C.toneMapping;C.toneMapping=Ns;const Zt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),y.setupLightsView(ot),Y===!0&&St.setGlobalState(C.clippingPlanes,ot),ha(w,rt,ot),I.updateMultisampleRenderTarget(Mt),I.updateRenderTargetMipmap(Mt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let It=0,me=K.length;It<me;It++){const Pe=K[It],qe=Pe.object,Ln=Pe.geometry,De=Pe.material,kt=Pe.group;if(De.side===sa&&qe.layers.test(ot.layers)){const Zn=De.side;De.side=ai,De.needsUpdate=!0,Wi(qe,rt,ot,Ln,De,kt),De.side=Zn,De.needsUpdate=!0,Yt=!0}}Yt===!0&&(I.updateMultisampleRenderTarget(Mt),I.updateRenderTargetMipmap(Mt))}C.setRenderTarget(Xt),C.setClearColor(lt,ft),Zt!==void 0&&(ot.viewport=Zt),C.toneMapping=qt}function ha(w,K,rt){const ot=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,Mt=w.length;Z<Mt;Z++){const Lt=w[Z],Xt=Lt.object,qt=Lt.geometry,Zt=ot===null?Lt.material:ot,Yt=Lt.group;Xt.layers.test(rt.layers)&&Wi(Xt,K,rt,qt,Zt,Yt)}}function Wi(w,K,rt,ot,Z,Mt){w.onBeforeRender(C,K,rt,ot,Z,Mt),w.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(C,K,rt,ot,w,Mt),Z.transparent===!0&&Z.side===sa&&Z.forceSinglePass===!1?(Z.side=ai,Z.needsUpdate=!0,C.renderBufferDirect(rt,K,ot,Z,w,Mt),Z.side=Va,Z.needsUpdate=!0,C.renderBufferDirect(rt,K,ot,Z,w,Mt),Z.side=sa):C.renderBufferDirect(rt,K,ot,Z,w,Mt),w.onAfterRender(C,K,rt,ot,Z,Mt)}function da(w,K,rt){K.isScene!==!0&&(K=Et);const ot=Kt.get(w),Z=y.state.lights,Mt=y.state.shadowsArray,Lt=Z.state.version,Xt=Wt.getParameters(w,Z.state,Mt,K,rt),qt=Wt.getProgramCacheKey(Xt);let Zt=ot.programs;ot.environment=w.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(w.isMeshStandardMaterial?nt:A).get(w.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&w.envMap===null?K.environmentRotation:w.envMapRotation,Zt===void 0&&(w.addEventListener("dispose",se),Zt=new Map,ot.programs=Zt);let Yt=Zt.get(qt);if(Yt!==void 0){if(ot.currentProgram===Yt&&ot.lightsStateVersion===Lt)return zo(w,Xt),Yt}else Xt.uniforms=Wt.getUniforms(w),w.onBeforeCompile(Xt,C),Yt=Wt.acquireProgram(Xt,qt),Zt.set(qt,Yt),ot.uniforms=Xt.uniforms;const It=ot.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(It.clippingPlanes=St.uniform),zo(w,Xt),ot.needsLights=Fo(w),ot.lightsStateVersion=Lt,ot.needsLights&&(It.ambientLightColor.value=Z.state.ambient,It.lightProbe.value=Z.state.probe,It.directionalLights.value=Z.state.directional,It.directionalLightShadows.value=Z.state.directionalShadow,It.spotLights.value=Z.state.spot,It.spotLightShadows.value=Z.state.spotShadow,It.rectAreaLights.value=Z.state.rectArea,It.ltc_1.value=Z.state.rectAreaLTC1,It.ltc_2.value=Z.state.rectAreaLTC2,It.pointLights.value=Z.state.point,It.pointLightShadows.value=Z.state.pointShadow,It.hemisphereLights.value=Z.state.hemi,It.directionalShadowMap.value=Z.state.directionalShadowMap,It.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,It.spotShadowMap.value=Z.state.spotShadowMap,It.spotLightMatrix.value=Z.state.spotLightMatrix,It.spotLightMap.value=Z.state.spotLightMap,It.pointShadowMap.value=Z.state.pointShadowMap,It.pointShadowMatrix.value=Z.state.pointShadowMatrix),ot.currentProgram=Yt,ot.uniformsList=null,Yt}function qa(w){if(w.uniformsList===null){const K=w.currentProgram.getUniforms();w.uniformsList=of.seqWithValue(K.seq,w.uniforms)}return w.uniformsList}function zo(w,K){const rt=Kt.get(w);rt.outputColorSpace=K.outputColorSpace,rt.batching=K.batching,rt.batchingColor=K.batchingColor,rt.instancing=K.instancing,rt.instancingColor=K.instancingColor,rt.instancingMorph=K.instancingMorph,rt.skinning=K.skinning,rt.morphTargets=K.morphTargets,rt.morphNormals=K.morphNormals,rt.morphColors=K.morphColors,rt.morphTargetsCount=K.morphTargetsCount,rt.numClippingPlanes=K.numClippingPlanes,rt.numIntersection=K.numClipIntersection,rt.vertexAlphas=K.vertexAlphas,rt.vertexTangents=K.vertexTangents,rt.toneMapping=K.toneMapping}function _f(w,K,rt,ot,Z){K.isScene!==!0&&(K=Et),I.resetTextureUnits();const Mt=K.fog,Lt=ot.isMeshStandardMaterial?K.environment:null,Xt=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Kn,qt=(ot.isMeshStandardMaterial?nt:A).get(ot.envMap||Lt),Zt=ot.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Yt=!!rt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),It=!!rt.morphAttributes.position,me=!!rt.morphAttributes.normal,Pe=!!rt.morphAttributes.color;let qe=Ns;ot.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(qe=C.toneMapping);const Ln=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,De=Ln!==void 0?Ln.length:0,kt=Kt.get(ot),Zn=y.state.lights;if(Y===!0&&(mt===!0||w!==R)){const Fn=w===R&&ot.id===D;St.setState(ot,w,Fn)}let Re=!1;ot.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Zn.state.version||kt.outputColorSpace!==Xt||Z.isBatchedMesh&&kt.batching===!1||!Z.isBatchedMesh&&kt.batching===!0||Z.isBatchedMesh&&kt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&kt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&kt.instancing===!1||!Z.isInstancedMesh&&kt.instancing===!0||Z.isSkinnedMesh&&kt.skinning===!1||!Z.isSkinnedMesh&&kt.skinning===!0||Z.isInstancedMesh&&kt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&kt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&kt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&kt.instancingMorph===!1&&Z.morphTexture!==null||kt.envMap!==qt||ot.fog===!0&&kt.fog!==Mt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==St.numPlanes||kt.numIntersection!==St.numIntersection)||kt.vertexAlphas!==Zt||kt.vertexTangents!==Yt||kt.morphTargets!==It||kt.morphNormals!==me||kt.morphColors!==Pe||kt.toneMapping!==qe||kt.morphTargetsCount!==De)&&(Re=!0):(Re=!0,kt.__version=ot.version);let hn=kt.currentProgram;Re===!0&&(hn=da(ot,K,Z));let si=!1,dn=!1,yi=!1;const re=hn.getUniforms(),ri=kt.uniforms;if(Rt.useProgram(hn.program)&&(si=!0,dn=!0,yi=!0),ot.id!==D&&(D=ot.id,dn=!0),si||R!==w){Rt.buffers.depth.getReversed()?(ct.copy(w.projectionMatrix),bb(ct),Ab(ct),re.setValue(J,"projectionMatrix",ct)):re.setValue(J,"projectionMatrix",w.projectionMatrix),re.setValue(J,"viewMatrix",w.matrixWorldInverse);const On=re.map.cameraPosition;On!==void 0&&On.setValue(J,wt.setFromMatrixPosition(w.matrixWorld)),Qt.logarithmicDepthBuffer&&re.setValue(J,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&re.setValue(J,"isOrthographic",w.isOrthographicCamera===!0),R!==w&&(R=w,dn=!0,yi=!0)}if(Z.isSkinnedMesh){re.setOptional(J,Z,"bindMatrix"),re.setOptional(J,Z,"bindMatrixInverse");const Fn=Z.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),re.setValue(J,"boneTexture",Fn.boneTexture,I))}Z.isBatchedMesh&&(re.setOptional(J,Z,"batchingTexture"),re.setValue(J,"batchingTexture",Z._matricesTexture,I),re.setOptional(J,Z,"batchingIdTexture"),re.setValue(J,"batchingIdTexture",Z._indirectTexture,I),re.setOptional(J,Z,"batchingColorTexture"),Z._colorsTexture!==null&&re.setValue(J,"batchingColorTexture",Z._colorsTexture,I));const Wa=rt.morphAttributes;if((Wa.position!==void 0||Wa.normal!==void 0||Wa.color!==void 0)&&ee.update(Z,rt,hn),(dn||kt.receiveShadow!==Z.receiveShadow)&&(kt.receiveShadow=Z.receiveShadow,re.setValue(J,"receiveShadow",Z.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(ri.envMap.value=qt,ri.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&K.environment!==null&&(ri.envMapIntensity.value=K.environmentIntensity),dn&&(re.setValue(J,"toneMappingExposure",C.toneMappingExposure),kt.needsLights&&iu(ri,yi),Mt&&ot.fog===!0&&Dt.refreshFogUniforms(ri,Mt),Dt.refreshMaterialUniforms(ri,ot,j,at,y.state.transmissionRenderTarget[w.id]),of.upload(J,qa(kt),ri,I)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(of.upload(J,qa(kt),ri,I),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&re.setValue(J,"center",Z.center),re.setValue(J,"modelViewMatrix",Z.modelViewMatrix),re.setValue(J,"normalMatrix",Z.normalMatrix),re.setValue(J,"modelMatrix",Z.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const Fn=ot.uniformsGroups;for(let On=0,Hn=Fn.length;On<Hn;On++){const au=Fn[On];V.update(au,hn),V.bind(au,hn)}}return hn}function iu(w,K){w.ambientLightColor.needsUpdate=K,w.lightProbe.needsUpdate=K,w.directionalLights.needsUpdate=K,w.directionalLightShadows.needsUpdate=K,w.pointLights.needsUpdate=K,w.pointLightShadows.needsUpdate=K,w.spotLights.needsUpdate=K,w.spotLightShadows.needsUpdate=K,w.rectAreaLights.needsUpdate=K,w.hemisphereLights.needsUpdate=K}function Fo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(w,K,rt){Kt.get(w.texture).__webglTexture=K,Kt.get(w.depthTexture).__webglTexture=rt;const ot=Kt.get(w);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=rt===void 0,ot.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,K){const rt=Kt.get(w);rt.__webglFramebuffer=K,rt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(w,K=0,rt=0){z=w,B=K,L=rt;let ot=!0,Z=null,Mt=!1,Lt=!1;if(w){const qt=Kt.get(w);if(qt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(J.FRAMEBUFFER,null),ot=!1;else if(qt.__webglFramebuffer===void 0)I.setupRenderTarget(w);else if(qt.__hasExternalTextures)I.rebindTextures(w,Kt.get(w.texture).__webglTexture,Kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const It=w.depthTexture;if(qt.__boundDepthTexture!==It){if(It!==null&&Kt.has(It)&&(w.width!==It.image.width||w.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(w)}}const Zt=w.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Lt=!0);const Yt=Kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Yt[K])?Z=Yt[K][rt]:Z=Yt[K],Mt=!0):w.samples>0&&I.useMultisampledRTT(w)===!1?Z=Kt.get(w).__webglMultisampledFramebuffer:Array.isArray(Yt)?Z=Yt[rt]:Z=Yt,H.copy(w.viewport),st.copy(w.scissor),$=w.scissorTest}else H.copy(Bt).multiplyScalar(j).floor(),st.copy(te).multiplyScalar(j).floor(),$=ve;if(Rt.bindFramebuffer(J.FRAMEBUFFER,Z)&&ot&&Rt.drawBuffers(w,Z),Rt.viewport(H),Rt.scissor(st),Rt.setScissorTest($),Mt){const qt=Kt.get(w.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+K,qt.__webglTexture,rt)}else if(Lt){const qt=Kt.get(w.texture),Zt=K||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,qt.__webglTexture,rt||0,Zt)}D=-1},this.readRenderTargetPixels=function(w,K,rt,ot,Z,Mt,Lt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(Xt=Xt[Lt]),Xt){Rt.bindFramebuffer(J.FRAMEBUFFER,Xt);try{const qt=w.texture,Zt=qt.format,Yt=qt.type;if(!Qt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=w.width-ot&&rt>=0&&rt<=w.height-Z&&J.readPixels(K,rt,ot,Z,oe.convert(Zt),oe.convert(Yt),Mt)}finally{const qt=z!==null?Kt.get(z).__webglFramebuffer:null;Rt.bindFramebuffer(J.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(w,K,rt,ot,Z,Mt,Lt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(Xt=Xt[Lt]),Xt){const qt=w.texture,Zt=qt.format,Yt=qt.type;if(!Qt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=w.width-ot&&rt>=0&&rt<=w.height-Z){Rt.bindFramebuffer(J.FRAMEBUFFER,Xt);const It=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,It),J.bufferData(J.PIXEL_PACK_BUFFER,Mt.byteLength,J.STREAM_READ),J.readPixels(K,rt,ot,Z,oe.convert(Zt),oe.convert(Yt),0);const me=z!==null?Kt.get(z).__webglFramebuffer:null;Rt.bindFramebuffer(J.FRAMEBUFFER,me);const Pe=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Tb(J,Pe,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,It),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Mt),J.deleteBuffer(It),J.deleteSync(Pe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,K=null,rt=0){w.isTexture!==!0&&(Gl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,w=arguments[1]);const ot=Math.pow(2,-rt),Z=Math.floor(w.image.width*ot),Mt=Math.floor(w.image.height*ot),Lt=K!==null?K.x:0,Xt=K!==null?K.y:0;I.setTexture2D(w,0),J.copyTexSubImage2D(J.TEXTURE_2D,rt,0,0,Lt,Xt,Z,Mt),Rt.unbindTexture()},this.copyTextureToTexture=function(w,K,rt=null,ot=null,Z=0){w.isTexture!==!0&&(Gl("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,w=arguments[1],K=arguments[2],Z=arguments[3]||0,rt=null);let Mt,Lt,Xt,qt,Zt,Yt,It,me,Pe;const qe=w.isCompressedTexture?w.mipmaps[Z]:w.image;rt!==null?(Mt=rt.max.x-rt.min.x,Lt=rt.max.y-rt.min.y,Xt=rt.isBox3?rt.max.z-rt.min.z:1,qt=rt.min.x,Zt=rt.min.y,Yt=rt.isBox3?rt.min.z:0):(Mt=qe.width,Lt=qe.height,Xt=qe.depth||1,qt=0,Zt=0,Yt=0),ot!==null?(It=ot.x,me=ot.y,Pe=ot.z):(It=0,me=0,Pe=0);const Ln=oe.convert(K.format),De=oe.convert(K.type);let kt;K.isData3DTexture?(I.setTexture3D(K,0),kt=J.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(I.setTexture2DArray(K,0),kt=J.TEXTURE_2D_ARRAY):(I.setTexture2D(K,0),kt=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,K.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,K.unpackAlignment);const Zn=J.getParameter(J.UNPACK_ROW_LENGTH),Re=J.getParameter(J.UNPACK_IMAGE_HEIGHT),hn=J.getParameter(J.UNPACK_SKIP_PIXELS),si=J.getParameter(J.UNPACK_SKIP_ROWS),dn=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,qe.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,qe.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,qt),J.pixelStorei(J.UNPACK_SKIP_ROWS,Zt),J.pixelStorei(J.UNPACK_SKIP_IMAGES,Yt);const yi=w.isDataArrayTexture||w.isData3DTexture,re=K.isDataArrayTexture||K.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const ri=Kt.get(w),Wa=Kt.get(K),Fn=Kt.get(ri.__renderTarget),On=Kt.get(Wa.__renderTarget);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Rt.bindFramebuffer(J.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Hn=0;Hn<Xt;Hn++)yi&&J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Kt.get(w).__webglTexture,Z,Yt+Hn),w.isDepthTexture?(re&&J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Kt.get(K).__webglTexture,Z,Pe+Hn),J.blitFramebuffer(qt,Zt,Mt,Lt,It,me,Mt,Lt,J.DEPTH_BUFFER_BIT,J.NEAREST)):re?J.copyTexSubImage3D(kt,Z,It,me,Pe+Hn,qt,Zt,Mt,Lt):J.copyTexSubImage2D(kt,Z,It,me,Pe+Hn,qt,Zt,Mt,Lt);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else re?w.isDataTexture||w.isData3DTexture?J.texSubImage3D(kt,Z,It,me,Pe,Mt,Lt,Xt,Ln,De,qe.data):K.isCompressedArrayTexture?J.compressedTexSubImage3D(kt,Z,It,me,Pe,Mt,Lt,Xt,Ln,qe.data):J.texSubImage3D(kt,Z,It,me,Pe,Mt,Lt,Xt,Ln,De,qe):w.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Z,It,me,Mt,Lt,Ln,De,qe.data):w.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Z,It,me,qe.width,qe.height,Ln,qe.data):J.texSubImage2D(J.TEXTURE_2D,Z,It,me,Mt,Lt,Ln,De,qe);J.pixelStorei(J.UNPACK_ROW_LENGTH,Zn),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Re),J.pixelStorei(J.UNPACK_SKIP_PIXELS,hn),J.pixelStorei(J.UNPACK_SKIP_ROWS,si),J.pixelStorei(J.UNPACK_SKIP_IMAGES,dn),Z===0&&K.generateMipmaps&&J.generateMipmap(kt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(w,K,rt=null,ot=null,Z=0){return w.isTexture!==!0&&(Gl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,ot=arguments[1]||null,w=arguments[2],K=arguments[3],Z=arguments[4]||0),Gl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,K,rt,ot,Z)},this.initRenderTarget=function(w){Kt.get(w).__webglFramebuffer===void 0&&I.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?I.setTextureCube(w,0):w.isData3DTexture?I.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?I.setTexture2DArray(w,0):I.setTexture2D(w,0),Rt.unbindTexture()},this.resetState=function(){B=0,L=0,z=null,Rt.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),i.unpackColorSpace=we._getUnpackColorSpace()}}class PC extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oa,this.environmentIntensity=1,this.environmentRotation=new oa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class BC{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=gm,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let o=0,u=this.stride;o<u;o++)this.array[t+o]=i.array[s+o];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qn=new Q;class Bm{constructor(t,i,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)qn.fromBufferAttribute(this,i),qn.applyMatrix4(t),this.setXYZ(i,qn.x,qn.y,qn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)qn.fromBufferAttribute(this,i),qn.applyNormalMatrix(t),this.setXYZ(i,qn.x,qn.y,qn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)qn.fromBufferAttribute(this,i),qn.transformDirection(t),this.setXYZ(i,qn.x,qn.y,qn.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(s=Vi(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=He(s,this.array)),this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Vi(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Vi(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Vi(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Vi(i,this.array)),i}setXY(t,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),s=He(s,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),s=He(s,this.array),o=He(o,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,i,s,o,u){return t=t*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),s=He(s,this.array),o=He(o,this.array),u=He(u,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=u,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const o=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[o+u])}return new tn(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Bm(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const o=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[o+u])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ux=new Q,cx=new Oe,fx=new Oe,zC=new Q,hx=new ce,qc=new Q,Mp=new la,dx=new ce,Ep=new $l;class FC extends ii{constructor(t,i){super(t,i),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fy,this.bindMatrix=new ce,this.bindMatrixInverse=new ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xa),this.boundingBox.makeEmpty();const i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,qc),this.boundingBox.expandByPoint(qc)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new la),this.boundingSphere.makeEmpty();const i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,qc),this.boundingSphere.expandByPoint(qc)}copy(t,i){return super.copy(t,i),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,i){const s=this.material,o=this.matrixWorld;s!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mp.copy(this.boundingSphere),Mp.applyMatrix4(o),t.ray.intersectsSphere(Mp)!==!1&&(dx.copy(o).invert(),Ep.copy(t.ray).applyMatrix4(dx),!(this.boundingBox!==null&&Ep.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,i,Ep)))}getVertexPosition(t,i){return super.getVertexPosition(t,i),this.applyBoneTransform(t,i),i}bind(t,i){this.skeleton=t,i===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld),this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Oe,i=this.geometry.attributes.skinWeight;for(let s=0,o=i.count;s<o;s++){t.fromBufferAttribute(i,s);const u=1/t.manhattanLength();u!==1/0?t.multiplyScalar(u):t.set(1,0,0,0),i.setXYZW(s,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===fy?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===YT?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,i){const s=this.skeleton,o=this.geometry;cx.fromBufferAttribute(o.attributes.skinIndex,t),fx.fromBufferAttribute(o.attributes.skinWeight,t),ux.copy(i).applyMatrix4(this.bindMatrix),i.set(0,0,0);for(let u=0;u<4;u++){const f=fx.getComponent(u);if(f!==0){const d=cx.getComponent(u);hx.multiplyMatrices(s.bones[d].matrixWorld,s.boneInverses[d]),i.addScaledVector(zC.copy(ux).applyMatrix4(hx),f)}}return i.applyMatrix4(this.bindMatrixInverse)}}class mS extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}}class gS extends En{constructor(t=null,i=1,s=1,o,u,f,d,p,m=jn,_=jn,g,v){super(null,f,d,p,m,_,o,u,g,v),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const px=new ce,HC=new ce;class zm{constructor(t=[],i=[]){this.uuid=Xi(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let s=0,o=this.bones.length;s<o;s++)this.boneInverses.push(new ce)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){const s=new ce;this.bones[t]&&s.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(s)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];s&&s.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];s&&(s.parent&&s.parent.isBone?(s.matrix.copy(s.parent.matrixWorld).invert(),s.matrix.multiply(s.matrixWorld)):s.matrix.copy(s.matrixWorld),s.matrix.decompose(s.position,s.quaternion,s.scale))}}update(){const t=this.bones,i=this.boneInverses,s=this.boneMatrices,o=this.boneTexture;for(let u=0,f=t.length;u<f;u++){const d=t[u]?t[u].matrixWorld:HC;px.multiplyMatrices(d,i[u]),px.toArray(s,u*16)}o!==null&&(o.needsUpdate=!0)}clone(){return new zm(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const i=new Float32Array(t*t*4);i.set(this.boneMatrices);const s=new gS(i,t,t,Ui,ki);return s.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=s,this}getBoneByName(t){for(let i=0,s=this.bones.length;i<s;i++){const o=this.bones[i];if(o.name===t)return o}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let s=0,o=t.bones.length;s<o;s++){const u=t.bones[s];let f=i[u];f===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",u),f=new mS),this.bones.push(f),this.boneInverses.push(new ce().fromArray(t.boneInverses[s]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const i=this.bones,s=this.boneInverses;for(let o=0,u=i.length;o<u;o++){const f=i[o];t.bones.push(f.uuid);const d=s[o];t.boneInverses.push(d.toArray())}return t}}class vm extends tn{constructor(t,i,s,o=1){super(t,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const mo=new ce,mx=new ce,Wc=[],gx=new Xa,GC=new ce,Ol=new ii,Il=new la;class VC extends ii{constructor(t,i,s){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new vm(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,GC)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Xa),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,mo),gx.copy(t.boundingBox).applyMatrix4(mo),this.boundingBox.union(gx)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new la),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,mo),Il.copy(t.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Il)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,i){i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const s=i.morphTargetInfluences,o=this.morphTexture.source.data.data,u=s.length+1,f=t*u+1;for(let d=0;d<s.length;d++)s[d]=o[f+d]}raycast(t,i){const s=this.matrixWorld,o=this.count;if(Ol.geometry=this.geometry,Ol.material=this.material,Ol.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Il.copy(this.boundingSphere),Il.applyMatrix4(s),t.ray.intersectsSphere(Il)!==!1))for(let u=0;u<o;u++){this.getMatrixAt(u,mo),mx.multiplyMatrices(s,mo),Ol.matrixWorld=mx,Ol.raycast(t,Wc);for(let f=0,d=Wc.length;f<d;f++){const p=Wc[f];p.instanceId=u,p.object=this,i.push(p)}Wc.length=0}}setColorAt(t,i){this.instanceColor===null&&(this.instanceColor=new vm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,i){i.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,i){const s=i.morphTargetInfluences,o=s.length+1;this.morphTexture===null&&(this.morphTexture=new gS(new Float32Array(o*this.count),o,this.count,wm,ki));const u=this.morphTexture.source.data.data;let f=0;for(let m=0;m<s.length;m++)f+=s[m];const d=this.geometry.morphTargetsRelative?1:1-f,p=o*t;u[p]=d,u.set(s,p+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class _S extends ra{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ff=new Q,hf=new Q,_x=new ce,Pl=new $l,Yc=new la,Tp=new Q,vx=new Q;class Fm extends en{constructor(t=new vi,i=new _S){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let o=1,u=i.count;o<u;o++)ff.fromBufferAttribute(i,o-1),hf.fromBufferAttribute(i,o),s[o]=s[o-1],s[o]+=ff.distanceTo(hf);t.setAttribute("lineDistance",new Ga(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,o=this.matrixWorld,u=t.params.Line.threshold,f=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Yc.copy(s.boundingSphere),Yc.applyMatrix4(o),Yc.radius+=u,t.ray.intersectsSphere(Yc)===!1)return;_x.copy(o).invert(),Pl.copy(t.ray).applyMatrix4(_x);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,_=s.index,v=s.attributes.position;if(_!==null){const S=Math.max(0,f.start),E=Math.min(_.count,f.start+f.count);for(let T=S,M=E-1;T<M;T+=m){const y=_.getX(T),U=_.getX(T+1),O=jc(this,t,Pl,p,y,U);O&&i.push(O)}if(this.isLineLoop){const T=_.getX(E-1),M=_.getX(S),y=jc(this,t,Pl,p,T,M);y&&i.push(y)}}else{const S=Math.max(0,f.start),E=Math.min(v.count,f.start+f.count);for(let T=S,M=E-1;T<M;T+=m){const y=jc(this,t,Pl,p,T,T+1);y&&i.push(y)}if(this.isLineLoop){const T=jc(this,t,Pl,p,E-1,S);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=o.length;u<f;u++){const d=o[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function jc(l,t,i,s,o,u){const f=l.geometry.attributes.position;if(ff.fromBufferAttribute(f,o),hf.fromBufferAttribute(f,u),i.distanceSqToSegment(ff,hf,Tp,vx)>s)return;Tp.applyMatrix4(l.matrixWorld);const p=t.ray.origin.distanceTo(Tp);if(!(p<t.near||p>t.far))return{distance:p,point:vx.clone().applyMatrix4(l.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:l}}const yx=new Q,xx=new Q;class kC extends Fm{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let o=0,u=i.count;o<u;o+=2)yx.fromBufferAttribute(i,o),xx.fromBufferAttribute(i,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+yx.distanceTo(xx);t.setAttribute("lineDistance",new Ga(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class XC extends Fm{constructor(t,i){super(t,i),this.isLineLoop=!0,this.type="LineLoop"}}class vS extends ra{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sx=new ce,ym=new $l,Kc=new la,Zc=new Q;class lf extends en{constructor(t=new vi,i=new vS){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,o=this.matrixWorld,u=t.params.Points.threshold,f=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Kc.copy(s.boundingSphere),Kc.applyMatrix4(o),Kc.radius+=u,t.ray.intersectsSphere(Kc)===!1)return;Sx.copy(o).invert(),ym.copy(t.ray).applyMatrix4(Sx);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=s.index,g=s.attributes.position;if(m!==null){const v=Math.max(0,f.start),S=Math.min(m.count,f.start+f.count);for(let E=v,T=S;E<T;E++){const M=m.getX(E);Zc.fromBufferAttribute(g,M),Mx(Zc,M,p,o,t,i,this)}}else{const v=Math.max(0,f.start),S=Math.min(g.count,f.start+f.count);for(let E=v,T=S;E<T;E++)Zc.fromBufferAttribute(g,E),Mx(Zc,E,p,o,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=o.length;u<f;u++){const d=o[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function Mx(l,t,i,s,o,u,f){const d=ym.distanceSqToPoint(l);if(d<i){const p=new Q;ym.closestPointToPoint(l,p),p.applyMatrix4(s);const m=o.ray.origin.distanceTo(p);if(m<o.near||m>o.far)return;u.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:f})}}class Hm extends ra{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jx,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ua extends Hm{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function Qc(l,t,i){return!l||!i&&l.constructor===t?l:typeof t.BYTES_PER_ELEMENT=="number"?new t(l):Array.prototype.slice.call(l)}function qC(l){return ArrayBuffer.isView(l)&&!(l instanceof DataView)}function WC(l){function t(o,u){return l[o]-l[u]}const i=l.length,s=new Array(i);for(let o=0;o!==i;++o)s[o]=o;return s.sort(t),s}function Ex(l,t,i){const s=l.length,o=new l.constructor(s);for(let u=0,f=0;f!==s;++u){const d=i[u]*t;for(let p=0;p!==t;++p)o[f++]=l[d+p]}return o}function yS(l,t,i,s){let o=1,u=l[0];for(;u!==void 0&&u[s]===void 0;)u=l[o++];if(u===void 0)return;let f=u[s];if(f!==void 0)if(Array.isArray(f))do f=u[s],f!==void 0&&(t.push(u.time),i.push.apply(i,f)),u=l[o++];while(u!==void 0);else if(f.toArray!==void 0)do f=u[s],f!==void 0&&(t.push(u.time),f.toArray(i,i.length)),u=l[o++];while(u!==void 0);else do f=u[s],f!==void 0&&(t.push(u.time),i.push(f)),u=l[o++];while(u!==void 0)}class eu{constructor(t,i,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new i.constructor(s),this.sampleValues=i,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){const i=this.parameterPositions;let s=this._cachedIndex,o=i[s],u=i[s-1];t:{e:{let f;n:{i:if(!(t<o)){for(let d=s+2;;){if(o===void 0){if(t<u)break i;return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===d)break;if(u=o,o=i[++s],t<o)break e}f=i.length;break n}if(!(t>=u)){const d=i[1];t<d&&(s=2,u=d);for(let p=s-2;;){if(u===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===p)break;if(o=u,u=i[--s-1],t>=u)break e}f=s,s=0;break n}break t}for(;s<f;){const d=s+f>>>1;t<i[d]?f=d:s=d+1}if(o=i[s],u=i[s-1],u===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,u,o)}return this.interpolate_(s,u,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,u=t*o;for(let f=0;f!==o;++f)i[f]=s[u+f];return i}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class YC extends eu{constructor(t,i,s,o){super(t,i,s,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hy,endingEnd:hy}}intervalChanged_(t,i,s){const o=this.parameterPositions;let u=t-2,f=t+1,d=o[u],p=o[f];if(d===void 0)switch(this.getSettings_().endingStart){case dy:u=t,d=2*i-s;break;case py:u=o.length-2,d=i+o[u]-o[u+1];break;default:u=t,d=s}if(p===void 0)switch(this.getSettings_().endingEnd){case dy:f=t,p=2*s-i;break;case py:f=1,p=s+o[1]-o[0];break;default:f=t-1,p=i}const m=(s-i)*.5,_=this.valueSize;this._weightPrev=m/(i-d),this._weightNext=m/(p-s),this._offsetPrev=u*_,this._offsetNext=f*_}interpolate_(t,i,s,o){const u=this.resultBuffer,f=this.sampleValues,d=this.valueSize,p=t*d,m=p-d,_=this._offsetPrev,g=this._offsetNext,v=this._weightPrev,S=this._weightNext,E=(s-i)/(o-i),T=E*E,M=T*E,y=-v*M+2*v*T-v*E,U=(1+v)*M+(-1.5-2*v)*T+(-.5+v)*E+1,O=(-1-S)*M+(1.5+S)*T+.5*E,C=S*M-S*T;for(let F=0;F!==d;++F)u[F]=y*f[_+F]+U*f[m+F]+O*f[p+F]+C*f[g+F];return u}}class jC extends eu{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){const u=this.resultBuffer,f=this.sampleValues,d=this.valueSize,p=t*d,m=p-d,_=(s-i)/(o-i),g=1-_;for(let v=0;v!==d;++v)u[v]=f[m+v]*g+f[p+v]*_;return u}}class KC extends eu{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}}class ca{constructor(t,i,s,o){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qc(i,this.TimeBufferType),this.values=Qc(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){const i=t.constructor;let s;if(i.toJSON!==this.toJSON)s=i.toJSON(t);else{s={name:t.name,times:Qc(t.times,Array),values:Qc(t.values,Array)};const o=t.getInterpolation();o!==t.DefaultInterpolation&&(s.interpolation=o)}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new KC(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jC(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new YC(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let i;switch(t){case Kl:i=this.InterpolantFactoryMethodDiscrete;break;case Zl:i=this.InterpolantFactoryMethodLinear;break;case jd:i=this.InterpolantFactoryMethodSmooth;break}if(i===void 0){const s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kl;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return jd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]+=t}return this}scale(t){if(t!==1){const i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]*=t}return this}trim(t,i){const s=this.times,o=s.length;let u=0,f=o-1;for(;u!==o&&s[u]<t;)++u;for(;f!==-1&&s[f]>i;)--f;if(++f,u!==0||f!==o){u>=f&&(f=Math.max(f,1),u=f-1);const d=this.getValueSize();this.times=s.slice(u,f),this.values=this.values.slice(u*d,f*d)}return this}validate(){let t=!0;const i=this.getValueSize();i-Math.floor(i)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const s=this.times,o=this.values,u=s.length;u===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let f=null;for(let d=0;d!==u;d++){const p=s[d];if(typeof p=="number"&&isNaN(p)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,d,p),t=!1;break}if(f!==null&&f>p){console.error("THREE.KeyframeTrack: Out of order keys.",this,d,p,f),t=!1;break}f=p}if(o!==void 0&&qC(o))for(let d=0,p=o.length;d!==p;++d){const m=o[d];if(isNaN(m)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,d,m),t=!1;break}}return t}optimize(){const t=this.times.slice(),i=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===jd,u=t.length-1;let f=1;for(let d=1;d<u;++d){let p=!1;const m=t[d],_=t[d+1];if(m!==_&&(d!==1||m!==t[0]))if(o)p=!0;else{const g=d*s,v=g-s,S=g+s;for(let E=0;E!==s;++E){const T=i[g+E];if(T!==i[v+E]||T!==i[S+E]){p=!0;break}}}if(p){if(d!==f){t[f]=t[d];const g=d*s,v=f*s;for(let S=0;S!==s;++S)i[v+S]=i[g+S]}++f}}if(u>0){t[f]=t[u];for(let d=u*s,p=f*s,m=0;m!==s;++m)i[p+m]=i[d+m];++f}return f!==t.length?(this.times=t.slice(0,f),this.values=i.slice(0,f*s)):(this.times=t,this.values=i),this}clone(){const t=this.times.slice(),i=this.values.slice(),s=this.constructor,o=new s(this.name,t,i);return o.createInterpolant=this.createInterpolant,o}}ca.prototype.TimeBufferType=Float32Array;ca.prototype.ValueBufferType=Float32Array;ca.prototype.DefaultInterpolation=Zl;class Oo extends ca{constructor(t,i,s){super(t,i,s)}}Oo.prototype.ValueTypeName="bool";Oo.prototype.ValueBufferType=Array;Oo.prototype.DefaultInterpolation=Kl;Oo.prototype.InterpolantFactoryMethodLinear=void 0;Oo.prototype.InterpolantFactoryMethodSmooth=void 0;class xS extends ca{}xS.prototype.ValueTypeName="color";class Co extends ca{}Co.prototype.ValueTypeName="number";class ZC extends eu{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){const u=this.resultBuffer,f=this.sampleValues,d=this.valueSize,p=(s-i)/(o-i);let m=t*d;for(let _=m+d;m!==_;m+=4)Us.slerpFlat(u,0,f,m-d,f,m,p);return u}}class Do extends ca{InterpolantFactoryMethodLinear(t){return new ZC(this.times,this.values,this.getValueSize(),t)}}Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;class Io extends ca{constructor(t,i,s){super(t,i,s)}}Io.prototype.ValueTypeName="string";Io.prototype.ValueBufferType=Array;Io.prototype.DefaultInterpolation=Kl;Io.prototype.InterpolantFactoryMethodLinear=void 0;Io.prototype.InterpolantFactoryMethodSmooth=void 0;class No extends ca{}No.prototype.ValueTypeName="vector";class QC{constructor(t="",i=-1,s=[],o=jT){this.name=t,this.tracks=s,this.duration=i,this.blendMode=o,this.uuid=Xi(),this.duration<0&&this.resetDuration()}static parse(t){const i=[],s=t.tracks,o=1/(t.fps||1);for(let f=0,d=s.length;f!==d;++f)i.push($C(s[f]).scale(o));const u=new this(t.name,t.duration,i,t.blendMode);return u.uuid=t.uuid,u}static toJSON(t){const i=[],s=t.tracks,o={name:t.name,duration:t.duration,tracks:i,uuid:t.uuid,blendMode:t.blendMode};for(let u=0,f=s.length;u!==f;++u)i.push(ca.toJSON(s[u]));return o}static CreateFromMorphTargetSequence(t,i,s,o){const u=i.length,f=[];for(let d=0;d<u;d++){let p=[],m=[];p.push((d+u-1)%u,d,(d+1)%u),m.push(0,1,0);const _=WC(p);p=Ex(p,1,_),m=Ex(m,1,_),!o&&p[0]===0&&(p.push(u),m.push(m[0])),f.push(new Co(".morphTargetInfluences["+i[d].name+"]",p,m).scale(1/s))}return new this(t,-1,f)}static findByName(t,i){let s=t;if(!Array.isArray(t)){const o=t;s=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<s.length;o++)if(s[o].name===i)return s[o];return null}static CreateClipsFromMorphTargetSequences(t,i,s){const o={},u=/^([\w-]*?)([\d]+)$/;for(let d=0,p=t.length;d<p;d++){const m=t[d],_=m.name.match(u);if(_&&_.length>1){const g=_[1];let v=o[g];v||(o[g]=v=[]),v.push(m)}}const f=[];for(const d in o)f.push(this.CreateFromMorphTargetSequence(d,o[d],i,s));return f}static parseAnimation(t,i){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const s=function(g,v,S,E,T){if(S.length!==0){const M=[],y=[];yS(S,M,y,E),M.length!==0&&T.push(new g(v,M,y))}},o=[],u=t.name||"default",f=t.fps||30,d=t.blendMode;let p=t.length||-1;const m=t.hierarchy||[];for(let g=0;g<m.length;g++){const v=m[g].keys;if(!(!v||v.length===0))if(v[0].morphTargets){const S={};let E;for(E=0;E<v.length;E++)if(v[E].morphTargets)for(let T=0;T<v[E].morphTargets.length;T++)S[v[E].morphTargets[T]]=-1;for(const T in S){const M=[],y=[];for(let U=0;U!==v[E].morphTargets.length;++U){const O=v[E];M.push(O.time),y.push(O.morphTarget===T?1:0)}o.push(new Co(".morphTargetInfluence["+T+"]",M,y))}p=S.length*f}else{const S=".bones["+i[g].name+"]";s(No,S+".position",v,"pos",o),s(Do,S+".quaternion",v,"rot",o),s(No,S+".scale",v,"scl",o)}}return o.length===0?null:new this(u,p,o,d)}resetDuration(){const t=this.tracks;let i=0;for(let s=0,o=t.length;s!==o;++s){const u=this.tracks[s];i=Math.max(i,u.times[u.times.length-1])}return this.duration=i,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let i=0;i<this.tracks.length;i++)t=t&&this.tracks[i].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function JC(l){switch(l.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Co;case"vector":case"vector2":case"vector3":case"vector4":return No;case"color":return xS;case"quaternion":return Do;case"bool":case"boolean":return Oo;case"string":return Io}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+l)}function $C(l){if(l.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=JC(l.type);if(l.times===void 0){const i=[],s=[];yS(l.keys,i,s,"value"),l.times=i,l.values=s}return t.parse!==void 0?t.parse(l):new t(l.name,l.times,l.values,l.interpolation)}const Cs={enabled:!1,files:{},add:function(l,t){this.enabled!==!1&&(this.files[l]=t)},get:function(l){if(this.enabled!==!1)return this.files[l]},remove:function(l){delete this.files[l]},clear:function(){this.files={}}};class t2{constructor(t,i,s){const o=this;let u=!1,f=0,d=0,p;const m=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=s,this.itemStart=function(_){d++,u===!1&&o.onStart!==void 0&&o.onStart(_,f,d),u=!0},this.itemEnd=function(_){f++,o.onProgress!==void 0&&o.onProgress(_,f,d),f===d&&(u=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(_){o.onError!==void 0&&o.onError(_)},this.resolveURL=function(_){return p?p(_):_},this.setURLModifier=function(_){return p=_,this},this.addHandler=function(_,g){return m.push(_,g),this},this.removeHandler=function(_){const g=m.indexOf(_);return g!==-1&&m.splice(g,2),this},this.getHandler=function(_){for(let g=0,v=m.length;g<v;g+=2){const S=m[g],E=m[g+1];if(S.global&&(S.lastIndex=0),S.test(_))return E}return null}}}const e2=new t2;class Po{constructor(t){this.manager=t!==void 0?t:e2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){const s=this;return new Promise(function(o,u){s.load(t,o,i,u)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Po.DEFAULT_MATERIAL_NAME="__DEFAULT";const La={};class n2 extends Error{constructor(t,i){super(t),this.response=i}}class SS extends Po{constructor(t){super(t)}load(t,i,s,o){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const u=Cs.get(t);if(u!==void 0)return this.manager.itemStart(t),setTimeout(()=>{i&&i(u),this.manager.itemEnd(t)},0),u;if(La[t]!==void 0){La[t].push({onLoad:i,onProgress:s,onError:o});return}La[t]=[],La[t].push({onLoad:i,onProgress:s,onError:o});const f=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),d=this.mimeType,p=this.responseType;fetch(f).then(m=>{if(m.status===200||m.status===0){if(m.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||m.body===void 0||m.body.getReader===void 0)return m;const _=La[t],g=m.body.getReader(),v=m.headers.get("X-File-Size")||m.headers.get("Content-Length"),S=v?parseInt(v):0,E=S!==0;let T=0;const M=new ReadableStream({start(y){U();function U(){g.read().then(({done:O,value:C})=>{if(O)y.close();else{T+=C.byteLength;const F=new ProgressEvent("progress",{lengthComputable:E,loaded:T,total:S});for(let B=0,L=_.length;B<L;B++){const z=_[B];z.onProgress&&z.onProgress(F)}y.enqueue(C),U()}},O=>{y.error(O)})}}});return new Response(M)}else throw new n2(`fetch for "${m.url}" responded with ${m.status}: ${m.statusText}`,m)}).then(m=>{switch(p){case"arraybuffer":return m.arrayBuffer();case"blob":return m.blob();case"document":return m.text().then(_=>new DOMParser().parseFromString(_,d));case"json":return m.json();default:if(d===void 0)return m.text();{const g=/charset="?([^;"\s]*)"?/i.exec(d),v=g&&g[1]?g[1].toLowerCase():void 0,S=new TextDecoder(v);return m.arrayBuffer().then(E=>S.decode(E))}}}).then(m=>{Cs.add(t,m);const _=La[t];delete La[t];for(let g=0,v=_.length;g<v;g++){const S=_[g];S.onLoad&&S.onLoad(m)}}).catch(m=>{const _=La[t];if(_===void 0)throw this.manager.itemError(t),m;delete La[t];for(let g=0,v=_.length;g<v;g++){const S=_[g];S.onError&&S.onError(m)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class i2 extends Po{constructor(t){super(t)}load(t,i,s,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const u=this,f=Cs.get(t);if(f!==void 0)return u.manager.itemStart(t),setTimeout(function(){i&&i(f),u.manager.itemEnd(t)},0),f;const d=Ql("img");function p(){_(),Cs.add(t,this),i&&i(this),u.manager.itemEnd(t)}function m(g){_(),o&&o(g),u.manager.itemError(t),u.manager.itemEnd(t)}function _(){d.removeEventListener("load",p,!1),d.removeEventListener("error",m,!1)}return d.addEventListener("load",p,!1),d.addEventListener("error",m,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),u.manager.itemStart(t),d.src=t,d}}class a2 extends Po{constructor(t){super(t)}load(t,i,s,o){const u=new En,f=new i2(this.manager);return f.setCrossOrigin(this.crossOrigin),f.setPath(this.path),f.load(t,function(d){u.image=d,u.needsUpdate=!0,i!==void 0&&i(u)},s,o),u}}class Gm extends en{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const bp=new ce,Tx=new Q,bx=new Q;class Vm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Om,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;Tx.setFromMatrixPosition(t.matrixWorld),i.position.copy(Tx),bx.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(bx),i.updateMatrixWorld(),bp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bp),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(bp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class s2 extends Vm{constructor(){super(new Yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const i=this.camera,s=Ro*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,u=t.distance||i.far;(s!==i.fov||o!==i.aspect||u!==i.far)&&(i.fov=s,i.aspect=o,i.far=u,i.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class r2 extends Gm{constructor(t,i,s=0,o=Math.PI/3,u=0,f=2){super(t,i),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=s,this.angle=o,this.penumbra=u,this.decay=f,this.map=null,this.shadow=new s2}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ax=new ce,Bl=new Q,Ap=new Q;class o2 extends Vm{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new Oe(2,1,1,1),new Oe(0,1,1,1),new Oe(3,1,1,1),new Oe(1,1,1,1),new Oe(3,0,1,1),new Oe(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(t,i=0){const s=this.camera,o=this.matrix,u=t.distance||s.far;u!==s.far&&(s.far=u,s.updateProjectionMatrix()),Bl.setFromMatrixPosition(t.matrixWorld),s.position.copy(Bl),Ap.copy(s.position),Ap.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(Ap),s.updateMatrixWorld(),o.makeTranslation(-Bl.x,-Bl.y,-Bl.z),Ax.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ax)}}class l2 extends Gm{constructor(t,i,s=0,o=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new o2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class u2 extends Vm{constructor(){super(new Im(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class c2 extends Gm{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new u2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wl{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let i="";for(let s=0,o=t.length;s<o;s++)i+=String.fromCharCode(t[s]);try{return decodeURIComponent(escape(i))}catch{return i}}static extractUrlBase(t){const i=t.lastIndexOf("/");return i===-1?"./":t.slice(0,i+1)}static resolveURL(t,i){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(i)&&/^\//.test(t)&&(i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:i+t)}}class f2 extends Po{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,i,s,o){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const u=this,f=Cs.get(t);if(f!==void 0){if(u.manager.itemStart(t),f.then){f.then(m=>{i&&i(m),u.manager.itemEnd(t)}).catch(m=>{o&&o(m)});return}return setTimeout(function(){i&&i(f),u.manager.itemEnd(t)},0),f}const d={};d.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",d.headers=this.requestHeader;const p=fetch(t,d).then(function(m){return m.blob()}).then(function(m){return createImageBitmap(m,Object.assign(u.options,{colorSpaceConversion:"none"}))}).then(function(m){return Cs.add(t,m),i&&i(m),u.manager.itemEnd(t),m}).catch(function(m){o&&o(m),Cs.remove(t),u.manager.itemError(t),u.manager.itemEnd(t)});Cs.add(t,p),u.manager.itemStart(t)}}const km="\\[\\]\\.:\\/",h2=new RegExp("["+km+"]","g"),Xm="[^"+km+"]",d2="[^"+km.replace("\\.","")+"]",p2=/((?:WC+[\/:])*)/.source.replace("WC",Xm),m2=/(WCOD+)?/.source.replace("WCOD",d2),g2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xm),_2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xm),v2=new RegExp("^"+p2+m2+g2+_2+"$"),y2=["material","materials","bones","map"];class x2{constructor(t,i,s){const o=s||Ge.parseTrackName(i);this._targetGroup=t,this._bindings=t.subscribe_(i,o)}getValue(t,i){this.bind();const s=this._targetGroup.nCachedObjects_,o=this._bindings[s];o!==void 0&&o.getValue(t,i)}setValue(t,i){const s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,u=s.length;o!==u;++o)s[o].setValue(t,i)}bind(){const t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].bind()}unbind(){const t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].unbind()}}class Ge{constructor(t,i,s){this.path=i,this.parsedPath=s||Ge.parseTrackName(i),this.node=Ge.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,s){return t&&t.isAnimationObjectGroup?new Ge.Composite(t,i,s):new Ge(t,i,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h2,"")}static parseTrackName(t){const i=v2.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const s={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){const u=s.nodeName.substring(o+1);y2.indexOf(u)!==-1&&(s.nodeName=s.nodeName.substring(0,o),s.objectName=u)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){const s=t.skeleton.getBoneByName(i);if(s!==void 0)return s}if(t.children){const s=function(u){for(let f=0;f<u.length;f++){const d=u[f];if(d.name===i||d.uuid===i)return d;const p=s(d.children);if(p)return p}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){const s=this.resolvedProperty;for(let o=0,u=s.length;o!==u;++o)t[i++]=s[o]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){const s=this.resolvedProperty;for(let o=0,u=s.length;o!==u;++o)s[o]=t[i++]}_setValue_array_setNeedsUpdate(t,i){const s=this.resolvedProperty;for(let o=0,u=s.length;o!==u;++o)s[o]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){const s=this.resolvedProperty;for(let o=0,u=s.length;o!==u;++o)s[o]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node;const i=this.parsedPath,s=i.objectName,o=i.propertyName;let u=i.propertyIndex;if(t||(t=Ge.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let m=i.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let _=0;_<t.length;_++)if(t[_].name===m){m=_;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(m!==void 0){if(t[m]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[m]}}const f=t[o];if(f===void 0){const m=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+m+"."+o+" but it wasn't found.",t);return}let d=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?d=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(d=this.Versioning.MatrixWorldNeedsUpdate);let p=this.BindingType.Direct;if(u!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[u]!==void 0&&(u=t.morphTargetDictionary[u])}p=this.BindingType.ArrayElement,this.resolvedProperty=f,this.propertyIndex=u}else f.fromArray!==void 0&&f.toArray!==void 0?(p=this.BindingType.HasFromToArray,this.resolvedProperty=f):Array.isArray(f)?(p=this.BindingType.EntireArray,this.resolvedProperty=f):this.propertyName=o;this.getValue=this.GetterByBindingType[p],this.setValue=this.SetterByBindingTypeAndVersioning[p][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ge.Composite=x2;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Rx=new ce;class S2{constructor(t,i,s=0,o=1/0){this.ray=new $l(t,i),this.near=s,this.far=o,this.camera=null,this.layers=new Lm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return Rx.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rx),this}intersectObject(t,i=!0,s=[]){return xm(t,this,s,i),s.sort(wx),s}intersectObjects(t,i=!0,s=[]){for(let o=0,u=t.length;o<u;o++)xm(t[o],this,s,i);return s.sort(wx),s}}function wx(l,t){return l.distance-t.distance}function xm(l,t,i,s){let o=!0;if(l.layers.test(t.layers)&&l.raycast(t,i)===!1&&(o=!1),o===!0&&s===!0){const u=l.children;for(let f=0,d=u.length;f<d;f++)xm(u[f],t,i,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tm);function Cx(l,t){if(t===KT)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),l;if(t===mm||t===Qx){let i=l.getIndex();if(i===null){const f=[],d=l.getAttribute("position");if(d!==void 0){for(let p=0;p<d.count;p++)f.push(p);l.setIndex(f),i=l.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),l}const s=i.count-2,o=[];if(t===mm)for(let f=1;f<=s;f++)o.push(i.getX(0)),o.push(i.getX(f)),o.push(i.getX(f+1));else for(let f=0;f<s;f++)f%2===0?(o.push(i.getX(f)),o.push(i.getX(f+1)),o.push(i.getX(f+2))):(o.push(i.getX(f+2)),o.push(i.getX(f+1)),o.push(i.getX(f)));o.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const u=l.clone();return u.setIndex(o),u.clearGroups(),u}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),l}class M2 extends Po{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(i){return new R2(i)}),this.register(function(i){return new w2(i)}),this.register(function(i){return new B2(i)}),this.register(function(i){return new z2(i)}),this.register(function(i){return new F2(i)}),this.register(function(i){return new D2(i)}),this.register(function(i){return new N2(i)}),this.register(function(i){return new U2(i)}),this.register(function(i){return new L2(i)}),this.register(function(i){return new A2(i)}),this.register(function(i){return new O2(i)}),this.register(function(i){return new C2(i)}),this.register(function(i){return new P2(i)}),this.register(function(i){return new I2(i)}),this.register(function(i){return new T2(i)}),this.register(function(i){return new H2(i)}),this.register(function(i){return new G2(i)})}load(t,i,s,o){const u=this;let f;if(this.resourcePath!=="")f=this.resourcePath;else if(this.path!==""){const m=Wl.extractUrlBase(t);f=Wl.resolveURL(m,this.path)}else f=Wl.extractUrlBase(t);this.manager.itemStart(t);const d=function(m){o?o(m):console.error(m),u.manager.itemError(t),u.manager.itemEnd(t)},p=new SS(this.manager);p.setPath(this.path),p.setResponseType("arraybuffer"),p.setRequestHeader(this.requestHeader),p.setWithCredentials(this.withCredentials),p.load(t,function(m){try{u.parse(m,f,function(_){i(_),u.manager.itemEnd(t)},d)}catch(_){d(_)}},s,d)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,i,s,o){let u;const f={},d={},p=new TextDecoder;if(typeof t=="string")u=JSON.parse(t);else if(t instanceof ArrayBuffer)if(p.decode(new Uint8Array(t,0,4))===MS){try{f[Me.KHR_BINARY_GLTF]=new V2(t)}catch(g){o&&o(g);return}u=JSON.parse(f[Me.KHR_BINARY_GLTF].content)}else u=JSON.parse(p.decode(t));else u=t;if(u.asset===void 0||u.asset.version[0]<2){o&&o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const m=new e3(u,{path:i||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});m.fileLoader.setRequestHeader(this.requestHeader);for(let _=0;_<this.pluginCallbacks.length;_++){const g=this.pluginCallbacks[_](m);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),d[g.name]=g,f[g.name]=!0}if(u.extensionsUsed)for(let _=0;_<u.extensionsUsed.length;++_){const g=u.extensionsUsed[_],v=u.extensionsRequired||[];switch(g){case Me.KHR_MATERIALS_UNLIT:f[g]=new b2;break;case Me.KHR_DRACO_MESH_COMPRESSION:f[g]=new k2(u,this.dracoLoader);break;case Me.KHR_TEXTURE_TRANSFORM:f[g]=new X2;break;case Me.KHR_MESH_QUANTIZATION:f[g]=new q2;break;default:v.indexOf(g)>=0&&d[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}m.setExtensions(f),m.setPlugins(d),m.parse(s,o)}parseAsync(t,i){const s=this;return new Promise(function(o,u){s.parse(t,i,o,u)})}}function E2(){let l={};return{get:function(t){return l[t]},add:function(t,i){l[t]=i},remove:function(t){delete l[t]},removeAll:function(){l={}}}}const Me={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class T2{constructor(t){this.parser=t,this.name=Me.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,i=this.parser.json.nodes||[];for(let s=0,o=i.length;s<o;s++){const u=i[s];u.extensions&&u.extensions[this.name]&&u.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,u.extensions[this.name].light)}}_loadLight(t){const i=this.parser,s="light:"+t;let o=i.cache.get(s);if(o)return o;const u=i.json,p=((u.extensions&&u.extensions[this.name]||{}).lights||[])[t];let m;const _=new ie(16777215);p.color!==void 0&&_.setRGB(p.color[0],p.color[1],p.color[2],Kn);const g=p.range!==void 0?p.range:0;switch(p.type){case"directional":m=new c2(_),m.target.position.set(0,0,-1),m.add(m.target);break;case"point":m=new l2(_),m.distance=g;break;case"spot":m=new r2(_),m.distance=g,p.spot=p.spot||{},p.spot.innerConeAngle=p.spot.innerConeAngle!==void 0?p.spot.innerConeAngle:0,p.spot.outerConeAngle=p.spot.outerConeAngle!==void 0?p.spot.outerConeAngle:Math.PI/4,m.angle=p.spot.outerConeAngle,m.penumbra=1-p.spot.innerConeAngle/p.spot.outerConeAngle,m.target.position.set(0,0,-1),m.add(m.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+p.type)}return m.position.set(0,0,0),m.decay=2,Ba(m,p),p.intensity!==void 0&&(m.intensity=p.intensity),m.name=i.createUniqueName(p.name||"light_"+t),o=Promise.resolve(m),i.cache.add(s,o),o}getDependency(t,i){if(t==="light")return this._loadLight(i)}createNodeAttachment(t){const i=this,s=this.parser,u=s.json.nodes[t],d=(u.extensions&&u.extensions[this.name]||{}).light;return d===void 0?null:this._loadLight(d).then(function(p){return s._getNodeRef(i.cache,d,p)})}}class b2{constructor(){this.name=Me.KHR_MATERIALS_UNLIT}getMaterialType(){return fr}extendParams(t,i,s){const o=[];t.color=new ie(1,1,1),t.opacity=1;const u=i.pbrMetallicRoughness;if(u){if(Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;t.color.setRGB(f[0],f[1],f[2],Kn),t.opacity=f[3]}u.baseColorTexture!==void 0&&o.push(s.assignTexture(t,"map",u.baseColorTexture,Nn))}return Promise.all(o)}}class A2{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,i){const o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const u=o.extensions[this.name].emissiveStrength;return u!==void 0&&(i.emissiveIntensity=u),Promise.resolve()}}class R2{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:ua}extendMaterialParams(t,i){const s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const u=[],f=o.extensions[this.name];if(f.clearcoatFactor!==void 0&&(i.clearcoat=f.clearcoatFactor),f.clearcoatTexture!==void 0&&u.push(s.assignTexture(i,"clearcoatMap",f.clearcoatTexture)),f.clearcoatRoughnessFactor!==void 0&&(i.clearcoatRoughness=f.clearcoatRoughnessFactor),f.clearcoatRoughnessTexture!==void 0&&u.push(s.assignTexture(i,"clearcoatRoughnessMap",f.clearcoatRoughnessTexture)),f.clearcoatNormalTexture!==void 0&&(u.push(s.assignTexture(i,"clearcoatNormalMap",f.clearcoatNormalTexture)),f.clearcoatNormalTexture.scale!==void 0)){const d=f.clearcoatNormalTexture.scale;i.clearcoatNormalScale=new he(d,d)}return Promise.all(u)}}class w2{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_DISPERSION}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:ua}extendMaterialParams(t,i){const o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const u=o.extensions[this.name];return i.dispersion=u.dispersion!==void 0?u.dispersion:0,Promise.resolve()}}class C2{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:ua}extendMaterialParams(t,i){const s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const u=[],f=o.extensions[this.name];return f.iridescenceFactor!==void 0&&(i.iridescence=f.iridescenceFactor),f.iridescenceTexture!==void 0&&u.push(s.assignTexture(i,"iridescenceMap",f.iridescenceTexture)),f.iridescenceIor!==void 0&&(i.iridescenceIOR=f.iridescenceIor),i.iridescenceThicknessRange===void 0&&(i.iridescenceThicknessRange=[100,400]),f.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessRange[0]=f.iridescenceThicknessMinimum),f.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessRange[1]=f.iridescenceThicknessMaximum),f.iridescenceThicknessTexture!==void 0&&u.push(s.assignTexture(i,"iridescenceThicknessMap",f.iridescenceThicknessTexture)),Promise.all(u)}}class D2{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_SHEEN}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:ua}extendMaterialParams(t,i){const s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const u=[];i.sheenColor=new ie(0,0,0),i.sheenRoughness=0,i.sheen=1;const f=o.extensions[this.name];if(f.sheenColorFactor!==void 0){const d=f.sheenColorFactor;i.sheenColor.setRGB(d[0],d[1],d[2],Kn)}return f.sheenRoughnessFactor!==void 0&&(i.sheenRoughness=f.sheenRoughnessFactor),f.sheenColorTexture!==void 0&&u.push(s.assignTexture(i,"sheenColorMap",f.sheenColorTexture,Nn)),f.sheenRoughnessTexture!==void 0&&u.push(s.assignTexture(i,"sheenRoughnessMap",f.sheenRoughnessTexture)),Promise.all(u)}}class N2{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:ua}extendMaterialParams(t,i){const s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const u=[],f=o.extensions[this.name];return f.transmissionFactor!==void 0&&(i.transmission=f.transmissionFactor),f.transmissionTexture!==void 0&&u.push(s.assignTexture(i,"transmissionMap",f.transmissionTexture)),Promise.all(u)}}class U2{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_VOLUME}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:ua}extendMaterialParams(t,i){const s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const u=[],f=o.extensions[this.name];i.thickness=f.thicknessFactor!==void 0?f.thicknessFactor:0,f.thicknessTexture!==void 0&&u.push(s.assignTexture(i,"thicknessMap",f.thicknessTexture)),i.attenuationDistance=f.attenuationDistance||1/0;const d=f.attenuationColor||[1,1,1];return i.attenuationColor=new ie().setRGB(d[0],d[1],d[2],Kn),Promise.all(u)}}class L2{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_IOR}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:ua}extendMaterialParams(t,i){const o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const u=o.extensions[this.name];return i.ior=u.ior!==void 0?u.ior:1.5,Promise.resolve()}}class O2{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_SPECULAR}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:ua}extendMaterialParams(t,i){const s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const u=[],f=o.extensions[this.name];i.specularIntensity=f.specularFactor!==void 0?f.specularFactor:1,f.specularTexture!==void 0&&u.push(s.assignTexture(i,"specularIntensityMap",f.specularTexture));const d=f.specularColorFactor||[1,1,1];return i.specularColor=new ie().setRGB(d[0],d[1],d[2],Kn),f.specularColorTexture!==void 0&&u.push(s.assignTexture(i,"specularColorMap",f.specularColorTexture,Nn)),Promise.all(u)}}class I2{constructor(t){this.parser=t,this.name=Me.EXT_MATERIALS_BUMP}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:ua}extendMaterialParams(t,i){const s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const u=[],f=o.extensions[this.name];return i.bumpScale=f.bumpFactor!==void 0?f.bumpFactor:1,f.bumpTexture!==void 0&&u.push(s.assignTexture(i,"bumpMap",f.bumpTexture)),Promise.all(u)}}class P2{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:ua}extendMaterialParams(t,i){const s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const u=[],f=o.extensions[this.name];return f.anisotropyStrength!==void 0&&(i.anisotropy=f.anisotropyStrength),f.anisotropyRotation!==void 0&&(i.anisotropyRotation=f.anisotropyRotation),f.anisotropyTexture!==void 0&&u.push(s.assignTexture(i,"anisotropyMap",f.anisotropyTexture)),Promise.all(u)}}class B2{constructor(t){this.parser=t,this.name=Me.KHR_TEXTURE_BASISU}loadTexture(t){const i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[this.name])return null;const u=o.extensions[this.name],f=i.options.ktx2Loader;if(!f){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return i.loadTextureImage(t,u.source,f)}}class z2{constructor(t){this.parser=t,this.name=Me.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const i=this.name,s=this.parser,o=s.json,u=o.textures[t];if(!u.extensions||!u.extensions[i])return null;const f=u.extensions[i],d=o.images[f.source];let p=s.textureLoader;if(d.uri){const m=s.options.manager.getHandler(d.uri);m!==null&&(p=m)}return this.detectSupport().then(function(m){if(m)return s.loadTextureImage(t,f.source,p);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const i=new Image;i.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",i.onload=i.onerror=function(){t(i.height===1)}})),this.isSupported}}class F2{constructor(t){this.parser=t,this.name=Me.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const i=this.name,s=this.parser,o=s.json,u=o.textures[t];if(!u.extensions||!u.extensions[i])return null;const f=u.extensions[i],d=o.images[f.source];let p=s.textureLoader;if(d.uri){const m=s.options.manager.getHandler(d.uri);m!==null&&(p=m)}return this.detectSupport().then(function(m){if(m)return s.loadTextureImage(t,f.source,p);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const i=new Image;i.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",i.onload=i.onerror=function(){t(i.height===1)}})),this.isSupported}}class H2{constructor(t){this.name=Me.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const i=this.parser.json,s=i.bufferViews[t];if(s.extensions&&s.extensions[this.name]){const o=s.extensions[this.name],u=this.parser.getDependency("buffer",o.buffer),f=this.parser.options.meshoptDecoder;if(!f||!f.supported){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return u.then(function(d){const p=o.byteOffset||0,m=o.byteLength||0,_=o.count,g=o.byteStride,v=new Uint8Array(d,p,m);return f.decodeGltfBufferAsync?f.decodeGltfBufferAsync(_,g,v,o.mode,o.filter).then(function(S){return S.buffer}):f.ready.then(function(){const S=new ArrayBuffer(_*g);return f.decodeGltfBuffer(new Uint8Array(S),_,g,v,o.mode,o.filter),S})})}else return null}}class G2{constructor(t){this.name=Me.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const i=this.parser.json,s=i.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;const o=i.meshes[s.mesh];for(const m of o.primitives)if(m.mode!==Di.TRIANGLES&&m.mode!==Di.TRIANGLE_STRIP&&m.mode!==Di.TRIANGLE_FAN&&m.mode!==void 0)return null;const f=s.extensions[this.name].attributes,d=[],p={};for(const m in f)d.push(this.parser.getDependency("accessor",f[m]).then(_=>(p[m]=_,p[m])));return d.length<1?null:(d.push(this.parser.createNodeMesh(t)),Promise.all(d).then(m=>{const _=m.pop(),g=_.isGroup?_.children:[_],v=m[0].count,S=[];for(const E of g){const T=new ce,M=new Q,y=new Us,U=new Q(1,1,1),O=new VC(E.geometry,E.material,v);for(let C=0;C<v;C++)p.TRANSLATION&&M.fromBufferAttribute(p.TRANSLATION,C),p.ROTATION&&y.fromBufferAttribute(p.ROTATION,C),p.SCALE&&U.fromBufferAttribute(p.SCALE,C),O.setMatrixAt(C,T.compose(M,y,U));for(const C in p)if(C==="_COLOR_0"){const F=p[C];O.instanceColor=new vm(F.array,F.itemSize,F.normalized)}else C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"&&E.geometry.setAttribute(C,p[C]);en.prototype.copy.call(O,E),this.parser.assignFinalMaterial(O),S.push(O)}return _.isGroup?(_.clear(),_.add(...S),_):S[0]}))}}const MS="glTF",zl=12,Dx={JSON:1313821514,BIN:5130562};class V2{constructor(t){this.name=Me.KHR_BINARY_GLTF,this.content=null,this.body=null;const i=new DataView(t,0,zl),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:i.getUint32(4,!0),length:i.getUint32(8,!0)},this.header.magic!==MS)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const o=this.header.length-zl,u=new DataView(t,zl);let f=0;for(;f<o;){const d=u.getUint32(f,!0);f+=4;const p=u.getUint32(f,!0);if(f+=4,p===Dx.JSON){const m=new Uint8Array(t,zl+f,d);this.content=s.decode(m)}else if(p===Dx.BIN){const m=zl+f;this.body=t.slice(m,m+d)}f+=d}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class k2{constructor(t,i){if(!i)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Me.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=i,this.dracoLoader.preload()}decodePrimitive(t,i){const s=this.json,o=this.dracoLoader,u=t.extensions[this.name].bufferView,f=t.extensions[this.name].attributes,d={},p={},m={};for(const _ in f){const g=Sm[_]||_.toLowerCase();d[g]=f[_]}for(const _ in t.attributes){const g=Sm[_]||_.toLowerCase();if(f[_]!==void 0){const v=s.accessors[t.attributes[_]],S=xo[v.componentType];m[g]=S.name,p[g]=v.normalized===!0}}return i.getDependency("bufferView",u).then(function(_){return new Promise(function(g,v){o.decodeDracoFile(_,function(S){for(const E in S.attributes){const T=S.attributes[E],M=p[E];M!==void 0&&(T.normalized=M)}g(S)},d,m,Kn,v)})})}}class X2{constructor(){this.name=Me.KHR_TEXTURE_TRANSFORM}extendTexture(t,i){return(i.texCoord===void 0||i.texCoord===t.channel)&&i.offset===void 0&&i.rotation===void 0&&i.scale===void 0||(t=t.clone(),i.texCoord!==void 0&&(t.channel=i.texCoord),i.offset!==void 0&&t.offset.fromArray(i.offset),i.rotation!==void 0&&(t.rotation=i.rotation),i.scale!==void 0&&t.repeat.fromArray(i.scale),t.needsUpdate=!0),t}}class q2{constructor(){this.name=Me.KHR_MESH_QUANTIZATION}}class ES extends eu{constructor(t,i,s,o){super(t,i,s,o)}copySampleValue_(t){const i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,u=t*o*3+o;for(let f=0;f!==o;f++)i[f]=s[u+f];return i}interpolate_(t,i,s,o){const u=this.resultBuffer,f=this.sampleValues,d=this.valueSize,p=d*2,m=d*3,_=o-i,g=(s-i)/_,v=g*g,S=v*g,E=t*m,T=E-m,M=-2*S+3*v,y=S-v,U=1-M,O=y-v+g;for(let C=0;C!==d;C++){const F=f[T+C+d],B=f[T+C+p]*_,L=f[E+C+d],z=f[E+C]*_;u[C]=U*F+O*B+M*L+y*z}return u}}const W2=new Us;class Y2 extends ES{interpolate_(t,i,s,o){const u=super.interpolate_(t,i,s,o);return W2.fromArray(u).normalize().toArray(u),u}}const Di={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nx={9728:jn,9729:_i,9984:Gx,9985:tf,9986:Hl,9987:za},Ux={33071:ws,33648:uf,10497:To},Rp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Sm={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},j2={CUBICSPLINE:void 0,LINEAR:Zl,STEP:Kl},wp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function K2(l){return l.DefaultMaterial===void 0&&(l.DefaultMaterial=new Hm({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Va})),l.DefaultMaterial}function or(l,t,i){for(const s in i.extensions)l[s]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[s]=i.extensions[s])}function Ba(l,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(l.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Z2(l,t,i){let s=!1,o=!1,u=!1;for(let m=0,_=t.length;m<_;m++){const g=t[m];if(g.POSITION!==void 0&&(s=!0),g.NORMAL!==void 0&&(o=!0),g.COLOR_0!==void 0&&(u=!0),s&&o&&u)break}if(!s&&!o&&!u)return Promise.resolve(l);const f=[],d=[],p=[];for(let m=0,_=t.length;m<_;m++){const g=t[m];if(s){const v=g.POSITION!==void 0?i.getDependency("accessor",g.POSITION):l.attributes.position;f.push(v)}if(o){const v=g.NORMAL!==void 0?i.getDependency("accessor",g.NORMAL):l.attributes.normal;d.push(v)}if(u){const v=g.COLOR_0!==void 0?i.getDependency("accessor",g.COLOR_0):l.attributes.color;p.push(v)}}return Promise.all([Promise.all(f),Promise.all(d),Promise.all(p)]).then(function(m){const _=m[0],g=m[1],v=m[2];return s&&(l.morphAttributes.position=_),o&&(l.morphAttributes.normal=g),u&&(l.morphAttributes.color=v),l.morphTargetsRelative=!0,l})}function Q2(l,t){if(l.updateMorphTargets(),t.weights!==void 0)for(let i=0,s=t.weights.length;i<s;i++)l.morphTargetInfluences[i]=t.weights[i];if(t.extras&&Array.isArray(t.extras.targetNames)){const i=t.extras.targetNames;if(l.morphTargetInfluences.length===i.length){l.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++)l.morphTargetDictionary[i[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function J2(l){let t;const i=l.extensions&&l.extensions[Me.KHR_DRACO_MESH_COMPRESSION];if(i?t="draco:"+i.bufferView+":"+i.indices+":"+Cp(i.attributes):t=l.indices+":"+Cp(l.attributes)+":"+l.mode,l.targets!==void 0)for(let s=0,o=l.targets.length;s<o;s++)t+=":"+Cp(l.targets[s]);return t}function Cp(l){let t="";const i=Object.keys(l).sort();for(let s=0,o=i.length;s<o;s++)t+=i[s]+":"+l[i[s]]+";";return t}function Mm(l){switch(l){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $2(l){return l.search(/\.jpe?g($|\?)/i)>0||l.search(/^data\:image\/jpeg/)===0?"image/jpeg":l.search(/\.webp($|\?)/i)>0||l.search(/^data\:image\/webp/)===0?"image/webp":l.search(/\.ktx2($|\?)/i)>0||l.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const t3=new ce;class e3{constructor(t={},i={}){this.json=t,this.extensions={},this.plugins={},this.options=i,this.cache=new E2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,o=-1,u=!1,f=-1;if(typeof navigator<"u"){const d=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(d)===!0;const p=d.match(/Version\/(\d+)/);o=s&&p?parseInt(p[1],10):-1,u=d.indexOf("Firefox")>-1,f=u?d.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||s&&o<17||u&&f<98?this.textureLoader=new a2(this.options.manager):this.textureLoader=new f2(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new SS(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,i){const s=this,o=this.json,u=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(f){return f._markDefs&&f._markDefs()}),Promise.all(this._invokeAll(function(f){return f.beforeRoot&&f.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(f){const d={scene:f[0][o.scene||0],scenes:f[0],animations:f[1],cameras:f[2],asset:o.asset,parser:s,userData:{}};return or(u,d,o),Ba(d,o),Promise.all(s._invokeAll(function(p){return p.afterRoot&&p.afterRoot(d)})).then(function(){for(const p of d.scenes)p.updateMatrixWorld();t(d)})}).catch(i)}_markDefs(){const t=this.json.nodes||[],i=this.json.skins||[],s=this.json.meshes||[];for(let o=0,u=i.length;o<u;o++){const f=i[o].joints;for(let d=0,p=f.length;d<p;d++)t[f[d]].isBone=!0}for(let o=0,u=t.length;o<u;o++){const f=t[o];f.mesh!==void 0&&(this._addNodeRef(this.meshCache,f.mesh),f.skin!==void 0&&(s[f.mesh].isSkinnedMesh=!0)),f.camera!==void 0&&this._addNodeRef(this.cameraCache,f.camera)}}_addNodeRef(t,i){i!==void 0&&(t.refs[i]===void 0&&(t.refs[i]=t.uses[i]=0),t.refs[i]++)}_getNodeRef(t,i,s){if(t.refs[i]<=1)return s;const o=s.clone(),u=(f,d)=>{const p=this.associations.get(f);p!=null&&this.associations.set(d,p);for(const[m,_]of f.children.entries())u(_,d.children[m])};return u(s,o),o.name+="_instance_"+t.uses[i]++,o}_invokeOne(t){const i=Object.values(this.plugins);i.push(this);for(let s=0;s<i.length;s++){const o=t(i[s]);if(o)return o}return null}_invokeAll(t){const i=Object.values(this.plugins);i.unshift(this);const s=[];for(let o=0;o<i.length;o++){const u=t(i[o]);u&&s.push(u)}return s}getDependency(t,i){const s=t+":"+i;let o=this.cache.get(s);if(!o){switch(t){case"scene":o=this.loadScene(i);break;case"node":o=this._invokeOne(function(u){return u.loadNode&&u.loadNode(i)});break;case"mesh":o=this._invokeOne(function(u){return u.loadMesh&&u.loadMesh(i)});break;case"accessor":o=this.loadAccessor(i);break;case"bufferView":o=this._invokeOne(function(u){return u.loadBufferView&&u.loadBufferView(i)});break;case"buffer":o=this.loadBuffer(i);break;case"material":o=this._invokeOne(function(u){return u.loadMaterial&&u.loadMaterial(i)});break;case"texture":o=this._invokeOne(function(u){return u.loadTexture&&u.loadTexture(i)});break;case"skin":o=this.loadSkin(i);break;case"animation":o=this._invokeOne(function(u){return u.loadAnimation&&u.loadAnimation(i)});break;case"camera":o=this.loadCamera(i);break;default:if(o=this._invokeOne(function(u){return u!=this&&u.getDependency&&u.getDependency(t,i)}),!o)throw new Error("Unknown type: "+t);break}this.cache.add(s,o)}return o}getDependencies(t){let i=this.cache.get(t);if(!i){const s=this,o=this.json[t+(t==="mesh"?"es":"s")]||[];i=Promise.all(o.map(function(u,f){return s.getDependency(t,f)})),this.cache.add(t,i)}return i}loadBuffer(t){const i=this.json.buffers[t],s=this.fileLoader;if(i.type&&i.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+i.type+" buffer type is not supported.");if(i.uri===void 0&&t===0)return Promise.resolve(this.extensions[Me.KHR_BINARY_GLTF].body);const o=this.options;return new Promise(function(u,f){s.load(Wl.resolveURL(i.uri,o.path),u,void 0,function(){f(new Error('THREE.GLTFLoader: Failed to load buffer "'+i.uri+'".'))})})}loadBufferView(t){const i=this.json.bufferViews[t];return this.getDependency("buffer",i.buffer).then(function(s){const o=i.byteLength||0,u=i.byteOffset||0;return s.slice(u,u+o)})}loadAccessor(t){const i=this,s=this.json,o=this.json.accessors[t];if(o.bufferView===void 0&&o.sparse===void 0){const f=Rp[o.type],d=xo[o.componentType],p=o.normalized===!0,m=new d(o.count*f);return Promise.resolve(new tn(m,f,p))}const u=[];return o.bufferView!==void 0?u.push(this.getDependency("bufferView",o.bufferView)):u.push(null),o.sparse!==void 0&&(u.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),u.push(this.getDependency("bufferView",o.sparse.values.bufferView))),Promise.all(u).then(function(f){const d=f[0],p=Rp[o.type],m=xo[o.componentType],_=m.BYTES_PER_ELEMENT,g=_*p,v=o.byteOffset||0,S=o.bufferView!==void 0?s.bufferViews[o.bufferView].byteStride:void 0,E=o.normalized===!0;let T,M;if(S&&S!==g){const y=Math.floor(v/S),U="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+y+":"+o.count;let O=i.cache.get(U);O||(T=new m(d,y*S,o.count*S/_),O=new BC(T,S/_),i.cache.add(U,O)),M=new Bm(O,p,v%S/_,E)}else d===null?T=new m(o.count*p):T=new m(d,v,o.count*p),M=new tn(T,p,E);if(o.sparse!==void 0){const y=Rp.SCALAR,U=xo[o.sparse.indices.componentType],O=o.sparse.indices.byteOffset||0,C=o.sparse.values.byteOffset||0,F=new U(f[1],O,o.sparse.count*y),B=new m(f[2],C,o.sparse.count*p);d!==null&&(M=new tn(M.array.slice(),M.itemSize,M.normalized)),M.normalized=!1;for(let L=0,z=F.length;L<z;L++){const D=F[L];if(M.setX(D,B[L*p]),p>=2&&M.setY(D,B[L*p+1]),p>=3&&M.setZ(D,B[L*p+2]),p>=4&&M.setW(D,B[L*p+3]),p>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=E}return M})}loadTexture(t){const i=this.json,s=this.options,u=i.textures[t].source,f=i.images[u];let d=this.textureLoader;if(f.uri){const p=s.manager.getHandler(f.uri);p!==null&&(d=p)}return this.loadTextureImage(t,u,d)}loadTextureImage(t,i,s){const o=this,u=this.json,f=u.textures[t],d=u.images[i],p=(d.uri||d.bufferView)+":"+f.sampler;if(this.textureCache[p])return this.textureCache[p];const m=this.loadImageSource(i,s).then(function(_){_.flipY=!1,_.name=f.name||d.name||"",_.name===""&&typeof d.uri=="string"&&d.uri.startsWith("data:image/")===!1&&(_.name=d.uri);const v=(u.samplers||{})[f.sampler]||{};return _.magFilter=Nx[v.magFilter]||_i,_.minFilter=Nx[v.minFilter]||za,_.wrapS=Ux[v.wrapS]||To,_.wrapT=Ux[v.wrapT]||To,_.generateMipmaps=!_.isCompressedTexture&&_.minFilter!==jn&&_.minFilter!==_i,o.associations.set(_,{textures:t}),_}).catch(function(){return null});return this.textureCache[p]=m,m}loadImageSource(t,i){const s=this,o=this.json,u=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(g=>g.clone());const f=o.images[t],d=self.URL||self.webkitURL;let p=f.uri||"",m=!1;if(f.bufferView!==void 0)p=s.getDependency("bufferView",f.bufferView).then(function(g){m=!0;const v=new Blob([g],{type:f.mimeType});return p=d.createObjectURL(v),p});else if(f.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const _=Promise.resolve(p).then(function(g){return new Promise(function(v,S){let E=v;i.isImageBitmapLoader===!0&&(E=function(T){const M=new En(T);M.needsUpdate=!0,v(M)}),i.load(Wl.resolveURL(g,u.path),E,void 0,S)})}).then(function(g){return m===!0&&d.revokeObjectURL(p),Ba(g,f),g.userData.mimeType=f.mimeType||$2(f.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",p),g});return this.sourceCache[t]=_,_}assignTexture(t,i,s,o){const u=this;return this.getDependency("texture",s.index).then(function(f){if(!f)return null;if(s.texCoord!==void 0&&s.texCoord>0&&(f=f.clone(),f.channel=s.texCoord),u.extensions[Me.KHR_TEXTURE_TRANSFORM]){const d=s.extensions!==void 0?s.extensions[Me.KHR_TEXTURE_TRANSFORM]:void 0;if(d){const p=u.associations.get(f);f=u.extensions[Me.KHR_TEXTURE_TRANSFORM].extendTexture(f,d),u.associations.set(f,p)}}return o!==void 0&&(f.colorSpace=o),t[i]=f,f})}assignFinalMaterial(t){const i=t.geometry;let s=t.material;const o=i.attributes.tangent===void 0,u=i.attributes.color!==void 0,f=i.attributes.normal===void 0;if(t.isPoints){const d="PointsMaterial:"+s.uuid;let p=this.cache.get(d);p||(p=new vS,ra.prototype.copy.call(p,s),p.color.copy(s.color),p.map=s.map,p.sizeAttenuation=!1,this.cache.add(d,p)),s=p}else if(t.isLine){const d="LineBasicMaterial:"+s.uuid;let p=this.cache.get(d);p||(p=new _S,ra.prototype.copy.call(p,s),p.color.copy(s.color),p.map=s.map,this.cache.add(d,p)),s=p}if(o||u||f){let d="ClonedMaterial:"+s.uuid+":";o&&(d+="derivative-tangents:"),u&&(d+="vertex-colors:"),f&&(d+="flat-shading:");let p=this.cache.get(d);p||(p=s.clone(),u&&(p.vertexColors=!0),f&&(p.flatShading=!0),o&&(p.normalScale&&(p.normalScale.y*=-1),p.clearcoatNormalScale&&(p.clearcoatNormalScale.y*=-1)),this.cache.add(d,p),this.associations.set(p,this.associations.get(s))),s=p}t.material=s}getMaterialType(){return Hm}loadMaterial(t){const i=this,s=this.json,o=this.extensions,u=s.materials[t];let f;const d={},p=u.extensions||{},m=[];if(p[Me.KHR_MATERIALS_UNLIT]){const g=o[Me.KHR_MATERIALS_UNLIT];f=g.getMaterialType(),m.push(g.extendParams(d,u,i))}else{const g=u.pbrMetallicRoughness||{};if(d.color=new ie(1,1,1),d.opacity=1,Array.isArray(g.baseColorFactor)){const v=g.baseColorFactor;d.color.setRGB(v[0],v[1],v[2],Kn),d.opacity=v[3]}g.baseColorTexture!==void 0&&m.push(i.assignTexture(d,"map",g.baseColorTexture,Nn)),d.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,d.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(m.push(i.assignTexture(d,"metalnessMap",g.metallicRoughnessTexture)),m.push(i.assignTexture(d,"roughnessMap",g.metallicRoughnessTexture))),f=this._invokeOne(function(v){return v.getMaterialType&&v.getMaterialType(t)}),m.push(Promise.all(this._invokeAll(function(v){return v.extendMaterialParams&&v.extendMaterialParams(t,d)})))}u.doubleSided===!0&&(d.side=sa);const _=u.alphaMode||wp.OPAQUE;if(_===wp.BLEND?(d.transparent=!0,d.depthWrite=!1):(d.transparent=!1,_===wp.MASK&&(d.alphaTest=u.alphaCutoff!==void 0?u.alphaCutoff:.5)),u.normalTexture!==void 0&&f!==fr&&(m.push(i.assignTexture(d,"normalMap",u.normalTexture)),d.normalScale=new he(1,1),u.normalTexture.scale!==void 0)){const g=u.normalTexture.scale;d.normalScale.set(g,g)}if(u.occlusionTexture!==void 0&&f!==fr&&(m.push(i.assignTexture(d,"aoMap",u.occlusionTexture)),u.occlusionTexture.strength!==void 0&&(d.aoMapIntensity=u.occlusionTexture.strength)),u.emissiveFactor!==void 0&&f!==fr){const g=u.emissiveFactor;d.emissive=new ie().setRGB(g[0],g[1],g[2],Kn)}return u.emissiveTexture!==void 0&&f!==fr&&m.push(i.assignTexture(d,"emissiveMap",u.emissiveTexture,Nn)),Promise.all(m).then(function(){const g=new f(d);return u.name&&(g.name=u.name),Ba(g,u),i.associations.set(g,{materials:t}),u.extensions&&or(o,g,u),g})}createUniqueName(t){const i=Ge.sanitizeNodeName(t||"");return i in this.nodeNamesUsed?i+"_"+ ++this.nodeNamesUsed[i]:(this.nodeNamesUsed[i]=0,i)}loadGeometries(t){const i=this,s=this.extensions,o=this.primitiveCache;function u(d){return s[Me.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(d,i).then(function(p){return Lx(p,d,i)})}const f=[];for(let d=0,p=t.length;d<p;d++){const m=t[d],_=J2(m),g=o[_];if(g)f.push(g.promise);else{let v;m.extensions&&m.extensions[Me.KHR_DRACO_MESH_COMPRESSION]?v=u(m):v=Lx(new vi,m,i),o[_]={primitive:m,promise:v},f.push(v)}}return Promise.all(f)}loadMesh(t){const i=this,s=this.json,o=this.extensions,u=s.meshes[t],f=u.primitives,d=[];for(let p=0,m=f.length;p<m;p++){const _=f[p].material===void 0?K2(this.cache):this.getDependency("material",f[p].material);d.push(_)}return d.push(i.loadGeometries(f)),Promise.all(d).then(function(p){const m=p.slice(0,p.length-1),_=p[p.length-1],g=[];for(let S=0,E=_.length;S<E;S++){const T=_[S],M=f[S];let y;const U=m[S];if(M.mode===Di.TRIANGLES||M.mode===Di.TRIANGLE_STRIP||M.mode===Di.TRIANGLE_FAN||M.mode===void 0)y=u.isSkinnedMesh===!0?new FC(T,U):new ii(T,U),y.isSkinnedMesh===!0&&y.normalizeSkinWeights(),M.mode===Di.TRIANGLE_STRIP?y.geometry=Cx(y.geometry,Qx):M.mode===Di.TRIANGLE_FAN&&(y.geometry=Cx(y.geometry,mm));else if(M.mode===Di.LINES)y=new kC(T,U);else if(M.mode===Di.LINE_STRIP)y=new Fm(T,U);else if(M.mode===Di.LINE_LOOP)y=new XC(T,U);else if(M.mode===Di.POINTS)y=new lf(T,U);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);Object.keys(y.geometry.morphAttributes).length>0&&Q2(y,u),y.name=i.createUniqueName(u.name||"mesh_"+t),Ba(y,u),M.extensions&&or(o,y,M),i.assignFinalMaterial(y),g.push(y)}for(let S=0,E=g.length;S<E;S++)i.associations.set(g[S],{meshes:t,primitives:S});if(g.length===1)return u.extensions&&or(o,g[0],u),g[0];const v=new hr;u.extensions&&or(o,v,u),i.associations.set(v,{meshes:t});for(let S=0,E=g.length;S<E;S++)v.add(g[S]);return v})}loadCamera(t){let i;const s=this.json.cameras[t],o=s[s.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return s.type==="perspective"?i=new Yn(Mb.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2e6):s.type==="orthographic"&&(i=new Im(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar)),s.name&&(i.name=this.createUniqueName(s.name)),Ba(i,s),Promise.resolve(i)}loadSkin(t){const i=this.json.skins[t],s=[];for(let o=0,u=i.joints.length;o<u;o++)s.push(this._loadNodeShallow(i.joints[o]));return i.inverseBindMatrices!==void 0?s.push(this.getDependency("accessor",i.inverseBindMatrices)):s.push(null),Promise.all(s).then(function(o){const u=o.pop(),f=o,d=[],p=[];for(let m=0,_=f.length;m<_;m++){const g=f[m];if(g){d.push(g);const v=new ce;u!==null&&v.fromArray(u.array,m*16),p.push(v)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',i.joints[m])}return new zm(d,p)})}loadAnimation(t){const i=this.json,s=this,o=i.animations[t],u=o.name?o.name:"animation_"+t,f=[],d=[],p=[],m=[],_=[];for(let g=0,v=o.channels.length;g<v;g++){const S=o.channels[g],E=o.samplers[S.sampler],T=S.target,M=T.node,y=o.parameters!==void 0?o.parameters[E.input]:E.input,U=o.parameters!==void 0?o.parameters[E.output]:E.output;T.node!==void 0&&(f.push(this.getDependency("node",M)),d.push(this.getDependency("accessor",y)),p.push(this.getDependency("accessor",U)),m.push(E),_.push(T))}return Promise.all([Promise.all(f),Promise.all(d),Promise.all(p),Promise.all(m),Promise.all(_)]).then(function(g){const v=g[0],S=g[1],E=g[2],T=g[3],M=g[4],y=[];for(let U=0,O=v.length;U<O;U++){const C=v[U],F=S[U],B=E[U],L=T[U],z=M[U];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();const D=s._createAnimationTracks(C,F,B,L,z);if(D)for(let R=0;R<D.length;R++)y.push(D[R])}return new QC(u,void 0,y)})}createNodeMesh(t){const i=this.json,s=this,o=i.nodes[t];return o.mesh===void 0?null:s.getDependency("mesh",o.mesh).then(function(u){const f=s._getNodeRef(s.meshCache,o.mesh,u);return o.weights!==void 0&&f.traverse(function(d){if(d.isMesh)for(let p=0,m=o.weights.length;p<m;p++)d.morphTargetInfluences[p]=o.weights[p]}),f})}loadNode(t){const i=this.json,s=this,o=i.nodes[t],u=s._loadNodeShallow(t),f=[],d=o.children||[];for(let m=0,_=d.length;m<_;m++)f.push(s.getDependency("node",d[m]));const p=o.skin===void 0?Promise.resolve(null):s.getDependency("skin",o.skin);return Promise.all([u,Promise.all(f),p]).then(function(m){const _=m[0],g=m[1],v=m[2];v!==null&&_.traverse(function(S){S.isSkinnedMesh&&S.bind(v,t3)});for(let S=0,E=g.length;S<E;S++)_.add(g[S]);return _})}_loadNodeShallow(t){const i=this.json,s=this.extensions,o=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const u=i.nodes[t],f=u.name?o.createUniqueName(u.name):"",d=[],p=o._invokeOne(function(m){return m.createNodeMesh&&m.createNodeMesh(t)});return p&&d.push(p),u.camera!==void 0&&d.push(o.getDependency("camera",u.camera).then(function(m){return o._getNodeRef(o.cameraCache,u.camera,m)})),o._invokeAll(function(m){return m.createNodeAttachment&&m.createNodeAttachment(t)}).forEach(function(m){d.push(m)}),this.nodeCache[t]=Promise.all(d).then(function(m){let _;if(u.isBone===!0?_=new mS:m.length>1?_=new hr:m.length===1?_=m[0]:_=new en,_!==m[0])for(let g=0,v=m.length;g<v;g++)_.add(m[g]);if(u.name&&(_.userData.name=u.name,_.name=f),Ba(_,u),u.extensions&&or(s,_,u),u.matrix!==void 0){const g=new ce;g.fromArray(u.matrix),_.applyMatrix4(g)}else u.translation!==void 0&&_.position.fromArray(u.translation),u.rotation!==void 0&&_.quaternion.fromArray(u.rotation),u.scale!==void 0&&_.scale.fromArray(u.scale);return o.associations.has(_)||o.associations.set(_,{}),o.associations.get(_).nodes=t,_}),this.nodeCache[t]}loadScene(t){const i=this.extensions,s=this.json.scenes[t],o=this,u=new hr;s.name&&(u.name=o.createUniqueName(s.name)),Ba(u,s),s.extensions&&or(i,u,s);const f=s.nodes||[],d=[];for(let p=0,m=f.length;p<m;p++)d.push(o.getDependency("node",f[p]));return Promise.all(d).then(function(p){for(let _=0,g=p.length;_<g;_++)u.add(p[_]);const m=_=>{const g=new Map;for(const[v,S]of o.associations)(v instanceof ra||v instanceof En)&&g.set(v,S);return _.traverse(v=>{const S=o.associations.get(v);S!=null&&g.set(v,S)}),g};return o.associations=m(u),u})}_createAnimationTracks(t,i,s,o,u){const f=[],d=t.name?t.name:t.uuid,p=[];bs[u.path]===bs.weights?t.traverse(function(v){v.morphTargetInfluences&&p.push(v.name?v.name:v.uuid)}):p.push(d);let m;switch(bs[u.path]){case bs.weights:m=Co;break;case bs.rotation:m=Do;break;case bs.position:case bs.scale:m=No;break;default:switch(s.itemSize){case 1:m=Co;break;case 2:case 3:default:m=No;break}break}const _=o.interpolation!==void 0?j2[o.interpolation]:Zl,g=this._getArrayFromAccessor(s);for(let v=0,S=p.length;v<S;v++){const E=new m(p[v]+"."+bs[u.path],i.array,g,_);o.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(E),f.push(E)}return f}_getArrayFromAccessor(t){let i=t.array;if(t.normalized){const s=Mm(i.constructor),o=new Float32Array(i.length);for(let u=0,f=i.length;u<f;u++)o[u]=i[u]*s;i=o}return i}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){const o=this instanceof Do?Y2:ES;return new o(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function n3(l,t,i){const s=t.attributes,o=new Xa;if(s.POSITION!==void 0){const d=i.json.accessors[s.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(o.set(new Q(p[0],p[1],p[2]),new Q(m[0],m[1],m[2])),d.normalized){const _=Mm(xo[d.componentType]);o.min.multiplyScalar(_),o.max.multiplyScalar(_)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const u=t.targets;if(u!==void 0){const d=new Q,p=new Q;for(let m=0,_=u.length;m<_;m++){const g=u[m];if(g.POSITION!==void 0){const v=i.json.accessors[g.POSITION],S=v.min,E=v.max;if(S!==void 0&&E!==void 0){if(p.setX(Math.max(Math.abs(S[0]),Math.abs(E[0]))),p.setY(Math.max(Math.abs(S[1]),Math.abs(E[1]))),p.setZ(Math.max(Math.abs(S[2]),Math.abs(E[2]))),v.normalized){const T=Mm(xo[v.componentType]);p.multiplyScalar(T)}d.max(p)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(d)}l.boundingBox=o;const f=new la;o.getCenter(f.center),f.radius=o.min.distanceTo(o.max)/2,l.boundingSphere=f}function Lx(l,t,i){const s=t.attributes,o=[];function u(f,d){return i.getDependency("accessor",f).then(function(p){l.setAttribute(d,p)})}for(const f in s){const d=Sm[f]||f.toLowerCase();d in l.attributes||o.push(u(s[f],d))}if(t.indices!==void 0&&!l.index){const f=i.getDependency("accessor",t.indices).then(function(d){l.setIndex(d)});o.push(f)}return we.workingColorSpace!==Kn&&"COLOR_0"in s&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${we.workingColorSpace}" not supported.`),Ba(l,t),n3(l,t,i),Promise.all(o).then(function(){return t.targets!==void 0?Z2(l,t.targets,i):l})}const $e=new Ni,Jc=new Q,Ox=new he,Ix=new he,Px=new he;class i3{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){const t=this.indexAttribute,i=this.positionAttribute,s=this.weightAttribute,o=t?t.count/3:i.count/3,u=new Float32Array(o);for(let p=0;p<o;p++){let m=1,_=3*p,g=3*p+1,v=3*p+2;t&&(_=t.getX(_),g=t.getX(g),v=t.getX(v)),s&&(m=s.getX(_)+s.getX(g)+s.getX(v)),$e.a.fromBufferAttribute(i,_),$e.b.fromBufferAttribute(i,g),$e.c.fromBufferAttribute(i,v),m*=$e.getArea(),u[p]=m}const f=new Float32Array(o);let d=0;for(let p=0;p<o;p++)d+=u[p],f[p]=d;return this.distribution=f,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,i,s,o){const u=this.sampleFaceIndex();return this.sampleFace(u,t,i,s,o)}sampleFaceIndex(){const t=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*t)}binarySearch(t){const i=this.distribution;let s=0,o=i.length-1,u=-1;for(;s<=o;){const f=Math.ceil((s+o)/2);if(f===0||i[f-1]<=t&&i[f]>t){u=f;break}else t<i[f]?o=f-1:s=f+1}return u}sampleFace(t,i,s,o,u){let f=this.randomFunction(),d=this.randomFunction();f+d>1&&(f=1-f,d=1-d);const p=this.indexAttribute;let m=t*3,_=t*3+1,g=t*3+2;return p&&(m=p.getX(m),_=p.getX(_),g=p.getX(g)),$e.a.fromBufferAttribute(this.positionAttribute,m),$e.b.fromBufferAttribute(this.positionAttribute,_),$e.c.fromBufferAttribute(this.positionAttribute,g),i.set(0,0,0).addScaledVector($e.a,f).addScaledVector($e.b,d).addScaledVector($e.c,1-(f+d)),s!==void 0&&(this.normalAttribute!==void 0?($e.a.fromBufferAttribute(this.normalAttribute,m),$e.b.fromBufferAttribute(this.normalAttribute,_),$e.c.fromBufferAttribute(this.normalAttribute,g),s.set(0,0,0).addScaledVector($e.a,f).addScaledVector($e.b,d).addScaledVector($e.c,1-(f+d)).normalize()):$e.getNormal(s)),o!==void 0&&this.colorAttribute!==void 0&&($e.a.fromBufferAttribute(this.colorAttribute,m),$e.b.fromBufferAttribute(this.colorAttribute,_),$e.c.fromBufferAttribute(this.colorAttribute,g),Jc.set(0,0,0).addScaledVector($e.a,f).addScaledVector($e.b,d).addScaledVector($e.c,1-(f+d)),o.r=Jc.x,o.g=Jc.y,o.b=Jc.z),u!==void 0&&this.uvAttribute!==void 0&&(Ox.fromBufferAttribute(this.uvAttribute,m),Ix.fromBufferAttribute(this.uvAttribute,_),Px.fromBufferAttribute(this.uvAttribute,g),u.set(0,0).addScaledVector(Ox,f).addScaledVector(Ix,d).addScaledVector(Px,1-(f+d))),this}}const a3="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261115_071021_742152ba-5554-4270-9dc5-286bcff36a1a.glb",Dn=66e3,Yl=5*Dn,Dp=.022,Oa=.03;async function s3(l,t,i){const s=await fetch(l,{signal:i});if(!s.ok)throw new Error(`HTTP ${s.status} while fetching model`);const o=Number(s.headers.get("Content-Length"))||0;if(!s.body){const _=await s.arrayBuffer();return t(1),_}const u=s.body.getReader(),f=[];let d=0;for(;;){const{done:_,value:g}=await u.read();if(_)break;if(g){f.push(g),d+=g.byteLength;const v=o>0?Math.min(1,d/o):Math.min(.95,d/15e5);t(v)}}const p=new Uint8Array(d);let m=0;for(const _ of f)p.set(_,m),m+=_.byteLength;return p.buffer}function r3(l,t,i){if(l<=.13||t<=.6)return!1;const s=l-.02,o=i+.06;return s*s+o*o>.035}function Fl(l,t){const i=l/t;return .378-.022*i*i}function $c(l,t){const i=l/t,s=l/.034;return .282+.032*Math.exp(-(s*s))+.026*i*i*i*i}function o3(l,t){const d=Math.ceil(64)+2,p=Math.ceil((.45-.2)/.01)+2,m=new Float32Array(d*p).fill(-1/0);for(let F=0;F<Yl;F++){if(t[F*3+2]<.2)continue;const L=l[F*3],z=l[F*3+1];if(L<-.32||L>.32||z<.2||z>.45)continue;const D=l[F*3+2],R=Math.floor((L- -.32)/.01),st=Math.floor((z-.2)/.01)*d+R;D>m[st]&&(m[st]=D)}const _=(F,B)=>{const L=Math.floor((F- -.32)/.01),z=Math.floor((B-.2)/.01);let D=-1/0;for(let R=-1;R<=1;R++){const H=z+R;if(!(H<0||H>=p))for(let st=-1;st<=1;st++){const $=L+st;if($<0||$>=d)continue;const lt=m[H*d+$];lt>D&&(D=lt)}}return D},g=.215,v=.028;let S=-1/0;for(let F=-.06;F<=.06+1e-6;F+=.01)for(let B=.3;B<=.36+1e-6;B+=.01){const L=_(F,B);L>S&&(S=L)}const E=(Number.isFinite(S)?S:.35)+v;let T=1/0;for(let F=-g;F<=g+1e-6;F+=.01){if(Math.abs(F)<.05)continue;const B=$c(F,g),L=Fl(F,g);let z=-1/0;for(let D=B;D<=L+1e-6;D+=.005){const R=_(F,D);R>z&&(z=R)}if(Number.isFinite(z)){const D=(E-z-.7*v)/(F*F);D<T&&(T=D)}}(!Number.isFinite(T)||T<=0)&&(T=2.4);const M=[],y=(F=.0014)=>(Math.random()-.5)*F,U=(F,B,L,z)=>{const D=E-T*F*F+L+y(.0012),R=2*T*F,H=1,st=1/Math.hypot(R,H);M.push({x:F+y(.0014),y:B+y(.0014),z:D,nx:R*st,ny:0,nz:H*st,part:z})};for(let F=0;F<950;F++){const B=(Math.random()*2-1)*g,L=Math.random()*Math.random()*.016;U(B,Fl(B,g)-L,.004,3)}for(let F=0;F<380;F++){const B=(Math.random()*2-1)*g;U(B,$c(B,g),.002,3)}for(const F of[-1,1]){const B=F*g,L=$c(B,g),z=Fl(B,g);for(let D=0;D<70;D++){const R=L+Math.random()*(z-L);U(B,R,0,3)}}for(let F=0;F<1500;F++){const B=(Math.random()*2-1)*g,L=$c(B,g),z=Fl(B,g),D=L+Math.random()*(z-L);U(B,D,0,4)}const O=E-T*g*g,C=Fl(g,g)-.008;for(const F of[-1,1]){const B=F*.98,L=.2,z=1/Math.hypot(B,L);for(let D=0;D<70;D++){const R=Math.random();M.push({x:F*(g+R*.03)+y(.0014),y:C+y(.0022),z:O-R*.15+y(.0014),nx:B*z,ny:0,nz:L*z,part:3})}}return M}function l3(l,t,i){const s=new Map;for(let g=0;g<t.length;g++){const v=t[g],S=Math.floor(l[v*3]/Dp),E=Math.floor(l[v*3+1]/Dp),T=Math.floor(l[v*3+2]/Dp),M=`${S},${E},${T}`;let y=s.get(M);y||(y=[],s.set(M,y)),y.push(v)}const o=Math.ceil(1.8*i),u=[];let f=0;for(const g of s.values())u.push(g.length),g.length>f&&(f=g.length);let d=1,p=Math.max(1,f),m=p;for(;d<=p;){const g=d+p>>1;let v=0;for(let S=0;S<u.length;S++)v+=u[S]<g?u[S]:g;v>=o?(m=g,p=g-1):d=g+1}const _=[];for(const g of s.values()){const v=Math.min(g.length,m);for(let S=0;S<v;S++)_.push(g[S])}for(let g=_.length-1;g>0;g--){const v=Math.floor(Math.random()*(g+1)),S=_[g];_[g]=_[v],_[v]=S}return _.slice(0,i)}function u3(l,t,i){const s=Math.floor(Yl/2),o=new Map;for(let E=0;E<s;E++){const T=Math.floor(i[E*3]/Oa),M=Math.floor(i[E*3+1]/Oa),y=Math.floor(i[E*3+2]/Oa),U=`${T},${M},${y}`;let O=o.get(U);O||(O=[],o.set(U,O)),O.push(E)}const u=new Float32Array(Dn),f=new Float32Array(Dn),d=Oa*Oa;for(let E=0;E<Dn;E++){const T=l[E*3],M=l[E*3+1],y=l[E*3+2],U=t[E*3],O=t[E*3+1],C=t[E*3+2],F=Math.floor(T/Oa),B=Math.floor(M/Oa),L=Math.floor(y/Oa);let z=0,D=0,R=0,H=0;for(let st=-1;st<=1;st++)for(let $=-1;$<=1;$++)for(let lt=-1;lt<=1;lt++){const ft=o.get(`${F+lt},${B+$},${L+st}`);if(ft)for(let X=0;X<ft.length;X++){const at=ft[X],j=i[at*3]-T,yt=i[at*3+1]-M,_t=i[at*3+2]-y;j*j+yt*yt+_t*_t<=d&&(z+=j,D+=yt,R+=_t,H++)}}if(f[E]=H,H>0){const st=(z*U+D*O+R*C)/H;u[E]=-st/Oa}}const p=new Float32Array(Dn);for(let E=0;E<Dn;E++)p[E]=Math.abs(u[E]);p.sort();const m=p[Math.floor(Dn*.9)]||1,_=new Float32Array(f);_.sort();const v=.55*(_[Math.floor(Dn*.5)]||1),S=new Float32Array(Dn*2);for(let E=0;E<Dn;E++){const T=Math.max(-1,Math.min(1,u[E]/m)),M=Math.max(0,Math.min(1,1-f[E]/v));S[E*2]=T,S[E*2+1]=M}return S}async function c3(l){const i=await new M2().parseAsync(l,"");i.scene.updateMatrixWorld(!0);let s=null;if(i.scene.traverse($=>{!s&&$.isMesh&&(s=$)}),!s)throw new Error("No mesh found in GLB");const o=s,u=o.geometry.clone();u.applyMatrix4(o.matrixWorld),u.attributes.normal||u.computeVertexNormals();const f=new ii(u),d=new i3(f).build(),p=new Float32Array(Yl*3),m=new Float32Array(Yl*3),_=new Q,g=new Q,v=[],S=[];for(let $=0;$<Yl;$++)d.sample(_,g),g.lengthSq()>1e-10?g.normalize():g.set(0,0,1),p[$*3]=_.x,p[$*3+1]=_.y,p[$*3+2]=_.z,m[$*3]=g.x,m[$*3+1]=g.y,m[$*3+2]=g.z,r3(_.x,_.y,_.z)?v.push($):S.push($);const E=o3(p,m),T=Math.min(Math.floor(v.length*.6),Dn-E.length),M=Dn-E.length-T,y=l3(p,S,M),U=new Float32Array(Dn*3),O=new Float32Array(Dn*3),C=new Float32Array(Dn*3),F=new Float32Array(Dn),B=new Float32Array(Dn);let L=1/0,z=-1/0,D=0;const R=($,lt,ft,X,at,j,yt)=>{const _t=D*3;U[_t]=$,U[_t+1]=lt,U[_t+2]=ft;const Bt=$*2.8,te=lt*2.8-.68,ve=ft*2.8;O[_t]=Bt,O[_t+1]=te,O[_t+2]=ve,C[_t]=X,C[_t+1]=at,C[_t+2]=j,F[D]=yt,B[D]=Math.random(),yt>1.5&&(Bt<L&&(L=Bt),Bt>z&&(z=Bt)),D++};for(let $=0;$<y.length;$++){const lt=y[$]*3;R(p[lt],p[lt+1],p[lt+2],m[lt],m[lt+1],m[lt+2],1)}for(let $=0;$<T;$++){const lt=v[$]*3;R(p[lt],p[lt+1],p[lt+2],m[lt],m[lt+1],m[lt+2],2)}for(let $=0;$<E.length;$++){const lt=E[$];R(lt.x,lt.y,lt.z,lt.nx,lt.ny,lt.nz,lt.part)}const H=u3(U,C,p),st=new vi;return st.setAttribute("position",new tn(O,3)),st.setAttribute("aNormal",new tn(C,3)),st.setAttribute("aPart",new tn(F,1)),st.setAttribute("aRand",new tn(B,1)),st.setAttribute("aShade",new tn(H,2)),u.dispose(),{geometry:st,minNonBustX:L,maxNonBustX:z}}const f3=`
  uniform float uTime;
  uniform float uAssemble;
  uniform float uSize;
  uniform float uGlint;
  uniform float uShine;
  uniform float uSwap;
  uniform float uSwapBand;
  uniform vec2 uHead;
  uniform vec3 uLight;
  uniform vec3 uRingCenter;
  uniform float uRingRadius;

  attribute vec3 aNormal;
  attribute float aPart;
  attribute float aRand;
  attribute vec2 aShade;

  varying float vBright;
  varying float vAlpha;
  varying float vPart;
  varying float vGlint;
  varying float vShine;

  mat3 rotX(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(
      1.0, 0.0, 0.0,
      0.0, c, s,
      0.0, -s, c
    );
  }

  mat3 rotY(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(
      c, 0.0, -s,
      0.0, 1.0, 0.0,
      s, 0.0, c
    );
  }

  void main() {
    // 1. Head turn
    float head = smoothstep(-1.3, -0.6, position.y);
    vec3 pivot = vec3(0.0, -1.0, 0.0);
    mat3 turn = rotY(uHead.x * (0.25 + 0.75 * head)) * rotX(uHead.y * head);

    vec3 p = turn * (position - pivot);
    vec3 rawN = turn * aNormal;
    vec3 n = length(rawN) > 1e-5 ? normalize(rawN) : vec3(0.0, 0.0, 1.0);
    vec3 turnedHome = p + pivot;

    // 1b. Neural face-swap morph & scan band
    float faceMask = smoothstep(-0.25, 0.25, turnedHome.y) * smoothstep(-0.1, 0.35, turnedHome.z);
    float swapWave = sin(turnedHome.y * 5.0 + aRand * 6.28318);
    p.x += faceMask * uSwap * (turnedHome.x * -0.055 + swapWave * 0.008);
    p.z += faceMask * uSwap * 0.032;

    float swapDist = turnedHome.y - uSwapBand;
    float swapScan = exp(-swapDist * swapDist * 18.0);
    p += n * (swapScan * 0.018);

    // 2. Breathing
    p += n * (sin(uTime * 1.4 + aRand * 60.0) * 0.006);
    vec3 home = p + pivot;

    // 3. Entrance
    float r2 = fract(sin(aRand * 91.7) * 43758.5453);
    float t = clamp((uAssemble - aRand * 0.45) / 0.55, 0.0, 1.0);
    float k = -2.0 * t + 2.0;
    float e = t < 0.5
      ? 4.0 * t * t * t
      : 1.0 - (k * k * k) * 0.5;

    float angle = aRand * 6.28318530718;
    float ringR = uRingRadius * (1.0 + (r2 - 0.5) * 0.06);
    vec3 startPos = uRingCenter + vec3(sin(angle), cos(angle), 0.0) * ringR;

    vec3 arc = vec3(
      sin(aRand * 40.0 + uTime * 0.3),
      cos(aRand * 31.0),
      0.9 + r2 * 1.4
    ) * sin(e * 3.14159265) * 0.45;

    vec3 worldPos = mix(startPos, home, e) + arc;

    // 4. Light terms
    vec3 toLight = uLight - worldPos;
    float dist2 = dot(toLight, toLight);
    float toLightLen = max(sqrt(dist2), 1e-4);
    float lit = max(dot(n, toLight / toLightLen), 0.0) / (1.0 + dist2 * 0.32);
    float key = max(dot(n, normalize(vec3(-0.5, 0.6, 0.7))), 0.0);
    vec3 viewN = normalize((viewMatrix * vec4(n, 0.0)).xyz);
    float facing = viewN.z;
    float rf = max(0.0, 1.0 - abs(facing));
    float rim = rf * rf * rf;

    // 5. Brightness
    float b = 0.3 + key * 0.22 + lit * 1.5 + rim * 0.14;
    b *= mix(0.55, 1.0, smoothstep(-0.3, 0.25, facing));

    // 6. Depth (ridge & thin)
    float ridge = aShade.x;
    float thin = aShade.y;
    b *= ridge > 0.0 ? (1.0 + ridge * 0.7) : (1.0 + ridge * 0.5);
    b += thin * (0.26 + key * 0.3);

    // 7. Parts
    if (aPart > 1.5 && aPart < 2.5) b *= 0.9;
    if (aPart > 2.5) b *= 0.78;
    if (aPart > 3.5) b *= 0.7;
    b *= 0.7 + r2 * 0.5;

    // 8. Glint (leaf and visor dots only, on home x)
    float glint = aPart > 1.5
      ? 1.0 - smoothstep(0.0, 0.09, abs(position.x - uGlint))
      : 0.0;
    b += glint * 1.2;

    // 9. Shine (on turned home position)
    float band = turnedHome.y - turnedHome.x * 0.5 - uShine;
    float shine = exp(-band * band * 4.0);
    b += shine * 1.3 + swapScan * 1.6;

    // 10. Alpha & 11. Size
    vBright = b;
    vAlpha = mix(0.75, 1.0, e);
    vPart = aPart;
    vGlint = glint;
    vShine = shine;
    vSwapScan = swapScan;

    vec4 mvPos = modelViewMatrix * vec4(worldPos, 1.0);
    gl_PointSize = uSize * (0.45 + r2 * r2 * 1.3) * (1.0 + shine * 0.6 + swapScan * 0.5) / -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`,h3=`
  uniform vec3 uInk;
  uniform vec3 uBlue;
  uniform vec3 uCream;

  varying float vBright;
  varying float vAlpha;
  varying float vPart;
  varying float vGlint;
  varying float vShine;
  varying float vSwapScan;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float r2 = dot(uv, uv);
    if (r2 > 0.25) discard;

    float alpha = exp(-16.0 * r2) * vAlpha;
    vec3 ink = uInk;
    ink = mix(ink, uCream, vShine * 0.6);
    if (vPart > 3.5) ink = mix(ink, uBlue, 0.6);
    ink = mix(ink, uBlue, vGlint * 0.7);
    ink = mix(ink, uBlue, clamp(vSwapScan * 0.85, 0.0, 1.0));

    gl_FragColor = vec4(ink * vBright, alpha);
  }
`,d3=`
  uniform float uDpr;
  uniform float uOn;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = 240.0 * uDpr * uOn / -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`,p3=`
  uniform float uOn;

  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float core = 1.0 - smoothstep(0.08, 0.14, r);
    float glow = exp(-4.0 * r) * 0.45 + exp(-12.0 * r) * 0.7;
    float a = (core + glow) * uOn;
    gl_FragColor = vec4(vec3(1.0), a);
  }
`,m3=`
  uniform float uTime;
  uniform float uDpr;
  uniform float uOn;

  attribute float aRand;

  varying float vBright;

  void main() {
    vec3 pos = position;
    pos.y = mod(pos.y + 6.0 + uTime * (0.03 + aRand * 0.05), 12.0) - 6.0;
    pos.x += sin(uTime * 0.2 + aRand * 40.0) * 0.15;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = 22.0 * uDpr * (0.5 + aRand) / -mvPos.z;
    vBright = (0.1 + aRand * 0.18) * uOn;
    gl_Position = projectionMatrix * mvPos;
  }
`,g3=`
  uniform vec3 uInk;

  varying float vBright;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float r2 = dot(uv, uv);
    if (r2 > 0.25) discard;
    float alpha = exp(-16.0 * r2);
    gl_FragColor = vec4(uInk * vBright, alpha);
  }
`;class _3{constructor(t){de(this,"renderer");de(this,"scene");de(this,"camera");de(this,"bustUniforms");de(this,"lightUniforms");de(this,"dustUniforms");de(this,"lightGeometry");de(this,"dustGeometry");de(this,"bustGeometry");de(this,"bustMaterial");de(this,"lightMaterial");de(this,"dustMaterial");de(this,"minNonBustX");de(this,"maxNonBustX");de(this,"reducedMotion");de(this,"onReady");de(this,"readyFired",!1);de(this,"rafId",0);de(this,"startTime",0);de(this,"lastTime",0);de(this,"pointerActive",!1);de(this,"isTouch",!1);de(this,"lastTouchTime",-1/0);de(this,"ndc",new he);de(this,"raycaster",new S2);de(this,"lightPlane",new As(new Q(0,0,1),-2.6));de(this,"targetLight",new Q(-1.4,1.2,1.6));de(this,"currentLight",new Q(-1.4,1.2,1.6));de(this,"targetHead",new he(0,0));de(this,"currentHead",new he(0,0));de(this,"swapTarget",0);de(this,"swapStartTime",-1/0);de(this,"swapDuration",1.6);de(this,"container");de(this,"handleResize",()=>{const t=this.container.clientWidth||window.innerWidth,i=this.container.clientHeight||window.innerHeight,s=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(s),this.renderer.setSize(t,i,!1);const o=t/Math.max(1,i),u=Math.tan(15*Math.PI/180),f=Math.max(2.35/u,1.7/(u*o));this.camera.aspect=o,this.camera.position.set(0,-.15,f),this.camera.lookAt(0,-.15,0),this.camera.updateProjectionMatrix();const d=2*f*u/Math.max(1,i);this.bustUniforms.uRingCenter.value.set(0,-.15,0),this.bustUniforms.uRingRadius.value=92*d,this.bustUniforms.uSize.value=26*s,this.lightUniforms.uDpr.value=s,this.dustUniforms.uDpr.value=s});de(this,"handlePointerMove",t=>{this.updatePointer(t)});de(this,"handlePointerDown",t=>{this.updatePointer(t)});de(this,"handlePointerLeave",()=>{this.pointerActive=!1});de(this,"tick",()=>{this.rafId=requestAnimationFrame(this.tick);const t=performance.now()/1e3,i=Math.min(.05,Math.max(0,t-this.lastTime));this.lastTime=t;const s=t-this.startTime;if(this.reducedMotion)this.bustUniforms.uAssemble.value=1,this.bustUniforms.uTime.value=0,this.bustUniforms.uShine.value=99,this.bustUniforms.uGlint.value=-9,this.lightUniforms.uOn.value=1,this.dustUniforms.uOn.value=1,this.dustUniforms.uTime.value=0,this.pointerActive&&(this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.lightPlane,this.currentLight)),this.bustUniforms.uHead.value.set(0,0),this.bustUniforms.uSwap.value=this.swapTarget,this.bustUniforms.uSwapBand.value=99;else{this.bustUniforms.uTime.value=s,this.dustUniforms.uTime.value=s;const u=Math.min(1,s/2.6);this.bustUniforms.uAssemble.value=u,!this.readyFired&&u>.55&&(this.readyFired=!0,this.onReady());const f=Math.min(1,1.6*u);if(this.lightUniforms.uOn.value+=(f-this.lightUniforms.uOn.value)*(1-Math.exp(-i*4)),this.dustUniforms.uOn.value+=(1-this.dustUniforms.uOn.value)*(1-Math.exp(-i*.8)),s>=2.34&&s<=4.54){const _=(s-2.34)/2.2,g=1-(1-_)*(1-_);this.bustUniforms.uShine.value=2.8-g*7.4}else this.bustUniforms.uShine.value=99;if(s>=4.6){const _=(s-4.6)%4.2;if(_<=.9){const g=_/.9,v=this.minNonBustX-.15,S=this.maxNonBustX+.15;this.bustUniforms.uGlint.value=v+(S-v)*g}else this.bustUniforms.uGlint.value=-9}else this.bustUniforms.uGlint.value=-9;const d=this.isTouch&&t-this.lastTouchTime>1.5;if(this.pointerActive&&!d){this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.lightPlane,this.targetLight),this.targetHead.set(.5*this.ndc.x,.18*this.ndc.y);const _=1-Math.exp(-i*5),g=1-Math.exp(-i*3);this.currentLight.lerp(this.targetLight,_),this.currentHead.lerp(this.targetHead,g)}else{this.targetLight.set(1.9*Math.sin(.45*s),.5+.8*Math.cos(.33*s),2.6),this.targetHead.set(.35*Math.sin(.45*s),.12*Math.cos(.33*s));const _=1-Math.exp(-i*1.5);this.currentLight.lerp(this.targetLight,_),this.currentHead.lerp(this.targetHead,_)}const p=1-Math.exp(-i*3.5);this.bustUniforms.uSwap.value+=(this.swapTarget-this.bustUniforms.uSwap.value)*p;const m=s-this.swapStartTime;if(m>=0&&m<=this.swapDuration){const _=m/this.swapDuration,g=1-(1-_)*(1-_);this.bustUniforms.uSwapBand.value=2.2-g*4.4}else this.bustUniforms.uSwapBand.value=99;this.bustUniforms.uHead.value.set(this.currentHead.x,-this.currentHead.y)}const o=this.lightGeometry.getAttribute("position");o.setXYZ(0,this.currentLight.x,this.currentLight.y,this.currentLight.z),o.needsUpdate=!0,this.renderer.render(this.scene,this.camera)});this.container=t.container,this.bustGeometry=t.data.geometry,this.minNonBustX=t.data.minNonBustX,this.maxNonBustX=t.data.maxNonBustX,this.reducedMotion=t.reducedMotion,this.onReady=t.onReady;const i=Math.min(window.devicePixelRatio||1,2);this.renderer=new IC({antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(i),this.renderer.setClearColor(987405,1),this.container.appendChild(this.renderer.domElement),this.scene=new PC,this.camera=new Yn(30,1,.1,100);const s=new ie("#c9d4b8"),o=new ie("#7fa8a3"),u=new ie("#f0e5c8");this.bustUniforms={uTime:{value:0},uAssemble:{value:this.reducedMotion?1:0},uSize:{value:26*i},uGlint:{value:-9},uShine:{value:99},uSwap:{value:0},uSwapBand:{value:99},uHead:{value:new he(0,0)},uLight:{value:this.currentLight},uRingCenter:{value:new Q(0,-.15,0)},uRingRadius:{value:.5},uInk:{value:s},uBlue:{value:o},uCream:{value:u}},this.bustMaterial=new qi({uniforms:this.bustUniforms,vertexShader:f3,fragmentShader:h3,transparent:!0,depthWrite:!1,blending:kl});const f=new lf(this.bustGeometry,this.bustMaterial);f.frustumCulled=!1,this.scene.add(f),this.lightGeometry=new vi,this.lightGeometry.setAttribute("position",new tn(new Float32Array([0,0,0]),3)),this.lightUniforms={uDpr:{value:i},uOn:{value:this.reducedMotion?1:0}},this.lightMaterial=new qi({uniforms:this.lightUniforms,vertexShader:d3,fragmentShader:p3,transparent:!0,depthWrite:!1,blending:kl});const d=new lf(this.lightGeometry,this.lightMaterial);d.frustumCulled=!1,this.scene.add(d);const p=900,m=new Float32Array(p*3),_=new Float32Array(p);for(let S=0;S<p;S++)m[S*3]=Math.random()*18-9,m[S*3+1]=Math.random()*12-6,m[S*3+2]=Math.random()*8-6,_[S]=Math.random();this.dustGeometry=new vi,this.dustGeometry.setAttribute("position",new tn(m,3)),this.dustGeometry.setAttribute("aRand",new tn(_,1)),this.dustUniforms={uTime:{value:0},uDpr:{value:i},uOn:{value:this.reducedMotion?1:0},uInk:{value:s}},this.dustMaterial=new qi({uniforms:this.dustUniforms,vertexShader:m3,fragmentShader:g3,transparent:!0,depthWrite:!1,blending:kl});const g=new lf(this.dustGeometry,this.dustMaterial);g.frustumCulled=!1,this.scene.add(g),this.handleResize(),window.addEventListener("resize",this.handleResize),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointerleave",this.handlePointerLeave),document.addEventListener("mouseleave",this.handlePointerLeave);const v=performance.now()/1e3;this.startTime=v,this.lastTime=v,this.reducedMotion&&(this.readyFired=!0,this.onReady()),this.rafId=requestAnimationFrame(this.tick)}triggerSwap(){this.swapTarget=this.swapTarget===0?1:0,this.reducedMotion?(this.bustUniforms.uSwap.value=this.swapTarget,this.bustUniforms.uSwapBand.value=99):this.swapStartTime=performance.now()/1e3-this.startTime}updatePointer(t){const i=this.container.getBoundingClientRect(),s=(t.clientX-i.left)/Math.max(1,i.width)*2-1,o=-((t.clientY-i.top)/Math.max(1,i.height)*2-1);this.ndc.set(s,o),this.pointerActive=!0,this.isTouch=t.pointerType==="touch",this.isTouch&&(this.lastTouchTime=performance.now()/1e3)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointerleave",this.handlePointerLeave),document.removeEventListener("mouseleave",this.handlePointerLeave),this.bustGeometry.dispose(),this.lightGeometry.dispose(),this.dustGeometry.dispose(),this.bustMaterial.dispose(),this.lightMaterial.dispose(),this.dustMaterial.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement)}}const Np=96,Bx=92;function v3(){const l=Ia.useRef(null),t=Ia.useRef(null),[i,s]=Ia.useState("loading"),[o,u]=Ia.useState(0),[f,d]=Ia.useState(!1),[p,m]=Ia.useState(!1),_=Ia.useMemo(()=>{const T=[];for(let M=0;M<Np;M++){const y=M/Np*Math.PI*2-Math.PI/2;T.push({cx:Number((Bx*Math.cos(y)).toFixed(2)),cy:Number((Bx*Math.sin(y)).toFixed(2))})}return T},[]);Ia.useEffect(()=>{const T=l.current;if(!T)return;const M=new AbortController;let y=null,U=!1;const O=window.matchMedia("(prefers-reduced-motion: reduce)").matches;async function C(){try{const F=await s3(a3,L=>{U||u(L)},M.signal);if(U)return;const B=await c3(F);if(U){B.geometry.dispose();return}if(u(1),O||await new Promise(L=>setTimeout(L,380)),U||!T){B.geometry.dispose();return}y=new _3({container:T,data:B,reducedMotion:O,onReady:()=>{U||s("ready")}}),t.current=y}catch(F){if(U||F instanceof DOMException&&F.name==="AbortError")return;console.error(F),d(!0)}}return C(),()=>{U=!0,M.abort(),t.current=null,y==null||y.dispose()}},[]);const g=()=>{var T;i==="ready"&&((T=t.current)==null||T.triggerSwap(),m(M=>!M))},v=Math.round(o*100),S=f?"Could not load":String(v).padStart(3,"0"),E=f?"Refresh to try again":"66,000 dots";return ni.jsxs("main",{className:"page","data-phase":i,children:[ni.jsx("div",{ref:l,className:"stage","aria-hidden":"true",onClick:g}),ni.jsxs("div",{className:"loader",role:"progressbar","aria-label":"Loading the dots","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":v,children:[ni.jsx("svg",{className:"ring",viewBox:"-110 -110 220 220","aria-hidden":"true",children:_.map((T,M)=>{const y=M/Np<o;return ni.jsx("circle",{cx:T.cx,cy:T.cy,r:y?2.2:1.6,"data-on":y?"":void 0},M)})}),ni.jsx("span",{className:"counter","data-error":f?"":void 0,children:S}),ni.jsx("span",{className:"label",children:E})]}),ni.jsx("a",{className:"logo",href:"./",children:"FaceSwap."}),ni.jsx("h1",{className:"name",children:"Face Swap AI"}),ni.jsx("p",{className:"tagline",children:"Real-time neural identity transfer"}),ni.jsx("p",{className:"hint",children:"Move the light · Click to swap"}),ni.jsx("button",{type:"button",className:"pill",onClick:g,"aria-pressed":p,children:p?"Restore identity →":"Swap identity →"})]})}gT.createRoot(document.getElementById("root")).render(ni.jsx(Ia.StrictMode,{children:ni.jsx(v3,{})}));
