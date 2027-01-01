import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./fireflies-Bo7knovt.js";import{l as i,o as a,t as o}from"./shared-B_G-Wf6c.js";var s=1.5;function c({random:e}){let t=new Float32Array(320),n=new Float32Array(320),r=new Float32Array(160),i=new Float32Array(160),a=new Float32Array(160),o=new Float32Array(160).fill(1/0),s=new Float32Array(160),c=.5,y=0,b=0,x=0,S=0,C=0;for(let n=0;n<160;n++)t[n*2]=.04+1.42*((n*.618034+e.between(0,.03))%1),t[n*2+1]=.3+.62*((n+e.next())/160),a[n]=1+e.between(-u,u),s[n]=e.between(0,100);return w(),E(),{places:n,lights:r,get version(){return y},get brightness(){return S},get togetherness(){return C},get attention(){return c},set attention(e){c=e},scatter:w,startle(e,t){for(let r=0;r<160;r++)o[r]>.4&&Math.hypot(n[r*2]-e,n[r*2+1]-t)<m&&T(r)},update(e){if(e===0)return;let t=e/1e3;b+=t;for(let e=0;e<160;e++)o[e]+=t,i[e]+=t/l*a[e];for(let e=0;e<160;e++)i[e]>=1&&T(e);E(),D(),x=C>_?x+t:0,x>v&&w()}};function w(){for(let t=0;t<160;t++)i[t]=e.next();x=0}function T(e){i[e]=0,o[e]=0;for(let n=0;n<160;n++){if(o[n]<p)continue;let r=t[n*2]-t[e*2],a=t[n*2+1]-t[e*2+1];r*r+a*a>d*d||(i[n]+=f*c*c*i[n],i[n]>=1&&T(n))}}function E(){y++;for(let e=0;e<160;e++){let r=s[e]+b;n[e*2]=t[e*2]+.022*Math.sin(r*.41)+.01*Math.sin(r*1.07),n[e*2+1]=t[e*2+1]+.016*Math.sin(r*.53+2)+.007*Math.sin(r*1.31)}}function D(){let e=0,t=0,n=0;for(let a=0;a<160;a++){let s=o[a];r[a]=s<h?s/h:Math.exp((h-s)/g),e+=r[a],t+=Math.cos(i[a]*2*Math.PI),n+=Math.sin(i[a]*2*Math.PI)}S=e/160,C=Math.hypot(t,n)/160}}var l=1.7,u=.03,d=.24,f=.06,p=.3,m=.22,h=.07,g=.22,_=.93,v=40;function y({model:r,width:o,height:c}){let l=new Float32Array(b*x),u=new Uint8Array(b*x*4),d=i({name:`fireflies`,width:o,height:c,numbers:[`uShape`],grid:{columns:b,rows:x,cells:u},fragment:C});d.setNumber(`uShape`,o/c),d.apply();let f=[{size:.17,bright:.5},{size:.026,bright:1}].map(({size:e,bright:t})=>{let n=a({name:`fireflies-dots`,lineCount:160,spots:{aPlace:r.places},facts:{aLight:r.lights},isLight:!0,isSoft:!0,hasRoundEnds:!0,numbers:[`uHeight`,`uSize`,`uBright`],place:S});return n.setNumber(`uHeight`,c),n.setNumber(`uSize`,e),n.setNumber(`uBright`,t),n.apply(),n}),p=new e({children:[d.view,...f.map(e=>e.view)]});p.cursor=`pointer`,n({target:p,onPressed:(e,t)=>r.startle(e/c,t/c),onMoved:(e,t)=>r.startle(e/c,t/c)});let m=-1;return t(p,()=>{if(r.version!==m){m=r.version,h(),d.resendGrid();for(let e=0;e<f.length;e++)f[e].resend(`aPlace`),f[e].resend(`aLight`)}}),p;function h(){let{places:e,lights:t}=r;l.fill(0);for(let n=0;n<160;n++){if(t[n]<.02)continue;let r=e[n*2]/s*b-.5,i=e[n*2+1]*x-.5,[a,o]=[Math.round(r),Math.round(i)];for(let e=Math.max(0,o-3);e<=Math.min(x-1,o+3);e++)for(let o=Math.max(0,a-3);o<=Math.min(b-1,a+3);o++){let a=(o-r)**2+(e-i)**2;l[e*b+o]+=t[n]/(1+.9*a)}}for(let e=0;e<l.length;e++)u[e*4]=255*(1-Math.exp(-.55*l[e]))}}var b=48,x=32,S=`
void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    from = to = aPlace * uHeight;
    // The ones further down are nearer
    float near = smoothstep(0.30, 0.92, aPlace.y);
    width = uSize * mix(0.55, 1.25, near) * (0.75 + 0.25 * aLight) * uHeight;
    colour = vec4(mix(vec3(0.62, 1.0, 0.22), vec3(1.0, 1.0, 0.62), aLight * uBright * 0.7), uBright * (0.015 + aLight) * mix(0.65, 1.0, near));
}
`,C=`${o}
vec3 paint(vec2 at) {
    vec2 place = vec2(at.x * uShape, at.y);
    float light = readGrid(at).r;
    // The last of the dusk, between the trunks
    vec3 colour = mix(vec3(0.046, 0.082, 0.135), vec3(0.018, 0.038, 0.052), smoothstep(0.05, 0.75, at.y));
    colour *= 0.75 + 0.5 * noise(place * vec2(3.0, 5.0));
    vec3 glow = vec3(1.0, 1.6, 0.36);
    colour += glow * light * 0.07;
    // Trunks, from the furthest to the nearest. Nearer ones are darker, wider and further apart
    for (int layer = 0; layer < 4; layer++) {
        float near = float(layer) / 3.0;
        float apart = mix(0.075, 0.36, near);
        float cell = floor(place.x / apart + 0.37 * float(layer));
        for (float i = -1.0; i <= 1.0; i++) {
            float one = cell + i;
            float middle = (one + 0.2 + 0.6 * hash(vec2(one, float(layer))) - 0.37 * float(layer)) * apart;
            float foot = mix(0.46, 0.90, near) + 0.04 * hash(vec2(one, 20.0));
            float wide = mix(0.006, 0.030, near) * (0.7 + 0.7 * hash(vec2(one, 30.0 + float(layer))));
            wide *= 1.0 + 1.6 * exp(-(foot - at.y) * 22.0);
            float lean = (hash(vec2(one, 40.0)) - 0.5) * 0.10 * (foot - at.y) + 0.004 * sin(at.y * 14.0 + one);
            float side = (place.x - middle - lean) / wide;
            if (abs(side) > 1.0 || at.y > foot || (hash(vec2(one, 50.0 + float(layer))) < 0.18)) continue;
            vec3 bark = mix(vec3(0.026, 0.050, 0.070), vec3(0.006, 0.011, 0.015), near);
            float rough = noise(vec2(side * 2.5 + one * 7.0, at.y * mix(60.0, 22.0, near)));
            float round = sqrt(1.0 - side * side);
            colour = bark * (0.7 + 0.6 * rough) + glow * light * (0.10 + 0.26 * round) * (0.45 + 0.75 * rough) * mix(0.6, 1.0, near);
        }
        // Ferns and grass at the foot of each row of trees
        float ground = mix(0.50, 0.93, near);
        float blades = noise(vec2(place.x * mix(120.0, 46.0, near) + 9.0 * float(layer), 3.0 + float(layer)));
        float tops = ground - mix(0.02, 0.065, near) * blades - 0.03 * noise(vec2(place.x * 5.0, 9.0 + float(layer)));
        if (at.y > tops) {
            float under = (at.y - tops) / (0.05 + 0.10 * near);
            vec3 leaf = mix(vec3(0.010, 0.024, 0.024), vec3(0.004, 0.010, 0.009), near);
            colour = leaf + glow * light * 0.30 * exp(-1.6 * under) * (0.4 + 0.8 * blades);
        }
    }
    return colour;
}
`;function w({random:e}){let t=c({random:e});return{view:y({model:t,width:r.width,height:r.height}),controls:[{kind:`slider`,label:`Response to neighbours`,min:0,max:1,value:()=>t.attention,onValueChanged:e=>{t.attention=e}},{kind:`button`,label:`Disturb them all`,onPressed:t.scatter}],glow:{colour:()=>13172570,brightness:()=>.06+1.5*t.brightness},update:t.update}}export{w as startFireflies};