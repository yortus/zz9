import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./fireworks-DxzVoGOx.js";import{l as i,o as a}from"./shared-B_G-Wf6c.js";var o=[16730685,16758861,7208826,5999871,14117887];function s(e){return o[Math.min(o.length-1,Math.floor(e*o.length))]}var c=[`ball`,`ring`,`willow`],l=1.15,u=16/9,d=.78;function f({random:e}){let t=new Float32Array(42),n=new Float32Array(42);for(let e=0;e<14;e++)t[e*3+2]=y;let r=m,i,a=0,o=0,s=.9,l=0,u=0,d=0;return{bursts:t,looks:n,get brightness(){return u},get hue(){return d},get launchesPerSecond(){return r},set launchesPerSecond(e){r=e},get kind(){return i},set kind(e){i=e},get seconds(){return a},launch(t,n){let r=.06;f(Math.max(r,Math.min(1.7177777777777776,t)),Math.max(r,Math.min(.5800000000000001,n)),e.between(.8,1.05))},startFinale(){l=h},update(n){if(n===0)return;let i=n/1e3;a+=i;for(let e=0;e<14;e++)t[e*3+2]=Math.min(y,t[e*3+2]+i);l=Math.max(0,l-i),s+=i*(l>0?g:r)*e.between(.5,1.5),s>=1&&(s=0,f(e.between(.2,1.5777777777777777),e.between(.14,.42),e.between(.65,1.1))),b(i)}};function f(r,a,s){t[o*3]=r,t[o*3+1]=a,t[o*3+2]=-1.15;let l=e.next(),u=i===void 0?e.nextIndex(c.length):c.indexOf(i);n[o*3]=c[u]===`willow`?p:l,n[o*3+1]=u,n[o*3+2]=s,o=(o+1)%14}function b(e){let r=0,i=0,a=0,o=0;for(let e=0;e<14;e++){let s=t[e*3+2];if(s<0)continue;s<1&&o++;let c=n[e*3+2]*Math.exp(-1.7*s);r+=c,!(c<=i)&&(i=c,a=e)}let s=1.7*r/(1+.45*r),c=1-Math.exp(-e/(s>u?.09:.25)),l=(s-u)*c;u+=o>=_?Math.max(l,-v*e):l,i>.05&&(d=n[a*3])}}var p=.3,m=.55,h=7,g=3,_=2,v=.3,y=9;function b({model:r,width:o,height:s}){let c=i({name:`fireworks`,width:o,height:s,numbers:[`uSeconds`],tripleLists:{uBursts:14,uLooks:14},fragment:E}),l=a({name:`fireworks-sparks`,lineCount:28*w,isLight:!0,isSoft:!0,hasRoundEnds:!0,numbers:[`uSeconds`,`uHeight`],tripleLists:{uBursts:14,uLooks:14},place:D});l.setNumber(`uHeight`,s);let u=new e({children:[c.view,l.view]});u.cursor=`pointer`,n({target:u,onPressed:(e,t)=>r.launch(e/s,t/s)});let d=[c,l];return t(u,()=>{let{bursts:e,looks:t,seconds:n}=r;for(let r=0;r<d.length;r++){let i=d[r];i.setNumber(`uSeconds`,n),i.setTripleList(`uBursts`,e),i.setTripleList(`uLooks`,t),i.apply()}}),u}var x=170,S=3,C=6,w=516,T=`
const float WATER = ${d.toFixed(3)};
vec3 findColour(float hue) {
    vec3 colours[${o.length}] = vec3[](${o.map(e=>`vec3(${[16,8,0].map(t=>((e>>t&255)/255).toFixed(3)).join(`, `)})`).join(`, `)});
    return colours[int(min(${o.length-1}.0, floor(hue * ${o.length}.0)))];
}
float pick(float a, float b) {
    return fract(sin(a * 127.1 + b * 311.7) * 43758.5453);
}
`,E=`
const int COUNT = 14;
${T}

float smoothNoise(float x) {
    float cell = floor(x);
    float part = x - cell;
    return mix(pick(cell, 1.0), pick(cell + 1.0, 1.0), part * part * (3.0 - 2.0 * part));
}

vec3 paint(vec2 at) {
    vec2 place = vec2(at.x * ${u.toFixed(5)}, at.y);
    bool isWater = place.y > WATER;
    float depth = place.y - WATER;
    // The water shows the sky upside down, in ripples that are wider nearer the viewer
    float ripple = 0.0;
    if (isWater) {
        float size = 0.004 + 0.10 * depth;
        ripple = sin(place.y * 420.0 / (1.0 + 9.0 * depth) + 2.0 * uSeconds + 5.0 * smoothNoise(place.x * 14.0 + uSeconds * 0.3))
            + 0.6 * sin(place.y * 760.0 / (1.0 + 9.0 * depth) - 2.7 * uSeconds + 9.0 * smoothNoise(place.x * 23.0));
        place.x += ripple * size * 0.22;
        place.y = WATER - depth * 2.9 + ripple * size * 0.5;
    }
    vec3 colour = mix(vec3(0.010, 0.014, 0.045), vec3(0.055, 0.045, 0.105), pow(clamp(place.y / WATER, 0.0, 1.0), 2.5));
    vec2 star = floor(place * 90.0);
    float twinkle = pick(star.x, star.y);
    if (!isWater && twinkle > 0.988) colour += vec3(0.5, 0.55, 0.7) * smoothstep(0.35, 0.05, length(fract(place * 90.0) - 0.5)) * (twinkle - 0.985) * 60.0;
    // Smoke, lit by whatever bursts in it
    for (int i = 0; i < COUNT; i++) {
        float age = uBursts[i].z;
        if (age < 0.0 || age > 5.0) continue;
        vec2 away = place - uBursts[i].xy - vec2(0.012 * age, 0.02 * age);
        float light = exp(-1.6 * age) * uLooks[i].z;
        float far = dot(away, away);
        colour += findColour(uLooks[i].x) * light * (0.24 * exp(-7.0 * far) + 0.34 * exp(-50.0 * far));
        colour += vec3(1.0, 0.95, 0.85) * exp(-14.0 * age) * exp(-900.0 * far);
    }
    // The far shore: hills, and a town with a few lights on
    float hill = WATER - 0.022 - 0.05 * smoothNoise(place.x * 3.1 + 4.0) - 0.018 * smoothNoise(place.x * 11.0);
    if (place.y > hill) {
        colour = mix(vec3(0.010, 0.011, 0.022), colour, 0.10);
        vec2 window = vec2(place.x * 150.0, (WATER - place.y) * 190.0);
        vec2 cell = floor(window);
        float isOn = step(0.90, pick(cell.x, cell.y + 40.0)) * step(cell.y, 3.0) * step(0.35, smoothNoise(place.x * 6.0));
        colour += vec3(1.0, 0.72, 0.36) * 0.75 * isOn * smoothstep(0.5, 0.15, length(fract(window) - 0.5));
    }
    if (isWater) {
        colour = colour * (0.62 - 0.9 * depth) + vec3(0.006, 0.010, 0.022);
        colour += vec3(0.02, 0.026, 0.04) * max(0.0, ripple) * 0.35;
    }
    return colour;
}
`,D=`
const float LINES_EACH = ${w}.0;
const float SPARKS = ${x}.0;
const float PARTS = ${S}.0;
const float RISE = ${l.toFixed(3)};
${T}

// Where a spark is, from its speed as the shell burst: the air slows it, and it falls ever faster, until the air holds it to a steady speed
vec2 fly(vec2 start, vec2 speed, float drag, float weight, float seconds) {
    float slowed = (1.0 - exp(-drag * seconds)) / drag;
    return start + speed * slowed + vec2(0.0, weight / drag * (seconds - slowed));
}

void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    float isMirrored = step(14.0 * LINES_EACH, line);
    float inScene = line - isMirrored * 14.0 * LINES_EACH;
    int which = int(inScene / LINES_EACH);
    float inOne = mod(inScene, LINES_EACH);
    vec3 burst = uBursts[which];
    vec3 look = uLooks[which];
    float age = burst.z;
    vec3 own = findColour(look.x);
    width = 0.0;
    colour = vec4(0.0);
    from = to = vec2(-1.0);
    if (inOne >= SPARKS * PARTS) {
        // The rocket, slowing as it climbs, with a tail behind it
        if (age >= 0.0) return;
        float part = inOne - SPARKS * PARTS;
        float top = clamp((age + RISE) / RISE - part * 0.022, 0.0, 1.0);
        float under = max(0.0, top - 0.022);
        float bend = (pick(float(which), look.x) - 0.5) * 0.12;
        vec2 foot = vec2(burst.x + bend, WATER);
        from = mix(foot, burst.xy, vec2(top, 1.0 - (1.0 - top) * (1.0 - top)));
        to = mix(foot, burst.xy, vec2(under, 1.0 - (1.0 - under) * (1.0 - under)));
        width = 0.010 * (1.0 - part / ${C}.0);
        colour = vec4(1.0, 0.78, 0.45, 0.9 * (1.0 - (part + end) / ${C}.0) * smoothstep(1.0, 0.85, top));
    } else {
        float spark = floor(inOne / PARTS);
        float part = mod(inOne, PARTS);
        float kind = look.y;
        float lasting = kind > 1.5 ? 3.6 : 2.1;
        lasting *= 0.75 + 0.45 * pick(spark, 5.0);
        if (age < 0.0 || age > lasting) return;
        // A ball's sparks are spread evenly over a sphere, seen from the side
        float level = 1.0 - 2.0 * (spark + 0.5) / SPARKS;
        float turn = spark * 2.39996 + look.x * 40.0;
        vec2 way = vec2(cos(turn) * sqrt(1.0 - level * level), level);
        float reach = 1.0;
        if (kind > 0.5 && kind < 1.5) {
            // A ring, tipped toward the viewer, with a smaller ball inside it
            float isInside = step(SPARKS * 0.62, spark);
            float round = spark / (SPARKS * 0.62) * 6.28318;
            float lean = 0.7 * (look.x * 2.0 - 1.0);
            vec2 ring = vec2(cos(round), 0.36 * sin(round));
            ring = mat2(cos(lean), sin(lean), -sin(lean), cos(lean)) * ring;
            way = mix(ring * 1.05, way * 0.42, isInside);
            own = mix(own, vec3(1.0, 0.86, 0.6), isInside);
        } else {
            reach = 0.84 + 0.16 * pick(spark, 2.0);
        }
        float drag = kind > 1.5 ? 1.5 : 2.1;
        float weight = kind > 1.5 ? 0.12 : 0.10;
        vec2 speed = way * reach * look.z * (kind > 1.5 ? 0.36 : 0.62);
        float tail = (kind > 1.5 ? 0.75 : 0.26) * smoothstep(0.0, 0.4, age) + 0.03;
        float one = max(0.0, age - tail * part / PARTS);
        float two = max(0.0, age - tail * (part + 1.0) / PARTS);
        from = fly(burst.xy, speed, drag, weight, one);
        to = fly(burst.xy, speed, drag, weight, two);
        float left = 1.0 - age / lasting;
        float along = (part + end) / PARTS;
        own = kind > 1.5 ? vec3(1.0, 0.70, 0.34) : own;
        // White hot at first, then its own colour, and sparkling at the very end
        vec3 hot = mix(own, vec3(1.0, 0.97, 0.9), exp(-5.0 * age) + 0.35 * (1.0 - along) * left);
        float sparkle = left < 0.4 ? 0.45 + 0.55 * step(0.5, fract(pick(spark, 9.0) + uSeconds * 7.0)) : 1.0;
        width = mix(0.0150, 0.0070, along) * (0.65 + 0.35 * left);
        colour = vec4(hot, min(1.0, 1.5 * (1.0 - along)) * pow(left, 0.5) * sparkle);
        // The water puts it out
        if (from.y > WATER) colour.a = 0.0;
    }
    if (isMirrored > 0.5) {
        float shake = 0.004 * sin(from.y * 90.0 + uSeconds * 3.0 + line);
        from = vec2(from.x + shake, WATER + (WATER - from.y) * 0.34);
        to = vec2(to.x + shake, WATER + (WATER - to.y) * 0.34);
        colour.a *= 0.34 * smoothstep(1.02, 0.80, from.y);
        width *= 1.5;
    }
    from *= uHeight;
    to *= uHeight;
    width *= uHeight;
}
`;function O({random:e}){let t=f({random:e});return{view:b({model:t,width:r.width,height:r.height}),controls:[{kind:`slider`,label:`Number of shells`,min:.1,max:1.6,value:()=>t.launchesPerSecond,onValueChanged:e=>{t.launchesPerSecond=e}},{kind:`choice`,label:`Shape`,options:[`Any`,`Ball`,`Ring`,`Willow`],index:()=>t.kind===void 0?0:c.indexOf(t.kind)+1,onIndexChanged:e=>{t.kind=c[e-1]}},{kind:`button`,label:`Grand finale`,onPressed:t.startFinale}],glow:{colour:()=>s(t.hue),brightness:()=>.12+t.brightness},update:t.update}}export{O as startFireworks};