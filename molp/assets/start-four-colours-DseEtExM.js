import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t,s as n}from"./view-tick-api-DRI3Vt82.js";import{n as r}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as i}from"./four-colours--nrFiL3z.js";import{l as a,t as o}from"./shared-B_G-Wf6c.js";var s=[[.02,4,13,1.3],[.009,17,27,.4],[.004,53,41,2],[.02,12,5,4.1],[.009,29,-15,2.7],[.004,38,57,5.2]];function c(e){let t=new Float32Array(363),n=[e.between(0,6),e.between(0,6)],r=0;for(let i=0;i<121;i++){let a=(i%11+.5+e.between(-.42,.42))/11,o=(Math.floor(i/11)+.5+e.between(-.42,.42))/11,s=Math.atan2(o-.5,a-.5),c=.385+.035*Math.sin(3*s+n[0])+.025*Math.sin(5*s+n[1]),l=Math.hypot(a-.5,o-.5)<c;t[3*i]=a,t[3*i+1]=o,t[3*i+2]=l?r:-1,l&&r++}let i=new Int16Array(l*l);for(let e=0;e<i.length;e++)i[e]=f((e%l+.5)/l,(Math.floor(e/l)+.5)/l);let a=Array.from({length:r},(e,t)=>t),o=new Set;for(let[n,r]of p(e=>t[3*i[e]+2]))o.has(n)||o.has(r)||e.next()>u||(o.add(n),o.add(r),a[r]=n);let c=new Map([...new Set(a)].map((e,t)=>[e,t]));for(let e=0;e<121;e++)t[3*e+2]>=0&&(t[3*e+2]=c.get(a[t[3*e+2]])??-1);let d=Array.from({length:c.size},()=>[]);for(let[e,n]of p(e=>t[3*i[e]+2]))d[e].push(n),d[n].push(e);return{sites:t,countryCount:c.size,neighbours:d,findCountryAt:(e,n)=>t[3*f(e,n)+2]};function f(e,n){let r=e,i=n;for(let t=0;t<s.length;t++){let[a,o,c,l]=s[t],u=a*Math.sin(o*e+c*n+l);t<s.length/2?r+=u:i+=u}let a=0,o=1/0;for(let e=0;e<121;e++){let n=(t[3*e]-r)**2+(t[3*e+1]-i)**2;n>=o||(o=n,a=e)}return a}function p(e){let t=new Map;for(let n=0;n<i.length;n++){let r=e(n);for(let a of[(n+1)%l===0?n:n+1,n+l<i.length?n+l:n]){let n=e(a);if(r===n||r<0||n<0)continue;let i=[Math.min(r,n),Math.max(r,n)];t.set(i[0]*1e3+i[1],i)}}return[...t.values()]}}var l=170,u=.16;function d({random:e}){let t=c(e),n=new Uint8Array(t.countryCount),r=[],i=new Uint8Array(t.countryCount),a,o=[],s=4,l=f,u=!1,d=0,_=0,v=0,y=0;for(;r.length<t.countryCount*.4;)S();return{drawMap:b,get island(){return t},get colours(){return n},get isDone(){return u},get undoCount(){return d},get mapNumber(){return _},get colourCount(){return s},set colourCount(e){s=e,x()},get speed(){return l},set speed(e){l=e},changeColour(e){if(!u||o.length>0||e<0||n[e]===0)return;y=0;let r=n[e],i=r%s+1,a=[e],c=new Map([[e,0]]);for(let e=0;e<a.length;e++){let s=c.get(a[e])??0;o.push({country:a[e],colour:n[a[e]]===r?i:r,inMs:s*m});for(let o of t.neighbours[a[e]])c.has(o)||n[o]!==r&&n[o]!==i||(c.set(o,s+1),a.push(o))}D(0)},update(e){if(e===0)return;if(o.length>0){D(e);return}if(u){y+=e,y>=p&&b();return}let t=1e3/l;for(v=Math.min(3*t,v+e);v>=t&&!u;)v-=t,S()}};function b(){t=c(e),n=new Uint8Array(t.countryCount),i=new Uint8Array(t.countryCount),_++,x()}function x(){n.fill(0),i.fill(0),r=[],o=[],a=void 0,u=!1,d=0,y=0,v=0}function S(){let e=a??w();if(e===void 0){u=!0;return}let t=E(T(e)&~i[e]);if(t>0){n[e]=t,r.push(e),a=void 0;return}i[e]=0;let o=r.pop();if(d++,o===void 0||d>h){C(),u=!0;return}i[o]|=1<<n[o],n[o]=0,a=o}function C(){for(let e=0;e<t.countryCount;e++)n[e]===0&&(n[e]=E(T(e)))}function w(){let e,r=1/0;for(let i=0;i<t.countryCount;i++){if(n[i]!==0)continue;let a=g(T(i))-t.neighbours[i].length/100;a>=r||(r=a,e=i)}return e}function T(e){let r=(1<<s+1)-2,i=t.neighbours[e];for(let e=0;e<i.length;e++)r&=~(1<<n[i[e]]);return r}function E(t){let n=0,r=0;for(let i=1;i<=s;i++)t&1<<i&&(n++,e.nextIndex(n)===0&&(r=i));return r}function D(e){for(let t=o.length-1;t>=0;t--){let r=o[t];r.inMs-=e,!(r.inMs>0)&&(n[r.country]=r.colour,o.splice(t,1))}o.length===0&&C()}}var f=5,p=16e3,m=130,h=90;function g(e){let t=0;for(let n=e;n>0;n&=n-1)t++;return t}function _({model:i,width:o,height:s}){let c=new Uint8Array(v*4),l=a({name:`four-colours`,width:o,height:s,tripleLists:{uSites:v},grid:{columns:v,rows:1,cells:c},fragment:b()}),u=new e({children:[l.view]});u.cursor=`pointer`,r({target:u,onPressed:(e,t)=>{i.changeColour(i.island.findCountryAt(e/o,t/s))}});let d=new Uint8Array(v),f=new Uint8Array(v),p=new Float32Array(v);h(),p.fill(1);let m=-1;return n(u,e=>{h();for(let t=0;t<p.length;t++)p[t]=Math.min(1,p[t]+e/y)}),t(u,()=>{i.mapNumber!==m&&(m=i.mapNumber,l.setTripleList(`uSites`,i.island.sites),l.apply());for(let e=0;e<v;e++)c[e*4]=f[e],c[e*4+1]=d[e],c[e*4+2]=p[e]*255;l.resendGrid()}),u;function h(){let{colours:e}=i;for(let t=0;t<e.length;t++)e[t]!==f[t]&&(d[t]=f[t],f[t]=e[t],p[t]=0)}}var v=121,y=260;function b(){let[e,t]=[s.slice(0,3),s.slice(3)].map(e=>e.map(([e,t,n,r])=>`${e.toFixed(4)} * sin(${t.toFixed(1)} * at.x + ${n.toFixed(1)} * at.y + ${r.toFixed(1)})`).join(` + `));return`${o}
const int SITES = ${v};

const vec3 PAPER = vec3(0.955, 0.925, 0.85);
const vec3 INK = vec3(0.24, 0.17, 0.14);

vec3 wash(float number) {
    if (number < 0.5) return PAPER;
    if (number < 1.5) return vec3(0.90, 0.52, 0.42);
    if (number < 2.5) return vec3(0.95, 0.78, 0.40);
    if (number < 3.5) return vec3(0.52, 0.69, 0.50);
    if (number < 4.5) return vec3(0.42, 0.58, 0.74);
    return vec3(0.66, 0.50, 0.70);
}

vec3 paint(vec2 at) {
    vec2 place = at + vec2(${e}, ${t});
    float least = 9.0;
    vec3 mine = vec3(0.0);
    for (int i = 0; i < SITES; i++) {
        vec2 to = uSites[i].xy - place;
        float distance_ = dot(to, to);
        if (distance_ < least) {
            least = distance_;
            mine = uSites[i];
        }
    }
    // How far it is to the nearest border, and to the nearest coast
    float border = 9.0;
    float coast = 9.0;
    for (int i = 0; i < SITES; i++) {
        if (abs(uSites[i].z - mine.z) < 0.5) continue;
        vec2 to = uSites[i].xy - place;
        float away = 0.5 * (dot(to, to) - least) / length(uSites[i].xy - mine.xy);
        border = min(border, away);
        if (min(uSites[i].z, mine.z) < 0.0) coast = min(coast, away);
    }
    float paper = 0.94 + 0.05 * noise(at * 9.0) + 0.05 * noise(at * vec2(160.0, 150.0));
    float pixel = fwidth(at.x);
    if (mine.z < 0.0) {
        // Lines that follow the coast, farther and farther apart, and fade out at sea
        float ring = sqrt(max(coast, 0.0)) * 26.0;
        float line = 1.0 - smoothstep(0.10, 0.22, abs(fract(ring) - 0.5));
        vec3 sea = mix(vec3(0.74, 0.83, 0.82), vec3(0.86, 0.88, 0.82), smoothstep(0.0, 0.10, coast));
        sea = mix(sea, vec3(0.36, 0.52, 0.56), 0.42 * line * smoothstep(0.085, 0.0, coast));
        return mix(INK, sea * paper, smoothstep(0.0012, 0.0012 + 1.5 * pixel, coast));
    }
    vec4 facts = floor(texelFetch(uGrid, ivec2(int(mine.z + 0.5), 0), 0) * 255.0 + 0.5);
    // The new colour soaks in from the borders
    float soaked = smoothstep(0.0, 0.35, facts.b / 255.0 * 1.35 - clamp(border * 22.0, 0.0, 1.0));
    vec3 colour = mix(wash(facts.g), wash(facts.r), soaked);
    float number = mix(facts.g, facts.r, soaked);
    float strength = number < 0.5 ? 0.0 : 1.0;
    float pool = noise(at * 14.0 + mine.z);
    colour = mix(colour, colour * colour, strength * (0.16 + 0.55 * smoothstep(0.014, 0.0, border) + 0.25 * pool));
    colour *= paper;
    float isCoast = step(coast, border + 0.0001);
    float width_ = mix(0.0011, 0.0024, isCoast);
    return mix(INK, colour, smoothstep(width_, width_ + 1.5 * pixel, border));
}
`}function x({random:e}){let t=d({random:e});return{view:_({model:t,width:i.width,height:i.height}),controls:[{kind:`choice`,label:`Colours to use`,options:S.map(String),index:()=>S.indexOf(t.colourCount),onIndexChanged:e=>{t.colourCount=S[e]}},{kind:`slider`,label:`Speed`,min:1,max:20,value:()=>t.speed,onValueChanged:e=>{t.speed=e}},{kind:`button`,label:`Another map`,onPressed:t.drawMap}],update:t.update}}var S=[3,4,5];export{x as startFourColours};