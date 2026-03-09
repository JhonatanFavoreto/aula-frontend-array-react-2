const notificacoes = [
  { id: 1, mensagem: "Bem-vindo!", lida: false },
  { id: 2, mensagem: "Você tem 1 nova mensagem", lida: false },
  { id: 3, mensagem: "Atualização de sistema", lida: true }
];
const idLida = 2;

// Seu código aqui (Dica: use map com uma condição (if/ternário) dentro)
const novoEstadoNotificacoes = notificacoes.map(notificacao => {
  if (notificacao.id === idLida) {
    return { ...notificacao, lida: true };
  } else {
    return notificacao;
  } });
console.log(novoEstadoNotificacoes);
