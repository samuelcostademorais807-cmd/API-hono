import { Hono } from 'hono'

const app = new Hono()

let data: {}[] = []

const user = { 
    id: 1,
    name: 'John Doe'
 }

app.get('/', async c => {
    c.header("mensagem-customizada","bom dia,boa noite,boa tarde e boa madrugada pra voce")

    return c.json("boa tarde")
})

app.get('/user', async c => {
    return c.json(user)
})

app.post('/informacoes', async c => {
    const obj = await c.req.json()
    data.push(obj)
    return c.json({status: "recebido"}, 201)
})

export default app