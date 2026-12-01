const formulario = document.getElementById("form-pedido");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Capturar os valores
    let cliente = document.getElementById("cliente").value.trim();
    let cpf = document.getElementById("cpf").value.trim();
    let produto = document.getElementById("produto").value.trim();
    let precoTexto = document.getElementById("preco").value.trim();
    let quantidade = Number(document.getElementById("quantidade").value);

    let erro = document.getElementById("erro");
    let resultado = document.getElementById("resultado");

    
    erro.textContent = "";
    resultado.innerHTML = "";

    if (cliente === "" || cpf === "" || produto === "" || precoTexto === "") {
        erro.textContent = "Preencha todos os campos.";
        return;
    }

    if (cpf.length !== 14 || !cpf.includes("-")) {
        erro.textContent = "CPF inválido.";
        return;
    }

    if (quantidade <= 0) {
        erro.textContent = "A quantidade deve ser maior que zero.";
        return;
    }

    cliente = cliente.toUpperCase();

    // Converter preço
    let preco = Number(
        precoTexto.replace("R$", "").trim().replace(",", ".")
    );

    if (!Number.isFinite(preco) || preco <= 0) {
        erro.textContent = "Preço inválido.";
        return;
    }

    // Subtotal
    let subtotal = preco * quantidade;

    //Desconto de 10%
    let desconto = quantidade >= 10 ? subtotal * 0.10 : 0;

    // Frete
    let frete = (subtotal - desconto) >= 200 ? 0 : 15;

    let total = subtotal - desconto + frete;

    // Formatar valores em reais
    function formatar(valor) {
        return valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    // Datas
    let hoje = new Date();

    let vencimento = new Date(hoje);
    vencimento.setDate(vencimento.getDate() + 30);

    function formatarData(data) {
        return data.toLocaleDateString("pt-BR");
    }

    // Mostrar resultado
    resultado.innerHTML = `
        <h2>Resumo do Pedido</h2>

        <p><strong>Cliente:</strong> ${cliente}</p>
        <p><strong>CPF:</strong> ${cpf}</p>
        <p><strong>Produto:</strong> ${produto}</p>
        <p><strong>Quantidade:</strong> ${quantidade}</p>

        <p><strong>Subtotal:</strong> ${formatar(subtotal)}</p>
        <p><strong>Desconto:</strong> ${formatar(desconto)}</p>

        <p><strong>Frete:</strong> ${frete === 0 ? "Grátis" : formatar(frete)}</p>

        <p><strong>Total a pagar:</strong> ${formatar(total)}</p>

        <hr>

        <p><strong>Emissão:</strong> ${formatarData(hoje)}</p>
        <p><strong>Vencimento:</strong> ${formatarData(vencimento)}</p>
    `;
});
