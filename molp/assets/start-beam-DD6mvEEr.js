import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./beam-Ccsof-Ds.js";import{c as i,l as a}from"./shared-B_G-Wf6c.js";var o=[2e3,200,30,1];function s(){let e=new Float32Array(1200),t=0,n=60,r=0,i=.5,a=.5,s=!1,g=0,_=0,v=0,y=u;return{get slowingIndex(){return t},set slowingIndex(e){t=e},get beamLine(){return n},get sceneMs(){return r},get magnetX(){return i},get magnetY(){return a},get pull(){return g},stains:e,get stainVersion(){return _},get shake(){return(1-y/u)**2},get shakeMs(){return y},holdMagnet(e,t){s=!0,i=e,a=t},takeMagnetAway(){s=!1},clearStains(){y=0},update(e){let i=e/o[t];for(r+=i,n=(n+i*c)%262,g+=(+!!s-g)*(1-Math.exp(-e/l)),y=Math.min(u,y+e),v+=e;v>=d;v-=d)b()}};function b(){let t=y<u?h:m,n=!1;for(let r=0;r<30;r++)for(let o=0;o<40;o++){let c=r*40+o,l=e[c],u=l*t;if(s){let e=(o+.5)/40-i,t=((r+.5)/30-a)*.75;u=Math.max(u,Math.min(l+f,Math.exp(-(e*e+t*t)/p**2)))}e[c]=u<.002?0:u,e[c]!==l&&(n=!0)}n&&_++}}var c=15.734,l=180,u=1600,d=50,f=.06,p=.15,m=.998,h=.86;function g({model:r,width:i,height:s}){let c=new Uint8Array(4800),l=a({name:`beam`,width:i,height:s,grid:{columns:40,rows:30,cells:c},numbers:[`uLine`,`uSeconds`,`uPull`,`uSteady`,`uSpot`,`uShake`,`uShakeSeconds`],pairs:[`uMagnet`],fragment:_}),u=new e({children:[l.view]});u.cursor=`pointer`;let d=(e,t)=>r.holdMagnet(e/i,t/s);n({target:u,onPressed:d,onMoved:d,onReleased:r.takeMagnetAway});let f=-1;return t(u,()=>{let e=o[r.slowingIndex];if(l.setNumber(`uLine`,r.beamLine),l.setNumber(`uSeconds`,r.sceneMs/1e3),l.setNumber(`uSteady`,e===1?1:e===30?.35:.06),l.setNumber(`uSpot`,+(e===2e3)),l.setPair(`uMagnet`,r.magnetX,r.magnetY),l.setNumber(`uPull`,r.pull),l.setNumber(`uShake`,r.shake),l.setNumber(`uShakeSeconds`,r.shakeMs/1e3),l.apply(),r.stainVersion!==f){f=r.stainVersion;for(let e=0;e<r.stains.length;e++)c[e*4]=Math.round(r.stains[e]*255);l.resendGrid()}}),u}var _=`${i}
const float LINES = 262.0;
const float SHOWN = 200.0;
/** How much of its time along a line the beam spends on the screen. */
const float ACROSS = 0.84;
/** The size of the picture that's being shown, in squares. */
const vec2 SCENE = vec2(160.0, 100.0);
/** Chooses the sizes and places of everything in the tank. This one spreads the fish out at the start, which stays on view for a long time while the beam is slowed down. */
const float TANK = 2732.0;

float pick(float n) { return hash(vec2(n, TANK)); }

/** One fish, facing the way it swims. The place is measured in squares from its middle. */
vec4 drawFish(vec2 p, float size, float beat, vec3 body, vec3 stripe) {
    p /= size;
    float round = length(p * vec2(1.0, 1.75));
    float wag = 0.25 * sin(beat) * smoothstep(-0.6, -1.7, p.x);
    vec2 tail = vec2(p.x + 0.85, p.y + wag);
    bool isTail = tail.x < 0.0 && tail.x > -0.75 && abs(tail.y) < 0.12 - 0.75 * tail.x;
    bool isFin = p.y < -0.42 && p.y > -0.85 && p.x > -0.45 && p.x < 0.3 && p.y > -0.75 - 0.4 * p.x;
    if (round > 1.0 && !isTail && !isFin) return vec4(0.0);
    vec3 colour = mix(body * 1.15, body * 0.62, step(0.12, p.y));
    if (abs(p.x - 0.18) < 0.13 || abs(p.x + 0.42) < 0.12) colour = stripe;
    if (isTail || (isFin && round > 1.0)) colour = body * 0.8;
    float eye = length(p - vec2(0.62, -0.13));
    if (eye < 0.2) colour = vec3(1.0);
    if (eye < 0.1) colour = vec3(0.05);
    return vec4(colour, 1.0);
}

/** The fish tank, in large squares. */
vec3 drawTank(vec2 at) {
    vec2 p = floor(at * SCENE);
    float down = p.y / SCENE.y;
    // Water in eight shades, with light slanting down through it
    vec3 colour = mix(vec3(0.20, 0.72, 0.86), vec3(0.05, 0.16, 0.44), floor(down * 8.0) / 8.0);
    float ray = sin((p.x + p.y * 0.55) * 0.085 + 0.35 * uSeconds) + sin((p.x + p.y * 0.55) * 0.041 - 0.23 * uSeconds);
    colour += vec3(0.10, 0.17, 0.15) * step(0.75, ray) * (1.0 - down);
    // Rocks at the back
    float rock = 80.0 - 15.0 * exp(-pow((p.x - 118.0) / 19.0, 2.0)) - 8.0 * exp(-pow((p.x - 92.0) / 11.0, 2.0)) - 2.0 * pick(floor(p.x / 3.0));
    if (p.y > rock) colour = mix(vec3(0.42, 0.34, 0.50), vec3(0.20, 0.17, 0.34), step(0.5, pick(floor(p.x / 4.0) + 31.0 * floor((p.y - rock) / 4.0))));
    // Weeds, which sway more toward the top
    for (int i = 0; i < 9; i++) {
        float n = float(i);
        float root = i < 5 ? 8.0 + n * 8.0 : 128.0 + (n - 5.0) * 8.0;
        float tall = 24.0 + 34.0 * pick(n + 3.0);
        float up = 92.0 - p.y;
        float x = root + up / tall * 5.0 * sin(0.9 * uSeconds + n * 1.7 + up * 0.09);
        float leaf = 1.4 + 1.3 * step(0.5, fract(up / 7.0 + 0.5 * step(p.x, x)));
        if (up > 0.0 && up < tall && abs(p.x - x) < leaf) colour = mix(vec3(0.08, 0.42, 0.26), vec3(0.45, 0.80, 0.30), up / tall) * (p.x < x ? 1.0 : 0.75);
    }
    for (int i = 0; i < 5; i++) {
        float n = float(i);
        float size = 6.5 + 5.5 * pick(n + 11.0);
        float speed = 9.0 + 8.0 * pick(n + 5.0);
        float way = mod(n, 2.0) < 0.5 ? 1.0 : -1.0;
        float x = mod(pick(n + 23.0) * 220.0 + way * speed * uSeconds + 34.0 * n, 210.0) - 25.0;
        float y = 15.0 + 13.5 * n + 3.0 * sin(0.7 * uSeconds + n * 2.0);
        vec3 body = i == 0 ? vec3(1.0, 0.56, 0.12) : i == 1 ? vec3(0.96, 0.86, 0.22) : i == 2 ? vec3(0.95, 0.30, 0.42) : i == 3 ? vec3(0.62, 0.50, 0.98) : vec3(1.0, 0.70, 0.30);
        vec4 fish = drawFish(vec2((p.x - floor(x)) * way, p.y - floor(y)) + 0.5, size, 7.0 * uSeconds + n, body, i == 3 ? vec3(0.2, 0.9, 0.9) : vec3(0.98, 0.96, 0.90));
        if (fish.a > 0.5) colour = fish.rgb;
    }
    // Bubbles, from between the rocks
    for (int i = 0; i < 7; i++) {
        float n = float(i);
        float rise = fract(pick(n + 41.0) + uSeconds * 0.13);
        vec2 middle = floor(vec2(104.0 + 3.0 * sin(rise * 21.0 + n), 80.0 - 84.0 * rise));
        float away = abs(length(p - middle) - 1.6 - mod(n, 2.0));
        if (away < 0.55) colour = vec3(0.82, 0.96, 1.0);
    }
    // Gravel
    if (p.y > 91.0 + 1.5 * sin(p.x * 0.11)) {
        float stone = pick(floor(p.x / 2.0) + 57.0 * floor(p.y / 2.0));
        colour = stone < 0.3 ? vec3(0.86, 0.66, 0.42) : stone < 0.65 ? vec3(0.70, 0.48, 0.34) : stone < 0.93 ? vec3(0.95, 0.80, 0.56) : vec3(0.98, 0.45, 0.50);
    }
    return clamp(colour, 0.0, 1.0);
}

/** Turns a colour's red, green and blue into one another. */
vec3 turnColour(vec3 colour, float angle) {
    vec3 grey = vec3(0.57735);
    return max(vec3(0.0), colour * cos(angle) + cross(grey, colour) * sin(angle) + grey * dot(grey, colour) * (1.0 - cos(angle)));
}

vec3 paint(vec2 at) {
    // The glass bulges a little, so the picture's edges do too
    vec2 outward = at * 2.0 - 1.0;
    outward *= 1.02 + 0.035 * dot(outward.yx, outward.yx);
    vec2 edge = vec2(1.0) - abs(outward);
    float border = smoothstep(0.0, 0.012, min(edge.x, edge.y)) * smoothstep(-0.02, 0.012, edge.x + edge.y - 0.05);
    vec2 place = outward * 0.5 + 0.5;

    // The magnet drags the picture round itself
    vec2 toward = (place - uMagnet) * vec2(1.0, 0.75);
    float near = uPull * exp(-dot(toward, toward) / 0.045);
    float turn = 2.6 * near;
    vec2 bent = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * toward * (1.0 + 0.9 * near);
    vec2 seen = uMagnet + bent / vec2(1.0, 0.75);
    // It shakes from side to side as the stains are cleared
    seen.x += 0.035 * uShake * sin(seen.y * 9.0 + 38.0 * uShakeSeconds);
    seen.y += 0.012 * uShake * sin(31.0 * uShakeSeconds);

    vec3 colour = seen == clamp(seen, vec2(0.0), vec2(1.0)) ? drawTank(seen) : vec3(0.0);
    float stain = max(readGrid(place).r, near);
    colour = turnColour(colour, 4.6 * stain * (1.0 - 0.5 * uShake)) * (1.0 + 0.25 * stain);

    // How many lines ago the beam passed, along lines that lean very slightly
    float line = seen.y * SHOWN;
    float whole = floor(line);
    float passed = mod(uLine - (whole + clamp(seen.x, 0.0, 1.0) * ACROSS), LINES);
    float lit = 1.1 * exp(-passed / 5.0) + 0.42 * exp(-passed / 60.0) + 0.42 * exp(-passed / 190.0) + 0.05;
    colour *= mix(lit, 1.0, uSteady);
    // The dark gaps between the lines, and the spot
    colour *= mix(0.78 + 0.34 * sin(3.14159 * fract(line)), 1.0, min(1.0, 1.4 * near));
    float ahead = uLine - floor(uLine);
    vec2 spot = vec2(ahead / ACROSS, (floor(uLine) + 0.5) / SHOWN);
    vec2 away = (seen - spot) * vec2(800.0, 600.0);
    float glow = uSpot * step(ahead, ACROSS) * step(uLine, SHOWN) * (1.6 * exp(-dot(away, away) / 14.0) + 0.30 * exp(-length(away) / 16.0));
    colour += vec3(0.85, 0.95, 1.0) * glow;
    // A shine on the glass, from the room
    colour += 0.035 * smoothstep(0.9, 0.0, distance(at, vec2(0.22, 0.12)));
    return colour * border;
}
`;function v(){let e=s();return{view:g({model:e,width:r.width,height:r.height}),controls:[{kind:`choice`,label:`Times slower`,options:o.map(e=>e===1?`Full speed`:e.toLocaleString(`en`)),index:()=>e.slowingIndex,onIndexChanged:t=>{e.slowingIndex=t}},{kind:`button`,label:`Clear the stains`,onPressed:e.clearStains}],glow:{colour:()=>8373480,brightness:()=>o[e.slowingIndex]===1?1.7:.9},update:e.update}}export{v as startBeam};