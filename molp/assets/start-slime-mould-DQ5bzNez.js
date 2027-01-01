import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./slime-mould-X-gSSpFa.js";import{l as i,t as a}from"./shared-B_G-Wf6c.js";function o({random:e}){let t=new Float32Array(s),n=new Float32Array(s),r=new Float32Array(s),i=new Uint8Array(c*c),a=new Float32Array(c*c),o=new Float32Array(c*c),b=new Float32Array(c*c),x=new Float32Array(c*c),S=new Float32Array(39),C=0,w=d,T=.5,E=0,D=0;O();for(let e=0;e<24;e++)M();return{cellsAcross:c,thickness:o,crumbs:S,dropCrumb:k,startAgain:O,get version(){return E},get hunger(){return T},set hunger(e){T=e,j()},update(t){if(t!==0)for(w-=t,w<=0&&k(e.between(.08,.92),e.between(.08,.92)),D=Math.min(2*u,D+t);D>=u;)D-=u,M()}};function O(){S.fill(0),C=0;for(let t=0;t<l;t++){let n=.5,r=.5,i=-1;for(let a=0;a<12;a++){let a=e.between(.08,.92),o=e.between(.08,.92),s=1;for(let e=0;e<t;e++)s=Math.min(s,Math.hypot(S[e*3]-a,S[e*3+1]-o));s<=i||(i=s,n=a,r=o)}A(n,r)}a.fill(0),o.fill(0),i.fill(0);for(let a=0;a<s;a++){let o=e.between(0,2*Math.PI),s=.45*c*Math.sqrt(e.next());t[a]=c/2+s*Math.cos(o),n[a]=c/2+s*Math.sin(o),r[a]=e.between(0,2*Math.PI),i[y(t[a],n[a])]=1}j(),E++}function k(e,t){A(Math.max(.05,Math.min(.95,e)),Math.max(.05,Math.min(.95,t))),j(),w=d}function A(t,n){S[C*3]=t,S[C*3+1]=n,S[C*3+2]=e.between(.016,.022),C=(C+1)%13}function j(){let e=c*(.035+.06*T);x.fill(0);for(let t=0;t<13;t++){if(S[t*3+2]===0)continue;let n=S[t*3]*c,r=S[t*3+1]*c,i=e*5;for(let t=Math.max(0,Math.floor(r-i));t<Math.min(c,r+i);t++)for(let a=Math.max(0,Math.floor(n-i));a<Math.min(c,n+i);a++){let i=a+.5-n,o=t+.5-r;x[t*c+a]+=.4*Math.exp(-Math.sqrt(i*i+o*o)/e)}}}function M(){E++;for(let o=0;o<s;o++){let s=r[o],l=N(o,s),u=N(o,s-m),d=N(o,s+m),h=s;u>l&&d>l?h+=e.next()<.5?-p:p:u>d&&u>l?h-=p:d>u&&d>l&&(h+=p);let _=t[o]+Math.cos(h)*f,v=n[o]+Math.sin(h)*f,b=y(t[o],n[o]),x=y(_,v);if(_<2||v<2||_>=c-2||v>=c-2||x!==b&&i[x]===1){r[o]=e.between(0,2*Math.PI);continue}i[b]=0,i[x]=1,t[o]=_,n[o]=v,r[o]=h,a[x]+=g}P(),F()}function N(e,r){let i=Math.floor(t[e]+Math.cos(r)*h),o=Math.floor(n[e]+Math.sin(r)*h);if(i<0||o<0||i>=c||o>=c)return-1;let s=o*c+i;return a[s]+x[s]}function P(){for(let e=1;e<c-1;e++){let t=e*c;for(let e=t+1;e<t+c-1;e++){let t=a[e-1]+a[e+1]+a[e-c]+a[e+c];b[e]=(a[e]*(1-_)+t*_*.25)*v}}a.set(b)}function F(){for(let e=1;e<c-1;e++){let t=e*c;for(let e=t+1;e<t+c-1;e++){let t=i[e-1]+i[e+1]+i[e-c]+i[e+c];o[e]+=((i[e]+t)*.2-o[e])*.12}}}}var s=2200,c=168,l=10,u=30,d=22e3,f=1,p=.79,m=.6,h=6,g=.8,_=.8,v=.9;function y(e,t){return Math.floor(t)*c+Math.floor(e)}function b({model:r,width:a,height:o}){let{cellsAcross:s}=r,c=new Uint8Array(s*s*4),l=i({name:`slime-mould`,width:a,height:o,tripleLists:{uCrumbs:13},grid:{columns:s,rows:s,cells:c},fragment:x}),u=new e({children:[l.view]});u.cursor=`pointer`,n({target:u,onPressed:(e,t)=>r.dropCrumb(e/a,t/o)});let d=-1;return t(u,()=>{let{version:e,thickness:t,crumbs:n}=r;if(e!==d){d=e;for(let e=0;e<t.length;e++)c[e*4]=Math.min(255,255*t[e]);l.resendGrid(),l.setTripleList(`uCrumbs`,n),l.apply()}}),u}var x=`${a}
float raise(vec2 at) {
    float thick = readGrid(at).r;
    return smoothstep(0.16, 0.85, thick);
}

vec3 paint(vec2 at) {
    float rough = noise(at * 9.0) * 0.5 + noise(at * 31.0) * 0.3 + noise(at * 90.0) * 0.2;
    vec3 colour = mix(vec3(0.055, 0.050, 0.060), vec3(0.17, 0.135, 0.12), rough);
    float high = raise(at);
    // A thin film spreads wherever it has been
    colour = mix(colour, vec3(0.46, 0.36, 0.06), 0.45 * smoothstep(0.04, 0.45, readGrid(at).r));
    const float STEP = 0.003;
    vec2 slope = vec2(raise(at + vec2(STEP, 0.0)) - raise(at - vec2(STEP, 0.0)), raise(at + vec2(0.0, STEP)) - raise(at - vec2(0.0, STEP)));
    vec3 facing = normalize(vec3(-slope * 3.2, 1.0));
    float light = max(0.0, dot(facing, normalize(vec3(-0.5, -0.6, 0.75))));
    float shine = pow(max(0.0, dot(facing, normalize(vec3(-0.32, -0.40, 0.9)))), 40.0);
    vec3 mould = mix(vec3(0.78, 0.55, 0.03), vec3(1.0, 0.88, 0.22), high) * (0.35 + 0.80 * light) + vec3(1.0, 1.0, 0.85) * 0.35 * shine * high;
    mould *= 0.80 + 0.32 * noise(at * 38.0);
    colour = mix(colour, mould, smoothstep(0.02, 0.26, high));
    // The oat flakes, each a little different in shape
    for (int i = 0; i < 13; i++) {
        vec3 crumb = uCrumbs[i];
        if (crumb.z == 0.0) continue;
        vec2 away = at - crumb.xy;
        float angle = atan(away.y, away.x) + crumb.x * 40.0;
        float edge = crumb.z * (1.0 + 0.16 * sin(angle * 2.0) + 0.06 * sin(angle * 5.0));
        float reach = length(away);
        colour *= 1.0 - 0.6 * smoothstep(edge * 1.5, edge * 0.8, length(away - vec2(0.004, 0.006)));
        vec3 flake = mix(vec3(0.93, 0.84, 0.66), vec3(0.74, 0.60, 0.40), smoothstep(0.3, 1.0, reach / edge));
        flake *= 0.85 + 0.25 * noise(away * 260.0 + crumb.xy * 50.0);
        colour = mix(colour, flake, smoothstep(edge, edge * 0.9, reach));
    }
    return colour;
}
`;function S({random:e}){let t=o({random:e});return{view:b({model:t,width:r.width,height:r.height}),controls:[{kind:`slider`,label:`Hunger`,min:0,max:1,value:()=>t.hunger,onValueChanged:e=>{t.hunger=e}},{kind:`button`,label:`Start again`,onPressed:t.startAgain}],update:t.update}}export{S as startSlimeMould};