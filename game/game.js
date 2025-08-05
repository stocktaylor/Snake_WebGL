
import { maths } from '../tools/math.js';

export class game {
    constructor(canvas, buttons, grid_size = 40) {
        this.GRID_SIZE = grid_size;
        this.CELL = canvas.width / this.GRID_SIZE;
        this.buttons = buttons;

        this.newGame();



        document.addEventListener("keydown", e => {
            console.log(e.key)
            const d = {
                ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 },
                ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 },
                ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 },
                ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 },
            }[e.key];
            if (d && (d.x !== -this.direction.x || d.y !== -this.direction.y)) {
                this.direction = d;
            }

            const s = {
                n: () => {
                    this.newGame();
                }
            }[e.key]
            if(typeof s == 'function') {
                s();
            }
        });

        canvas.addEventListener('click', (e) => {

            let clickPoint = [e.offsetX, e.offsetY]
            const btns = this.buttons.getButtons();

            for(const key in btns) {
                let btn = btns[key];
                
                if(maths.pointInBox(btn.xmin, btn.xmax, btn.ymin, btn.ymax, clickPoint)) {
                    console.log('button click valid');
                    this[btn.action]();
                }
            }
            
        });
    }

    newGame() {
        console.log('set new game');

        this.snake = [{ x: 10, y: 10 }];
        this.direction = { x: 1, y: 0 };
        this.spawnFood();
        this.score = 0;
        this.gameOver = false;

        this.buttons.removeButton('newGame');
        this.buttons.listButtons();
    }

    spawnFood() {
        this.food = {
            x: Math.floor(Math.random() * this.GRID_SIZE),
            y: Math.floor(Math.random() * this.GRID_SIZE)
        }
    }

    isEndgame(head) {
        let x0 = head.x < 0 
        let y0 = head.y < 0
        let xBound = head.x >= this.GRID_SIZE
        let yBound = head.y >= this.GRID_SIZE
        //I need to understand how this works
        let intersect = this.snake.some(s => s.x === head.x && s.y === head.y)

        const gameOver = x0 || y0 || xBound || yBound;

        if(gameOver) {
            this.debugEndgame(x0, y0, xBound, yBound, intersect);
        }

        return gameOver;
    }

    moveSnake(x, y) {

    }

    update() {
        if (this.gameOver) return;

        const head = {
            x: this.snake[0].x + this.direction.x,
            y: this.snake[0].y + this.direction.y
        };

        // const head = {
        //     x: this.snake[0].x,
        //     y: this.snake[0].y
        // };


        if (this.isEndgame(head)) {
            console.log('endgame');
            this.gameOver = true;
            //alert("Game Over! Score: " + score);
            return;
        }

        this.snake.unshift(head);
        
        console.log(this.snake.length);

        //If the head location and food location are the same, then spawn a new piece of food and increment the score
        //Otherwise, pop off the 'tail'
        if (head.x === this.food.x && head.y === this.food.y) {
            this.spawnFood();
            this.score++;
        } else {
            this.snake.pop();
        }
    }

    debugEndgame(x0, y0, xBound, yBound, intersect) {
        console.log(`x0: ${x0}`);
        console.log(`y0: ${y0}`);
        console.log(`xBound: ${xBound}`);
        console.log(`yBound: ${yBound}`);
        console.log(`intersect: ${intersect}`);
    }
}