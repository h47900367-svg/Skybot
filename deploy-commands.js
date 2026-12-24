
const rest = new REST({ version: '10' }).setToken(DISCORD_TOKEN);

try {
  const route = GUILD_ID
    ? Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID)
    : Routes.applicationCommands(CLIENT_ID);

  // Preserve Discord's existing Entry Point command
  const existingCommands = await rest.get(route);
  const entryPointCommands = existingCommands.filter(
    command => command.type === 4
  );

  // Register bot commands without removing Entry Point
  await rest.put(route, {
    body: [...entryPointCommands, ...commands]
  });

  console.log(`Successfully registered ${commands.length} bot commands.`);
  console.log(`Preserved ${entryPointCommands.length} Entry Point command(s).`);

} catch (error) {
  console.error('Command registration failed:', error);
  process.exit(1);
}
