import { NextRequest, NextResponse } from 'next/server';
import { sendQuoteNotification } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { name, email, brandName, social, productType, quantity, shipTo, message } = data;

    if (!name || !email || !brandName || !social || !productType || !quantity || !shipTo) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    await sendQuoteNotification({ name, email, brandName, social, productType, quantity, shipTo, message });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Quote email error:', error);
    return NextResponse.json({ error: 'Failed to send quote' }, { status: 500 });
  }
}
