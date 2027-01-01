import{J as e,X as t}from"./CanvasPool-wlhS9d2C.js";import"./lib-BB3USMDj.js";import{Bt as n,Ct as r,Ft as i,It as a,Pt as o,gt as s,xt as c,yn as l,zt as u}from"./toneMappingBits-CwUj-GZt.js";var d=1,f=4294967295,p=class{data;_source;_texture;_capacity=0;constructor(e=256){this.ensureCapacity(e)}get texture(){return this._texture}get capacity(){return this._capacity}ensureCapacity(n){if(n<=this._capacity)return;let r=Math.max(256,this._capacity);for(;r<n;)r*=2;this._capacity=r;let i=Math.min(r,s),a=Math.ceil(r/i);if(this.data=new Uint32Array(i*a*d).fill(f),!this._source){this._source=new t({resource:this.data,width:i,height:a,format:`r32uint`,scaleMode:`nearest`,alphaMode:`no-premultiply-alpha`,label:`InstanceIndex`}),this._texture=new e({source:this._source});return}this._source.resource=this.data,(this._source.width!==i||this._source.height!==a)&&this._source.resize(i,a)}upload(e,t){e<t&&r(this._source,e,t)}unload(){this._source?.unload()}destroy(){this._texture&&(this._texture.destroy(!0),this._texture=null,this._source=null,this.data=null)}},m=6,h=[`x`,`y`,`z`,`w`],g=e=>({texel:e>>2,component:h[e&3]}),_=g(16),v=g(18),y=g(20),b=g(17);function x(e){return{name:e?`instanceFetchMaterial`:`instanceFetch`,bindings:{global:{uMeshStoreTexture:`texture_2d<u32>`,uRenderInstanceTexture:`texture_2d<u32>`,batchTransform:{uBatchWorldMatrix:`mat4x4<f32>`}}},gl:{vertex:{header:`
      uniform int uInstanceBase;

      uvec4 fetchStoreTexel(int texel) {
        return texelFetch(uMeshStoreTexture, ${c(`texel`)}, 0);
      }
      `,input:`
      int instanceSlot = uInstanceBase + gl_InstanceID;
      uvec4 renderInstance = texelFetch(uRenderInstanceTexture, ${c(`instanceSlot`)}, 0);

      int storeTexel = int(renderInstance.x) * ${m};

      modelMatrix = uBatchWorldMatrix * mat4(
        uintBitsToFloat(fetchStoreTexel(storeTexel)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 1)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 2)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 3)));

      uvec4 indexLanes = fetchStoreTexel(storeTexel + ${_.texel});
      float bonePitIndex = float(indexLanes.${_.component});
      vec2 morphData = vec2(
        float(fetchStoreTexel(storeTexel + ${y.texel}).${y.component}),
        float(int(indexLanes.${v.component})));
      ${e?`vMaterialIndex = indexLanes.${b.component};`:``}
      `}}}}var S=x(!1),C=x(!0);function w(e,t){let r=Object.create(null),s=l(t);for(let{name:e}of s)r[e]={resources:Object.create(null),storages:Object.create(null),uniformBuffers:Object.create(null),uniformGroups:Object.create(null)};for(let t of e)if(t.bindings)for(let[e,s]of Object.entries(t.bindings)){let t=r[e];if(t)for(let{name:r,spec:c,uniformGroup:l}of i(s,e)){let e=a(c);o.has(e)?t.resources[r]=!0:u(e)?t.storages[r]=!0:n(e)?t.uniformBuffers[r]=!0:t.uniformGroups[l]=!0}}let c={};return s.forEach(({name:e},t)=>{let n=r[e],i={},a=0;n.uniformGroups[e]&&(i[a++]=e);for(let e in n.resources)i[a++]=e;for(let e in n.storages)i[a++]=e;for(let e in n.uniformBuffers)i[a++]=e;for(let t in n.uniformGroups)t!==e&&(i[a++]=t);c[t]=i}),c}export{p as i,S as n,C as r,w as t};