// Selezioniamo gli elementi HTML
const generateBtn = document.querySelector('#generateBtn');
const emailList = document.querySelector('#emailList');

// URL dell'API
const API_URL = 'https://flynn.boolean.careers/exercises/api/random/mail';

// Array per salvare le email ricevute
let emailRicevute = [];

// Contatore per sapere quante richieste sono completate
let richiesteCompletate = 0;

// Funzione handler per l'evento click
function generateEmailsHandler() {
    // Mostriamo caricamento
    emailList.innerHTML = '';

    // Resettiamo l'array e il contatore
    emailRicevute = [];
    richiesteCompletate = 0;

    // Facciamo 10 richieste
    for (let i = 0; i < 10; i++) {
        fetch(API_URL)
            .then(function(response) {
                // Convertiamo la risposta in JSON
                return response.json();
            })
            .then(function(data) {
                // Salviamo l'email nell'array
                emailRicevute.push(data.response);

                // Incrementiamo il contatore
                richiesteCompletate++;

                // Se abbiamo ricevuto tutte le 10 email, aggiorniamo la lista
                if (richiesteCompletate === 10) {
                    aggiornaLista();
                }
            })

    }
}

// Aggiungiamo l'evento click al pulsante
generateBtn.addEventListener('click', generateEmailsHandler);
    // Creiamo una stringa HTML con tutti i li
function aggiornaLista(){
    let html = '';
    emailRicevute.forEach(function(email) {
        html += '<li>' + email + '</li>';
    });
    // Impostiamo l'HTML della lista
    emailList.innerHTML = html;
}