// bot.js
// Simple Slack bot using Bolt framework

const { App } = require('@slack/bolt');

// Replace with your actual Slack bot token and signing secret
const SLACK_BOT_TOKEN = process.env.SLACK_BOT_TOKEN || 'xoxb-your-bot-token';
const SLACK_SIGNING_SECRET = process.env.SLACK_SIGNING_SECRET || 'your-signing-secret';

const app = new App({
  token: SLACK_BOT_TOKEN,
  signingSecret: SLACK_SIGNING_SECRET,
});

// Respond to /hello command
app.command('/hello', async ({ command, ack, say }) => {
  await ack();
  await say(`Hello, <@${command.user_id}>!`);
});

// Log all messages from channels
app.event('message', async ({ event, context }) => {
  // Ignore bot messages
  if (event.subtype === 'bot_message') return;
  console.log(`Message from ${event.user}: ${event.text}`);
});

(async () => {
  await app.start(process.env.PORT || 3000);
  console.log('⚡️ Slack bot is running!');
})();
