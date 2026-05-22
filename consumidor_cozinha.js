const { connectAndCreateChannel } = require("./rabbitmq");

async function iniciarCozinha() {
  const { channel, EXCHANGE_NAME } = await connectAndCreateChannel();
  const QUEUE_NAME = "fila_cozinha";
  const ROUTING_KEY = "comida";

  await channel.assertQueue(QUEUE_NAME, { durable: true });

  await channel.bindQueue(QUEUE_NAME, EXCHANGE_NAME, ROUTING_KEY);

  channel.prefetch(1);

  console.log(
    `Aguardando pedidos em '${QUEUE_NAME}'. Para sair pressione CTRL+C`,
  );

  channel.consume(
    QUEUE_NAME,
    (mensagem) => {
      if (mensagem !== null) {
        const conteudo = JSON.parse(mensagem.content.toString());
        console.log(
          `\nRecebeu pedido #${conteudo.pedido} para ${conteudo.cliente}.`,
        );
        console.log(`Preparando: ${conteudo.itens.join(", ")}...`);

        setTimeout(() => {
          console.log(`Pedido #${conteudo.pedido} finalizado!`);
          channel.ack(mensagem);
        }, 3000);
      }
    },
    { noAck: false },
  );
}

iniciarCozinha();
