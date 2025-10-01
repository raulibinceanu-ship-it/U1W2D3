//C I C L I
//Un ciclo altro non è che la ripetizione di un blocco di istruzioni.

//Esistono DUE TIPOLOGIE:
//a) I CICLI CHE ESEGUONO DELLE ISTRUZIONI UN NR. PREDETERMINATO DI VOLTE.
//b) I CICLI CHE ESEGUONO DELLE ISTRUZIONI UN NR. NON PREDETERMINATO DI VOLTE.

//b)
// CICLO WHILE
//RIPETE UN BLOCCO DI ISTRUZIONI FINO A RAGGIUNGEREN UN DETERMINATO RISULTATO.
// ATTENZIONE : LO POTREBBE RIPETERE ALL'INFINITO

let counter = 5;
while (counter < 10) {
  console.log("DENTRO IL CICLO,VALORE DI COUNTER", counter);
  counter = counter + 1; //incrementare la variabile counter di 1
}

console.log("CICLO WHILE TERMINATO");

//facciamo un esempio vero
let anotherCounter = 0;

while (anotherCounter < 5) {
  console.log("SONO ANCORA NEL CICLO, ANOTHERCOUNTER VALE", anotherCounter);
  anotherCounter = anotherCounter + Math.random();
}
console.log("CICLO FINITO", anotherCounter);

//lancio di un dado con Math.random
Math.random();
//Math.random() estrae un numero "CASUALE" tra 0.000001 e 0.9999999
//in JS esistono anche modi per arrotondare i numeri: Math.floor() e Math.ceil()

Math.random() * 6; // 0.000001 * 6.        0.99999999 * 6
console.log(Math.ceil(Math.random() * 6));
//I CICLI INFINITI NON VANNO MAI BENE.

//a)
//CICLO FOR
//Un ciclo for è una struttura che serve a ripetere un blocco di istruzionoi
//un numero assolutamente PREFISSATO di volte

//Un ciclo for viene utilizzato per ripetere 1,10,100,1000 volte
//determinate righe di codice

//for(iniz.variabile; condizione increm.; automatico variabile) {CODICE DA RIPETERE}
for (let i = 0; i < 10; i++) {
  console.log("SONO NEL CICLO");
}
console.log("FINITO IL CICLO FOR");

//I CICLI FOR SONO PERFETTI PER ESPLORARE GLI ARRAY.

//CREIAMO UN ARRAY
const arrayOfNames = [
  "Elisa", //0
  "Gabriele", //1
  "Nader", //2
  "Nicolò", //3
  "Raul", //4
  "Salvatore", //5
  "Stefano", //6
  "Tanjin", //7
  "Vincenzo", //8
  "Vittorio", //9
];

//La lunghezza di arrayOfnames si calcolerebbe con arrayOfNames.length//10

for (let i = 0; i < arrayOfNames.length; i++) {
  console.log(
    "Il valore della i ora è",
    i,
    "Mentre l'elemento corrispondente dell'array è",
    arrayOfNames[i]
  );
}
