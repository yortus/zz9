import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./scope-CvqGYxiE.js";import{l as i,o as a}from"./shared-B_G-Wf6c.js";function o({random:e}){let[t,n]=s[e.nextIndex(s.length)],r=.3,i=e.between(.4,1.2);return{get across(){return t},set across(e){t=e},get up(){return n},set up(e){n=e},get detune(){return r},set detune(e){r=e},get slip(){return i},turnBy(e){i=l(i+e)},update(e){i=l(i+e/1e3*r*c)}}}var s=[[2,3],[3,4],[3,5],[4,5]],c=2.2;function l(e){let t=2*Math.PI;return(e%t+t)%t}function u({model:r,width:o,height:s}){let c=i({name:`scope`,width:o,height:s,fragment:m}),l=[{size:.1,bright:.16},{size:.015,bright:1}].map(({size:e,bright:t})=>{let n=a({name:`scope-path`,lineCount:d*f,isLight:!0,isSoft:!0,numbers:[`uSize`,`uBright`,`uSlip`,`uDetune`,`uHeight`],pairs:[`uNotes`],place:p});return n.setNumber(`uHeight`,s),n.setNumber(`uSize`,e),n.setNumber(`uBright`,t),n}),u=new e({children:[c.view,...l.map(e=>e.view)]});u.cursor=`pointer`;let h=0;return n({target:u,onPressed:e=>{h=e},onMoved:e=>{r.turnBy((e-h)/o*2*Math.PI),h=e}}),t(u,()=>{let{across:e,up:t,slip:n,detune:i}=r;for(let r=0;r<l.length;r++){let a=l[r];a.setPair(`uNotes`,e,t),a.setNumber(`uSlip`,n),a.setNumber(`uDetune`,i),a.apply()}}),u}var d=720,f=4,p=`
const float LINES = ${d}.0;
const float ROUND = 6.2831853;

vec2 findSpot(float at, float slip) {
    vec2 spot = 0.36 * sin(vec2(uNotes.x * at + slip, uNotes.y * at));
    // The glass bulges, so the figure does too
    return 0.5 + spot * (1.0 + 0.16 * dot(spot, spot));
}

void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    float echo = floor(line / ${d}.0);
    float slip = uSlip - 0.045 * echo * uDetune;
    float at = mod(line, LINES) / LINES * ROUND;
    from = findSpot(at, slip) * uHeight;
    to = findSpot(at + ROUND / LINES, slip) * uHeight;
    // The beam leaves more light where it lingers
    float speed = length(uNotes * cos(vec2(uNotes.x * at + slip, uNotes.y * at)));
    float linger = clamp(1.9 / (0.55 + speed), 0.40, 1.6);
    width = uSize * uHeight * (0.85 + 0.15 * linger);
    float faded = echo > 0.0 ? 0.26 * pow(0.6, echo) * min(1.0, 8.0 * uDetune) : 1.0;
    colour = vec4(mix(vec3(0.16, 1.0, 0.50), vec3(0.75, 1.0, 0.86), clamp(linger - 0.6, 0.0, 1.0) * step(echo, 0.5) * uBright), uBright * faded * linger * 0.85);
}
`,m=`
vec3 paint(vec2 at) {
    // A dark bezel, round a screen whose sides bulge a little
    vec2 out2 = pow(abs(at - 0.5) / 0.468, vec2(6.0));
    float edge = 0.468 * (pow(out2.x + out2.y, 1.0 / 6.0) - 1.0);
    vec3 colour = vec3(0.030, 0.032, 0.036) * (1.0 - 0.5 * at.y);
    colour += vec3(0.05) * smoothstep(0.012, 0.0, abs(edge - 0.012));
    if (edge < 0.0) {
        float far = length(at - 0.5);
        colour = mix(vec3(0.010, 0.050, 0.034), vec3(0.003, 0.016, 0.012), smoothstep(0.0, 0.55, far));
        // The grid that's printed on the glass
        vec2 seen = at - 0.5;
        seen *= 1.0 - 0.14 * dot(seen, seen);
        vec2 cells = seen * 11.0;
        vec2 line = abs(fract(cells + 0.5) - 0.5) / 11.0;
        float grid = smoothstep(0.0016, 0.0004, min(line.x, line.y)) * step(max(abs(cells.x), abs(cells.y)), 4.55);
        vec2 tick = abs(fract(cells * 5.0 + 0.5) - 0.5) / 55.0;
        float ticks = step(abs(seen.y), 0.008) * smoothstep(0.0014, 0.0004, tick.x) + step(abs(seen.x), 0.008) * smoothstep(0.0014, 0.0004, tick.y);
        colour += vec3(0.03, 0.13, 0.09) * max(grid, min(1.0, ticks) * 0.9 * step(max(abs(cells.x), abs(cells.y)), 4.05));
        colour *= smoothstep(0.0, -0.05, edge) * 0.5 + 0.5;
    }
    return colour;
}
`;function h({random:e}){let t=o({random:e}),n=Array.from({length:5},(e,t)=>String(t+1));return{view:u({model:t,width:r.width,height:r.height}),controls:[{kind:`choice`,label:`Horizontal note`,options:n,index:()=>t.across-1,onIndexChanged:e=>{t.across=e+1}},{kind:`choice`,label:`Vertical note`,options:n,index:()=>t.up-1,onIndexChanged:e=>{t.up=e+1}},{kind:`slider`,label:`Out of tune`,min:0,max:1,value:()=>t.detune,onValueChanged:e=>{t.detune=e}}],glow:{colour:()=>4652956,brightness:()=>.5},update:t.update}}export{h as startScope};