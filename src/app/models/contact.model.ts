export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface ContactInfo {
  address: string;
  email: string;
  phone: string;
  schedule: {
    day: string;
    hours: string;
  }[];
  socialLinks: {
    facebook: string;
    instagram: string;
    twitter: string;
    youtube: string;
  };
}
