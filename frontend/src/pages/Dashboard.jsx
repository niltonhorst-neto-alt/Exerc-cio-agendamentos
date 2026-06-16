import { useEffect, useState } from 'react'
import {listarReunioes, criarReuniao, excluirReuniao} from '../services/api'
import FormReuniao from '../components/FormReuniao'

export default function Dashboard() {
    const [reunioes, setReunioes] = useState([])

    async function carregar() {
        try {
            const dados = await listarReunioes()
            console.log(dados)
            
            setReunioes(
                Array.isArray(dados)
                    ? dados
                    : dados.dados || []
            )
        } catch (erro) {
            console.error('Erro ao carregar reuniões:', erro)
        }
    }

    useEffect(() => {
    async function carregar() {
        try {
            const dados = await listarReunioes()
            setReunioes(Array.isArray(dados) ? dados : dados.dados || [])
        } catch (erro) {
            console.error('Erro:', erro)
        }
    }

    carregar() }, [])

    async function salvar(dados) {
        try {
            await criarReuniao(dados)
            carregar() 
        } catch (erro) {
            console.error('Erro ao salvar reunião:', erro)
        }
    }

    async function apagar(id) {
        const confirmar = window.confirm("Tem certeza que deseja excluir esta reunião?")
        if (!confirmar) return

        try {
            await excluirReuniao(id)
            carregar()
        } catch (erro) {
            console.error('Erro ao apagar reunião:', erro)
        }
    }
    return (
        <div>
            <h1>Reuniões</h1>

            <FormReuniao salvar={salvar} />

            {reunioes.map(r => (
                <div key={r.reuniao_id || r.id}>
                    <h3>{r.titulo}</h3>
                    <p>{r.nome}</p>
                    
                    <button onClick={() => apagar(r.reuniao_id || r.id)}>
                        Excluir
                    </button>
                </div>
            ))}
        </div>
    )
}