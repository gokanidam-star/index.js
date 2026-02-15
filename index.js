const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates
  ]
});

const token = "MTQ3MjM2MDg4ODgzNjI5Njg3OQ.G7UHTC.UggBWyFiIQ5JFhPIHNwMS9lkruL4nUr2t6_q40";

client.on("messageCreate", async (message) => {
  if (!message.content.startsWith("!çek")) return
