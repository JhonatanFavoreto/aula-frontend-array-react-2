const usuarios = [
  { id: 101, nome: "Aline" },
  { id: 102, nome: "Bruno" }
];

// Seu código aqui
// Resultado esperado: ['<UserCard key="101" nome="Aline" />', '<UserCard key="102" nome="Bruno" />']
const componentesUsuarios = usuarios.map(usuario => `<UserCard key="${usuario.id}" nome="${usuario.nome}" />`);
console.log(componentesUsuarios);
