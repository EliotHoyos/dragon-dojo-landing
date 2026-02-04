export interface Trainer {
  id: number;
  name: string;
  last_name?: string;
  role?: string;
  specialty: string;
  belt_level?: string;
  imageUrl?: string;
  photo?: string;
  bio?: string;
  email?: string;
  phone?: string;
  experience_years?: number;
  certifications?: string;
  social_media_facebook?: string;
  social_media_instagram?: string;
  social_media_twitter?: string;
  status?: string;
  is_published?: boolean;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
}
