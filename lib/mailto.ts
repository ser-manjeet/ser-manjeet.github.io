export const EMAIL = "ser.manjeet@gmail.com";
export type Message = { name: string; email: string; subject: string; message: string };

export function buildMailto({ name, email, subject, message }: Message): string {
  const body = `${message}\n\nFrom: ${name} (${email})`.replace(/\r?\n/g, "\r\n");
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
