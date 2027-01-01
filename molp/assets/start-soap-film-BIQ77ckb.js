import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./soap-film-CLqKz5B6.js";import{l as i}from"./shared-B_G-Wf6c.js";function a({random:e,sheetWidth:t}){let n=new Float32Array(120),r=new Float32Array(40),i=new Float32Array(40),a=new Float32Array(40),f=new Uint8Array(40),p=22,m=0;for(let t=0;t<40;t++)_(t),r[t]=+(t<p),a[t]=e.between(-1,1);for(let e=0;e<60;e++)v(.2);y();let h={bubbles:n,get bubbleCount(){return p},set bubbleCount(e){p=Math.round(Math.max(4,Math.min(40,e)))},stir:.4,get flowSeconds(){return m},popAt(e,t){let r=-1,i=1/0;for(let a=0;a<40;a++){let o=(e-n[a*3])**2+(t-n[a*3+1])**2-n[a*3+2];o>=i||(i=o,r=a)}f[r]=1},update(e){if(e!==0){m+=e/1e3;for(let t=0;t<40;t++){g(t,e),i[t]+=a[t]*(e/d);let r=h.stir*u*e;n[t*3]+=Math.cos(i[t])*r,n[t*3+1]+=Math.sin(i[t])*r}v(Math.min(.2,e/s)),y()}}};return h;function g(e,t){if(!(f[e]===1||e>=p)){r[e]=Math.min(1,r[e]+t/c);return}r[e]=Math.max(0,r[e]-t/l),!(r[e]>0||f[e]===0)&&(f[e]=0,_(e))}function _(r){n[r*3]=e.between(.05,.95)*t,n[r*3+1]=e.between(.05,.95),i[r]=e.between(0,2*Math.PI)}function v(e){let i=o*Math.sqrt(t/p);for(let t=0;t<40;t++)if(r[t]!==0)for(let a=t+1;a<40;a++){if(r[a]===0)continue;let o=n[a*3]-n[t*3],s=n[a*3+1]-n[t*3+1],c=Math.sqrt(o*o+s*s);if(c>=i||c===0)continue;let l=(i-c)/c*.5*e*Math.min(r[t],r[a]);n[t*3]-=o*l,n[t*3+1]-=s*l,n[a*3]+=o*l,n[a*3+1]+=s*l}for(let e=0;e<40;e++)n[e*3]=Math.max(0,Math.min(t,n[e*3])),n[e*3+1]=Math.max(0,Math.min(1,n[e*3+1]))}function y(){let e=t/p*-1.2;for(let t=0;t<40;t++)n[t*3+2]=r[t]===0?-100:e*(1-r[t])**2}}var o=.94,s=700,c=2600,l=260,u=9e-5,d=3e3;function f({model:r,width:a,height:o}){let s=i({name:`soap-film`,width:a,height:o,numbers:[`uFlow`,`uPixel`],pairs:[`uSheet`],tripleLists:{uBubbles:40},fragment:p});s.setPair(`uSheet`,a/o,1),s.setNumber(`uPixel`,1/o);let c=new e({children:[s.view]});return c.cursor=`pointer`,n({target:c,onPressed:(e,t)=>r.popAt(e/o,t/o)}),t(c,()=>{s.setTripleList(`uBubbles`,r.bubbles),s.setNumber(`uFlow`,r.flowSeconds),s.apply()}),c}var p=`
const int COUNT = 40;

vec3 paint(vec2 at) {
    vec2 place = at * uSheet;
    vec3 own = vec3(0.0);
    float lowest = 1e9;
    float number = 0.0;
    for (int i = 0; i < COUNT; i++) {
        vec2 away = place - uBubbles[i].xy;
        float by = dot(away, away) - uBubbles[i].z;
        if (by >= lowest) continue;
        lowest = by;
        own = uBubbles[i];
        number = float(i);
    }
    // How far it is to the bubble's border. Borders close by are blended, which rounds its corners, as real ones are
    float blend = 0.0;
    vec2 slope = vec2(0.0);
    const float SHARPNESS = 75.0;
    for (int i = 0; i < COUNT; i++) {
        vec2 between = uBubbles[i].xy - own.xy;
        float gap = length(between);
        if (gap < 1e-5) continue;
        vec2 away = place - uBubbles[i].xy;
        float toBorder = (dot(away, away) - uBubbles[i].z - lowest) / (2.0 * gap);
        float share = exp(-SHARPNESS * toBorder);
        blend += share;
        slope += share * between / gap;
    }
    // The edge of the sheet is a border too
    vec4 toEdge = vec4(place, uSheet - place);
    vec4 share = exp(-SHARPNESS * toEdge);
    blend += dot(share, vec4(1.0));
    slope += share.xy * vec2(-1.0) + share.zw;
    float depth = -log(blend) / SHARPNESS;
    slope /= blend;

    // The film is thicker toward the foot of each bubble, and flows
    vec2 inBubble = place - own.xy;
    float swirl = sin(7.0 * place.x + 2.3 * number + 0.21 * uFlow + 2.0 * sin(5.0 * place.y + number + 0.13 * uFlow))
        + sin(9.0 * place.y - 1.7 * number - 0.17 * uFlow + 2.0 * sin(6.0 * place.x - 0.11 * uFlow));
    float thickness = 0.9 + 0.35 * fract(number * 0.618) + 1.1 * inBubble.y + 0.11 * swirl;
    // Two colours of light, strongest in turn as the film gets thicker: rose and gold against green and blue
    vec3 film = mix(vec3(1.0, 0.44, 0.60), vec3(0.22, 0.74, 0.90), 0.5 + 0.5 * cos(6.28318 * thickness));
    film = mix(film, vec3(1.0, 0.80, 0.36), 0.5 * (0.5 + 0.5 * cos(6.28318 * (1.9 * thickness + 0.3))));
    vec3 ground = mix(vec3(0.07, 0.12, 0.24), vec3(0.03, 0.05, 0.12), at.y);
    // You see more of the film's own colour where it curves away, near its borders
    float curve = exp(-13.0 * max(depth, 0.0));
    vec3 colour = mix(ground, film, 0.16 + 0.74 * curve);
    // Its borders catch the light on one side, and are in the shade on the other
    float bulge = exp(-42.0 * max(depth, 0.0));
    float light = dot(slope, normalize(vec2(-0.6, -0.8)));
    colour += 0.35 * bulge * max(light, 0.0);
    colour *= 1.0 - 0.5 * bulge * max(-light, 0.0);
    colour += 0.5 * smoothstep(0.75, 1.0, light) * smoothstep(0.012, 0.018, depth) * smoothstep(0.034, 0.024, depth);
    vec3 border = vec3(0.93, 0.97, 1.0);
    return mix(border, colour, smoothstep(-uPixel, uPixel, depth - 0.0032));
}
`;function m({random:e}){let t=a({random:e,sheetWidth:r.width/r.height});return{view:f({model:t,width:r.width,height:r.height}),controls:[{kind:`slider`,label:`Bubbles`,min:4,max:40,value:()=>t.bubbleCount,onValueChanged:e=>{t.bubbleCount=e}},{kind:`slider`,label:`Movement`,min:0,max:1,value:()=>t.stir,onValueChanged:e=>{t.stir=e}}],update:t.update}}export{m as startSoapFilm};