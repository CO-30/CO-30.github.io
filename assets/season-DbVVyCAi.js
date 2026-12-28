import{m as e}from"./three.core-BaclCxXX.js";var t={sea:{value:{x:0,y:0,z:0,w:0}},snow:{value:0},snowC:{value:new e(.86,.9,.96)}},n=e=>{e.uniforms.sea4=t.sea,e.uniforms.snowK=t.snow,e.uniforms.snowC=t.snowC,e.uniforms.leafCut=r},r={value:0},i=`uniform vec4 sea4; uniform float snowK; uniform vec3 snowC; uniform float leafCut;`,a=`dot(diffuseColor.rgb, vec3(.3, .59, .11))`,o=(e,t,n=`1.`)=>`if (snowK > .001) { float sn = snowK * ${n} * ${t} * smoothstep(.02, .42, snowK * 1.25 - .42 + vn(${e} * .9) * .34 + vn(${e} * 4.3 + 2.) * .2); diffuseColor.rgb = mix(diffuseColor.rgb, snowC * (.94 + .08 * vn(${e} * 13.)), clamp(sn, 0., .97)); }`,s={grass:`
    { float l = ${a}, gr = smoothstep(.02, .3, (diffuseColor.g - max(diffuseColor.r, diffuseColor.b)) / max(diffuseColor.g, .001)), pa = vn(vTw.xz * .21 + 31.);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 1.16, .8), sea4.x * gr);
      diffuseColor.rgb = mix(diffuseColor.rgb, l * mix(vec3(1.7, 1.12, .36), vec3(1.42, 1.18, .5), pa), sea4.y * gr * .5);
      diffuseColor.rgb = mix(diffuseColor.rgb, l * vec3(1.42, 1.16, .74), sea4.z * gr * .78);
      #ifndef LITE
      if (sea4.x > .01) { vec2 c = floor(vTw.xz * 7.); float r = h21(c), d = length(fract(vTw.xz * 7.) - .5 - (vec2(h21(c + 5.), h21(c + 11.)) - .5) * .5); float on = step(.9, r * (.6 + .5 * vn(vTw.xz * .33))) * smoothstep(.24, .12, d) * near * gr; diffuseColor.rgb = mix(diffuseColor.rgb, h21(c + 3.) > .55 ? vec3(.95, .8, .16) : h21(c + 3.) > .25 ? vec3(.93, .5, .62) : vec3(.93), on * sea4.x); }
      #endif
      diffuseColor.rgb *= 1. - sea4.w * .22; }
    ${o(`vTw.xz`,`smoothstep(.22, .6, abs(normalize(cross(dFdx(vTw), dFdy(vTw))).y))`)}`,sand:`diffuseColor.rgb *= 1. - sea4.w * .28; ${o(`vTw.xz`,`smoothstep(.5, .9, abs(normalize(cross(dFdx(vTw), dFdy(vTw))).y))`,`.8`)}`,asphalt:`diffuseColor.rgb *= 1. - sea4.w * .42;`},c=`if (snowK > .001 && vRp.y > .029) { float edge = smoothstep(.3, .06, d), tr = .5 + .5 * sin(d * 58.); diffuseColor.rgb = mix(diffuseColor.rgb, snowC, snowK * clamp(edge * (.55 + .5 * vn(vTw.xz * 5.)) + .2 * smoothstep(.5, .8, vn(vTw.xz * 2.3)) * (.5 + .5 * tr), 0., .95)); }`,l=`${o(`vTw.xz`,`smoothstep(.3, .62, fn.y) * max(step(.09, vTw.y), step(max(diffuseColor.r, diffuseColor.b) * 1.12, diffuseColor.g))`)} diffuseColor.rgb *= 1. - sea4.w * .1;`,u=(e,t,n)=>`
    if (leafCut > 0. && smoothstep(leafCut, leafCut + .28, vViewPosition.z) < fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * .98 + .01) discard;
  { float l = ${a}, gr = smoothstep(.1, .42, (diffuseColor.g - max(diffuseColor.r, diffuseColor.b)) / max(diffuseColor.g, .001)), k1 = ${e};
    #ifdef EVER
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.92, .93, .95), sea4.z * gr);
    #else
    vec3 tu = k1 < .34 ? vec3(2.5, 1.42, .2) : k1 < .68 ? vec3(2.6, .92, .16) : vec3(2.3, .5, .2);
    diffuseColor.rgb = mix(diffuseColor.rgb, l * tu, sea4.y * gr * smoothstep(-.12, .3, sea4.y - k1 * .3));
    diffuseColor.rgb = mix(diffuseColor.rgb, k1 > .74 ? vec3(l * 1.5) * vec3(1.9, 1.16, 1.42) + vec3(.1, .03, .06) : diffuseColor.rgb * vec3(1.14, 1.16, .78), sea4.x * gr);
    diffuseColor.rgb = mix(diffuseColor.rgb, l * vec3(1.5, 1.12, .82), sea4.z * gr * .84);
    #endif
    diffuseColor.rgb *= 1. - sea4.w * .14;
    if (snowK > .001) diffuseColor.rgb = mix(diffuseColor.rgb, snowC, clamp(snowK * smoothstep(.12, .75, ${t} + (vn(${n} * 9.) - .5) * .5) * .92, 0., .94)); }`;export{t as a,n as c,l as i,u as n,i as o,c as r,r as s,s as t};