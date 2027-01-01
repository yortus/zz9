import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./cloth-GTxf2sAW.js";import{l as i}from"./shared-B_G-Wf6c.js";var a=[30,90,110,45,73,150];function o({random:e,columns:t,rows:n}){let r=new Uint8Array(t*n),i=new Uint8Array(n),o=a[0],u=s,d=0,f=0,p=0;m();for(let[e,t]of[[90,.36],[110,.68],[30,1]])for(o=e;d<n*t;)g();return{columns:t,rows:n,threads:r,rowRules:i,startFromOneThread:m,get wovenRows(){return d+f},get rule(){return o},set rule(e){o=e},get speed(){return u},set speed(e){u=e},changeAnswer(e){o^=1<<e},update(e){for(f+=Math.min(e,c)/1e3*u;f>=1;)f--,g()}};function m(){h().fill(0)[Math.floor(t/2)]=1}function h(){let e=d%n;return d++,i[e]=o,r.subarray(e*t,(e+1)*t)}function g(){let i=(d-1)%n*t,a=h(),s=0;for(let e=0;e<t;e++){let n=r[i+(e===0?t-1:e-1)],c=r[i+(e===t-1?0:e+1)];a[e]=o>>n*4+r[i+e]*2+c&1,s+=a[e]}if(p=s===0||s===t?p+1:0,!(p<l)){p=0;for(let n=0;n<3;n++)a[e.nextIndex(t)]^=1}}}var s=7,c=100,l=14;function u({model:r,width:a,height:o}){let{columns:s,rows:c,threads:l,rowRules:u}=r,p=new Uint8Array(s*c*4),m=i({name:`cloth`,width:a,height:o,numbers:[`uWoven`,`uRule`],grid:{columns:s,rows:c,cells:p},fragment:f(s,c,o/a)}),h=new e({children:[m.view]});h.cursor=`pointer`,n({target:h,onPressed(e,t){t>o*d&&r.changeAnswer(7-Math.min(7,Math.floor(e/a*8)))}});let g=-1;return t(h,()=>{let e=Math.floor(r.wovenRows);if(e!==g){g=e;for(let e=0;e<c;e++)for(let t=e*s;t<(e+1)*s;t++)p[t*4]=l[t]*255,p[t*4+1]=u[e];m.resendGrid()}m.setNumber(`uWoven`,e%c+c-1+(r.wovenRows-e)),m.setNumber(`uRule`,r.rule),m.apply()}),h}var d=.86;function f(e,t,n){return`
const vec2 SIZE = vec2(${e}.0, ${t}.0);
const float CLOTH = ${d};
const float TALLNESS = ${n.toFixed(5)};
const vec3 LINEN = vec3(0.93, 0.88, 0.78);

float speck(vec2 cell) {
    return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}

// Each rule has a dye of its own
vec3 dye(float rule) {
    float pick = 5.0 * fract(rule * 0.381966 + 0.45);
    if (pick < 1.0) return vec3(0.12, 0.20, 0.42);
    if (pick < 2.0) return vec3(0.62, 0.16, 0.17);
    if (pick < 3.0) return vec3(0.10, 0.38, 0.38);
    if (pick < 4.0) return vec3(0.74, 0.42, 0.10);
    return vec3(0.36, 0.17, 0.36);
}

vec3 paintCloth(vec2 at) {
    // Rows that are as tall as the threads are wide, from the newest one up
    vec2 place = vec2(at.x * SIZE.x, uWoven - (CLOTH - at.y) * TALLNESS * SIZE.x);
    vec2 cell = floor(place);
    vec2 part = fract(place) - 0.5;
    vec4 thread = texelFetch(uGrid, ivec2(int(cell.x), int(mod(cell.y, SIZE.y))), 0);
    bool isColoured = thread.r > 0.5;
    // A coloured thread lies across, over the upright ones, and a plain one lies upright, over the coloured
    vec2 lie = isColoured ? part : part.yx;
    float ply = 0.5 + 0.5 * sin(6.28318 * (lie.x * 2.0 + lie.y * 1.4));
    float round_ = sqrt(max(0.0, 1.0 - 3.4 * lie.y * lie.y));
    float over = 1.0 - 1.5 * pow(abs(lie.x), 2.6);
    vec3 colour = isColoured ? dye(floor(thread.g * 255.0 + 0.5)) : LINEN;
    colour *= 0.90 + 0.16 * speck(isColoured ? cell.yy : cell.xx);
    return colour * (0.42 + 0.62 * round_ * over) * (0.93 + 0.10 * ply);
}

// How far inside a square a place is, with the square's middle at the origin
float square(vec2 from, float pixel) {
    vec2 inside = abs(from) - 0.095;
    return clamp(0.5 - max(inside.x, inside.y) / pixel, 0.0, 1.0);
}

vec3 paintRule(vec2 at) {
    vec3 colour = vec3(0.21, 0.17, 0.15) * (0.96 + 0.06 * speck(floor(at * vec2(280.0, 160.0))));
    vec2 place = vec2(at.x * 8.0, (at.y - CLOTH) * TALLNESS * 8.0);
    float middle = 0.5 * (1.0 - CLOTH) * TALLNESS * 8.0;
    float way = 7.0 - floor(place.x);
    vec2 from = vec2(fract(place.x) - 0.5, place.y - middle);
    float pixel = fwidth(place.x);
    if (pixel > 0.5) pixel = 0.02;
    vec3 on = mix(dye(uRule), vec3(1.0), 0.28);
    for (int i = 0; i < 3; i++) {
        float digit = mod(floor(way / exp2(float(2 - i))), 2.0);
        colour = mix(colour, digit > 0.5 ? on : LINEN, square(from - vec2(0.235 * float(i - 1), -0.14), pixel));
    }
    float answer = mod(floor(uRule / exp2(way)), 2.0);
    return mix(colour, answer > 0.5 ? on : LINEN, square(from - vec2(0.0, 0.16), pixel));
}

vec3 paint(vec2 at) {
    vec3 cloth = paintCloth(at);
    vec3 rule = paintRule(at);
    return at.y < CLOTH ? cloth : rule;
}
`}function p({random:e}){let t=o({random:e,columns:m,rows:h});return{view:u({model:t,width:r.width,height:r.height}),controls:[{kind:`choice`,label:`Rule`,options:a.map(String),index:()=>a.indexOf(t.rule),onIndexChanged:e=>{t.rule=a[e]}},{kind:`slider`,label:`Speed`,min:1,max:30,value:()=>t.speed,onValueChanged:e=>{t.speed=e}},{kind:`button`,label:`Start from one thread`,onPressed:t.startFromOneThread}],update:t.update}}var m=112,h=112;export{p as startCloth};