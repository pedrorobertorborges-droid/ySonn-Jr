const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

client.once('ready', () => {
  console.log(`Bot online como ${client.user.tag}`);
});

client.on('guildMemberAdd', async (member) => {
  const roleId = process.env.ROLE_ID;

  try {
    await member.roles.add(roleId);
    console.log(`Cargo dado para ${member.user.tag}`);
  } catch (err) {
    console.error('Erro ao dar cargo:', err);
  }
});

client.login(process.env.TOKEN);