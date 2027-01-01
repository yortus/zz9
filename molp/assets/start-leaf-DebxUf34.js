import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as n}from"./leaf-Ck7UCyyl.js";import{l as r,o as i,t as a}from"./shared-B_G-Wf6c.js";var o=[{tree:`Beech`,halfWidthAt:e=>.31*s(e,.85,.8)*(1+.012*Math.cos(e*75)),sideVeinGap:.083,sideVeinAngle:.86},{tree:`Oak`,halfWidthAt:e=>.29*s(e,1.35,.7)*(.75+.25*Math.tanh(1.7*Math.cos((e-.09)*2*Math.PI*4.6))),sideVeinGap:.2174,sideVeinAngle:.92},{tree:`Poplar`,halfWidthAt:e=>.4*s(e,.52,1.05)*(1+.03*Math.cos(e*60)),sideVeinGap:.12,sideVeinAngle:1}];function s(e,t,n){return e<=0||e>=1?0:Math.sin(Math.PI*e**t)**n}var c=5200;function l({random:e}){let t=new Float32Array(c*2),n=new Float32Array(c*2),r=new Float32Array(c),i=new Float32Array(c),a=new Int32Array(c),s=new Uint8Array(c),l=new Float32Array(c),y=new Float32Array(c),b=[],x=[],S=0,C=0,w=0,T=f,E=-1,D=0,O=0,k=0,A=0;j();for(let e=0;e<110;e++)N();return{starts:t,ends:n,flows:r,reaches:i,growAnother:j,get veinCount(){return C},get leafNumber(){return w},get shapeIndex(){return S},set shapeIndex(e){S=e,j()},get autumn(){return O},set autumn(e){O=e,A=_},update(e){if(e!==0){if(!M()){for(k=Math.min(2*h,k+e);k>=h;)k-=h,N();return}A-=e,!(A>0)&&(O=Math.min(1,O+e/v),O===1&&A<-v-_&&j())}}};function j(){C=0,w++,b=[],x=[],T=f,O=0,A=g,D=.05,E=R(-1,0,-.085,0,-.085+u,.05)}function M(){return T<p||C===5200}function N(){let e=P();for(let e=0;e<2&&!P();e++)F();for(let e=x.length-1;e>=0;e--)I(x[e])||x.splice(e,1);!e||x.length>0||(z(),B())}function P(){return n[E*2+1]>.965}function F(){let t=n[E*2],r=n[E*2+1];if(E=R(E,t,r,.006*Math.sin(r*5+w),r+u,.05),r<D||r>.93)return;let{sideVeinAngle:i,sideVeinGap:a}=o[S];for(let t=-1;t<=1;t+=2)x.push({end:E,side:t,angle:i+e.between(-.05,.05)});D+=a*e.between(.92,1.08)}function I(e){let t=n[e.end*2]+e.side*Math.sin(e.angle)*u,r=n[e.end*2+1]+Math.cos(e.angle)*u;return!L(t,r)||C===5200?!1:(e.end=R(e.end,n[e.end*2],n[e.end*2+1],t,r,.036),e.angle*=.991,!0)}function L(e,t){return Math.abs(e)<o[S].halfWidthAt(t)-d}function R(e,o,c,l,u,d){let f=C++;t[f*2]=o,t[f*2+1]=c,n[f*2]=l,n[f*2+1]=u,i[f]=d,a[f]=e,s[f]=0,r[f]=0,e>=0&&s[e]++;for(let e=f;e>=0;e=a[e])r[e]++;for(let e=0;e<b.length;e++){let t=b[e],n=Math.hypot(t.x-l,t.y-u);n>=t.away||(t.away=n,t.nearest=f)}return f}function z(){let t=0;for(let r=0;r<m;r++){let r=e.next(),i=e.between(-.42,.42);if(!L(i,r)||b.some(e=>Math.hypot(e.x-i,e.y-r)<T))continue;let a=1/0,o=0;for(let e=0;e<C;e++){let t=n[e*2]-i,s=n[e*2+1]-r,c=t*t+s*s;c>=a||(a=c,o=e)}a=Math.sqrt(a),!(a<T)&&(b.push({x:i,y:r,away:a,nearest:o}),t++)}t<2&&b.length<12&&(T*=.985)}function B(){l.fill(0,0,C),y.fill(0,0,C);for(let e=b.length-1;e>=0;e--){let{x:t,y:r,away:i,nearest:a}=b[e];if(i<u*1.1||s[a]>=3){b.splice(e,1);continue}l[a]+=(t-n[a*2])/i,y[a]+=(r-n[a*2+1])/i}let e=C;for(let r=0;r<e&&C<5200;r++){if(l[r]===0&&y[r]===0)continue;let e=Math.hypot(l[r],y[r])||1,i=(n[r*2]-t[r*2])/u,a=(n[r*2+1]-t[r*2+1])/u,o=s[r]===0?.45:0;i=i*o+l[r]/e*(1-o),a=a*o+y[r]/e*(1-o);let c=Math.hypot(i,a)||1,d=n[r*2]+i/c*u,f=n[r*2+1]+a/c*u;L(d,f)?R(r,n[r*2],n[r*2+1],d,f,Math.min(.024,T*.5)):s[r]=3}}}var u=.0085,d=.008,f=.07,p=.0105,m=36,h=42,g=5e3,_=25e3,v=45e3;function y({model:n,width:a,height:s}){let l=Math.round(a/b),u=Math.round(s/b),d=new Uint8Array(l*u*4),f=new Float32Array(C+1),p=s*.83,m=s*.905,h=r({name:`leaf`,width:a,height:s,numbers:[`uAutumn`,`uTree`,`uLeaf`],grid:{columns:l,rows:u,cells:d},fragment:w}),g=i({name:`leaf-veins`,lineCount:c,spots:{aStart:n.starts,aEnd:n.ends},facts:{aFlow:n.flows},hasRoundEnds:!0,numbers:[`uSize`,`uAutumn`],pairs:[`uStalk`],place:T});g.setNumber(`uSize`,p),g.setPair(`uStalk`,a/2,m);let _=new e({children:[h.view,g.view]}),v=-1,y=0;return t(_,()=>{let{leafNumber:e,veinCount:t,shapeIndex:r,autumn:i}=n;if(h.setNumber(`uAutumn`,i),h.setNumber(`uTree`,r),h.setNumber(`uLeaf`,e),h.apply(),g.setNumber(`uAutumn`,i),g.apply(),e!==v&&(v=e,y=0,E()),t!==y){for(let e=y;e<t;e++)O(e);y=t,h.resendGrid(),g.showLines(t),g.resend(`aStart`),g.resend(`aEnd`),g.resend(`aFlow`)}}),_;function E(){let{halfWidthAt:e}=o[n.shapeIndex];for(let t=0;t<=C;t++)f[t]=e(t/C);for(let t=0;t<u;t++){let n=(m-(t+.5)*b)/p,r=e(n);for(let e=0;e<l;e++){let i=Math.abs(((e+.5)*b-a/2)/p),o=D(i,n),s=(t*l+e)*4;d[s]=127.5+127.5*(i<r?o:-o)/x,d[s+1]=0}}}function D(e,t){let n=x*x,r=Math.max(0,Math.ceil((t-x)*C)),i=Math.min(C,Math.floor((t+x)*C));for(let a=r;a<=i;a++){let r=e-f[a],i=t-a/C;n=Math.min(n,r*r+i*i)}return Math.sqrt(n)}function O(e){let t=n.reaches[e]*p/b,r=(a/2+n.ends[e*2]*p)/b-.5,i=(m-n.ends[e*2+1]*p)/b-.5;for(let e=Math.max(0,Math.ceil(i-t));e<=Math.min(u-1,i+t);e++)for(let n=Math.max(0,Math.ceil(r-t));n<=Math.min(l-1,r+t);n++){let a=(e*l+n)*4+1,o=255*(t-Math.hypot(n-r,e-i))*b/(p*S);o>d[a]&&(d[a]=o)}}}var b=4,x=.08,S=.05,C=240,w=`${a}
vec3 paint(vec2 at) {
    vec3 paper = vec3(0.955, 0.940, 0.895) * (0.985 + 0.02 * noise(at * 140.0));
    paper *= 1.0 - 0.10 * dot(at - 0.5, at - 0.5) * 2.0;
    // The leaf's shadow on it
    float shadow = readGrid(at - vec2(0.018, 0.016)).r;
    paper *= 1.0 - 0.26 * smoothstep(0.28, 0.62, shadow);
    vec4 cell = readGrid(at);
    float pixel = max(fwidth(cell.r), 1e-4);
    float inside = clamp((cell.r - 0.5) / pixel + 0.5, 0.0, 1.0);
    if (inside <= 0.0) return paper;
    float edge = clamp((cell.r - 0.5) * 2.0, 0.0, 1.0);
    float mottle = 0.65 * noise(at * 7.0 + uLeaf * 3.0) + 0.35 * noise(at * 26.0 + uLeaf);
    vec3 green = mix(vec3(0.24, 0.47, 0.12), vec3(0.47, 0.66, 0.20), 0.55 * mottle + 0.45 * smoothstep(1.0, 0.0, at.y));
    // Each tree turns to colours of its own
    vec3 first = uTree < 0.5 ? vec3(0.95, 0.72, 0.16) : uTree < 1.5 ? vec3(0.86, 0.58, 0.18) : vec3(1.0, 0.83, 0.18);
    vec3 last = uTree < 0.5 ? vec3(0.78, 0.33, 0.08) : uTree < 1.5 ? vec3(0.60, 0.22, 0.08) : vec3(0.95, 0.52, 0.08);
    // The edge goes first, and the places beside the veins go last
    float holds = 0.62 * cell.g + 0.22 * edge + 0.26 * mottle;
    float turned = smoothstep(holds - 0.10, holds + 0.06, uAutumn * 1.25 - 0.08);
    float older = smoothstep(holds + 0.25, holds + 0.85, uAutumn * 1.5 - 0.05);
    vec3 colour = mix(green, mix(first, last, older), turned);
    colour *= 0.90 + 0.16 * mottle;
    colour = mix(colour, colour * vec3(0.72, 0.66, 0.60), smoothstep(0.16, 0.0, edge) * (0.35 + 0.5 * uAutumn));
    return mix(paper, colour, inside);
}
`,T=`
void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    from = uStalk + aStart * vec2(uSize, -uSize);
    to = uStalk + aEnd * vec2(uSize, -uSize);
    // A vein is as thick as it needs to be for everything past it
    width = 0.55 + 0.135 * sqrt(aFlow);
    float isWide = smoothstep(1.0, 4.0, width);
    vec3 fresh = mix(vec3(0.66, 0.80, 0.36), vec3(0.86, 0.92, 0.62), isWide);
    vec3 dry = mix(vec3(0.62, 0.34, 0.12), vec3(0.90, 0.72, 0.42), isWide);
    colour = vec4(mix(fresh, dry, smoothstep(0.35, 1.0, uAutumn)), mix(0.72, 1.0, isWide));
    // The stalk is a little redder, and as thick as the middle vein
    if (aEnd.y < 0.0) colour.rgb = mix(colour.rgb, vec3(0.62, 0.50, 0.28), 0.6);
}
`;function E({random:e}){let t=l({random:e});return{view:y({model:t,width:n.width,height:n.height}),controls:[{kind:`choice`,label:`Tree`,options:o.map(e=>e.tree),index:()=>t.shapeIndex,onIndexChanged:e=>{t.shapeIndex=e}},{kind:`slider`,label:`Autumn`,min:0,max:1,value:()=>t.autumn,onValueChanged:e=>{t.autumn=e}},{kind:`button`,label:`Grow another`,onPressed:t.growAnother}],update:t.update}}export{E as startLeaf};