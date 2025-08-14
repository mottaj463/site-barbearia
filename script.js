const horariosFixos = ["09:00","11:00","13:00","15:00","17:00"];
const maxAgendamentosDia = 8;
let precos = {"Corte de Cabelo": 45, "Barba": 25, "Corte + Barba": 60};

function mostrarPreco() {
    let servico = document.getElementById("servico").value;
    document.getElementById("preco").textContent = `Preço: R$${precos[servico]},00`;
}

function atualizarHorarios() {
    let data = document.getElementById("data").value;
    let selectHora = document.getElementById("hora");
    selectHora.innerHTML = "";
    let agendamentos = JSON.parse(localStorage.getItem("agendamentos") || "[]");

    // Contar quantos agendamentos já existem no dia
    let agendamentosDia = agendamentos.filter(a => a.data === data);
    if(agendamentosDia.length >= maxAgendamentosDia) {
        alert("Este dia já atingiu o limite de 8 agendamentos!");
        return;
    }

    horariosFixos.forEach(hora => {
        let option = document.createElement("option");
        option.value = hora;
        option.textContent = hora;

        if(agendamentosDia.some(a => a.hora === hora)) {
            option.disabled = true;
            option.textContent += " (ocupado)";
        }
        selectHora.appendChild(option);
    });
}

function enviarWhatsApp() {
    let servico = document.getElementById("servico").value;
    let data = document.getElementById("data").value;
    let hora = document.getElementById("hora").value;
    let nome = document.getElementById("nome").value;

    if(!data || !hora || !nome) { alert("Preencha todos os campos!"); return; }

    let agendamentos = JSON.parse(localStorage.getItem("agendamentos") || "[]");
    agendamentos.push({nome, servico, preco: precos[servico], data, hora});
    localStorage.setItem("agendamentos", JSON.stringify(agendamentos));

    let telefoneBarbearia = "5511986249563";
    let mensagem = `Olá, meu nome é ${nome}. Quero agendar ${servico} (R$${precos[servico]},00) para o dia ${data} às ${hora}.`;
    window.open(`https://wa.me/${telefoneBarbearia}?text=${encodeURIComponent(mensagem)}`, "_blank");

    atualizarHorarios();
}

function mostrarAgendamentosAdmin() {
    let agendamentos = JSON.parse(localStorage.getItem("agendamentos") || "[]");
    let tbody = document.querySelector("#tabelaAgendamentos tbody");
    tbody.innerHTML = "";

    let totalDia = {};
    agendamentos.forEach(a => {
        let tr = document.createElement("tr");
        tr.innerHTML = `<td>${a.nome}</td><td>${a.servico}</td><td>R$${a.preco},00</td><td>${a.data}</td><td>${a.hora}</td>`;
        tbody.appendChild(tr);

        totalDia[a.data] = (totalDia[a.data] || 0) + a.preco;
    });

    let totalDiv = document.getElementById("totalDia");
    totalDiv.innerHTML = "Total por dia:<br>" + Object.entries(totalDia).map(([d,v]) => `${d}: R$${v},00`).join("<br>");
}