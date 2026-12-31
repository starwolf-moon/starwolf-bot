import { SlashCommandBuilder } from 'discord.js';

export const commands = [
  new SlashCommandBuilder().setName('chat').setDescription('同星引聊天')
    .addStringOption(o => o.setName('message').setDescription('想同星引講嘅內容').setRequired(true).setMaxLength(1500)),
  new SlashCommandBuilder().setName('help').setDescription('查看 STARWOLF 指令及功能'),
  new SlashCommandBuilder().setName('join').setDescription('星引加入你目前所在嘅語音頻道'),
  new SlashCommandBuilder().setName('leave').setDescription('星引離開語音頻道'),
  new SlashCommandBuilder().setName('status').setDescription('查看 STARWOLF 目前功能狀態'),
  new SlashCommandBuilder().setName('profile').setDescription('查看星引的核心人格設定'),
  new SlashCommandBuilder().setName('relationship').setDescription('查看星引與角色之間的關係')
    .addStringOption(o => o.setName('character').setDescription('選擇要查看的角色').setRequired(false)
      .addChoices({name:'皓月',value:'haoyue'},{name:'月糕',value:'yuegao'},{name:'川哥',value:'chuange'},{name:'夜闌',value:'yelan'})),
  new SlashCommandBuilder().setName('remember').setDescription('讓星引保存一項只屬於你自己的記憶')
    .addStringOption(o => o.setName('content').setDescription('你希望星引記住的內容').setRequired(true).setMaxLength(1000)),
  new SlashCommandBuilder().setName('memory').setDescription('查看自己已保存的記憶'),
  new SlashCommandBuilder().setName('forget').setDescription('刪除自己的一項已保存記憶')
    .addIntegerOption(o => o.setName('memory_id').setDescription('輸入 /memory 顯示的記憶編號').setRequired(true).setMinValue(1)),
  new SlashCommandBuilder().setName('voice').setDescription('查看星引目前的語音功能狀態'),
  new SlashCommandBuilder().setName('fun').setDescription('讓星引帶來一點娛樂')
    .addStringOption(o => o.setName('activity').setDescription('選擇娛樂內容').setRequired(true)
      .addChoices({name:'講個笑話',value:'joke'},{name:'出條謎語',value:'riddle'})),
  new SlashCommandBuilder().setName('serverinfo').setDescription('查看目前 Discord 伺服器資訊'),
  new SlashCommandBuilder().setName('userinfo').setDescription('查看 Discord 成員基本資料')
    .addUserOption(o => o.setName('user').setDescription('選擇成員；留空則查看自己').setRequired(false)),
].map(command => command.toJSON());
