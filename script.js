
function Verificar() {
    let idade = document.getElementById("idade").value;
    if (idade >=18) {
        document.getElementById("resposta").innerText= "Maior de Idade";
    } else {
        document.getElementById("resposta").innerText= "Menor de Idade";
    }
}

