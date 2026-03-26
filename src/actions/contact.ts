"use server";

interface ContactState {
  success: boolean;
  error?: string;
  name?: string;
}

export async function submitContactForm(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Honeypot check
  const honeypot = formData.get("website");
  if (honeypot) {
    return { success: false, error: "Submission rejected." };
  }

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const company = formData.get("company") as string;
  const role = formData.get("role") as string;
  const message = formData.get("message") as string;

  // Basic validation
  if (!name || !email || !company || !role || !message) {
    return { success: false, error: "Please fill in all required fields." };
  }

  if (!email.includes("@")) {
    return { success: false, error: "Please enter a valid email address." };
  }

  // In production, send to email service, CRM, etc.
  console.log("Contact form submission:", { name, email, company, role, message });

  return { success: true, name };
}
