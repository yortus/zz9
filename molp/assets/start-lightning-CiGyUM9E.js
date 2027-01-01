import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./lightning-Xt64bQSE.js";import{l as i,o as a,t as o}from"./shared-B_G-Wf6c.js";var s=56/76,c=.86;function l({random:e}){let t=new Float32Array(1800),n=new Float32Array(1800),r=new Float32Array(900),i=new Int16Array(900),a=[],o=0,l=0,h=!1,_=1/0,v=0,y=s/2,b=s/2,x=0,S=9,C=.5,w=.7,T=0;return{starts:t,ends:n,shares:r,get count(){return o},get version(){return l},get isSearching(){return h},get flash(){return v},get cloudX(){return y},get seconds(){return x},get boltsPerMinute(){return S},set boltsPerMinute(e){S=e},get forking(){return C},set forking(e){C=e},strike:E,update(t){let n=t/1e3;if(x+=n,_+=n,v=g(_),h){for(T+=t;T>=f&&h;)T-=f,D();return}w+=n*S/60,w>=1&&E(e.between(.12,.88)*s)}};function E(t){h||_<m||(w=e.between(0,.4),T=0,h=!0,b=Math.max(.04,Math.min(.6968421052631578,t)),y=Math.max(.1,Math.min(.6368421052631579,b+e.between(-.16,.16))),o=0,a.length=0,a.push({x:y,y:u,parent:-1,lean:0,isFirst:!0,left:1/0}),l++)}function D(){l++;for(let s=a.length-1;s>=0;s--){let l=a[s];if(o>=900||l.left<=0){if(l.isFirst?O():a.splice(s,1),!h)return;continue}let f=(l.y-u)/(c-u),m=l.isFirst?(b-l.x)/Math.max(.05,c-l.y)*(.25+.75*f):l.lean,g=Math.atan(m)+e.between(-.85,.85),_=d*e.between(.6,1.4),v=l.x+Math.sin(g)*_,y=Math.min(c,l.y+Math.cos(g)*_*(l.isFirst?1:.85)),x=o++;if(t[x*2]=l.x,t[x*2+1]=l.y,n[x*2]=v,n[x*2+1]=y,r[x]=l.isFirst?.6:.34,i[x]=l.parent,l.x=v,l.y=y,l.parent=x,l.left--,e.next()<.02+.13*C*(l.isFirst?1.4:.7)&&a.length<p){let t=e.next()<.5?-1:1;a.push({x:v,y,parent:x,lean:t*e.between(.35,1.35),isFirst:!1,left:6+e.nextIndex(26)})}if(l.isFirst&&y>=.86){O();return}}}function O(){h=!1,_=0;for(let e=0;e<o;e++)r[e]=.26;let e=a.find(e=>e.isFirst);for(let t=e?.parent??-1;t>=0;t=i[t])r[t]=1}}var u=.17,d=.0135,f=14,p=26,m=1.3,h=.38;function g(e){let t=Math.exp(-e/.16),n=e<h?0:.55*Math.exp((h-e)/.24),r=Math.max(t,n);return r<.002?0:r}function _({model:r,width:o,height:s}){let c=i({name:`lightning`,width:o,height:s,numbers:[`uSeconds`,`uFlash`,`uShape`],pairs:[`uBolt`],fragment:y});c.setNumber(`uShape`,o/s);let l=[{size:.075,bright:.2},{size:.0085,bright:1}].map(({size:e,bright:t})=>{let n=a({name:`lightning-bolt`,lineCount:900,spots:{aStart:r.starts,aEnd:r.ends},facts:{aShare:r.shares},isLight:!0,isSoft:!0,hasRoundEnds:!0,numbers:[`uHeight`,`uSize`,`uBright`,`uFlash`,`uIsSearching`],place:v});return n.setNumber(`uHeight`,s),n.setNumber(`uSize`,e),n.setNumber(`uBright`,t),n}),u=new e({children:[c.view,...l.map(e=>e.view)]});u.cursor=`pointer`,n({target:u,onPressed:e=>r.strike(e/s)});let d=-1;return t(u,()=>{let{version:e,count:t,flash:n,seconds:i,cloudX:a,ends:o,isSearching:s}=r;c.setNumber(`uSeconds`,i),c.setNumber(`uFlash`,n),c.setPair(`uBolt`,a,t===0?a:o[t*2-2]),c.apply();for(let r=0;r<l.length;r++){let i=l[r];i.setNumber(`uFlash`,n),i.setNumber(`uIsSearching`,+!!s),i.apply(),e!==d&&(i.showLines(t),i.resend(`aStart`),i.resend(`aEnd`),i.resend(`aShare`))}d=e}),u}var v=`
void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    from = aStart * uHeight;
    to = aEnd * uHeight;
    float light = uIsSearching > 0.5 ? 0.42 * aShare : pow(aShare, 1.3) * uFlash;
    width = uSize * uHeight * (0.45 + 0.75 * aShare) * (uIsSearching > 0.5 ? 0.6 : 0.75 + 0.5 * uFlash);
    colour = vec4(mix(vec3(0.55, 0.50, 1.0), vec3(0.95, 0.96, 1.0), aShare * uFlash), min(1.0, 1.6 * light) * uBright);
}
`,y=`${o}
const float GROUND = ${c.toFixed(3)};

float heap(vec2 at) {
    float sum = 0.0;
    float size = 0.5;
    for (int i = 0; i < 5; i++) {
        sum += size * noise(at);
        at = mat2(1.6, 1.2, -1.2, 1.6) * at + 3.1;
        size *= 0.5;
    }
    return sum;
}

vec3 paint(vec2 at) {
    vec2 place = vec2(at.x * uShape, at.y);
    float glowSky = uFlash;
    // The air under the cloud, paler toward the horizon
    vec3 colour = mix(vec3(0.030, 0.033, 0.070), vec3(0.120, 0.110, 0.160), smoothstep(0.2, GROUND, at.y));
    float toBolt = abs(place.x - mix(uBolt.x, uBolt.y, clamp((at.y - 0.17) / (GROUND - 0.17), 0.0, 1.0)));
    colour += vec3(0.34, 0.36, 0.62) * glowSky * (0.10 + 0.42 * exp(-7.0 * toBolt));
    // Clouds, heaped up, with a lumpy underside
    vec2 drift = vec2(0.012 * uSeconds, 0.0);
    float lumps = heap(vec2(place.x * 4.5, at.y * 9.0) + drift * 4.0);
    float under = 0.20 + 0.11 * lumps + 0.03 * noise(vec2(place.x * 9.0, 2.0) + drift * 9.0);
    float cloud = smoothstep(under + 0.035, under - 0.05, at.y);
    float folds = heap(vec2(place.x * 7.0, at.y * 13.0) + drift * 7.0 + 2.0 * lumps);
    vec3 grey = mix(vec3(0.024, 0.026, 0.050), vec3(0.120, 0.120, 0.180), folds);
    float inside = exp(-9.0 * length((place - vec2(uBolt.x, 0.12)) * vec2(1.0, 1.7)));
    grey += (vec3(0.42, 0.44, 0.80) * folds * folds * (0.35 + 2.6 * inside) + vec3(0.5, 0.5, 0.7) * inside * 0.25) * glowSky;
    colour = mix(colour, grey, cloud);
    // Now and then, a flicker deep in the cloud, too soft to call a flash
    float far = sin(uSeconds * 0.7) * sin(uSeconds * 0.43 + 1.0);
    colour += vec3(0.05, 0.045, 0.10) * cloud * folds * smoothstep(0.3, 1.0, far) * exp(-6.0 * abs(place.x - uShape * (0.5 + 0.4 * sin(uSeconds * 0.13))));
    // Curtains of rain, far off
    float rain = noise(vec2(place.x * 7.0 + 1.4 * at.y + 0.04 * uSeconds, 4.0));
    colour = mix(colour, colour * 0.70 + vec3(0.02, 0.02, 0.032), smoothstep(0.55, 0.85, rain) * smoothstep(0.2, 0.4, at.y) * step(at.y, GROUND) * 0.8);
    // Hills along the horizon
    float hill = GROUND - 0.012 - 0.030 * noise(vec2(place.x * 5.0, 7.0));
    if (at.y > hill) colour = vec3(0.012, 0.013, 0.024) + vec3(0.05, 0.05, 0.10) * glowSky;
    if (at.y > GROUND) {
        // Wet grass, which shines toward the bolt
        float depth = (at.y - GROUND) / (1.0 - GROUND);
        float grass = noise(vec2(place.x * mix(160.0, 60.0, depth), at.y * mix(420.0, 150.0, depth)));
        float shine = exp(-abs(place.x - uBolt.y) * mix(16.0, 7.0, depth));
        colour = vec3(0.014, 0.018, 0.022) * (0.5 + grass) + vec3(0.30, 0.33, 0.52) * glowSky * (0.10 + 0.8 * shine * (1.0 - 0.6 * depth)) * (0.25 + 1.1 * grass * grass);
    }
    // A tree on its own, which has been lucky so far
    vec2 tree = (place - vec2(uShape * 0.76, GROUND + 0.022)) / 0.075;
    float trunk = step(abs(tree.x + 0.05 * tree.y), 0.045) * step(-0.75, tree.y) * step(tree.y, 0.0);
    float crown = 0.0;
    crown = max(crown, step(length((tree - vec2(0.0, -1.0)) * vec2(1.0, 1.25)), 0.50 + 0.10 * noise(tree * 9.0)));
    crown = max(crown, step(length((tree - vec2(-0.34, -0.78)) * vec2(1.0, 1.2)), 0.30 + 0.10 * noise(tree * 11.0)));
    crown = max(crown, step(length((tree - vec2(0.36, -0.82)) * vec2(1.0, 1.2)), 0.30 + 0.10 * noise(tree * 10.0)));
    colour = mix(colour, vec3(0.006, 0.008, 0.012), max(trunk, crown));
    // Rain close by, which only the flash shows
    vec2 drop = vec2(place.x * 60.0 + 9.0 * at.y, at.y * 5.0 - uSeconds * 9.0);
    float fall = step(0.93, hash(vec2(floor(drop.x), floor(drop.y + 7.0 * hash(vec2(floor(drop.x), 1.0)))))) * smoothstep(0.5, 0.0, abs(fract(drop.x) - 0.5) * 3.0);
    colour += vec3(0.10, 0.11, 0.16) * fall * (0.10 + glowSky);
    return colour;
}
`;function b({random:e}){let t=l({random:e});return{view:_({model:t,width:r.width,height:r.height}),controls:[{kind:`slider`,label:`Strikes per minute`,min:0,max:24,value:()=>t.boltsPerMinute,onValueChanged:e=>{t.boltsPerMinute=e}},{kind:`slider`,label:`Branching`,min:0,max:1,value:()=>t.forking,onValueChanged:e=>{t.forking=e}}],glow:{colour:()=>12175103,brightness:()=>.05+2.6*t.flash},update:t.update}}export{b as startLightning};