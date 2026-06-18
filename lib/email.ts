import { Resend } from 'resend';

export interface QuoteFormData {
  name: string;
  email: string;
  brandName: string;
  social: string;
  productType: string;
  quantity: string;
  shipTo: string;
  message?: string;
}

export async function sendQuoteNotification(data: QuoteFormData) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { name, email, brandName, social, productType, quantity, shipTo, message } = data;

  const html = `
    <h2>New Quote Request — Stitch PK</h2>
    <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
      <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5; font-weight: bold;">Name</td><td style="padding: 8px; border: 1px solid #ddd;">${name}</td></tr>
      <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5; font-weight: bold;">Email</td><td style="padding: 8px; border: 1px solid #ddd;">${email}</td></tr>
      <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5; font-weight: bold;">Brand</td><td style="padding: 8px; border: 1px solid #ddd;">${brandName}</td></tr>
      <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5; font-weight: bold;">Instagram / Website</td><td style="padding: 8px; border: 1px solid #ddd;">${social}</td></tr>
      <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5; font-weight: bold;">Product Type</td><td style="padding: 8px; border: 1px solid #ddd;">${productType}</td></tr>
      <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5; font-weight: bold;">Quantity</td><td style="padding: 8px; border: 1px solid #ddd;">${quantity}</td></tr>
      <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5; font-weight: bold;">Ship To</td><td style="padding: 8px; border: 1px solid #ddd;">${shipTo}</td></tr>
      ${message ? `<tr><td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5; font-weight: bold;">Message</td><td style="padding: 8px; border: 1px solid #ddd;">${message}</td></tr>` : ''}
    </table>
    <p style="margin-top: 16px; color: #666;">Reply to this lead at: <a href="mailto:${email}">${email}</a></p>
  `;

  return resend.emails.send({
    from: 'Stitch PK <quotes@stitch-pk.com>',
    to: 'hello@stitch-pk.com',
    replyTo: email,
    subject: `New Quote Request from ${brandName} — ${quantity}`,
    html,
  });
}
