import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import{n as r}from"./CanvasRenderer-L9bthFL5.js";import"./src-DklFogWe.js";import{t as i}from"./cafe-wall-DJhdz37A.js";import{l as a}from"./shared-B_G-Wf6c.js";function o({random:e}){let t=e.between(.3,.8)*Math.PI,n=0,r=0,i,a=!1,o=0;return{mortar:.5,get shift(){return s*Math.sin(t)+n},get ruledLine(){return i},shiftTo(e){n=e-s*Math.sin(t),r=l},layRuler(e){i=Math.max(1,Math.min(8,Math.round(e))),a=!0,o=d},releaseRuler(){a=!1},update(e){let s=Math.min(r,e);r-=s;let l=e-s;t=(t+l/c*2*Math.PI)%(2*Math.PI),n*=Math.exp(-l/u),!(a||i===void 0)&&(o-=e,o<=0&&(i=void 0))}}}var s=.42,c=56e3,l=15e3,u=6e3,d=5e3;function f({model:r,width:i,height:o}){let s=a({name:`cafe-wall`,width:i,height:o,numbers:[`uMortar`,`uShift`],pairs:[`uSize`],fragment:h});s.setPair(`uSize`,9*i/o,9);let c=o/9,l=m(i,c*.55),u=new e({children:[s.view,l]});u.cursor=`pointer`;let d=(e,t)=>r.layRuler(t/c);return n({target:u,onPressed:d,onMoved:d,onReleased:r.releaseRuler}),t(u,()=>{s.setNumber(`uMortar`,r.mortar),s.setNumber(`uShift`,r.shift),s.apply(),l.visible=r.ruledLine!==void 0,r.ruledLine!==void 0&&(l.y=(r.ruledLine+p)*c)}),u}var p=.032;function m(e,t){let n=new r().rect(0,0,e,t).fill(14262862).rect(0,t-2,e,2).fill({color:0,alpha:.3}),i=t/3;for(let r=1;r*i<e;r++)n.rect(r*i-.5,0,1,t*(r%5==0?.5:.28)).fill(4861714);return n}var h=`
const vec3 DARK = vec3(0.085, 0.10, 0.115);
const vec3 PALE = vec3(0.955, 0.935, 0.885);

vec3 paint(vec2 at) {
    vec2 tile = at * uSize;
    float row = floor(tile.y);
    // Two rows shifted one way, and then two shifted back: 0, 1, 2, 1
    float turn = mod(row, 4.0);
    float shifts = turn < 2.5 ? turn : 1.0;
    float across = tile.x + 0.5 + shifts * uShift;
    float pixel = uSize.y * abs(dFdy(at.y));
    // 1 over a pale tile, and 0 over a dark one
    float toEdge = abs(fract(across * 0.5) - 0.5) * 2.0;
    float isPale = clamp(0.5 + (toEdge - 0.5) / pixel, 0.0, 1.0);
    float toLine = abs(tile.y - floor(tile.y + 0.5));
    float isTile = clamp(0.5 + (toLine - ${p}) / pixel, 0.0, 1.0);
    return mix(mix(DARK, PALE, uMortar), mix(DARK, PALE, isPale), isTile);
}
`;function g({random:e}){let t=o({random:e});return{view:f({model:t,width:i.width,height:i.height}),controls:[{kind:`slider`,label:`Mortar`,min:0,max:1,value:()=>t.mortar,onValueChanged:e=>{t.mortar=e}},{kind:`slider`,label:`Shift of the rows`,min:-.5,max:.5,value:()=>t.shift,onValueChanged:t.shiftTo}],update:t.update}}export{g as startCafeWall};