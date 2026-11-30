const express = require("express"); 
const app = express(); 
app.use(express.json());

let produtos = [
{ id: 1, nome: "lapis",  preco: 1 },
{ id: 2, nome: "borracha", preco: 0.5 },
{ id: 3, nome: "caneta", preco: 2 },
];
let proximoId = 4;

app.get("/produtos", (req, res) => {
    res.json(produtos);
})

app.get("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1
    for ( let i = 0; i < produtos.length; i++){
        if (produtos[i].id === id){
            posicao = i
        }
    }

    if (posicao !== -1) { 
        res.status(200).json(produtos[posicao]);
    } else {
        res.status(404).json({message: "produto nao encontrado"});
    }
})

app.post("/produtos", (req, res) => {
    let novoproduto = {
        id: proximoId,
        nome: req.body.nome,
        preco: req.body.preco,
    };
    proximoId++;
    produtos.push(novoproduto);
    res.status(201).json(novoproduto);
})

app.put("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;
    for (let i =  0; i < produtos.length; i++){
        if(produtos[i].id === id){ 
            posicao = i;
        }
    }
    if (posicao !== -1){
        produtos[posicao].nome = req.body.nome;
        produtos[posicao].preco = req.body.preco;
        res.status(200).json(produtos[posicao]);
    }else{
        res.status(404).json({message: "propdoto nao encojtrado"});
    }
})


app.delete("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;
    for (let i =  0; i < produtos.length; i++){
        if(produtos[i].id === id){ 
            posicao = i;
        }
    }if (posicao !== -1) {
        produtos.splice(posicao, 1);
        res.status(200).json(produtos[posicao])
    }else{
        res.status(404).json({message: "perosuyto nao entorncado"})
    }
})




app.listen(3000, () => {
    console.log("rodando na porta 3000")
})