
const questions = [
    {
        question: "Quelle est la capitale du Maroc ?",
        reponses: ["Marrakech", "Fès", "Casablanca", "Rabat"],
        bonneReponse: "Rabat"
    },
    {
        question: "Qui a peint la Mona Lisa ?",
        reponses: ["Léonard de Vinci", "Vincent van Gogh", "Pablo Picasso", "Claude Monet"],
        bonneReponse: "Léonard de Vinci"
    },
    {
        question: "Quel est le pays d'origine de la pizza ?",
        reponses: ["France", "Espagne", "Italie", "Grèce"],
        bonneReponse: "Italie"
    },
    {
        question: "Qui a écrit 'Roméo et Juliette' ?",
        reponses: ["William Shakespeare", "Molière", "Friedrich Schiller", "Tennessee Williams"],
        bonneReponse: "William Shakespeare"
    },
    {
        question: "Quelle chaîne de montagnes traverse le Maroc ?",
        reponses: ["Atlas", "Himalaya", "Alpes", "Appalaches"],
        bonneReponse: "Atlas"
    },
    {
        question: "Quelle est la monnaie du Maroc ?",
        reponses: ["Dinar", "Dirham", "Peso", "Franc"],
        bonneReponse: "Dirham"
    },
    {
        question: "Quel festival a lieu chaque année à Essaouira ?",
        reponses: ["Festival de Marrakech", "Festival Gnaoua", "Festival de Fès", "Festival des Roses"],
        bonneReponse: "Festival Gnaoua"
    },
];
let score = 0; 
let indexQuestion = 0; 
let chrono; 


function demarrerQuiz() {
    document.getElementById("home-page").style.display = "none";
    document.getElementById("regles").style.display = "none";
    document.getElementById("image1").style.display = "none";
    document.getElementById("quizContainer").style.display = "block";
    document.getElementById("result-page").style.display = "none";
    lancerChrono();
    afficherQuestion();
}

function lancerChrono() {
    const timerElement = document.getElementById("timer");
    clearInterval(chrono);
    let temps = 15;
    timerElement.textContent = "Temps restant: " + temps;

    chrono = setInterval(() => {
        temps--;
        timerElement.textContent = "Temps restant: " + temps;

        if (temps <= 0) {  
            clearInterval(chrono);  
            afficherBonneReponse();  
        }
    }, 1000);
}

function afficherQuestion() {
    if (indexQuestion < questions.length) {
        let questionActuelle = questions[indexQuestion];
        document.getElementById("question").textContent = questionActuelle.question;

        let container = document.getElementById("answers");
        container.innerHTML = ""; 

            questionActuelle.reponses.forEach(reponse => {
            let button = document.createElement("button"); 
            button.className = "answer-btn"; 
            button.textContent = reponse; 
            button.onclick = () => verifierReponse(reponse); 
            container.appendChild(button); // Ajout du bouton au conteneur
            container.appendChild(document.createElement("br")); 
        });
    } else {
        terminerQuiz();
    }
}

function verifierReponse(reponseChoisie) {
    let bonneReponse = questions[indexQuestion].bonneReponse;
    if (reponseChoisie === bonneReponse) {
        score++;
    }
    indexQuestion++; 
    afficherQuestion(); 
    lancerChrono();
}

function afficherBonneReponse() {
    let bonneReponse = questions[indexQuestion].bonneReponse;
    alert("Temps écoulé ! La bonne réponse était : " + bonneReponse);
    indexQuestion++; 
    afficherQuestion(); 
    lancerChrono();
}

function terminerQuiz() {
    document.getElementById("quizContainer").style.display = "none";
    document.getElementById("result-page").style.display = "block";
    document.getElementById("score").textContent = "Score: " + score;
}

document.getElementById("Rejouer").addEventListener("click", function() {
    score = 0;
    indexQuestion = 0;
    document.getElementById("result-page").style.display = "none";
    document.getElementById("home-page").style.display = "none";
    document.getElementById("regles").style.display = "block";
    document.getElementById("image1").style.display = "none"; 

    lancerChrono();
    afficherQuestion();
});

document.getElementById("Quitter").addEventListener("click", function() {
    score = 0;
    indexQuestion = 0;
    document.getElementById("home-page").style.display = "block";
    document.getElementById("regles").style.display = "block";
    document.getElementById("image1").style.display = "block"; 
    document.getElementById("result-page").style.display = "none";

    
});
