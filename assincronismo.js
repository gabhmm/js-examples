const axios = require('axios')

async function buscarCep(cep) {
    try {
        let response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`)
        console.log(response.data)
    } catch(error) {
        console.error("Ocorreu um erro ao buscar o CEP " + cep)
    }
}

buscarCep("99150000")