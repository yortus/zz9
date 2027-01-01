import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./sand-BHEWK7Fb.js";import{c as i,l as a}from"./shared-B_G-Wf6c.js";function o({random:e,columns:t,rows:n}){let r=t*n,i=new Uint8Array(r),a=.9,o=0,h=0,g=!1,_=0,v=0,y=0,b=0;return x(),{columns:t,rows:n,squares:i,startAgain:x,get turned(){return g?h/c:0},get version(){return o},get dryness(){return a},set dryness(e){a=e,v=0},turnOver(){g=!0},pour(a,s){if(g||E()>d*r)return;let c=1+Math.floor(y/p)%6;for(let r=0;r<26;r++){let r=Math.floor(a+e.between(-f,f)),o=Math.floor(s+e.between(-f,f));r<0||r>=t||o<0||o>=n||i[o*t+r]!==0||(i[o*t+r]=c,y++)}v=0,o++},update(e){if(g){h+=e,h>=c&&C();return}for(_=Math.min(4*s,_+e);_>=s;)_-=s,v=w()>u?0:v+s;v>=l&&(g=!0)}};function x(){i.fill(0),S();let e=Math.floor(n*.25);for(let n=0;n<e;n++){let r=1+Math.floor(n/e*6);for(let e=n*t;e<(n+1)*t;e++)i[e]===0&&(i[e]=r)}g=!1,h=0,v=0,_=0,o++}function S(){for(let[e,a,o,s]of m){let c=2*t;for(let l=0;l<=c;l++){let u=Math.min(t-1,Math.floor((e+(o-e)*l/c)*t)),d=Math.min(n-3,Math.floor((a+(s-a)*l/c)*n));for(let e=0;e<3;e++){let n=(d+e)*t+u;i[n]=255,i[r-1-n]=255}}}}function C(){i.reverse(),g=!1,h=0,v=0,_=0,o++}function w(){let e=0;b++;for(let r=n-2;r>=0;r--){let n=!(r+b&1);for(let a=0;a<t;a++){let o=n?a:t-1-a,s=r*t+o,c=i[s];if(c===0||c===255)continue;let l=T(s,o);l!==s&&(i[l]=c,i[s]=0,e++)}}return e>0&&o++,e}function T(n,o){let s=n+t;if(i[s]===0)return s;let c=e.next()<.5?-1:1;for(let l=0;l<2;l++){let u=l===0?c:-c;if(!(o+u<0||o+u>=t)&&i[n+u]===0&&i[s+u]===0&&(s+t>=r||i[s+t+u]===0||e.next()<a*a))return s+u}return n}function E(){let e=0;for(let t=0;t<r;t++)i[t]!==0&&i[t]!==255&&e++;return e}}var s=14,c=1500,l=7e3,u=2,d=.42,f=3.5,p=900,m=[[.08,.27,.24,.41],[.92,.27,.76,.41],[.455,.27,.33,.38],[.545,.27,.67,.38],[.46,.44,.54,.44]];function h({model:r,width:i,height:o}){let{columns:s,rows:c,squares:l}=r,u=new Uint8Array(s*c*4),d=a({name:`sand`,width:i,height:o,numbers:[`uAngle`],grid:{columns:s,rows:c,cells:u},fragment:y(s,c,o/i)}),f=new e({children:[d.view]});f.cursor=`pointer`,n({target:f,onPressed:m,onMoved:m});let p=-1;return t(f,()=>{if(r.version!==p){p=r.version;for(let e=0;e<l.length;e++)u[e*4]=l[e];d.resendGrid()}let{turned:e}=r;d.setNumber(`uAngle`,Math.PI*e*e*(3-2*e)),d.apply()}),f;function m(e,t){r.pour(v(e/i,g)*s,v(t/o,_)*c)}}var g=.11,_=.1;function v(e,t){return(e-t)/(1-2*t)}function y(e,t,n){return`${i}
const vec2 SIZE = vec2(${e}.0, ${t}.0);
const vec2 INSET = vec2(${g}, ${_});
const float TALLNESS = ${n.toFixed(5)};

vec3 grain(float number) {
    if (number < 1.5) return vec3(0.90, 0.38, 0.24);
    if (number < 2.5) return vec3(0.96, 0.65, 0.28);
    if (number < 3.5) return vec3(0.97, 0.86, 0.62);
    if (number < 4.5) return vec3(0.36, 0.66, 0.62);
    if (number < 5.5) return vec3(0.17, 0.39, 0.52);
    return vec3(0.28, 0.17, 0.34);
}

vec3 timber(vec2 along) {
    float line = sin(along.y * 150.0 + 5.0 * sin(along.x * 7.0) + 2.0 * sin(along.x * 23.0));
    return vec3(0.40, 0.25, 0.15) * (1.0 + 0.10 * line + 0.05 * hash(floor(along * 500.0)));
}

vec3 paint(vec2 at) {
    vec3 wall = mix(vec3(0.89, 0.87, 0.82), vec3(0.83, 0.81, 0.76), at.y);
    // Where this place is in the frame, before it was turned
    vec2 from = (at - 0.5) * vec2(1.0, TALLNESS);
    vec2 half_ = 0.5 * (1.0 - 2.0 * INSET) * vec2(1.0, TALLNESS);
    float c = cos(uAngle);
    float s = sin(uAngle);
    vec2 inside = vec2(from.x * c + from.y * s, from.y * c - from.x * s);
    // It shrinks a little as it turns, to keep its corners in the picture
    inside *= 1.0 + 0.42 * s;
    float pixel = fwidth(at.x) * (1.0 + 0.42 * s);
    vec2 past = abs(inside) - half_;
    float glass = max(past.x, past.y);
    float shadow = length(max(abs(inside - vec2(-0.012, 0.02)) - half_ - 0.03, 0.0));
    wall *= 0.72 + 0.28 * smoothstep(0.0, 0.05, shadow);

    float frame = length(max(past - 0.034, 0.0)) - 0.012;
    vec2 grainAlong = past.x > past.y ? inside.yx : inside;
    vec3 wood = timber(grainAlong) * (1.05 - 6.0 * abs(glass - 0.022));
    vec3 colour = mix(wall, wood, clamp(0.5 - frame / pixel, 0.0, 1.0));

    if (glass < 0.0) {
        vec2 place = (inside / half_ * 0.5 + 0.5) * SIZE;
        vec2 cell = floor(place);
        float number = floor(texelFetch(uGrid, ivec2(clamp(cell, vec2(0.0), SIZE - 1.0)), 0).r * 255.0 + 0.5);
        vec3 back = mix(vec3(0.975, 0.965, 0.94), vec3(0.92, 0.91, 0.88), at.y);
        if (number > 200.0) colour = timber(inside * 0.8 + 0.3) * 1.15;
        else if (number > 0.5) colour = grain(number) * (0.86 + 0.24 * hash(cell));
        else colour = back;
        // The frame's shadow on what is behind the glass
        colour *= 0.80 + 0.20 * smoothstep(0.0, 0.022, -glass);
    }
    return colour;
}
`}function b({random:e}){let t=o({random:e,columns:x,rows:S});return{view:h({model:t,width:r.width,height:r.height}),controls:[{kind:`button`,label:`Turn the frame over`,onPressed:t.turnOver},{kind:`slider`,label:`Damp to dry`,min:0,max:1,value:()=>t.dryness,onValueChanged:e=>{t.dryness=e}},{kind:`button`,label:`Start again`,onPressed:t.startAgain}],update:t.update}}var x=140,S=160;export{b as startSand};