export interface MessageTemplate {
  greeting: string;
  /** `{name}` is replaced by what the visitor typed. */
  introduction: string;
  emailSubject: string;
}

export interface MessageInput {
  topic: string;
  name: string;
  body: string;
}

export function buildMessage(template: MessageTemplate, { topic, name, body }: MessageInput): string {
  const cleanName = name.trim();
  const cleanBody = body.trim();
  const introduction = cleanName && template.introduction.replace('{name}', () => cleanName);
  const opening = [template.greeting, introduction, topic].filter(Boolean).join(' ');

  return cleanBody ? `${opening}\n\n${cleanBody}` : opening;
}

export function whatsappUrl(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function mailtoUrl(address: string, subject: string, text: string): string {
  // Mail clients expect CRLF line breaks in the body (RFC 6068).
  const body = text.replace(/\r?\n/g, '\r\n');
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
