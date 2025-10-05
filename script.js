// Configuração do Flatpickr para seletor de data e hora

let flatpickrInstance;

document.addEventListener('DOMContentLoaded', function () {
    flatpickrInstance = flatpickr("#dataHoraCustom", {
        enableTime: true,           // habilita seleção de hora
        dateFormat: "d/m/Y H:i",   // formato: dia/mês/ano hora:minuto
        time_24hr: true,           // formato 24 horas
        minDate: "today",          // data mínima é hoje
        maxDate: new Date().fp_incr(365), // máximo 1 ano à frente
        locale: "pt",              // idioma português
        minuteIncrement: 30,       // incrementos de 30 minutos
        defaultHour: 9,            // hora padrão 9h
        defaultMinute: 0,          // minuto padrão 00
        disable: [
            function (date) {
                // Desabilita domingos (0 = domingo)
                return (date.getDay() === 0);
            }
        ],
        minTime: "08:00",          // horário mínimo 8h
        maxTime: "18:00"           // horário máximo 18h
    });

    RecarregarTela();
});

const nomeCliente = document.getElementById('nome');
const procedimento = document.getElementById('procedimento');
const dataHoraCustom = document.getElementById('dataHoraCustom');

let agendamentos = [];


function agendar() {
    const nome = nomeCliente.value.trim();
    const proc = procedimento.value;
    const dataHora = flatpickrInstance ? flatpickrInstance.input.value.trim() : dataHoraCustom.value.trim();

    if (!nome || !proc || !dataHora) {
        const div = document.querySelector('.mensagem');
        const filtro = document.querySelector('.filtro');
        filtro.style.visibility = 'visible';
        div.style.visibility = 'visible';
        setTimeout(() => {
            div.style.visibility = 'hidden';
            filtro.style.visibility = 'hidden'; // esconde após 2 segundos
        }, 2000);
    } // Aqui você pode adicionar o código para processar o agendamento
    else {

        const novoagendamento = {
            nome: nome,
            procedimento: proc,
            dataHora: dataHora
        };

        agendamentos.push(novoagendamento);

        nomeCliente.value = '';
        procedimento.value = '';
        dataHoraCustom.value = '';
        
        flatpickrInstance.clear(); // Limpa o campo do Flatpickr
        MostrarAgendamento();
    }
}

function MostrarAgendamento() {
    let novoagendamento = '';
    agendamentos.forEach((item, posicao) => {
        novoagendamento = novoagendamento + `
        <li class="item-agendado">
            <span id="nome-agendamento">${item.nome}</span>
            <p>${item.procedimento} - ${item.dataHora}</p>  
            <img src="imgs/imgg.svg" alt="Excluir" class="excluir-btn" onclick="deletarAgendamento(${posicao})">
        </li>
    `;
    });
    document.getElementById('lista-agendamentos').innerHTML = novoagendamento;
    localStorage.setItem('Agendamentos', JSON.stringify(agendamentos));
}

function deletarAgendamento(posicao) {
    agendamentos.splice(posicao, 1);
    MostrarAgendamento();
}

function RecarregarTela() {
    const agendamentosStorage = localStorage.getItem('Agendamentos');
    if (agendamentosStorage) {
        agendamentos = JSON.parse(agendamentosStorage);
        MostrarAgendamento();
    }
}