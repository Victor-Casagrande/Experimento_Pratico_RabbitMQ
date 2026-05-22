const { connectAndCreateChannel } = require("./rabbitmq");

async function simularPedidos() {
  const { connection, channel, EXCHANGE_NAME } =
    await connectAndCreateChannel();

  const pedidoComida = {
    tipo: "pedido_comida",
    pedido: 101,
    cliente: "Maria",
    itens: ["Hambúrguer", "Batata"],
  };

  const pedidoPagamento = {
    tipo: "pedido_pagamento",
    pedido: 101,
    valor: 42.5,
  };

  channel.publish(
    EXCHANGE_NAME,
    "comida",
    Buffer.from(JSON.stringify(pedidoComida)),
    { persistent: true },
  );
  console.log(`Pedido de COMIDA enviado:`, pedidoComida);

  channel.publish(
    EXCHANGE_NAME,
    "pagamento",
    Buffer.from(JSON.stringify(pedidoPagamento)),
    { persistent: true },
  );
  console.log(`Pedido de PAGAMENTO enviado:`, pedidoPagamento);

  setTimeout(() => {
    connection.close();
    process.exit(0);
  }, 500);
}

simularPedidos();
