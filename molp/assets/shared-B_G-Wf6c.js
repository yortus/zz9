import{Y as e,c as t,f as n,i as r,n as i,r as a,s as o,v as s}from"./CanvasPool-7KKmLlPm.js";import"./lib-Z3fdNtvF.js";import{t as c}from"./Mesh-BTNKDcfC.js";function l({numbers:e=[],pairs:t=[],triples:r=[],tripleLists:i={}}){let a=Object.entries(i),o=new n(Object.fromEntries([...e.map(e=>[e,{value:0,type:`f32`}]),...t.map(e=>[e,{value:new Float32Array(2),type:`vec2<f32>`}]),...r.map(e=>[e,{value:new Float32Array(3),type:`vec3<f32>`}]),...a.map(([e,t])=>[e,{value:new Float32Array(3*t),type:`vec3<f32>`,size:t}])])),s=o.uniforms;return{uniforms:o,declarations:[...e.map(e=>`uniform float ${e};`),...t.map(e=>`uniform vec2 ${e};`),...r.map(e=>`uniform vec3 ${e};`),...a.map(([e,t])=>`uniform vec3 ${e}[${t}];`),``].join(`
`),setNumber(e,t){s[e]=t},setPair(e,t,n){let r=s[e];r[0]=t,r[1]=n},setTriple(e,t){s[e].set(t)},setTripleList(e,t){s[e].set(t)},apply:()=>o.update()}}function u(n){let{name:r,width:a,height:o,fragment:u,grid:g,textures:_={}}=n,{uniforms:v,declarations:y,...b}=l(n),x=new i({attributes:{aPosition:[0,0,a,0,a,o,0,o],aUV:[0,0,1,0,1,1,0,1]},indexBuffer:[0,1,2,0,2,3]}),S=g===void 0?void 0:new e({resource:g.cells,width:g.columns,height:g.rows,format:`rgba8unorm`,alphaMode:`no-premultiply-alpha`}),C=g===void 0?``:m(g),w=Object.keys(_).map(e=>`uniform sampler2D ${e};\n`).join(``),T=new t({glProgram:s.from({vertex:d,fragment:`${f}${y}${w}${p}${C}${u}${h}`,name:`museum-${r}`}),resources:{picture:v,..._,...S===void 0?{}:{uGrid:S}}}),E=new c({geometry:x,shader:T});return E.on(`destroyed`,()=>{x.destroy(!0),T.destroy(),S?.destroy()}),{view:E,...b,resendGrid:()=>S?.update()}}var d=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() {
    vUV = aUV;
    mat3 toClip = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((toClip * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
}
`,f=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
`,p=`
vec3 sweep(float t, vec3 offsets) {
    return 0.5 + 0.5 * cos(6.28318 * (t + offsets));
}
`;function m({columns:e,rows:t}){return`
uniform sampler2D uGrid;
vec4 readGrid(vec2 at) {
    const vec2 SIZE = vec2(${e}.0, ${t}.0);
    vec2 cell = at * SIZE - 0.5;
    vec2 part = fract(cell);
    cell -= part;
    vec2 back = 1.0 - part;
    vec2 w0 = back * back * back / 6.0;
    vec2 w1 = (4.0 - 6.0 * part * part + 3.0 * part * part * part) / 6.0;
    vec2 w3 = part * part * part / 6.0;
    vec2 w2 = 1.0 - w0 - w1 - w3;
    vec2 low = w0 + w1;
    vec2 high = w2 + w3;
    vec2 from = (cell - 0.5 + w1 / low) / SIZE;
    vec2 to = (cell + 1.5 + w3 / high) / SIZE;
    return texture(uGrid, vec2(from.x, from.y)) * low.x * low.y + texture(uGrid, vec2(to.x, from.y)) * high.x * low.y
        + texture(uGrid, vec2(from.x, to.y)) * low.x * high.y + texture(uGrid, vec2(to.x, to.y)) * high.x * high.y;
}
`}var h=`
void main() {
    finalColor = vec4(paint(vUV), 1.0);
}
`,g=`
// Without this, a fragment shader's whole numbers may have only 16 bits
precision highp int;

float hash(ivec2 cell) {
    uvec2 q = uvec2(cell) * uvec2(1597334673u, 3812015801u);
    uint n = (q.x ^ q.y) * 1597334673u;
    n ^= n >> 15;
    return float(n * 2147001325u >> 8) / 16777216.0;
}

float hash(vec2 cell) {
    return hash(ivec2(cell));
}
`;function _({width:e,height:t}){let{view:n,setTriple:r,setPair:i,apply:a}=u({name:`canvas`,width:e,height:t,pairs:[`uSize`],triples:[`uColour`],fragment:v});return i(`uSize`,e,t),{view:n,setColour(e){r(`uColour`,[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]),a()}}}var v=`${g}
vec3 paint(vec2 at) {
    // Threads that go over and under each other
    vec2 thread = at * uSize / 3.0;
    vec2 cell = floor(thread);
    vec2 part = fract(thread) - 0.5;
    float isOver = mod(cell.x + cell.y, 2.0);
    float round = isOver > 0.5 ? part.x : part.y;
    float light = 0.93 + 0.11 * (0.5 - 2.0 * round * round) + 0.06 * (hash(cell) - 0.5);
    return uColour * light;
}
`;function y(e){let{name:n,lineCount:o,paths:u={},spots:d={},facts:f={},isLight:p=!1,hasRoundEnds:m=!1,isSoft:h=!1,isGlossy:g=!1,place:_}=e,{uniforms:v,declarations:y,...C}=l(e),w=new Map([...Object.entries(u),...Object.entries(d),...Object.entries(f)].map(([e,t])=>[e,new a({data:t,usage:r.VERTEX|r.COPY_DST})])),T=new i({attributes:{aCorner:[0,-1,1,-1,1,1,0,1],...Object.fromEntries(Object.keys(u).flatMap(e=>[[`${e}From`,{buffer:w.get(e),format:`float32x2`,stride:8,offset:0,instance:!0}],[`${e}To`,{buffer:w.get(e),format:`float32x2`,stride:8,offset:8,instance:!0}]])),...Object.fromEntries(Object.keys(d).map(e=>[e,{buffer:w.get(e),format:`float32x2`,stride:8,offset:0,instance:!0}])),...Object.fromEntries(Object.keys(f).map(e=>[e,{buffer:w.get(e),format:`float32`,stride:4,offset:0,instance:!0}]))},indexBuffer:[0,1,2,0,2,3],instanceCount:o}),E=[...Object.keys(u).map(e=>`in vec2 ${e}From;\nin vec2 ${e}To;`),...Object.keys(d).map(e=>`in vec2 ${e};`),...Object.keys(f).map(e=>`in float ${e};`)].join(`
`),D=new t({glProgram:s.from({vertex:`${b}${E}\n${y}${_}${x(m)}`,fragment:S({isLight:p,isSoft:h,isGlossy:g}),name:`museum-${n}`}),resources:{picture:v}}),O=new c({geometry:T,shader:D});return p&&(O.blendMode=`add`),O.on(`destroyed`,()=>{T.destroy(!0),D.destroy()}),{view:O,...C,showLines(e){T.instanceCount=Math.min(o,e)},resend(e){w.get(e)?.update()}}}var b=`#version 300 es
in vec2 aCorner;
out vec2 vAt;
out vec2 vSize;
flat out vec2 vAlong;
out vec4 vColour;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
`;function x(e){return`
void main() {
    vec2 from;
    vec2 to;
    float width;
    placeLine(float(gl_InstanceID), aCorner.x, from, to, width, vColour);
    vec2 along = to - from;
    float reach = length(along);
    along = reach > 1e-5 ? along / reach : vec2(1.0, 0.0);
    // A little wider than the line, for its soft edge
    float side = 0.5 * width + 1.0;
    float end = ${e?`side`:`0.0`};
    vAt = vec2(mix(-end, reach + end, aCorner.x), aCorner.y * side);
    vSize = vec2(reach, 0.5 * width);
    vAlong = along;
    vec2 place = from + along * vAt.x + vec2(-along.y, along.x) * vAt.y;
    mat3 toClip = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((toClip * vec3(place, 1.0)).xy, 0.0, 1.0);
}
`}function S({isLight:e,isSoft:t,isGlossy:n}){return`#version 300 es
precision highp float;
in vec2 vAt;
in vec2 vSize;
flat in vec2 vAlong;
in vec4 vColour;
out vec4 finalColor;
void main() {
    float outside = length(vec2(vAt.x - clamp(vAt.x, 0.0, vSize.x), vAt.y)) - vSize.y;
    float pixel = length(vec2(dFdx(vAt.y), dFdy(vAt.y)));
    ${t?`float cover = pow(clamp(-outside / max(vSize.y, 1e-4), 0.0, 1.0), 2.5) * vColour.a;`:`float cover = clamp(0.5 - outside / max(pixel, 1e-4), 0.0, 1.0) * vColour.a;`}
    vec3 colour = vColour.rgb;${n?C:``}
    finalColor = vec4(colour * cover, ${e?`0.0`:`cover`});
}
`}var C=`
    // Only a dot is round along its length. A line's end is shaded like the rest of it, so that the next line carries it on
    vec2 off = vec2(vSize.x > 1e-4 ? 0.0 : vAt.x, vAt.y) / max(vSize.y, 1e-4);
    vec2 slope = vAlong * off.x + vec2(-vAlong.y, vAlong.x) * off.y;
    float facing = dot(slope, vec2(-0.55, -0.83));
    colour *= 1.0 + 0.20 * facing;
    // The shine is a thin line, partway down the side in the light
    float shine = (facing - 0.45) / 0.16;
    colour += 0.42 * exp(-shine * shine) * exp(-2.0 * (dot(slope, slope) - facing * facing));`;function w({columns:e,rows:t,colourCount:n,finish:r=T,tripleLists:i,...a}){let o=new Uint8Array(e*t*4),s=new Float32Array(3*n),{view:c,resendGrid:l,apply:d,...f}=u({...a,tripleLists:{...i,uColours:n},grid:{columns:e,rows:t,cells:o},fragment:`
${r}
vec3 paint(vec2 at) {
    vec2 place = at * vec2(${e}.0, ${t}.0);
    ivec2 square = clamp(ivec2(place), ivec2(0), ivec2(${e-1}, ${t-1}));
    int number = int(texelFetch(uGrid, square, 0).r * 255.0 + 0.5);
    return finish(uColours[number], number, place);
}
`});return{...f,view:c,setSquares(e){for(let t=0;t<e.length;t++)o[t*4]=e[t];l()},setColour(e,t){s[e*3]=(t>>16&255)/255,s[e*3+1]=(t>>8&255)/255,s[e*3+2]=(t&255)/255},apply(){f.setTripleList(`uColours`,s),d()}}}var T=`vec3 finish(vec3 colour, int number, vec2 place) { return colour; }`;function E(e){return{starts:new Float32Array(e*2),bends:new Float32Array(e*2),ends:new Float32Array(e*2),widths:new Float32Array(e),colours:new Float32Array(e*3)}}function D({name:e,strokes:n,scale:o,brushCount:u=6}){let{uniforms:d,declarations:f,setNumber:p,apply:m}=l({numbers:[`uShown`,`uStrength`,`uWidth`,`uScale`,`uBrushCount`]}),h=n.widths.length,g=e=>new a({data:e,usage:r.VERTEX|r.COPY_DST}),_={aStart:g(n.starts),aBend:g(n.bends),aEnd:g(n.ends),aWidth:g(n.widths),aColour:g(n.colours)},v={format:`float32x2`,stride:8,offset:0,instance:!0},y=[],b=[];for(let e=0;e<=O;e++)y.push(e/O,-1,e/O,1),e<O&&b.push(2*e,2*e+1,2*e+2,2*e+1,2*e+3,2*e+2);let x=new i({attributes:{aCorner:y,aStart:{buffer:_.aStart,...v},aBend:{buffer:_.aBend,...v},aEnd:{buffer:_.aEnd,...v},aWidth:{buffer:_.aWidth,format:`float32`,stride:4,offset:0,instance:!0},aColour:{buffer:_.aColour,format:`float32x3`,stride:12,offset:0,instance:!0}},indexBuffer:b,instanceCount:h}),S=new t({glProgram:s.from({vertex:`${k}${f}${A}`,fragment:j,name:`museum-${e}`}),resources:{picture:d}}),C=new c({geometry:x,shader:S});return C.on(`destroyed`,()=>{x.destroy(!0),S.destroy()}),p(`uScale`,o),p(`uBrushCount`,u),p(`uWidth`,1),p(`uStrength`,1),w(h),{view:C,showStrokes:w,setStrength(e){p(`uStrength`,e),m()},setWidth(e){p(`uWidth`,e),m()},resend(){_.aStart.update(),_.aBend.update(),_.aEnd.update(),_.aWidth.update(),_.aColour.update()}};function w(e){let t=e>=h?h+u:e;x.instanceCount=Math.min(h,Math.ceil(t)),p(`uShown`,t),m()}}var O=7,k=`#version 300 es
in vec2 aCorner;
in vec2 aStart;
in vec2 aBend;
in vec2 aEnd;
in float aWidth;
in vec3 aColour;
out vec2 vAt;
out vec3 vColour;
flat out float vSeed;
flat out float vLong;
flat out float vDone;
out float vLit;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
`,A=`
void main() {
    float along = aCorner.x;
    vec2 first = mix(aStart, aBend, along);
    vec2 second = mix(aBend, aEnd, along);
    vec2 way = second - first;
    way = length(way) > 1e-6 ? normalize(way) : vec2(1.0, 0.0);
    float width = aWidth * uWidth;
    vec2 place = mix(first, second, along) + vec2(-way.y, way.x) * aCorner.y * 0.5 * width;
    float reach = length(aBend - aStart) + length(aEnd - aBend);
    vAt = vec2(along, aCorner.y);
    vColour = aColour;
    vSeed = fract(float(gl_InstanceID) * 0.618034) * 50.0;
    vLong = reach / max(width, 1e-5);
    vDone = clamp((uShown - float(gl_InstanceID)) / uBrushCount, 0.0, 1.0);
    // Light comes from the top left, so the side of a ridge that faces it is brighter
    vLit = dot(vec2(-way.y, way.x), vec2(-0.55, -0.83));
    mat3 toClip = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((toClip * vec3(place * uScale, 1.0)).xy, 0.0, 1.0);
}
`,j=`#version 300 es
precision highp float;
in vec2 vAt;
in vec3 vColour;
flat in float vSeed;
flat in float vLong;
flat in float vDone;
in float vLit;
out vec4 finalColor;
uniform float uStrength;
${g}
// A smooth, uneven surface, and then how steeply it rises across the stroke
vec2 noise(vec2 at) {
    vec2 cell = floor(at);
    vec2 part = at - cell;
    vec2 rise = 6.0 * part * (1.0 - part);
    part = part * part * (3.0 - 2.0 * part);
    float a = hash(cell);
    float b = hash(cell + vec2(1.0, 0.0));
    float c = hash(cell + vec2(0.0, 1.0));
    float d = hash(cell + vec2(1.0, 1.0));
    return vec2(mix(mix(a, b, part.x), mix(c, d, part.x), part.y), rise.x * mix(b - a, d - c, part.y));
}

// How high the paint stands, and how steeply it rises: a few thick ridges, the marks of finer hairs, and the paint heaped up along both edges
vec2 findHeight(float across, float along) {
    vec2 ridges = noise(vec2(across * 3.2 + vSeed * 7.0, along * 0.45 + vSeed));
    vec2 hairs = noise(vec2(across * 8.0 + vSeed * 3.0, along * 0.8 + vSeed));
    float heap = clamp((abs(across) - 0.50) / 0.35, 0.0, 1.0);
    return vec2(0.68 * ridges.x + 0.32 * hairs.x + 0.30 * heap * heap * (3.0 - 2.0 * heap),
        2.18 * ridges.y + 2.56 * hairs.y + sign(across) * 5.14 * heap * (1.0 - heap));
}

void main() {
    // Hairs run along the stroke, so they change quickly across it, and slowly along it
    float along = vAt.x * vLong;
    vec2 height = findHeight(vAt.y, along);
    float hair = min(1.0, height.x);
    float pixel = max(fwidth(vAt.y), 1e-4);
    float edge = (0.93 - 0.30 * hair - abs(vAt.y) + 0.10) / pixel;
    // A brush is round, so both ends of a stroke are too
    float curve = 0.42 * vAt.y * vAt.y;
    float toStart = along - 0.25 * hair - curve;
    float toEnd = vLong * vDone - along - 0.60 * hair - curve;
    float ends = min(toStart, toEnd) / max(fwidth(along), 1e-4);
    float cover = clamp(min(edge, ends) + 0.5, 0.0, 1.0);
    // The brush runs out of paint, and leaves gaps between its hairs
    cover *= 1.0 - 0.75 * smoothstep(0.45, 1.0, vAt.x) * smoothstep(0.52, 0.36, hair);
    float relief = clamp(height.y * vLit * 0.060, -0.14, 0.14);
    vec3 colour = vColour * (0.90 + 0.18 * hair) - relief * (0.30 + 0.70 * vColour);
    cover *= uStrength;
    finalColor = vec4(clamp(colour, 0.0, 1.0) * cover, cover);
}
`;function M({triangleCount:e}){let n=new Float32Array(e*9),l=new Uint32Array(n.buffer),u=new a({data:n,usage:r.VERTEX|r.COPY_DST}),d=Uint32Array.from({length:e*3},(e,t)=>t),f=new i({attributes:{aPosition:{buffer:u,format:`float32x2`,stride:12,offset:0},aColour:{buffer:u,format:`unorm8x4`,stride:12,offset:8}},indexBuffer:d}),p=new t({glProgram:s.from({vertex:N,fragment:P,name:`museum-triangles`})}),m=new c({geometry:f,shader:p,state:o.for2d()});m.on(`destroyed`,()=>{f.destroy(!0),p.destroy()});let h=0,g=0;return{view:m,clear(){h=0},addTriangle(e,t,r,i,a,o,s){if(h+9>n.length)return;let c=(4278190080|(s&255)<<16|s&65280|s>>16)>>>0;_(e,t,c),_(r,i,c),_(a,o,c)},apply(){g>h&&n.fill(0,h,g),g=h,u.update()}};function _(e,t,r){n[h]=e,n[h+1]=t,l[h+2]=r,h+=3}}var N=`#version 300 es
in vec2 aPosition;
in vec4 aColour;
flat out vec4 vColour;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() {
    vColour = aColour;
    mat3 toClip = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((toClip * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
}
`,P=`#version 300 es
precision highp float;
flat in vec4 vColour;
out vec4 finalColor;
void main() {
    finalColor = vec4(vColour.rgb, 1.0);
}
`,F=`${g}
float noise(vec2 at) {
    vec2 cell = floor(at);
    vec2 part = at - cell;
    part = part * part * (3.0 - 2.0 * part);
    ivec2 c = ivec2(cell);
    return mix(mix(hash(c), hash(c + ivec2(1, 0)), part.x), mix(hash(c + ivec2(0, 1)), hash(c + ivec2(1, 1)), part.x), part.y);
}

float layers(vec2 at) {
    float sum = 0.5 * noise(at);
    at = mat2(1.6, 1.2, -1.2, 1.6) * at;
    sum += 0.25 * noise(at);
    at = mat2(1.6, 1.2, -1.2, 1.6) * at;
    sum += 0.125 * noise(at);
    at = mat2(1.6, 1.2, -1.2, 1.6) * at;
    return sum + 0.0625 * noise(at);
}
`;export{w as a,g as c,D as i,u as l,M as n,y as o,E as r,_ as s,F as t,l as u};