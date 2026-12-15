import{f as Me}from"./page-CujO9A76.js";import{S as ce,B as we,M as se,a as le,P as ge,b as S,I as ye,O as De,c as Ue,d as be,e as ue,V as W,G as ze,f as Se,g as Ie,h as Ae,W as Pe,N as Re,i as ie,j as Be,k as Le,D as Ge,l as Fe,m as Te,n as We,o as Ce,p as oe,H as ne}from"./meshopt_decoder-Dyxa4PHB.js";import{h as ae,F as Oe}from"./highlight-bloom-NaR2A76q.js";class ke extends ce{constructor(){super();const i=new we;i.deleteAttribute("uv");const s=new se({side:le}),h=new se,l=new ge(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const a=new S(i,s);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const n=new ye(i,h,6),t=new De;t.position.set(-10.906,2.009,1.846),t.rotation.set(0,-.195,0),t.scale.set(2.328,7.905,4.651),t.updateMatrix(),n.setMatrixAt(0,t.matrix),t.position.set(-5.607,-.754,-.758),t.rotation.set(0,.994,0),t.scale.set(1.97,1.534,3.955),t.updateMatrix(),n.setMatrixAt(1,t.matrix),t.position.set(6.167,.857,7.803),t.rotation.set(0,.561,0),t.scale.set(3.927,6.285,3.687),t.updateMatrix(),n.setMatrixAt(2,t.matrix),t.position.set(-2.017,.018,6.124),t.rotation.set(0,.333,0),t.scale.set(2.002,4.566,2.064),t.updateMatrix(),n.setMatrixAt(3,t.matrix),t.position.set(2.291,-.756,-2.621),t.rotation.set(0,-.286,0),t.scale.set(1.546,1.552,1.496),t.updateMatrix(),n.setMatrixAt(4,t.matrix),t.position.set(-2.193,-.369,-5.547),t.rotation.set(0,.516,0),t.scale.set(3.875,3.487,2.986),t.updateMatrix(),n.setMatrixAt(5,t.matrix),this.add(n);const w=new S(i,R(50));w.position.set(-16.116,14.37,8.208),w.scale.set(.1,2.428,2.739),this.add(w);const g=new S(i,R(50));g.position.set(-16.109,18.021,-8.207),g.scale.set(.1,2.425,2.751),this.add(g);const r=new S(i,R(17));r.position.set(14.904,12.198,-1.832),r.scale.set(.15,4.265,6.331),this.add(r);const p=new S(i,R(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const y=new S(i,R(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);const v=new S(i,R(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){const i=new Set;this.traverse(s=>{s.isMesh&&(i.add(s.geometry),i.add(s.material))});for(const s of i)s.dispose()}}function R(o){return new Ue({color:0,emissive:16777215,emissiveIntensity:o})}const He={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`},Ve={name:"VerticalBlurShader",uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

			gl_FragColor = sum;

		}`},{clamp:F,degToRad:_e}=ue,T=matchMedia("(prefers-reduced-motion: reduce)");function Ee(o,i,s){const h=new ke,l=new Ce(o),a=l.fromScene(h,.035,.1,100,{size:128});h.dispose(),l.dispose(),i.environment=a.texture;const n=new oe(16773081,s?1.75:2.2);n.position.set(-3,5,4);const t=new oe(s?16766603:12638975,s?1.45:2.6);t.position.set(3,3,-4);const w=s?new ne(16775652,16757848,.48):new ne(16775935,12963811,.6);return i.add(n,t,w),s&&(i.environmentIntensity=.47),a}function Ye(o){o.traverse(i=>{if(!i.isMesh)return;const s=i.material;s.aoMapIntensity=1.08,s.name==="wood_side"&&s.color.setRGB(1.25,.95,.78),s.name==="wood_tei"&&s.color.setRGB(1,.93,.74),s.name==="grass_plant"&&s.color.setRGB(.64,.76,.48),s.emissiveMap&&(s.color.setRGB(.58,1,.45),s.emissive.setRGB(.64,1.65,.2))})}function je(o,i,s){const l=new ie(256,256),a=new ie(256,256,{depthBuffer:!1}),n=new Be(-1.7,1.7,1.7,-1.7,.1,.86);n.position.y=s-.1,n.rotation.x=Math.PI/2;const t=new Le({side:Ge});i.overrideMaterial=t,o.setRenderTarget(l),o.render(i,n),i.overrideMaterial=null,t.dispose();const w=new Oe;for(const[r,p,y,v]of[[He,"h",l,a],[Ve,"v",a,l]])w.material=new Fe({...r,uniforms:{tDiffuse:{value:y.texture},[p]:{value:2/256}}}),o.setRenderTarget(v),w.render(o),w.material.dispose();o.setRenderTarget(null),w.dispose(),a.dispose();const g=new S(new Te(3.4,3.4),new We({color:0,transparent:!0,opacity:.8,alphaMap:l.texture,side:le,depthWrite:!1}));return g.rotation.x=Math.PI/2,g.position.y=s-.002,g.renderOrder=-1,i.add(g),l}function Xe(o){const i=[];return o.updateMatrixWorld(!0),o.traverse(s=>{if(!s.isMesh)return;const h=s.geometry.attributes.position,l=Math.ceil(h.count/2400);for(let a=0;a<h.count;a+=l)i.push(new W().fromBufferAttribute(h,a).applyMatrix4(s.matrixWorld))}),i}function re(o){const i=new Set;o.traverse(s=>{if(s.isMesh){i.add(s.geometry),i.add(s.material);for(const h of Object.values(s.material))h?.isTexture&&i.add(h)}});for(const s of i)s.image?.close?.(),s.dispose()}function Qe(o,i,{onReady:s,onFailure:h,preview:l=!1}={}){const a=new ce,n=new be(25,1,.1,20),t=i.id==="wheelbarrow",[w,g]=i.angles.map(_e),r=[0,g,1],p=r.slice(),y=new W,v=new Map,I=new AbortController,A=(e,c,u)=>e.addEventListener(c,u,{signal:I.signal});let M,x,_,E,C,B,G=0,Y=0,z=o.clientWidth,U=o.clientHeight,j=!1,O=!0,X=!1,k=0;function fe(e,c,u){n.position.setFromSphericalCoords(t?2.55:6,Math.PI/2-c,e),n.lookAt(0,0,0),n.updateMatrixWorld();let d=1/0,m=-1/0,f=1/0,b=-1/0;for(const xe of C){y.copy(xe).applyMatrix4(n.matrixWorldInverse);const ee=-y.x/y.z,te=-y.y/y.z;d=Math.min(d,ee),m=Math.max(m,ee),f=Math.min(f,te),b=Math.max(b,te)}const H=z/U,Z=l?0:Math.min(178/U,.3),$=Math.max((m-d)/H,(b-f)/(1-Z))/2;k||=$;const V=Math.max(k,$*.94)/((l?.88:t?.86:.81)*u);n.fov=ue.radToDeg(2*Math.atan(V)),n.setViewOffset(2*H,2,(m+d)/(2*V),-(b+f)/(2*V)+Z*.34,2*H,2)}function D(){C&&O&&!document.hidden&&z&&U&&!G&&!I.signal.aborted&&(G=requestAnimationFrame(de))}function de(e){if(G=0,!O||!z||!U)return;const c=F(e-Y,1,45);Y=e;const u=X&&!v.size;u&&(r[0]+=c*38e-5);const d=T.matches?1:1-Math.exp(-c*(v.size?.03:.013));let m=!1;for(let f=0;f<p.length;f++){const b=r[f]-p[f];Math.abs(b)<15e-5?p[f]=r[f]:(p[f]+=b*d,m=!0)}fe(...p),B?B.draw(a,n):M.render(a,n),j||(j=!0,o.classList.add("ready"),s?.()),(u||m)&&D()}const q=new ResizeObserver(([e])=>{z=e.contentRect.width,U=e.contentRect.height,k=0,z&&U&&M?.setSize(z,U,!1),D()}),K=new IntersectionObserver(([e])=>{O=e.isIntersecting,D()});q.observe(o),K.observe(o),A(document,"visibilitychange",D);function N(){r[0]=Math.round(p[0]/(2*Math.PI))*2*Math.PI,r[1]=g,r[2]=1,D()}function P(e){r[2]=F(r[2]*e,.62,3.5),D()}function ve(e){X=e,D()}function me(e,c,u){l&&(r[0]=T.matches?0:.35*u+.15*e,r[1]=g+(T.matches?0:.055*u-.08*c),D())}function L(e,c){r[0]+=e,r[1]=F(r[1]+c,.025,1.52),D()}function he(){x.tabIndex=0,x.style.touchAction="none",x.setAttribute("aria-label",i.title+(Me?". Faites glisser ou utilisez les flèches pour pivoter. Pincez ou utilisez + et − pour zoomer. Touche Début pour réinitialiser.":". Drag or use arrow keys to rotate. Pinch, scroll or press plus and minus to zoom. Press Home to reset.")),A(x,"pointerdown",e=>{e.button!==0||v.size>=2||(x.setPointerCapture(e.pointerId),v.set(e.pointerId,e))}),A(x,"pointermove",e=>{const c=v.get(e.pointerId);if(c)if(v.set(e.pointerId,e),v.size===1)L((c.clientX-e.clientX)*5/Math.min(z,U),(e.clientY-c.clientY)*2.5/U);else{const u=[...v.values()].find(m=>m!==e),d=m=>Math.max(1,Math.hypot(u.clientX-m.clientX,u.clientY-m.clientY));P(d(e)/d(c))}}),A(x,"lostpointercapture",e=>{v.delete(e.pointerId),D()}),A(x,"wheel",e=>{e.preventDefault(),P(Math.exp(-F(e.deltaY*(e.deltaMode?16:1),-120,120)*.0018))}),A(x,"keydown",e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const c={ArrowLeft:()=>L(-.16,0),ArrowRight:()=>L(.16,0),ArrowUp:()=>L(0,.12),ArrowDown:()=>L(0,-.12),"+":()=>P(1.2),"=":()=>P(1.2),"-":()=>P(1/1.2),Home:N}[e.key];c&&(e.preventDefault(),c())})}function Q(){I.signal.aborted||(I.abort(),cancelAnimationFrame(G),q.disconnect(),K.disconnect(),re(a),E?.dispose(),_?.dispose(),B?.dispose(),M?.dispose(),M?.forceContextLoss(),x?.remove(),o.classList.remove("ready"))}function J(e){I.signal.aborted||(Q(),h?.(e))}async function pe(){const e=await fetch(i.model,{signal:I.signal});if(!e.ok)throw Error("Model unavailable ("+e.status+")");const c=new ze().setMeshoptDecoder(Se),{scene:u}=await c.parseAsync(await e.arrayBuffer(),"");if(I.signal.aborted)return re(u);const d=new Ie;d.add(u),a.add(d);const m=new Ae().setFromObject(u,!0),f=m.getSize(new W);u.position.sub(m.getCenter(new W));const b=2/Math.max(f.x,f.y,f.z);d.scale.setScalar(b),d.rotation.y=-w,C=Xe(d),t&&Ye(d),M=new Pe({alpha:!0,antialias:!0,powerPreference:"low-power"}),M.setPixelRatio(Math.min(devicePixelRatio,l?1.5:2)),M.setSize(z,U,!1),M.toneMapping=Re,x=M.domElement,l?x.setAttribute("aria-hidden","true"):he(),A(x,"webglcontextlost",J),o.append(x),_=je(M,a,-f.y*b/2),E=Ee(M,a,t),t&&(B=ae(M)),i.id==="phone"&&(B=ae(M,{threshold:.59,strength:.24,halo:.34})),T.matches||(p[0]=r[0]-.14,p[2]=.96),D()}return pe().catch(J),{dispose:Q,reset:N,zoom:P,spin:ve,parallax:me}}export{Qe as mountProduct};
