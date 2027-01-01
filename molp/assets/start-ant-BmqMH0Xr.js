import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t,s as n}from"./view-tick-api-DRI3Vt82.js";import{n as r}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as i}from"./ant-BhTR-rnq.js";import{l as a}from"./shared-B_G-Wf6c.js";var o=[{name:`Two`,turns:`RL`},{name:`Four`,turns:`LLRR`},{name:`Nine`,turns:`LRRRRRLLR`},{name:`Twelve`,turns:`RRLLLRLLLRRR`}];function s({columns:e,rows:t}){let n=new Uint8Array(e*t),r=0,i=1,a=0,s=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0;return b(),{columns:e,rows:t,colours:n,startAgain:b,get column(){return a},get row(){return s},get facing(){return p},get stepCount(){return m},get reach(){return h},get version(){return g},get rulesIndex(){return r},set rulesIndex(e){r=e,b()},get speed(){return i},set speed(e){i=e},paintSquare(n,r){n<0||n>=e||r<0||r>=t||S(r*e+n)},update(e){if(C()){y+=e,y>=f&&b();return}let t=Math.min(e,d)*i;for(_+=t,v+=t/1e3*Math.min(u,c*2**(_/l));v>=1&&!C();)v--,x()}};function b(){n.fill(0),a=Math.floor(e/2),s=Math.floor(t/2),p=0,m=0,h=0,_=0,v=0,y=0,g++}function x(){let{turns:i}=o[r],c=s*e+a;p=(p+(i[n[c]]===`R`?1:3))%4,S(c),p===0?s--:p===1?a++:p===2?s++:a--,m++,h=Math.max(h,Math.abs(a-Math.floor(e/2)),Math.abs(s-Math.floor(t/2)))}function S(e){n[e]=(n[e]+1)%o[r].turns.length,g++}function C(){return a===0||s===0||a===e-1||s===t-1}}var c=5,l=7e3,u=2400,d=100,f=7e3;function p({model:i,width:o,height:s}){let{columns:c,rows:l,colours:u}=i,d=new Uint8Array(c*l*4),f=a({name:`ant`,width:o,height:s,numbers:[`uAcross`,`uFacing`],pairs:[`uAnt`],grid:{columns:c,rows:l,cells:d},fragment:g(c,l,s/o)}),p=new e({children:[f.view]});p.cursor=`pointer`;let _=-1;r({target:p,onPressed(e,t){_=-1,x(e,t)},onMoved:x});let v=b(),y=-1;return n(p,e=>{let t=b();v=t<v-1&&i.reach<=1?t:v+(t-v)*(1-Math.exp(-e/h))}),t(p,()=>{if(i.version!==y){y=i.version;for(let e=0;e<u.length;e++)d[e*4]=u[e];f.resendGrid()}f.setNumber(`uAcross`,v),f.setNumber(`uFacing`,i.facing),f.setPair(`uAnt`,i.column,i.row),f.apply()}),p;function b(){return Math.min(c,l*o/s,Math.max(m,2*i.reach+6))}function x(e,t){let n=Math.floor(Math.floor(c/2)+.5+(e-o/2)/o*v),r=Math.floor(Math.floor(l/2)+.5+(t-s/2)/o*v),a=r*c+n;a!==_&&(_=a,i.paintSquare(n,r))}}var m=13,h=700;function g(e,t,n){return`
const vec2 SIZE = vec2(${e}.0, ${t}.0);

vec3 ink(float number) {
    if (number < 0.5) return vec3(0.965, 0.945, 0.90);
    if (number < 1.5) return vec3(0.13, 0.15, 0.20);
    // The more rules, the more colours, from a warm one to a cool one and back
    float t = (number - 2.0) / 10.0;
    if (t < 0.25) return mix(vec3(0.86, 0.42, 0.24), vec3(0.95, 0.70, 0.32), t * 4.0);
    if (t < 0.6) return mix(vec3(0.95, 0.70, 0.32), vec3(0.35, 0.62, 0.55), (t - 0.25) / 0.35);
    return mix(vec3(0.35, 0.62, 0.55), vec3(0.24, 0.32, 0.55), (t - 0.6) / 0.4);
}

vec3 paint(vec2 at) {
    vec2 place = floor(0.5 * SIZE) + 0.5 + (at - 0.5) * vec2(1.0, ${n.toFixed(5)}) * uAcross;
    float pixel = fwidth(place.x);
    vec2 cell = floor(place);
    vec3 colour = vec3(0.965, 0.945, 0.90);
    if (all(greaterThanEqual(cell, vec2(0.0))) && all(lessThan(cell, SIZE))) colour = ink(floor(texelFetch(uGrid, ivec2(cell), 0).r * 255.0 + 0.5));
    // The joints of the floor, which fade out as the squares get small
    vec2 inside = abs(fract(place) - 0.5);
    float joint = clamp(0.5 + (max(inside.x, inside.y) - 0.475) / pixel, 0.0, 1.0);
    colour = mix(colour, vec3(0.80, 0.77, 0.71), joint * smoothstep(0.075, 0.03, pixel));

    // The ant, which never gets too small to see
    float size = max(1.0, uAcross / 42.0);
    vec2 from = (place - uAnt - 0.5) / size;
    float turn = 1.570796 * uFacing;
    from = vec2(from.x * cos(turn) + from.y * sin(turn), from.y * cos(turn) - from.x * sin(turn));
    vec2 side = vec2(abs(from.x), from.y);
    float body = min(length((from - vec2(0.0, 0.24)) * vec2(1.0, 0.78)) - 0.15, min(length(from) - 0.085, length(from + vec2(0.0, 0.20)) - 0.115));
    // Three legs on each side, and two feelers
    for (int i = 0; i < 4; i++) {
        vec2 hip = i == 3 ? vec2(0.04, -0.28) : vec2(0.05, 0.05 * float(i - 1));
        vec2 foot = i == 3 ? vec2(0.15, -0.45) : vec2(0.34, 0.24 * float(i - 1));
        vec2 along = foot - hip;
        float t = clamp(dot(side - hip, along) / dot(along, along), 0.0, 1.0);
        body = min(body, length(side - hip - along * t) - 0.022);
    }
    float edge = pixel / size;
    float halo = clamp(0.5 - (body - 0.075) / edge, 0.0, 1.0);
    colour = mix(colour, vec3(0.99, 0.97, 0.93), 0.92 * halo);
    return mix(colour, vec3(0.80, 0.18, 0.10), clamp(0.5 - body / edge, 0.0, 1.0));
}
`}function _(){let e=s({columns:v,rows:Math.round(v*i.height/i.width)});return{view:p({model:e,width:i.width,height:i.height}),controls:[{kind:`choice`,label:`Colours`,options:o.map(e=>e.name),index:()=>e.rulesIndex,onIndexChanged:t=>{e.rulesIndex=t}},{kind:`slider`,label:`Speed`,min:0,max:3,value:()=>e.speed,onValueChanged:t=>{e.speed=t}},{kind:`button`,label:`Start again`,onPressed:e.startAgain}],update:e.update}}var v=128;export{_ as startAnt};