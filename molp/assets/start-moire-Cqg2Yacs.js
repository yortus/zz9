import{o as e}from"./view-tick-api-DRI3Vt82.js";import{n as t}from"./pixi-BUT9Dpbf.js";import"./src-DklFogWe.js";import{t as n}from"./moire-BZOIuSSi.js";import{l as r}from"./shared-B_G-Wf6c.js";var i=[`lines`,`circles`,`dots`];function a({random:e}){let t=e.between(0,2*Math.PI),n=0,r=0,i=!1,a=0,u={pattern:`circles`,angle:.06,drift:1,get offsetX(){return o*Math.sin(t)+n},get offsetY(){return o*.7*Math.sin(2*t+.6)+r},hold(){i=!0},slideBy(e,t){n=d(n+e),r=d(r+t),a=c},release(){i=!1},update(e){if(i)return;let o=Math.min(a,e);a-=o;let c=e-o;t=(t+c*u.drift/s*2*Math.PI)%(2*Math.PI);let d=Math.exp(-c/l);n*=d,r*=d}};return u}var o=.075,s=9e4,c=8e3,l=5e3,u=.6;function d(e){return Math.max(-.6,Math.min(u,e))}function f({model:n,size:a}){let o=r({name:`moire`,width:a,height:a,numbers:[`uPattern`,`uAngle`],pairs:[`uOffset`],fragment:p}),{view:s}=o;s.cursor=`grab`;let c=0,l=0;return t({target:s,onPressed:(e,t)=>{n.hold(),c=e,l=t},onMoved:(e,t)=>{n.slideBy((e-c)/a,(t-l)/a),c=e,l=t},onReleased:n.release}),e(s,()=>{o.setNumber(`uPattern`,i.indexOf(n.pattern)),o.setNumber(`uAngle`,n.angle),o.setPair(`uOffset`,n.offsetX,n.offsetY),o.apply()}),s}var p=`
/** How many lines, rings or rows of dots fit in the picture's height. */
const float COUNT = 56.0;

/** Returns how much ink a sheet has at a place, from 0 to 1. */
float print(vec2 p) {
    // A pixel, for a line that's 1 from the next
    float soft = COUNT / 480.0;
    if (uPattern > 1.5) {
        vec2 off = fract(p * COUNT * 0.8) - 0.5;
        return clamp(0.5 + (0.40 - length(off)) / soft, 0.0, 1.0);
    }
    float at = COUNT * (uPattern > 0.5 ? length(p) : p.x);
    return clamp(0.5 + (0.25 - abs(fract(at) - 0.5)) / soft, 0.0, 1.0);
}

vec3 paint(vec2 at) {
    vec2 p = at - 0.5;
    vec2 q = p - uOffset;
    float c = cos(uAngle);
    float s = sin(uAngle);
    q = vec2(c * q.x + s * q.y, c * q.y - s * q.x);
    vec3 colour = vec3(0.965, 0.945, 0.90);
    colour *= mix(vec3(1.0), vec3(0.10, 0.30, 0.52), print(p));
    colour *= mix(vec3(1.0), vec3(0.86, 0.26, 0.20), print(q));
    return colour;
}
`;function m({random:e}){let t=a({random:e});return{view:f({model:t,size:n.width}),controls:[{kind:`choice`,label:`Pattern`,options:[`Lines`,`Circles`,`Dots`],index:()=>i.indexOf(t.pattern),onIndexChanged:e=>{t.pattern=i[e]}},{kind:`slider`,label:`Angle`,min:0,max:h,value:()=>t.angle,onValueChanged:e=>{t.angle=e}},{kind:`slider`,label:`Drift`,min:0,max:2,value:()=>t.drift,onValueChanged:e=>{t.drift=e}}],update:t.update}}var h=.35;export{m as startMoire};