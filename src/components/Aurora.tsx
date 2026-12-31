import { useEffect, useRef } from "react";
import { motionOK } from "../lib/motion";

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

const FRAGMENT = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uShift; uniform vec2 uMouse;
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  vec2 p=vec2(uv.x*uRes.x/uRes.y,uv.y);
  float t=uTime*.07+uShift*2.;
  p+=(uMouse-.5)*.18;
  vec2 q=vec2(noise(p*1.3+t),noise(p*1.3-t+4.7));
  float n=noise(p*vec2(1.1,.7)+q*1.9+vec2(t*.6,-t));
  float veil=smoothstep(.15,.85,noise(vec2(p.x*1.6+q.x*1.4+t,p.y*.45+q.y)));
  vec3 black=vec3(.02,.031,.024), forest=vec3(.02,.2,.106), green=vec3(.063,.62,.29), acid=vec3(.72,1.,.33);
  vec3 c=mix(black,forest,smoothstep(.2,.55,n));
  c=mix(c,green,veil*smoothstep(.38,.8,n+uv.y*.2)*.95);
  c=mix(c,acid,smoothstep(.62,.98,q.x*.75+uv.y*.35)*veil*.85);
  c=mix(c,black,smoothstep(.5,.95,q.y*.8+(1.-uv.y)*.35)*.75);
  gl_FragColor=vec4(c,1.);
}`;

interface Props {
	/* Scroll progress of the parent scene: moves the lights as the page advances */
	progress?: { current: number };
}

export const Aurora = ({ progress }: Props) => {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
		if (!canvas || !gl) return; /* The CSS gradient behind the canvas stays as fallback */

		const program = gl.createProgram();
		for (const [type, source] of [
			[gl.VERTEX_SHADER, VERTEX],
			[gl.FRAGMENT_SHADER, FRAGMENT],
		] as const) {
			const shader = gl.createShader(type);
			if (!shader) return;
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			gl.attachShader(program, shader);
		}
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
		gl.useProgram(program);
		gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
		const position = gl.getAttribLocation(program, "p");
		gl.enableVertexAttribArray(position);
		gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

		const uniform = (name: string) => gl.getUniformLocation(program, name);
		const [res, time, shift, mouse] = ["uRes", "uTime", "uShift", "uMouse"].map(uniform);
		const target = { x: 0.5, y: 0.5 };
		const eased = { x: 0.5, y: 0.5 };
		let frame = 0;
		let visible = false;

		const draw = (now: number) => {
			eased.x += (target.x - eased.x) * 0.04;
			eased.y += (target.y - eased.y) * 0.04;
			gl.uniform2f(res, canvas.width, canvas.height);
			gl.uniform1f(time, now / 1000 + 20);
			gl.uniform1f(shift, progress?.current ?? 0);
			gl.uniform2f(mouse, eased.x, 1 - eased.y);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
			if (motionOK && visible) frame = requestAnimationFrame(draw);
		};
		/* The image is soft, so half resolution is indistinguishable and four times cheaper */
		const resize = () => {
			canvas.width = Math.max(1, Math.round(canvas.clientWidth / 2));
			canvas.height = Math.max(1, Math.round(canvas.clientHeight / 2));
			gl.viewport(0, 0, canvas.width, canvas.height);
			cancelAnimationFrame(frame);
			draw(performance.now());
		};
		const onMove = (e: PointerEvent) => {
			target.x = e.clientX / innerWidth;
			target.y = e.clientY / innerHeight;
		};
		const sizes = new ResizeObserver(resize);
		const views = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			cancelAnimationFrame(frame);
			if (visible) draw(performance.now());
		});
		sizes.observe(canvas);
		views.observe(canvas);
		window.addEventListener("pointermove", onMove, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			visible = false;
			sizes.disconnect();
			views.disconnect();
			window.removeEventListener("pointermove", onMove);
		};
	}, [progress]);

	return (
		<div className="aurora" aria-hidden="true">
			<canvas ref={ref} />
		</div>
	);
};
