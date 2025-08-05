export const dr = {
    rect:  (x, y, w, h) => {
        return [
            x, y,
            x + w, y,
            x, y + h,
            x, y + h,
            x + w, y,
            x + w, y + h
        ];
    }
}