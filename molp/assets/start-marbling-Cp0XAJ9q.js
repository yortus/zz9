import{o as e}from"./view-tick-api-DRI3Vt82.js";import{n as t}from"./pixi-BUT9Dpbf.js";import{t as n}from"./random-CUVN7OOa.js";import"./src-DklFogWe.js";import{t as r}from"./marbling-DidlPxbf.js";import{t as i}from"./create-canvas-cycle-BrvkCepc.js";import{c as a,l as o}from"./shared-B_G-Wf6c.js";var s=[{name:`Library`,bath:15326402,paints:[1915487,11876139,15251020,16183263,4158824]},{name:`Peacock`,bath:14673368,paints:[933711,2067084,15260072,8138586,14713914]},{name:`Slate`,bath:14999510,paints:[2237997,7108225,16249834,12159573,10990518]}],c=.03,l=[`Fine`,`Waves`,`Stones`];function u({random:e}){let t=new Float32Array(264),r=new Float32Array(264),a=[],o=0,c=e.nextIndex(1e9),l=0,u=0,p,m=0,h=e.nextIndex(s.length),g=0,_,v=i({paintSeconds:44,restSeconds:24,startProgress:.55,onBlank:()=>{c=e.nextIndex(1e9),y()}});return y(),{places:t,amounts:r,get stepCount(){return m},get strength(){return v.strength},get paletteIndex(){return h},set paletteIndex(e){h=e},get combIndex(){return g},set combIndex(e){g=e,y()},putIn(e,t){_={fromX:e,fromY:t,x:e,y:t,at:-1}},moveTo(e,t){if(_===void 0)return;let[n,r]=[_.x-_.fromX,_.y-_.fromY],[i,a]=[e-_.x,t-_.y],o=Math.hypot(i,a);if(o<.006)return;let s=Math.hypot(n,r),c=s>.03&&n*i+r*a<.93*s*o;if(_.at<0||c||s>.3){if(m===88){_=void 0,v.startNew();return}_={fromX:_.x,fromY:_.y,x:_.x,y:_.y,at:m++}}_.x=e,_.y=t,x(_.at,{kind:`stylus`,place:[_.fromX,_.fromY,0],amount:[e-_.fromX,t-_.fromY],seconds:0},1)},liftOut(){_=void 0},startNew:v.startNew,update(e){v.update(e),b()}};function y(){a=f(n({seed:c}),g),o=a.reduce((e,{seconds:t})=>e+t,0),l=0,u=0,m=0,p=void 0,_=void 0,b()}function b(){let e=v.progress*o;for(;l<=a.length;){if(p!==void 0){let{at:t,step:n,start:r}=p,i=Math.min(1,(e-r)/n.seconds);if(x(t,n,i*i*(3-2*i)),i<1)return;p=void 0}if(l===a.length||m===88)return;let t=a[l];p={at:m++,step:t,start:u},u+=t.seconds,l++}}function x(e,{kind:n,place:i,amount:a},o){for(let n=0;n<3;n++)t[e*3+n]=i[n];r[e*3]=d.indexOf(n),r[e*3+1]=a[0],r[e*3+2]=a[1],n===`drop`?t[e*3+2]=i[2]*Math.sqrt(o):n!==`stylus`&&(r[e*3+1]=a[0]*o)}}var d=[`drop`,`comb`,`wave`,`stylus`];function f(e,t){let n=[];for(let t=0;t<p;t++){let r=t/p,i=r<.35?e.between(.13,.21):r<.75?e.between(.075,.13):e.between(.03,.065);n.push({kind:`drop`,place:[e.between(.02,.98),e.between(.02,.98),i],amount:[t%5,0],seconds:.55})}let r=(t,n,r)=>({kind:`comb`,place:[t,e.between(0,n),n],amount:[r,0],seconds:3.2}),i=(t,n,r)=>({kind:`wave`,place:[t,e.between(0,n),n],amount:[r,0],seconds:3.2});return t===0?n.push(r(Math.PI/2,.125,.3),r(-Math.PI/2,.125,.3),r(0,.054,.12)):t===1&&n.push(r(0,.11,.24),i(Math.PI/2,.4,.075),i(0,.27,.045)),n}var p=46;function m({model:n,width:r,height:i}){let{view:a,setNumber:c,setPair:l,setTripleList:u,apply:d}=o({name:`marbling`,width:r,height:i,fragment:g,numbers:[`uStepCount`,`uStrength`],pairs:[`uSize`],tripleLists:{uPlaces:88,uAmounts:88,uPaints:h+1}});a.cursor=`pointer`,t({target:a,onPressed:(e,t)=>n.putIn(e/r,t/i),onMoved:(e,t)=>n.moveTo(e/r,t/i),onReleased:n.liftOut}),l(`uSize`,r,i);let f=new Float32Array((h+1)*3),p=-1;return e(a,()=>{if(n.paletteIndex!==p){p=n.paletteIndex;let{bath:e,paints:t}=s[p];f.set([e,...t].flatMap(e=>[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255])),u(`uPaints`,f)}u(`uPlaces`,n.places),u(`uAmounts`,n.amounts),c(`uStepCount`,n.stepCount),c(`uStrength`,n.strength),d()}),a}var h=5,g=`${a}
/** Finds the paint at a place, by undoing the steps from the last to the first. */
vec3 findPaint(vec2 at) {
    for (int i = int(uStepCount) - 1; i >= 0; i--) {
        vec3 place = uPlaces[i];
        vec3 amount = uAmounts[i];
        if (amount.x < 0.5) {
            vec2 away = at - place.xy;
            float far = dot(away, away);
            float size = place.z * place.z;
            if (far < size) return uPaints[1 + int(amount.y + 0.5)];
            at = place.xy + away * sqrt(1.0 - size / far);
        }
        else if (amount.x < 2.5) {
            vec2 along = vec2(cos(place.x), sin(place.x));
            float across = dot(at, vec2(-along.y, along.x)) - place.y;
            if (amount.x < 1.5) {
                // Each tine drags what's beside it, and hardly moves what's further off
                float off = abs(across - place.z * floor(across / place.z + 0.5));
                float fade = min(${c}, 0.30 * place.z);
                at -= along * amount.y * exp(-off / fade);
            }
            else at -= along * amount.y * sin(6.28318 * across / place.z);
        }
        else {
            vec2 whole = amount.yz;
            float reach = max(length(whole), 1e-4);
            vec2 along = whole / reach;
            vec2 away = at - place.xy;
            float share = clamp(dot(away, along), 0.0, reach);
            float off = length(away - along * share);
            // Paint can't be dragged further than the stylus went
            at -= along * min(reach, 0.16) * exp(-off / 0.028) * smoothstep(0.0, 0.05, reach);
        }
    }
    return uPaints[0];
}

vec3 paint(vec2 at) {
    // Four places in each pixel, so that the edges are smooth
    vec2 pixel = vec2(length(vec2(dFdx(at.x), dFdy(at.x))), length(vec2(dFdx(at.y), dFdy(at.y))));
    vec3 colour = findPaint(at + pixel * vec2(-0.125, -0.375)) + findPaint(at + pixel * vec2(0.375, -0.125))
        + findPaint(at + pixel * vec2(0.125, 0.375)) + findPaint(at + pixel * vec2(-0.375, 0.125));
    colour *= 0.25;
    vec2 cell = at * uSize / 1.6;
    float grain = hash(floor(cell)) * 0.5 + hash(floor(cell * 0.37)) * 0.5;
    return mix(uPaints[0], colour, uStrength) * (0.965 + 0.06 * grain);
}
`;function _({random:e}){let t=u({random:e});return{view:m({model:t,width:r.width,height:r.height}),controls:[{kind:`choice`,label:`Comb`,options:l,index:()=>t.combIndex,onIndexChanged:e=>{t.combIndex=e}},{kind:`choice`,label:`Paints`,options:s.map(e=>e.name),index:()=>t.paletteIndex,onIndexChanged:e=>{t.paletteIndex=e}},{kind:`button`,label:`New sheet`,onPressed:t.startNew}],update:t.update}}export{_ as startMarbling};