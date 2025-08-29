import Set from './Set.js';
import Relation from './Relation.js';

//  Sets
const setA = new Set();
const setS = new Relation(esDivisor);

//  Colors
const bgColorBlue = "rgba(169, 240, 255, 0.2)";
const borderColorBlue = "rgba(169, 240, 255, 0.7)";

const bgColorGreen = "rgba(156, 253, 154, 0.2)";
const borderColorgreen = "rgba(156, 253, 154, 0.7)";

const bgColorDefault = "rgba(255, 255, 255, 0.05)";
const borderColorDefault = "rgba(255, 255, 255, 0.3)";
//const borderColorDefault = "rgba(156, 253, 154, 0.3)";

//  Transition
const transition = "all ease 0.8s";

//  Buttons
const btnAdd = document.getElementById('btn_add');
const btnRemove = document.getElementById('btn_remove');
const btnClear = document.getElementById('btn_clear');
const btnStart = document.getElementById('btn_start');
const btnRandom = document.getElementById('btn_random');

//  Cards
const cardReflective = document.getElementById('propertie_card_reflective');
const cardAntisymmetric = document.getElementById('propertie_card_antisymmetric');
const cardTransitive = document.getElementById('propertie_card_transitive');
const cardOP = document.getElementById('propertie_card_op');

//  Containers
const containerSetA = document.getElementById('container_setA');
const contentSetA = document.getElementById('content_setA');
const containerSetS = document.getElementById('container_setS');
const contentSetS = document.getElementById('content_setS');

function esDivisor(x, y) {
    //return (2*y) <= x;
    return (y % x) == 0;
}

function addItem() {
    const input = document.getElementById('user_input');
    const number = parseInt(input.value);
    if (!isNaN(number) && (number >= 1 && number <= 12)) {
        setA.add(number);
        displaySet();
    } else {
        alert("Ingrese un número entero entre 1 y 12");
    }

    input.value = "";
}

function remove() {
    setA.removeLast();
    displaySet();
}

function displaySet() {
    containerSetA.style.transition = "all ease 0.8s";
    containerSetA.style.backgroundColor = bgColorBlue;
    containerSetA.style.borderColor = borderColorBlue;
    contentSetA.textContent = setA.description();
}

function displayRelation() {
    setS.items = [];
    setS.rootSet = setA;
    setS.createRelation();

    const isR = setS.isReflective();
    const isA = setS.isAntisymmetric();
    const isT = setS.isTransitive();
    const isOP = isR && isA && isT;

    containerSetS.style.transition = transition;
    containerSetS.style.backgroundColor = bgColorBlue;
    containerSetS.style.borderColor = borderColorBlue;
    contentSetS.textContent = setS.description();

    cardReflective.style.transition = transition;
    cardAntisymmetric.style.transition = transition;
    cardTransitive.style.transition = transition;
    cardOP.style.transition = transition;

    cardReflective.style.transitionDelay = "0.5s";
    cardAntisymmetric.style.transitionDelay = "1.0s";
    cardTransitive.style.transitionDelay = "1.5s";
    cardOP.style.transitionDelay = "2s";

    if (isR) {
        cardReflective.style.backgroundColor = bgColorGreen;
        cardReflective.style.borderColor = borderColorgreen;
        const itemH4 = cardReflective.querySelector("h4");
        itemH4.style.transition = transition;
        itemH4.style.opacity = "1";
    } else {
        cardReflective.style.backgroundColor = bgColorDefault;
        cardReflective.style.borderColor = borderColorDefault;
        const itemH4 = cardReflective.querySelector("h4");
        itemH4.style.transition = transition;
        itemH4.style.opacity = "1";
    }

    if (isA) {
        cardAntisymmetric.style.backgroundColor = bgColorGreen;
        cardAntisymmetric.style.borderColor = borderColorgreen;
        const itemH4 = cardAntisymmetric.querySelector("h4");
        itemH4.style.transition = transition;
        itemH4.style.opacity = "1";
    } else {
        cardAntisymmetric.style.backgroundColor = bgColorDefault;
        cardAntisymmetric.style.borderColor = borderColorDefault;
        const itemH4 = cardAntisymmetric.querySelector("h4");
        itemH4.style.transition = transition;
        itemH4.style.opacity = "1";
    }

    if (isT) {
        cardTransitive.style.backgroundColor = bgColorGreen;
        cardTransitive.style.borderColor = borderColorgreen;
        const itemH4 = cardTransitive.querySelector("h4");
        itemH4.style.transition = transition;
        itemH4.style.opacity = "1";
    } else {
        cardTransitive.style.backgroundColor = bgColorDefault;
        cardTransitive.style.borderColor = borderColorDefault;
        const itemH4 = cardTransitive.querySelector("h4");
        itemH4.style.transition = transition;
        itemH4.style.opacity = "1";
    }

    if (isOP) {
        cardOP.style.backgroundColor = bgColorGreen;
        cardOP.style.borderColor = borderColorgreen;
        const itemH4 = cardOP.querySelector("h4");
        itemH4.style.transition = transition;
        itemH4.style.opacity = "1";
    } else {
        cardOP.style.backgroundColor = bgColorDefault;
        cardOP.style.borderColor = borderColorDefault;
        const itemH4 = cardOP.querySelector("h4");
        itemH4.style.transition = transition;
        itemH4.style.opacity = "1";
    }
}

function clear() {
    location.reload();
}

function randomGenerated() {
    resetProperties();
    setA.items = [];
    const length = getRandomNumber(4, 7);
    for (let i = 0; i < length; i++) {
        const randomNum = getRandomNumber(1, 12);
        setA.add(randomNum);
    }

    setTimeout(() => {
        displaySet();
    }, 800);

    setTimeout(() => {
        displayRelation();
    }, 1500);

}

function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function resetProperties() {
    containerSetA.style.transitionDelay = "0s";
    containerSetS.style.transitionDelay = "0s";
    cardReflective.style.transitionDelay = "0s";
    cardAntisymmetric.style.transitionDelay = "0s";
    cardTransitive.style.transitionDelay = "0s";
    cardOP.style.transitionDelay = "0s";

    cardReflective.style.backgroundColor = bgColorDefault;
    cardReflective.style.borderColor = borderColorDefault;

    cardAntisymmetric.style.backgroundColor = bgColorDefault;
    cardAntisymmetric.style.borderColor = borderColorDefault;

    cardTransitive.style.backgroundColor = bgColorDefault;
    cardTransitive.style.borderColor = borderColorDefault;

    cardOP.style.backgroundColor = bgColorDefault;
    cardOP.style.borderColor = borderColorDefault;

    containerSetA.style.backgroundColor = bgColorDefault;
    containerSetA.style.borderColor = borderColorDefault;

    containerSetS.style.backgroundColor = bgColorDefault;
    containerSetS.style.borderColor = borderColorDefault;

    const item1 = cardReflective.querySelector("h4");
    item1.style.transition = transition;
    item1.style.opacity = "0.5";

    const item2 = cardAntisymmetric.querySelector("h4");
    item2.style.transition = transition;
    item2.style.opacity = "0.5";

    const item3 = cardTransitive.querySelector("h4");
    item3.style.transition = transition;
    item3.style.opacity = "0.5";

    const item4 = cardOP.querySelector("h4");
    item4.style.transition = transition;
    item4.style.opacity = "0.5";
}

document.getElementById('user_input').addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        addItem();
    }
});

btnAdd.onclick = addItem;
btnRemove.onclick = remove;
btnClear.onclick = clear;
btnStart.onclick = displayRelation;
btnRandom.onclick = randomGenerated;