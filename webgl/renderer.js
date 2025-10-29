// --- SETUP ---
const canvas = document.getElementById('game');
const gl = canvas.getContext('webgl');
if (!gl) throw new Error('WebGL not supported');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
gl.viewport(0, 0, canvas.width, canvas.height);

// Compile shader
function compileShader(id, type) {
  const src = document.getElementById(id).textContent;
  const shader = gl.createShader(type);
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader));
  }
  return shader;
}

const vs = compileShader('vertex-shader', gl.VERTEX_SHADER);
const fs = compileShader('fragment-shader', gl.FRAGMENT_SHADER);

// Link program
const program = gl.createProgram();
gl.attachShader(program, vs);
gl.attachShader(program, fs);
gl.linkProgram(program);
if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
  throw new Error(gl.getProgramInfoLog(program));
}
gl.useProgram(program);

// Vertex data
const vertices = new Float32Array([
  0.0, 0.6,
 -0.6, -0.6,
  0.6, -0.6
]);
const buffer = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

const posLoc = gl.getAttribLocation(program, 'a_position');
gl.enableVertexAttribArray(posLoc);
gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

// Uniform for color
const colorLoc = gl.getUniformLocation(program, 'u_color');
let color = [1.0, 0.0, 0.2];

// --- EVENT-DRIVEN RENDER FUNCTION ---
function render() {
  gl.clearColor(0.1, 0.1, 0.1, 1.0);
  gl.clear(gl.COLOR_BUFFER_BIT);

  gl.uniform3fv(colorLoc, color);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

// Initial draw
render();

// --- EVENT LISTENERS ---
// 1. Redraw on window resize
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  gl.viewport(0, 0, canvas.width, canvas.height);
  render();
});

// 2. Redraw on button click
document.getElementById('rerender').addEventListener('click', () => {
  color = [Math.random(), Math.random(), Math.random()];
  render();
});
