import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import{n as r}from"./CanvasRenderer-L9bthFL5.js";import{t as i}from"./Text-D3QREUD_.js";import"./src-DklFogWe.js";import{t as a}from"./same-grey-D011nBMz.js";import{l as o}from"./shared-B_G-Wf6c.js";function s(){let e=new Float32Array(c*2),t=new Float32Array(c),n;return{isJoined:!1,offsets:e,get heldTile(){return n},lift(e){n=e},moveBy(r,i){n!==void 0&&(e[n*2]+=r,e[n*2+1]+=i,t[n]=l)},release(){n=void 0},update(r){for(let i=0;i<c;i++){if(i===n)continue;let a=Math.min(t[i],r);t[i]-=a;let o=Math.exp(-(r-a)/u);e[i*2]*=o,e[i*2+1]*=o}}}}var c=2,l=9e3,u=500;function d({turn:e,tilt:t,distance:n,focus:r}){let i=[-Math.cos(t)*Math.cos(e),-Math.sin(t),-Math.cos(t)*Math.sin(e)],a=[-i[0]*n,-i[1]*n,-i[2]*n],o=[Math.sin(e),0,-Math.cos(e)],s=[-Math.sin(t)*Math.cos(e),Math.cos(t),-Math.sin(t)*Math.sin(e)];return{place:a,forward:i,right:o,up:s,focus:r,project(e,t){let[n,c,l]=[e-a[0],-a[1],t-a[2]],u=n*i[0]+c*i[1]+l*i[2];return[.5+r*(n*o[0]+l*o[2])/u,.5-r*(n*s[0]+c*s[1]+l*s[2])/u]}}}function f({model:a,size:s}){let c=o({name:`same-grey`,width:s,height:s,fragment:x}),l=_.map(([e,t])=>g.project(e+.5,t+.5)),u=_.map(([t,n],a)=>{let o=[[0,0],[1,0],[1,1],[0,1]].flatMap(([e,r])=>{let[i,o]=g.project(t+e,n+r);return[(i-l[a][0])*s,(o-l[a][1])*s]}),c=new i({text:a===0?`A`:`B`,anchor:.5,resolution:2,style:{fontFamily:`system-ui, sans-serif`,fontSize:s*.042,fontWeight:`600`,fill:2369067}});return new e({children:[new r().poly(o).fill(m),c]})}),d=new r,f=new e({children:[c.view,d,...u]});f.cursor=`grab`;let p=0,h=0;return n({target:f,onPressed:(e,t)=>{p=e,h=t;let n=b(e,t);n!==void 0&&a.lift(n)},onMoved:(e,t)=>{a.moveBy((e-p)/s,(t-h)/s),p=e,h=t},onReleased:a.release}),t(f,()=>{for(let e=0;e<u.length;e++)u[e].position.set(v(e),y(e));d.visible=a.isJoined,a.isJoined&&d.clear().moveTo(v(0),y(0)).lineTo(v(1),y(1)).stroke({color:m,width:s*.055})}),f;function v(e){return(l[e][0]+a.offsets[e*2])*s}function y(e){return(l[e][1]+a.offsets[e*2+1])*s}function b(e,t){let n,r=s*.1;for(let i=0;i<u.length;i++){let a=Math.hypot(v(i)-e,y(i)-t);a>=r||(r=a,n=i)}return n}}var p=116,m=p*65793,h=210,g=d({turn:1.12,tilt:.86,distance:12,focus:1.62}),_=[[-1,3],[1,0]],v=[-1.15,1.45,-.95],y=[-.68,.62,-.39];function b(e){return`vec3(${e.map(e=>e.toFixed(5)).join(`, `)})`}var x=`
const vec3 PLACE = ${b(g.place)};
const vec3 FORWARD = ${b(g.forward)};
const vec3 RIGHT = ${b(g.right)};
const vec3 UP = ${b(g.up)};
const float FOCUS = ${g.focus.toFixed(4)};
const vec3 BALL = ${b(v)};
const vec3 LIGHT = ${b(y)};
const float GREY = ${p}.0 / 255.0;
const float PALE = ${h}.0 / 255.0;

float findShade(vec3 at) {
    // How far the ray to the light passes from the middle of the ball
    vec3 light = normalize(LIGHT);
    vec3 off = BALL - at;
    float away = length(off - light * dot(off, light));
    return mix(GREY / PALE, 1.0, smoothstep(0.86 * BALL.y, 1.16 * BALL.y, away));
}

vec3 look(vec2 at) {
    vec3 ray = normalize(FORWARD + (at.x - 0.5) / FOCUS * RIGHT - (at.y - 0.5) / FOCUS * UP);
    vec3 off = PLACE - BALL;
    float b = dot(off, ray);
    float inside = b * b - dot(off, off) + BALL.y * BALL.y;
    if (inside > 0.0) {
        vec3 normal = normalize(PLACE + ray * (-b - sqrt(inside)) - BALL);
        float lit = max(0.0, dot(normal, normalize(LIGHT)));
        // Light from the floor reaches the underside
        float low = 0.5 - 0.5 * normal.y;
        vec3 colour = vec3(0.80, 0.27, 0.13) * (0.36 + 0.80 * lit + 0.26 * low);
        float shine = max(0.0, dot(reflect(ray, normal), normalize(LIGHT)));
        return colour + 0.35 * pow(shine, 40.0);
    }
    vec3 floorAt = PLACE + ray * (-PLACE.y / ray.y);
    vec2 tile = floor(floorAt.xz);
    float isPale = mod(tile.x + tile.y, 2.0) < 0.5 ? 0.0 : 1.0;
    return vec3(mix(GREY, PALE, isPale) * findShade(floorAt));
}

vec3 paint(vec2 at) {
    // Four looks for each pixel, so the tiles have clean edges
    vec2 pixel = 0.25 * vec2(dFdx(at.x), dFdy(at.y));
    return 0.25 * (look(at + pixel) + look(at - pixel) + look(at + vec2(pixel.x, -pixel.y)) + look(at + vec2(-pixel.x, pixel.y)));
}
`;function S(){let e=s();return{view:f({model:e,size:a.width}),controls:[{kind:`choice`,label:`Bar between them`,options:[`Off`,`On`],index:()=>+!!e.isJoined,onIndexChanged:t=>{e.isJoined=t===1}}],update:e.update}}export{S as startSameGrey};