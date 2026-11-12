import { NextFunction, Request, Response } from 'express';
import { isDatabaseConnected } from '../config/db';
import { isMailerConfigured, sendContactEmail } from '../config/mailer';
import { ContactMessage } from '../models/ContactMessage';
import { ContactFormInput } from '../schemas/contactSchema';

export async function submitContactMessage(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const payload = req.body as ContactFormInput;
    const mailerConfigured = isMailerConfigured();
    const emailResult = mailerConfigured
      ? await sendContactEmail(payload)
      : { sent: false, error: 'Email delivery is not configured' };

    const dbConnected = isDatabaseConnected();

    if (dbConnected) {
      const savedMessage = await ContactMessage.create({
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
        ipAddress: req.ip,
        userAgent: req.get('user-agent') || undefined,
        status: 'unread',
        emailSent: emailResult.sent,
        ...(emailResult.error ? { emailError: emailResult.error } : {}),
      });

      const statusMessage = emailResult.sent
        ? 'Your message has been saved and emailed.'
        : mailerConfigured
          ? 'Your message has been saved, but email notification failed to send.'
          : 'Your message has been saved to the database. Email notification was not sent because email delivery is not configured.';

      res.status(201).json({
        success: true,
        message: statusMessage,
        data: {
          id: savedMessage._id,
          savedToDatabase: true,
          emailSent: emailResult.sent,
        },
      });
      return;
    }

    if (emailResult.sent) {
      res.status(200).json({
        success: true,
        message: 'Your message has been emailed (database offline; not stored in MongoDB).',
        data: {
          savedToDatabase: false,
          emailSent: true,
        },
      });
      return;
    }

    res.status(503).json({
      success: false,
      message:
        'Contact message could not be persisted or emailed because both database and email delivery are currently unavailable.',
      data: {
        savedToDatabase: false,
        emailSent: false,
      },
    });
  } catch (error) {
    next(error);
  }
}

