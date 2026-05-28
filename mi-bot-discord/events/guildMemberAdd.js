const { EmbedBuilder } = require('discord.js');

module.exports = (client) => {

client.on('guildMemberAdd', async (member) => {

    // 🎭 AUTOROL
    const autorol = member.guild.roles.cache.find(
        r => r.name === 'Usuario No-Whitelist'
    );

    if (autorol) {
        member.roles.add(autorol).catch(err => {
            console.log('❌ Error al dar autorol:', err);
        });
    }

    const canal = member.guild.channels.cache.find(
        c => c.name === 'bienvenidas'
    );

    if (!canal) return;

    const embed = new EmbedBuilder()
        .setColor('#2ecc71')
        .setTitle(`Bienvenido a ${member.guild.name}`)
        .setDescription(
            `👤 ${member}\n\n` +
            `🏙️ Te has unido al servidor de la comunidad\n\n` +
            `⚠️ Para acceder al servidor es obligatorio completar la **whitelist**\n` +
            `📌 Revisa el canal de normas antes de continuar\n` +
            `🔐 Sin whitelist no tendrás acceso al servidor`
        )
        .addFields(
            {
                name: '🔐 Estado de whitelist',
                value: 'No completada',
                inline: true
            },
            {
                name: '📄 Normativas',
                value: 'Obligatorio leer',
                inline: true
            },
            {
                name: '👥 Usuarios en Discord',
                value: `${member.guild.memberCount}`,
                inline: false
            },
            {
                name: '🎭 Rol inicial',
                value: 'Usuario No-Whitelist',
                inline: false
            }
        )
        .setThumbnail(member.user.displayAvatarURL({ size: 512 }))
        .setFooter({
            text: 'Sistema de acceso controlado',
            iconURL: member.guild.iconURL()
        })
        .setTimestamp();

    canal.send({
        content: `Nuevo usuario registrado: ${member}`,
        embeds: [embed]
    });

    console.log(`👤 JOIN: ${member.user.tag}`);
});

};