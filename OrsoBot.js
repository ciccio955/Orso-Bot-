
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

let baci = 0;
let coccole = 0;

client.once('ready', () => {
  console.log(`🐻 ${client.user.tag} è online!`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  const comando = message.content.toLowerCase().trim();

  if (comando === '!amore') {
    message.reply('❤️ OrsoBot vi manda un abbraccio enorme!');
  }

  if (comando === '!bacio') {
    baci++;
    message.reply(`💋 Un bacione! Baci registrati: ${baci}`);
  }

  if (comando === '!coccole') {
    coccole++;
    message.reply(`🧸 Coccole registrate: ${coccole}`);
  }

  if (comando === '!cuore') {
    message.reply('💗 Due cuori, un solo mondo!');
  }

  if (comando === '!gaming') {
    message.reply('🎮 OrsoBot attiva la modalità gaming!');
  }

  if (comando === '!statistiche') {
    message.reply(
      `❤️ Baci: ${baci}\n🧸 Coccole: ${coccole}`
    );
  }
});

client.login(process.env.DISCORD_TOKEN);
