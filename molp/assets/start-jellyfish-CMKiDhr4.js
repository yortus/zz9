import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./jellyfish-Bo5NqEwQ.js";import{l as i,o as a}from"./shared-B_G-Wf6c.js";var o=9;function s({random:e,waterWidth:t}){let n=new Float32Array(21),r=new Float32Array(21),i=new Float32Array(7),a=new Float32Array(7),s=new Float32Array(7),h=new Float32Array(7),g=new Float32Array(2268),_=1,v=0,y=0,b=0,x=0,S=0,C=Array.from({length:7},(t,n)=>.055+.085*(n/6)**1.4+e.between(0,.012));for(let i=0;i<7;i++){let l=i*3%7;n[i*3]=(l+e.between(.25,.75))/7*t,s[i]=.27+.5*((i*5%7+e.next())/7),n[i*3+1]=s[i],n[i*3+2]=C[i],r[i*3]=c+e.between(-.6,.6),r[i*3+2]=e.next(),a[i]=e.next(),h[i]=e.between(.85,1.15)*(.075/C[i])**.35;for(let e=0;e<o;e++)for(let t=0;t<18;t++){let a=p(i,e,t);g[a]=n[i*3]-Math.cos(r[i*3])*t*C[i]*u,g[a+1]=n[i*3+1]-Math.sin(r[i*3])*t*C[i]*u}}for(let e=0;e<50;e++)w(.033);return{bells:n,poses:r,arms:g,daylight:.35,get pulse(){return _},set pulse(e){_=e},get version(){return v},get seconds(){return y},callTo(e,t){b=e,x=t,S=f},update(e){e!==0&&(S=Math.max(0,S-e),w(Math.min(e,50)/1e3))}};function w(e){y+=e,v++;for(let t=0;t<7;t++){T(t,e);for(let n=0;n<o;n++)E(t,n,e)}}function T(e,o){let c=n[e*3+2];a[e]=(a[e]+o*.42*h[e]*_)%1;let l=a[e],u=l<d?Math.sin(l/d*(Math.PI/2)):Math.cos((l-d)/(1-d)*(Math.PI/2))**2;r[e*3+1]=u,i[e]*=Math.exp(-.75*o);let f=n[e*3],p=n[e*3+1],g=s[e]+.07*Math.sin(y*.07+e*1.7),v=S>0?1.5:.3+1.1*m(g-.1,g+.1,p);l<d&&(i[e]+=.8*_*v*c*o/d);let C=.8*Math.sin(y*.11+e*2.1),w=-1;if(C+=2.4*m(.2,0,f)-2.4*m(t-.2,t,f),S>0){let e=Math.max(.05,Math.hypot(b-f,x-p));C+=2.6*(b-f)/e,w=2.6*(x-p)/e}let T=r[e*3],E=Math.atan2(Math.sin(Math.atan2(w,C)-T),Math.cos(Math.atan2(w,C)-T));r[e*3]=T+E*Math.min(1,(.1+2.2*i[e])*o*(S>0?3:1.6));let D=.8*c;n[e*3]+=(Math.cos(r[e*3])*i[e]+.12*(m(D+.1,D,f)-m(t-D-.1,t-D,f)))*o,n[e*3+1]+=(Math.sin(r[e*3])*i[e]+.85*c*_+.12*(m(D+.1,D,p)-m(.9-D,1-D,p)))*o;for(let t=0;t<7;t++){if(t===e)continue;let r=n[e*3]-n[t*3],i=n[e*3+1]-n[t*3+1],a=1.3*(c+n[t*3+2]),s=Math.hypot(r,i);s>=a||s===0||(n[e*3]+=r/s*(a-s)*.6*o,n[e*3+1]+=i/s*(a-s)*.6*o)}}function E(e,t,i){let a=n[e*3+2],s=r[e*3],c=r[e*3+1],d=t>=o-l,f=(d?(t-o+l-(l-1)/2)*.24:t/(o-l-1)*2-1)*a*(.96-.3*c),m=a*u*(d?.62:.8+.35*Math.sin(t*2.7+e)),h=d?.35*a:0,_=p(e,t,0);g[_]=n[e*3]-Math.sin(s)*f+Math.cos(s)*h,g[_+1]=n[e*3+1]+Math.cos(s)*f+Math.sin(s)*h;for(let n=1;n<18;n++){let r=_+2,o=Math.sin(y*1.1+n*.42+t*1.3+e*2)*.05*a,c=.55/n;g[r]+=(-Math.cos(s)*c*a+Math.cos(s+Math.PI/2)*o)*i,g[r+1]+=(-Math.sin(s)*c*a+Math.sin(s+Math.PI/2)*o+.6*a)*i;let l=g[r]-g[_],u=g[r+1]-g[_+1],d=Math.hypot(l,u)||1;d>m&&(g[r]=g[_]+l/d*m,g[r+1]=g[_+1]+u/d*m),_=r}}}var c=-Math.PI/2,l=3,u=.25,d=.24,f=8e3;function p(e,t,n){return((e*o+t)*18+n)*2}function m(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function h({model:r,width:o,height:s}){let c=i({name:`jellyfish`,width:o,height:s,numbers:[`uSeconds`,`uDaylight`],pairs:[`uWater`],tripleLists:{uBells:7,uPoses:7},fragment:_});c.setPair(`uWater`,o/s,1);let l=a({name:`jellyfish-arms`,lineCount:1133,paths:{aArm:r.arms},isLight:!0,numbers:[`uDepth`,`uDaylight`],tripleLists:{uPoses:7},place:v});l.setNumber(`uDepth`,s);let u=new e({children:[c.view,l.view]});u.cursor=`pointer`,n({target:u,onPressed:(e,t)=>r.callTo(e/s,t/s),onMoved:(e,t)=>r.callTo(e/s,t/s)});let d=r.version;return t(u,()=>{let{bells:e,poses:t,seconds:n,daylight:i,version:a}=r;c.setTripleList(`uBells`,e),c.setTripleList(`uPoses`,t),c.setNumber(`uSeconds`,n),c.setNumber(`uDaylight`,i),c.apply(),l.setTripleList(`uPoses`,t),l.setNumber(`uDaylight`,i),l.apply(),a!==d&&(d=a,l.resend(`aArm`))}),u}var g=`
vec3 findColour(float number) {
    vec3 rose = vec3(1.0, 0.46, 0.62);
    vec3 gold = vec3(1.0, 0.70, 0.42);
    vec3 blue = vec3(0.45, 0.80, 1.0);
    return number < 0.5 ? mix(rose, gold, number * 2.0) : mix(gold, blue, smoothstep(0.5, 0.75, number));
}
`,_=`
const int COUNT = 7;
${g}

float speckle(vec2 cell) {
    return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}

// Specks that drift in the water, in squares of this size
float paintSpecks(vec2 place, float size, float speed) {
    vec2 at = place / size + vec2(0.06 * sin(uSeconds * 0.2), uSeconds * speed);
    vec2 cell = floor(at);
    vec2 middle = vec2(speckle(cell), speckle(cell + 7.0)) * 0.7 + 0.15;
    float bright = speckle(cell + 3.0);
    return smoothstep(0.045, 0.0, length(at - cell - middle)) * step(0.55, bright) * bright;
}

vec3 paint(vec2 at) {
    vec2 place = at * uWater;
    vec3 dark = mix(vec3(0.012, 0.035, 0.09), vec3(0.004, 0.010, 0.035), at.y);
    vec3 lit = mix(vec3(0.10, 0.42, 0.58), vec3(0.015, 0.10, 0.22), smoothstep(0.0, 1.0, at.y));
    vec3 colour = mix(dark, lit, uDaylight);
    // Shafts of light from the surface
    float slant = place.x + 0.35 * place.y;
    float shafts = sin(slant * 9.0 + 0.15 * uSeconds) + sin(slant * 15.0 - 0.11 * uSeconds + 1.0) + sin(slant * 23.0 + 0.19 * uSeconds);
    colour += vec3(0.10, 0.22, 0.24) * uDaylight * smoothstep(0.4, 2.6, shafts) * (1.0 - at.y) * (1.0 - at.y);
    colour += vec3(0.35, 0.50, 0.55) * (0.35 * paintSpecks(place, 0.045, 0.05) + 0.6 * paintSpecks(place + 3.0, 0.085, 0.08));
    for (int i = 0; i < COUNT; i++) {
        vec3 bell = uBells[i];
        vec3 pose = uPoses[i];
        vec2 away = (place - bell.xy) / bell.z;
        float far = dot(away, away);
        if (far > 16.0) continue;
        vec3 own = findColour(pose.z);
        // A glow in the water all round it
        colour += own * 0.10 * exp(-0.55 * far) * (1.0 - 0.5 * uDaylight);
        vec2 ahead = vec2(cos(pose.x), sin(pose.x));
        float up = dot(away, ahead);
        float across = dot(away, vec2(-ahead.y, ahead.x));
        // Squeezed, the bell is narrower and taller
        float wide = 1.05 - 0.30 * pose.y;
        float tall = 0.92 + 0.26 * pose.y;
        float level = up / tall;
        if (level > 1.05 || level < -0.2 || abs(across) > 1.4) continue;
        // Its side curves in again below its widest part
        float side = wide * sqrt(max(0.0, 1.0 - level * level * (level > 0.0 ? 1.0 : 9.0))) ;
        // The lower edge is scalloped, seen from a little below
        float turn = asin(clamp(across / max(side, 1e-3), -1.0, 1.0));
        float rim = -0.06 + 0.10 * cos(turn) * -1.0 + 0.025 * cos(turn * 16.0);
        float soft = 0.004 / bell.z;
        float inside = smoothstep(soft, -soft, abs(across) - side) * smoothstep(rim - soft, rim + soft, level);
        if (inside <= 0.0) continue;
        float edge = 1.0 - cos(turn);
        // Thin in the middle, and brighter where you look along its skin
        float skin = 0.16 + 0.55 * edge * edge + 0.30 * smoothstep(0.55, 1.0, level);
        float ribs = pow(0.5 + 0.5 * cos(turn * 16.0), 8.0) * smoothstep(0.75, 0.0, level) * 0.22;
        float hem = smoothstep(0.10, 0.0, level - rim) * 0.42;
        // Four rings inside it, near the top
        float ring = 0.0;
        for (int j = 0; j < 3; j++) {
            vec2 to = vec2(across - (float(j) - 1.0) * 0.36 * wide, level - 0.42 + 0.06 * abs(float(j) - 1.0));
            ring += smoothstep(0.075, 0.02, abs(length(to * vec2(1.0, 1.35)) - 0.15));
        }
        vec3 light = own * (skin + ribs + hem) + mix(own, vec3(1.0), 0.45) * 0.42 * ring;
        float gleam = smoothstep(0.24, 0.0, length(vec2(across + 0.38 * wide, (level - 0.62) * 1.4)));
        light += vec3(0.9, 1.0, 1.0) * 0.22 * gleam;
        colour = mix(colour, colour * 0.55 + light, inside);
    }
    return colour;
}
`,v=`
const float POINTS = 18.0;
const float ARMS = 9.0;
${g}

void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    float point = mod(line, POINTS);
    float arm = floor(line / POINTS);
    int jellyfish = int(arm / ARMS);
    float inJellyfish = mod(arm, ARMS);
    from = aArmFrom * uDepth;
    to = aArmTo * uDepth;
    float along = (point + end) / (POINTS - 1.0);
    float isFrill = step(ARMS - 3.5, inJellyfish);
    float nearness = float(jellyfish) / 6.0;
    width = mix(1.0, 2.0, nearness) * mix(1.0 - 0.5 * along, 3.6 * (1.0 - along) + 1.2 * abs(sin(9.0 * along + inJellyfish)), isFrill);
    float bright = mix(0.75, 0.36, isFrill) * (1.0 - along) * mix(0.6, 1.0, nearness) * (1.0 - 0.35 * uDaylight);
    colour = vec4(findColour(uPoses[jellyfish].z), bright);
    // The line from one arm's tip to the next arm's top isn't part of either
    if (point > POINTS - 1.5) {
        to = from;
        colour.a = 0.0;
    }
}
`;function y({random:e}){let t=s({random:e,waterWidth:r.width/r.height});return{view:h({model:t,width:r.width,height:r.height}),controls:[{kind:`slider`,label:`Pulse rate`,min:.3,max:2.2,value:()=>t.pulse,onValueChanged:e=>{t.pulse=e}},{kind:`slider`,label:`Daylight`,min:0,max:1,value:()=>t.daylight,onValueChanged:e=>{t.daylight=e}}],update:t.update}}export{y as startJellyfish};