function calcular() {
    const qtdeArroz    = Number(document.getElementById("qtdeArroz").value)    || 0;
    const qtdeFeijao   = Number(document.getElementById("qtdeFeijao").value)   || 0;
    const qtdeOleo     = Number(document.getElementById("qtdeOleo").value)     || 0;
    const qtdeMacarrao = Number(document.getElementById("qtdeMacarrao").value) || 0;

    let pontos = (qtdeArroz * 10) + (qtdeFeijao * 8) + (qtdeOleo * 4) + (qtdeMacarrao * 2);

    const cor = document.getElementById("cor").value;
    let metaKit, metaSuplemento;

    if      (cor === "amarela")  { metaKit = 54; metaSuplemento = 27; }
    else if (cor === "cinza")    { metaKit = 51; metaSuplemento = 26; }
    else if (cor === "laranja")  { metaKit = 21; metaSuplemento = 11; }
    else if (cor === "marrom")   { metaKit = 88; metaSuplemento = 44; }
    else if (cor === "preta")    { metaKit = 60; metaSuplemento = 30; }
    else if (cor === "rosa")     { metaKit = 44; metaSuplemento = 22; }
    else if (cor === "roxo")     { metaKit = 42; metaSuplemento = 21; }
    else if (cor === "verde")    { metaKit = 61; metaSuplemento = 31; }
    else if (cor === "vermelho") { metaKit = 32; metaSuplemento = 16; }

    const metaLeite  = metaKit;
    const metaSangue = metaSuplemento;

    // Kit Alimentação
    const kitAlimentacao = Number(document.getElementById("kitAlimentacao").value) || 0;
    if (kitAlimentacao >= metaKit) {
        pontos += 5000;
        if (kitAlimentacao > metaKit) {
            pontos += (kitAlimentacao - metaKit) * (5000 / metaKit);
        }
    } else {
        pontos += kitAlimentacao * (5000 / metaKit);
    }

    // Suplemento
    const qtdeLatas = Number(document.getElementById("qtdeLatas").value) || 0;
    if (qtdeLatas >= metaSuplemento) {
        pontos += 5000;
        if (qtdeLatas > metaSuplemento) {
            pontos += (qtdeLatas - metaSuplemento) * (5000 / metaSuplemento);
        }
    } else {
        pontos += qtdeLatas * (5000 / metaSuplemento);
    }

    // Leite
    const qtdeLeites = Number(document.getElementById("qtdeLeites").value) || 0;
    if (qtdeLeites >= metaLeite) {
        pontos += 5000;
        if (qtdeLeites > metaLeite) {
            pontos += (qtdeLeites - metaLeite) * (5000 / metaLeite);
        }
    } else {
        pontos += qtdeLeites * (5000 / metaLeite);
    }

    // Doação de Sangue
    const qtdeSangue = Number(document.getElementById("qtdeSangue").value) || 0;
    if (qtdeSangue >= metaSangue) {
        pontos += 5000;
        if (qtdeSangue > metaSangue) {
            pontos += (qtdeSangue - metaSangue) * (5000 / metaSangue);
        }
    } else {
        pontos += qtdeSangue * (5000 / metaSangue);
    }

    document.getElementById("resultado").innerText =
        "Pontuação total: " + Math.round(pontos).toLocaleString("pt-BR") + " pontos";
}
