import{o as e}from"./view-tick-api-DRI3Vt82.js";import{n as t}from"./pixi-BUT9Dpbf.js";import"./src-DklFogWe.js";import{t as n}from"./munker-BBrgSVr3.js";import{l as r}from"./shared-B_G-Wf6c.js";var i=.078;function a({random:e}){let t=new Float32Array(18),n=new Float32Array(6),r;for(let r=0;r<6;r++)t[r*3]=(r*2%3+e.between(.35,.65))/3,t[r*3+1]=l(r),n[r]=(r%2==0?1:-1)*e.between(o,s);let i={areStripesInFront:!0,stripeCount:30,speed:1,balls:t,holdBallAt(e,n){r=void 0;for(let i=0;i<6;i++)Math.hypot(t[i*3]-e,t[i*3+1]-n)<.078*1.15&&(r=i);return r!==void 0},moveBy(e,n){r!==void 0&&(t[r*3]=u(t[r*3]+e),t[r*3+1]=u(t[r*3+1]+n))},release(){r=void 0},update(e){let a=1-Math.exp(-e/c);for(let o=0;o<6;o++){if(o===r)continue;let s=t[o*3]+n[o]*e*i.speed;t[o*3]=u(s),s<.078&&(n[o]=Math.abs(n[o])),s>.922&&(n[o]=-Math.abs(n[o])),t[o*3+1]+=(l(o)-t[o*3+1])*a}}};return i}var o=2e-5,s=4e-5,c=1200;function l(e){return(e+.5)/6}function u(e){return Math.max(i,Math.min(.922,e))}function d({model:n,size:i}){let a=r({name:`munker`,width:i,height:i,numbers:[`uStripeCount`,`uInFront`],tripleLists:{uBalls:6},fragment:f}),{view:o}=a;o.cursor=`grab`;let s=0,c=0;return t({target:o,onPressed:(e,t)=>{n.holdBallAt(e/i,t/i),s=e,c=t},onMoved:(e,t)=>{n.moveBy((e-s)/i,(t-c)/i),s=e,c=t},onReleased:n.release}),e(o,()=>{a.setNumber(`uStripeCount`,n.stripeCount),a.setNumber(`uInFront`,+!!n.areStripesInFront),a.setTripleList(`uBalls`,n.balls),a.apply()}),o}var f=`
const float RADIUS = ${i.toFixed(4)};

vec3 look(vec2 at) {
    float stripe = mod(floor(at.y * uStripeCount * 3.0), 3.0);
    vec3 colour = stripe < 0.5 ? vec3(0.95, 0.16, 0.30) : stripe < 1.5 ? vec3(0.12, 0.80, 0.36) : vec3(0.20, 0.32, 0.96);
    if (uInFront > 0.5 && stripe == floor(at.x * 3.0)) return colour;
    for (int i = 0; i < 6; i++) {
        vec2 off = (at - uBalls[i].xy) / RADIUS;
        float away = dot(off, off);
        if (away > 1.0) continue;
        // Every ball is shaded in the same way
        vec3 normal = vec3(off, sqrt(1.0 - away));
        float lit = max(0.0, dot(normal, normalize(vec3(-0.45, -0.65, 0.62))));
        colour = vec3(0.98, 0.80, 0.62) * (0.70 + 0.32 * lit) + 0.30 * pow(lit, 24.0);
    }
    return colour;
}

vec3 paint(vec2 at) {
    // Four looks for each pixel, so the edges are clean
    vec2 pixel = 0.25 * vec2(dFdx(at.x), dFdy(at.y));
    return 0.25 * (look(at + pixel) + look(at - pixel) + look(at + vec2(pixel.x, -pixel.y)) + look(at + vec2(-pixel.x, pixel.y)));
}
`;function p({random:e}){let t=a({random:e});return{view:d({model:t,size:n.width}),controls:[{kind:`choice`,label:`Stripes in front`,options:[`Off`,`On`],index:()=>+!!t.areStripesInFront,onIndexChanged:e=>{t.areStripesInFront=e===1}},{kind:`slider`,label:`Number of stripes`,min:6,max:40,value:()=>t.stripeCount,onValueChanged:e=>{t.stripeCount=Math.round(e)}},{kind:`slider`,label:`Speed`,min:0,max:3,value:()=>t.speed,onValueChanged:e=>{t.speed=e}}],update:t.update}}export{p as startMunker};