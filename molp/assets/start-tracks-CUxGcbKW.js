import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./tracks-ByuAZWzZ.js";import{l as i,o as a}from"./shared-B_G-Wf6c.js";var o=1.3;function s({random:e,chamberWidth:t}){let n=new Float32Array(31680),r=new Float32Array(15840).fill(c),i=new Float32Array(72),a=new Float32Array(6).fill(l),o=Array.from({length:72},()=>({x:0,y:0,heading:0,momentum:1,length:0,charge:0,startTime:0})),s=0,f=.6,p=.5,m=0,h=.4,g=1/0;return{points:n,times:r,charges:i,ages:a,get version(){return s},get magnet(){return f},set magnet(e){if(e!==f){f=e;for(let e=0;e<72;e++)i[e]!==0&&y(e);s++}},get energy(){return p},set energy(e){p=e},get brightness(){let e=0;for(let t=0;t<6;t++)e+=Math.min(1,a[t]/.5)*Math.max(0,1-a[t]/l)**2;return 1-Math.exp(-.8*e)},collide:_,update(n){let r=n/1e3;g+=r;for(let e=0;e<6;e++)a[e]=Math.min(l,a[e]+r);h-=r,h<=0&&_(e.between(.22,.55)*t,e.between(.25,.75))}};function _(t,n){if(g<u)return;g=0,h=e.between(2.6,4.2);let r=m*12;a[m]=0,m=(m+1)%6;for(let e=0;e<12;e++)i[r+e]=0;let o=e.between(-.05,.05),c=Math.max(.05,t)+.05,l=.16;v(r,{x:t-c,y:n-c*Math.sin(o),heading:o,momentum:60,length:c/Math.cos(o),charge:1,startTime:0},l);let d=3+Math.round(p*4)+e.nextIndex(2);for(let i=1;i<=d;i++){let a=o+e.between(-1,1)*(1.9-1.1*p)*(.3+.7*e.next());v(r+i,{x:t,y:n,heading:a,momentum:(.35+1.3*e.next())*(.6+1.6*p),length:e.between(.6,1.5),charge:i%2==0?1:-1,startTime:l})}let f=e.between(.12,.3),_=o+e.between(-.7,.7);for(let i of[-1,1])v(r+d+(i<0?1:2),{x:t+Math.cos(_)*f,y:n+Math.sin(_)*f,heading:_+i*e.between(.08,.3),momentum:e.between(.5,1.5),length:e.between(.5,1.1),charge:i,startTime:l+.8*f});let y=e.between(.35,.8);v(r+d+3,{x:t-c*(1-y),y:n-c*(1-y)*Math.sin(o),heading:o-e.between(.3,1.1),momentum:e.between(.05,.11),length:e.between(.35,.6),charge:-1,startTime:l*y}),s++}function v(e,t,n){o[e]=t,i[e]=t.charge,y(e,n)}function y(e,t){let{heading:i,momentum:a,length:s,charge:c,startTime:l}=o[e],{x:u,y:p}=o[e],m=i,h=s/219,g=t===void 0?Math.min(1-l,s*.62):t-l;for(let t=0;t<220;t++){let i=e*220+t,o=t/219;n[i*2]=u,n[i*2+1]=p,r[i]=l+g*o;let s=a*(1-.93*o);m+=c*f*d*h/s,u+=Math.cos(m)*h,p+=Math.sin(m)*h}}}var c=2,l=9,u=.35,d=3.4;function f({model:r,width:o,height:s}){let c=i({name:`tracks`,width:o,height:s,numbers:[`uShape`],fragment:m});c.setNumber(`uShape`,o/s),c.apply();let l=new Float32Array(18),u=new Float32Array(216),d=a({name:`tracks-bubbles`,lineCount:15840,spots:{aPoint:r.points},facts:{aTime:r.times},isLight:!0,isSoft:!0,hasRoundEnds:!0,numbers:[`uHeight`],tripleLists:{uAges:6,uCharges:72},place:p});d.setNumber(`uHeight`,s);let f=new e({children:[c.view,d.view]});f.cursor=`pointer`,n({target:f,onPressed:(e,t)=>r.collide(e/s,t/s)});let h=-1;return t(f,()=>{for(let e=0;e<6;e++)l[e*3]=r.ages[e];if(d.setTripleList(`uAges`,l),r.version!==h){h=r.version;for(let e=0;e<r.charges.length;e++)u[e*3]=r.charges[e];d.setTripleList(`uCharges`,u),d.resend(`aPoint`),d.resend(`aTime`)}d.apply()}),f}var p=`
float pick(float a) {
    return fract(sin(a * 127.1) * 43758.5453);
}

void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    int track = int(line / 220.0);
    float age = uAges[track / 12].x;
    float charge = uCharges[track].x;
    float since = age - aTime * ${o.toFixed(2)};
    from = to = vec2(-10.0);
    width = 0.0;
    colour = vec4(0.0);
    if (charge == 0.0 || since < 0.0 || age > 8.9) return;
    float one = pick(line);
    // Bubbles grow, and rise a little as they do
    vec2 shake = (vec2(one, pick(line + 0.5)) - 0.5) * 0.0045;
    from = to = (aPoint + shake - vec2(0.0, 0.0016 * since * one)) * uHeight;
    float grown = 1.0 - exp(-3.0 * since);
    width = (0.0055 + 0.0060 * one * grown + 0.010 * exp(-6.0 * since)) * uHeight;
    vec3 own = charge > 0.0 ? vec3(1.0, 0.80, 0.56) : vec3(0.52, 0.80, 1.0);
    float faded = 1.0 - smoothstep(4.5, 8.9, age);
    colour = vec4(mix(own, vec3(1.0), 0.8 * exp(-5.0 * since)), (0.45 + 0.5 * one + 0.7 * exp(-5.0 * since)) * faded);
}
`,m=`
float pick(vec2 cell) {
    return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}

vec3 paint(vec2 at) {
    vec2 place = (at - 0.5) * vec2(uShape, 1.0);
    vec3 colour = mix(vec3(0.026, 0.044, 0.082), vec3(0.006, 0.010, 0.026), smoothstep(0.05, 0.72, length(place)));
    // Specks in the liquid
    vec2 cells = at * vec2(uShape, 1.0) * 60.0;
    float speck = pick(floor(cells));
    colour += vec3(0.20, 0.28, 0.40) * step(0.965, speck) * smoothstep(0.12, 0.02, length(fract(cells) - 0.2 - 0.6 * vec2(pick(floor(cells) + 2.0), pick(floor(cells) + 6.0)))) * 0.6;
    // The crosses on the window, to measure from
    vec2 grid = place / 0.27;
    vec2 off = abs(fract(grid + 0.5) - 0.5) * 0.27;
    float cross2 = max(step(off.x, 0.0011) * step(off.y, 0.014), step(off.y, 0.0011) * step(off.x, 0.014));
    return colour + vec3(0.16, 0.20, 0.27) * cross2;
}
`;function h({random:e}){let t=s({random:e,chamberWidth:r.width/r.height});return{view:f({model:t,width:r.width,height:r.height}),controls:[{kind:`slider`,label:`Magnetic field`,min:-1,max:1,value:()=>t.magnet,onValueChanged:e=>{t.magnet=e}},{kind:`slider`,label:`Energy`,min:0,max:1,value:()=>t.energy,onValueChanged:e=>{t.energy=e}}],glow:{colour:()=>9422079,brightness:()=>.12+.45*t.brightness},update:t.update}}export{h as startTracks};