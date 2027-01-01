import{$ as e,G as t,J as n,K as r,Z as i,mt as a,o,s,w as c}from"./CanvasPool-wlhS9d2C.js";import"./lib-BB3USMDj.js";import{i as l,o as u,u as d}from"./Filter-Dq7JuSJs.js";import{t as f}from"./createIndicesForQuads-Cb_DzEFy.js";import{Cn as p,Tn as m,ar as ee,nr as h,wn as g}from"./dist-CTPyg2bR.js";import{Tt as _,nt as v,pn as y}from"./toneMappingBits-CwUj-GZt.js";import{t as te}from"./collectAttributes-Caz-1XRl.js";var b=class extends i{_container;_root;_transform=new a;_clearColor;_clearRgba=[0,0,0,1];_renderer=null;_autoUpdate=!1;_isConnectedToTicker=!1;_onTick=()=>{this.render()};_onRendererDestroy={destroy:()=>{this._renderer=null,this._configureAutoUpdate()}};constructor(e){let{container:n}=e,i=e.width===void 0||e.height===void 0?n.getLocalBounds():void 0,a=Math.max(1,Math.ceil(e.width??i.width)),o=Math.max(1,Math.ceil(e.height??i.height));e.width===void 0&&i.width===0&&t(`ContainerSource: container has zero width bounds and no explicit width; defaulting to 1.`),e.height===void 0&&i.height===0&&t(`ContainerSource: container has zero height bounds and no explicit height; defaulting to 1.`),super({width:a,height:o,resolution:e.resolution??1,antialias:e.antialias??!1}),this._root=new d,this._root.addChild(n),this._container=n,e.transform?this._transform.copyFrom(e.transform):e.width===void 0&&e.height===void 0&&this._transform.translate(-i.minX,-i.minY),this._clearColor=new r(e.clearColor??`transparent`),e.renderer&&this._setRenderer(e.renderer),(e.firstRender??!0)&&(this._renderer?this.render():e.firstRender&&t("ContainerSource: `firstRender` was set without a `renderer`; nothing was rendered.")),e.autoUpdate&&(this.autoUpdate=!0)}get container(){return this._container}get renderer(){return this._renderer}set renderer(e){this._setRenderer(e)}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,e&&!this._renderer&&t("ContainerSource: `autoUpdate` was enabled without a `renderer`; set one to drive it."),this._configureAutoUpdate())}get transform(){return this._transform}set transform(e){this._transform.copyFrom(e)}get clearColor(){return this._clearColor}set clearColor(e){this._clearColor.setValue(e)}setContainer(e){e!==this._container&&(this._root.removeChildren(),this._root.addChild(e),this._container=e)}render(e){let n=e??this._renderer;if(!n){t(`ContainerSource.render: no renderer passed and none retained; nothing was rendered.`);return}this._setRenderer(n);let r=this._clearColor.toArray(this._clearRgba),i=r[3];r[0]*=i,r[1]*=i,r[2]*=i,n.render({container:this._root,target:this,clear:!0,clearColor:r,transform:this._transform,flipY:!0})}destroy(e=!1){this._autoUpdate=!1,this._setRenderer(null),this._root.removeChildren(),e&&this._container.destroy({children:!0}),this._root.destroy(),super.destroy()}_setRenderer(e){e!==this._renderer&&(this._renderer?.runners.destroy.remove(this._onRendererDestroy),this._renderer=e,e?.runners.destroy.add(this._onRendererDestroy),this._configureAutoUpdate())}_configureAutoUpdate(){let e=this._autoUpdate&&this._renderer!==null;e!==this._isConnectedToTicker&&(e?l.shared.add(this._onTick,this,u.LOW+1):l.shared.remove(this._onTick,this),this._isConnectedToTicker=e)}},x=class extends n{constructor(e){super({source:new b(e)})}get containerSource(){return this.source}get container(){return this.containerSource.container}get renderer(){return this.containerSource.renderer}set renderer(e){this.containerSource.renderer=e}get autoUpdate(){return this.containerSource.autoUpdate}set autoUpdate(e){this.containerSource.autoUpdate=e}get transform(){return this.containerSource.transform}set transform(e){this.containerSource.transform=e}get clearColor(){return this.containerSource.clearColor}set clearColor(e){this.containerSource.clearColor=e}setContainer(e){this.containerSource.setContainer(e)}render(e){this.containerSource.render(e)}destroy(e=!1){let t=typeof e==`boolean`?e:e.source??!1,n=typeof e==`boolean`?!1:e.container??!1;(t||n)&&this.containerSource.destroy(n),super.destroy(!1)}};function S(e){return w(C(e)())}function C(e){let t=1779033703^e.length;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),3432918353),t=t<<13|t>>>19;return()=>(t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^=t>>>16)>>>0)}function w(e){let t=new Int32Array(1);return t[0]=e,()=>{let e=t[0]=t[0]+1831565813|0,n=Math.imul(e^e>>>15,e|1);return n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var T={name:`particleAlphaOverLife`,attributes:{aAlphaEnd:`float32`},gpu:{vertex:{beforeTransform:`
  particleColor.a = mix(particleColor.a, input.aAlphaEnd, particleProgress);
`}},gl:{vertex:{beforeTransform:`
  particleColor.a = mix(particleColor.a, aAlphaEnd, particleProgress);
`}}};function E(e,t){let n=t?`vec3<f32>`:`vec3`,r=t?`camera.uViewMatrix`:`uViewMatrix`,i=t?`let`:`vec3`,a=`${r}[0][0], ${r}[1][0], ${r}[2][0]`;return e===`horizontal`?`
  ${i} billboardRight = ${n}(1.0, 0.0, 0.0);
  ${i} billboardUp    = ${n}(0.0, 0.0, 1.0);
`:e===`cylindrical`?`
  ${i} camRight = ${n}(${a});
  ${i} billboardRight = ${t?`${n}(camRight.x, 0.0, camRight.z)`:`vec3(camRight.x, 0.0, camRight.z)`} / max(${t?`length(vec2<f32>(camRight.x, camRight.z))`:`length(camRight.xz)`}, 1e-5);
  ${i} billboardUp = ${n}(0.0, 1.0, 0.0);
`:`
  ${i} billboardRight = ${n}(${a});
  ${i} billboardUp    = ${n}(${r}[0][1], ${r}[1][1], ${r}[2][1]);
`}function D(e){return E(e,!0)}function O(e){return E(e,!1)}var k=Object.create(null);function A(e){let{billboard:t,frames:n,localSpace:r}=e,i=`particle:${t}:${r?`local`:`world`}${n?`:frames`:``}`,a=k[i];if(a)return a;let o=r?`worldPosition.xyz`:`position.xyz`,s=o,c={name:i,attributes:{aParticleSizeRot:`float32x2`,aParticleColor:`unorm8x4`,...n?{aParticleUVFrame:`unorm16x4`}:null},interStage:{vParticleColor:`vec4<f32>`},gpu:{vertex:{beforeTransform:`
  let particleCorner = vec2<f32>(uv.x - 0.5, 0.5 - uv.y);
${n?`  uv = input.aParticleUVFrame.xy + uv * input.aParticleUVFrame.zw;
`:``}
  var particleSize = input.aParticleSizeRot.x;
  var particleRotation = input.aParticleSizeRot.y;
  var particleColor = input.aParticleColor;
`,afterTransform:`${D(t)}
  let particleCos = cos(particleRotation);
  let particleSin = sin(particleRotation);
  let particleSpun = vec2<f32>(
    particleCorner.x * particleCos - particleCorner.y * particleSin,
    particleCorner.x * particleSin + particleCorner.y * particleCos
  ) * particleSize;

  worldPosition = vec4<f32>(
    ${o} + billboardRight * particleSpun.x + billboardUp * particleSpun.y,
    1.0
  );
  clipPosition = camera.uViewProjectionMatrix * worldPosition;
`,end:`output.vParticleColor = vec4<f32>(decodeColor(particleColor.rgb), particleColor.a);`},fragment:{material:`
  albedo *= input.vParticleColor.rgb;
  alpha *= input.vParticleColor.a;
`}},gl:{vertex:{beforeTransform:`
  vec2 particleCorner = vec2(uv.x - 0.5, 0.5 - uv.y);
${n?`  uv = aParticleUVFrame.xy + uv * aParticleUVFrame.zw;
`:``}
  float particleSize = aParticleSizeRot.x;
  float particleRotation = aParticleSizeRot.y;
  vec4 particleColor = aParticleColor;
`,afterTransform:`${O(t)}
  float particleCos = cos(particleRotation);
  float particleSin = sin(particleRotation);
  vec2 particleSpun = vec2(
    particleCorner.x * particleCos - particleCorner.y * particleSin,
    particleCorner.x * particleSin + particleCorner.y * particleCos
  ) * particleSize;

  worldPosition = vec4(
    ${s} + billboardRight * particleSpun.x + billboardUp * particleSpun.y,
    1.0
  );
  gl_Position = uProjectionMatrix * uViewMatrix * worldPosition;
`,end:`vParticleColor = vec4(decodeColor(particleColor.rgb), particleColor.a);`},fragment:{material:`
  albedo *= vParticleColor.rgb;
  alpha *= vParticleColor.a;
`}}};return k[i]=c,c}var j={name:`particleColorOverLife`,attributes:{aColorEnd:`unorm8x4`},gpu:{vertex:{beforeTransform:`
  particleColor = vec4<f32>(mix(particleColor.rgb, input.aColorEnd.rgb, particleProgress), particleColor.a);
`}},gl:{vertex:{beforeTransform:`
  particleColor.rgb = mix(particleColor.rgb, aColorEnd.rgb, particleProgress);
`}}},M={uFlipbookGrid:`vec3<f32>`},N=`
    let cols = material.uFlipbookGrid.x;
    let rows = material.uFlipbookGrid.y;
    let col = frame % cols;
    let row = floor(frame / cols);
    let window = vec4<f32>(col / cols, row / rows, 1.0 / cols, 1.0 / rows);
    uv = window.xy + uv * window.zw;`,P=`
    float cols = material.uFlipbookGrid.x;
    float rows = material.uFlipbookGrid.y;
    float col = mod(frame, cols);
    float row = floor(frame / cols);
    vec4 window = vec4(col / cols, row / rows, 1.0 / cols, 1.0 / rows);
    uv = window.xy + uv * window.zw;`,ne={name:`particleFlipbookOverLife`,bindings:{material:M},gpu:{vertex:{beforeTransform:`
  {
    let count = material.uFlipbookGrid.z;
    let frame = min(floor(particleProgress * count), count - 1.0);
${N}
  }
`}},gl:{vertex:{beforeTransform:`
  {
    float count = material.uFlipbookGrid.z;
    float frame = min(floor(particleProgress * count), count - 1.0);
${P}
  }
`}}},re={name:`particleFlipbookRate`,bindings:{material:{...M,uFrameRate:`f32`}},gpu:{vertex:{beforeTransform:`
  {
    let count = material.uFlipbookGrid.z;
    let frame = floor(particleAge * material.uFrameRate) % count;
${N}
  }
`}},gl:{vertex:{beforeTransform:`
  {
    float count = material.uFlipbookGrid.z;
    float frame = mod(floor(particleAge * material.uFrameRate), count);
${P}
  }
`}}},ie={name:`particleLifetime`,attributes:{aBirth:`float32`,aLife:`float32`},bindings:{material:{uParticleTime:`f32`}},gpu:{vertex:{beforeTransform:`
  let particleAge = material.uParticleTime - input.aBirth;
  let particleProgress = clamp(particleAge / max(input.aLife, 1e-6), 0.0, 1.0);
`,afterTransform:`
  if (particleAge < 0.0 || particleAge > input.aLife) {
    clipPosition = vec4<f32>(0.0, 0.0, 2.0, 1.0);
  }
`}},gl:{vertex:{beforeTransform:`
  float particleAge = material.uParticleTime - aBirth;
  float particleProgress = clamp(particleAge / max(aLife, 1e-6), 0.0, 1.0);
`,afterTransform:`
  if (particleAge < 0.0 || particleAge > aLife) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
  }
`}}},ae={name:`particleMotion`,attributes:{aVel:`float32x3`},bindings:{material:{uGravity:`vec3<f32>`,uDrag:`f32`}},gpu:{vertex:{beforeTransform:`
  {
    let k = material.uDrag;
    let t = particleAge;
    var a = t;
    var b = t * t * 0.5;

    if (k > 1e-4) {
      a = (1.0 - exp(-k * t)) / k;
      b = (t - a) / k;
    }

    position = vec4<f32>(position.xyz + input.aVel * a + material.uGravity * b, 1.0);
  }
`}},gl:{vertex:{beforeTransform:`
  {
    float k = material.uDrag;
    float t = particleAge;
    float a = t;
    float b = t * t * 0.5;

    if (k > 1e-4) {
      a = (1.0 - exp(-k * t)) / k;
      b = (t - a) / k;
    }

    position = vec4(position.xyz + aVel * a + material.uGravity * b, 1.0);
  }
`}}},oe={name:`particleSizeOverLife`,attributes:{aSizeEnd:`float32`},gpu:{vertex:{beforeTransform:`
  particleSize = mix(particleSize, input.aSizeEnd, particleProgress);
`}},gl:{vertex:{beforeTransform:`
  particleSize = mix(particleSize, aSizeEnd, particleProgress);
`}}},se={name:`particleSpin`,attributes:{aSpin:`float32`},gpu:{vertex:{beforeTransform:`
  particleRotation += input.aSpin * particleAge;
`}},gl:{vertex:{beforeTransform:`
  particleRotation += aSpin * particleAge;
`}}},F=class extends v{colorSpace=`display`;lit=!1;_bits;_billboard;_useFrames;_localSpace;constructor(e={}){let t=e.billboard??`spherical`,n=e.useFrames??!1,r=e.localSpace??!1;if(super({label:e.label,baseColorTexture:e.texture,alphaMode:e.alphaMode??`blend`,alphaCutoff:e.alphaCutoff,extraBits:e.extraBits,doubleSided:!0,fog:e.fog??(e.blendMode??`normal`)===`normal`}),n&&e.texture!==void 0){let{frame:t,source:n}=e.texture;if(t.x!==0||t.y!==0||t.width!==n.width||t.height!==n.height)throw Error(`[ParticleMaterial] useFrames needs the whole sheet as its texture, not one frame of it.`)}this._billboard=t,this._useFrames=n,this._localSpace=r,this._descriptor=new y({}),this._bits=[p,g,A({billboard:t,frames:n,localSpace:r}),...this.extraBits],this._deriveLayoutFromBits(this._bits,{baseColor:e.texture,...e.textures}),this._alphaMode===`blend`&&(this.state.blendMode=e.blendMode??`normal`)}getPrimaryDescriptor(e){if(!this._variantDirty)return this._descriptor;let t=this._bits.slice();return this._alphaMode===`mask`&&t.push(m),this._descriptor.update({bitsGpu:t,bitsGl:t}),this._variantDirty=!1,this._descriptor}_toOptions(){let{label:e,alphaMode:t,alphaCutoff:n,fog:r,textures:i}=super._toOptions();return{label:e,texture:this.textures.baseColor,billboard:this._billboard,useFrames:this._useFrames,localSpace:this._localSpace,blendMode:this.state.blendMode,alphaMode:t,alphaCutoff:n,fog:r,textures:i}}};function I(e,t){let n=e>>16&255,r=e>>8&255,i=e&255,a=t<=0?0:t>=1?255:t*255+.5|0;return(n|r<<8|i<<16|a<<24)>>>0}var ce=new Uint16Array;function L(e){if(e.length<=1)return ce;let n=e[0].source;for(let t=1;t<e.length;t++)if(e[t].source!==n)throw Error(`[ParticleContainer3D] Flipbook frames must all come from one texture source — a particle system draws in a single call and can only bind one texture. Pack the frames into a sprite sheet.`);let r=new Uint16Array(e.length*4),i=n.width,a=n.height;for(let n=0;n<e.length;n++){let o=e[n];o.rotate&&t(`[ParticleContainer3D] Frame ${n} is rotated in its sprite sheet; particles sample axis-aligned frames only. Re-pack the sheet with rotation disabled.`);let s=o.frame,c=n*4;r[c]=R(s.x/i),r[c+1]=R(s.y/a),r[c+2]=R(s.width/i),r[c+3]=R(s.height/a)}return r}function R(e){return Math.round(Math.min(Math.max(e,0),1)*65535)}function z(e){return e<=0?0:e>=1?255:e*255+.5|0}function B(e){return e<=0?0:e>=1?65535:e*65535+.5|0}var le=4,ue=6,V=16384;function de(e){return new o({data:H(e),usage:s.VERTEX|s.COPY_DST,label:`particle-corners`,shrinkToFit:!1})}function H(e){let t=new Uint8Array(e*4);for(let n=0;n<e;n+=4){let e=n*4;t[e+1]=255,t[e+4]=255,t[e+5]=255,t[e+8]=255}return t}function U(e){let t=e<=16384?new Uint16Array(e*6):new Uint32Array(e*6);return f(e,t)}var fe=256,W=null,G=null;function K(e){let t=e>V,n=t?G:W;if(n===null||n.corners.destroyed||n.indices.destroyed){let r=t?e:Math.min(Math.max(e,fe),V);return n={corners:de(r*4),indices:new o({data:U(r),usage:s.INDEX|s.COPY_DST,label:`particle-indices`,shrinkToFit:!1}),capacity:r,users:0},t?G=n:W=n,n}if(n.capacity<e){let r=Math.max(e,n.capacity*2);t||(r=Math.min(r,V)),n.corners.data=H(r*4),n.indices.data=U(r),n.capacity=r}return n}function q(e){let t=K(e);return t.users++,t}function J(e){--e.users>0||(e.corners.destroy(),e.indices.destroy(),W===e?W=null:G===e&&(G=null))}var pe=12,Y=new Set([`aUV`,`aPosition`]),X=16;function Z(e,t,n){let r=n/4;if(e===`aParticleColor`)return{format:t,offset:n,index:r,components:4,kind:`color`};switch(t){case`float32`:return{format:t,offset:n,index:r,components:1,kind:`float`};case`float32x2`:return{format:t,offset:n,index:r,components:2,kind:`float`};case`float32x3`:return{format:t,offset:n,index:r,components:3,kind:`float`};case`float32x4`:return{format:t,offset:n,index:r,components:4,kind:`float`};case`unorm8x4`:return{format:t,offset:n,index:r,components:4,kind:`unorm8`};case`unorm16x4`:return{format:t,offset:n,index:r,components:4,kind:`unorm16`};default:return{format:t,offset:n,index:r,components:4,kind:`unsupported`}}}function Q(e,t,n){if(!(n===1?typeof t==`number`:typeof t==`object`&&t&&typeof t.x==`number`&&typeof t.y==`number`&&(n<3||typeof t.z==`number`)&&(n<4||typeof t.w==`number`))){let r=n===1?`a number`:`{ ${[`x`,`y`,`z`,`w`].slice(0,n).join(`, `)} }`;throw Error(`[ParticleContainer3D] '${e}' takes ${r}, got ${JSON.stringify(t)}`)}}function $(e){let t=Object.create(null),n=pe;t.aPosition=Z(`aPosition`,`float32x3`,0);let r=Y.size;for(let[i,a]of Object.entries(e))Y.has(i)||(n=Math.ceil(n/4)*4,t[i]=Z(i,a,n),n+=c(a).stride,r++);if(r>X)throw Error(`[ParticleContainer3D] the composed bits need ${r} vertex attributes and the GPU guarantees ${X}. Pack some into fewer, wider formats.`);return{attributes:t,vertexStride:Math.ceil(n/4)*4}}var me=class t extends h{capacity=0;space;data;textures;_packedFrames;_sheet;_vertexBuffer;_quads;_floatStride=0;_sizeRotIndex=0;_colorIndex=0;_uvFrameIndex=0;_attributes;_bytesPerParticle=0;_particleMaterial;_dirtyLo=0;_dirtyHi=-1;_written=-1;static defaultOptions={capacity:1e3,billboard:`spherical`,blendMode:`normal`,space:`world`,alphaMode:`blend`,alphaCutoff:.5};constructor(r={}){let{capacity:i,billboard:a,blendMode:c,space:l,texture:u,extraBits:d,alphaMode:f,alphaCutoff:p,parent:m,...h}={...t.defaultOptions,...e(r)};if(i===void 0||!Number.isInteger(i)||i<1)throw Error(`[ParticleContainer3D] capacity must be a whole number of at least 1, got ${i}`);let g=u===void 0?[n.WHITE]:Array.isArray(u)?u.slice():[u];if(g.length===0)throw Error(`[ParticleContainer3D] texture: [] names no frames`);let _=L(g),v=g.length>1,y=v?new n({source:g[0].source}):null,b=A({billboard:a,frames:v,localSpace:l===`local`}),x=$(te([b,...d??[]])),{vertexStride:S}=x,C=S/4,w=i*4,T=new ArrayBuffer(w*S),E=new Float32Array(T),D=new o({data:E,usage:s.VERTEX|s.COPY_DST,label:`particle-vertices`,shrinkToFit:!1}),O={};for(let[e,t]of Object.entries(x.attributes))O[e]={buffer:D,format:t.format,stride:S,offset:t.offset};let k=q(i);O.aUV={buffer:k.corners,format:`unorm8x2`,stride:4,offset:0};let j=new ee({attributes:O,indices:k.indices,indexCount:i*6,topology:`triangle-list`,dynamic:!0}),M=new F({texture:y??g[0],billboard:a,useFrames:v,localSpace:l===`local`,blendMode:c,alphaMode:f,alphaCutoff:p,extraBits:d});super({label:`ParticleContainer3D`,...h,geometry:j,material:M,castShadow:!1,receiveShadow:!1}),this.capacity=i,this.space=l,this.textures=g,this._packedFrames=_,this._sheet=y,this._particleMaterial=M,this._vertexBuffer=D,this._quads=k,this._floatStride=C,this._sizeRotIndex=x.attributes.aParticleSizeRot.index,this._colorIndex=x.attributes.aParticleColor.index,this._uvFrameIndex=v?x.attributes.aParticleUVFrame.index:-1,this._attributes=x.attributes,this._bytesPerParticle=4*S,this._dirtyLo=i,this.data={f32:E,u32:new Uint32Array(T),u16:new Uint16Array(T),floatStride:C,vertexStride:S,offsets:Object.fromEntries(Object.entries(x.attributes).map(([e,t])=>[e,t.offset]))},m?.addChild(this)}get uniforms(){return this._particleMaterial.data}get billboardMode(){return`none`}set billboardMode(e){e!==`none`&&_(`pixijs-3d-particle-billboard-mode`,`[ParticleContainer3D] billboardMode '${e}' is ignored — a particle container orients each quad itself. Pass the \`billboard\` option to the constructor instead.`)}get blendMode(){return this._particleMaterial.state.blendMode}set blendMode(e){let t=this._particleMaterial;t.alphaMode===`blend`&&t.state.blendMode!==e&&(t.state.blendMode=e,this.invalidate())}setParticleAt(e,t,n,r,i,a=0,o=16777215,s=1,c=0){this.writePacked(e,t,n,r,i,a,I(o,s),c)}writePacked(e,t,n,r,i,a,o,s=0){this._checkIndex(e);let c=this._floatStride,l=this._sizeRotIndex,u=this._colorIndex,{f32:d,u32:f}=this.data,p=e*4*c;for(let e=0;e<4;e++)d[p]=t,d[p+1]=n,d[p+2]=r,d[p+l]=i,d[p+l+1]=a,f[p+u]=o,p+=c;this._uvFrameIndex>=0&&this._writeFrame(e,s),e<this._dirtyLo&&(this._dirtyLo=e),e>this._dirtyHi&&(this._dirtyHi=e),e>this._written&&(this._written=e)}_writeFrame(e,t){let n=this._floatStride,r=this._uvFrameIndex,i=this.data.u16,a=this.textures.length,o=(Math.floor(t)%a+a)%a*4,s=this._packedFrames,c=s[o],l=s[o+1],u=s[o+2],d=s[o+3],f=e*4*n;for(let e=0;e<4;e++){let e=(f+r)*2;i[e]=c,i[e+1]=l,i[e+2]=u,i[e+3]=d,f+=n}}setParticle(e,t){this._checkIndex(e);let n=t,i=this._attributes,a=this._floatStride,{f32:o,u32:s,u16:c}=this.data,l=e*4*a;for(let e in n){let t=i[e];if(t===void 0)throw Error(`[ParticleContainer3D] no attribute '${e}'. The composed bits declare: ${Object.keys(i).join(`, `)}`);let u=n[e];if(u===void 0)continue;let d=l+t.index;switch(t.kind){case`float`:{let n=t.components;if(Q(e,u,n),n===1)for(let e=0;e<4;e++,d+=a)o[d]=u;else for(let e=0;e<4;e++,d+=a)o[d]=u.x,o[d+1]=u.y,n>2&&(o[d+2]=u.z),n>3&&(o[d+3]=u.w);break}case`color`:{let e=I(r.shared.setValue(u).toNumber(),r.shared.alpha);for(let t=0;t<4;t++,d+=a)s[d]=e;break}case`unorm8`:{Q(e,u,4);let t=(z(u.x)|z(u.y)<<8|z(u.z)<<16|z(u.w)<<24)>>>0;for(let e=0;e<4;e++,d+=a)s[d]=t;break}case`unorm16`:{Q(e,u,4);let t=d*2;for(let e=0;e<4;e++,t+=a*2)c[t]=B(u.x),c[t+1]=B(u.y),c[t+2]=B(u.z),c[t+3]=B(u.w);break}default:throw Error(`[ParticleContainer3D] setParticle has no packer for '${e}'. Write it through data.offsets.`)}}e<this._dirtyLo&&(this._dirtyLo=e),e>this._dirtyHi&&(this._dirtyHi=e),e>this._written&&(this._written=e)}markDirty(e,t){let n=this.capacity-1;e>t&&(e=0,t=n),e<0&&(e=0),t>n&&(t=n),e<this._dirtyLo&&(this._dirtyLo=e),t>this._dirtyHi&&(this._dirtyHi=t),t>this._written&&(this._written=t)}upload(){let e=this._dirtyLo,t=this._dirtyHi;t<e||(this._vertexBuffer.update((t-e+1)*this._bytesPerParticle,e*this._bytesPerParticle),this._dirtyLo=this.capacity,this._dirtyHi=-1)}clear(){this._written<0||(this.data.f32.fill(0,0,(this._written+1)*4*this._floatStride),this.markDirty(0,this._written),this._written=-1)}_checkIndex(e){if(!(e>=0&&e<this.capacity))throw Error(`[ParticleContainer3D] particle ${e} is outside the pool of ${this.capacity}`)}destroy(e){if(this.destroyed)return;let t=this.geometry,n=this.material;super.destroy(e),t.destroy(!1),J(this._quads),this._vertexBuffer.destroy(),n.destroy(e),this._sheet?.destroy(!1)}_destroyGeometry(){}};export{T as C,b as E,A as S,x as T,ae as _,V as a,re as b,K as c,z as d,L as f,oe as g,se as h,ue as i,J as l,F as m,$ as n,le as o,I as p,Q as r,q as s,me as t,B as u,ie as v,S as w,j as x,ne as y};