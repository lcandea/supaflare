import {
    Bot,
    webhookCallback,
} from "https://deno.land/x/grammy@v1.40.0/mod.ts";

const TELEGRAM_BOT_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN");
const FUNCTION_SECRET = Deno.env.get("FUNCTION_SECRET");
const TELEGRAM_OWNER_ID = Deno.env.get("TELEGRAM_OWNER_ID");

if (!TELEGRAM_BOT_TOKEN) {
    throw Error("TELEGRAM_BOT_TOKEN is not set");
}

export const bot = new Bot(TELEGRAM_BOT_TOKEN);
const handleUpdate = webhookCallback(bot, "std/http");

export const handleRequest = async (req: Request): Promise<Response> => {
    try {
        if (!FUNCTION_SECRET) {
            throw Error("FUNCTION_SECRET is not set");
        }

        const url = new URL(req.url);
        const secret = url.searchParams.get("secret");
        if (secret !== FUNCTION_SECRET) {
            return new Response("not allowed", { status: 405 });
        }
        return await handleUpdate(req);
    } catch (err) {
        console.error(err);
        return new Response(err as string, { status: 400 });
    }
};

export const sendMessage = async (
    text: string,
    options?: Parameters<typeof bot.api.sendMessage>[2],
) => {
    if (!TELEGRAM_OWNER_ID) {
        throw Error("TELEGRAM_OWNER_ID is not set");
    }
    await bot.api.sendMessage(Number(TELEGRAM_OWNER_ID), text, options);
};
