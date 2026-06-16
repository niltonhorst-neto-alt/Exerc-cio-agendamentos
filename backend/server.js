import Fastify from 'fastify'
import cors from '@fastify/cors'
import { Pool } from 'pg'

const servidor = Fastify()

const sql = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'agendamento',
    password: 'senai',
    port: 5432
})

await servidor.register(cors, {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
})

servidor.get('/usuarios', async () => {
    const resultado =
    await sql.query('SELECT * FROM usuarios')
    if (resultado.rows.length === 0) {
        return {
            mensagem: 'Nenhum usuário encontrado'
        }
    }
    return {
        mensagem: 'Consulta realizada com sucesso',
        dados: resultado.rows
    }
})

servidor.get('/reunioes', async () => {
    const resultado =
    await sql.query('SELECT * FROM reunioes')
    if (resultado.rows.length === 0) {
        return {
            mensagem: 'Nenhuma reunião encontrada'
        }
    }
    return {
        mensagem: 'Consulta realizada com sucesso',
        dados: resultado.rows
    }
})

servidor.post('/usuarios', async (request) => {
    const { email, nome, senha } = request.body
    const resultado = await sql.query('insert into usuarios (email,nome, senha) values ($1, $2, $3) returning *', [email, email, senha])
    return {
        mensagem: 'Usuário criado com sucesso',
        dados: resultado.rows[0]
    }
})

servidor.post('/reunioes', async (request) => {
    const { titulo, data_inicio, data_fim, organizador_id } = request.body
    const resultado = await sql.query('INSERT INTO reunioes (titulo, data_inicio, data_fim, organizador_id) VALUES ($1, $2, $3, $4) RETURNING *',
    [titulo, data_inicio, data_fim, organizador_id]
    )
    return {
        mensagem: 'Reunião criada com sucesso',
        dados: resultado.rows[0]
    }
})

servidor.put('/usuarios/:id', async (request, reply) => {
    const { id } = request.params
    const { email, nome, senha } = request.body
    const resultado = await sql.query('update usuarios set email = $1, nome = $2, senha = $3 where id = $4 returning *', [email, nome, senha, id])  
    if (resultado.rowCount === 0) {
        reply.status(404).send({
            mensagem: 'Usuário não encontrado'
        })
    } else {
        return {
            mensagem: 'Usuário atualizado com sucesso',
            dados: resultado.rows[0]
        }
    }
})

servidor.put('/reunioes/:id', async (request, reply) => {
    const { id } = request.params
    const { titulo, data_inicio, data_fim, organizador_id } = request.body
    const resultado = await sql.query('update reunioes set titulo = $1, data_inicio = $2, data_fim = $3, organizador_id = $4 where id = $5 returning *', [titulo, data_inicio, data_fim, organizador_id, id])
    if (resultado.rowCount === 0) {
        reply.status(404).send({
            mensagem: 'Reunião não encontrada'
        })
    } else {
        return {
            mensagem: 'Reunião atualizada com sucesso', 
            dados: resultado.rows[0]
        }
    }
})

servidor.delete('/usuarios/:id', async (request, reply) => {
    const { id } = request.params
    const resultado = await sql.query('delete from usuarios where id = $1 returning *', [id])
    if (resultado.rowCount === 0) {
        reply.status(404).send({
            mensagem: 'Usuário não encontrado'
        })
    } else {
        return {
            mensagem: 'Usuário deletado com sucesso',   
            dados: resultado.rows[0]
        }
    }   
})

servidor.delete('/reunioes/:id', async (request, reply) => {
    const { id } = request.params
    const resultado = await sql.query('delete from reunioes where id = $1 returning *', [id])
    if (resultado.rowCount === 0) {
        reply.status(404).send({
            mensagem: 'Reunião não encontrada'
        })
    } else {
        return {
            mensagem: 'Reunião deletada com sucesso',
            dados: resultado.rows[0]
        }
    }   
})

await servidor.listen({
    port: 3000
})

console.log(
'Servidor rodando http://localhost:3000'
)