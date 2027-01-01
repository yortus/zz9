import{o as e}from"./view-tick-api-DRI3Vt82.js";import"./input-aQscF3Cp.js";import{d as t,l as n,t as r}from"./jsx-runtime-Berjaf8F.js";import"./index-DGE68mbl.js";var i=`mvt-perfmon`;function a(e){if(e.getElementById(o)!==null)return;let t=e.createElement(`style`);t.id=o,t.textContent=s,e.head.append(t)}var o=`mvt-perfmon-styles`,s=`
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
`;function c(r){a(document);let o=r.unmeasured??p,{frameBudgetMs:s}=r,c=document.createElement(`div`);c.className=i,c.setAttribute(`role`,`group`),c.setAttribute(`aria-label`,`Performance`);let l=!1,u=!1,d=document.createElement(`button`);d.type=`button`,d.className=`${i}-info-button`,d.textContent=`i`,d.title=`What these mean`,d.setAttribute(`aria-label`,`What these mean`),d.addEventListener(`click`,()=>{l=!l,u=l});let{panel:f,closeButton:m}=C(r.infoNote);m.addEventListener(`click`,()=>{l=!1,d.focus()});let y=document.createElement(`div`);y.className=`${i}-rows`;let b=[],{title:x}=r;for(let e of n){e===`cpuMs`&&y.append(g(x===void 0?d:void 0));let t=h(e);b.push(t),y.append(t.label,t.value,t.graph)}x!==void 0&&(c.classList.add(`${i}-has-title`),c.append(_(x,d))),c.append(y,f),c.addEventListener(`keydown`,e=>{e.key===`Escape`&&l&&(e.preventDefault(),l=!1,d.focus())});let S=-1,w,T=t(void 0),E=T;return e(c,D),c;function D(){d.setAttribute(`aria-expanded`,l?`true`:`false`),f.hidden=!l,u&&(u=!1,m.focus());let e=O(typeof o==`function`?o():o),n=r.metrics(),i=n?.sampleCount??-1,a=i!==S||n!==w;a&&s===void 0&&(T=t(n));let c=s===void 0?T:typeof s==`function`?s():s;if(e||a||c!==E){S=i,w=n,E=c;for(let e=0;e<b.length;e++)v(b[e],n,c)}}function O(e){let t=!1;for(let n=0;n<b.length;n++){let r=b[n],i=!e.includes(r.kind);i!==r.isMeasured&&(r.isMeasured=i,t=!0)}return t}}var l=`http://www.w3.org/2000/svg`,u=12,d=`--`,f=`n/a`,p=[],m={fps:`FPS`,missedShare:`Missed`,cpuMs:`CPU`,gpuMs:`GPU`,reads:`Reads`,methodCalls:`Methods`,methodListRebuilds:`Rebuilds`,rebuildNodeVisits:`Visits`};function h(e){let t=document.createElement(`span`);t.className=`${i}-label`,t.textContent=m[e];let n=document.createElement(`span`);n.className=`${i}-value`,n.textContent=d;let r=document.createElementNS(l,`svg`);r.setAttribute(`class`,`${i}-graph`),r.setAttribute(`preserveAspectRatio`,`none`),r.setAttribute(`aria-hidden`,`true`);let a=document.createElementNS(l,`path`);a.setAttribute(`class`,`${i}-budget`);let o=document.createElementNS(l,`path`);r.append(a,o);for(let i of[t,n,r])i.style.setProperty(`--mvt-perfmon-row`,`var(--mvt-perfmon-${e})`);return{kind:e,isMeasured:!0,label:t,value:n,graph:r,bars:o,budget:a}}function g(e){let t=document.createElement(`div`);t.className=`${i}-caption`;let n=document.createElement(`span`);n.textContent=`per frame`;let r=document.createElement(`span`);return r.className=`${i}-rule`,t.append(n,r),e!==void 0&&t.append(e),t}function _(e,t){let n=document.createElement(`div`);n.className=`${i}-titlebar`;let r=document.createElement(`span`);return r.className=`${i}-titlebar-title`,r.textContent=e,n.append(r,t),n}function v(e,t,n){let r=t===void 0?d:e.isMeasured?y(e.kind,t):f;e.value.textContent=r;let a=r===f;e.label.classList.toggle(`${i}-dim`,a),e.value.classList.toggle(`${i}-dim`,a),x(e,e.isMeasured?t:void 0,n)}function y(e,t){if(e===`fps`)return String(Math.round(t.fps));if(e===`missedShare`)return`${Math.round(t.missedShare*100)}%`;if(e===`cpuMs`||e===`gpuMs`){let n=t[e];return n===void 0?f:n<99.95?`${n.toFixed(1)} ms`:`${Math.round(n)} ms`}return b(t[e])}function b(e){return e<999.5?String(Math.round(e)):e<9950?`${(e/1e3).toFixed(1)}K`:e<999500?`${Math.round(e/1e3)}K`:e<995e4?`${(e/1e6).toFixed(1)}M`:`${Math.round(e/1e6)}M`}function x(e,t,n){let r=t?.historyLength??1;if(e.graph.setAttribute(`viewBox`,`0 0 ${r} ${u}`),t===void 0){e.bars.setAttribute(`d`,``),e.budget.setAttribute(`d`,``);return}let{kind:i}=e,a=i===`cpuMs`||i===`gpuMs`,o=i===`fps`?1e3/n:i===`missedShare`?1:a?n:0;for(let e=0;e<r;e++){let n=t.historyAt(i,e);n>o&&(o=n)}let s=``;for(let e=0;e<r;e++){let n=t.historyAt(i,e);if(!(n>0))continue;let r=Math.max(.5,n/o*u);s+=`M${e} ${u}V${u-r}h1V${u}z`}e.bars.setAttribute(`d`,s);let c=u-n/o*u;e.budget.setAttribute(`d`,a?`M0 ${c}H${r}`:``)}var S={fps:`How many frames are drawn each second.`,missedShare:`How many of the frames the display could have shown were missed, even though the main thread had time to spare. Your code didn't hold them up, so look at what you're asking the browser to draw. Another busy app can do this too.`,cpuMs:`Milliseconds of main-thread work, from the start of the frame to the end of its drawing calls. Those calls often only record what to draw, and the browser does the drawing later, which isn't counted here. So a low number doesn't rule out slow drawing. The faint line in its graph marks all the time a frame has at the display's frame rate: 16.7 ms at 60 FPS, or 8.3 ms at 120.`,gpuMs:`Milliseconds of work on the graphics card. It can be too high, because some drivers count time spent waiting.`,reads:`Values the views read from their bindings. Only views written in JSX, and views that report their reads with addReads, are counted.`,methodCalls:`Update and refresh methods called.`,methodListRebuilds:`Lists of methods rebuilt as views came and went. It stays at 0 while nothing is added or removed.`,rebuildNodeVisits:`Views visited to make those rebuilds.`};function C(e){let t=document.createElement(`div`);t.className=`${i}-info`,t.hidden=!0,t.setAttribute(`role`,`region`),t.setAttribute(`aria-label`,`What these mean`);let r=document.createElement(`div`);r.className=`${i}-info-head`;let a=document.createElement(`span`);a.className=`${i}-info-title`,a.textContent=`What these mean`;let o=document.createElement(`button`);o.type=`button`,o.className=`${i}-info-close`,o.textContent=`×`,o.title=`Close`,o.setAttribute(`aria-label`,`Close`),r.append(a,o);let s=document.createElement(`div`);s.className=`${i}-info-body`;let c=(e,t)=>{let n=document.createElement(`p`);n.textContent=e,t!==void 0&&(n.className=t),s.append(n)};e!==void 0&&c(e),c(`These are updated a few times a second. Each graph shows the last few seconds.`);for(let e of n){e===`cpuMs`&&c(`The rest are for each frame. CPU and GPU are averages, and the counts come from one frame in each update.`,`${i}-info-heading`);let t=document.createElement(`p`),n=document.createElement(`b`);n.textContent=`${m[e]}: `,n.style.color=`var(--mvt-perfmon-${e})`,t.append(n,S[e]),s.append(t)}return c(`n/a means it isn't measured here.`,`${i}-info-heading`),t.append(r,s),{panel:t,closeButton:o}}function w(e){let{element:t,isPressFollowed:n,onPressed:r,onMoved:i,onReleased:a,onCancelled:o}=e,s,c=0,l=0;return t.addEventListener(`pointerdown`,u),t.addEventListener(`pointermove`,d),t.addEventListener(`pointerup`,f),t.addEventListener(`lostpointercapture`,p),t.addEventListener(`pointercancel`,m),()=>{t.removeEventListener(`pointerdown`,u),t.removeEventListener(`pointermove`,d),t.removeEventListener(`pointerup`,f),t.removeEventListener(`lostpointercapture`,p),t.removeEventListener(`pointercancel`,m),s=void 0};function u(e){s===void 0&&(e.pointerType!==`mouse`||e.button===0)&&(n===void 0||n(e))&&(e.preventDefault(),s=e.pointerId,c=e.clientX,l=e.clientY,h(e.pointerId),r?.(c,l))}function d(e){e.pointerId===s&&(c=e.clientX,l=e.clientY,i?.(c,l))}function f(e){e.pointerId===s&&(s=void 0,a?.(e.clientX,e.clientY))}function p(e){e.pointerId===s&&(s=void 0,a?.(c,l))}function m(e){e.pointerId===s&&(s=void 0,o===void 0?a?.(c,l):o())}function h(e){try{t.setPointerCapture(e)}catch{}}}function T(e){let t,n=0,i,a,o,s=0,l=!1,u;window.addEventListener(`resize`,m);let d=c({metrics:e.metrics,unmeasured:e.unmeasured,title:`Performance`,infoNote:e.infoNote});return r(`div`,{class:`perfmon-float`,visible:e.isOpen,ref:p,onRefresh:f,onDestroyed:()=>{window.removeEventListener(`resize`,m),u?.()},children:d});function f(e){let r=i!==void 0;r!==l&&(l=r,e.classList.toggle(`is-dragging`,r)),!(t===void 0||t===o&&n===s)&&(o===void 0&&e.classList.add(`is-moved`),o=t,s=n,e.style.left=`${t}px`,e.style.top=`${n}px`)}function p(e){a=e,u=w({element:e,isPressFollowed:E,onPressed:(t,n)=>{let{left:r,top:a}=O(e);i={startX:t,startY:n,fromX:r,fromY:a}},onMoved:(e,r)=>{i!==void 0&&(t=i.fromX+e-i.startX,n=i.fromY+r-i.startY,m())},onReleased:()=>{i=void 0}})}function m(){if(a===void 0||t===void 0||!e.isOpen())return;let r=a.getBoundingClientRect(),i=O(a),o=t-i.left,s=n-i.top,c=document.documentElement;t+=D(r.left+o,r.right+o,0,c.clientWidth),n+=D(r.top+s,r.bottom+s,e.minTop?.()??0,c.clientHeight)}}function E(e){return e.target instanceof Element&&e.target.closest(`button`)===null&&e.target.closest(`.mvt-perfmon-info-body`)===null}function D(e,t,n,r){return t>r?Math.max(r-t,n-e):e<n?n-e:0}function O(e){let t=getComputedStyle(e);return{left:parseFloat(t.left),top:parseFloat(t.top)}}export{T as PerfmonFloatView};