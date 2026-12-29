export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function validateContactForm(formData: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!formData.name.trim()) {
    errors.name = "Name is required";
  }

  if (!formData.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
    errors.email = "Invalid email format";
  }

  if (!formData.subject.trim()) {
    errors.subject = "Subject is required";
  }

  if (!formData.message.trim()) {
    errors.message = "Message is required";
  } else if (formData.message.trim().length < 20) {
    errors.message = "Message must be at least 20 characters";
  }

  return errors;
}

export function buildMailtoHref(recipient: string, data: ContactFormData): string {
  const subject = encodeURIComponent(data.subject.trim());
  const body = encodeURIComponent(
    `From: ${data.name.trim()} <${data.email.trim()}>\n\n${data.message.trim()}`
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
