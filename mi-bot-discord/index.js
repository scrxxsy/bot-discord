

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

// cargar evento de bienvenida
require('./events/guildMemberAdd')(client);

client.once('ready', () => {
    console.log(`🟢 Bot conectado como ${client.user.tag}`);
});

// 👇 AQUÍ VA EL TOKEN
client.login("MTUwOTQ5MTA3NzQ2MjIyODk5Mg.GIwV91.IxI9GcCPuyvvjtUyNCbZbvRMa16GqZJHIVeLqs");