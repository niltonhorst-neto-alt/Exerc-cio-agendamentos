const URL = 'http://localhost:3000'

export async function listarReunioes() {

    const resposta =
        await fetch(
            `${URL}/reunioes`
        )

    return await resposta.json()

}

export async function criarReuniao(dados) {

    const resposta =
        await fetch(
            `${URL}/reunioes`,
            {
                method: 'POST',

                headers: {
                    'Content-Type':
                        'application/json'
                },

                body:
                    JSON.stringify(
                        dados
                    )
            }
        )

    return await resposta.json()

}

export async function excluirReuniao(id) {

    await fetch(
        `${URL}/reunioes/${id}`,
        {
            method: 'DELETE'
        }
    )

}

export async function login(
    email,
    senha
) {

    const resposta =
        await fetch(
            `${URL}/login`,
            {
                method: 'POST',

                headers: {
                    'Content-Type':
                        'application/json'
                },

                body:
                    JSON.stringify({
                        email,
                        senha
                    })
            }
        )

    return await resposta.json()

}