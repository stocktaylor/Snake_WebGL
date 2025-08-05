import { shapes } from "./shapes.js";

export class roundedSquare {
    constructor(shader, size = 0.2, position = [0.0, 0.0], color = [1.0, 0.4, 0.4, 1.0]) {
        this.shape = new shapes(shader, size, position, color);
        this.shader = shader;
        this.size = size;
        this.position = position;
        this.color = color;
        this.verts = [];
        this.aspect = shader.aspect;
        this.applyAspect = true;

        this.shapes = [];

        this.eSize = this.size/8;
        this.oSize = this.size - this.eSize;

        this.squareNoCorners();
        //this.makeCorners(shader, size, position, color);
        this.drawCorners = true;
    }

    disableCorners() {
        this.drawCorners = false;
    }

    enableCorners() {
        this.drawCorners = true;
    }

    makeCorners() {

        for(let i = 0; i < 4; i++) {
            const inShape = new shapes(this.shader);
            inShape.circle(this.eSize);
            let multArr = this.multiplyArr(i);
            let x = this.shape.xO + (this.oSize * multArr[0]);
            let y = this.position[1] + (this.oSize * multArr[1]);
            //inShape.setPosOffset((this.position[0] - (this.position[0] * this.aspect)));
            inShape.setPosition(x, y);
            inShape.color = this.color;
            this.shapes.push(inShape);
        }
    }

    multiplyArr(num) {
        switch(num) {
            case 0:
                return [-1, -1];
            case 1: 
                return [-1, 1];
            case 2: 
                return [1, -1];
            case 3:
                return [1, 1]
        }

    }

    squareNoCorners() {
        this.verts = new Float32Array([
            -this.oSize, -this.oSize,
            this.oSize, -this.oSize,
            this.oSize, this.oSize,
            -this.oSize, -this.oSize,
            this.oSize, this.oSize,
            -this.oSize, this.oSize,
            -this.size, -this.oSize,
            -this.size, this.oSize,
            -this.oSize, -this.oSize,
            -this.oSize, -this.oSize,
            -this.oSize, this.oSize,
            -this.size, this.oSize,
            -this.oSize, this.oSize,
            this.oSize, this.size,
            this.oSize, this.oSize,
            -this.oSize, this.oSize,
            -this.oSize, this.size,
            this.oSize, this.size,
            this.oSize, this.oSize,
            this.size, -this.oSize,
            this.oSize, -this.oSize,
            this.oSize, this.oSize,
            this.size, -this.oSize,
            this.size, this.oSize,
            this.oSize, -this.oSize,
            -this.oSize, -this.size,
            -this.oSize, -this.oSize,
            this.oSize, -this.oSize,
            -this.oSize, -this.size,
            this.oSize, -this.size
        ]);
        this.mode = this.shader.gl.TRIANGLES;

    }

    setColorHex(hex) {
        this.shape.setColorHex(hex);
        this.color = this.shape.color;
    }

    setPosition(x, y) {
        this.shape.setPosition(x, y);
    }

    print() {
        console.log(this.uL);
    }

    drawShape() {
        let verts = new Float32Array(this.verts.length);
        if(this.applyAspect) {
            for(let i = 0; i < this.verts.length; i++) {
                if(!(i % 2)) {
                    verts[i] = this.verts[i] * this.aspect;
                } else {
                    verts[i] = this.verts[i];
                }
            }
            //this.position[0] = this.position[0] * this.aspect;
        }
        let gl = this.shader.gl;
        gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
        gl.uniform2f(this.shader.uOffset, this.position[0], this.position[1]);
        gl.uniform4f(this.shader.uColor, this.color[0], this.color[1], this.color[2], this.color[3]);
        gl.drawArrays(this.mode, 0, this.verts.length / 2);
        this.makeCorners();
        if(this.drawCorners) {
            for(let i = 0; i < this.shapes.length; i++) {
                this.shapes[i].drawShape();
            }
        }
        
    }
}