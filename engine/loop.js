export const loop = (con) => {
    con.frame++;
    con.$gme.update();
    con.draw();
    setTimeout(() => requestAnimationFrame(loop), 100);
}