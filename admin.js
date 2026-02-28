const { kafka } = require("./client");
async function init() {
  const admin = kafka.admin();
  console.log("Kafka admin connecting...");

  admin.connect();
  console.log("Kafka admin connected successfully");

  //creating kafka topics
  console.log("Creating Kafka Topic [rider-updates]...");
  await admin.createTopics({
    topics: [
      {
        topic: "rider-updates",
        numPartitions: 2,
      },
    ],
  });
  console.log("Created Kafka Topic [rider-updates] successfully");

  // admin connection closed
  console.log("Admin disconnecting");
  await admin.disconnect();
}

init();
