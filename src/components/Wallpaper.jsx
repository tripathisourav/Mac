import { useEffect, useRef } from 'react'
import { reduced } from '../store'

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FRAG = `precision mediump float;
uniform float t;uniform vec2 r,m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.;a*=.5;}return v;}
void main(){
vec2 uv=gl_FragCoord.xy/r,p=uv*vec2(r.x/r.y,1.)+m*.03;
vec2 q=vec2(fbm(p*1.6+t*.04),fbm(p*1.6-t*.03+4.));
vec3 c=vec3(.039,.039,.059);
c=mix(c,vec3(.388,.4,.945),smoothstep(.35,.8,fbm(p+q))*.65);
c=mix(c,vec3(.545,.361,.965),smoothstep(.45,.85,fbm(p*1.3-q+2.))*.55);
c=mix(c,vec3(.078,.722,.651),smoothstep(.5,.85,fbm(p*.9+q.yx+7.))*.45);
c*=1.-.45*smoothstep(.35,.9,length(uv-.5));
c+=(h(gl_FragCoord.xy)-.5)*.04;
gl_FragColor=vec4(c,1.);}`

const Wallpaper = () => {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const gl = canvas.getContext('webgl')
    if (!gl) { canvas.style.display = 'none'; return }
    const prog = gl.createProgram()
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      gl.attachShader(prog, s)
    }
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.style.display = 'none'; return }
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const [t, r, m] = ['t', 'r', 'm'].map((k) => gl.getUniformLocation(prog, k))
    const target = [0, 0], cur = [0, 0]
    const still = reduced || window.innerWidth < 700
    let frame
    const draw = (ms) => {
      cur[0] += (target[0] - cur[0]) * 0.05
      cur[1] += (target[1] - cur[1]) * 0.05
      gl.uniform1f(t, ms / 1000)
      gl.uniform2f(m, cur[0], cur[1])
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!still) frame = requestAnimationFrame(draw)
    }
    // half resolution keeps the noise cheap on integrated GPUs
    const resize = () => {
      canvas.width = window.innerWidth / 2
      canvas.height = window.innerHeight / 2
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(r, canvas.width, canvas.height)
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }
    const move = (e) => { target[0] = e.clientX / window.innerWidth - 0.5; target[1] = 0.5 - e.clientY / window.innerHeight }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [])
  return <canvas className="wallpaper" ref={ref} aria-hidden="true" />
}

export default Wallpaper
