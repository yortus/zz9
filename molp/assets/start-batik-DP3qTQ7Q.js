import{o as e}from"./view-tick-api-DRI3Vt82.js";import"./src-DklFogWe.js";import{t}from"./batik-BqLgCvSr.js";import{l as n}from"./shared-B_G-Wf6c.js";var r=[`indigo`,`madder`,`weld`];function i({random:e}){let t=e.between(0,2*Math.PI);return{get shiftX(){return-.78+.1*Math.cos(t)},get shiftY(){return-.72+.1*Math.sin(2*t)},folds:11,dye:`indigo`,update(e){t=(t+e/a*2*Math.PI)%(2*Math.PI)}}}var a=24e4;function o({model:t,width:r,height:i}){let a=n({name:`batik`,width:r,height:i,numbers:[`uFolds`],pairs:[`uShift`,`uSpan`],triples:[`uCloth`,`uPale`,`uDeep`],fragment:l});return a.setPair(`uSpan`,s*r/i,s),e(a.view,()=>{let{cloth:e,pale:n,deep:r}=c[t.dye];a.setNumber(`uFolds`,t.folds),a.setPair(`uShift`,t.shiftX,t.shiftY),a.setTriple(`uCloth`,e),a.setTriple(`uPale`,n),a.setTriple(`uDeep`,r),a.apply()}),a.view}var s=3,c={indigo:{cloth:[.95,.92,.84],pale:[.38,.55,.7],deep:[.07,.12,.3]},madder:{cloth:[.96,.9,.78],pale:[.82,.42,.28],deep:[.33,.06,.08]},weld:{cloth:[.97,.94,.82],pale:[.87,.7,.24],deep:[.26,.28,.1]}},l=`
vec3 paint(vec2 at) {
    vec2 z = (at - 0.5) * uSpan;
    float reach = 0.0;
    float travelled = 0.0;
    float weight = 0.0;
    for (int i = 0; i < 17; i++) {
        // The last fold counts for only as much of it as has been made
        float part = clamp(uFolds - float(i), 0.0, 1.0);
        if (part <= 0.0) break;
        z = abs(z) / (dot(z, z) + 1e-6) + uShift;
        float next = length(z);
        travelled += part * abs(next - reach);
        weight += part;
        reach = next;
    }
    // How far it travelled at each fold, as a wave, so the dye comes and goes in bands
    float dye = 0.5 - 0.5 * cos(6.28318 * 1.15 * sqrt(travelled / weight));
    vec3 colour = dye < 0.5 ? mix(uCloth, uPale, smoothstep(0.08, 0.5, dye)) : mix(uPale, uDeep, smoothstep(0.5, 0.94, dye));
    // The weave
    vec2 thread = sin(at * vec2(480.0, 600.0) * 1.5708);
    return colour * (0.985 + 0.015 * thread.x * thread.y);
}
`;function u({random:e}){let n=i({random:e});return{view:o({model:n,width:t.width,height:t.height}),controls:[{kind:`slider`,label:`Folds`,min:1,max:16,value:()=>n.folds,onValueChanged:e=>{n.folds=e}},{kind:`choice`,label:`Dye`,options:[`Indigo`,`Madder`,`Weld`],index:()=>r.indexOf(n.dye),onIndexChanged:e=>{n.dye=r[e]}}],update:n.update}}export{u as startBatik};