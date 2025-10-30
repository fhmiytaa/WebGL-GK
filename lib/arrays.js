var gl, shaderProgram;

initGL();
createShader();
createVertex();
draw();

function initGL() {
  var canvas = document.getElementById("canvas");
  gl = canvas.getContext("webgl");
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.clearColor(1, 1, 1, 1); // putih
}

function createShader() {
  // Vertex shader
  var vs = `
    attribute vec4 coords;
    void main(void) {
      gl_Position = coords;
    }
  `;
  var vertexShader = gl.createShader(gl.VERTEX_SHADER);
  gl.shaderSource(vertexShader, vs);
  gl.compileShader(vertexShader);

  // Fragment shader
  var fs = `
    precision mediump float;
    uniform vec4 color;
    void main(void) {
      gl_FragColor = color;
    }
  `;
  var fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(fragmentShader, fs);
  gl.compileShader(fragmentShader);

  shaderProgram = gl.createProgram();
  gl.attachShader(shaderProgram, vertexShader);
  gl.attachShader(shaderProgram, fragmentShader);
  gl.linkProgram(shaderProgram);
  gl.useProgram(shaderProgram);
}

function createVertex() {
  // Dua bentuk V (terpisah)
  var vertexes = new Float32Array([
    // V pertama
    -0.7,  0.5, 0.0,
    -0.5, -0.5, 0.0,
    -0.3,  0.5, 0.0,

    // V kedua
     0.3, -0.5, 0.0,
     0.5,  0.5, 0.0,
     0.7, -0.5, 0.0
  ]);

  var buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertexes, gl.STATIC_DRAW);

  var coords = gl.getAttribLocation(shaderProgram, "coords");
  gl.vertexAttribPointer(coords, 3, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(coords);

  var color = gl.getUniformLocation(shaderProgram, "color");
  gl.uniform4f(color, 0, 0, 0, 1); // hitam
}

function draw() {
  gl.clear(gl.COLOR_BUFFER_BIT);

  // Gambar V pertama (3 titik)
  gl.drawArrays(gl.LINE_STRIP, 0, 3);

  // Gambar V kedua (3 titik berikutnya)
  gl.drawArrays(gl.LINE_STRIP, 3, 3);
}