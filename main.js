import { digitPatterns } from './data/digits.js';
import { game } from './game/game.js';
import { canvasContainer } from './gfx/canvas.js';
import { sh } from './gfx/glConst.js';
import { Renderer } from './gfx/render.js';
import { ShaderProgram } from './gfx/shader.js';
import { dr } from './gfx/draw.js';
import { buttonList } from './tools/buttons.js';

//const canvas = document.getElementById("glcanvas");
const canvNew = new canvasContainer();
canvNew.setWidth(800);
canvNew.setHeight(800);
let renderer = new Renderer(canvNew.canvas);
const gl = renderer.getContext();

const buttons = new buttonList();

let sP = new ShaderProgram(gl, sh.vert.default, sh.frag.default);
let program = sP.getProgram();

const aPosition = gl.getAttribLocation(program, "aPosition");
const uResolution = gl.getUniformLocation(program, "uResolution");
const uColor = gl.getUniformLocation(program, "uColor");

const positionBuffer = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);

// Snake state
const $gme = new game(canvNew.canvas, buttons);

function drawDigit(x, y, size, digit, color = [1,1,1,1]) {
  const pattern = digitPatterns[digit];
  if (!pattern) return;

  const w = size, h = size;
  for (let i = 0; i < pattern.length; i++) {
    if (pattern[i]) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const px = x + col * w;
      const py = y + row * h;
      const spacing = size / 5;
      drawRect(px, py, w - spacing, h - spacing, color);
    }
  }
}

function drawRect(x, y, w, h, color) {
  gl.uniform4f(uColor, ...color);
  const verts = dr.rect(x, y, w, h);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);
  gl.drawArrays(gl.TRIANGLES, 0, 6);
}

function drawScore() {
  const size = 8;
  const label = ['S', 'C', 'O', 'R', 'E', ':', ' '];
  const digits = label.concat($gme.score.toString().split(""));
  const distanceFromTop = 10;

  digits.forEach((digit, i) => {
    drawDigit(canvNew.getWidth() - (digits.length - i) * (size * 4), distanceFromTop, size, digit);
  });
}

function drawDialog() {
  const size = 6;
  const x = 100;
  const y = 280;
  const w = 600;
  const h = 250;
  const boxColor = [1,1,1,1];
  const buttonColor = [1,0,0,1];
  const label = ['G', 'A', 'M', 'E', ' ', 'O', 'V', 'E', 'R'];
  const OK = ['O', 'K'];

  const edge = 40;

  const heightOffset = h - (h / 5) - edge;
  const widthOffset = 300 - (w/10);

  const digitSize = ((h / 5) - 8)/5;

  drawRect(x, y, w, h, boxColor);
  drawRect(x + widthOffset, y + heightOffset, w/5, h/5, buttonColor);

  let button = {
    xmin: x + widthOffset,
    xmax: x + widthOffset + w/5,
    ymin: y + heightOffset,
    ymax: y + heightOffset + h/5,
    action: 'newGame'
  };
  
  buttons.addButton('newGame', button, true);

  label.forEach((digit, i) => {
    const offset = (label.length - i) * (digitSize * 4);
    const xInner = x + (w/2) + ((label.length/2) * 4 * size) + (digitSize * 4) - offset;
    drawDigit(xInner, y + 65 + 4, digitSize , digit, [1,0,0,1]);
  });

  OK.forEach((digit, i) => {
    const offset = (OK.length - i) * (digitSize * 4);
    const xInner = x + widthOffset + (w/10) + (digitSize * 4) - offset;
    drawDigit(xInner, y + heightOffset + 4, digitSize , digit);
  });
}

function draw() {
  gl.viewport(0, 0, canvNew.getWidth(), canvNew.getHeight());
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);

  gl.useProgram(program);
  gl.enableVertexAttribArray(aPosition);
  gl.uniform2f(uResolution, canvNew.getWidth(), canvNew.getHeight());

  // Draw snake
  for (const part of $gme.snake) {
    drawRect(part.x * $gme.CELL, part.y * $gme.CELL, $gme.CELL, $gme.CELL, [1, 0, 1, 1]);
  }

  // Draw food
  drawRect($gme.food.x * $gme.CELL, $gme.food.y * $gme.CELL, $gme.CELL, $gme.CELL, [1, 0, 0, 1]);

  // Draw score in top right
  drawScore();

  // Draw a dialog box if it needs to be drawn
  if($gme.gameOver) {
     drawDialog();
  }
}

let frame = 0;

function loop() {
  frame++;
  $gme.update();
  draw();
  setTimeout(() => requestAnimationFrame(loop), 100);
  //console.log(`frame ${frame}`);
}

loop();