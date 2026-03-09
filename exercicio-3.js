const comentarios = [
  { id: 1, texto: "Ótimo post!" },
  { id: 2, texto: "Não gostei." },
  { id: 3, texto: "Me ajudou muito, valeu!" }
];
const idExcluido = 2;

// Seu código aqui
const novoEstadoComentarios = comentarios.filter(comentario => comentario.id !== idExcluido);
console.log(novoEstadoComentarios);
