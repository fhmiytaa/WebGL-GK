var gl,
    shaderProgram;

window.onload = function() {
    initGL();
    createShader();
    createVertex();
    draw();
};

function initGL() {
    var canvas = document.getElementById("canvas");
    gl = canvas.getContext("webgl");
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(1, 1, 1, 1);
}

function createShader() {
    var vs = `
        attribute vec4 coords;
        attribute float pointSize;
        void main(void) {
            gl_Position = coords;
            gl_PointSize = pointSize;
        }
    `;

    var fs = `
        precision mediump float;
        uniform vec4 color;
        void main(void) {
            gl_FragColor = color;
        }
    `;

    var vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader, vs);
    gl.compileShader(vertexShader);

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
    var coords = gl.getAttribLocation(shaderProgram, "coords");
    gl.vertexAttrib3f(coords, 0.0, 0.0, 0.0); // Titik di tengah

    var pointSize = gl.getAttribLocation(shaderProgram, "pointSize");
    gl.vertexAttrib1f(pointSize, 100);

    var color = gl.getUniformLocation(shaderProgram, "color");
    gl.uniform4f(color, 1, 0, 1, 1); // Merah
}

function draw() {
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, 1);
}