import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const token = process.env.SLACK_BOT_TOKEN;
const signingSecret = process.env.SLACK_SIGNING_SECRET;
const appToken = process.env.SLACK_APP_TOKEN;

if (!token || !signingSecret || !appToken) {
    throw new Error("Missing SLACK_BOT_TOKEN, SLACK_SIGNING_SECRET or SLACK_APP_TOKEN in .env");
}

const app = new App({ token, signingSecret, appToken, socketMode: true });

(async () => {
app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel == process.env.CHANNEL_ID) {
        await say(`<@${event.user}> welcome to our circuit slack`)
    }
})

app.message(/brain/i, async ({ message, say }) => {
    if (message.channel == process.env.CHANNEL_ID) {
        await say("me tooo i LOVEEEEE brains")
    }
})

app.command("/brain", async ({ ack, say }) => {
    await ack();
    await say("brains ".repeat(10).trim());
});

await app.start();

app.logger.info("belubot is running")
})();