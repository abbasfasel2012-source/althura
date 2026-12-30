import { createServerFn } from "@tanstack/react-start";
import { registrationSchema, registrationStatusSchema } from "./registration";

export const submitRegistration = createServerFn({ method: "POST" })
  .inputValidator(registrationSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { sealRegistrationPassword } = await import("./registration-credentials.server");
    const { data: school, error: schoolError } = await supabaseAdmin.from("schools").select("id").eq("id", data.schoolId).maybeSingle();
    if (schoolError || !school) throw new Error("أدخل رمز مدرسة صحيح أولاً");
    const { data: existing, error: lookupError } = await supabaseAdmin.from("pending_registrations").select("id").ilike("student_id", data.studentId).limit(1).maybeSingle();
    if (lookupError) throw new Error("تعذّر التحقق من الطلب، حاول مجدداً");
    if (existing) throw new Error("يوجد طلب بهذا المعرف — تحقق من حالة طلبك أو تواصل مع الإدارة");
    const { error } = await supabaseAdmin.from("pending_registrations").insert({
      student_id: data.studentId, full_name: data.fullName, grade: data.grade,
      section: data.section, school_id: data.schoolId, status: "pending",
      password_hash: await sealRegistrationPassword(data.password),
    });
    if (error?.code === "23505") throw new Error("يوجد طلب بهذا المعرف — تحقق من حالة طلبك");
    if (error) throw new Error("تعذّر إرسال الطلب، حاول مجدداً");
    return { ok: true };
  });

export const lookupRegistrationStatus = createServerFn({ method: "POST" })
  .inputValidator(registrationStatusSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { verifyRegistrationPassword } = await import("./registration-credentials.server");
    const { data: reg, error } = await supabaseAdmin.from("pending_registrations")
      .select("status,rejection_reason,created_at,password_hash")
      .ilike("student_id", data.studentId).limit(1).maybeSingle();
    if (error) throw new Error("تعذّر التحقق من حالة الطلب، حاول مجدداً");
    if (!reg || !(await verifyRegistrationPassword(reg.password_hash, data.password))) return null;
    return { status: reg.status, rejection_reason: reg.rejection_reason, created_at: reg.created_at };
  });
