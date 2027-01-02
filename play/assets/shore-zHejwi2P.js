import{n as e}from"./three.module-C5Tzp_Mh.js";import{I as t,Pn as n,Sn as r,er as i,m as a,nt as o,s,ur as c,w as l,wn as u}from"./three.core-BaclCxXX.js";import{a as d,o as f}from"./types-BpKkQ8yI.js";import{a as p,n as m,t as h}from"./grain-Br1NQPHD.js";var g=d,_=-.22,v=e=>1.75+.42*Math.sin(e*.43+1.3)+.3*Math.sin(e*.97+4.1)+.14*Math.sin(e*2.3+.7),y=`float shoreOff(float s){ return 1.75 + .42 * sin(s * .43 + 1.3) + .3 * sin(s * .97 + 4.1) + .14 * sin(s * 2.3 + .7); }`;function b(){let e=new l(new Uint8Array(f*4),f*4,1,r);return e.wrapS=u,e.minFilter=e.magFilter=o,e.needsUpdate=!0,e}function x(e){let t=f*4,n=[`n`,`w`,`s`,`e`].flatMap(t=>Array.from({length:f},(n,r)=>e(t,t===`n`||t===`e`?f-1-r:r))),r=S.mouth.value.image.data;for(let e=0;e<t;e++){let i=0;for(;i<12&&!n[(e+i)%t]&&!n[(e-i+t)%t];)i++;r[e]=i}S.mouth.value.needsUpdate=!0}var S={time:{value:0},sun:{value:new c(-18,30,14).normalize()},skyLow:{value:new a(`#cfe3ec`)},skyHigh:{value:new a(`#4f93cc`)},calm:{value:1},dim:{value:1},open:{value:new a(`#2f8fb8`)},mouth:{value:b()}};function C(t,r=`open`){let o=new a(t),s=new n({fog:!0,transparent:!1,side:r===`bay`?2:0,vertexColors:r===`bay`,defines:{[r.toUpperCase()]:1},uniforms:{...i.clone(e.fog),tone:{value:o},grainT:m,openTone:S.open,mouth:S.mouth,time:S.time,sun:S.sun,skyLow:S.skyLow,skyHigh:S.skyHigh,dim:S.dim,calm:S.calm},vertexShader:`
      varying vec3 vW; varying vec3 vTint;
      #ifdef BAY
        attribute float aLand; varying float vLand;
      #endif
      #include <fog_pars_vertex>
      void main(){
        vec4 p = vec4(position, 1.);
        #ifdef USE_INSTANCING
          p = instanceMatrix * p;
        #endif
        vTint = vec3(1.);
        #ifdef BAY
          vTint = color; vLand = aLand;
        #endif
        vec4 w = modelMatrix * p; vW = w.xyz;
        vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform vec3 tone, openTone, sun, skyLow, skyHigh; uniform float time, calm, dim; uniform sampler2D mouth; varying vec3 vW; varying vec3 vTint;
      #ifdef BAY
        varying float vLand;
      #endif
      #include <fog_pars_fragment>
      ${h}
      ${y}
      float edge(vec2 p){
        vec2 q = max(abs(p) - ${g.toFixed(1)}, 0.); float l = dot(q, q); if (l <= 0.) return -1.5;
        float w = q.x * q.x / l; vec2 c = clamp(p, -${g.toFixed(1)}, ${g.toFixed(1)});
        // round the island from the north-east corner, the way the beach is made; mouth: how far inside the open side of the bay
        float u = q.y >= q.x ? (p.y < 0. ? ${g.toFixed(1)} - c.x : ${(g*5).toFixed(1)} + c.x) : (p.x < 0. ? ${(g*3).toFixed(1)} + c.y : ${(g*7).toFixed(1)} - c.y);
        float open = texture2D(mouth, vec2(u / ${(f*4).toFixed(1)}, .5)).r * 255.;
        return sqrt(l) - mix(shoreOff(c.x + 31.), shoreOff(c.y - 17.), w) + open * 1.7;
      }
      vec3 openBody(vec2 p, vec3 tone, float d){
        #ifdef LITE
        float wob = 0.;
        #else
        float wob = (vn(p * .22) - .5) * 5.;
        #endif
        vec3 shallow = mix(tone, vec3(.33, .78, .76) * (.35 + .65 * dot(tone, vec3(.5))) * 1.5, .62);
        vec3 body = mix(shallow, tone * .82, smoothstep(.1, 4.2 + wob, d)); return mix(body, tone * vec3(.34, .5, .68), smoothstep(4.5, 20. + wob * 2., d));
      }
      // the slope of the surface: long swell, short waves and ripples (the fine ones fade out far away)
      vec2 slope(vec2 p, float far, float close){
        float t = time; vec2 g = vec2(0.);
        #ifdef OPEN
          vec2 a = vec2(.55, .31), b = vec2(-.28, .62), c = vec2(1.15, -.74);
          g += a * cos(dot(p, a) + t * .9) * .05 + b * cos(dot(p, b) - t * .8) * .045 + c * cos(dot(p, c) + t * 1.5) * .02;
        #endif
        #ifdef LITE
          return g * 1.5 + (vn(p * 1.35 + vec2(t * .22, -t * .16)) - .5) * .12;
        #endif
        float e = .08, k = 1. - far;
        vec2 q = p * 1.35 + vec2(t * .22, -t * .16), r = p * 3.7 - vec2(t * .35, t * .27);
        float n0 = vn(q), m0 = vn(r);
        g += vec2(vn(q + vec2(e, 0.)) - n0, vn(q + vec2(0., e)) - n0) / e * .085 * (1. - far * .6);
        g += vec2(vn(r + vec2(e, 0.)) - m0, vn(r + vec2(0., e)) - m0) / e * .05 * k;
        // v8.64 seen from a boat or the shore: small ripples that cross each other
        if (close > .01) { vec2 u = p * 13. + vec2(t * .9, -t * .5), v = p * 29. - vec2(t * .8, t * 1.2); float a0 = vn(u), b0 = vn(v); g += (vec2(vn(u + vec2(e * 2., 0.)) - a0, vn(u + vec2(0., e * 2.)) - a0) * .085 + vec2(vn(v + vec2(e * 2., 0.)) - b0, vn(v + vec2(0., e * 2.)) - b0) * .06) / e * close; }
        return g;
      }
      void main(){
        vec2 p = vW.xz; vec3 V = normalize(cameraPosition - vW); float D = distance(cameraPosition, vW), far = smoothstep(14., 70., D);
        float close = 1. - smoothstep(1.6, 7., D); vec2 g = slope(p, far, close);
        #ifdef RIVER
          g *= .55;
        #endif
        vec3 N = normalize(vec3(-g.x, 1., -g.y));
        // how deep it looks: bright turquoise over the sand, the sea's own colour, then a deeper blue
        vec3 body; float foam = 0.;
        #ifdef OPEN
          float d = edge(p);
          body = openBody(p, tone, d);
          #ifndef LITE
          // darker patches: weed and reef under the clear water
          body *= 1. - .2 * smoothstep(.52, .74, vn(p * .5 + 3.)) * (1. - smoothstep(6., 16., d)) * smoothstep(.6, 2., d);
          // the surf: three lines that run up the sand and fade, and the wet edge
          float a = time * .16, lace = vn(p * 4.2 + vec2(time * .12, 0.)) * .6 + vn(p * 9.) * .4;
          for (int i = 0; i < 3; i++) { float f = fract(a + float(i) / 3.), at = mix(1.9, -.12, f) + (vn(p * .8 + float(i) * 7.) - .5) * .5; foam += smoothstep(.2, .0, abs(d - at)) * smoothstep(0., .3, f) * smoothstep(1., .82, f) * smoothstep(.34, .62, lace + .16 * f); }
          foam += smoothstep(.16, .02, abs(d - .02 - .05 * sin(time * .9 + p.x + p.y))) * .75 * smoothstep(.25, .5, lace);
          foam *= 1. - far * .35;
          // a few whitecaps in the open
          foam += smoothstep(.83, .9, vn(p * .7 + vec2(time * .3, time * .1)) * .72 + vn(p * 3.1 - time * .2) * .28) * .5 * smoothstep(5., 12., d) * (1. - far);
          #else
          foam = smoothstep(.22, .04, abs(d - .06 - .12 * sin(time * .7 + p.x * .6 + p.y * .6))) * .8;
          #endif
        #elif defined(BAY)
          body = vTint * (.86 + .22 * vn(p * .9 + 2.));
          { float out1 = clamp(vLand - 1., 0., 1.); body = mix(body, openBody(p, openTone, edge(p)), smoothstep(0., .8, out1)); // out to the open sea
            float lace = vn(p * 4.2 + vec2(time * .12, 0.)) * .6 + vn(p * 9.) * .4, e = vLand + (vn(p * 1.7) - .5) * .22; // (vLand: 0 on a natural beach, 1 a tile out)
            for (int i = 0; i < 2; i++) { float f = fract(time * .15 + float(i) * .5), at = mix(.75, .04, f); foam += smoothstep(.1, .0, abs(e - at)) * smoothstep(0., .3, f) * smoothstep(1., .82, f) * smoothstep(.34, .62, lace + .16 * f); }
            foam += smoothstep(.12, .0, e) * .8 * smoothstep(.25, .5, lace); body = mix(body, vec3(.62, .82, .72), smoothstep(.45, .0, e) * .5); }
        #else
          body = tone * (.82 + .3 * vn(p * 1.6));
        #endif
        body *= dim; foam *= .35 + .65 * dim;
        // light in the water, the sky on its surface, the glitter of the sun
        float f = .025 + .975 * pow(1. - max(dot(N, V), 0.), 5.); f = min(f, .78);
        vec3 R = reflect(-V, N); R.y = abs(R.y);
        vec3 sky = mix(skyLow, skyHigh, smoothstep(.02, .6, R.y));
        float glint = pow(max(dot(R, sun), 0.), mix(mix(240., 520., close), 60., far)) * mix(mix(1.5, 1.15, close), .4, far);
        #ifdef LITE
          glint *= 1. - .8 * close; // (without the ripples the sun would be one white spot)
        #endif
        vec3 c = body * (.78 + .34 * max(dot(N, sun), 0.)) + body * max(g.x * .9 - g.y * .5, 0.) * .9;
        c = mix(c, sky, f) + vec3(1., .95, .84) * glint * calm;
        c = mix(c, vec3(.97, .99, 1.), clamp(foam, 0., .92));
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`});return r===`open`&&(S.open.value=o),Object.defineProperty(s,"color",{value:o,enumerable:!1}),p(s)}function w(e,t,n,r=1){let i=S,a=[i.skyLow.value.clone(),i.skyHigh.value.clone(),i.sun.value.clone()],o=i.calm.value;return i.skyLow.value.set(e),i.skyHigh.value.set(t),i.sun.value.copy(n).normalize(),i.calm.value=r,()=>{i.skyLow.value.copy(a[0]),i.skyHigh.value.copy(a[1]),i.sun.value.copy(a[2]),i.calm.value=o}}var T={dry:new a(`#ecdcb2`),mid:new a(`#dfc893`),wet:new a(`#b99c69`),under:new a(`#8fae96`)};function E(e){let n=[],r=[],i=[],o=new a,c=[[-.12,-.008],[.12,-.02],[.4,-.06],[.72,-.13],[.93,-.195],[1.06,-.235],[1.5,-.4]],l=(e,t,i,a,s)=>{let l=n.length/3;for(let[l,u]of c){let c=l<=1?s*l:s+(l-1)*2.2;n.push(e+i*c,u,t+a*c),l<.4?o.copy(T.dry):l<.8?o.copy(T.dry).lerp(T.mid,(l-.4)/.4):l<1?o.copy(T.mid).lerp(T.wet,(l-.7)/.25):o.copy(T.wet).lerp(T.under,Math.min(1,(l-1)*2)),r.push(o.r,o.g,o.b)}return l},u=(e,t)=>{for(let n=0;n<c.length-1;n++)i.push(e+n,e+n+1,t+n,t+n,e+n+1,t+n+1)},d=g,p=[{s:`n`,at:e=>[d-e,-d],n:[0,-1],off:e=>v(e+31),tile:e=>f-1-e},{s:`w`,at:e=>[-d,-d+e],n:[-1,0],off:(e,t)=>v(t-17),tile:e=>e},{s:`s`,at:e=>[-d+e,d],n:[0,1],off:e=>v(e+31),tile:e=>e},{s:`e`,at:e=>[d,d-e],n:[1,0],off:(e,t)=>v(t-17),tile:e=>f-1-e}];p.forEach((t,n)=>{let r=-1;for(let n=0;n<f;n++)if(!e(t.s,t.tile(n)))r=-1;else for(let e=r<0?0:1;e<=3;e++){let[i,a]=t.at(n+e/3),o=l(i,a,t.n[0],t.n[1],t.off(i,a));r>=0&&u(r,o),r=o}let i=p[(n+1)%4];if(!e(t.s,t.tile(f-1))||!e(i.s,i.tile(0)))return;let[a,o]=t.at(f),s=t.off(a,o),c=i.off(a,o);for(let e=1;e<=8;e++){let n=e/8*Math.PI/2,d=Math.cos(n),f=Math.sin(n),p=l(a,o,t.n[0]*d+i.n[0]*f,t.n[1]*d+i.n[1]*f,s*d*d+c*f*f);r>=0&&u(r,p),r=p}});let m=new s;return m.setAttribute(`position`,new t(n,3)),m.setAttribute(`color`,new t(r,3)),m.setIndex(i),m.computeVertexNormals(),m}export{S as a,x as i,E as n,w as o,C as r,_ as t};