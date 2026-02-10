import "@supabase/functions-js/edge-runtime.d.ts";

import { bot, handleRequest } from "telegram-bot";
import { menu } from "telegram-menus";
// @langchain/openai @langchain/core

bot.use(menu);

bot.command("start", (ctx) => {
  ctx.reply("Welcome! Up and running.");
});

bot.command("ping", (ctx) => {
  ctx.reply(`Pong! ${new Date()}`, {
    reply_markup: menu,
  });
  ctx.react("🔥");
});

Deno.serve(handleRequest);
