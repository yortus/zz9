import{d as e}from"./view-tick-api-DAlrDFkv.js";import{t}from"./estimate-frame-budget-ms-BsMStc77.js";import{t as n}from"./performance-history-BH5cRDsL.js";import"./element-mixin-BrzGn-nE.js";var r=`mvt-perfmon`;function i(e){if(e.getElementById(a)!==null)return;let t=e.createElement(`style`);t.id=a,t.textContent=o,e.head.append(t)}var a=`mvt-perfmon-styles`,o=`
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
`;function s(a){i(document);let o=a.unmeasured??f,{frameBudgetMs:s}=a,c=document.createElement(`div`);c.className=r,c.setAttribute(`role`,`group`),c.setAttribute(`aria-label`,`Performance`);let l=!1,u=!1,d=document.createElement(`button`);d.type=`button`,d.className=`${r}-info-button`,d.textContent=`i`,d.title=`What these mean`,d.setAttribute(`aria-label`,`What these mean`),d.addEventListener(`click`,()=>{l=!l,u=l});let{panel:p,closeButton:v}=S(a.infoNote);v.addEventListener(`click`,()=>{l=!1,d.focus()});let y=document.createElement(`div`);y.className=`${r}-rows`;let b=[],{title:x}=a;for(let e of n){e===`cpuMs`&&y.append(h(x===void 0?d:void 0));let t=m(e);b.push(t),y.append(t.label,t.value,t.graph)}x!==void 0&&(c.classList.add(`${r}-has-title`),c.append(g(x,d))),c.append(y,p),c.addEventListener(`keydown`,e=>{e.key===`Escape`&&l&&(e.preventDefault(),l=!1,d.focus())});let C=-1,w,T=t(void 0),E=T;return e(c,D),c;function D(){d.setAttribute(`aria-expanded`,l?`true`:`false`),p.hidden=!l,u&&(u=!1,v.focus());let e=O(typeof o==`function`?o():o),n=a.metrics(),r=n?.sampleCount??-1,i=r!==C||n!==w;i&&s===void 0&&(T=t(n));let c=s===void 0?T:typeof s==`function`?s():s;if(e||i||c!==E){C=r,w=n,E=c;for(let e=0;e<b.length;e++)_(b[e],n,c)}}function O(e){let t=!1;for(let n=0;n<b.length;n++){let r=b[n],i=!e.includes(r.kind);i!==r.isMeasured&&(r.isMeasured=i,t=!0)}return t}}var c=`http://www.w3.org/2000/svg`,l=12,u=`--`,d=`n/a`,f=[],p={fps:`FPS`,missedShare:`Missed`,cpuMs:`CPU`,gpuMs:`GPU`,reads:`Reads`,methodCalls:`Methods`,methodListRebuilds:`Rebuilds`,rebuildNodeVisits:`Visits`};function m(e){let t=document.createElement(`span`);t.className=`${r}-label`,t.textContent=p[e];let n=document.createElement(`span`);n.className=`${r}-value`,n.textContent=u;let i=document.createElementNS(c,`svg`);i.setAttribute(`class`,`${r}-graph`),i.setAttribute(`preserveAspectRatio`,`none`),i.setAttribute(`aria-hidden`,`true`);let a=document.createElementNS(c,`path`);a.setAttribute(`class`,`${r}-budget`);let o=document.createElementNS(c,`path`);i.append(a,o);for(let r of[t,n,i])r.style.setProperty(`--mvt-perfmon-row`,`var(--mvt-perfmon-${e})`);return{kind:e,isMeasured:!0,label:t,value:n,graph:i,bars:o,budget:a}}function h(e){let t=document.createElement(`div`);t.className=`${r}-caption`;let n=document.createElement(`span`);n.textContent=`per frame`;let i=document.createElement(`span`);return i.className=`${r}-rule`,t.append(n,i),e!==void 0&&t.append(e),t}function g(e,t){let n=document.createElement(`div`);n.className=`${r}-titlebar`;let i=document.createElement(`span`);return i.className=`${r}-titlebar-title`,i.textContent=e,n.append(i,t),n}function _(e,t,n){let i=t===void 0?u:e.isMeasured?v(e.kind,t):d;e.value.textContent=i;let a=i===d;e.label.classList.toggle(`${r}-dim`,a),e.value.classList.toggle(`${r}-dim`,a),b(e,e.isMeasured?t:void 0,n)}function v(e,t){if(e===`fps`)return String(Math.round(t.fps));if(e===`missedShare`)return`${Math.round(t.missedShare*100)}%`;if(e===`cpuMs`||e===`gpuMs`){let n=t[e];return n===void 0?d:n<99.95?`${n.toFixed(1)} ms`:`${Math.round(n)} ms`}return y(t[e])}function y(e){return e<999.5?String(Math.round(e)):e<9950?`${(e/1e3).toFixed(1)}K`:e<999500?`${Math.round(e/1e3)}K`:e<995e4?`${(e/1e6).toFixed(1)}M`:`${Math.round(e/1e6)}M`}function b(e,t,n){let r=t?.historyLength??1;if(e.graph.setAttribute(`viewBox`,`0 0 ${r} ${l}`),t===void 0){e.bars.setAttribute(`d`,``),e.budget.setAttribute(`d`,``);return}let{kind:i}=e,a=i===`cpuMs`||i===`gpuMs`,o=i===`fps`?1e3/n:i===`missedShare`?1:a?n:0;for(let e=0;e<r;e++){let n=t.historyAt(i,e);n>o&&(o=n)}let s=``;for(let e=0;e<r;e++){let n=t.historyAt(i,e);if(!(n>0))continue;let r=Math.max(.5,n/o*l);s+=`M${e} ${l}V${l-r}h1V${l}z`}e.bars.setAttribute(`d`,s);let c=l-n/o*l;e.budget.setAttribute(`d`,a?`M0 ${c}H${r}`:``)}var x={fps:`How many frames are drawn each second.`,missedShare:`How many of the frames the display could have shown were missed, even though the main thread had time to spare. Your code didn't hold them up, so look at what you're asking the browser to draw. Another busy app can do this too.`,cpuMs:`Milliseconds of main-thread work, from the start of the frame to the end of its drawing calls. Those calls often only record what to draw, and the browser does the drawing later, which isn't counted here. So a low number doesn't rule out slow drawing. The faint line in its graph marks all the time a frame has at the display's frame rate: 16.7 ms at 60 FPS, or 8.3 ms at 120.`,gpuMs:`Milliseconds of work on the graphics card. It can be too high, because some drivers count time spent waiting.`,reads:`Values the views read from their bindings. Only views written in JSX, and views that report their reads with addReads, are counted.`,methodCalls:`Update and refresh methods called.`,methodListRebuilds:`Lists of methods rebuilt as views came and went. It stays at 0 while nothing is added or removed.`,rebuildNodeVisits:`Views visited to make those rebuilds.`};function S(e){let t=document.createElement(`div`);t.className=`${r}-info`,t.hidden=!0,t.setAttribute(`role`,`region`),t.setAttribute(`aria-label`,`What these mean`);let i=document.createElement(`div`);i.className=`${r}-info-head`;let a=document.createElement(`span`);a.className=`${r}-info-title`,a.textContent=`What these mean`;let o=document.createElement(`button`);o.type=`button`,o.className=`${r}-info-close`,o.textContent=`×`,o.title=`Close`,o.setAttribute(`aria-label`,`Close`),i.append(a,o);let s=document.createElement(`div`);s.className=`${r}-info-body`;let c=(e,t)=>{let n=document.createElement(`p`);n.textContent=e,t!==void 0&&(n.className=t),s.append(n)};e!==void 0&&c(e),c(`These are updated a few times a second. Each graph shows the last few seconds.`);for(let e of n){e===`cpuMs`&&c(`The rest are for each frame. CPU and GPU are averages, and the counts come from one frame in each update.`,`${r}-info-heading`);let t=document.createElement(`p`),n=document.createElement(`b`);n.textContent=`${p[e]}: `,n.style.color=`var(--mvt-perfmon-${e})`,t.append(n,x[e]),s.append(t)}return c(`n/a means it isn't measured here.`,`${r}-info-heading`),t.append(i,s),{panel:t,closeButton:o}}export{s as t};