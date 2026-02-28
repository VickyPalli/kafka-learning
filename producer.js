const { kafka } = require("./client");
const readline = require("readline");

async function init() {
  const producer = kafka.producer();

  console.log("Producer connecting...");
  await producer.connect();

  console.log("message sending to kafka");

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.setPrompt(">");
  rl.prompt();

  rl.on("line", async (line) => {
    const [driverName, location] = line.split(" ");
    await producer.send({
      topic: "rider-updates",
      messages: [
        {
          key: "driver-location-update",
          value: JSON.stringify({ name: driverName, location }),
          partition: location.toLocaleLowerCase() === "north" ? 0 : 1,
        },
      ],
    });
  });

  rl.on("close", async () => {
    console.log("Producer disconnected");
    await producer.disconnect();
  });
}

init();
