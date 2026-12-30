import { z } from "zod";

export const studentIdSchema = z.string().trim().min(1).max(32).regex(/^[a-zA-Z0-9]+$/, "معرف الطالب يجب أن يحتوي حروفاً وأرقاماً فقط").transform((id) => id.toUpperCase());
export const registrationSchema = z.object({
  studentId: studentIdSchema,
  password: z.string().min(6, "كلمة المرور قصيرة جداً (٦ أحرف على الأقل)").max(128),
  fullName: z.string().trim().min(3, "أدخل الاسم الكامل").max(120),
  grade: z.enum(["1", "2", "3", "4", "5", "6"]),
  section: z.enum(["أ", "ب", "ج", "د"]),
  schoolId: z.string().uuid(),
});
export const registrationStatusSchema = z.object({ studentId: studentIdSchema, password: z.string().min(1).max(128) });
