import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        app.logger.info('got');
        if (event.channel === process.env.CHANNEL_ID) {
            app.logger.info('join!');
            await say(`hi <@${event.user}>`);
        }
    })
    await app.start(process.env.PORT || 3000);

    app.logger.info('running!');
})();