import ProdutoRepo from "./model-produto.js";

export async function obterTodos() {
  return await ProdutoRepo.findAll();
}

export async function obterProduto(codigo) {
  return await ProdutoRepo.findByPk(codigo);
}

// obterTodos().then((x) => {
//   for (let obj of x) {
//     console.log(JSON.stringify(obj));
//   }
// });

export async function obterNomeQtd(nome, quantidade) {
  return await ProdutoRepo.findAll({
    attributes: ["nome", "quantidade"],
    where: {
      nome: { [Op.Like]: `${nome}%` },
      quantidade: { [Op.gt]: quantidade },
    },
  });
}
