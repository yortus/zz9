import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import{n as r}from"./CanvasRenderer-L9bthFL5.js";import"./src-DklFogWe.js";import{t as i}from"./julia-CI1TLihi.js";import{l as a}from"./shared-B_G-Wf6c.js";var o=[`ember`,`ice`,`moss`];function s({random:e}){let t=e.between(0,2*Math.PI),n=0,r=0,i=!1,a=0,o={get shapeX(){return f(t)+n},get shapeY(){return p(t)+r},get isShapeHeld(){return i},get colourShift(){return a},driftSpeed:1,palette:`ember`,holdShapeAt(e,a){i=!0,n=e-f(t),r=a-p(t)},releaseShape(){i=!1},update(e){if(a=(a+e/d)%1,i)return;let s=e*o.driftSpeed;t=(t+s/l*2*Math.PI)%(2*Math.PI);let c=Math.exp(-s/u);n*=c,r*=c}};return o}var c=1.045,l=15e4,u=12e3,d=6e4;function f(e){return c*(Math.cos(e)/2-Math.cos(2*e)/4)}function p(e){return c*(Math.sin(e)/2-Math.sin(2*e)/4)}function m({model:i,width:o,height:s}){let c=a({name:`julia`,width:o,height:s,numbers:[`uColourShift`],pairs:[`uSpan`,`uShape`],triples:[`uOffsets`,`uTint`],fragment:_});c.setPair(`uSpan`,h*o/s,h);let l=new r().circle(0,0,11).stroke({color:0,alpha:.5,width:5}).circle(0,0,11).stroke({color:16777215,width:2.5}),u=new e({children:[c.view,l]});u.cursor=`crosshair`;let d=s/h,f=(e,t)=>i.holdShapeAt((e-o/2)/d,(s/2-t)/d);return n({target:u,onPressed:f,onMoved:f,onReleased:i.releaseShape}),t(u,()=>{let{shapeX:e,shapeY:t}=i,{offsets:n,tint:r}=g[i.palette];c.setPair(`uShape`,e,t),c.setNumber(`uColourShift`,i.colourShift),c.setTriple(`uOffsets`,n),c.setTriple(`uTint`,r),c.apply(),l.visible=i.isShapeHeld,l.position.set(o/2+e*d,s/2-t*d)}),u}var h=2.4,g={ember:{offsets:[.55,.42,.3],tint:[1,.86,.72]},ice:{offsets:[.28,.42,.52],tint:[.74,.92,1]},moss:{offsets:[.46,.52,.36],tint:[.8,.88,.6]}},_=`
const int MAX_STEPS = 200;

vec3 paint(vec2 at) {
    vec2 z = (at - 0.5) * vec2(uSpan.x, -uSpan.y);
    for (int i = 0; i < MAX_STEPS; i++) {
        z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + uShape;
        float size = dot(z, z);
        if (size > 256.0) {
            // How far past the edge it went, so the colours run smoothly from one step to the next
            float steps = float(i) + 1.0 - log2(log2(size) * 0.5);
            return sweep(0.12 * sqrt(max(steps, 0.0)) - uColourShift, uOffsets) * uTint * smoothstep(0.0, 5.0, steps);
        }
    }
    return vec3(0.02, 0.02, 0.05);
}
`;function v({random:e}){let t=s({random:e});return{view:m({model:t,width:i.width,height:i.height}),controls:[{kind:`slider`,label:`Drift`,min:0,max:3,value:()=>t.driftSpeed,onValueChanged:e=>{t.driftSpeed=e}},{kind:`choice`,label:`Colours`,options:[`Ember`,`Ice`,`Moss`],index:()=>o.indexOf(t.palette),onIndexChanged:e=>{t.palette=o[e]}}],update:t.update}}export{v as startJulia};