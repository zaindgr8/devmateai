import { NextResponse } from "next/server";

const WEBHOOK_URLS = {
  "Hotel Booking — DXB": "https://hook.us2.make.com/lvger5j3udmgtz2vy1a4dx1xav0d3v8s",
  "Hotel Booking DXB": "https://hook.us2.make.com/lvger5j3udmgtz2vy1a4dx1xav0d3v8s",
  "Hotel Booking — DXB (English)": "https://hook.us2.make.com/lvger5j3udmgtz2vy1a4dx1xav0d3v8s",
  "Hotel Booking — DXB (Arabic)": "https://hook.eu2.make.com/icaj9kajo7gnv33lspcxkvdai8234vcf",
  "Hotel Booking DXB Arabic": "https://hook.eu2.make.com/icaj9kajo7gnv33lspcxkvdai8234vcf",
  "Dubai Real Estate": "https://hook.eu2.make.com/31ya9oqu7xbzar8jv025ul9k4fxzc9l6",
  "Emirates- Customer Care": "https://hook.us2.make.com/ni88x21vbju2w7u9mqjy6kwdwm8goi7a",
  "Emirates — Customer Care": "https://hook.us2.make.com/ni88x21vbju2w7u9mqjy6kwdwm8goi7a",
  "Emirates Customer Care": "https://hook.us2.make.com/ni88x21vbju2w7u9mqjy6kwdwm8goi7a",
  "Dubai Fun Broker": "https://hook.eu2.make.com/meox66njhc6x7cc388ra1qf3qp7ams1m",
};

const DEFAULT_WEBHOOK_URL =
  "https://hook.eu2.make.com/31ya9oqu7xbzar8jv025ul9k4fxzc9l6";

export async function POST(request) {
  try {
    const body = await request.json();

    let targetWebhookUrl = WEBHOOK_URLS[body?.form];
    if (!targetWebhookUrl && body?.language === "Arabic") {
      targetWebhookUrl = "https://hook.eu2.make.com/icaj9kajo7gnv33lspcxkvdai8234vcf";
    }
    if (!targetWebhookUrl) {
      targetWebhookUrl = DEFAULT_WEBHOOK_URL;
    }

    console.log("API Route: Received data:", body);
    console.log("API Route: Forwarding to webhook:", targetWebhookUrl);

    const response = await fetch(targetWebhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    console.log("API Route: Webhook response status:", response.status);

    const responseData = await response.text();
    console.log("API Route: Webhook response:", responseData);

    if (response.ok) {
      return NextResponse.json(
        { success: true, message: "Data sent successfully" },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        {
          success: false,
          error: `Webhook returned status ${response.status}`,
          details: responseData,
        },
        { status: response.status }
      );
    }
  } catch (error) {
    console.error("API Route: Error forwarding to webhook:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to send data to webhook",
      },
      { status: 500 }
    );
  }
}
