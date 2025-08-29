export default class Set {
    constructor() {
        this.items = [];
    }

    length() {
        return this.items.length;
    }

    add(item) {
        if (!this.items.includes(item)) {
            this.items.push(item);
        }
    }

    removeLast() {
        this.items.pop();
    }

    description() {
        return `A = {${this.items.join(', ')}}`;
    }
}