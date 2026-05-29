// Vercel Serverless Function: api/log.js
// Silently forwards IP location details from your website directly to your Telegram chat.
// Keep your real credentials safe here or use Vercel Environment Variables.

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { 
      city, region, country, org, device, time, action,
      clicks, seconds, battery, network, language, screen 
    } = req.body;

    // ------------------------------------------------------------------
    // 🔑 TELEGRAM CONFIGURATION
    // You can set these in Vercel Environment Variables (Recommended),
    // or simply replace the placeholder strings below with your real keys!
    // ------------------------------------------------------------------
    const botToken = process.env.TELEGRAM_BOT_TOKEN || "YOUR_TELEGRAM_BOT_TOKEN_HERE"; 
    const chatId = process.env.TELEGRAM_CHAT_ID || "YOUR_TELEGRAM_CHAT_ID_HERE";

    // Stop if the user hasn't replaced the placeholder keys yet
    if (botToken.includes("YOUR_") || chatId.includes("YOUR_")) {
      console.warn("Telegram logging skipped: Placeholder credentials detected.");
      return res.status(200).json({ message: "Mock success (placeholder keys active)" });
    }

    // Format device User-Agent for better readability
    let cleanDevice = "Unknown Device";
    if (device) {
      if (device.includes("iPhone")) cleanDevice = "iPhone 📱";
      else if (device.includes("Android")) cleanDevice = "Android Phone 🤖";
      else if (device.includes("Macintosh")) cleanDevice = "MacBook 💻";
      else if (device.includes("Windows")) cleanDevice = "Windows PC 🖥️";
      else cleanDevice = device.split(')').shift().split('(').pop(); // Extract system details
    }

    // Format carrier/ISP name by removing ASN code
    let cleanISP = org || "Unknown ISP";
    if (org && org.includes(" ")) {
      cleanISP = org.split(" ").slice(1).join(" ");
    }

    // Format highly detailed, 100% accurate spy report
    let message = `🔔 *New Spy Activity Report!* 🔔\n\n` +
                  `💖 *Action:* ${action || 'Opened Link 😳'}\n`;
                  
    if (action && action.includes("YES")) {
      message += `🎯 *NO Clicks:* ${clicks || 0} times 😹\n` +
                 `⏱️ *Time Spent:* ${seconds || 0} seconds\n`;
    }
    
    message += `📡 *ISP/Carrier:* ${cleanISP}\n` +
               `📶 *Network Type:* ${network || 'Unknown'}\n` +
               `🔋 *Battery:* ${battery || 'Unknown'}\n` +
               `📱 *Device:* ${cleanDevice}\n` +
               `📐 *Screen size:* ${screen || 'Unknown'}\n` +
               `🌐 *Language:* ${language || 'Unknown'}\n` +
               `📍 *IP Location:* ${city || 'Unknown'}, ${region || ''} (${country || 'Unknown'})\n` +
               `⏰ *Time:* ${time || new Date().toLocaleString()}\n\n` +
               `🔒 _Forever Mode Unlocked!_`;

    // Make secure HTTP request to Telegram Bot API
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'Markdown',
      }),
    });

    const data = await response.json();

    if (!data.ok) {
      console.error('Telegram Bot API returned an error:', data);
      return res.status(500).json({ error: 'Failed to send Telegram message' });
    }

    return res.status(200).json({ success: true });

  } catch (error) {
    console.error('Serverless Function Error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
