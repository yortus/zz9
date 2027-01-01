import{D as e,c as t,f as n,i as r,n as i,r as a,v as o}from"./CanvasPool-7KKmLlPm.js";import{o as s}from"./view-tick-api-DRI3Vt82.js";import{n as c}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import{n as l}from"./CanvasRenderer-L9bthFL5.js";import{t as u}from"./Mesh-BTNKDcfC.js";import"./src-DklFogWe.js";import{t as d}from"./fern-BMXQP83C.js";var f=[`broad`,`narrow`,`barbed`],p=6e4;function m({random:e,ageMs:t=0}){let n=new Float32Array(p*2),r=new Uint8Array(p);for(let t=0;t<p;t++)r[t]=A(e.next());let i=Float64Array.from(O.broad),a=t,o=Float64Array.from(O.broad),s=`broad`,c=0,l=_,u,d={x:0,y:0},f=0,m=0,j={dots:n,rules:r,get landedCount(){let e=Math.min(1,a/h);return Math.max(1,Math.floor(p*e*e*e))},get version(){return m},get fernKind(){return s},set fernKind(e){s=e,o.set(O[e]),c=0,l=_,u=void 0},breeze:.4,get isLeafHeld(){return u!==void 0},get heldX(){return u?.x??0},get heldY(){return u?.y??0},holdLeafNear(e,t){let n=L(e,t);u={...n,offX:n.x-e,offY:n.y-t}},moveLeafTo(e,t){if(u===void 0)return;u.rule===D?z(e+u.offX,t+u.offY):R(u,e+u.offX,t+u.offY);let{x:n,y:r}=I(u.rule,u.stepsUp);u.x=n,u.y=r,o.set(i),c=v},releaseLeaf(){u=void 0},growAgain(){a=0,c>0&&(c=v)},update(e){if(e!==0){if(a=Math.min(h,a+e*(u===void 0?1:g)),u===void 0){f+=e,c>0&&(c-=e,c<=0&&(o.set(O[s]),l=y));let t=1-Math.exp(-e/l);for(let e=0;e<i.length;e++)i[e]+=(o[e]-i[e])*t}M()}}};return M(),j;function M(){let e=j.landedCount,t=N(),a=0,o=0;for(let s=0;s<e;s++){let e=r[s]*E,c=r[s]===D?t:0,l=i[e]*a+(i[e+1]+c)*o;o=(i[e+2]-c)*a+i[e+3]*o+i[e+5],a=l+i[e+4],n[s*2]=a,n[s*2+1]=o}m++}function N(){return T*j.breeze*(Math.sin(f/1300)+.6*Math.sin(f/810+1))}function P(e){let t=e*E,n=e===D?N():0,{x:r,y:a}=d;d.x=i[t]*r+(i[t+1]+n)*a+i[t+4],d.y=(i[t+2]-n)*r+i[t+3]*a+i[t+5]}function F(){let e=D*E,[t,n,r]=[i[e],i[e+3],N()],a=i[e+1]+r,o=i[e+2]-r,s=d.x-i[e+4],c=d.y-i[e+5],l=t*n-a*o;d.x=(n*s-a*c)/l,d.y=(t*c-o*s)/l}function I(e,t){d.x=0,d.y=0;for(let e=0;e<200;e++)P(D);if(e!==D){P(e);for(let e=0;e<t;e++)P(D)}return{x:d.x,y:d.y}}function L(e,t){let n=I(D,0);d.x=0,d.y=0;for(let e=0;e<b;e++)P(D);let r={rule:D,stepsUp:0,...n},i=k(e,t,d,n);for(let n=D+1;n<4;n++)for(let a=0;a<b;a++){let o=I(n,a);d.x=0,d.y=0,P(n);for(let e=0;e<a;e++)P(D);let s=k(e,t,d,o);s>=i||(i=s,r={rule:n,stepsUp:a,...o})}return r}function R({rule:e,stepsUp:t},n,r){d.x=n,d.y=r;for(let e=0;e<t;e++)F();let{x:a,y:o}=d,{x:s,y:c}=I(e,0),l=e*E,u=i[l+4],f=i[l+5],p=Math.hypot(s-u,c-f),m=Math.max(x,Math.min(S,Math.hypot(a-u,o-f)));B(l,Math.atan2(o-f,a-u)-Math.atan2(c-f,s-u),m/p)}function z(e,t){let n=D*E,r=e*e+t*t;if(r<1)return;let a=e-i[n+4],o=t-i[n+5],s=(a*e+o*t)/r,c=(o*e-a*t)/r,l=Math.hypot(s,c),u=Math.max(C,Math.min(w,l))/l;s*=u,c*=u;let d=N();i[n]=s,i[n+1]=-c-d,i[n+2]=c+d,i[n+3]=s}function B(e,t,n){let r=n*Math.cos(t),a=n*Math.sin(t),[o,s,c,l]=[i[e],i[e+1],i[e+2],i[e+3]];i[e]=r*o-a*c,i[e+1]=r*s-a*l,i[e+2]=a*o+r*c,i[e+3]=a*s+r*l}}var h=3e4,g=15,_=500,v=4e4,y=4e3,b=8,x=.6,S=5.5,C=.7,w=.93,T=.022,E=6,D=1,O={broad:[0,0,0,.16,0,0,.85,.04,-.04,.85,0,1.6,.2,-.26,.23,.22,0,1.6,-.15,.28,.26,.24,0,.44],narrow:[0,0,0,.25,0,-.56,.95,.005,-.005,.93,-.0028,.7,.035,-.2,.16,.04,-.126,.028,-.04,.2,.16,.04,.116,.168],barbed:[0,0,0,.25,0,-.56,.95,.002,-.002,.93,-.0028,.7,.035,-.11,.27,.01,-.07,.007,-.04,.11,.27,.01,.066,.084]};function k(e,t,n,r){let i=r.x-n.x,a=r.y-n.y,o=Math.max(0,Math.min(1,((e-n.x)*i+(t-n.y)*a)/Math.max(i*i+a*a,1e-9)));return Math.hypot(e-n.x-o*i,t-n.y-o*a)}function A(e){return e<.02?0:e<.86?D:e<.93?2:3}function j({model:d,width:f,height:m}){let h=f*.47,g=m*.95,_=m*.87/10,v=new a({data:d.dots,usage:r.VERTEX|r.COPY_DST}),y=new Float32Array(p*2);for(let e=0;e<p;e++)y[e*2]=e,y[e*2+1]=d.rules[e];let b=new n({uLandedCount:{value:0,type:`f32`},uFoot:{value:new Float32Array([h,g]),type:`vec2<f32>`},uPixelsPerUnit:{value:_,type:`f32`}}),x=new i({attributes:{aPosition:{buffer:v,format:`float32x2`},aFacts:{buffer:y,format:`float32x2`}},indexBuffer:Uint32Array.from({length:p},(e,t)=>t),topology:`point-list`}),S=new t({glProgram:o.from({vertex:M,fragment:N,name:`museum-fern`}),resources:{fern:b}}),C=new u({geometry:x,shader:S}),w=new l().rect(0,0,f,m).fill(15986141),T=new l().circle(0,0,9).stroke({color:12863278,width:2.5}),E=new e({children:[w,C,T]});E.cursor=`grab`,c({target:E,onPressed:(e,t)=>d.holdLeafNear((e-h)/_,(g-t)/_),onMoved:(e,t)=>d.moveLeafTo((e-h)/_,(g-t)/_),onReleased:d.releaseLeaf});let D=-1;return s(E,()=>{T.visible=d.isLeafHeld,T.position.set(h+d.heldX*_,g-d.heldY*_),d.version!==D&&(D=d.version,v.update(),x.indexCount=d.landedCount,b.uniforms.uLandedCount=d.landedCount,b.update())}),E.on(`destroyed`,()=>{x.destroy(!0),S.destroy()}),E}var M=`#version 300 es
in vec2 aPosition;
in vec2 aFacts;
out vec4 vInk;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
uniform float uLandedCount;
uniform vec2 uFoot;
uniform float uPixelsPerUnit;
void main() {
    vec2 place = uFoot + vec2(aPosition.x, -aPosition.y) * uPixelsPerUnit;
    mat3 toClip = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((toClip * vec3(place, 1.0)).xy, 0.0, 1.0);
    // Young green at the tip and old green at the foot, with each dot a little different, and brown for the foot of the stem
    float each = fract(sin(aFacts.x * 12.9898) * 43758.5453);
    vec3 green = mix(vec3(0.07, 0.24, 0.16), vec3(0.36, 0.52, 0.16), clamp(aPosition.y * 0.1, 0.0, 1.0));
    green = mix(green, aFacts.y > 2.5 ? vec3(0.05, 0.35, 0.30) : vec3(0.42, 0.50, 0.10), 0.35 * each);
    vec3 colour = aFacts.y < 0.5 ? vec3(0.36, 0.25, 0.12) : green;
    // The last few dots to land, from newest to oldest
    float freshness = 1.0 - clamp((uLandedCount - 1.0 - aFacts.x) / 24.0, 0.0, 1.0);
    bool isGrown = uLandedCount > ${p-1}.0;
    vInk = vec4(isGrown ? colour : mix(colour, vec3(0.86, 0.22, 0.10), step(0.01, freshness)), 1.0);
    // A lone dot would be lost on the page, so the first ones are bigger
    float early = 1.0 - smoothstep(0.0, 4000.0, uLandedCount);
    gl_PointSize = 1.6 + 3.0 * early + (isGrown ? 0.0 : 6.0 * freshness);
}
`,N=`#version 300 es
precision highp float;
in vec4 vInk;
out vec4 finalColor;
void main() {
    finalColor = vInk;
}
`;function P({random:e}){let t=m({random:e});return{view:j({model:t,width:d.width,height:d.height}),controls:[{kind:`choice`,label:`Leaf`,options:[`Broad`,`Narrow`,`Barbed`],index:()=>f.indexOf(t.fernKind),onIndexChanged:e=>{t.fernKind=f[e]}},{kind:`slider`,label:`Breeze`,min:0,max:1,value:()=>t.breeze,onValueChanged:e=>{t.breeze=e}},{kind:`button`,label:`Grow again`,onPressed:t.growAgain}],update:t.update}}export{P as startFern};