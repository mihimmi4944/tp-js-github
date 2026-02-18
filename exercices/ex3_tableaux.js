let notes = [12, 8, 15, 10, 7];


let somme = 0;
for (let i = 0; i < notes.length; i++) {
    somme += notes[i];
}
let moyenne = somme / notes.length;

let meilleure = Math.max(...notes);

let nbAdmis = 0;
for (let i = 0; i < notes.length; i++) {
    if (notes[i] >= 10) {
        nbAdmis++;
    }
}


console.log("Notes :", notes);
console.log("Moyenne :", moyenne);
console.log("Meilleure note :", meilleure);
console.log("Nombre d'admis (>=10) :", nbAdmis);