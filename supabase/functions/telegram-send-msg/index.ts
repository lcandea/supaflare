import "@supabase/functions-js/edge-runtime.d.ts";
import { sendMessage } from "telegram-bot";

Deno.serve(async (req) => {
  try {
    const { name } = await req.json();

    const message = `Hello ${name}!`;
    await sendMessage(message);

    return new Response(
      JSON.stringify({ success: true, message: "Message sent to owner" }),
      { headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Error sending message:", error);
    return new Response(
      JSON.stringify({ error: (error as Error).message }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
});
