console.log("JavaScript funcionando!");

let exercicios = [
    {
        nome: "Supino reto",
        grupo: "Peito",
        series: 3,
        repeticoes: 12
    },
    {
        nome: "Puxada frontal",
        grupo: "Costas",
        series: 3,
        repeticoes: 10
    },
    {
        nome: "Agachamento",
        grupo: "Pernas",
        series: 4,
        repeticoes: 12
    },
    {
        nome: "Rosca direta",
        grupo: "Bíceps",
        series: 3,
        repeticoes: 10
    },
    {
        nome: "Tríceps pulley",
        grupo: "Tríceps",
        series: 3,
        repeticoes: 12
    },
    {
        nome: "Abdominal",
        grupo: "Abdômen",
        series: 3,
        repeticoes: 15
    }
];

let rotina = [];


function mostrarExercicios(lista = exercicios) {

    let catalogo = document.getElementById("listaCatalogo");

    catalogo.innerHTML = "";

    lista.forEach((exercicio) => {

        let index = exercicios.indexOf(exercicio);

        catalogo.innerHTML += `
            <div class="col-md-4 mb-3">

                <div class="card p-3 h-100">

                    <h5>${exercicio.nome}</h5>

                    <p>Grupo: ${exercicio.grupo}</p>

                    <p>
                        ${exercicio.series} séries de
                        ${exercicio.repeticoes} repetições
                    </p>

                    <button class="btn btn-primary"
                    onclick="adicionarRotina(${index})">
                        Adicionar à rotina
                    </button>

                </div>

            </div>
        `;

    });

}

document.getElementById("filtro").addEventListener("change", function() {

    let grupoSelecionado = this.value;

    if (grupoSelecionado === "Todos") {

        mostrarExercicios();

    } else {

        let filtrados = exercicios.filter(function(exercicio) {

            return exercicio.grupo === grupoSelecionado;

        });

        mostrarExercicios(filtrados);

    }

});

document.getElementById("formExercicio").addEventListener("submit", function(event) {

    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();

    let grupo = document.getElementById("grupo").value;

    let series = Number(document.getElementById("series").value);

    let repeticoes = Number(document.getElementById("repeticoes").value);

    if (
        nome === "" ||
        grupo === "" ||
        !Number.isInteger(series) ||
        series <= 0 ||
        !Number.isInteger(repeticoes) ||
        repeticoes <= 0
    ) {

        mostrarMensagem("Preencha todos os campos corretamente.", "danger");

        return;

    }



    let novoExercicio = {

        nome: nome,
        grupo: grupo,
        series: series,
        repeticoes: repeticoes

    };

    exercicios.push(novoExercicio);

    let grupoSelecionado = document.getElementById("filtro").value;

    if (grupoSelecionado === "Todos") {

        mostrarExercicios();

    } else {

        let filtrados = exercicios.filter(function(exercicio) {

            return exercicio.grupo === grupoSelecionado;

        });

        mostrarExercicios(filtrados);

    }

    atualizarResumo();

    this.reset();


    mostrarMensagem("Exercício cadastrado com sucesso!", "success");

});


function adicionarRotina(index) {

    if (!exercicios[index]) {
        return;
    }

    rotina.push({

        ...exercicios[index],

        concluido: false

    });

    mostrarRotina();

    atualizarResumo();

    mostrarMensagem("Exercício adicionado à rotina!", "success");

}

function mostrarRotina() {

    let lista = document.getElementById("listaRotina");

    lista.innerHTML = "";

    rotina.forEach((exercicio, index) => {

        lista.innerHTML += `

            <div class="col-md-4 mb-3">

                <div class="card p-3 h-100">

                    <h5>${exercicio.nome}</h5>

                    <p>Grupo: ${exercicio.grupo}</p>

                    <p>
                        ${exercicio.series} séries de
                        ${exercicio.repeticoes} repetições
                    </p>

                    <button class="btn btn-success mb-2"
                    onclick="concluirExercicio(${index})"
                    ${exercicio.concluido ? "disabled" : ""}>

                        ${exercicio.concluido ? "Concluído" : "Concluir"}

                    </button>

                    <button class="btn btn-danger"
                    onclick="removerExercicio(${index})">

                        Remover

                    </button>

                </div>

            </div>

        `;

    });

}


function concluirExercicio(index) {

    if (!rotina[index] || rotina[index].concluido) {
        return;
    }

    rotina[index].concluido = true;

    mostrarRotina();

    atualizarResumo();

    mostrarMensagem("Exercício concluído!", "success");

}


function removerExercicio(index) {

    if (index < 0 || index >= rotina.length) {
        return;
    }

    rotina.splice(index, 1);

    mostrarRotina();

    atualizarResumo();

    mostrarMensagem("Exercício removido!", "warning");

}


function atualizarResumo() {

    document.getElementById("totalExercicios").textContent =
        exercicios.length;

    document.getElementById("totalRotina").textContent =
        rotina.length;

    document.getElementById("totalConcluidos").textContent =
        rotina.filter(function(exercicio) {

            return exercicio.concluido;

        }).length;

}

function mostrarMensagem(texto, tipo) {

    let mensagem = document.getElementById("mensagem");

    mensagem.textContent = texto;

    mensagem.className = "mt-3 alert alert-" + tipo;

}

mostrarExercicios();

mostrarRotina();

atualizarResumo();

