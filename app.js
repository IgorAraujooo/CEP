'use strict'

const cepInput = document.getElementById('cep')

// Busca automática quando tiver 8 dígitos
cepInput.addEventListener('input', () => {
    const cep = cepInput.value.replace(/\D/g, '') // remove caracteres não numéricos

    if (cep.length === 8) {
        preencherCampos(cep)
    }
})

async function pegarCep(cep) {
    const url = `https://viacep.com.br/ws/${cep}/json/`
    const response = await fetch(url)
    return await response.json()
}

async function preencherCampos(cep) {
    const endereco = document.getElementById('endereco')
    const bairro = document.getElementById('bairro')
    const cidade = document.getElementById('cidade')
    const estado = document.getElementById('estado')

    // Limpa campos antes de preencher
    endereco.value = ''
    bairro.value = ''
    cidade.value = ''
    estado.value = ''

    try {
        const dados = await pegarCep(cep)

        if (dados.erro) {
            alert('CEP não encontrado!')
            return
        }

        endereco.value = dados.logradouro
        bairro.value = dados.bairro
        cidade.value = dados.localidade
        estado.value = dados.uf

    } catch (error) {
        alert('Erro ao buscar CEP')
        console.log(error)
    }
}