import tls from "node:tls";
import type { OrderRecord } from "@/api/store";

/**
 * Yahoo Mail SMTP Order Receipt Dispatcher
 * Directly speaks standard SMTP over TLS (Port 465) with AUTH LOGIN.
 * Requires zero external dependencies.
 */

export type EmailSendResult = {
  success: boolean;
  messageId?: string;
  simulated?: boolean;
  error?: string;
};

/**
 * Checks if Yahoo Mail credentials are configured in .env
 */
export function isYahooEmailConfigured(): boolean {
  const email = (process.env.YAHOO_EMAIL || "").trim();
  const pass = (process.env.YAHOO_APP_PASSWORD || "").replace(/\s+/g, "");

  if (!email || !pass) return false;
  if (email.includes("your_email") || email.includes("placeholder")) return false;
  if (pass.includes("placeholder") || pass.length < 8) return false;
  return true;
}

/**
 * Formats currency in INR
 */
function formatINR(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}

/**
 * Generates an elegant, pixel-perfect HTML email receipt
 */
export function generateOrderReceiptHtml(order: OrderRecord): string {
  const isPaidOnline = order.paymentMethod.toLowerCase().includes("razorpay") || order.paymentMethod.toLowerCase().includes("online");
  const itemsHtml = order.items
    .map(
      (it) => `
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #f0ede6; font-size: 14px; color: #2d3748;">
          <div style="font-weight: 600; color: #1b4d3e;">${escapeHtml(it.name)}</div>
          <div style="font-size: 12px; color: #718096; margin-top: 2px;">Size: ${escapeHtml(it.size)} • Qty: ${it.qty}</div>
        </td>
        <td style="padding: 12px 0; border-bottom: 1px solid #f0ede6; font-size: 14px; text-align: right; font-weight: 600; color: #1a202c; vertical-align: top;">
          ${formatINR(it.price * it.qty)}
        </td>
      </tr>
    `
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Order Receipt #${order.id}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #faf7f2; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #2d3748; line-height: 1.6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #faf7f2; padding: 30px 15px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(27, 77, 62, 0.08); border: 1px solid #ede8de;" cellspacing="0" cellpadding="0">
          
          <!-- Header Banner -->
          <tr>
            <td style="background: linear-gradient(135deg, #1b4d3e 0%, #2b6b55 100%); padding: 32px 30px; text-align: center; color: #ffffff;">
              <div style="font-size: 24px; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase; color: #ffffff;">JAIN'S PRAKRUTIK</div>
              <div style="font-size: 13px; color: #d1fae5; margin-top: 4px; letter-spacing: 0.05em;">Pure • Ayurvedic • 100% Natural</div>
              <div style="margin-top: 18px; display: inline-block; background-color: rgba(255, 255, 255, 0.18); border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 30px; padding: 6px 18px; font-size: 13px; font-weight: 600; color: #ffffff;">
                Order Confirmed #${escapeHtml(order.id)}
              </div>
            </td>
          </tr>

          <!-- Welcome Message -->
          <tr>
            <td style="padding: 30px 30px 10px 30px;">
              <h2 style="font-size: 20px; font-weight: 700; color: #1b4d3e; margin: 0 0 10px 0;">Namaste, ${escapeHtml(order.customer.name)}!</h2>
              <p style="font-size: 14px; color: #4a5568; margin: 0; line-height: 1.6;">
                Thank you for choosing Jain's Prakrutik. We have received your order and our Mumbai fulfillment team is carefully preparing your pure natural products.
              </p>
            </td>
          </tr>

          <!-- Order Status & Payment Badge -->
          <tr>
            <td style="padding: 15px 30px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: ${isPaidOnline ? "#f0fdf4" : "#fffbeb"}; border: 1px solid ${isPaidOnline ? "#bbf7d0" : "#fef3c7"}; border-radius: 12px; padding: 14px 18px;">
                <tr>
                  <td>
                    <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: ${isPaidOnline ? "#166534" : "#92400e"};">
                      ${isPaidOnline ? "Payment Status: Verified & Paid" : "Payment Status: Cash on Delivery"}
                    </div>
                    <div style="font-size: 13px; color: ${isPaidOnline ? "#15803d" : "#b45309"}; margin-top: 3px;">
                      ${isPaidOnline ? `Paid securely via Razorpay (${escapeHtml(order.paymentMethod)})` : `Pay ${formatINR(order.total)} in cash when your parcel arrives.`}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Items Ordered Section -->
          <tr>
            <td style="padding: 10px 30px;">
              <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #718096; margin-bottom: 8px;">Items in Your Order</div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                ${itemsHtml}
              </table>
            </td>
          </tr>

          <!-- Pricing Breakdown -->
          <tr>
            <td style="padding: 15px 30px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size: 14px; border-top: 2px solid #ede8de; padding-top: 15px;">
                <tr>
                  <td style="padding: 4px 0; color: #718096;">Subtotal</td>
                  <td style="padding: 4px 0; text-align: right; color: #2d3748;">${formatINR(order.subtotal)}</td>
                </tr>
                ${
                  order.discount > 0
                    ? `<tr>
                  <td style="padding: 4px 0; color: #166534;">Coupon Discount ${order.couponCode ? `(${escapeHtml(order.couponCode)})` : ""}</td>
                  <td style="padding: 4px 0; text-align: right; color: #166534; font-weight: 600;">-${formatINR(order.discount)}</td>
                </tr>`
                    : ""
                }
                <tr>
                  <td style="padding: 4px 0; color: #718096;">Shipping Across India</td>
                  <td style="padding: 4px 0; text-align: right; color: #166534; font-weight: 600;">FREE</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0 0 0; font-size: 17px; font-weight: 800; color: #1b4d3e; border-top: 1px dashed #cbd5e0;">Total Amount</td>
                  <td style="padding: 10px 0 0 0; font-size: 17px; font-weight: 800; color: #1b4d3e; text-align: right; border-top: 1px dashed #cbd5e0;">${formatINR(order.total)}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Delivery Address & Tracking Info -->
          <tr>
            <td style="padding: 15px 30px 25px 30px;">
              <div style="background-color: #f7fafc; border: 1px solid #edf2f7; border-radius: 12px; padding: 18px;">
                <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #4a5568; margin-bottom: 6px;">Delivery Details</div>
                <div style="font-size: 13px; color: #2d3748; line-height: 1.5;">
                  <strong>${escapeHtml(order.customer.name)}</strong><br>
                  ${escapeHtml(order.deliveryAddress.address)}<br>
                  ${escapeHtml(order.deliveryAddress.city)}, ${escapeHtml(order.deliveryAddress.state)} - ${escapeHtml(order.deliveryAddress.pincode)}<br>
                  Mobile: +91 ${escapeHtml(order.customer.phone)}
                </div>
                <div style="margin-top: 12px; font-size: 12px; color: #718096; border-top: 1px solid #e2e8f0; padding-top: 8px;">
                  Estimated Delivery: <strong style="color: #1b4d3e;">${escapeHtml(order.estimatedDelivery)}</strong>
                </div>
              </div>
            </td>
          </tr>

          <!-- Action Button: Track Order -->
          <tr>
            <td align="center" style="padding: 0 30px 35px 30px;">
              <a href="https://jainsprakrutik.shop/orders?q=${encodeURIComponent(order.id)}" style="display: inline-block; background-color: #1b4d3e; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 700; padding: 13px 28px; border-radius: 8px; box-shadow: 0 4px 12px rgba(27, 77, 62, 0.25);">
                Track Your Order Online
              </a>
            </td>
          </tr>

          <!-- Footer Information -->
          <tr>
            <td style="background-color: #f7fafc; padding: 24px 30px; text-align: center; border-top: 1px solid #ede8de; font-size: 12px; color: #718096; line-height: 1.5;">
              <div style="font-weight: 600; color: #4a5568; margin-bottom: 4px;">Jain's Prakrutik — Natural Wellness</div>
              <div>FSSAI Lic. No. 11521018000456 • Traditional Bilona Ghee & Cold Pressed Oils</div>
              <div style="margin-top: 8px;">Questions? Reach us anytime at <strong>support@jainsprakrutik.shop</strong> or WhatsApp <strong>+91 98200 00000</strong></div>
              <div style="margin-top: 12px; font-size: 11px; color: #a0aec0;">
                This email was sent to ${escapeHtml(order.customer.email || "")} as a receipt for your verified order #${escapeHtml(order.id)}.
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Sends order confirmation receipt via Yahoo Mail SMTP over secure TLS (port 465)
 */
export async function sendOrderConfirmationEmail(order: OrderRecord): Promise<EmailSendResult> {
  const recipient = order.customer.email?.trim();
  if (!recipient || !recipient.includes("@")) {
    return {
      success: false,
      error: "No valid recipient email address provided on order.",
    };
  }

  const senderEmail = (process.env.YAHOO_EMAIL || "").trim();
  const appPassword = (process.env.YAHOO_APP_PASSWORD || "").replace(/\s+/g, "");
  const smtpHost = (process.env.SMTP_HOST || "smtp.mail.yahoo.com").trim();
  const smtpPort = Number(process.env.SMTP_PORT || "465");

  // If Yahoo credentials are not configured or are placeholders:
  if (!isYahooEmailConfigured()) {
    console.log(
      `[Yahoo SMTP Simulation] Order confirmation email prepared for #${order.id} -> ${recipient}. ` +
        `Configure YAHOO_EMAIL & YAHOO_APP_PASSWORD in .env for live Yahoo Mail delivery.`
    );
    return {
      success: true,
      simulated: true,
      messageId: `sim_${Date.now()}_${order.id}`,
    };
  }

  const htmlContent = generateOrderReceiptHtml(order);
  const boundary = `----=_Part_${Date.now()}_${Math.random().toString(36).substring(2)}`;
  const messageId = `<order-${order.id}-${Date.now()}@jainsprakrutik.shop>`;

  const rawEmail = [
    `From: "Jain's Prakrutik" <${senderEmail}>`,
    `To: <${recipient}>`,
    `Subject: Order Confirmation #${order.id} — Jain's Prakrutik`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: ${messageId}`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    ``,
    `--${boundary}`,
    `Content-Type: text/plain; charset=UTF-8`,
    `Content-Transfer-Encoding: 7bit`,
    ``,
    `Namaste ${order.customer.name},`,
    ``,
    `Thank you for your order #${order.id} with Jain's Prakrutik!`,
    `Order Total: ${formatINR(order.total)} (${order.paymentMethod})`,
    `Delivery Address: ${order.deliveryAddress.address}, ${order.deliveryAddress.city}, ${order.deliveryAddress.state} - ${order.deliveryAddress.pincode}`,
    `Estimated Delivery: ${order.estimatedDelivery}`,
    ``,
    `Track your order here: https://jainsprakrutik.shop/orders?q=${encodeURIComponent(order.id)}`,
    ``,
    `--${boundary}`,
    `Content-Type: text/html; charset=UTF-8`,
    `Content-Transfer-Encoding: 7bit`,
    ``,
    htmlContent,
    ``,
    `--${boundary}--`,
    `.`,
    ``,
  ].join("\r\n");

  return new Promise((resolve) => {
    let resolved = false;
    const finish = (result: EmailSendResult) => {
      if (!resolved) {
        resolved = true;
        try {
          socket.destroy();
        } catch {
          /* ignore */
        }
        resolve(result);
      }
    };

    const socket = tls.connect(
      {
        host: smtpHost,
        port: smtpPort,
        timeout: 12000,
        rejectUnauthorized: true,
      },
      () => {
        // Connected
      }
    );

    let state = "CONNECT";
    let buffer = "";

    socket.on("data", (data) => {
      buffer += data.toString("utf-8");
      const lines = buffer.split("\r\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        if (!line) continue;
        const code = line.substring(0, 3);
        const isLastLine = line.charAt(3) === " ";

        if (!isLastLine) continue; // Multi-line SMTP response continuation

        if (state === "CONNECT" && code === "220") {
          state = "EHLO";
          socket.write(`EHLO localhost\r\n`);
        } else if (state === "EHLO" && code === "250") {
          state = "AUTH_LOGIN";
          socket.write(`AUTH LOGIN\r\n`);
        } else if (state === "AUTH_LOGIN" && code === "334") {
          state = "AUTH_USER";
          socket.write(`${Buffer.from(senderEmail).toString("base64")}\r\n`);
        } else if (state === "AUTH_USER" && code === "334") {
          state = "AUTH_PASS";
          socket.write(`${Buffer.from(appPassword).toString("base64")}\r\n`);
        } else if (state === "AUTH_PASS" && code === "235") {
          state = "MAIL_FROM";
          socket.write(`MAIL FROM:<${senderEmail}>\r\n`);
        } else if (state === "MAIL_FROM" && code === "250") {
          state = "RCPT_TO";
          socket.write(`RCPT TO:<${recipient}>\r\n`);
        } else if (state === "RCPT_TO" && code === "250") {
          state = "DATA";
          socket.write(`DATA\r\n`);
        } else if (state === "DATA" && code === "354") {
          state = "SEND_CONTENT";
          socket.write(rawEmail);
        } else if (state === "SEND_CONTENT" && code === "250") {
          state = "QUIT";
          socket.write(`QUIT\r\n`);
          finish({ success: true, messageId });
        } else if (code.startsWith("4") || code.startsWith("5")) {
          console.error(`Yahoo SMTP Error at state ${state}: ${line}`);
          finish({ success: false, error: `SMTP error: ${line}` });
        }
      }
    });

    socket.on("error", (err) => {
      console.error("Yahoo SMTP Socket Error:", err);
      finish({ success: false, error: err.message });
    });

    socket.on("timeout", () => {
      console.error("Yahoo SMTP Socket Timeout");
      finish({ success: false, error: "Connection to Yahoo SMTP timed out." });
    });
  });
}
