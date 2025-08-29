import Set from './Set.js';
import Coord from './Coord.js';

export default class Relation {
    constructor(condition, rootSet) {
        this.rootSet = rootSet || new Set();
        this.items = [];
        this.condition = condition;
        this.createRelation();
    }

    length() {
        return this.items.length;
    }

    description() {
        let relationSetString = "S = {";
        for (let i = 0; i < this.length(); i++) {
            relationSetString += this.items[i].description() + ", ";
        }
        relationSetString = relationSetString.slice(0, -2);
        relationSetString += "}";
        return relationSetString;
    }

    isReflective() {
        for (let i = 0; i < this.rootSet.length(); i++) {
            const coord = new Coord(this.rootSet.items[i], this.rootSet.items[i]);
            if (!this.contain(coord)) {
                return false;
            }
        }
        return true;
    }

    isIrreflective() {
        for (let i = 0; i < this.rootSet.length(); i++) {
            const coord = new Coord(this.rootSet.items[i], this.rootSet.items[i]);
            if (!this.contain(coord)) {
                return true;
            }
        }
        return false;
    }

    isSymmetric() {
        for (let i = 0; i < this.length(); i++) {
            if (!this.contain(new Coord(this.items[i].y, this.items[i].x))) {
                return false;
            }
        }
        return true;
    }

    isAsymmetric() {
        for (let i = 0; i < this.length(); i++) {
            if (this.contain(new Coord(this.items[i].y, this.items[i].x))) {
                return false;
            }
        }
        return true;
    }

    isAntisymmetric() {
        for (let i = 0; i < this.length(); i++) {
            if (this.items[i].x !== this.items[i].y && this.contain(new Coord(this.items[i].y, this.items[i].x))) {
                return false;
            }
        }
        return true;
    }

    isTransitive() {
        const subSet = [];
        for (let i = 0; i < this.length(); i++) {
            for (let j = 0; j < this.length(); j++) {
                if (this.items[i].y === this.items[j].x && this.items[i].x !== this.items[i].y && this.items[j].x !== this.items[j].y) {
                    const coord = new Coord(this.items[i].x, this.items[j].y);
                    subSet.push(coord);
                }
            }
        }
        return this.containSubset(subSet);
    }

    isPartialOrder() {
        return this.isReflective && this.isAntisymmetric && this.isTransitive;
    }

    isEquivalent() {
        return this.isReflective && this.isSymmetric && this.isTransitive;
    }

    getComplementaryRelation() {
        const complementaryRelation = [];
        for (let x = 0; x < this.rootSet.length(); x++) {
            for (let y = 0; y < this.rootSet.length(); y++) {
                const coord = new Coord(this.rootSet.items[x], this.rootSet.items[y]);
                if (!this.condition(coord)) {
                    complementaryRelation.push(coord);
                }
            }
        }
        return complementaryRelation;
    }

    getInverseRelation() {
        const inverseRelation = [];
        this.items.forEach(element => {
            inverseRelation.push(Coord(element.y, element.x));
        });
    }

    createRelation() {
        for (let x = 0; x < this.rootSet.length(); x++) {
            for (let y = 0; y < this.rootSet.length(); y++) {
                const coord = new Coord(this.rootSet.items[x], this.rootSet.items[y]);
                if (this.condition(coord.x, coord.y)) {
                    this.add(coord.x, coord.y);
                }
            }
        }
    }

    contain(coord) {
        for (let i = 0; i < this.length(); i++) {
            if (coord.x == this.items[i].x && coord.y == this.items[i].y) {
                return true;
            }
        }
        return false;
        //return this.items.some(item => item.equals(coord));
    }

    containSubset(subset) {
        for (let i = 0; i < subset.length; i++) {
            const element = subset[i];
            if (!this.contain(element)) {
                return false;
            }
        }
        return true;
        //return subset.every(sub => this.contain(sub));
    }

    add(x, y) {
        const coord = new Coord(x, y);
        this.items.push(coord);
    }
}