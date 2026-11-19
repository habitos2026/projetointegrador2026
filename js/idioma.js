// Função responsável por mudar o idioma da página
export function mudarIdioma() {

    // Seleciona todos os elementos HTML que possuem o atributo data-pt
    const elementos = document.querySelectorAll('[data-pt]');

    // Busca o botão responsável pela troca de idioma através do ID
    const botao = document.getElementById('btn-lang');

    // Pega o idioma atual definido na tag HTML
    const idioma = document.documentElement.lang;

    // Mostra no console qual idioma está sendo utilizado
    console.log(`idioma na funcao: ${idioma}`);

    // Verifica se o idioma atual é português do Brasil
    if (idioma === 'pt-BR') {

        // Percorre todos os elementos selecionados, um por um
        elementos.forEach(el => {

            // Verifica se o elemento atual é a tag TITLE
            if (el.tagName === 'TITLE') {

                // Altera o conteúdo do elemento para o texto em inglês
                el.innerText = el.getAttribute('data-en');

            } else {

                // Altera o texto dos demais elementos para inglês
                el.innerText = el.getAttribute('data-en');
            }
        });
        document.documentElement.lang = 'en';
        localStorage.setItem('idiomaSite', 'en'); // Salva a preferência
        if (botao) botao.innerText = 'Português';
       
    } else {
        elementos.forEach(el => {
            el.innerText = el.getAttribute('data-pt');
        });
        document.documentElement.lang = 'pt-BR';
        localStorage.setItem('idiomaSite', 'pt-BR'); // Salva a preferência
        if (botao) botao.innerText = 'English';
       
    }
}

// Função responsável por traduzir a página de acordo com o idioma recebido
export function traduzirPagina(idioma) {

    // Seleciona todos os elementos HTML que possuem o atributo data-pt
    const elementos = document.querySelectorAll('[data-pt]');

    // Busca o botão responsável pela troca de idioma através do ID
    const botao = document.getElementById('btn-lang');

    // Mostra no console qual idioma foi recebido pela função
    console.log(`funcao traducao: ${idioma}`);

    // Verifica se o idioma recebido é português do Brasil
    if (idioma === 'pt-BR') {

        // Percorre todos os elementos selecionados
        elementos.forEach(el => {

            // Altera o texto de cada elemento para sua versão em português
            el.innerText = el.getAttribute('data-pt');
        });

        // Define o idioma da página como português do Brasil
        document.documentElement.lang = 'pt-BR';

        // Se o botão existir, altera seu texto para English
        if (botao) botao.innerText = 'English';

    } else {

        // Percorre todos os elementos selecionados
        elementos.forEach(el => {

            // Verifica se o elemento atual é a tag TITLE
            if (el.tagName === 'TITLE') {

                // Altera o conteúdo do título para inglês
                el.innerText = el.getAttribute('data-en');

            } else {

                // Altera o texto dos demais elementos para inglês
                el.innerText = el.getAttribute('data-en');
            }
        });

        // Define o idioma da página como inglês
        document.documentElement.lang = 'en';

        // Se o botão existir, altera seu texto para Português
        if (botao) botao.innerText = 'Português';
    }
}