const { connectAndCreateChannel } = require("./rabbitmq");

async function iniciarCaixa() {
  const { channel, EXCHANGE_NAME } = await connectAndCreateChannel();
  const QUEUE_NAME = "fila_pagamento";
  const ROUTING_KEY = "pagamento";

  await channel.assertQueue(QUEUE_NAME, { durable: true });
  await channel.bindQueue(QUEUE_NAME, EXCHANGE_NAME, ROUTING_KEY);
  channel.prefetch(1);

  console.log(
    `Aguardando pagamentos em '${QUEUE_NAME}'. Para sair pressione CTRL+C`,
  );

  channel.consume(
    QUEUE_NAME,
    (mensagem) => {
      if (mensagem !== null) {
        const conteudo = JSON.parse(mensagem.content.toString());
        console.log(`\nRecebeu cobrança do pedido #${conteudo.pedido}.`);
        console.log(`Processando R$ ${conteudo.valor}...`);

        setTimeout(() => {
          console.log(`Pagamento do pedido #${conteudo.pedido} aprovado!`);
          channel.ack(mensagem);
        }, 1500);
      }
    },
    { noAck: false },
  );
}

iniciarCaixa();
