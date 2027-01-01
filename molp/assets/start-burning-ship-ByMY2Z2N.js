import{o as e}from"./view-tick-api-DRI3Vt82.js";import"./src-DklFogWe.js";import{t}from"./burning-ship--b8N3Edv.js";import{l as n}from"./shared-B_G-Wf6c.js";var r=[`fire`,`moon`,`dawn`];function i({random:e}){let t=e.nextIndex(c.length),n=`waiting`,r=0,i=0,u={get centreX(){return l(c[t].x,d().x,f())},get centreY(){return l(c[t].y,d().y,f())},get spanY(){let e=f(),n=c[t],r=d(),i=Math.max(n.spanY,r.spanY,.9*Math.hypot(r.x-n.x,r.y-n.y)),a=l(Math.log(n.spanY),Math.log(r.spanY),e),o=Math.log(i)-(Math.log(n.spanY)+Math.log(r.spanY))/2;return Math.exp(a+o*Math.sin(e*Math.PI)**2)},get flicker(){return i},glow:1,sky:`fire`,sailOn(){n!==`sailing`&&(n=`sailing`,r=0)},update(e){i=(i+e/s)%1,r+=e,n===`waiting`?r>=a&&u.sailOn():r>=o&&(t=(t+1)%c.length,n=`waiting`,r=0)}};return u;function d(){return c[(t+1)%c.length]}function f(){if(n===`waiting`)return 0;let e=Math.min(1,r/o);return e*e*e*(e*(6*e-15)+10)}}var a=14e3,o=16e3,s=24e3,c=[{x:-.45,y:-.5,spanY:2.9},{x:-1.755,y:-.03,spanY:.105},{x:-1.862,y:-.0032,spanY:.016},{x:-1.625,y:-.002,spanY:.09}];function l(e,t,n){return e+(t-e)*n}function u({model:t,width:r,height:i}){let a=n({name:`burning-ship`,width:r,height:i,numbers:[`uFlicker`,`uGlow`],pairs:[`uCentre`,`uSpan`],triples:[`uNight`,`uFlame`,`uHeart`],fragment:f});return e(a.view,()=>{let{spanY:e}=t,{night:n,flame:o,heart:s}=d[t.sky];a.setPair(`uCentre`,t.centreX,t.centreY),a.setPair(`uSpan`,e*r/i,e),a.setNumber(`uFlicker`,t.flicker),a.setNumber(`uGlow`,t.glow),a.setTriple(`uNight`,n),a.setTriple(`uFlame`,o),a.setTriple(`uHeart`,s),a.apply()}),a.view}var d={fire:{night:[.09,.02,.05],flame:[.88,.25,.05],heart:[1,.87,.45]},moon:{night:[.02,.04,.11],flame:[.24,.44,.72],heart:[.93,.96,.9]},dawn:{night:[.2,.13,.3],flame:[.91,.45,.45],heart:[1,.9,.7]}},f=`
vec3 paint(vec2 at) {
    // Down the picture is up this plane's second axis, which stands the ships on their keels
    vec2 c = uCentre + (at - 0.5) * uSpan;
    vec2 z = vec2(0.0);
    for (int i = 0; i < 220; i++) {
        z = vec2(z.x * z.x - z.y * z.y, abs(2.0 * z.x * z.y)) + c;
        float size = dot(z, z);
        if (size > 256.0) {
            float steps = max(float(i) + 1.0 - log2(log2(size) * 0.5), 0.0);
            // The slower a point leaves, the nearer the fire it is, and the flames lick to and fro
            float heat = 1.0 - exp(-0.075 * steps * uGlow);
            heat *= 0.86 + 0.14 * cos(6.28318 * (0.22 * steps - uFlicker));
            return heat < 0.5 ? mix(uNight, uFlame, heat * 2.0) : mix(uFlame, uHeart, heat * 2.0 - 1.0);
        }
    }
    return uNight * 0.25;
}
`;function p({random:e}){let n=i({random:e});return{view:u({model:n,width:t.width,height:t.height}),controls:[{kind:`choice`,label:`Sky`,options:[`Fire`,`Moon`,`Dawn`],index:()=>r.indexOf(n.sky),onIndexChanged:e=>{n.sky=r[e]}},{kind:`slider`,label:`Brightness`,min:.4,max:2,value:()=>n.glow,onValueChanged:e=>{n.glow=e}},{kind:`button`,label:`Next view`,onPressed:n.sailOn}],update:n.update}}export{p as startBurningShip};