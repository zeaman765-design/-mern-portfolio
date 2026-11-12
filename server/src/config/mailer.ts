
import { Resend } from 'resend';
import { env, isPlaceholderValue } from './env';
import { escapeHtml } from '../utils/sanitize';

export interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface EmailDeliveryResult {
  sent: boolean;
  messageId?: string;
  error?: string;
}

export function isMailerConfigured(): boolean {
  if (env.NODE_ENV === 'test' || process.env.NODE_ENV === 'test') {
    return false;
  }

  return (
    Boolean(env.RESEND_API_KEY) &&
    !isPlaceholderValue(env.RESEND_API_KEY) &&
    Boolean(env.CONTACT_RECEIVER_EMAIL) &&
    !isPlaceholderValue(env.CONTACT_RECEIVER_EMAIL)
  );
}

export async function sendContactEmail(
  payload: ContactEmailPayload
): Promise<EmailDeliveryResult> {
  if (!isMailerConfigured() || !env.RESEND_API_KEY || !env.CONTACT_RECEIVER_EMAIL) {
    return {
      sent: false,
      error:
        env.NODE_ENV === 'test' || process.env.NODE_ENV === 'test'
          ? 'Email delivery is disabled in test mode.'
          : 'Resend email credentials are not configured.',
    };
  }

  try {
    const resend = new Resend(env.RESEND_API_KEY);

    const safeName = escapeHtml(payload.name);
    const safeEmail = escapeHtml(payload.email);
    const safeSubject = escapeHtml(payload.subject);
    const safeMessage = escapeHtml(payload.message).replace(/\n/g, '<br />');

    const { data, error } = await resend.emails.send({
      from: env.RESEND_FROM_EMAIL,
      to: [env.CONTACT_RECEIVER_EMAIL],
      replyTo: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      text: [
        'New portfolio contact message',
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Subject: ${payload.subject}`,
        '',
        payload.message,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b;">
          <h2 style="color: #4f46e5;">New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p>${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      console.error('[Mailer] Resend delivery failed:', error.message);

      return {
        sent: false,
        error: error.message,
      };
    }

    return {
      sent: true,
      messageId: data?.id,
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown Resend error';

    console.error('[Mailer] Failed to deliver contact email:', errorMessage);

    return {
      sent: false,
      error: errorMessage,
    };
  }
}
