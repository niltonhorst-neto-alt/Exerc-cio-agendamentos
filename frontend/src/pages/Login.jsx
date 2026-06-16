import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../services/api'

export default function Login() {

    const navigate =
        useNavigate()

    const [email, setEmail] =
        useState('')

    const [senha, setSenha] =
        useState('')

    async function entrar() {

    const resposta =
        await login(
            email,
            senha
        )

    console.log(resposta)

    if (
        resposta
    ) {

        localStorage.setItem(
            'usuario',
            JSON.stringify(
                resposta
            )
        )

        navigate(
            '/dashboard'
        )

    }

    else {

        alert(
            'Login inválido'
        )

    }

}

    return (

        <div className='login'>

            <h1>Sistema de Agendamento</h1>

            <input
                placeholder='Email'
                value={email}
                onChange={
                    e =>
                        setEmail(
                            e.target.value
                        )
                }
            />

            <input
                type='password'
                placeholder='Senha'
                value={senha}
                onChange={
                    e =>
                        setSenha(
                            e.target.value
                        )
                }
            />

            <button onClick={entrar}>
                Entrar
            </button>

        </div>

    )

}