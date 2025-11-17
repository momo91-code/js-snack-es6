// snack 1
// creo array di oggetti
const bici = [
    {nome: "Trek", peso: 6.8},
    {nome: "Giant", peso: 7.2},
    {nome: "Canyon", peso:7.0},
    {nome: "Orbea", peso: 6.9}
];

// cerco la bici più leggera
let piuLeggera = bici[0];
for (let i = 0; i < bici.length; i++) {
    if (bici[i].peso < piuLeggera.peso){
        piuLeggera = bici[i];
    }
}
console.log("La bici più leggera è:");
console.log(piuLeggera);


// snack 2
// creo array squadre
const squadre = [
    {nome: "Napoli", punti: 0, falli: 0},
    {nome: "Inter", punti: 0, falli: 0},
    {nome: "RealMadrid", punti: 0, falli: 0},
    {nome: "Fiorentina", punti: 0, falli: 0},
];

// creo funzione per numeri random e li assegno
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
 for (let i = 0; i < squadre.length; i++){
    squadre[i].punti = randomNumber(0, 100);
    squadre[i].falli = randomNumber(0, 50);
 }

 // estraggo nomi squadre
 const nomiSquadre = [];
 
 for (let i = 0; i < squadre.length; i++){
    nomiSquadre.push(squadre[i].nome);
 }
 console.log("Nomi delle squadre:");
 console.log(nomiSquadre);

 // snack bonus
 // creo ciclo for per pushare oggetti
 const nuoviFalli = [];
 for (let i = 0; i < squadre.length; i++) {
    const nuovoOggetto = {
        nome: squadre[i].nome,
        falli: squadre[i].falli
    };
    nuoviFalli.push(nuovoOggetto);
 }

 console.log("I falli sono:");
 console.log(nuoviFalli);