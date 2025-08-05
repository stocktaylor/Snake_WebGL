export class buttonList {
    constructor() {
        this.buttons = {};
    }

    addButton(key, button, overwrite) {
        if(this.buttons[key]) {
            if(overwrite) {
               this.buttons[key] = button; 
            }
        } else {
            this.buttons[key] = button;
        }
    }
    
    removeButton(key) {
        delete this.buttons[key];
    }

    getButton(key) {
        return this.buttons[key];
    }

    getButtons() {
        return this.buttons;
    }

    listButtons() {
        for(const key in this.buttons) {
            console.log(`${key}: ${JSON.stringify(this.buttons[key])}`);
        }
    }

}