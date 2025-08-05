export const maths = {
    pointInBox: (xmin, xmax, ymin, ymax, point) => {
        if(!maths.isPoint(point)) {
            return false;
        }
        let xminValid = (point[0] > xmin);
        let xmaxValid = (point[0] < xmax);
        let yminValid = (point[1] > ymin);
        let ymaxValid = (point[1] < ymax);

        return xminValid && xmaxValid && yminValid && ymaxValid;
    },

    isPoint: (point) => {
        if(typeof point === 'object' && Array.isArray(point)) {
            if(point.length === 2) {
                if(typeof point[0] == 'number' && typeof point[1] == 'number') {
                    return true;
                }
            }
        }
        return false;
    }
}