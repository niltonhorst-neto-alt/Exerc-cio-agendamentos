import { useState } from 'react'

export default function FormReuniao({
    salvar
}) {

    const [titulo, setTitulo] =
        useState('')

    const [inicio, setInicio] =
        useState('')

    const [fim, setFim] =
        useState('')

    async function enviar() {

        await salvar({
            titulo,
            data_inicio: inicio,
            data_fim: fim,
            organizador_id: 1
        })

        setTitulo('')
        setInicio('')
        setFim('')

    }

    return (

        <div>

            <input
                placeholder='Título'
                value={titulo}
                onChange={
                    e =>
                        setTitulo(
                            e.target.value
                        )
                }
            />

            <input
                type='datetime-local'
                onChange={
                    e =>
                        setInicio(
                            e.target.value
                        )
                }
            />

            <input
                type='datetime-local'
                onChange={
                    e =>
                        setFim(
                            e.target.value
                        )
                }
            />

            <button onClick={enviar}>
                Agendar
            </button>

        </div>

    )

}