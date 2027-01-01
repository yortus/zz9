import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import"./lib-Z3fdNtvF.js";import{n}from"./CanvasRenderer-L9bthFL5.js";import"./src-DklFogWe.js";import{t as r}from"./times-tables-B2VYz15X.js";import{o as i}from"./shared-B_G-Wf6c.js";function a({random:e}){let t=2+e.nextIndex(10),n=240,r=o,i=1,a=t,l=t,u=0;return{get table(){return t},set table(e){t=Math.max(2,Math.min(12,e)),a=t,l=t,r=s},get dotCount(){return n},set dotCount(e){n=Math.round(Math.max(24,Math.min(360,e)))},update(e){if(e===0)return;if(r>0){r-=e,r<=0&&d();return}u+=e;let n=Math.min(1,u/(c*Math.abs(l-a)));t=a+(l-a)*n*n*(3-2*n),!(n<1)&&(t=l,r=o)}};function d(){t>=12&&(i=-1),t<=2&&(i=1),a=t,l=i>0?Math.floor(t)+1:Math.ceil(t)-1,u=0}}var o=4e3,s=12e3,c=9e3;function l({model:r,width:a,height:o}){let s=Math.min(a,o)*.45,c=i({name:`times-tables`,lineCount:360,isLight:!0,numbers:[`uTable`,`uDots`,`uRadius`],pairs:[`uMiddle`],place:d}),l=i({name:`times-tables-dots`,lineCount:360,hasRoundEnds:!0,numbers:[`uDots`,`uRadius`],pairs:[`uMiddle`],place:f});for(let e of[c,l])e.setNumber(`uRadius`,s),e.setPair(`uMiddle`,a/2,o/2);let u=new n().rect(0,0,a,o).fill(1183007),p=new e({children:[u,c.view,l.view]});return t(p,()=>{let{table:e,dotCount:t}=r;c.setNumber(`uTable`,e);for(let e=0;e<2;e++){let n=e===0?c:l;n.setNumber(`uDots`,t),n.showLines(t),n.apply()}}),p}var u=`
vec2 placeOnCircle(float number) {
    float angle = 6.2831853 * number / uDots + 3.1415927;
    return uMiddle + uRadius * vec2(cos(angle), sin(angle));
}
`,d=`
${u}
void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    from = placeOnCircle(line);
    // Only the part of the way round that's left over matters, and the smaller the number, the more exact its angle
    to = placeOnCircle(mod(line * uTable, uDots));
    width = 1.1;
    float reach = length(to - from) / (2.0 * uRadius);
    vec3 light = 0.55 + 0.45 * cos(6.28318 * (vec3(0.00, 0.16, 0.42) + 0.62 * reach));
    // Fewer lines are brighter, so that the picture is about as bright with any number of dots
    colour = vec4(light, clamp(0.62 * sqrt(240.0 / uDots), 0.4, 1.0));
}
`,f=`
${u}
void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    from = placeOnCircle(line);
    to = from;
    width = clamp(500.0 / uDots, 1.8, 6.0);
    colour = vec4(0.96, 0.90, 0.80, 1.0);
}
`;function p({random:e}){let t=a({random:e});return{view:l({model:t,width:r.width,height:r.height}),controls:[{kind:`slider`,label:`Multiply by`,min:2,max:12,value:()=>t.table,onValueChanged:e=>{t.table=e}},{kind:`slider`,label:`Dots`,min:24,max:360,value:()=>t.dotCount,onValueChanged:e=>{t.dotCount=e}}],update:t.update}}export{p as startTimesTables};