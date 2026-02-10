import { Menu } from "https://deno.land/x/grammy_menu@v1.3.1/mod.ts";

// Create a simple menu.
export const menu = new Menu("my-menu-identifier")
    .text("A", (ctx) => ctx.reply("You pressed A!"))
    .text("B", (ctx) => ctx.reply("You pressed B!"));
