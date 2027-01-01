import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./coats-r2_Y5BWc.js";import{l as i,t as a}from"./shared-B_G-Wf6c.js";var o=[{name:`Leopard`,balance:.1,stretch:1},{name:`Zebra`,balance:.5,stretch:2.4},{name:`Giraffe`,balance:.88,stretch:1},{name:`Fish`,balance:.5,stretch:1}];function s({random:e,columns:t,rows:n}){let r=t*n,i=new Float32Array(r),a=new Float32Array(r),s=new Float32Array(r),h=new Float32Array(r),g=0,_=o[0].balance,v=0,y=0,b=!1;x();for(let e=0;e<36;e++)S();return{columns:t,rows:n,colours:i,startAgain:x,get version(){return v},get coatIndex(){return g},set coatIndex(e){g=e,_=o[e].balance,x()},get balance(){return _},set balance(e){_=e,b=!1},startSpot(e,r){let a=Math.max(0,Math.floor(r-p)),o=Math.min(n-1,Math.ceil(r+p));for(let n=a;n<=o;n++)for(let a=Math.max(0,Math.floor(e-p));a<=Math.min(t-1,Math.ceil(e+p));a++)Math.hypot(a-e,n-r)<=p&&(i[n*t+a]=1);b=!1,v++},update(e){if(!(e===0||b))for(y=Math.min(3*c,y+e);y>=c;)y-=c,S()}};function x(){for(let t=0;t<r;t++)i[t]=-.35+e.between(-.02,.02);for(let t=0;t<m;t++)i[e.nextIndex(r)]=.9;b=!1,v++}function S(){let{stretch:e}=o[g];C(a,l,Math.round(l*e)),C(s,u,Math.round(u*e));let t=(_-.5)*.36,n=0;for(let e=0;e<r;e++){let r=(Math.tanh(d*(a[e]-.93*s[e]+t))-i[e])*f;i[e]+=r,n+=Math.abs(r)}b=n<1e-4*r,v++}function C(e,t,n){w(i,h,t),w(h,e,t),T(e,h,n),T(h,e,n)}function w(e,r,i){let a=1/(2*i+1);for(let o=0;o<n;o++){let n=o*t,s=n+t-1,c=e[n]*(i+1);for(let t=0;t<i;t++)c+=e[n+t];for(let t=n;t<=s;t++)c+=e[Math.min(s,t+i)]-(t===n?e[n]:e[Math.max(n,t-i-1)]),r[t]=c*a}}function T(e,r,i){let a=1/(2*i+1),o=(n-1)*t;for(let s=0;s<t;s++){let c=e[s]*(i+1);for(let n=0;n<i;n++)c+=e[n*t+s];for(let l=0;l<n;l++){let n=Math.min(o,(l+i)*t),u=Math.max(0,(l-i-1)*t);c+=e[n+s]-e[u+s],r[l*t+s]=c*a}}}}var c=33,l=1,u=4,d=5,f=.09,p=2.6,m=260;function h({model:r,width:a,height:o}){let{columns:s,rows:c}=r,l=new Uint8Array(s*c*4),u=i({name:`coats`,width:a,height:o,numbers:[`uCoat`],grid:{columns:s,rows:c,cells:l},fragment:g}),d=new e({children:[u.view]});d.cursor=`pointer`,n({target:d,onPressed:p,onMoved:p});let f=-1;return t(d,()=>{let{version:e,colours:t,coatIndex:n}=r;if(e!==f){f=e;for(let e=0;e<t.length;e++)l[e*4]=Math.max(0,Math.min(255,127.5+127.5*t[e]));u.resendGrid(),u.setNumber(`uCoat`,n),u.apply()}}),d;function p(e,t){r.startSpot(e/a*s-.5,t/o*c-.5)}}var g=`${a}
// How far a place is from the nearest line along the top of the colour's hills. How the ground slopes, and how it bends, say where that is
float findRidge(vec2 at) {
    const float STEP = 0.021;
    vec2 x = vec2(STEP, 0.0);
    vec2 y = vec2(0.0, STEP);
    float here = readGrid(at).r;
    float left = readGrid(at - x).r;
    float right = readGrid(at + x).r;
    float up = readGrid(at - y).r;
    float down = readGrid(at + y).r;
    float corners = readGrid(at + x + y).r + readGrid(at - x - y).r - readGrid(at + x - y).r - readGrid(at - x + y).r;
    vec2 slope = vec2(right - left, down - up) / (2.0 * STEP);
    vec3 bend = vec3(right + left - 2.0 * here, down + up - 2.0 * here, 0.25 * corners) / (STEP * STEP);
    // The way across the ridge is the one along which the ground bends down the most
    float middle = 0.5 * (bend.x + bend.y);
    float spread = length(vec2(0.5 * (bend.x - bend.y), bend.z));
    float most = middle - spread;
    if (most > -60.0) return 1.0;
    float angle = 0.5 * atan(2.0 * bend.z, bend.x - bend.y) + 1.570796;
    return abs(dot(slope, vec2(cos(angle), sin(angle))) / most);
}

vec3 paintFish(vec2 at) {
    // Rows of scales, each row half a scale along from the last
    vec2 place = at * vec2(26.0, 46.0);
    float number = floor(place.y);
    vec2 scale = vec2(fract(place.x + 0.5 * mod(number, 2.0)) - 0.5, fract(place.y));
    // The scale above covers the top of this one
    vec2 beside = vec2(scale.x - (scale.x > 0.0 ? 0.5 : -0.5), scale.y);
    float rim = length(vec2(beside.x, 0.5 * (beside.y + 1.0))) / 0.56;
    if (rim > 1.0) rim = length(vec2(scale.x, 0.5 * scale.y)) / 0.56;
    // This one covers the top of the next row's
    if (rim > 1.0) rim = length(vec2(beside.x, 0.5 * (1.0 - beside.y))) / 0.56;
    float on = smoothstep(0.42, 0.58, readGrid(at).r);
    vec3 blue = mix(vec3(0.04, 0.16, 0.42), vec3(0.10, 0.45, 0.68), noise(at * 3.0));
    vec3 gold = mix(vec3(0.98, 0.72, 0.16), vec3(0.98, 0.50, 0.14), at.y);
    vec3 colour = mix(blue, gold, on);
    colour *= 1.06 - 0.34 * smoothstep(0.62, 1.0, rim) - 0.10 * smoothstep(0.7, 0.0, rim);
    float shine = smoothstep(0.35, 0.0, abs(at.y - 0.34 - 0.05 * sin(at.x * 4.0)));
    return colour * (0.82 + 0.30 * shine);
}

vec3 paint(vec2 at) {
    if (uCoat > 2.5) return paintFish(at);
    // Fur: thin strands that all lie nearly one way, which carry the colour a little along with them
    float lie = 0.35 * (noise(at * 3.0) - 0.5);
    vec2 combed = vec2(at.x + lie * at.y, at.y);
    float strand = noise(combed * vec2(230.0, 22.0));
    float fine = noise(combed * vec2(420.0, 40.0) + 9.0);
    vec2 root = at + vec2(0.004 * (fine - 0.5), 0.022 * (strand - 0.5));
    float value = readGrid(root).r;
    vec3 colour;
    if (uCoat < 0.5) {
        // The leopard: rosettes, whose middles are a warmer gold than the coat
        vec3 coat = mix(vec3(0.93, 0.72, 0.42), vec3(0.98, 0.85, 0.62), smoothstep(0.35, 1.0, noise(at * 2.5)));
        float ring = smoothstep(0.34, 0.50, value);
        float middle = smoothstep(0.80, 0.93, value);
        colour = mix(coat, vec3(0.13, 0.08, 0.06), ring);
        colour = mix(colour, vec3(0.72, 0.43, 0.18), middle);
    } else if (uCoat < 1.5) {
        colour = mix(vec3(0.94, 0.91, 0.86), vec3(0.10, 0.09, 0.10), smoothstep(0.44, 0.56, value));
    } else {
        // The giraffe: here the net is the pale part, and only the ridge along the middle of it shows
        float net = value > 0.36 ? findRidge(root) : 1.0;
        vec3 patchOf = mix(vec3(0.62, 0.34, 0.15), vec3(0.40, 0.19, 0.09), smoothstep(0.75, 0.15, value));
        colour = mix(vec3(0.95, 0.85, 0.66), patchOf, smoothstep(0.0065, 0.0095, net));
    }
    colour *= 0.80 + 0.26 * strand + 0.14 * fine;
    return colour * (1.04 - 0.22 * length(at - vec2(0.45, 0.4)));
}
`;function _({random:e}){let t=s({random:e,columns:v,rows:Math.round(v*r.height/r.width)});return{view:h({model:t,width:r.width,height:r.height}),controls:[{kind:`choice`,label:`Animal`,options:o.map(e=>e.name),index:()=>t.coatIndex,onIndexChanged:e=>{t.coatIndex=e}},{kind:`slider`,label:`Spots, stripes, network`,min:0,max:1,value:()=>t.balance,onValueChanged:e=>{t.balance=e}},{kind:`button`,label:`Start again`,onPressed:t.startAgain}],update:t.update}}var v=116;export{_ as startCoats};