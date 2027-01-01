import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./frost-Dp9awgxj.js";import{l as i,o as a}from"./shared-B_G-Wf6c.js";var o=14e3;function s({random:e,windowHeight:t}){let n=new Float32Array(o*2),r=new Float32Array(o*2),i=new Float32Array(o),a=new Float32Array(o),s=Math.ceil(1/d),_=Math.ceil(t/d),v=new Int32Array(s*_),y=0,b=0,x=1,S=0,C=0,w=0;return E(),S=b*.5,{starts:n,ends:r,times:i,widths:a,get cold(){return x},set cold(e){x=e},get spineCount(){return y},get seconds(){return S},get thaw(){return Math.min(1,C/h)},get version(){return w},breatheOn(e,t){let a=!1;for(let o=0;o<y;o++){let s=Math.hypot((n[o*2]+r[o*2])/2-e,(n[o*2+1]+r[o*2+1])/2-t);s>g||i[o]>S||(i[o]=S+1.5+14*(1-s/g)+.15*(o*7%11),b=Math.max(b,i[o]),a=!0)}a&&w++},startAgain:T,update(e){if(e!==0){if(S<b+m){S+=e/1e3*x;return}C+=e,C>h+1500&&T()}}};function T(){E(),S=0,C=0}function E(){v.fill(0),y=0,b=0,w++;let o=0,s=[],d=2+2*t;for(let t=0;t<c;t++){let[n,r,i]=O((t+e.between(.1,.9))/c*d);s.push({x:n,y:r,heading:i+e.between(-.75,.75),curl:e.between(-.028,.028),level:0,stem:++o,parent:0,steps:0,length:Math.round(e.between(14,46)),delay:e.nextIndex(16)})}for(let t=0;s.length>0;t++){let c=[];for(let d of s){if(d.delay>0){d.delay--,c.push(d);continue}let s=d.x+Math.cos(d.heading)*u,m=d.y+Math.sin(d.heading)*u;if(y===14e3||!D(d,(d.x+s)/2,(d.y+m)/2)||!D(d,s,m))continue;let h=y++;if(n[h*2]=d.x,n[h*2+1]=d.y,r[h*2]=s,r[h*2+1]=m,i[h]=t*p,a[h]=f[d.level]*(1-.6*(d.steps/d.length)),b=i[h],d.x=s,d.y=m,d.heading+=d.curl,d.steps++,d.level<2)for(let t=-1;t<=1;t+=2){let n=d.length-d.steps,r=d.level===0?Math.min(3+n,e.between(5,17)):Math.min(1+n,3);c.push({x:s,y:m,heading:d.heading+t*l,curl:d.level===0?-t*.012:0,level:d.level+1,stem:++o,parent:d.stem,steps:0,length:Math.round(r),delay:1})}d.steps<d.length&&c.push(d)}s=c}}function D(e,t,n){let r=Math.floor(t/d),i=Math.floor(n/d);if(r<0||i<0||r>=s||i>=_)return e.level===0&&e.steps<2;let a=v[i*s+r];return a!==0&&a!==e.stem&&(a!==e.parent||e.steps!==0)?!1:(v[i*s+r]=e.stem,!0)}function O(e){return e<1?[e,0,Math.PI/2]:e<1+t?[1,e-1,Math.PI]:e<2+t?[2+t-e,t,-Math.PI/2]:[0,2+2*t-e,0]}}var c=30,l=Math.PI/3,u=.0135,d=.0062,f=[.0062,.004,.0026],p=.55,m=25,h=7e3,g=.13;function _({model:r,width:s,height:c}){let l=i({name:`frost-garden`,width:s,height:c,numbers:[`uThaw`],fragment:v}),u=a({name:`frost`,lineCount:o,spots:{aStart:r.starts,aEnd:r.ends},facts:{aTime:r.times,aWidth:r.widths},hasRoundEnds:!0,numbers:[`uSeconds`,`uSize`,`uThaw`],place:y});u.setNumber(`uSize`,s);let d=new e({children:[l.view,u.view]});d.cursor=`pointer`,n({target:d,onPressed:(e,t)=>r.breatheOn(e/s,t/s),onMoved:(e,t)=>r.breatheOn(e/s,t/s)});let f=-1;return t(d,()=>{let{seconds:e,thaw:t,version:n,spineCount:i}=r;l.setNumber(`uThaw`,t),l.apply(),u.setNumber(`uThaw`,t),u.setNumber(`uSeconds`,e),u.apply(),n!==f&&(f=n,u.showLines(i),u.resend(`aStart`),u.resend(`aEnd`),u.resend(`aTime`),u.resend(`aWidth`))}),d}var v=`
// A light that's out of focus
vec3 glow(vec2 at, vec2 middle, float size, vec3 colour) {
    float away = length((at - middle) * vec2(1.0, 1.25)) / size;
    return colour * (0.55 * smoothstep(1.0, 0.86, away) * (0.7 + 0.3 * away) + 0.35 * exp(-1.2 * away * away));
}

float hill(float x, float seed) {
    return 0.035 * sin(x * 5.0 + seed) + 0.018 * sin(x * 13.0 + seed * 2.0);
}

vec3 paint(vec2 at) {
    vec3 night = mix(vec3(0.03, 0.06, 0.17), vec3(0.13, 0.22, 0.42), smoothstep(0.0, 0.75, at.y));
    // As the sun comes up, the sky turns gold
    vec3 morning = mix(vec3(0.42, 0.58, 0.78), vec3(1.0, 0.80, 0.58), smoothstep(0.0, 0.7, at.y));
    vec3 colour = mix(night, morning, uThaw);
    colour += glow(at, vec2(0.70, 0.24), 0.085, vec3(0.75, 0.82, 0.95) * (1.0 - 0.7 * uThaw));
    // Trees, blurred, and then the snow
    float trees = 0.0;
    for (int i = 0; i < 6; i++) {
        float x = 0.04 + 0.19 * float(i) + 0.03 * sin(float(i) * 4.0);
        float tall = 0.24 + 0.09 * sin(float(i) * 2.3);
        float up = (0.80 - at.y) / tall;
        float wide = 0.085 * (1.0 - max(0.0, up));
        trees = max(trees, smoothstep(0.03, -0.03, abs(at.x - x) - wide) * smoothstep(1.08, 0.9, up));
    }
    colour = mix(colour, mix(vec3(0.025, 0.06, 0.12), vec3(0.24, 0.32, 0.36), uThaw), 0.85 * trees);
    vec3 snow = mix(vec3(0.20, 0.29, 0.48), vec3(0.95, 0.88, 0.84), uThaw);
    colour = mix(colour, snow * (1.15 - 0.4 * at.y), smoothstep(-0.02, 0.03, at.y - 0.79 - hill(at.x, 1.0)));
    vec3 lamp = vec3(1.0, 0.62, 0.25) * (1.0 - 0.75 * uThaw);
    colour += glow(at, vec2(0.28, 0.66), 0.055, lamp) + glow(at, vec2(0.36, 0.69), 0.045, lamp * 0.8) + glow(at, vec2(0.58, 0.71), 0.035, lamp * 0.6);
    return colour;
}
`,y=`
void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    float grown = clamp((uSeconds - aTime) / 0.6, 0.0, 1.0);
    from = aStart * uSize;
    to = mix(aStart, aEnd, grown) * uSize;
    // The sun melts the thin pieces first, and the edges last
    vec2 middle = vec2(0.5, 0.62);
    float chance = fract(sin(line * 12.9898) * 43758.5453);
    float lasts = 0.25 * chance + 0.45 * smoothstep(0.0, 0.7, length(aStart - middle)) + 60.0 * (aWidth - 0.0015);
    float left = 1.0 - smoothstep(lasts, lasts + 0.15, uThaw * 1.2);
    width = aWidth * uSize * (0.4 + 0.6 * grown) * left;
    // Each piece catches the light by the way it lies
    vec2 along = normalize(aEnd - aStart);
    float gleam = pow(abs(dot(along, vec2(0.80, -0.60))), 6.0);
    vec3 ice = mix(vec3(0.56, 0.70, 0.90), vec3(0.96, 0.99, 1.0), 0.25 + 0.55 * gleam + 0.2 * chance);
    colour = vec4(ice, step(0.001, grown) * left);
}
`;function b({random:e}){let t=s({random:e,windowHeight:r.height/r.width});return{view:_({model:t,width:r.width,height:r.height}),controls:[{kind:`slider`,label:`Cold`,min:.3,max:4,value:()=>t.cold,onValueChanged:e=>{t.cold=e}},{kind:`button`,label:`Clear the window`,onPressed:t.startAgain}],update:t.update}}export{b as startFrost};