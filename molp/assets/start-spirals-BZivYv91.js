import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./spirals-RPwYLyjw.js";import{l as i}from"./shared-B_G-Wf6c.js";function a({random:e,columns:t,rows:n}){let r=new Uint8Array(t*n),i=new Uint8Array(t*n),a=3,l=o,u=0,d=0;f();for(let e=0;e<60;e++)p();return{columns:t,rows:n,kinds:r,startAgain:f,get version(){return u},get kindCount(){return a},set kindCount(e){a=e,f()},get speed(){return l},set speed(e){l=e},muddle(i,o){for(let c=-s;c<=s;c++)for(let l=-s;l<=s;l++){if(l*l+c*c>s*s)continue;let u=(Math.floor(o)+c+n)%n;r[u*t+(Math.floor(i)+l+t)%t]=e.nextIndex(a)}u++},update(e){let t=1e3/l;for(d=Math.min(2*t,d+e);d>=t;)d-=t,p()}};function f(){for(let t=0;t<r.length;t++)r[t]=e.nextIndex(a);u++}function p(){let e=c[a-3];for(let o=0;o<n;o++){let s=o*t,c=(o===0?n-1:o-1)*t,l=(o===n-1?0:o+1)*t;for(let n=0;n<t;n++){let o=n===0?t-1:n-1,u=n===t-1?0:n+1,d=r[s+n],f=d===a-1?0:d+1,p=+(r[c+o]===f)+ +(r[c+n]===f)+ +(r[c+u]===f)+ +(r[s+o]===f)+ +(r[s+u]===f)+ +(r[l+o]===f)+ +(r[l+n]===f)+ +(r[l+u]===f);i[s+n]=p>=e?f:d}}r.set(i),u++}}var o=12,s=9,c=[3,2];function l({model:r,width:a,height:o}){let{columns:s,rows:c,kinds:l}=r,d=new Uint8Array(s*c*4),f=i({name:`spirals`,width:a,height:o,grid:{columns:s,rows:c,cells:d},fragment:u}),p=new e({children:[f.view]});p.cursor=`pointer`,n({target:p,onPressed:h,onMoved:h});let m=-1;return t(p,()=>{if(r.version!==m){m=r.version,d.fill(0);for(let e=0;e<l.length;e++)d[e*4+l[e]]=255;f.resendGrid()}}),p;function h(e,t){r.muddle(e/a*s,t/o*c)}}var u=`
vec3 paint(vec2 at) {
    vec4 most = readGrid(at);
    float best = -1.0;
    float second = -1.0;
    vec3 colour = vec3(0.0);
    for (int i = 0; i < 4; i++) {
        float amount = i == 0 ? most.r : i == 1 ? most.g : i == 2 ? most.b : most.a;
        if (amount > best) {
            second = best;
            best = amount;
            colour = i == 0 ? vec3(0.16, 0.26, 0.40) : i == 1 ? vec3(0.96, 0.89, 0.74) : i == 2 ? vec3(0.88, 0.30, 0.22) : vec3(0.13, 0.55, 0.53);
        } else {
            second = max(second, amount);
        }
    }
    // Where two kinds are nearly level, their shapes meet, and a thin line of paint shows between them
    float lead = best - second;
    float pixel = max(fwidth(lead), 0.0001);
    colour *= 0.90 + 0.12 * smoothstep(0.0, 0.6, lead);
    return mix(vec3(0.09, 0.10, 0.14), colour, clamp((lead - 0.05) / pixel, 0.0, 1.0));
}
`;function d({random:e}){let t=a({random:e,columns:f,rows:Math.round(f*r.height/r.width)});return{view:l({model:t,width:r.width,height:r.height}),controls:[{kind:`choice`,label:`Number of kinds`,options:[`Three`,`Four`],index:()=>t.kindCount-3,onIndexChanged:e=>{t.kindCount=3+e}},{kind:`slider`,label:`Speed`,min:2,max:30,value:()=>t.speed,onValueChanged:e=>{t.speed=e}},{kind:`button`,label:`Mix again`,onPressed:t.startAgain}],update:t.update}}var f=170;export{d as startSpirals};