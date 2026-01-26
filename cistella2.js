// cistella.js (Mòdul principal)
import readlineSync from 'readline-sync';

// TO-DO
// Implementa una classe Producte, amb les propietats (que podran inicialitzar-se en el constructor):
// - descripcio: amb la descripció del producte
// - preu: el preu per unitat del producte
// I el mètode (funció):
// - toString(): que retorna un strin format per la descripció i el preu, amb el format "proucte - preu €".

class Producte {
    constructor(descripcio, preu) {
        this.descripcio = descripcio;
        this.preu = preu;
    }

    toString() {
        return `${this.descripcio} - ${this.preu.toFixed(2)} €`;
    }
}

class LiniaCistella {
    constructor(producte, quantitat) {
        this.producte = producte;
        this.quantitat = quantitat;
    }

    mostrarLiniaCistella() {
        const total = this.producte.preu * this.quantitat;
        console.log(`${this.quantitat} X ${this.producte.descripcio} (${this.producte.preu}€) = ${total}€`);
        return total;
    }
}

// TO-DO
// Implementa una classe cistella, que contindrà com a propietat
// - Un vector (inicialment buit), al que afegirem parells JSON {producte, quantitat}

class Cistella {
    constructor() {
        this.productes = [];
    }

    afegirProducte(producte, quantitat) {
        const linia = new LiniaCistella(producte, parseInt(quantitat));
        this.productes.push(linia);
    }

    mostrarCistella() {
        if (this.productes.length === 0) {
            console.log('La cistella està buida');
            return;
        }

        let total = 0;

        for (const linia of this.productes) {
            total += linia.mostrarLiniaCistella();
        }

        console.log(`Preu Total: ${total}€`);
    }
}

// Funció per mostrar ajuda
function mostraAjuda() {
    console.log('Ajuda. Ordres permeses:\n');
    console.log('\thelp: Mostra aquesta ajuda');
    console.log('\texit: Ix de l\'aplicació');
    console.log('\tadd: Afig un nou producte a la cistella');
    console.log('\tshow: Mostra el contingut de la cistella');
}

// Funció principal
function iniciarAplicacio() {

    // TO-DO:
    // Crea un objecte de tipus cistella
    const cesta = new Cistella();
    let orden;

    console.log("🎄 Benvingut a l'aplicació de la Cistella de Nadal! 🎄");

    do {
        orden = readlineSync.question('> ').trim().toLowerCase();

        switch (orden) {

            case 'add': {
                const nom = readlineSync.question('Nom del producte: ');
                const preuEntrada = readlineSync.question('Preu del producte: ');
                const preu = parseFloat(preuEntrada);

                if (isNaN(preu)) {
                    console.log('Error: El preu ha de ser un número.');
                    break;
                }

                const quantitatEntrada = readlineSync.question('Nombre d\'unitats: ');
                const quantitat = parseInt(quantitatEntrada);

                if (isNaN(quantitat) || quantitat <= 0) {
                    console.log('Error: La quantitat ha de ser un número positiu.');
                    break;
                }

                const producte = new Producte(nom, preu);
                cesta.afegirProducte(producte, quantitat);

                console.log('Producte afegit correctament!');
                break;
            }

            case 'show': {
                cesta.mostrarCistella();
                break;
            }

            case 'help': {
                mostraAjuda();
                break;
            }

            case 'exit': {
                console.log('Feliz Navidad');
                break;
            }

            default: {
                console.log('Orden desconeguda. Escriu "help" per veure les ordres disponibles.');
            }
        }

    } while (orden !== 'exit');
}

iniciarAplicacio();

