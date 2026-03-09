const categorias = ["Eletrônicos", "Roupas", "Livros"];

// Seu código aqui
// Resultado esperado: ["<li>Eletrônicos</li>", "<li>Roupas</li>", "<li>Livros</li>"]
const categoriasJSX = categorias.map(categoria => `<li>${categoria}</li>`);
console.log(categoriasJSX);
