document.addEventListener('DOMContentLoaded', function(){
    const searchInput = document.querySelector('#searchInput')
    const devsList = document.querySelector('#devs')

    function renderDevs(devs){
        devsList.innerHTML = '' //Limpa a lista antes de exibir novos resultados

        devs.forEach(dev => {
            const card = document.createElement('div')
            card.classList.add('card')

            card.innerHTML = `
                <img src="${dev.avatar_url}" alt="${dev.login}">
                <h3>${dev.login}</h3>
                <p>${dev.bio ? dev.bio : 'sem descrição'}</p>
            `

            devsList.appendChild(card)
        });
    }

    fetch('https://api.github.com/users?per_page=8')
        .then(Response => Response.json())
        .then(devs => {
            console.log(devs)
            renderDevs(devs)
        })
        .catch(error => {
            console.error('Erro ao carregar os desenvolvedores iniciais:', error)
            devsList.innerHTML = `<p>Falha ao carregar os desenvolvedores iniciais. Tente novamente</p>`
        })
})