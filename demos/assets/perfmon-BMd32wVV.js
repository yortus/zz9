import{d as e,s as t}from"./view-tick-api-Bx8Zd7pt.js";import"./src-BBl9E3s4.js";import{t as n}from"./jsx-runtime-CUfg_zUi.js";import{t as r}from"./listen-to-element-pointer-DTLmjB8H.js";import"./main-CC9frRMj.js";function i(e){if(e===void 0)return a;let t=0;for(let n=0;n<e.historyLength;n++){let r=e.historyAt(`fps`,n);r>t&&(t=r)}if(t===0)return a;let n=o[0];for(let e=1;e<o.length;e++)Math.abs(o[e]-t)<Math.abs(n-t)&&(n=o[e]);return 1e3/n}var a=1e3/60,o=[30,48,50,60,72,75,90,100,120,144,165,175,240,360],s=[`fps`,`missedShare`,`cpuMs`,`gpuMs`,`reads`,`methodCalls`,`methodListRebuilds`,`rebuildNodeVisits`];function c(e={}){let t=e.historyLength??l,n=0,r=u,i={fps:new Float64Array(t).fill(NaN),missedShare:new Float64Array(t).fill(NaN),cpuMs:new Float64Array(t).fill(NaN),gpuMs:new Float64Array(t).fill(NaN),reads:new Float64Array(t).fill(NaN),methodCalls:new Float64Array(t).fill(NaN),methodListRebuilds:new Float64Array(t).fill(NaN),rebuildNodeVisits:new Float64Array(t).fill(NaN)},a=0;return{get sampleCount(){return n},get fps(){return r.fps},get missedShare(){return r.missedShare},get cpuMs(){return r.cpuMs},get gpuMs(){return r.gpuMs},get reads(){return r.reads},get methodCalls(){return r.methodCalls},get methodListRebuilds(){return r.methodListRebuilds},get rebuildNodeVisits(){return r.rebuildNodeVisits},historyLength:t,historyAt(e,n){return i[e][(a+n)%t]},add(e){r=e,i.fps[a]=e.fps,i.missedShare[a]=e.missedShare,i.cpuMs[a]=e.cpuMs,i.gpuMs[a]=e.gpuMs??NaN,i.reads[a]=e.reads,i.methodCalls[a]=e.methodCalls,i.methodListRebuilds[a]=e.methodListRebuilds,i.rebuildNodeVisits[a]=e.rebuildNodeVisits,a=(a+1)%t,n++}}}var l=60,u={fps:0,missedShare:0,cpuMs:0,gpuMs:void 0,reads:0,methodCalls:0,methodListRebuilds:0,rebuildNodeVisits:0};function d(t={}){let n=t.windowMs??f,{takeGpuMs:r}=t,a=c({historyLength:t.historyLength}),o,s=0,l={reads:0,methodCalls:0,methodListRebuilds:0,rebuildNodeVisits:0},u={...l},d=performance.now(),g=0,_=0,v=0,y=0,b=0,x=0,S=-1,C=-1,w=-1,T=1/0,E=!0,D=!1;return{get sampleCount(){return a.sampleCount},get fps(){return a.fps},get missedShare(){return a.missedShare},get cpuMs(){return a.cpuMs},get gpuMs(){return a.gpuMs},get reads(){return a.reads},get methodCalls(){return a.methodCalls},get methodListRebuilds(){return a.methodListRebuilds},get rebuildNodeVisits(){return a.rebuildNodeVisits},historyLength:a.historyLength,historyAt:a.historyAt,startFrame:O,endFrame:k,destroy(){D&&(e.isCounting=!1),D=!1}};function O(){let e=performance.now();C>=0&&A(e-C),S=e,C=e,w=-1,g++,D&&N();let t=e-d>=n;t&&P(e),(t||E)&&M(),E=!1}function k(){S<0||(w=performance.now()-S,_+=w,v++,S=-1)}function A(e){if(e>=m){b+=e;return}y++,(w<0||w>=T*p)&&(x+=Math.max(0,e/T-1))}function j(e){let t=(e-d-b)/T,n=t-y-x;return n<1?0:n/t}function M(){D=!0,h(e,u),e.isCounting=!0}function N(){D=!1,e.isCounting=!1,l.reads=e.reads-u.reads,l.methodCalls=e.methodCalls-u.methodCalls,l.methodListRebuilds=e.methodListRebuilds-u.methodListRebuilds,l.rebuildNodeVisits=e.rebuildNodeVisits-u.rebuildNodeVisits}function P(e){let t=(g-1)*1e3/(e-d),n=j(e);v>0&&(s=_/v),r!==void 0&&(o=r()??o),a.add({fps:t,missedShare:n,cpuMs:s,gpuMs:o,...l}),T=i(a),d=e,g=1,_=0,v=0,y=0,b=0,x=0}}var f=250,p=.5,m=1e3;function h(e,t){t.reads=e.reads,t.methodCalls=e.methodCalls,t.methodListRebuilds=e.methodListRebuilds,t.rebuildNodeVisits=e.rebuildNodeVisits}var g=`mvt-perfmon`;function _(e){if(e.getElementById(v)!==null)return;let t=e.createElement(`style`);t.id=v,t.textContent=y,e.head.append(t)}var v=`mvt-perfmon-styles`,y=`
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
`;function b(e){_(document);let n=e.unmeasured??T,{frameBudgetMs:r}=e,a=document.createElement(`div`);a.className=g,a.setAttribute(`role`,`group`),a.setAttribute(`aria-label`,`Performance`);let o=!1,c=!1,l=document.createElement(`button`);l.type=`button`,l.className=`${g}-info-button`,l.textContent=`i`,l.title=`What these mean`,l.setAttribute(`aria-label`,`What these mean`),l.addEventListener(`click`,()=>{o=!o,c=o});let{panel:u,closeButton:d}=F(e.infoNote);d.addEventListener(`click`,()=>{o=!1,l.focus()});let f=document.createElement(`div`);f.className=`${g}-rows`;let p=[],{title:m}=e;for(let e of s){e===`cpuMs`&&f.append(O(m===void 0?l:void 0));let t=D(e);p.push(t),f.append(t.label,t.value,t.graph)}m!==void 0&&(a.classList.add(`${g}-has-title`),a.append(k(m,l))),a.append(f,u),a.addEventListener(`keydown`,e=>{e.key===`Escape`&&o&&(e.preventDefault(),o=!1,l.focus())});let h=-1,v,y=i(void 0),b=y;return t(a,x),a;function x(){l.setAttribute(`aria-expanded`,o?`true`:`false`),u.hidden=!o,c&&(c=!1,d.focus());let t=S(typeof n==`function`?n():n),a=e.metrics(),s=a?.sampleCount??-1,f=s!==h||a!==v;f&&r===void 0&&(y=i(a));let m=r===void 0?y:typeof r==`function`?r():r;if(t||f||m!==b){h=s,v=a,b=m;for(let e=0;e<p.length;e++)A(p[e],a,m)}}function S(e){let t=!1;for(let n=0;n<p.length;n++){let r=p[n],i=!e.includes(r.kind);i!==r.isMeasured&&(r.isMeasured=i,t=!0)}return t}}var x=`http://www.w3.org/2000/svg`,S=12,C=`--`,w=`n/a`,T=[],E={fps:`FPS`,missedShare:`Missed`,cpuMs:`CPU`,gpuMs:`GPU`,reads:`Reads`,methodCalls:`Methods`,methodListRebuilds:`Rebuilds`,rebuildNodeVisits:`Visits`};function D(e){let t=document.createElement(`span`);t.className=`${g}-label`,t.textContent=E[e];let n=document.createElement(`span`);n.className=`${g}-value`,n.textContent=C;let r=document.createElementNS(x,`svg`);r.setAttribute(`class`,`${g}-graph`),r.setAttribute(`preserveAspectRatio`,`none`),r.setAttribute(`aria-hidden`,`true`);let i=document.createElementNS(x,`path`);i.setAttribute(`class`,`${g}-budget`);let a=document.createElementNS(x,`path`);r.append(i,a);for(let i of[t,n,r])i.style.setProperty(`--mvt-perfmon-row`,`var(--mvt-perfmon-${e})`);return{kind:e,isMeasured:!0,label:t,value:n,graph:r,bars:a,budget:i}}function O(e){let t=document.createElement(`div`);t.className=`${g}-caption`;let n=document.createElement(`span`);n.textContent=`per frame`;let r=document.createElement(`span`);return r.className=`${g}-rule`,t.append(n,r),e!==void 0&&t.append(e),t}function k(e,t){let n=document.createElement(`div`);n.className=`${g}-titlebar`;let r=document.createElement(`span`);return r.className=`${g}-titlebar-title`,r.textContent=e,n.append(r,t),n}function A(e,t,n){let r=t===void 0?C:e.isMeasured?j(e.kind,t):w;e.value.textContent=r;let i=r===w;e.label.classList.toggle(`${g}-dim`,i),e.value.classList.toggle(`${g}-dim`,i),N(e,e.isMeasured?t:void 0,n)}function j(e,t){if(e===`fps`)return String(Math.round(t.fps));if(e===`missedShare`)return`${Math.round(t.missedShare*100)}%`;if(e===`cpuMs`||e===`gpuMs`){let n=t[e];return n===void 0?w:n<99.95?`${n.toFixed(1)} ms`:`${Math.round(n)} ms`}return M(t[e])}function M(e){return e<999.5?String(Math.round(e)):e<9950?`${(e/1e3).toFixed(1)}K`:e<999500?`${Math.round(e/1e3)}K`:e<995e4?`${(e/1e6).toFixed(1)}M`:`${Math.round(e/1e6)}M`}function N(e,t,n){let r=t?.historyLength??1;if(e.graph.setAttribute(`viewBox`,`0 0 ${r} ${S}`),t===void 0){e.bars.setAttribute(`d`,``),e.budget.setAttribute(`d`,``);return}let{kind:i}=e,a=i===`cpuMs`||i===`gpuMs`,o=i===`fps`?1e3/n:i===`missedShare`?1:a?n:0;for(let e=0;e<r;e++){let n=t.historyAt(i,e);n>o&&(o=n)}let s=``;for(let e=0;e<r;e++){let n=t.historyAt(i,e);if(!(n>0))continue;let r=Math.max(.5,n/o*S);s+=`M${e} ${S}V${S-r}h1V${S}z`}e.bars.setAttribute(`d`,s);let c=S-n/o*S;e.budget.setAttribute(`d`,a?`M0 ${c}H${r}`:``)}var P={fps:`How many frames are drawn each second.`,missedShare:`How many of the frames the display could have shown were missed, even though the main thread had time to spare. Your code didn't hold them up, so look at what you're asking the browser to draw. Another busy app can do this too.`,cpuMs:`Milliseconds of main-thread work, from the start of the frame to the end of its drawing calls. Those calls often only record what to draw, and the browser does the drawing later, which isn't counted here. So a low number doesn't rule out slow drawing. The faint line in its graph marks all the time a frame has at the display's frame rate: 16.7 ms at 60 FPS, or 8.3 ms at 120.`,gpuMs:`Milliseconds of work on the graphics card. It can be too high, because some drivers count time spent waiting.`,reads:`Values the views read from their bindings. Only views written in JSX, and views that report their reads with addReads, are counted.`,methodCalls:`Update and refresh methods called.`,methodListRebuilds:`Lists of methods rebuilt as views came and went. It stays at 0 while nothing is added or removed.`,rebuildNodeVisits:`Views visited to make those rebuilds.`};function F(e){let t=document.createElement(`div`);t.className=`${g}-info`,t.hidden=!0,t.setAttribute(`role`,`region`),t.setAttribute(`aria-label`,`What these mean`);let n=document.createElement(`div`);n.className=`${g}-info-head`;let r=document.createElement(`span`);r.className=`${g}-info-title`,r.textContent=`What these mean`;let i=document.createElement(`button`);i.type=`button`,i.className=`${g}-info-close`,i.textContent=`×`,i.title=`Close`,i.setAttribute(`aria-label`,`Close`),n.append(r,i);let a=document.createElement(`div`);a.className=`${g}-info-body`;let o=(e,t)=>{let n=document.createElement(`p`);n.textContent=e,t!==void 0&&(n.className=t),a.append(n)};e!==void 0&&o(e),o(`These are updated a few times a second. Each graph shows the last few seconds.`);for(let e of s){e===`cpuMs`&&o(`The rest are for each frame. CPU and GPU are averages, and the counts come from one frame in each update.`,`${g}-info-heading`);let t=document.createElement(`p`),n=document.createElement(`b`);n.textContent=`${E[e]}: `,n.style.color=`var(--mvt-perfmon-${e})`,t.append(n,P[e]),a.append(t)}return o(`n/a means it isn't measured here.`,`${g}-info-heading`),t.append(n,a),{panel:t,closeButton:i}}function I(e){let t,i=0,a,o,s,c=0,l=!1,u;window.addEventListener(`resize`,m);let d=b({metrics:e.metrics,unmeasured:e.unmeasured,title:`Performance`,infoNote:e.infoNote});return n(`div`,{class:`perfmon-float`,visible:e.isOpen,ref:p,onRefresh:f,onDestroyed:()=>{window.removeEventListener(`resize`,m),u?.()},children:d});function f(e){let n=a!==void 0;n!==l&&(l=n,e.classList.toggle(`is-dragging`,n)),!(t===void 0||t===s&&i===c)&&(s===void 0&&e.classList.add(`is-moved`),s=t,c=i,e.style.left=`${t}px`,e.style.top=`${i}px`)}function p(e){o=e,u=r({element:e,isPressFollowed:L,onPressed:(t,n)=>{let{left:r,top:i}=z(e);a={startX:t,startY:n,fromX:r,fromY:i}},onMoved:(e,n)=>{a!==void 0&&(t=a.fromX+e-a.startX,i=a.fromY+n-a.startY,m())},onReleased:()=>{a=void 0}})}function m(){if(o===void 0||t===void 0||!e.isOpen())return;let n=o.getBoundingClientRect(),r=z(o),a=t-r.left,s=i-r.top,c=document.documentElement;t+=R(n.left+a,n.right+a,0,c.clientWidth),i+=R(n.top+s,n.bottom+s,e.minTop?.()??0,c.clientHeight)}}function L(e){return e.target instanceof Element&&e.target.closest(`button`)===null&&e.target.closest(`.mvt-perfmon-info-body`)===null}function R(e,t,n,r){return t>r?Math.max(r-t,n-e):e<n?n-e:0}function z(e){let t=getComputedStyle(e);return{left:parseFloat(t.left),top:parseFloat(t.top)}}export{I as PerfmonFloatView,d as createPerformanceMeter};