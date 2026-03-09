const estadoCarrinho = [
  { id: "p1", nome: "Cadeira Gamer", quantidade: 1 },
  { id: "p2", nome: "Monitor", quantidade: 2 },
  { id: "p3", nome: "Cabo HDMI", quantidade: 3 }
];

// Seu código aqui
const totalDeItensNoCarrinho = estadoCarrinho.reduce((total, item) => total + item.quantidade, 0);
console.log(totalDeItensNoCarrinho);
