import { z } from 'zod'

export const budgetOptions = [
  'Under $10k',
  '$10k – $25k',
  '$25k – $50k',
  '$50k – $100k',
  '$100k+',
] as const

export const serviceOptions = [
  'SEO & Organic Growth',
  'Paid Media & Performance',
  'Creative & Social Media',
  'Conversion Rate Optimisation',
  'Something else / not sure yet',
] as const

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(80, 'Name is too long.'),
  email: z.email('Please enter a valid email address.'),
  company: z.string().trim().min(2, 'Please enter your company name.').max(100, 'Company name is too long.'),
  website: z
    .string()
    .trim()
    .max(200, 'Website is too long.')
    .refine((value) => value === '' || /^https?:\/\/[^\s.]+\.[^\s]{2,}$/i.test(value), 'Enter a full URL (https://…) or leave blank.'),
  service: z.enum(serviceOptions, { message: 'Please choose a service.' }),
  budget: z.enum(budgetOptions, { message: 'Please choose a budget range.' }),
  description: z
    .string()
    .trim()
    .min(20, 'Tell me a little more — at least 20 characters.')
    .max(2000, 'Please keep your brief under 2000 characters.'),
})

export type ContactInput = z.infer<typeof contactSchema>
