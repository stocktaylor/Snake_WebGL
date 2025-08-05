
export class Renderer {
    constructor(canvas) {
        let gl = canvas.getContext('webgl');
        this.canvas = canvas;
        this.gl = gl;
        this.shader = undefined;
    }

    getContext() {
        return this.gl;
    }

    setToWindowDimensions() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }

    setShader(shader) {
        this.shader = shader;
    }

    render() {
        this.gl.activeTexture(this.gl.TEXTURE0);
        //this.gl.bindTexture(this.gl.TEXTURE_2D, textTexture);
        this.gl.clearColor(1, 1, 1, 1);
        this.gl.clear(this.gl.COLOR_BUFFER_BIT);
        this.gl.drawArrays(this.gl.TRIANGLES, 0, 6);
        //requestAnimationFrame(render);
    }

}