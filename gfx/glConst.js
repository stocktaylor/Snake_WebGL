export const sh = {
    vert: {
        default: `
            attribute vec2 aPosition;
            uniform vec2 uResolution;
            void main() {
                vec2 zeroToOne = aPosition / uResolution;
                vec2 clipSpace = zeroToOne * 2.0 - 1.0;
                gl_Position = vec4(clipSpace * vec2(1, -1), 0, 1);
            }
        `

    },
    frag: {
        default: ` 
            precision mediump float;
            uniform vec4 uColor;
            void main() {
                gl_FragColor = uColor;
            }
        `

    }
}