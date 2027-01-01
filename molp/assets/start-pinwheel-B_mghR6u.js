import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import{n as r}from"./CanvasRenderer-L9bthFL5.js";import"./src-DklFogWe.js";import{t as i}from"./pinwheel-BemKgZK8.js";import{l as a}from"./shared-B_G-Wf6c.js";var o=[3,4,5,6];function s({random:e}){let t=e.between(.4,Math.PI-.4),n=0,r=0,i=e.between(0,2*Math.PI),a=m,o=!1,s=5,g=new Float32Array(12),_=0;return v(),{get answerCount(){return s},set answerCount(e){s=e,v()},answers:g,get twist(){return c*Math.sin(t)+n},get turn(){return i},twistTo(e){n=e-c*Math.sin(t),r=u},hold(){o=!0,a=0},turnBy(e){i+=e},moveAnswerTo(e,t,n){let r=Math.hypot(t,n),i=r>p?p/r:1;g[e*2]=t*i,g[e*2+1]=n*i,_=f},release(){o=!1},update(e){if(!o){a+=(m-a)*(1-Math.exp(-e/h)),i+=a*e;let t=Math.min(_,e);_-=t,y(e-t)}let s=Math.min(r,e);r-=s;let c=e-s;t=(t+c/l*2*Math.PI)%(2*Math.PI),n*=Math.exp(-c/d)}};function v(){for(let e=0;e<s;e++)g[e*2]=Math.cos(e/s*2*Math.PI),g[e*2+1]=Math.sin(e/s*2*Math.PI);_=0}function y(e){if(e===0)return;let t=1-Math.exp(-e/d);for(let e=0;e<s;e++)g[e*2]+=(Math.cos(e/s*2*Math.PI)-g[e*2])*t,g[e*2+1]+=(Math.sin(e/s*2*Math.PI)-g[e*2+1])*t}}var c=.42,l=48e3,u=12e3,d=8e3,f=4e4,p=1.4,m=2*Math.PI/12e4,h=1500;function g({model:i,width:o,height:s}){let c=a({name:`pinwheel`,width:o,height:s,numbers:[`uAnswers`,`uTwist`,`uTurn`],tripleLists:{uPlaces:6},fragment:v}),l=new Float32Array(18),u=s/_,d=s*.017,f=Array.from({length:6},()=>new r().circle(0,0,d).stroke({color:1841700,alpha:.6,width:d*.75}).circle(0,0,d).stroke({color:16777215,width:d*.35})),p=new e({children:[c.view,...f]});p.cursor=`grab`;let m,h=0,g=0,y=0,b=(e,t)=>Math.atan2(t-s/2,e-o/2);return n({target:p,onPressed:(e,t)=>{i.hold(),y=b(e,t),m=C(e,t),m!==void 0&&(h=x(m)-e,g=S(m)-t)},onMoved:(e,t)=>{if(m!==void 0){let n=(e+h-o/2)/u,r=(t+g-s/2)/u,a=Math.cos(i.turn),c=Math.sin(i.turn);i.moveAnswerTo(m,a*n+c*r,a*r-c*n);return}let n=b(e,t);i.turnBy(Math.atan2(Math.sin(n-y),Math.cos(n-y))),y=n},onReleased:()=>{m=void 0,i.release()}}),t(p,()=>{for(let e=0;e<6;e++)l[e*3]=i.answers[e*2],l[e*3+1]=i.answers[e*2+1],f[e].visible=e<i.answerCount,f[e].position.set(x(e),S(e));c.setTripleList(`uPlaces`,l),c.setNumber(`uAnswers`,i.answerCount),c.setNumber(`uTwist`,i.twist),c.setNumber(`uTurn`,i.turn),c.apply()}),p;function x(e){let{answers:t,turn:n}=i;return o/2+u*(Math.cos(n)*t[e*2]-Math.sin(n)*t[e*2+1])}function S(e){let{answers:t,turn:n}=i;return s/2+u*(Math.sin(n)*t[e*2]+Math.cos(n)*t[e*2+1])}function C(e,t){let n,r=s*.06;for(let a=0;a<i.answerCount;a++){let i=Math.hypot(x(a)-e,S(a)-t);i>=r||(r=i,n=a)}return n}}var _=3,v=`

vec3 paintAnswer(float answer) {
    // Paper colours, one for each answer
    if (answer < 0.5) return vec3(0.86, 0.29, 0.20);
    if (answer < 1.5) return vec3(0.95, 0.70, 0.25);
    if (answer < 2.5) return vec3(0.16, 0.50, 0.52);
    if (answer < 3.5) return vec3(0.93, 0.87, 0.75);
    if (answer < 4.5) return vec3(0.20, 0.26, 0.46);
    return vec3(0.52, 0.66, 0.42);
}

vec3 paint(vec2 at) {
    vec2 p = (at - 0.5) * ${_}.0;
    float c = cos(uTurn);
    float s = sin(uTurn);
    vec2 z = vec2(c * p.x + s * p.y, c * p.y - s * p.x);
    vec2 twist = vec2(1.35, uTwist * 1.35);
    int answers = int(uAnswers + 0.5);
    float steps = 0.0;
    float lastSize = 1.0;
    for (int i = 0; i < 48; i++) {
        // One step of Newton's method is 1 over the sum of 1 / (z - answer), for every answer
        vec2 sum = vec2(0.0);
        for (int k = 0; k < answers; k++) {
            vec2 off = z - uPlaces[k].xy;
            sum += vec2(off.x, -off.y) / max(dot(off, off), 1e-12);
        }
        vec2 stepBack = vec2(sum.x, -sum.y) / max(dot(sum, sum), 1e-12);
        stepBack = vec2(twist.x * stepBack.x - twist.y * stepBack.y, twist.x * stepBack.y + twist.y * stepBack.x);
        z -= stepBack;
        float stepSize = length(stepBack);
        if (stepSize < 0.001) {
            // How far through its last step it settled, so the shading has no edges of its own
            steps += log(0.001 / max(stepSize, 1e-9)) / log(stepSize / max(lastSize, 1e-9));
            break;
        }
        lastSize = stepSize;
        steps += 1.0;
    }
    float answer = 0.0;
    float least = 1e9;
    for (int k = 0; k < answers; k++) {
        float away = distance(z, uPlaces[k].xy);
        if (away < least) {
            least = away;
            answer = float(k);
        }
    }
    float shade = exp(-0.055 * max(steps - 4.0, 0.0));
    return paintAnswer(answer) * (0.12 + 0.88 * shade);
}
`;function y({random:e}){let t=s({random:e});return{view:g({model:t,width:i.width,height:i.height}),controls:[{kind:`choice`,label:`Answers`,options:o.map(String),index:()=>o.indexOf(t.answerCount),onIndexChanged:e=>{t.answerCount=o[e]}},{kind:`slider`,label:`Twist`,min:-b,max:b,value:()=>t.twist,onValueChanged:t.twistTo}],update:t.update}}var b=.7;export{y as startPinwheel};