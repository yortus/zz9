import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./endless-floor-CsKfcCgJ.js";import{l as i}from"./shared-B_G-Wf6c.js";function a(){let e=1,t=0,n=0,r=0;return{get aX(){return e},get aY(){return t},get bX(){return n},get bY(){return r},slide(e,t,n,r){i(e,t),i(-n,-r)},bringMiddleBack(i){let{mirrorX:l,mirrorRadius:u}=i,d=2*Math.PI/i.sides,f=0,p=0;for(let i=0;i<o;i++){let i=e*e+t*t,o=(n*e-r*t)/i,s=(n*t+r*e)/i,m=Math.round(Math.atan2(s,o)/d);if(m!==0){c(-m*d);continue}if((o-l)**2+s*s>=u*u-1e-9)break;a(l,u),f++,p++}p%2==1&&(a(l,u),f++),f%2==1&&s()}};function i(i,a){let o=1/Math.sqrt(1-i*i-a*a),s=(e+n*i+r*a)*o,c=(t+r*i-n*a)*o,l=(e*i-t*a+n)*o,u=(e*a+t*i+r)*o,d=1/Math.sqrt(s*s+c*c-l*l-u*u);e=s*d,t=c*d,n=l*d,r=u*d}function a(i,a){let o=(i*t+r)/a,s=(i*e-n)/a,c=(i*r+t)/a,l=(i*n-e)/a;e=o,t=s,n=c,r=l}function s(){t=-t,r=-r}function c(i){let a=Math.cos(i/2),o=Math.sin(i/2),s=e*a-t*o,c=n*a-r*o;t=e*o+t*a,r=n*o+r*a,e=s,n=c}}var o=100,s=[c(5,4),c(6,4),c(7,3),c(8,3)];function c(e,t){let n=Math.cos(Math.PI/t),r=Math.sin(Math.PI/e),i=Math.sqrt(n*n-r*r);return{sides:e,tilesAtCorner:t,mirrorX:n/i,mirrorRadius:r/i}}function l({random:e}){let t=a(),n=s[e.nextIndex(2)],r=e.between(0,2*Math.PI),i=!1,o=0,c=0,l={placement:t,get tiling(){return n},set tiling(e){n=e,t.bringMiddleBack(n)},speed:.4,hold(e,t){i=!0,o=e*p(e,t),c=t*p(e,t)},dragTo(e,r){let i=p(e,r);t.slide(o,c,e*i,r*i),t.bringMiddleBack(n),o=e*i,c=r*i},release(){i=!1},update(e){if(i||e===0)return;r+=e/u*2*Math.PI;let a=l.speed*d*e;t.slide(0,0,Math.cos(r)*a,Math.sin(r)*a),t.bringMiddleBack(n)}};return l}var u=9e4,d=25e-5,f=.92;function p(e,t){return Math.min(1,f/Math.max(1e-9,Math.sqrt(e*e+t*t)))}function m({model:r,width:a,height:o}){let s=Math.min(a,o)*h,c=i({name:`endless-floor`,width:a,height:o,numbers:[`uSides`,`uTilesAtCorner`,`uPixel`],pairs:[`uA`,`uB`,`uMirror`,`uScale`],fragment:g});c.setPair(`uScale`,a/s,o/s),c.setNumber(`uPixel`,1/s);let l=new e({children:[c.view]});l.cursor=`grab`;let u=(e,t)=>(e-t/2)/s;return n({target:l,onPressed:(e,t)=>r.hold(u(e,a),u(t,o)),onMoved:(e,t)=>r.dragTo(u(e,a),u(t,o)),onReleased:r.release}),t(l,()=>{let{placement:e,tiling:t}=r;c.setPair(`uA`,e.aX,e.aY),c.setPair(`uB`,e.bX,e.bY),c.setPair(`uMirror`,t.mirrorX,t.mirrorRadius),c.setNumber(`uSides`,t.sides),c.setNumber(`uTilesAtCorner`,t.tilesAtCorner),c.apply()}),l}var h=.47,g=`
const float PI = 3.14159265;
const vec3 PAPER = vec3(0.94, 0.90, 0.82);
const vec3 INK = vec3(0.10, 0.12, 0.22);

vec2 multiply(vec2 a, vec2 b) {
    return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

/** How far apart two points of the map are on the floor itself. */
float measureFloor(vec2 a, vec2 b) {
    vec2 between = a - b;
    float spread = 2.0 * dot(between, between) / ((1.0 - dot(a, a)) * (1.0 - dot(b, b)));
    return log(1.0 + spread + sqrt(spread * (spread + 2.0)));
}

vec3 paint(vec2 at) {
    vec2 frame = (at - 0.5) * uScale;
    float fromMiddle = length(frame);
    // Where the pixel is on the map
    vec2 z = frame * min(1.0, 0.9995 / max(fromMiddle, 1e-4));
    vec2 top = multiply(uA, z) + uB;
    vec2 bottom = vec2(uB.x * z.x + uB.y * z.y + uA.x, uB.x * z.y - uB.y * z.x - uA.y);
    vec2 place = multiply(top, vec2(bottom.x, -bottom.y)) / dot(bottom, bottom);

    float wedge = 2.0 * PI / uSides;
    float flips = 0.0;
    float edgeFlips = 0.0;
    for (int i = 0; i < 40; i++) {
        float angle = atan(place.y, place.x);
        angle -= wedge * floor(angle / wedge + 0.5);
        place = length(place) * vec2(cos(angle), sin(angle));
        vec2 fromMirror = place - vec2(uMirror.x, 0.0);
        float size = dot(fromMirror, fromMirror);
        if (size >= uMirror.y * uMirror.y) break;
        place = vec2(uMirror.x, 0.0) + fromMirror * uMirror.y * uMirror.y / size;
        flips += 1.0;
        edgeFlips += 1.0;
    }
    if (place.y < 0.0) {
        place.y = -place.y;
        flips += 1.0;
    }

    // How much floor a pixel covers here, which grows without end toward the rim
    float pixel = 2.0 * uPixel / max(1.0 - dot(z, z), 1e-4);
    float corner = PI / uSides;
    float cornerReach = uMirror.x * cos(corner) - sqrt(max(0.0, uMirror.x * uMirror.x * cos(corner) * cos(corner) - 1.0));
    vec2 cornerPlace = cornerReach * vec2(cos(corner), sin(corner));
    float tileReach = measureFloor(vec2(0.0), cornerPlace);
    float fromTile = measureFloor(vec2(0.0), place) / tileReach;
    float fromCorner = measureFloor(cornerPlace, place) / tileReach;
    vec2 fromMirror = place - vec2(uMirror.x, 0.0);
    float edgeBend = (dot(fromMirror, fromMirror) - uMirror.y * uMirror.y) / (uMirror.y * (1.0 - dot(place, place)));
    float fromEdge = log(edgeBend + sqrt(edgeBend * edgeBend + 1.0));
    float soft = pixel / tileReach;

    // Four tiles at each corner can take turns at two colours. Three can't, so those tiles are all alike
    float isOther = uTilesAtCorner > 3.5 ? mod(edgeFlips, 2.0) : 0.0;
    vec3 ground = mix(vec3(0.13, 0.33, 0.42), vec3(0.88, 0.83, 0.72), isOther);
    vec3 petal = mix(vec3(0.95, 0.72, 0.32), vec3(0.76, 0.29, 0.21), isOther);
    vec3 heart = mix(vec3(0.76, 0.29, 0.21), vec3(0.13, 0.33, 0.42), isOther);
    float angle = atan(place.y, place.x) / corner;
    float bend = 0.5 + 0.5 * cos(PI * angle);
    float petalReach = 0.30 + 0.42 * (1.0 - pow(1.0 - bend, 0.55));
    // Half of each petal, and of each tile, is in the shade, as if it were folded along its middle
    float shade = 0.90 + 0.10 * mod(flips, 2.0);
    vec3 colour = ground * shade;
    colour = mix(heart * shade, colour, smoothstep(-soft, soft, fromCorner - 0.20));
    colour = mix(ground, colour, smoothstep(-soft, soft, fromCorner - 0.09));
    colour = mix(petal * (0.82 + 0.18 * mod(flips, 2.0)), colour, smoothstep(-soft, soft, fromTile - petalReach));
    colour = mix(ground, colour, smoothstep(-soft, soft, fromTile - 0.24));
    colour = mix(heart, colour, smoothstep(-soft, soft, fromTile - 0.17));
    colour = mix(INK, colour, smoothstep(-pixel, pixel, fromEdge - 0.018));
    // Where a pixel covers a whole tile, it takes the colour of them all together
    colour = mix(colour, vec3(0.46, 0.42, 0.38), smoothstep(0.35, 1.6, soft));

    float rim = 1.0 - fromMiddle;
    colour = mix(colour, INK, smoothstep(uPixel, -uPixel, rim));
    return mix(PAPER, colour, smoothstep(-uPixel, uPixel, rim + 0.012));
}
`;function _({random:e}){let t=l({random:e});return{view:m({model:t,width:r.width,height:r.height}),controls:[{kind:`choice`,label:`Sides of each tile`,options:s.map(e=>String(e.sides)),index:()=>s.indexOf(t.tiling),onIndexChanged:e=>{t.tiling=s[e]}},{kind:`slider`,label:`Speed`,min:0,max:1,value:()=>t.speed,onValueChanged:e=>{t.speed=e}}],update:t.update}}export{_ as startEndlessFloor};