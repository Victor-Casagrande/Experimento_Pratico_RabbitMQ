const amqp = require("amqplib");

const RABBITMQ_URL = "amqp://localhost";
const EXCHANGE_NAME = "exchange_pedidos";
const EXCHANGE_TYPE = "direct";

async function connectAndCreateChannel() {
  try {
    console.log("Tentando conectar ao RabbitMQ...");
    const connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();

    await channel.assertExchange(EXCHANGE_NAME, EXCHANGE_TYPE, {
      durable: true,
    });

    console.log(`Conectado ao RabbitMQ. Exchange '${EXCHANGE_NAME}' pronta.`);

    return { connection, channel, EXCHANGE_NAME };
  } catch (error) {
    console.error("Erro ao conectar no RabbitMQ:", error);
    process.exit(1);
  }
}

module.exports = { connectAndCreateChannel };
