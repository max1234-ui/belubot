import { App } from "@slack/bolt";
import { config } from "dotenv";
import { channel } from "node:diagnostics_channel";

config();


const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET,
});

(async () => {
app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel == process.env.CHANNEL_ID) {
        await say(`<@${event.user}> welcome to our circuit slack`)
    }
})

app.message(/brain/i, async ({ message, say}) =>{
    if (message.channel == process.env.CHANNEL_ID) {
        await say("me tooo i LOVEEEEE brains")
    }
})
await app.start(process.env.PORT || 3000);

app.logger.info("belubot is running")
})();