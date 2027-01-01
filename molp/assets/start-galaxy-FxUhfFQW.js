import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./galaxy-DkkdMUEO.js";import{c as i,l as a,o}from"./shared-B_G-Wf6c.js";var s=[`stars`,`waves`],c=9e3;function l({random:e}){let t=new Float32Array(c),n=new Float32Array(c),r=new Float32Array(c);for(let i=0;i<c;i++)t[i]=Math.min(1.15,-Math.log(1-.95*e.next())*.38+.012),n[i]=e.between(0,2*Math.PI),r[i]=e.next();let i=`stars`,a=0,o=0,s=!1,l=1,p=.85,m=e.between(0,2*Math.PI);return{radii:t,turns:n,kinds:r,get armKind(){return i},set armKind(e){i=e,s=!1,a=0},get age(){return a},get light(){return o},get speed(){return l},set speed(e){l=e},get tilt(){return p},get spin(){return m},tiltBy(e,t){p=Math.max(0,Math.min(u,p+e)),m=(m+t)%(2*Math.PI)},unwind(){s=!0},update(e){let t=e/1e3;a+=t*l,i===`stars`&&a>f&&(s=!0),o=s?Math.max(0,o-t/d):Math.min(1,o+t/d),s&&o===0&&(s=!1,a=0)}}}var u=1.35,d=1.4,f=70;function p({model:r,width:i,height:s}){let l=a({name:`galaxy`,width:i,height:s,numbers:[`uShape`,`uTilt`,`uLight`],fragment:h});l.setNumber(`uShape`,i/s);let u=o({name:`galaxy-stars`,lineCount:c,facts:{aRadius:r.radii,aTurn:r.turns,aKind:r.kinds},isLight:!0,isSoft:!0,hasRoundEnds:!0,numbers:[`uAge`,`uIsWave`,`uTilt`,`uSpin`,`uLight`],pairs:[`uSize`],place:m});u.setPair(`uSize`,i,s);let d=new e({children:[l.view,u.view]});d.cursor=`pointer`;let f=0,p=0;return n({target:d,onPressed:(e,t)=>{f=e,p=t},onMoved:(e,t)=>{r.tiltBy((p-t)/s*2.4,(f-e)/i*4),f=e,p=t}}),t(d,()=>{let{age:e,armKind:t,tilt:n,spin:i,light:a}=r;l.setNumber(`uTilt`,n),l.setNumber(`uLight`,a),l.apply(),u.setNumber(`uAge`,e),u.setNumber(`uIsWave`,+(t===`waves`)),u.setNumber(`uTilt`,n),u.setNumber(`uSpin`,i),u.setNumber(`uLight`,a),u.apply()}),d}var m=`
// How far round from the middle an arm is, at this distance out. The ends of the arms trail behind
float findArm(float radius) {
    return -2.6 * log(radius + 0.10);
}

void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    float radius = aRadius;
    // Every star goes at about the same speed, so the ones further in come round sooner
    float pace = 0.085 / (radius + 0.09);
    float turn = aTurn + pace * uAge;
    // How far the star is from the nearest of two arms. An arm of stars was made with it. A wave turns slowly, whatever the stars do
    float arm = uIsWave > 0.5 ? turn - findArm(radius) - 0.10 * uAge : aTurn - findArm(radius);
    float off = sin(arm);
    float inArm = exp(-3.6 * off * off) * smoothstep(0.05, 0.20, radius);
    // Stars crowd in toward an arm
    turn -= 0.36 * sin(2.0 * arm) * smoothstep(0.04, 0.22, radius);
    float swell = 1.0 + 0.05 * cos(2.0 * arm);
    float thick = (fract(aKind * 91.7) - 0.5) * (0.035 + 0.16 * exp(-radius * radius * 60.0));
    vec2 flat2 = radius * swell * vec2(cos(turn + uSpin), sin(turn + uSpin));
    vec2 seen = vec2(flat2.x, flat2.y * cos(uTilt) - thick * sin(uTilt));
    float nearness = 1.0 + 0.16 * flat2.y * sin(uTilt);
    from = to = 0.5 * uSize + seen * nearness * 0.47 * uSize.x;
    // Young stars are blue, and light up only in an arm. Old ones are gold, and are everywhere
    float isYoung = step(0.45, aKind) * inArm;
    float isBig = step(0.988, fract(aKind * 37.3));
    vec3 old = mix(vec3(1.0, 0.72, 0.42), vec3(1.0, 0.90, 0.74), fract(aKind * 13.1));
    vec3 young = mix(vec3(0.50, 0.68, 1.0), vec3(0.86, 0.92, 1.0), fract(aKind * 17.9));
    vec3 own = mix(old, young, isYoung);
    // Here and there along an arm, a cloud where stars are being born
    float isCloud = step(0.982, aKind) * inArm;
    own = mix(own, vec3(1.0, 0.28, 0.48), isCloud);
    width = (2.5 + 3.2 * isBig * inArm + 6.0 * isCloud) * uSize.y / 640.0 * nearness * 1.5;
    float bright = mix(0.34, 1.0, inArm) * mix(1.0, 0.75, smoothstep(0.6, 1.1, radius));
    colour = vec4(own, bright * uLight * (isCloud > 0.5 ? 0.5 : 1.0));
}
`,h=`${i}
vec3 paint(vec2 at) {
    vec2 place = (at - 0.5) * vec2(uShape, 1.0);
    vec3 colour = vec3(0.006, 0.007, 0.018) + vec3(0.010, 0.006, 0.020) * exp(-3.0 * dot(place, place));
    for (float layer = 0.0; layer < 2.0; layer++) {
        vec2 cells = place * mix(55.0, 24.0, layer) + 30.0;
        vec2 cell = floor(cells);
        float star = hash(cell + layer * 17.0);
        vec2 middle = 0.25 + 0.5 * vec2(hash(cell + 3.0), hash(cell + 9.0));
        colour += mix(vec3(0.7, 0.8, 1.0), vec3(1.0, 0.8, 0.6), hash(cell + 5.0)) * step(0.93, star) * smoothstep(0.13, 0.02, length(fract(cells) - middle)) * (0.25 + 0.6 * hash(cell + 1.0));
    }
    // The haze of all the stars that are too faint to draw
    vec2 flat2 = vec2(place.x, place.y / max(0.28, cos(uTilt))) / uShape * 2.0;
    float far = length(flat2);
    float bulge = length(vec2(place.x, place.y / mix(1.0, 0.62, uTilt / 1.4)));
    vec3 haze = vec3(0.19, 0.20, 0.36) * exp(-2.8 * far) + vec3(1.0, 0.74, 0.46) * (0.50 * exp(-19.0 * bulge) + 0.55 * exp(-900.0 * bulge * bulge));
    return colour + haze * uLight;
}
`;function g({random:e}){let t=l({random:e});return{view:p({model:t,width:r.width,height:r.height}),controls:[{kind:`choice`,label:`The arms are made of`,options:[`Stars`,`Waves`],index:()=>s.indexOf(t.armKind),onIndexChanged:e=>{t.armKind=s[e]}},{kind:`slider`,label:`Speed`,min:0,max:3,value:()=>t.speed,onValueChanged:e=>{t.speed=e}},{kind:`button`,label:`Unwind`,onPressed:t.unwind}],glow:{colour:()=>11122943,brightness:()=>.12+.4*t.light},update:t.update}}export{g as startGalaxy};