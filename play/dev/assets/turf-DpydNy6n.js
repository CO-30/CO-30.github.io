import{r as e,t}from"./finishLoad-C3o2lvLV.js";import{a as n,n as r,t as i}from"./grain-Br1NQPHD.js";import{c as a,i as o,n as s,o as c,t as l}from"./season-DbVVyCAi.js";var u=`${i}\n${c}`,d={grass:`
    #ifdef LITE
    diffuseColor.rgb *= mix(vec3(.88, .93, .83), vec3(1.08, 1.04, .98), vn(vTw.xz * .3 + 5.));
    #else
    float big = vn(vTw.xz * .16 + 5.) * .6 + vn(vTw.xz * .47) * .4, mid = vn(vTw.xz * 2.1 + 9.);
    float fine = mix(.5, vn(vTw.xz * vec2(11., 13.)) * .55 + vn(vTw.xz * vec2(47., 31.)) * .45, near);
    diffuseColor.rgb *= mix(vec3(.86, .92, .8), vec3(1.1, 1.05, .98), big) * (.94 + .12 * mid) * (.72 + .56 * fine);
    #endif`,sand:`
    #ifndef LITE
    float big = vn(vTw.xz * .5), fine = mix(.5, vn(vTw.xz * 19.) * .5 + vn(vTw.xz * 53.) * .5, near), rip = sin((vTw.x + vTw.z * .6 + vn(vTw.xz * 1.2) * 2.4) * 16.) * .5 + .5;
    diffuseColor.rgb *= (.93 + .14 * big) * (.9 + .2 * fine) * (1. - .05 * rip * near);
    #endif`,asphalt:`
    #ifndef LITE
    float big = vn(vTw.xz * .7), fine = mix(.5, vn(vTw.xz * 61.) * .6 + vn(vTw.xz * 23.) * .4, near);
    diffuseColor.rgb *= (.9 + .2 * big) * (.82 + .36 * fine);
    #endif`};function f(t){return t.onBeforeCompile=t=>{t.uniforms.grainT=r,a(t);let n=e(`wall`);n&&p(t,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vTw;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vTw = (modelMatrix * vec4(transformed, 1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vTw;\n${u}`).replace(`#include <color_fragment>`,`#include <color_fragment>
      { vec3 fn = normalize(cross(dFdx(vTw), dFdy(vTw))); float up = abs(fn.y), near = 1. - smoothstep(5., 26., length(vViewPosition));
        float wall = 1. - smoothstep(.15, .4, up), roof = smoothstep(.35, .5, up) * smoothstep(.97, .92, up) * smoothstep(.25, .5, vTw.y);
        diffuseColor.rgb *= 1. - wall * .26 * smoothstep(.34, .02, vTw.y);
        #ifndef LITE
        diffuseColor.rgb *= .95 + .1 * vn(vTw.xz * 1.7 + vTw.y * 2.3);
        // tiles: rows down the slope, each row half a tile along from the last
        float run = vTw.y / max(.05, sqrt(1. - up * up)) * 15., row = floor(run), fr = run - row, along = (abs(fn.x) > abs(fn.z) ? vTw.z : vTw.x) * 13. + mod(row, 2.) * .5, fa = fract(along);
        float edge = smoothstep(.26, .0, fr) * .34 + smoothstep(.1, .0, min(fa, 1. - fa)) * .16, tone = (h21(vec2(floor(along), row)) - .5) * .16;
        diffuseColor.rgb *= 1. - roof * mix(.05, edge - tone, near);
        #endif
      }${n?.color??``}
      { vec3 fn = normalize(cross(dFdx(vTw), dFdy(vTw))); ${o} }`)},t.customProgramCacheKey=()=>e(`wall`)?`facade2`:`facade`,n(t)}function p(e,n){e.uniforms.lampsOn=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 fc; attribute float fi; varying vec4 vFc; varying float vFi;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFc = fc; vFi = fi;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${n.head}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>\n${n.rough}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n${n.glow}`)}var m=`totalEmissiveRadiance += lampsOn * step(.34, fract(vFi * 53.9)) * vec3(.78, .56, .3) * (.6 + .4 * fract(vFi * 7.1));`,h={head:`varying vec4 vFc; varying float vFi; uniform float lampsOn;`,rough:``,glow:m};function g(t){return t.onBeforeCompile=t=>{let n=e(`glass`);n?(t.uniforms.grainT=r,a(t),p(t,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vTw;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vTw = (modelMatrix * vec4(transformed, 1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vTw;\n${u}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${n.color}`)):p(t,h)},t.customProgramCacheKey=()=>e(`glass`)?`glazing`:`glass`,n(t)}var _={noise:u,main:`
  #ifndef LITE
  { float nearL = 1. - smoothstep(5., 30., length(vViewPosition)); vec3 q = vLp; vec2 a = q.xy * 1. + q.z * .7, b = q.zy + q.x * .6;
    float f = vn(a * 23.) * .5 + vn(b * 31.) * .5, g = vn(a * 61. + 3.) * .5 + vn(b * 53.) * .5;
    float k = mix(.5, f * .6 + g * .4, nearL); diffuseColor.rgb *= mix(.62, 1.42, smoothstep(.18, .82, k)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.16, 1.06, .72), smoothstep(.55, .9, g) * nearL * .6); }
  #endif`};function v(e){return e.onBeforeCompile=e=>{e.uniforms.grainT=r,a(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLp;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vLp = (modelMatrix * vec4(transformed, 1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vLp;\n${u}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${_.main}\n${s(`h21(floor(vLp.xz * .8))`,`normalize(cross(dFdx(vLp), dFdy(vLp))).y`,`vLp.xz`)}`)},e.customProgramCacheKey=()=>`foliage`,n(e)}function y(e,t,i){return e.onBeforeCompile=e=>{e.uniforms.grainT=r,a(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vTw;\n${i?.vertexPars??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${i?.bend??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>\nvec4 tfP = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\n tfP = instanceMatrix * tfP;\n#endif\nvTw = (modelMatrix * tfP).xyz;\n${i?.vertex??``}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vTw;\n${u}\n${i?.pars??``}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n{ float near = 1. - smoothstep(6., 34., length(vViewPosition)); ${d[t]}\n${l[t]}\n${i?.main??``}\n}`),t===`asphalt`&&(e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .22, sea4.w * .85);`))},e.customProgramCacheKey=()=>`turf-${t}-${i?`${i.main?.length??0}-${i.vertexPars?.length??0}`:``}`,n(e)}export{g as a,v as i,m as n,y as o,f as r,_ as t};