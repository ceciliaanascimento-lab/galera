document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('js-blog-form');
    const input = document.getElementById('post-input');
    const postsContainer = document.getElementById('js-posts-container');

    // Função para criar o HTML do post
    const createPostElement = (content) => {
        const date = new Date().toLocaleDateString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
        });

        const postCard = document.createElement('article');
        postCard.classList.add('feed__card');
        
        postCard.innerHTML = `
            <p class="feed__text">${content}</p>
            <small class="feed__date">Postado em: ${date}</small>
        `;
        
        return postCard;
    };

    // Evento de envio do formulário
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const postText = input.value.trim();

        if (postText !== "") {
            // Remove a mensagem de "vazio" se for o primeiro post
            if (postsContainer.querySelector('.feed__empty-msg')) {
                postsContainer.innerHTML = '';
            }

            const newPost = createPostElement(postText);
            
            // Adiciona no topo do container
            postsContainer.prepend(newPost);

            // Limpa o input
            input.value = '';
            input.focus();
        }
    });
});