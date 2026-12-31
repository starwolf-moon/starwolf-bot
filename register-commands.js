import 'dotenv/config';
import { REST, Routes } from 'discord.js';
import { commands } from './commands.js';
const { DISCORD_TOKEN, DISCORD_CLIENT_ID, DISCORD_GUILD_ID } = process.env;
if (!DISCORD_TOKEN || !DISCORD_CLIENT_ID) throw new Error('請先設定 DISCORD_TOKEN 及 DISCORD_CLIENT_ID。');
const rest = new REST({ version: '10' }).setToken(DISCORD_TOKEN);
const route = DISCORD_GUILD_ID ? Routes.applicationGuildCommands(DISCORD_CLIENT_ID, DISCORD_GUILD_ID) : Routes.applicationCommands(DISCORD_CLIENT_ID);
await rest.put(route, { body: commands });
console.log(`已註冊 ${commands.length} 個 STARWOLF v0.2 指令。`);
