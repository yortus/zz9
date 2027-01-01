import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import"./lib-Z3fdNtvF.js";import{t as n}from"./Text-D3QREUD_.js";import"./src-DklFogWe.js";import{t as r}from"./seed-head-C4YiKBMx.js";import{l as i,o as a}from"./shared-B_G-Wf6c.js";var o=1100,s=180*(3-Math.sqrt(5)),c=[0,21,34,55];function l({random:e}){let t=s,n=t,r=t,i=0,a=e.between(9e3,14e3),o=e.nextIndex(400);return{spiralCount:34,get angle(){return t},set angle(e){t=Math.max(136,Math.min(139,e)),i=0,a=f},get nextSeed(){return o%1},get seedsPassed(){return Math.floor(o)},update(c){if(c===0)return;if(o=(o+c/u)%p,i>0){i=Math.max(0,i-c);let e=1-i/d;t=n+(r-n)*e*e*(3-2*e);return}if(a-=c,a>0)return;let l=Math.abs(t-s)<1e-6;n=t,r=l?s+(e.next()<.5?-1:1)*e.between(.25,1.1):s,i=d,a=l?5e3:e.between(12e3,18e3)}}}var u=900,d=9e3,f=25e3,p=21420;function m({model:r,width:s,height:c}){let l=Math.min(s,c),u=i({name:`seed-head-ground`,width:s,height:c,fragment:g}),d=a({name:`seed-head`,lineCount:2*h+o,hasRoundEnds:!0,numbers:[`uAngle`,`uNextSeed`,`uSeedsPassed`,`uSpirals`,`uReach`],pairs:[`uMiddle`],place:_});d.setNumber(`uReach`,l*.3),d.setPair(`uMiddle`,s/2,c*.465);let f=new n({text:``,x:s/2,y:c*.957,anchor:.5,resolution:2,style:{fontFamily:`Georgia, serif`,fontSize:l*.034,fill:16049860}}),p=new e({children:[u.view,d.view,f]}),m=-1;return t(p,()=>{let{angle:e,spiralCount:t,nextSeed:n,seedsPassed:i}=r;d.setNumber(`uAngle`,e*Math.PI/180),d.setNumber(`uNextSeed`,n),d.setNumber(`uSeedsPassed`,i),d.setNumber(`uSpirals`,t),d.apply();let a=Math.round(e*100);a!==m&&(m=a,f.text=`${(a/100).toFixed(2)}°`)}),p}var h=68,g=`
vec3 paint(vec2 at) {
    float reach = length(at - vec2(0.5, 0.465));
    vec3 colour = mix(vec3(0.13, 0.25, 0.27), vec3(0.03, 0.07, 0.10), smoothstep(0.1, 0.75, reach));
    // The flower's soft shadow
    return colour * (1.0 - 0.45 * smoothstep(0.52, 0.36, length(at - vec2(0.51, 0.485))));
}
`,_=`
const float PETALS = ${h}.0;
const float SEEDS = ${o}.0;

void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    if (line < 2.0 * PETALS) {
        // The petals keep to an even ring, whatever the seeds do
        float petal = floor(line / 2.0);
        // The tip first, so that the wide part covers its round end
        float isTip = 1.0 - mod(line, 2.0);
        float isFront = step(PETALS / 2.0, petal);
        float angle = (petal + 0.5 * isFront) / (PETALS / 2.0) * 6.28318 + 0.05 * sin(petal * 9.0);
        vec2 out_ = vec2(cos(angle), sin(angle));
        float tip = uReach * (1.52 + 0.05 * sin(petal * 5.0) - 0.09 * isFront);
        float widest = uReach * 1.16;
        float along = 0.5 * (isTip + end);
        from = uMiddle + out_ * mix(uReach * 0.8, widest, isTip);
        to = uMiddle + out_ * mix(widest, tip, isTip);
        // The two lines are as wide as each other where they meet
        width = uReach * mix(0.10, 0.19, 1.0 - abs(2.0 * along - 1.0));
        width *= 1.0 - 0.75 * isTip * end;
        vec3 gold = mix(vec3(0.88, 0.40, 0.05), vec3(1.0, 0.80, 0.20), smoothstep(0.1, 0.45, along));
        colour = vec4(gold * (0.70 + 0.24 * isFront + 0.06 * sin(petal * 3.0)), 1.0);
        return;
    }
    // The oldest seeds first, at the edge, so that a newer one lies over them
    float old = SEEDS - 1.0 - (line - 2.0 * PETALS);
    float age = old + uNextSeed;
    float number = uSeedsPassed - old;
    float part = sqrt(age / SEEDS);
    float angle = age * uAngle;
    vec2 out_ = vec2(cos(angle), sin(angle));
    float reach = uReach * part;
    float size = uReach / sqrt(SEEDS) * mix(0.75, 1.62, smoothstep(0.0, 0.35, part)) * smoothstep(0.0, 3.0, age);
    from = uMiddle + out_ * (reach - 0.32 * size);
    to = uMiddle + out_ * (reach + 0.32 * size);
    width = size * 0.95;
    // Green buds in the middle, then open gold ones, then ripe brown seeds
    vec3 bud = mix(vec3(0.42, 0.52, 0.20), vec3(0.93, 0.66, 0.20), smoothstep(0.12, 0.42, part));
    vec3 seed = mix(bud, vec3(0.34, 0.19, 0.12), smoothstep(0.40, 0.66, part));
    seed *= 0.86 + 0.22 * end;
    if (uSpirals > 0.5) {
        // Every seed is a fixed count from the next in its spiral. Three spirals in turn are light, middling and dark
        float spiral = mod(number + 21420.0, uSpirals);
        float shade = mod(spiral, 3.0);
        vec3 light = shade < 0.5 ? vec3(1.0, 0.86, 0.50) : shade < 1.5 ? vec3(0.86, 0.42, 0.18) : vec3(0.36, 0.14, 0.12);
        seed = mix(seed, light * (0.84 + 0.22 * end), 0.78 * smoothstep(0.10, 0.34, part));
    }
    colour = vec4(seed, 1.0);
}
`;function v({random:e}){let t=l({random:e});return{view:m({model:t,width:r.width,height:r.height}),controls:[{kind:`slider`,label:`Angle`,min:136,max:139,value:()=>t.angle,onValueChanged:e=>{t.angle=e}},{kind:`choice`,label:`Highlight spirals`,options:c.map(e=>e===0?`None`:String(e)),index:()=>c.indexOf(t.spiralCount),onIndexChanged:e=>{t.spiralCount=c[e]}}],update:t.update}}export{v as startSeedHead};