export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  role: 'cto' | 'compliance' | 'product' | 'engineering' | 'other';
  message: string;
  referralSource?: string;
}
