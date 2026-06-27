import { z } from "zod";

export const personalInfoSchema = z.object({
    firstName: z.string().min(1, { message: "First name is required" }),
    lastName: z.string().min(1, { message: "Last name is required" }),
    email: z.string().email({ message: "Invalid email" }),
    phone: z.string().min(10, { message: "Phone is required" }),
});

export const professionalInfoSchema = z.object({
    company: z.string().min(1, { message: "Company is required" }),
    position: z.string().min(1, { message: "Position is required" }),
    experience: z.string().enum(["0-2", "3-5", "6-10", "10+"]),
});

export const billingInfoSchema = z.object({
    cardName: z.string().min(1, { message: "Card name is required" }),
    cardNumber: z.string().min(16, { message: "not valid Card number" }),
    cardExpiry: z.date().min(1, { message: "Card expiry is required" }),
    cardCVV: z.string().min(3, { message: "Card CVV is the wrong length" }),

});

export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type ProfessionalInfo = z.infer<typeof professionalInfoSchema>;
export type BillingInfo = z.infer<typeof billingInfoSchema>;
export type StepFormData = {
    PersonalInfo|ProfessionalInfoSchema|BillingInfoSchema
};

export type AllFormFields = PersonalInfo | ProfessionalInfo | BillingInfo;

export interface Step{
  id:string;
  name:string;
  icon:React.ComponentType<{className?: string}>;
}
