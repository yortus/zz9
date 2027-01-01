import{t as e}from"./audio80-sound-D33sKx3o.js";import{t}from"./audio80-song-4-UlWUId.js";var n=`89AC DEEF FFEE DCA9 8653 2110 0011 2356`,r=`8CEF EEDE EEDE EFEC 8310 1121 1121 1013`,i=e({wave:`saw`,filter:`a`,filterSweep:{fromHz:2600,toHz:280,ms:170},envelope:{attackMs:1,decayMs:220,sustain:0,releaseMs:80},arpeggio:[0,7,12],stepMs:22}),a=t({bpm:150,instruments:{P:i},filters:{a:{mode:`lowpass`,cutoffHz:1500,resonance:.45}},patterns:{twang:`
            | C-3 P
            | ===
        `},order:[`twang`],volume:1.6}),o=e({note:`G-5`,stepMs:35,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:60},priority:0,volume:.5,steps:`
        # wave   pitch  width
        pulse    +0     p4
        pulse    +7
        pulse    +12
    `}),s={wave:`pulse`,pulseWidth:.25,envelope:{attackMs:0,decayMs:25,sustain:0,releaseMs:0}},c=e({...s,note:`A-5`,lengthMs:25,priority:0,volume:.3}),l=e({...s,note:`C-6`,lengthMs:25,priority:0,volume:.3}),u=e({wave:`wavetable`,wavetable:n,envelope:{attackMs:0,decayMs:45,sustain:0,releaseMs:0},note:`E-5`,lengthMs:45,priority:0,volume:.5}),d={wave:`pulse`,pulseWidth:.35,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:40}},f=e({...d,note:`C-5`,glideTo:`G-5`,lengthMs:60,priority:1,volume:.35}),p=e({...d,note:`G-5`,glideTo:`C-5`,lengthMs:60,priority:1,volume:.35}),m=e({wave:`triangle`,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:90},note:`C-3`,glideTo:`G-2`,lengthMs:140,priority:1,volume:.7}),h=e({note:`E-5`,stepMs:50,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:80},priority:1,volume:.3,wave:`wavetable`,wavetable:r,steps:`
        +0
        +5
    `}),g=e({note:`A-5`,stepMs:50,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:80},priority:1,volume:.3,wave:`wavetable`,wavetable:r,steps:`
        +0
        -5
    `}),_=e({note:`C-5`,stepMs:40,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:200},echo:.3,priority:2,volume:.4,steps:`
        # wave   pitch  width
        pulse    +0     p3
        pulse    +7
        pulse    +12
        pulse    +19
    `}),v=e({note:`C-4`,stepMs:45,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:200},priority:2,volume:.5,steps:`
        # wave   pitch  vol
        noise    +24    v4
        noise    +12    v7
        noise    +26    v9
        noise    +14    vB
        noise    +28    vC
        noise    +15    vC
        noise    +27    vB
        noise    +14    vA
        noise    +26    v9
        noise    +13    v8
        noise    +25    v7
        noise    +12    v6
        noise    +24    v5
        noise    +11    v4
        noise    +23    v3
        noise    +10    v2
    `}),y=e({note:`C-6`,stepMs:25,lengthMs:175,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:15},priority:2,volume:.45,steps:`
        # wave      pitch   vol
        triangle    -36     vF
        noise       +0      vC
        noise       +3      vB
        noise       +0      vC
        noise       +2      vB
        noise       +0      vC
        noise       +3      vB
    `}),b=e({note:`C-6`,stepMs:25,lengthMs:227.5,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:15},priority:2,volume:.45,steps:`
        # wave   pitch  vol
        noise    +0     vC
        noise    +2     vC
        noise    -1     vB
        noise    +1     vB
        noise    -2     vA
        noise    -1     vA
        noise    -3     v9
        noise    -4     v8
        noise    +12    vF
    `}),x=e({wave:`wavetable`,wavetable:r,envelope:{attackMs:120,decayMs:500,sustain:0,releaseMs:300},arpeggio:[0,7,12,16,19,24],stepMs:60,echo:.5,note:`C-5`,lengthMs:700,priority:1,volume:.45}),S=e({note:`C-3`,stepMs:90,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:40},priority:2,volume:.35,steps:`
        # wave         vol
        saw+pulse      vF
        saw+pulse      v0
        saw+pulse      vF
    `}),C=e({note:`E-6`,stepMs:55,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:120},priority:2,volume:.35,steps:`
        # wave   pitch  width
        pulse    +0     p4
        pulse    +5
        pulse    +12
    `}),w=e({note:`E-7`,stepMs:55,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:120},priority:2,volume:.35,steps:`
        pulse    +0     p4
        pulse    -7
        pulse    -12
    `});export{f as _,c as a,a as c,h as d,C as f,o as g,w as h,l as i,m as l,y as m,u as n,_ as o,b as p,x as r,S as s,v as t,g as u,p as v};