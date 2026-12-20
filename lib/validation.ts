import { z } from 'zod';

export const serviceTypeEnum = z.enum([
  'digital_marketing',
  'website_development',
  'ai_automation',
  'data_entry',
  'software_licensing',
  'general',
]);

export const productCategoryEnum = z.enum([
  'psd_actions',
  'excel_sheets',
  'ai_agents',
  'templates',
  'software_license',
]);

export const blogCategoryEnum = z.enum([
  'digital_marketing',
  'csc_cyber',
  'sarkari_jobs',
  'tutorials',
]);

export const paymentGatewayEnum = z.enum(['razorpay', 'cashfree']);

export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(191),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{8,16}$/, 'Enter a valid mobile number (e.g., +91 9876543210).'),
  businessName: z.string().trim().max(160).optional().or(z.literal('')),
  serviceType: serviceTypeEnum,
  budgetBand: z.string().trim().max(60).optional().or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(15, 'Please share at least a short summary of your project (15+ characters).')
    .max(3000),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name.').max(120),
  email: z.string().trim().toLowerCase().email('Enter a valid email address.').max(191),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{8,16}$/, 'Enter a valid mobile number.')
    .optional()
    .or(z.literal('')),
  password: z.string().min(8, 'Password must be at least 8 characters long.').max(128),
  accountType: z.enum(['client', 'shopkeeper']).default('client'),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address.'),
  password: z.string().min(1, 'Enter your password.').max(128),
});

export const licenseVerifySchema = z.object({
  license_key: z
    .string()
    .trim()
    .min(8, 'License key is required.')
    .max(64)
    .regex(/^[A-Za-z0-9-]+$/, 'License key contains invalid characters.'),
  app_slug: z
    .string()
    .trim()
    .min(2, 'App slug is required.')
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'App slug must use lowercase letters, numbers, or hyphens.'),
});

export const createOrderSchema = z.object({
  productSlug: z.string().trim().min(2).max(191),
  buyerName: z.string().trim().min(2, 'Enter your full name.').max(120),
  buyerEmail: z.string().trim().toLowerCase().email('Enter a valid email address.').max(191),
  buyerPhone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{8,16}$/, 'Enter a valid mobile number.')
    .optional()
    .or(z.literal('')),
  gateway: paymentGatewayEnum.optional(),
});

export const verifyPaymentSchema = z.object({
  gateway: paymentGatewayEnum,
  gatewayOrderId: z.string().trim().min(3).max(120),
  gatewayPaymentId: z.string().trim().min(1).max(120),
  signature: z.string().trim().min(8).max(255),
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).max(500).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
  search: z.string().trim().max(100).optional(),
});

export function isValidSlug(value: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function sanitizeExternalUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export type InquiryInput = z.infer<typeof inquirySchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
