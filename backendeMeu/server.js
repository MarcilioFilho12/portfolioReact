import express from 'express'

const app = express()
app.use(express.json())



const user = []


app.post('/users', (request, response) => {
    user.push(request.body)

    response.status(201).json({
        message:'Usuário criado com sucesso',
        user: request.body
    })
})


app.get('/users', (request, response) => {
      response.status(200).json(user)
})

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000')
})