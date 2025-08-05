export class ShaderProgram {
    constructor(gl, vsSource, fsSource) {
        let vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
        let fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);

        let program = createProgram(gl, vs, fs);

        this.aspect = 1;

        this.gl = gl
        this.posLoc = gl.getAttribLocation(program, "a_position");
        this.aspectLoc = gl.getUniformLocation(program, "uAspect");
        this.texLoc = gl.getUniformLocation(program, "u_textTexture");
        this.aPosition = gl.getAttribLocation(program, "aPosition");
        this.uColor = gl.getUniformLocation(program, "uColor");
        this.uOffset = gl.getUniformLocation(program, "uOffset");
        // this.position = gl.getAttribLocation(program, 'position')
        // this.normal = gl.getAttribLocation(program, 'normal')
        // this.uv = gl.getAttribLocation(program, 'uv')
        // this.model = gl.getUniformLocation(program, 'model')
        // this.view = gl.getUniformLocation(program, 'view')
        // this.projection = gl.getUniformLocation(program, 'projection')
        // this.ambientLight = gl.getUniformLocation(program, 'ambientLight')
        // this.lightDirection = gl.getUniformLocation(program, 'lightDirection')
        // this.diffuse = gl.getUniformLocation(program, 'diffuse')
        this.vs = vs
        this.fs = fs
        this.program = program
    }

    setAspect(x, y) {
        this.aspect = y/x;
    }

    getProgram() {
        return this.program;
    }

    clearCanvas() {
        this.gl.clearColor(1, 1, 1, 1);
        this.gl.clear(this.gl.COLOR_BUFFER_BIT);
    }
}

function createShader(gl, type, source) {
    let shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader compile error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        throw new Error('Shader compile error');
    }
    return shader;
}

function createProgram(gl, vs, fs) {
    if (!vs || !fs) throw new Error('One or both of the Shaders provided are not valid');
    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error("Program link error:", gl.getProgramInfoLog(program));
        throw new Error('Program link error');
    }
    return program;
}