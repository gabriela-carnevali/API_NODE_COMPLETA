import express from 'express'

const app = express ()

app.use(express.json())

const livro = [
    {
        isbn:1,
        titulo_livro: "Java: Como Programar",
        ano_publicacao: 2002,
        editora: "Saber"

    },
    {
        isbn: 2,
        titulo_livro: "Java: Como Programar de Verdade",
        ano_publicacao: 2010,
        editora: "Saber"
    }
]

function buscarLivro(isbn) {
    return livro.findIndex (livro => {
        return livro.isbn === Number (isbn)
    })
}

app.get('/', (req, res) => {
    res.status(200).send("Biblioteca Saber e Cia")
})

app.get ('/livro', (req, res) => {
    res.status(200).json(livro)
})

app.get('/livro/:isbn', (req,res) => {
    const index = buscarLivro(req.params.isbn)
    res.status(200).json(livro[index])
})

app.post('/livro', (req, res) => {
    livro.push(req.body)
    res.status(201).json(req.body)
})

app.put('/livro/:isbn', (req, res) => {
    const index = buscarLivro(req.params.isbn)
    livro[index].titulo_livro = req.body.titulo_livro
    livro[index].editora = req.body.editora
    livro[index].ano_publicacao = req.body.ano_publicacao

    res.status(200).json(livro[index])

})

app.delete('/livros/:isbn', (req, res) => {
    const index = buscarLivro(req.params.isbn)

    livro.splice(index, 1)

    res.status(200).send ("Livro removido com sucesso.")
})

const autor = [
    {
        id_autor: 123,
        nome_autor: "Celso",
        nacionalidade: "Brasileiro"
    },
    {
        id_autor: 321,
        nome_autor: "Marlon",
        nacionalidade: "Americano"
    }
]

function buscarAutor(id_autor) {
    return autor.findIndex (autor => {
        return autor.id_autor === Number (id_autor)
    })
}

app.get ('/autor', (req, res) => {
    res.status(200).json(autor)
})

app.get('/autor/:id_autor', (req,res) => {
    const index = buscarAutor(req.params.id_autor)
    res.status(200).json(autor[index])
})

app.post('/autor', (req, res) => {
    autor.push(req.body)
    res.status(201).json(req.body)
})

app.put('/autor/:id_autor', (req, res) => {
    const index = buscarAutor(req.params.id_autor)
    autor[index].nome_autor = req.body.nome_autor
    autor[index].nacionalidade = req.body.nacionalidade

    res.status(200).json(autor[index])

})

app.delete('/autor/:id_autor', (req, res) => {
    const index = buscarAutor(req.params.id_autor)

    autor.splice(index, 1)

    res.status(200).send ("Autor removido com sucesso.")
})

const autor_livro = [
    {
        isbn: 1,
        id_autor: 123
    },
    {
        isbn: 2,
        id_autor: 321
    }
]

function buscarAutorLivro (isbn) {
    return autor_livro.findIndex (autor_livro => {
        return autor_livro.isbn === Number (isbn)
    })
}

app.get ('/autorlivro', (req, res) => {
    res.status(200).json(autor_livro)
})

app.get ('/autorlivro/:isbn', (req, res) => {
    const index = buscarAutorLivro (req.params.isbn)
    res.status(200).json(autor_livro[index])
})

app.post ('/autorlivro', (req, res) => {
    autor_livro.push(req.body)
    res.status(201).json (req.body)
})

app.put ('/autorlivro/:isbn', (req, res) => {
    const index = buscarAutorLivro (req.params.isbn)
    autor_livro[index].id_autor = req.body.id_autor
    res.status(200).json (autor_livro[index])
})

app.delete ('/autorlivro/:isbn', (req, res) => {
    const index = buscarAutorLivro (req.params.isbn)

    autor_livro.splice (index, 1)

    res.status(200).send ("Registro excluído com sucesso")

})

const exemplar = [
    {
        id_exemplar: 1,
        status_exemplar: "Em Manutenção",
        isbn: 1
    },
    {
        id_exemplar: 2,
        status_exemplar: "Disponível",
        isbn: 2
    }
]

function buscarExemplar (id_exemplar) {
    return exemplar.findIndex (exemplar => {
        return exemplar.id_exemplar === Number (id_exemplar)
    })
}

app.get ('/exemplar', (req, res) => {
    res.status(200).json(exemplar)
})

app.get ('/exemplar/:id_exemplar', (req, res) => {
    const index = buscarExemplar (req.params.id_exemplar)
    res.status(200).json(exemplar[index])
})

app.post ('/exemplar', (req, res) => {
    exemplar.push (req.body)
    res.status(201).json (req.body)
})

app.put ('/exemplar/:id_exemplar', (req, res) => {
    const index = buscarExemplar (req.params.id_exemplar)
    exemplar[index].status_exemplar = req.body.status_exemplar
    exemplar[index].isbn = req.body.isbn

    res.status(200).json(exemplar[index])
})

app.delete ('/exemplar/:id_exemplar', (req, res) => {
    const index = buscarExemplar (req.params.id_exemplar)

    exemplar.splice(index, 1)

    res.status(200).send ("Exemplar excluído com sucesso")
})

const membro = [
    {
        id_membro: 101,
        nome_membro: "Ana Silva",
        endereco: "Rua A, 123",
        telefone: "11-98765-4321"
    },
    {
        id_membro: 102,
        nome_membro: "Bruno Costa",
        endereco: "Rua B, 456",
        telefone: "11-91234-5678"
    },
    {
        id_membro: 103,
        nome_membro: "Carla Dias",
        endereco: "Rua C, 789",
        telefone: "11-95555-4444"
    }
]

function buscarMembro (id_membro) {
    return membro.findIndex (membro => {
        return membro.id_membro === Number (id_membro)
    })
}
app.get ('/membro', (req, res) => {
    res.status(200).json (membro)
})

app.get ('/membro/:id_membro', (req, res) => {
    const index = buscarMembro (req.params.id_membro)
    res.status(200).json (membro[index])
})

app.post ('/membro', (req, res) => {
    membro.push (req.body)
    res.status(201).json (req.body)
})

app.put ('/membro/:id_membro', (req, res) => {
    const index = buscarMembro (req.params.id_membro)
    membro[index].nome_membro = req.body.nome_membro
    membro[index].endereco = req.body.endereco
    membro[index].telefone = req.body.telefone

    res.status(200).json (membro[index])
})

app.delete ('/membro/:id_membro', (req, res) => {
    const index = buscarMembro (req.params.id_membro)

    membro.splice(index, 1)

    res.status(200).send ("Membro excluído com sucesso")
})

const emprestimo = [
    {
        id_emprestimo: 1,
        data_emprestimo: "2025-10-10",
        data_devolucao: "2025-10-20",
        data_devolucao_efetiva: null,
        id_exemplar: 1,
        id_membro: 102
    },
    {
        id_emprestimo: 2,
        data_emprestimo: "2025-10-12",
        data_devolucao: "2025-10-22",
        data_devolucao_efetiva: null,
        id_exemplar: 1,
        id_membro: 103
    }
]

function buscarEmprestimo (id_emprestimo) {
    return emprestimo.findIndex (emprestimo => {
        return emprestimo.id_emprestimo === Number (id_emprestimo)
    })
}

app.get ('/emprestimo', (req, res) => {
    res.status(200).json (emprestimo)
})

app.get ('/emprestimo/:id_emprestimo', (req, res) => {
    const index = buscarEmprestimo (req.params.id_emprestimo)
    res.status(200).json (emprestimo[index])
})

app.post ('/emprestimo', (req, res) => {
    emprestimo.push (req.body)
    res.status(200).json (req.body)
})

app.put ('/emprestimo/:id_emprestimo', (req, res) => {
    const index = buscarEmprestimo (req.params.id_emprestimo)
    emprestimo[index].data_emprestimo = req.body.data_emprestimo
    emprestimo[index].data_devolucao = req.body.data_devolucao
    emprestimo[index].id_exemplar = req.body.id_exemplar
    emprestimo[index].id_membro = req.body.id_membro

    res.status(200).json (emprestimo[index])
})

app.delete ('/emprestimo/:id_emprestimo', (req, res) => {
    const index = buscarEmprestimo (req.params.id_emprestimo)

    emprestimo.splice(index, 1)

    res.status(200).send ("Empréstimo excluído com sucesso")
})

export default app