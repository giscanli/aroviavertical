import nodemailer from 'nodemailer';

const smtpHost = process.env.SMTP_HOST;
const smtpPort = process.env.SMTP_PORT;
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;

// Test modu: SMTP credentials yoksa test modunda çalış
const isTestMode = !smtpHost || !smtpUser || !smtpPass;

const emailTransporter = smtpHost && smtpUser && smtpPass 
  ? nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort || '587'),
      secure: false,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })
  : null;

export interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
  companyName?: string;
}

export async function sendEmail({ to, subject, html }: SendEmailParams): Promise<{ success: boolean; error?: string }> {
  // Test modunda sadece log kaydı yap, gerçek gönderim yapma
  if (isTestMode || !emailTransporter) {
    console.log('=== EMAIL TEST MODU ===');
    console.log('Alıcı:', to);
    console.log('Konu:', subject);
    console.log('Not: SMTP credentials tanımlı değil. Gerçek email gönderilmedi.');
    console.log('========================');
    
    return { 
      success: true,
      error: 'Test modu: SMTP credentials tanımlı değil. Email gönderilmedi ancak log kaydı tutuldu.'
    };
  }

  try {
    const mailOptions = {
      from: `"Arovia Smart Display" <${smtpUser}>`,
      to,
      subject,
      html,
    };

    await emailTransporter.sendMail(mailOptions);
    console.log('Email başarıyla gönderildi:', to);
    return { success: true };
  } catch (error: any) {
    console.error('Email gönderim hatası:', error);
    return { 
      success: false, 
      error: error.message || 'Email gönderilemedi' 
    };
  }
}

export function replaceTemplateVariables(template: string, variables: Record<string, string>): string {
  let result = template;
  Object.keys(variables).forEach((key) => {
    const regex = new RegExp(`\\[${key}\\]`, 'g');
    result = result.replace(regex, variables[key]);
  });
  return result;
}

