import{b as p,j as x,u as y,F as h,v as w,i as m,w as _,U as b,L as S,l as f,x as T,y as F}from"./meshopt_decoder-Dyxa4PHB.js";const U=new x(-1,1,1,-1,0,1);class C extends y{constructor(){super(),this.setAttribute("position",new h([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new h([0,2,0,0,2,0],2))}}const M=new C;class D{constructor(o){this._mesh=new p(M,o)}dispose(){this._mesh.geometry.dispose()}render(o){o.render(this._mesh,U)}get material(){return this._mesh.material}set material(o){this._mesh.material=o}}const n={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new w(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};function A(e,{threshold:o=.42,strength:v=.18,halo:c=.56}={}){const a=new m(1,1,{samples:4,type:e.extensions.has("EXT_color_buffer_float")?_:b}),s=new m(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:S}),i=new f({...n,uniforms:T.clone(n.uniforms)});i.uniforms.tDiffuse.value=a.texture,i.uniforms.luminosityThreshold.value=o,i.uniforms.smoothWidth.value=.4;const u=new f({uniforms:{model:{value:a.texture},highlights:{value:s.texture},intensity:{value:v},glowAlpha:{value:c}},vertexShader:n.vertexShader,fragmentShader:`
      uniform sampler2D model, highlights;
      uniform float intensity, glowAlpha;
      varying vec2 vUv;
      void main() {
        vec4 pixel = texture2D(model, vUv);
        vec3 bloom = mix(textureLod(highlights, vUv, 2.6).rgb, textureLod(highlights, vUv, 4.1).rgb, .55);
        gl_FragColor = vec4(pixel.rgb / max(pixel.a, .0001) + intensity * bloom, pixel.a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb *= pixel.a;
        float halo = glowAlpha * bloom.r * (1. - pixel.a);
        gl_FragColor += vec4(vec3(1., .91, .27) * halo, halo);
      }`}),l=new D,t=new F;return{draw(r,g){e.getDrawingBufferSize(t);const d=Math.min(1,Math.sqrt(23e5/(t.x*t.y)));t.multiplyScalar(d).ceil(),a.setSize(t.x,t.y),s.setSize(Math.ceil(t.x/2),Math.ceil(t.y/2)),e.setRenderTarget(a),e.render(r,g),e.setRenderTarget(s),l.material=i,l.render(e),e.setRenderTarget(null),l.material=u,l.render(e)},dispose(){for(const r of[a,s,i,u,l])r.dispose()}}}export{D as F,A as h};
