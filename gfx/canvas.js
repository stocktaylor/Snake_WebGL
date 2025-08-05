
export class canvasContainer {
    constructor() {
        this.canvas = document.getElementById("glcanvas");
    }

    setHeight(height) {
        this.canvas.height = height;
    }

    setWidth(width) {
        this.canvas.width = width;
    }

    getWidth() {
        return this.canvas.width
    }

    getHeight() {
        return this.canvas.height;
    }

}