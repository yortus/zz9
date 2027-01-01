import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./maze-5ds-AJUK.js";import{l as i}from"./shared-B_G-Wf6c.js";var a=[`Winding`,`Mixed`,`Bushy`];function o({random:e,columns:t,rows:n}){let r=t*n,i=new Uint8Array(r),a=new Uint16Array(r),o=new Uint8Array(r),g=[],_=new Uint16Array(r),v=0,y=0,b=`growing`,x=0,S=0,C=r-1,w=0,T=1,E=0;O();for(let e=0;e<r*.9;e++)k();return{columns:t,rows:n,openings:i,depths:a,way:o,startAgain:O,get phase(){return b},get tip(){return S},get goal(){return C},get swept(){return b===`sweeping`?Math.min(1,x/f):0},get version(){return E},get shapeIndex(){return w},set shapeIndex(e){w=e,O()},get speed(){return T},set speed(e){T=e},findWayTo(e,r){b!==`growing`&&b!==`sweeping`&&(C=h(r,n-1)*t+h(e,t-1),A())},update(e){let t=Math.min(e,p)*T;if(t!==0)switch(x+=t,b){case`growing`:for(;x>=l&&g.length>0;)x-=l,k();g.length===0&&A();break;case`filling`:for(;x>=u&&a[C]===0;)x-=u,j();a[C]>0&&(M(),D(`solved`));break;case`solved`:x>=d&&D(`sweeping`);break;case`sweeping`:x>=f&&O()}}};function D(e){b=e,x=0,E++}function O(){i.fill(0),a.fill(0),o.fill(0),C=r-1,S=e.nextIndex(r),g.length=0,g.push(S),D(`growing`)}function k(){if(g.length===0)return;let t=e.next()<c[w]?g.length-1:e.nextIndex(g.length),n=g[t],r=0,a=0;for(let t=0;t<s.length;t++){let o=N(n,s[t]);o!==void 0&&i[o]===0&&(r++,e.nextIndex(r)===0&&(a=s[t]))}if(S=n,E++,r===0){g.splice(t,1);return}let o=N(n,a);o!==void 0&&(i[n]|=a,i[o]|=m(a),S=o,g.push(o))}function A(){a.fill(0),o.fill(0),a[0]=1,_[0]=0,v=1,y=0,D(`filling`)}function j(){let e=v;for(;y<e;){let e=_[y];y++;for(let t=0;t<s.length;t++){if((i[e]&s[t])===0)continue;let n=N(e,s[t]);n!==void 0&&a[n]===0&&(a[n]=a[e]+1,_[v]=n,v++)}}E++}function M(){let e=C;for(;a[e]>1;)for(let t=0;t<s.length;t++){let n=(i[e]&s[t])===0?void 0:N(e,s[t]);if(n!==void 0&&a[n]===a[e]-1){o[e]|=s[t],o[n]|=m(s[t]),e=n;break}}}function N(e,n){let i=e%t;return n===1?e>=t?e-t:void 0:n===4?e<r-t?e+t:void 0:n===8?i>0?e-1:void 0:i<t-1?e+1:void 0}}var s=[1,2,4,8],c=[1,.6,0],l=9,u=24,d=9e3,f=1800,p=100;function m(e){return e<4?e<<2:e>>2}function h(e,t){return Math.max(0,Math.min(t,e))}function g({model:r,width:a,height:o}){let{columns:s,rows:c,openings:l,depths:u,way:d}=r,f=new Uint8Array(s*c*4),p=i({name:`maze`,width:a,height:o,numbers:[`uSwept`,`uIsGrowing`],pairs:[`uTip`,`uGoal`],grid:{columns:s,rows:c,cells:f},fragment:y(s,c)}),m=new e({children:[p.view]});m.cursor=`pointer`,n({target:m,onPressed:(e,t)=>{r.findWayTo(v(e/a,s),v(t/o,c))}});let h=-1;return t(m,()=>{if(r.version!==h){h=r.version;for(let e=0;e<l.length;e++)f[e*4]=l[e],f[e*4+1]=u[e]&255,f[e*4+2]=u[e]>>8,f[e*4+3]=d[e];p.resendGrid()}p.setNumber(`uSwept`,r.swept),p.setNumber(`uIsGrowing`,+(r.phase===`growing`)),p.setPair(`uTip`,r.tip%s,Math.floor(r.tip/s)),p.setPair(`uGoal`,r.goal%s,Math.floor(r.goal/s)),p.apply()}),m}var _=.035;function v(e,t){return Math.floor((e-_)/(1-2*_)*t)}function y(e,t){return`
const vec2 SIZE = vec2(${e}.0, ${t}.0);
const float MARGIN = ${_};
const float WALL = 0.13;

float digit(float number, float place) {
    return mod(floor(number / place), 2.0);
}

vec3 paint(vec2 at) {
    vec3 stone = mix(vec3(0.115, 0.13, 0.20), vec3(0.085, 0.095, 0.16), at.y);
    vec2 place = (at - MARGIN) / (1.0 - 2.0 * MARGIN) * SIZE;
    vec2 cell = floor(place);
    vec2 from = fract(place) - 0.5;
    float pixel = fwidth(place.x);
    if (any(lessThan(cell, vec2(0.0))) || any(greaterThanEqual(cell, SIZE))) return stone;
    vec4 facts = floor(texelFetch(uGrid, ivec2(cell), 0) * 255.0 + 0.5);
    // The broom goes across from the top left to the bottom right, and leaves bare stone
    float along = (at.x + at.y) * 0.5;
    float broom = uSwept * 1.12 - 0.06;
    if (facts.r < 0.5 || (uSwept > 0.0 && along < broom)) return stone;

    // How far a place is inside the hall, which reaches the cell's edge wherever there's an opening
    float half_ = 0.5 - WALL;
    vec2 ways = vec2(from.x > 0.0 ? digit(facts.r, 2.0) : digit(facts.r, 8.0), from.y > 0.0 ? digit(facts.r, 4.0) : digit(facts.r, 1.0));
    vec2 away = abs(from);
    float hall = length(max(away - half_ + 0.1, 0.0)) - 0.1;
    if (ways.x > 0.5) hall = min(hall, away.y - half_);
    if (ways.y > 0.5) hall = min(hall, away.x - half_);
    float cover = clamp(0.5 - hall / pixel, 0.0, 1.0);

    vec3 floor_ = vec3(0.90, 0.87, 0.80);
    float depth = facts.g + 256.0 * facts.b;
    if (depth > 0.5) {
        float t = depth / (0.3 * SIZE.x * SIZE.y);
        vec3 water = mix(vec3(0.55, 0.86, 0.86), vec3(0.18, 0.52, 0.74), smoothstep(0.0, 0.45, t));
        water = mix(water, vec3(0.42, 0.28, 0.62), smoothstep(0.35, 1.0, t));
        floor_ = water;
    }
    vec3 colour = mix(stone, floor_, cover);

    // The way through, as a rope
    float rope = 1.0;
    if (facts.a > 0.5) {
        rope = length(from);
        if (digit(facts.a, 1.0) > 0.5) rope = min(rope, length(vec2(from.x, max(from.y, 0.0))));
        if (digit(facts.a, 2.0) > 0.5) rope = min(rope, length(vec2(min(from.x, 0.0), from.y)));
        if (digit(facts.a, 4.0) > 0.5) rope = min(rope, length(vec2(from.x, min(from.y, 0.0))));
        if (digit(facts.a, 8.0) > 0.5) rope = min(rope, length(vec2(max(from.x, 0.0), from.y)));
    }
    colour = mix(colour, vec3(0.10, 0.12, 0.22), 0.55 * clamp(0.5 - (rope - 0.20) / pixel, 0.0, 1.0));
    colour = mix(colour, vec3(1.0, 0.84, 0.36), clamp(0.5 - (rope - 0.125) / pixel, 0.0, 1.0));
    float isAtEnd = step(length(cell - uGoal), 0.1) * (1.0 - uIsGrowing);
    colour = mix(colour, vec3(0.93, 0.32, 0.24), isAtEnd * clamp(0.5 - (length(from) - 0.27) / pixel, 0.0, 1.0));
    float isTip = step(length(cell - uTip), 0.1) * uIsGrowing;
    colour = mix(colour, vec3(0.95, 0.55, 0.16), isTip * cover);
    // A little dust in front of the broom
    if (uSwept > 0.0) colour = mix(vec3(0.62, 0.58, 0.55), colour, smoothstep(0.0, 0.035, along - broom));
    return colour;
}
`}function b({random:e}){let t=o({random:e,columns:x,rows:x});return{view:g({model:t,width:r.width,height:r.height}),controls:[{kind:`choice`,label:`Shape`,options:a,index:()=>t.shapeIndex,onIndexChanged:e=>{t.shapeIndex=e}},{kind:`slider`,label:`Speed`,min:0,max:3,value:()=>t.speed,onValueChanged:e=>{t.speed=e}},{kind:`button`,label:`Another maze`,onPressed:t.startAgain}],update:t.update}}var x=30;export{b as startMaze};