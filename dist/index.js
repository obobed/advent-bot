import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";
config();
const receiver = new VercelReceiver();
const app = new App({
    token: process.env.BOT_TOKEN,
    signingSecret: process.env.SIGNING_SECRET,
    receiver,
    deferInitialization: true,
});
app.event('member_joined_channel', async ({ event, say }) => {
    app.logger.info('got');
    if (event.channel === process.env.CHANNEL_ID) {
        app.logger.info('join!');
        await say(`hi <@${event.user}>`);
    }
});
export default { fetch: receiver.fetch };
//# sourceMappingURL=index.js.map