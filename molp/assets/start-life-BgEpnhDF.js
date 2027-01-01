import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./life-Bxm8n75x.js";import{l as i}from"./shared-B_G-Wf6c.js";var a=[`Random`,`Seven`,`Line`,`Guns`];function o({random:e,columns:t,rows:n}){let r=t*n,i=new Int16Array(r),o=new Uint8Array(r),h=new Uint8Array(r),g=0,_=s,v=0,y=0,b=0;x();for(let e=0;e<90;e++)S();return{columns:t,rows:n,lives:i,scatter:(e,t)=>{T(e,t,l,.45)},startAgain:x,get generation(){return v},get version(){return y},get speed(){return _},set speed(e){_=e},get startIndex(){return g},set startIndex(e){g=e,x()},update(e){if(e===0||_<=0)return;let t=1e3/_;for(b=Math.min(3*t,b+e);b>=t;)b-=t,S()}};function x(){i.fill(0),h.fill(0),v=0,b=0;let o=Math.floor(t/2),s=Math.floor(n/2);switch(a[g]){case`Random`:for(let t=0;t<r;t++)e.next()<.28&&(i[t]=1);break;case`Seven`:E(p,o-3,s-1);break;case`Line`:for(let e=Math.floor(t*.1);e<t*.9;e++)i[s*t+e]=1;break;case`Guns`:E(m,8,6),E(m,8+f,7,!0),E(m,t-44-f,n-15,!1,!0),E(m,t-44,n-16,!0,!0)}y++}function S(){C();for(let e=0;e<r;e++){let t=i[e];o[e]===3||o[e]===2&&t>0?i[e]=t>0?Math.min(c,t+1):1:t!==0&&(i[e]=t>0?-1:Math.max(-c,t-1))}v++,y++,v%u===0&&w()}function C(){o.fill(0);for(let e=0;e<n;e++){let r=e*t,a=(e===0?n-1:e-1)*t,s=(e===n-1?0:e+1)*t;for(let e=0;e<t;e++){if(i[r+e]<=0)continue;let n=e===0?t-1:e-1,c=e===t-1?0:e+1;o[a+n]++,o[a+e]++,o[a+c]++,o[r+n]++,o[r+c]++,o[s+n]++,o[s+e]++,o[s+c]++}}}function w(){let o=0;for(let e=0;e<r;e++){let t=+(i[e]>0);t!==h[e]&&o++,h[e]=t}if(!(o>d||a[g]===`Guns`))for(let r=0;r<3;r++)T(e.nextIndex(t),e.nextIndex(n),9,.4)}function T(t,n,r,i){for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++)o*o+a*a>r*r||e.next()>i||D(Math.floor(t)+o,Math.floor(n)+a);y++}function E(e,t,n,r=!1,i=!1){for(let a=0;a<e.length;a++){let o=e[i?e.length-1-a:a];for(let e=0;e<o.length;e++)o[r?o.length-1-e:e]===`O`&&D(t+e,n+a)}}function D(e,r){let a=(r+n)%n*t+(e+t)%t;i[a]<=0&&(i[a]=1)}}var s=9,c=2e3,l=3,u=60,d=50,f=85,p=[`.O.....`,`...O...`,`OO..OOO`],m=[`........................O...........`,`......................O.O...........`,`............OO......OO............OO`,`...........O...O....OO............OO`,`OO........O.....O...OO..............`,`OO........O...O.OO....O.O...........`,`..........O.....O.......O...........`,`...........O...O....................`,`............OO......................`];function h({model:r,width:a,height:o}){let{columns:s,rows:c}=r,l=new Uint8Array(s*c*4),u=i({name:`life`,width:a,height:o,grid:{columns:s,rows:c,cells:l},fragment:g(s,c)}),d=new e({children:[u.view]});d.cursor=`pointer`,n({target:d,onPressed:p,onMoved:p});let f=-1;return t(d,()=>{let{version:e,lives:t}=r;if(e!==f){f=e;for(let e=0;e<t.length;e++){let n=t[e];l[e*4]=n>0?Math.min(255,n):0,l[e*4+1]=n<0?Math.min(255,-n):0}u.resendGrid()}}),d;function p(e,t){r.scatter(e/a*s,t/o*c)}}function g(e,t){return`
vec3 paint(vec2 at) {
    vec2 place = at * vec2(${e}.0, ${t}.0);
    vec4 square = texelFetch(uGrid, ivec2(place), 0) * 255.0;
    vec2 inside = abs(fract(place) - 0.5);
    float pixel = max(fwidth(place.x), 0.0001);
    // A square with its corners rounded off
    float edge = length(max(inside - 0.26, 0.0)) - 0.18;
    float cover = clamp(0.5 - edge / pixel, 0.0, 1.0);
    vec3 night = mix(vec3(0.035, 0.065, 0.115), vec3(0.06, 0.085, 0.16), at.y);
    vec3 colour = mix(night, night * 1.35, cover);
    if (square.g > 0.5) {
        float ember = exp(-0.11 * square.g);
        colour += cover * ember * mix(vec3(0.30, 0.10, 0.34), vec3(0.62, 0.17, 0.22), ember);
        // A place that has ever lived stays a little lighter
        colour += cover * vec3(0.012, 0.026, 0.045);
    }
    if (square.r > 0.5) {
        float age = log2(square.r) / 8.0;
        vec3 alive = mix(vec3(1.0, 0.95, 0.74), vec3(1.0, 0.66, 0.26), smoothstep(0.0, 0.3, age));
        alive = mix(alive, vec3(0.93, 0.36, 0.30), smoothstep(0.25, 0.6, age));
        alive = mix(alive, vec3(0.22, 0.60, 0.66), smoothstep(0.6, 0.95, age));
        colour = mix(colour, alive, cover);
    }
    return colour;
}
`}function _({random:e}){let t=o({random:e,columns:v,rows:Math.round(v*r.height/r.width)});return{view:h({model:t,width:r.width,height:r.height}),controls:[{kind:`choice`,label:`Start from`,options:a,index:()=>t.startIndex,onIndexChanged:e=>{t.startIndex=e}},{kind:`slider`,label:`Speed`,min:0,max:30,value:()=>t.speed,onValueChanged:e=>{t.speed=e}},{kind:`button`,label:`Start again`,onPressed:t.startAgain}],update:t.update}}var v=240;export{_ as startLife};