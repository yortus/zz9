import{o as e}from"./view-tick-api-DRI3Vt82.js";import"./src-DklFogWe.js";import{t}from"./stars-D4a9s0kQ.js";import{l as n}from"./shared-B_G-Wf6c.js";var r=[`octagons`,`dodecagons`,`hexagons`],i=.42,a=1.36;function o({random:e}){let t=e.between(0,2*Math.PI),n=0;return{tiling:r[e.nextIndex(2)],get angle(){return s-c*Math.cos(t)},set angle(e){let r=Math.acos(Math.max(-1,Math.min(1,(s-e)/c)));t=t<Math.PI?r:2*Math.PI-r,n=u},update(e){let r=Math.min(n,e);n-=r,t=(t+(e-r)/l*2*Math.PI)%(2*Math.PI)}}}var s=1.78/2,c=.9400000000000002/2,l=4e4,u=12e3;function d({model:t,width:r,height:i}){let a=n({name:`stars`,width:r,height:i,numbers:[`uAngle`,`uBand`],pairs:[`uSize`],triples:[`uCorners`],fragment:p}),{view:o}=a;return e(o,()=>{let{corners:e,tilesAcross:n}=f[t.tiling];a.setNumber(`uAngle`,t.angle),a.setTriple(`uCorners`,e),a.setPair(`uSize`,n,n*i/r),a.setNumber(`uBand`,n/r),a.apply()}),o}var f={octagons:{corners:[4,4,2],tilesAcross:2.6},dodecagons:{corners:[6,3,2],tilesAcross:2.9},hexagons:{corners:[3,3,3],tilesAcross:3.4}},p=`
const float PI = 3.14159265;
const vec3 GROUT = vec3(0.09, 0.10, 0.15);
const vec3 BAND = vec3(0.95, 0.90, 0.79);

/**
 * How far a point is inside the star round one corner of the triangle, or
 * outside it if it's below 0. The star's line starts at \`middle\`, on a side
 * of the triangle, and it ends where it meets its twin, half way between the
 * two sides. So the point is first folded on to this line's half.
 */
float findStarDepth(vec2 point, vec2 corner, vec2 middle, vec2 otherMiddle) {
    vec2 toMiddle = normalize(middle - corner);
    vec2 toOther = normalize(otherMiddle - corner);
    vec2 across = normalize(toOther - toMiddle);
    point -= max(0.0, dot(point - corner, across)) * 2.0 * across;
    // The way the plain tile's edge runs, from its middle into the triangle
    vec2 edge = normalize(toOther - dot(toOther, toMiddle) * toMiddle);
    vec2 outward = sin(uAngle) * edge + cos(uAngle) * toMiddle;
    return -dot(point - middle, outward);
}

vec3 paintGlaze(vec3 colour, float depth) {
    // Deeper in the middle of a tile, and paler toward its edge
    return colour * (1.12 - 0.42 * smoothstep(0.0, 0.32, depth));
}

vec3 paint(vec2 at) {
    vec2 point = (at - 0.5) * uSize;
    float pixel = uBand;

    // The triangle: corner A at the origin, corner B along x at 1, and corner C to one side
    float angleA = PI / uCorners.x;
    float angleB = PI / uCorners.y;
    float angleC = PI / uCorners.z;
    float sideBC = sin(angleA) / sin(angleC);
    float sideCA = sin(angleB) / sin(angleC);
    vec2 a = vec2(0.0);
    vec2 b = vec2(1.0, 0.0);
    vec2 c = sideCA * vec2(cos(angleA), sin(angleA));
    vec2 outCA = vec2(-sin(angleA), cos(angleA));
    vec2 outBC = vec2(sin(angleB), cos(angleB));

    // Fold the pixel over the triangle's sides until it's inside
    for (int i = 0; i < 24; i++) {
        point.y = abs(point.y);
        point -= 2.0 * max(0.0, dot(point, outCA)) * outCA;
        point -= 2.0 * max(0.0, dot(point - b, outBC)) * outBC;
    }

    // Each side crosses the middle of one of the plain tiles' edges
    float fromA = 0.5 * (1.0 + sideCA - sideBC);
    vec2 middleAB = vec2(fromA, 0.0);
    vec2 middleCA = fromA * normalize(c);
    vec2 middleBC = b + (1.0 - fromA) * normalize(c - b);
    float depthA = findStarDepth(point, a, middleAB, middleCA);
    float depthB = findStarDepth(point, b, middleAB, middleBC);
    float depthC = findStarDepth(point, c, middleCA, middleBC);

    float depth = max(depthA, max(depthB, depthC));
    vec3 colour = paintGlaze(vec3(0.10, 0.45, 0.47), -depth);
    if (depth > 0.0) {
        if (depth == depthA) colour = paintGlaze(vec3(0.11, 0.24, 0.56), depthA);
        else if (depth == depthB) colour = paintGlaze(uCorners.y == uCorners.x ? vec3(0.11, 0.24, 0.56) : vec3(0.70, 0.27, 0.17), depthB);
        else colour = paintGlaze(vec3(0.90, 0.62, 0.20), depthC);
    }
    // A smaller star inside each of the largest ones
    float inner = min(abs(depthA - 0.13), uCorners.y == uCorners.x ? abs(depthB - 0.13) : 1.0);
    colour = mix(BAND, colour, smoothstep(0.006 - pixel, 0.006 + pixel, inner));

    float fromLine = min(abs(depthA), min(abs(depthB), abs(depthC)));
    float halfBand = 0.028;
    colour = mix(GROUT, colour, smoothstep(-pixel, pixel, fromLine - halfBand - 0.007));
    return mix(BAND * (1.0 - 0.25 * smoothstep(0.0, halfBand, fromLine)), colour, smoothstep(-pixel, pixel, fromLine - halfBand));
}
`;function m({random:e}){let n=o({random:e});return{view:d({model:n,width:t.width,height:t.height}),controls:[{kind:`choice`,label:`Points`,options:[`8`,`12`,`6`],index:()=>r.indexOf(n.tiling),onIndexChanged:e=>{n.tiling=r[e]}},{kind:`slider`,label:`Angle`,min:i,max:a,value:()=>n.angle,onValueChanged:e=>{n.angle=e}}],update:n.update}}export{m as startStars};