let questions, posicion = 0;
document.addEventListener("DOMContentLoaded", () => {
    // Creamos una lista de objetos
    questions = [
        {qleft: '1.', qright: ' some books on the shelf.', answer: '', Correct: 'There are'},
        {qleft: '2.', qright: ' very little money left in the box.', answer:'', Correct:'There is'},
        {qleft: '3.', qright: ' only one student in the lab now.', answer:'', Correct:'There is'},
        {qleft: '4.', qright: '  very few people at the conference.', answer:'', Correct:'There are'},
        {qleft: '5.', qright: ' no more milk in the jug.', answer:'', Correct:'There is'},
        {qleft: '6.', qright: ' no more cassettes in the box.', answer:'', Correct:'There are'},
        {qleft: '7.', qright: ' no time left.', answer:'', Correct:'There is'},
        {qleft: '8.', qright: ' several helicopters in the airfield.', answer:'', Correct:'There are'},
        {qleft: '9.', qright: ' some letters for you on the desk.', answer:'', Correct:'There are'},
        {qleft: '10.', qright: ' a lot of mistakes in your composition..', answer:'', Correct:'There are'}
    ];

    mostrarPregunta(posicion);

    document.getElementById('btnprev').addEventListener('click', () => {
        if(posicion != 0) {
            posicion--;
            mostrarPregunta(posicion);
        }
    });

    document.getElementById('btnnext').addEventListener('click', () => {
        if(posicion != questions.length-1) {
            posicion++;
            mostrarPregunta(posicion);
        }
    });
});

function mostrarPregunta(posicion) {
    const question = document.getElementsByClassName('question')[0];
    question.innerHTML = `
        <p>${questions[posicion].qleft}</p>
        <input type="text" id="q1" name="q1" value="${questions[posicion].answer}" readonly ondrop="soltarTexto(event)" ondragover="permitirSoltar(event)"> 
        <p>${questions[posicion].qright}</p>   
    `;
}

function IniciarArrastre(evento) {
    // dataTransfer.setData() se utiliza para almacenar informacion en la cache del navegador
    // trim() se utiliza para eliminar espacios al inicio y al final de un string
    evento.dataTransfer.setData("text/plain", evento.target.textContent.trim());
}

function permitirSoltar(evento) {
    evento.preventDefault();
}

function soltarTexto(evento) {
    evento.preventDefault();
    // dataTransfer.getData() se utiliza para recuperar la informacion de la cache
    const datos = evento.dataTransfer.getData("text/plain");
    questions[posicion].answer = datos;
    evento.target.value = datos;

    // Mostrar puntuación cuando todas las preguntas estén respondidas
    if (questions.every(q => q.answer !== '')) {
        mostrarPuntuacion();
    }
}

function mostrarPuntuacion() {
    let correctas = 0;

    for (let i = 0; i < questions.length; i++) {
        if (questions[i].answer === questions[i].Correct) {
            correctas++;
        }
    }

    document.getElementById("resultado").innerHTML =
        `Obtuviste ${correctas} de ${questions.length} respuestas correctas.`;
}