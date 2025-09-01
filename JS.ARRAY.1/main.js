//Esercizio

let array1 = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4, 12, 25];


// Ordine decrescente

let ordinedecrescente = array1.sort(function(a, b){return b-a});

console.log(ordinedecrescente);


// Ordine crescente

let copia = array1.map((x) => x * 1);


let ordinecrescente = copia.sort(function(a, b){return a-b});
console.log(ordinecrescente);












