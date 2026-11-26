const formulario = document.getElementById('formulario');

const nome = document.getElementById('nome');

const mensagem = document.getElementById('mensagem');

const resultado = document.getElementById('resultado');

formulario.addEventListener('submit', async (event) => {

    event.preventDefault();

    let personagem = nome.value.trim();

    if (personagem === '') {
        mensagem.textContent = 'Digite o nome de um personagem.';
        mensagem.className = 'mensagem erro';
        return;
    }

    mensagem.textContent = 'Buscando personagem...';
    mensagem.className = 'mensagem carregando';

    resultado.style.display = 'none';

    try {

        const resposta = await fetch(`https://dragonball-api.com/api/characters?name=${encodeURIComponent(personagem)}`);

        const dados = await resposta.json();

        if (dados.length === 0) {
            mensagem.textContent = 'Personagem não encontrado!';
            mensagem.className = 'mensagem erro';
            return;
        }

        const personagemEncontrado = dados[0];

        document.getElementById('imagem').src = personagemEncontrado.image;

        document.getElementById('imagem').alt = personagemEncontrado.name;

        document.getElementById('nome-personagem').textContent = personagemEncontrado.name;

        document.getElementById('genero').value = personagemEncontrado.gender;

        document.getElementById('ki').value = personagemEncontrado.ki;

        document.getElementById('maxki').value = personagemEncontrado.maxKi;

        document.getElementById('raca').value = personagemEncontrado.race;

        document.getElementById('afiliacao').value = personagemEncontrado.affiliation;

        resultado.style.display = 'block';

        mensagem.textContent = '';

    } catch (erro) {

        mensagem.textContent = 'Erro ao consultar a API. Verifique sua conexão.';

        mensagem.className = 'mensagem erro';

        console.error(erro);

    }

});
