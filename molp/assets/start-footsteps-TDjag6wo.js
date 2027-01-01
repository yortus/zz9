import{o as e}from"./view-tick-api-DRI3Vt82.js";import{n as t}from"./pixi-BUT9Dpbf.js";import"./src-DklFogWe.js";import{t as n}from"./footsteps-CWaXV1Ok.js";import{l as r}from"./shared-B_G-Wf6c.js";function i(){let e=0,t=1,n=!1,r={contrast:1,speed:1,get travelled(){return e},get presence(){return t},takeStripesAway(){n=!0},bringStripesBack(){n=!1},update(i){e=(e+i/a*r.speed)%27;let s=i/o;t=n?Math.max(0,t-s):Math.min(1,t+s)}};return r}var a=620,o=450;function s({model:n,size:i}){let a=r({name:`footsteps`,width:i,height:i,numbers:[`uTravelled`,`uStripes`],fragment:c}),{view:o}=a;return o.cursor=`pointer`,t({target:o,onPressed:n.takeStripesAway,onReleased:n.bringStripesBack}),e(o,()=>{a.setNumber(`uTravelled`,n.travelled),a.setNumber(`uStripes`,n.contrast*n.presence),a.apply()}),o}var c=`
/** How many stripes cross the picture, and how many of them a bar is long. An even number puts both its ends on the same colour. */
const float COUNT = 20.0;
const float BAR = 4.0;
const float LOOP = ${27 .toFixed(1)};
const vec3 BLUE = vec3(0.07, 0.07, 0.52);
const vec3 YELLOW = vec3(1.0, 0.94, 0.20);

/** Returns 1 between two places and 0 outside, over the width of a pixel at the ends. */
float findBar(float at, float from, float to, float pixel) {
    return clamp((at - from) / pixel + 0.5, 0.0, 1.0) * clamp((to - at) / pixel + 0.5, 0.0, 1.0);
}

vec3 paint(vec2 at) {
    float x = at.x * COUNT;
    float pixel = abs(dFdx(x));
    // White from each even number to the next odd one
    float isWhite = clamp((0.5 - abs(mod(x, 2.0) - 0.5)) / pixel + 0.5, 0.0, 1.0);
    isWhite = max(isWhite, clamp((mod(x, 2.0) - 2.0) / pixel + 0.5, 0.0, 1.0));
    vec3 colour = mix(vec3(0.52), mix(vec3(0.03), vec3(0.98), isWhite), uStripes);
    float row = floor(at.y * 3.0);
    float across = row == 1.0 ? COUNT - x : x;
    // Each pair starts a third of the way further along
    float back = mod(uTravelled + row * LOOP / 3.0, LOOP) - BAR;
    float y = fract(at.y * 3.0);
    float soft = 3.0 * abs(dFdy(at.y));
    float along = findBar(across, back, back + BAR, pixel);
    colour = mix(colour, BLUE, along * findBar(y, 0.17, 0.44, soft));
    colour = mix(colour, YELLOW, along * findBar(y, 0.56, 0.83, soft));
    return colour;
}
`;function l(){let e=i();return{view:s({model:e,size:n.width}),controls:[{kind:`slider`,label:`Stripes`,min:0,max:1,value:()=>e.contrast,onValueChanged:t=>{e.contrast=t}},{kind:`slider`,label:`Speed`,min:0,max:2,value:()=>e.speed,onValueChanged:t=>{e.speed=t}}],update:e.update}}export{l as startFootsteps};