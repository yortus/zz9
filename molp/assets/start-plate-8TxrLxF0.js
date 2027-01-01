import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import{d as r,t as i,u as a}from"./audio90-sound-CETyAnVx.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as o}from"./plate-_sMWkGB2.js";import{l as s,o as c}from"./shared-B_G-Wf6c.js";function l({random:e}){let t=new Float32Array(2*u),n=[1,1],r=e.nextIndex(h.length),i,a=0,o=0,s=0,c=0;return m(),p(),{get noteIndex(){return r},set noteIndex(e){r=e,p()},grains:t,mix:n,get shaking(){return a},get strokeCount(){return o},get finger(){return i},touch(e,t){let n=i===void 0;i={x:O(e),y:O(t)},C(i.x,i.y),n&&l()},letGo(){i=void 0},scatter:m,update(e){if(e===0)return;s=Math.max(0,s-e),s===0&&(c+=e,i===void 0?c>=f&&(r=(r+1)%h.length,p()):l());let t=s>0;a+=(+!!t-a)*(1-Math.exp(-e/(t?g:_))),a>v&&w(e/1e3)}};function l(){o++,s=d,c=0}function p(){n[0]=1,n[1]=e.next()<.5?-1:1,i!==void 0&&C(i.x,i.y),l()}function m(){for(let n=0;n<t.length;n++)t[n]=e.next()}function C(e,t){let{across:i,along:a}=h[r],o=E(i,e)*E(a,t),s=E(a,e)*E(i,t),c=Math.hypot(o,s);c<1e-4||(n[0]=Math.SQRT2*s/c,n[1]=-Math.SQRT2*o/c)}function w(i){let{across:o,along:s}=h[r],[c,l]=n,u=1-Math.exp(-y*a*i),d=b*Math.sqrt(i)*a;for(let n=0;n<t.length;n+=2){let r=t[n],i=t[n+1],a=E(o,r),f=E(o,i),p=E(s,r),m=E(s,i),h=c*a*m+l*p*f,g=-Math.PI*(c*o*D(o,r)*m+l*s*D(s,r)*f),_=-Math.PI*(c*s*a*D(s,i)+l*o*p*D(o,i)),v=u*h/(g*g+_*_+S),y=d*(Math.abs(h)+x);t[n]=k(r-v*g+(e.next()-.5)*y),t[n+1]=k(i-v*_+(e.next()-.5)*y)}}}var u=5200,d=2600,f=7500,p=48,m=5,h=[[1,2],[0,3],[1,3],[2,3],[1,4],[2,4],[3,4],[3,5]].map(([e,t])=>({across:e,along:t,note:p+12*Math.log2((e**2+t**2)/m)})),g=220,_=420,v=.02,y=1.7,b=.32,x=.05,S=3,C=1024,w=Float32Array.from({length:2*C},(e,t)=>Math.cos(t*Math.PI/C)),T=Float32Array.from({length:2*C},(e,t)=>Math.sin(t*Math.PI/C));function E(e,t){return w[Math.round(e*t*C)%(2*C)]}function D(e,t){return T[Math.round(e*t*C)%(2*C)]}function O(e){return Math.min(1,Math.max(0,e))}function k(e){return e<0?Math.min(1,-e):e>1?Math.max(0,2-e):e}var A=i({oscillator:{wave:`saw`,unison:2,detune:.05,spread:.4},filter:{mode:`lowpass12`,cutoffHz:700,keyTrack:.35},vibrato:{semitones:.07,hz:5,delayMs:500},envelope:{attackMs:280,decayMs:0,sustain:1,releaseMs:1100},lengthMs:d,maxVoices:2,volume:.38,reverb:.45});function j({playSound:n,strokeCount:i,note:o}){let s=new e;s.label=`plate-audio`;let c=r({watch:i,when:a,react:()=>{n(A,{note:o()})}});return t(s,c),s}function M({model:r,width:i,height:a}){let o=s({name:`plate`,width:i,height:a,fragment:F,numbers:[`uShaking`,`uFingerShown`],pairs:[`uLines`,`uMix`,`uFinger`]}),l=[{size:.0056,isShadow:1},{size:.0042,isShadow:0}].map(({size:e,isShadow:t})=>{let n=c({name:`plate-sand`,lineCount:u,spots:{aGrain:r.grains},hasRoundEnds:!0,numbers:[`uHeight`,`uSize`,`uIsShadow`],place:P});return n.setNumber(`uHeight`,a),n.setNumber(`uSize`,e),n.setNumber(`uIsShadow`,t),n.apply(),n}),d=new e({children:[o.view,...l.map(e=>e.view)]});return d.cursor=`pointer`,n({target:d,onPressed:f,onMoved:f,onReleased:r.letGo}),t(d,()=>{let{noteIndex:e,mix:t,shaking:n,finger:i}=r,{across:a,along:s}=h[e];o.setPair(`uLines`,a,s),o.setPair(`uMix`,t[0],t[1]),o.setNumber(`uShaking`,n),o.setNumber(`uFingerShown`,i===void 0?0:1),i!==void 0&&o.setPair(`uFinger`,i.x,i.y),o.apply();for(let e=0;e<l.length;e++)l[e].resend(`aGrain`)}),d;function f(e,t){r.touch((e/i-N)/(1-2*N),(t/a-N)/(1-2*N))}}var N=.045,P=`
void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    float one = fract(sin(line * 12.9898) * 43758.5453);
    from = to = (${N} + (1.0 - 2.0 * ${N}) * aGrain + uIsShadow * vec2(0.0018, 0.0026)) * uHeight;
    width = uSize * (0.75 + 0.5 * one) * uHeight;
    vec3 sand = mix(vec3(0.86, 0.70, 0.45), vec3(1.0, 0.93, 0.76), one);
    colour = uIsShadow > 0.5 ? vec4(0.0, 0.0, 0.02, 0.35) : vec4(sand, 1.0);
}
`,F=`
const float EDGE = ${N};

float pick(vec2 cell) {
    return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}

vec3 paint(vec2 at) {
    vec2 place = (at - EDGE) / (1.0 - 2.0 * EDGE);
    vec2 past = max(-place, place - 1.0);
    float outside = max(past.x, past.y);
    // The dark cloth that it stands on, with the plate's shadow
    vec3 colour = vec3(0.050, 0.046, 0.056) * (0.85 + 0.3 * pick(floor(at * 300.0)));
    vec2 shade = max(-(place - vec2(0.012, 0.018)), place - vec2(0.012, 0.018) - 1.0);
    colour *= smoothstep(-0.01, 0.035, max(shade.x, shade.y)) * 0.75 + 0.25;
    if (outside < 0.0) {
        // Brushed metal, in fine lines across it, with a broad shine
        float brush = pick(vec2(floor(place.y * 520.0), floor(place.x * 5.0 + 3.0 * pick(vec2(floor(place.y * 520.0), 1.0)))));
        float shine = exp(-pow((place.x + 0.55 * place.y - 0.62) / 0.42, 2.0));
        colour = vec3(0.105, 0.125, 0.165) + vec3(0.055, 0.060, 0.072) * shine + 0.018 * (brush - 0.5);
        vec2 first = cos(3.14159265 * uLines * place);
        vec2 second = cos(3.14159265 * uLines.yx * place);
        float height = 0.5 * (uMix.x * first.x * first.y + uMix.y * second.x * second.y);
        colour += uShaking * (height > 0.0 ? vec3(0.085, 0.060, 0.030) : vec3(0.020, 0.055, 0.110)) * min(1.0, abs(height) * 1.3);
        float edge = -outside;
        colour += vec3(0.16, 0.17, 0.19) * smoothstep(0.006, 0.0, edge) * (past.y > past.x ? (place.y < 0.5 ? 1.0 : 0.25) : 0.55);
        // The finger, as a ring that shines
        float far = length(place - uFinger);
        colour += uFingerShown * vec3(1.0, 0.62, 0.30) * (0.9 * exp(-pow((far - 0.030) / 0.0035, 2.0)) + 0.22 * exp(-pow(far / 0.035, 2.0)));
    }
    return colour;
}
`;function I({random:t,playSound:n}){let r=l({random:t});return{view:new e({children:[M({model:r,width:o.width,height:o.height}),j({playSound:n,strokeCount:()=>r.strokeCount,note:()=>h[r.noteIndex].note})]}),controls:[{kind:`choice`,label:`Note`,options:h.map((e,t)=>String(t+1)),index:()=>r.noteIndex,onIndexChanged:e=>{r.noteIndex=e}},{kind:`button`,label:`Scatter the sand`,onPressed:r.scatter}],update:r.update}}export{I as startPlate};