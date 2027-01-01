import{s as e,u as t}from"./view-tick-api-zZyBfreQ.js";import"./src-e0U467SU.js";import"./input-Ka5tHd4L.js";import{f as n}from"./main-nmt6sceS.js";function r(e){if(e===void 0)return i;let t=0;for(let n=0;n<e.historyLength;n++){let r=e.historyAt(`fps`,n);r>t&&(t=r)}if(t===0)return i;let n=a[0];for(let e=1;e<a.length;e++)Math.abs(a[e]-t)<Math.abs(n-t)&&(n=a[e]);return 1e3/n}var i=1e3/60,a=[30,48,50,60,72,75,90,100,120,144,165,175,240,360],o=[`fps`,`missedShare`,`cpuMs`,`gpuMs`,`reads`,`methodCalls`,`methodListRebuilds`,`rebuildNodeVisits`];function s(e={}){let t=e.historyLength??c,n=0,r=l,i={fps:new Float64Array(t).fill(NaN),missedShare:new Float64Array(t).fill(NaN),cpuMs:new Float64Array(t).fill(NaN),gpuMs:new Float64Array(t).fill(NaN),reads:new Float64Array(t).fill(NaN),methodCalls:new Float64Array(t).fill(NaN),methodListRebuilds:new Float64Array(t).fill(NaN),rebuildNodeVisits:new Float64Array(t).fill(NaN)},a=0;return{get sampleCount(){return n},get fps(){return r.fps},get missedShare(){return r.missedShare},get cpuMs(){return r.cpuMs},get gpuMs(){return r.gpuMs},get reads(){return r.reads},get methodCalls(){return r.methodCalls},get methodListRebuilds(){return r.methodListRebuilds},get rebuildNodeVisits(){return r.rebuildNodeVisits},historyLength:t,historyAt(e,n){return i[e][(a+n)%t]},add(e){r=e,i.fps[a]=e.fps,i.missedShare[a]=e.missedShare,i.cpuMs[a]=e.cpuMs,i.gpuMs[a]=e.gpuMs??NaN,i.reads[a]=e.reads,i.methodCalls[a]=e.methodCalls,i.methodListRebuilds[a]=e.methodListRebuilds,i.rebuildNodeVisits[a]=e.rebuildNodeVisits,a=(a+1)%t,n++}}}var c=60,l={fps:0,missedShare:0,cpuMs:0,gpuMs:void 0,reads:0,methodCalls:0,methodListRebuilds:0,rebuildNodeVisits:0};function u(e={}){let n=e.windowMs??d,{takeGpuMs:i}=e,a=s({historyLength:e.historyLength}),o,c=0,l={reads:0,methodCalls:0,methodListRebuilds:0,rebuildNodeVisits:0},u={...l},h=performance.now(),g=0,_=0,v=0,y=0,b=0,x=0,S=-1,C=-1,w=-1,T=1/0,E=!0,D=!1;return{get sampleCount(){return a.sampleCount},get fps(){return a.fps},get missedShare(){return a.missedShare},get cpuMs(){return a.cpuMs},get gpuMs(){return a.gpuMs},get reads(){return a.reads},get methodCalls(){return a.methodCalls},get methodListRebuilds(){return a.methodListRebuilds},get rebuildNodeVisits(){return a.rebuildNodeVisits},historyLength:a.historyLength,historyAt:a.historyAt,startFrame:O,endFrame:k,destroy(){D&&(t.isCounting=!1),D=!1}};function O(){let e=performance.now();C>=0&&A(e-C),S=e,C=e,w=-1,g++,D&&N();let t=e-h>=n;t&&P(e),(t||E)&&M(),E=!1}function k(){S<0||(w=performance.now()-S,_+=w,v++,S=-1)}function A(e){if(e>=p){b+=e;return}y++,(w<0||w>=T*f)&&(x+=Math.max(0,e/T-1))}function j(e){let t=(e-h-b)/T,n=t-y-x;return n<1?0:n/t}function M(){D=!0,m(t,u),t.isCounting=!0}function N(){D=!1,t.isCounting=!1,l.reads=t.reads-u.reads,l.methodCalls=t.methodCalls-u.methodCalls,l.methodListRebuilds=t.methodListRebuilds-u.methodListRebuilds,l.rebuildNodeVisits=t.rebuildNodeVisits-u.rebuildNodeVisits}function P(e){let t=(g-1)*1e3/(e-h),n=j(e);v>0&&(c=_/v),i!==void 0&&(o=i()??o),a.add({fps:t,missedShare:n,cpuMs:c,gpuMs:o,...l}),T=r(a),h=e,g=1,_=0,v=0,y=0,b=0,x=0}}var d=250,f=.5,p=1e3;function m(e,t){t.reads=e.reads,t.methodCalls=e.methodCalls,t.methodListRebuilds=e.methodListRebuilds,t.rebuildNodeVisits=e.rebuildNodeVisits}var h=`mvt-perfmon`;function g(e){if(e.getElementById(_)!==null)return;let t=e.createElement(`style`);t.id=_,t.textContent=v,e.head.append(t)}var _=`mvt-perfmon-styles`,v=`
.mvt-perfmon {
    --mvt-perfmon-background: rgba(0, 0, 0, 0.35);
    --mvt-perfmon-text: #c9d1d9;
    --mvt-perfmon-muted: #8b949e;
    --mvt-perfmon-fps: #7ee787;
    --mvt-perfmon-missedShare: #ff9bce;
    --mvt-perfmon-cpuMs: #79c0ff;
    --mvt-perfmon-gpuMs: #ffa657;
    --mvt-perfmon-reads: #d2a8ff;
    --mvt-perfmon-methodCalls: #f2cc60;
    --mvt-perfmon-methodListRebuilds: #ff7b72;
    --mvt-perfmon-rebuildNodeVisits: #ffa198;
    --mvt-perfmon-titlebar-height: 24px;
    container-type: inline-size;
    position: relative;
    box-sizing: border-box;
    min-width: 180px;
    padding: 6px 8px;
    border-radius: 6px;
    background: var(--mvt-perfmon-background);
    color: var(--mvt-perfmon-text);
    font: 12px/16px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
.mvt-perfmon-rows {
    display: grid;
    grid-template-columns: max-content minmax(7ch, max-content) 1fr;
    align-items: center;
    column-gap: 8px;
}
.mvt-perfmon-label, .mvt-perfmon-value {
    color: var(--mvt-perfmon-row);
    white-space: nowrap;
}
.mvt-perfmon-value {
    text-align: right;
    font-variant-numeric: tabular-nums;
}
.mvt-perfmon-dim {
    opacity: 0.4;
}
.mvt-perfmon-graph {
    display: block;
    width: 100%;
    height: 12px;
    background: color-mix(in srgb, var(--mvt-perfmon-text) 8%, transparent);
    fill: var(--mvt-perfmon-row);
}
.mvt-perfmon-budget {
    stroke: var(--mvt-perfmon-text);
    stroke-opacity: 0.35;
    stroke-width: 1px;
    vector-effect: non-scaling-stroke;
    fill: none;
}
.mvt-perfmon-caption {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--mvt-perfmon-muted);
    font-size: 10px;
    line-height: 16px;
}
.mvt-perfmon-rule {
    flex: 1;
    height: 1px;
    background: currentColor;
    opacity: 0.5;
}
.mvt-perfmon-titlebar {
    display: flex;
    align-items: center;
    gap: 8px;
    box-sizing: border-box;
    height: var(--mvt-perfmon-titlebar-height);
    margin: -6px -8px 4px;
    padding: 0 6px 0 8px;
    border-bottom: 1px solid color-mix(in srgb, var(--mvt-perfmon-text) 15%, transparent);
}
.mvt-perfmon-titlebar-title {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font: 600 12px/1 system-ui, sans-serif;
}
.mvt-perfmon-info-button {
    flex: none;
    box-sizing: border-box;
    width: 14px;
    height: 14px;
    padding: 0;
    border: 1px solid var(--mvt-perfmon-text);
    border-radius: 50%;
    background: transparent;
    color: var(--mvt-perfmon-text);
    font: italic 700 9px/12px Georgia, 'Times New Roman', serif;
    text-align: center;
    opacity: 0.65;
    cursor: pointer;
}
.mvt-perfmon-info-button:hover, .mvt-perfmon-info-button:focus-visible, .mvt-perfmon-info-button[aria-expanded="true"] {
    opacity: 1;
}
.mvt-perfmon-info {
    position: absolute;
    inset: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    border-radius: inherit;
    background: var(--mvt-perfmon-info-background, #0d1117);
    color: var(--mvt-perfmon-text);
    font: 11px/14px system-ui, sans-serif;
}
/* With a title bar, the explanation opens under it, so the bar and its (i) stay in reach */
.mvt-perfmon-has-title .mvt-perfmon-info {
    top: var(--mvt-perfmon-titlebar-height);
    border-top-left-radius: 0;
    border-top-right-radius: 0;
}
.mvt-perfmon-info-head {
    flex: none;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 4px 4px 8px;
    border-bottom: 1px solid color-mix(in srgb, var(--mvt-perfmon-text) 15%, transparent);
}
.mvt-perfmon-info-title {
    flex: 1;
    font-weight: 600;
}
.mvt-perfmon-info-close {
    flex: none;
    width: 22px;
    height: 22px;
    padding: 0;
    border: none;
    border-radius: 4px;
    background: transparent;
    color: var(--mvt-perfmon-text);
    font: 18px/22px system-ui, sans-serif;
    opacity: 0.75;
    cursor: pointer;
}
.mvt-perfmon-info-close:hover, .mvt-perfmon-info-close:focus-visible {
    opacity: 1;
    background: color-mix(in srgb, var(--mvt-perfmon-text) 12%, transparent);
}
.mvt-perfmon-info-body {
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: 6px 8px;
}
.mvt-perfmon-info[hidden] {
    display: none;
}
.mvt-perfmon-info p {
    margin: 0 0 4px;
}
.mvt-perfmon-info .mvt-perfmon-info-heading {
    margin-top: 8px;
    color: var(--mvt-perfmon-muted);
}
@container (min-width: 360px) {
    .mvt-perfmon-rows {
        font-size: 14px;
        line-height: 22px;
        column-gap: 12px;
    }
    .mvt-perfmon-graph {
        height: 18px;
    }
    .mvt-perfmon-caption {
        font-size: 12px;
        line-height: 22px;
    }
    .mvt-perfmon-titlebar-title {
        font-size: 14px;
    }
    .mvt-perfmon-info-button {
        width: 18px;
        height: 18px;
        font-size: 11px;
        line-height: 16px;
    }
    .mvt-perfmon-info {
        font-size: 13px;
        line-height: 18px;
    }
    .mvt-perfmon-info-head {
        padding: 6px 8px 6px 14px;
    }
    .mvt-perfmon-info-body {
        padding: 8px 14px;
    }
}
`;function y(t){g(document);let n=t.unmeasured??w,{frameBudgetMs:i}=t,a=document.createElement(`div`);a.className=h,a.setAttribute(`role`,`group`),a.setAttribute(`aria-label`,`Performance`);let s=!1,c=!1,l=document.createElement(`button`);l.type=`button`,l.className=`${h}-info-button`,l.textContent=`i`,l.title=`What these mean`,l.setAttribute(`aria-label`,`What these mean`),l.addEventListener(`click`,()=>{s=!s,c=s});let{panel:u,closeButton:d}=P(t.infoNote);d.addEventListener(`click`,()=>{s=!1,l.focus()});let f=document.createElement(`div`);f.className=`${h}-rows`;let p=[],{title:m}=t;for(let e of o){e===`cpuMs`&&f.append(D(m===void 0?l:void 0));let t=E(e);p.push(t),f.append(t.label,t.value,t.graph)}m!==void 0&&(a.classList.add(`${h}-has-title`),a.append(O(m,l))),a.append(f,u),a.addEventListener(`keydown`,e=>{e.key===`Escape`&&s&&(e.preventDefault(),s=!1,l.focus())});let _=-1,v,y=r(void 0),b=y;return e(a,x),a;function x(){l.setAttribute(`aria-expanded`,s?`true`:`false`),u.hidden=!s,c&&(c=!1,d.focus());let e=S(typeof n==`function`?n():n),a=t.metrics(),o=a?.sampleCount??-1,f=o!==_||a!==v;f&&i===void 0&&(y=r(a));let m=i===void 0?y:typeof i==`function`?i():i;if(e||f||m!==b){_=o,v=a,b=m;for(let e=0;e<p.length;e++)k(p[e],a,m)}}function S(e){let t=!1;for(let n=0;n<p.length;n++){let r=p[n],i=!e.includes(r.kind);i!==r.isMeasured&&(r.isMeasured=i,t=!0)}return t}}var b=`http://www.w3.org/2000/svg`,x=12,S=`--`,C=`n/a`,w=[],T={fps:`FPS`,missedShare:`Missed`,cpuMs:`CPU`,gpuMs:`GPU`,reads:`Reads`,methodCalls:`Methods`,methodListRebuilds:`Rebuilds`,rebuildNodeVisits:`Visits`};function E(e){let t=document.createElement(`span`);t.className=`${h}-label`,t.textContent=T[e];let n=document.createElement(`span`);n.className=`${h}-value`,n.textContent=S;let r=document.createElementNS(b,`svg`);r.setAttribute(`class`,`${h}-graph`),r.setAttribute(`preserveAspectRatio`,`none`),r.setAttribute(`aria-hidden`,`true`);let i=document.createElementNS(b,`path`);i.setAttribute(`class`,`${h}-budget`);let a=document.createElementNS(b,`path`);r.append(i,a);for(let i of[t,n,r])i.style.setProperty(`--mvt-perfmon-row`,`var(--mvt-perfmon-${e})`);return{kind:e,isMeasured:!0,label:t,value:n,graph:r,bars:a,budget:i}}function D(e){let t=document.createElement(`div`);t.className=`${h}-caption`;let n=document.createElement(`span`);n.textContent=`per frame`;let r=document.createElement(`span`);return r.className=`${h}-rule`,t.append(n,r),e!==void 0&&t.append(e),t}function O(e,t){let n=document.createElement(`div`);n.className=`${h}-titlebar`;let r=document.createElement(`span`);return r.className=`${h}-titlebar-title`,r.textContent=e,n.append(r,t),n}function k(e,t,n){let r=t===void 0?S:e.isMeasured?A(e.kind,t):C;e.value.textContent=r;let i=r===C;e.label.classList.toggle(`${h}-dim`,i),e.value.classList.toggle(`${h}-dim`,i),M(e,e.isMeasured?t:void 0,n)}function A(e,t){if(e===`fps`)return String(Math.round(t.fps));if(e===`missedShare`)return`${Math.round(t.missedShare*100)}%`;if(e===`cpuMs`||e===`gpuMs`){let n=t[e];return n===void 0?C:n<99.95?`${n.toFixed(1)} ms`:`${Math.round(n)} ms`}return j(t[e])}function j(e){return e<999.5?String(Math.round(e)):e<9950?`${(e/1e3).toFixed(1)}K`:e<999500?`${Math.round(e/1e3)}K`:e<995e4?`${(e/1e6).toFixed(1)}M`:`${Math.round(e/1e6)}M`}function M(e,t,n){let r=t?.historyLength??1;if(e.graph.setAttribute(`viewBox`,`0 0 ${r} ${x}`),t===void 0){e.bars.setAttribute(`d`,``),e.budget.setAttribute(`d`,``);return}let{kind:i}=e,a=i===`cpuMs`||i===`gpuMs`,o=i===`fps`?1e3/n:i===`missedShare`?1:a?n:0;for(let e=0;e<r;e++){let n=t.historyAt(i,e);n>o&&(o=n)}let s=``;for(let e=0;e<r;e++){let n=t.historyAt(i,e);if(!(n>0))continue;let r=Math.max(.5,n/o*x);s+=`M${e} ${x}V${x-r}h1V${x}z`}e.bars.setAttribute(`d`,s);let c=x-n/o*x;e.budget.setAttribute(`d`,a?`M0 ${c}H${r}`:``)}var N={fps:`How many frames are drawn each second.`,missedShare:`How many of the frames the display could have shown were missed, even though the main thread had time to spare. Your code didn't hold them up, so look at what you're asking the browser to draw. Another busy app can do this too.`,cpuMs:`Milliseconds of main-thread work, from the start of the frame to the end of its drawing calls. Those calls often only record what to draw, and the browser does the drawing later, which isn't counted here. So a low number doesn't rule out slow drawing. The faint line in its graph marks all the time a frame has at the display's frame rate: 16.7 ms at 60 FPS, or 8.3 ms at 120.`,gpuMs:`Milliseconds of work on the graphics card. It can be too high, because some drivers count time spent waiting.`,reads:`Values the views read from their bindings. Only views written in JSX, and views that report their reads with addReads, are counted.`,methodCalls:`Update and refresh methods called.`,methodListRebuilds:`Lists of methods rebuilt as views came and went. It stays at 0 while nothing is added or removed.`,rebuildNodeVisits:`Views visited to make those rebuilds.`};function P(e){let t=document.createElement(`div`);t.className=`${h}-info`,t.hidden=!0,t.setAttribute(`role`,`region`),t.setAttribute(`aria-label`,`What these mean`);let n=document.createElement(`div`);n.className=`${h}-info-head`;let r=document.createElement(`span`);r.className=`${h}-info-title`,r.textContent=`What these mean`;let i=document.createElement(`button`);i.type=`button`,i.className=`${h}-info-close`,i.textContent=`×`,i.title=`Close`,i.setAttribute(`aria-label`,`Close`),n.append(r,i);let a=document.createElement(`div`);a.className=`${h}-info-body`;let s=(e,t)=>{let n=document.createElement(`p`);n.textContent=e,t!==void 0&&(n.className=t),a.append(n)};e!==void 0&&s(e),s(`These are updated a few times a second. Each graph shows the last few seconds.`);for(let e of o){e===`cpuMs`&&s(`The rest are for each frame. CPU and GPU are averages, and the counts come from one frame in each update.`,`${h}-info-heading`);let t=document.createElement(`p`),n=document.createElement(`b`);n.textContent=`${T[e]}: `,n.style.color=`var(--mvt-perfmon-${e})`,t.append(n,N[e]),a.append(t)}return s(`n/a means it isn't measured here.`,`${h}-info-heading`),t.append(n,a),{panel:t,closeButton:i}}function F(e){let{element:t,isPressFollowed:n,onPressed:r,onMoved:i,onReleased:a,onCancelled:o}=e,s,c=0,l=0;return t.addEventListener(`pointerdown`,u),t.addEventListener(`pointermove`,d),t.addEventListener(`pointerup`,f),t.addEventListener(`lostpointercapture`,p),t.addEventListener(`pointercancel`,m),()=>{t.removeEventListener(`pointerdown`,u),t.removeEventListener(`pointermove`,d),t.removeEventListener(`pointerup`,f),t.removeEventListener(`lostpointercapture`,p),t.removeEventListener(`pointercancel`,m),s=void 0};function u(e){s===void 0&&(e.pointerType!==`mouse`||e.button===0)&&(n===void 0||n(e))&&(e.preventDefault(),s=e.pointerId,c=e.clientX,l=e.clientY,h(e.pointerId),r?.(c,l))}function d(e){e.pointerId===s&&(c=e.clientX,l=e.clientY,i?.(c,l))}function f(e){e.pointerId===s&&(s=void 0,a?.(e.clientX,e.clientY))}function p(e){e.pointerId===s&&(s=void 0,a?.(c,l))}function m(e){e.pointerId===s&&(s=void 0,o===void 0?a?.(c,l):o())}function h(e){try{t.setPointerCapture(e)}catch{}}}function I(e){let t,r=0,i,a,o,s=0,c=!1,l;window.addEventListener(`resize`,p);let u=y({metrics:e.metrics,unmeasured:e.unmeasured,title:`Performance`,infoNote:e.infoNote});return n(`div`,{class:`perfmon-float`,visible:e.isOpen,ref:f,onRefresh:d,onDestroyed:()=>{window.removeEventListener(`resize`,p),l?.()},children:u});function d(e){let n=i!==void 0;n!==c&&(c=n,e.classList.toggle(`is-dragging`,n)),!(t===void 0||t===o&&r===s)&&(o===void 0&&e.classList.add(`is-moved`),o=t,s=r,e.style.left=`${t}px`,e.style.top=`${r}px`)}function f(e){a=e,l=F({element:e,isPressFollowed:L,onPressed:(t,n)=>{let{left:r,top:a}=z(e);i={startX:t,startY:n,fromX:r,fromY:a}},onMoved:(e,n)=>{i!==void 0&&(t=i.fromX+e-i.startX,r=i.fromY+n-i.startY,p())},onReleased:()=>{i=void 0}})}function p(){if(a===void 0||t===void 0||!e.isOpen())return;let n=a.getBoundingClientRect(),i=z(a),o=t-i.left,s=r-i.top,c=document.documentElement;t+=R(n.left+o,n.right+o,0,c.clientWidth),r+=R(n.top+s,n.bottom+s,e.minTop?.()??0,c.clientHeight)}}function L(e){return e.target instanceof Element&&e.target.closest(`button`)===null&&e.target.closest(`.mvt-perfmon-info-body`)===null}function R(e,t,n,r){return t>r?Math.max(r-t,n-e):e<n?n-e:0}function z(e){let t=getComputedStyle(e);return{left:parseFloat(t.left),top:parseFloat(t.top)}}export{I as PerfmonFloatView,u as createPerformanceMeter};