import { supabase } from "@/integrations/supabase/client";

// ==================== TYPES ====================

export interface Announcement {
  id: string; title: string; body: string; pinned: boolean; created_at: string;
  grade?: string | null; section?: string | null;
}
export interface NewsItem {
  id: string; title: string; body: string; image_url: string | null; created_at: string;
}
export interface EventItem {
  id: string; title: string; description: string; location: string | null; starts_at: string | null; created_at: string;
}
export interface BookItem {
  id: string; title: string; subject: string | null; grade: string | null; section?: string | null;
  file_url: string; cover_url: string | null; created_at: string;
}
export interface GradeRecord {
  id: string; student_id: string; subject: string; score: number; term: string; created_at: string;
}
export interface StudentRow {
  id: string; full_name: string; student_id: string | null; grade: string; section: string | null; email: string | null;
  is_teacher?: boolean; teaching_subject?: string | null; teaching_grade?: string | null; teaching_section?: string | null;
}
export interface PendingRegistration {
  id: string; full_name: string; student_id: string; grade: string; section: string | null;
  status: "pending" | "approved" | "rejected";
  rejection_reason: string | null; created_at: string;
}
export interface ScheduleDay {
  id: string; day_index: number; day_name: string; is_holiday: boolean; holiday_label: string | null;
  grade?: string | null; section?: string | null;
}
export interface SchedulePeriod {
  id: string; day_id: string; period_number: number; start_time: string;
  subject: string; teacher: string | null; room: string | null;
}

export interface Group {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  is_private: boolean;
  allow_media?: boolean;
  created_at: string;
  members_count?: number;
  last_message?: string;
}

export type AttachmentType = "image" | "video" | "audio" | "file";

export interface Reaction {
  id: string;
  message_id: string;
  user_id: string;
  emoji: string;
}

export interface Message {
  id: string;
  group_id: string;
  user_id: string;
  content: string;
  attachment_url: string | null;
  attachment_type: AttachmentType | null;
  attachment_name: string | null;
  attachment_size: number | null;
  edited_at: string | null;
  deleted_at: string | null;
  created_at: string;
  profiles?: { full_name: string };
  reactions?: Reaction[];
}

// ==================== ANNOUNCEMENTS ====================

export async function fetchAnnouncements(): Promise<Announcement[]> {
  const { data, error } = await supabase.from("announcements").select("id, title, body, pinned, created_at, grade, section")
    .order("pinned", { ascending: false }).order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}
export async function createAnnouncement(p: { title: string; body: string; pinned: boolean; grade?: string | null; section?: string | null }) {
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase.from("announcements").insert({
    title: p.title, body: p.body, pinned: p.pinned, created_by: user?.id,
    grade: p.grade || null, section: p.section || null,
  });
  if (error) throw error;
}
export async function deleteAnnouncement(id: string) {
  const { error } = await supabase.from("announcements").delete().eq("id", id);
  if (error) throw error;
}

// ==================== NEWS ====================

export async function fetchNews(): Promise<NewsItem[]> {
  const { data, error } = await supabase.from("news").select("id, title, body, image_url, created_at").order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}
export async function createNews(p: { title: string; body: string }) {
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase.from("news").insert({ title: p.title, body: p.body, created_by: user?.id });
  if (error) throw error;
}
export async function deleteNews(id: string) {
  const { error } = await supabase.from("news").delete().eq("id", id);
  if (error) throw error;
}

// ==================== EVENTS ====================

export async function fetchEvents(): Promise<EventItem[]> {
  const { data, error } = await supabase.from("events").select("id, title, description, location, starts_at, created_at").order("starts_at", { ascending: true, nullsFirst: false });
  if (error) throw error;
  return data ?? [];
}
export async function createEvent(p: { title: string; description: string; location?: string; starts_at?: string }) {
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase.from("events").insert({
    title: p.title, description: p.description,
    location: p.location ?? null, starts_at: p.starts_at ?? null, created_by: user?.id,
  });
  if (error) throw error;
}
export async function deleteEvent(id: string) {
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) throw error;
}

// ==================== BOOKS ====================

export async function fetchBooks(): Promise<BookItem[]> {
  const { data, error } = await supabase.from("books").select("id, title, subject, grade, section, file_url, cover_url, created_at").order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}
export async function signedBookUrl(path: string): Promise<string> {
  const { data, error } = await supabase.storage.from("books").createSignedUrl(path, 60 * 10);
  if (error) throw error;
  return data.signedUrl;
}
export async function uploadBook(p: { file: File; title: string; subject?: string; grade?: string; section?: string }) {
  const { data: { user } } = await supabase.auth.getUser();
  const safe = p.file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${Date.now()}_${safe}`;
  const up = await supabase.storage.from("books").upload(path, p.file);
  if (up.error) throw up.error;
  const { data: book, error } = await supabase.from("books").insert({
    title: p.title, subject: p.subject ?? null, grade: p.grade || null, section: p.section || null,
    file_url: path, created_by: user?.id,
  }).select("id").single();
  if (error) throw error;
  const { data: session } = await supabase.auth.getSession();
  if (book?.id && session.session?.access_token) {
    void fetch("/api/books/index", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${session.session.access_token}`,
      },
      body: JSON.stringify({ bookId: book.id }),
    });
  }
}
export async function deleteBook(b: BookItem) {
  await supabase.storage.from("books").remove([b.file_url]).catch(() => {});
  const { error } = await supabase.from("books").delete().eq("id", b.id);
  if (error) throw error;
}

// ==================== STUDENTS / GRADES ====================

export async function fetchStudents(): Promise<StudentRow[]> {
  const { data, error } = await supabase.from("profiles")
    .select("id, full_name, student_id, grade, section, email, is_teacher, teaching_subject, teaching_grade, teaching_section")
    .order("full_name", { ascending: true });
  if (error) throw error;
  return (data ?? []) as StudentRow[];
}
export async function fetchMyGrades(userId: string): Promise<GradeRecord[]> {
  const { data, error } = await supabase.from("grades_records").select("*")
    .eq("student_id", userId).order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}
export async function addGrade(p: { student_id: string; subject: string; score: number; term?: string }) {
  const { error } = await supabase.from("grades_records").insert({
    student_id: p.student_id, subject: p.subject, score: p.score, term: p.term ?? "الفصل الحالي",
  });
  if (error) throw error;
}
export async function deleteGrade(id: string) {
  const { error } = await supabase.from("grades_records").delete().eq("id", id);
  if (error) throw error;
}
export async function deleteUser(userId: string) {
  const { error } = await supabase.from("profiles").delete().eq("id", userId);
  if (error) throw error;
}

// ==================== ADMIN STATS ====================

export async function fetchAdminStats() {
  const [students, anns, news, events, books] = await Promise.all([
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase.from("announcements").select("id", { count: "exact", head: true }),
    supabase.from("news").select("id", { count: "exact", head: true }),
    supabase.from("events").select("id", { count: "exact", head: true }),
    supabase.from("books").select("id", { count: "exact", head: true }),
  ]);
  return {
    students: students.count ?? 0,
    announcements: anns.count ?? 0,
    news: news.count ?? 0,
    events: events.count ?? 0,
    books: books.count ?? 0,
  };
}

// ==================== PENDING REGISTRATIONS ====================

export async function fetchPendingRegistrations(): Promise<PendingRegistration[]> {
  const { data, error } = await supabase.from("pending_registrations").select("id,full_name,student_id,grade,section,status,rejection_reason,created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as PendingRegistration[];
}
// الموافقة صارت سيرفرية بالكامل (createUser بصلاحية service role) — الباسورد
// النص الصريح ما يعود يتحرك عبر متصفح الأدمن، ويُصفّى من الجدول فور الاستخدام.
export async function approveRegistration(reg: PendingRegistration) {
  const { approvePendingRegistration } = await import("@/lib/api/admin-users.functions");
  await approvePendingRegistration({ data: { registrationId: reg.id } });
}
export async function rejectRegistration(id: string, reason: string) {
  const { error } = await supabase.from("pending_registrations")
    .update({ status: "rejected", rejection_reason: reason, reviewed_at: new Date().toISOString() })
    .eq("id", id).eq("status", "pending").select("id").single();
  if (error) throw error;
}
export async function deleteRegistration(id: string) {
  const { error } = await supabase.from("pending_registrations").delete().eq("id", id);
  if (error) throw error;
}

// ==================== WEEKLY SCHEDULE ====================

export async function fetchWeekSchedule(): Promise<ScheduleDay[]> {
  const { data, error } = await supabase.from("weekly_schedule").select("*").order("day_index", { ascending: true });
  if (error) throw error;
  return (data ?? []) as ScheduleDay[];
}

// اختيار نسخة الجدول الأنسب لكل يوم: الأخص (صف+شعبة) يتقدّم على العام،
// وتُستثنى النسخ التي تخص صفوفاً أو شعباً أخرى.
export function pickScheduleVariants(days: ScheduleDay[], grade?: string | null, section?: string | null): ScheduleDay[] {
  const score = (d: ScheduleDay) => {
    let s = 0;
    if (d.grade) { if (d.grade !== grade) return -1; s += 2; }
    if (d.section) { if (d.section !== section) return -1; s += 1; }
    return s;
  };
  const best = new Map<number, { day: ScheduleDay; score: number }>();
  for (const day of days) {
    const s = score(day);
    if (s < 0) continue;
    const cur = best.get(day.day_index);
    if (!cur || cur.score < s) best.set(day.day_index, { day, score: s });
  }
  return [...best.values()].map((v) => v.day).sort((a, b) => a.day_index - b.day_index);
}

export async function createScheduleDay(p: { day_index: number; day_name: string; grade?: string | null; section?: string | null }) {
  const { error } = await supabase.from("weekly_schedule").insert({
    day_index: p.day_index, day_name: p.day_name,
    grade: p.grade || null, section: p.section || null,
  });
  if (error) throw error;
}

export async function deleteScheduleDay(id: string) {
  const { error } = await supabase.from("weekly_schedule").delete().eq("id", id);
  if (error) throw error;
}
export async function fetchDayPeriods(dayId: string): Promise<SchedulePeriod[]> {
  const { data, error } = await supabase.from("schedule_periods").select("*")
    .eq("day_id", dayId).order("period_number", { ascending: true });
  if (error) throw error;
  return (data ?? []) as SchedulePeriod[];
}
export async function upsertPeriod(p: Omit<SchedulePeriod, "id">) {
  const { error } = await supabase.from("schedule_periods").upsert({ ...p }, { onConflict: "day_id,period_number" });
  if (error) throw error;
}
export async function deletePeriod(id: string) {
  const { error } = await supabase.from("schedule_periods").delete().eq("id", id);
  if (error) throw error;
}
export async function setDayHoliday(dayId: string, is_holiday: boolean, holiday_label?: string) {
  const { error } = await supabase.from("weekly_schedule")
    .update({ is_holiday, holiday_label: holiday_label ?? null })
    .eq("id", dayId);
  if (error) throw error;
}

// ==================== ADMIN LABELS ====================

export async function fetchAdmins() {
  const rolesRes = await supabase.from("user_roles").select("user_id").eq("role", "admin");
  const ids = (rolesRes.data ?? []).map((r) => r.user_id);
  if (ids.length === 0) return [];
  const { data, error } = await supabase.from("profiles")
    .select("id, full_name, email, admin_label")
    .in("id", ids);
  if (error) throw error;
  return data ?? [];
}
export async function setAdminLabel(userId: string, label: string) {
  const { error } = await supabase.from("profiles").update({ admin_label: label || null }).eq("id", userId);
  if (error) throw error;
}

// ==================== GROUPS & CHAT ====================

export async function fetchGroups(): Promise<Group[]> {
  const { data, error } = await (supabase as any).rpc("groups_overview");
  if (error) throw error;
  return ((data ?? []) as Group[]);
}

// ==================== HOME SUMMARY (single request) ====================

export interface HomeSummary {
  books_count: number;
  groups_count: number;
  students_count: number;
  exams_upcoming: number;
  announcements: Announcement[];
  today_periods: SchedulePeriod[];
  homework: HomeworkItem[];
}

export async function fetchHomeSummary(): Promise<HomeSummary> {
  const { data, error } = await (supabase as any).rpc("home_summary");
  if (error) throw error;
  const d = (data ?? {}) as Partial<HomeSummary>;
  return {
    books_count: d.books_count ?? 0,
    groups_count: d.groups_count ?? 0,
    students_count: d.students_count ?? 0,
    exams_upcoming: d.exams_upcoming ?? 0,
    announcements: d.announcements ?? [],
    today_periods: d.today_periods ?? [],
    homework: d.homework ?? [],
  };
}


export type SchoolLookup = { id: string; code: string; name: string; logo_url: string | null };

export async function fetchSchoolByCode(code: string): Promise<SchoolLookup | null> {
  const { data, error } = await supabase
    .from("schools")
    .select("id, code, name, logo_url")
    .eq("code", code)
    .eq("is_active", true)
    .maybeSingle();
  if (error) throw error;
  return data as SchoolLookup | null;
}

export type School = {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  governorate: string;
  location: string | null;
  logo_url: string | null;
  contact_numbers: string[];
  admin_user_id: string | null;
  is_active: boolean;
  created_at: string;
};

export async function fetchSchools(): Promise<School[]> {
  const { data, error } = await supabase.from("schools").select("*").order("created_at");
  if (error) throw error;
  return (data ?? []) as School[];
}

export async function fetchSchoolLogoUrl(path: string): Promise<string | null> {
  const { data, error } = await supabase.storage.from("site-images").createSignedUrl(path, 60 * 60 * 24);
  if (error) return null;
  return data.signedUrl;
}

export async function uploadSchoolLogo(file: File): Promise<string> {
  const ext = file.name.split(".").pop() || "jpg";
  const path = `schools/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("site-images").upload(path, file);
  if (error) throw error;
  return path;
}

export async function createSchool(input: {
  code: string;
  name: string;
  subtitle: string;
  governorate: string;
  location?: string;
  logo_url?: string;
  contact_numbers: string[];
  admin_user_id?: string;
}): Promise<School> {
  const { data, error } = await supabase.from("schools").insert(input).select("*").single();
  if (error) throw error;
  return data as School;
}

export async function updateSchool(id: string, patch: Partial<{
  code: string;
  name: string;
  subtitle: string;
  governorate: string;
  location: string;
  logo_url: string;
  contact_numbers: string[];
  admin_user_id: string | null;
  is_active: boolean;
}>): Promise<void> {
  const { error } = await supabase.from("schools").update(patch).eq("id", id);
  if (error) throw error;
}

export type ManagerCandidate = { id: string; full_name: string; email: string | null };

// حسابات عندها دور admin — تُستخدم بقائمة "اختيار مدير" عند إضافة/تعديل
// مدرسة. لاحقاً (مرحلة رفع المديرين) هذي القائمة تتوسع تلقائياً.
export async function fetchManagerCandidates(): Promise<ManagerCandidate[]> {
  const { data: roles, error: rErr } = await supabase.from("user_roles").select("user_id").eq("role", "admin");
  if (rErr) throw rErr;
  const ids = (roles ?? []).map((r) => r.user_id);
  if (ids.length === 0) return [];
  const { data, error } = await supabase.from("profiles").select("id, full_name, email").in("id", ids);
  if (error) throw error;
  return (data ?? []) as ManagerCandidate[];
}

export type ManagerInvite = {
  id: string;
  email: string;
  full_name: string | null;
  school_id: string | null;
  used_at: string | null;
  created_at: string;
};

export async function fetchManagerInvites(): Promise<ManagerInvite[]> {
  const { data, error } = await supabase.from("manager_invites").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as ManagerInvite[];
}

export async function createManagerInvite(input: { email: string; full_name?: string; school_id?: string }): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase.from("manager_invites").insert({
    email: input.email.trim().toLowerCase(),
    full_name: input.full_name || null,
    school_id: input.school_id || null,
    invited_by: user?.id,
  });
  if (error) throw error;
}

export async function deleteManagerInvite(id: string): Promise<void> {
  const { error } = await supabase.from("manager_invites").delete().eq("id", id);
  if (error) throw error;
}


export async function fetchMessages(groupId: string): Promise<Message[]> {
  const { data, error } = await supabase
    .from("messages")
    .select("*, profiles(full_name)")
    .eq("group_id", groupId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Message[];
}

export async function joinGroup(groupId: string): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("يجب تسجيل الدخول أولاً");

  // Insert member (ignore if already exists)
  const { error } = await supabase
    .from("group_members")
    .upsert({ group_id: groupId, user_id: user.id }, { onConflict: "group_id,user_id", ignoreDuplicates: true });
  if (error && !error.message?.includes("duplicate")) throw error;
}

export async function sendMessage(
  groupId: string,
  content: string,
  att?: { url: string; type: AttachmentType; name: string; size: number } | null,
): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("يجب تسجيل الدخول للإرسال");
  await joinGroup(groupId);
  const { error } = await supabase.from("messages").insert({
    group_id: groupId,
    user_id: user.id,
    content: content.trim(),
    attachment_url: att?.url ?? null,
    attachment_type: att?.type ?? null,
    attachment_name: att?.name ?? null,
    attachment_size: att?.size ?? null,
  });
  if (error) throw error;
}

export async function createGroup(p: { name: string; description?: string; is_private?: boolean; allow_media?: boolean }): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("يجب تسجيل الدخول");
  const { error } = await supabase.from("groups").insert({
    name: p.name,
    description: p.description ?? null,
    is_private: p.is_private ?? false,
    allow_media: p.allow_media ?? true,
    created_by: user.id,
  });
  if (error) throw error;
}

export async function deleteGroup(id: string): Promise<void> {
  const { error } = await supabase.from("groups").delete().eq("id", id);
  if (error) throw error;
}

// ==================== HELPERS ====================

export function ar(n: number | string): string {
  return String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);
}
export function formatDate(iso: string): string {
  try { return new Date(iso).toLocaleDateString("ar-IQ", { day: "numeric", month: "short" }); }
  catch { return iso; }
}

// ==================== TODAY / EXAMS / HOMEWORK ====================

export interface ExamItem {
  id: string; title: string; subject: string; exam_date: string; description: string | null; created_at: string;
}
export interface HomeworkItem {
  id: string; user_id: string; title: string; subject: string; due_date: string | null; done: boolean; created_at: string;
}

export async function fetchExams(): Promise<ExamItem[]> {
  const { data, error } = await supabase.from("exams").select("id, title, subject, exam_date, description, created_at").order("exam_date", { ascending: true });
  if (error) throw error;
  return (data ?? []) as ExamItem[];
}

export async function fetchUpcomingExamsCount(): Promise<number> {
  const { count, error } = await supabase
    .from("exams").select("id", { count: "exact", head: true })
    .gte("exam_date", new Date().toISOString());
  if (error) return 0;
  return count ?? 0;
}

export async function fetchMyHomework(userId: string): Promise<HomeworkItem[]> {
  const { data, error } = await supabase.from("homework").select("*")
    .eq("user_id", userId).order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as HomeworkItem[];
}

export async function fetchTodayPeriods(): Promise<SchedulePeriod[]> {
  const dayIndex = new Date().getDay(); // 0..6 sun..sat
  const { data: { user } } = await supabase.auth.getUser();
  let grade: string | null = null;
  let section: string | null = null;
  if (user) {
    const { data: profile } = await supabase.from("profiles").select("grade, section").eq("id", user.id).maybeSingle();
    grade = profile?.grade ?? null;
    section = profile?.section ?? null;
  }
  const { data: dayRows, error: dayErr } = await supabase
    .from("weekly_schedule").select("*").eq("day_index", dayIndex);
  if (dayErr) return [];
  const day = pickScheduleVariants((dayRows ?? []) as ScheduleDay[], grade, section)[0];
  if (!day || day.is_holiday) return [];
  const { data, error } = await supabase.from("schedule_periods").select("*")
    .eq("day_id", day.id).order("period_number", { ascending: true });
  if (error) return [];
  return (data ?? []) as SchedulePeriod[];
}


// ==================== QUIZZES ====================

export type QuestionType = "mcq" | "true_false" | "text";

export interface Quiz {
  id: string;
  title: string;
  subject: string;
  description: string | null;
  grade: string | null;
  section: string | null;
  duration_minutes: number | null;
  is_published: boolean;
  created_at: string;
}

export interface QuizQuestion {
  id: string;
  quiz_id: string;
  position: number;
  type: QuestionType;
  question: string;
  options: string[] | null;
  correct_answer: string | null;
  points: number;
}

export interface QuizAttempt {
  id: string;
  quiz_id: string;
  user_id: string;
  started_at: string;
  submitted_at: string | null;
  score: number | null;
  max_score: number | null;
  status: "in_progress" | "submitted" | "graded";
}

export interface QuizAnswer {
  id: string;
  attempt_id: string;
  question_id: string;
  answer: string | null;
  is_correct: boolean | null;
  points_awarded: number | null;
  ai_feedback: string | null;
}

export async function fetchQuizzes(): Promise<Quiz[]> {
  const { data, error } = await supabase.from("quizzes").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Quiz[];
}

// ⚠️ للطالب أثناء أداء الاختبار: لا نجلب correct_answer إطلاقاً حتى لا يظهر
// بشبكة المتصفح قبل الإرسال. التصحيح الفعلي يصير سيرفرياً في submitQuiz.
export async function fetchQuizWithQuestions(quizId: string): Promise<{ quiz: Quiz; questions: QuizQuestion[] }> {
  const [{ data: quiz, error: qErr }, { data: questions, error: qsErr }] = await Promise.all([
    supabase.from("quizzes").select("*").eq("id", quizId).maybeSingle(),
    supabase
      .from("quiz_questions")
      .select("id, quiz_id, position, type, question, options, points")
      .eq("quiz_id", quizId)
      .order("position", { ascending: true }),
  ]);
  if (qErr) throw qErr;
  if (qsErr) throw qsErr;
  if (!quiz) throw new Error("الاختبار غير موجود");
  return {
    quiz: quiz as Quiz,
    questions: (questions ?? []).map((q) => ({ ...q, correct_answer: null })) as QuizQuestion[],
  };
}

export async function createQuiz(p: {
  title: string; subject: string; description?: string;
  grade?: string | null; section?: string | null; duration_minutes?: number;
  questions: Array<{ type: QuestionType; question: string; options?: string[]; correct_answer?: string; points?: number }>;
}) {
  const { data: { user } } = await supabase.auth.getUser();
  const { data: quiz, error } = await supabase.from("quizzes").insert({
    title: p.title, subject: p.subject, description: p.description ?? null,
    grade: p.grade ?? null, section: p.section ?? null,
    duration_minutes: p.duration_minutes ?? 30,
    created_by: user?.id,
  }).select().single();
  if (error) throw error;
  if (p.questions.length > 0) {
    const rows = p.questions.map((q, i) => ({
      quiz_id: quiz.id,
      position: i,
      type: q.type,
      question: q.question,
      options: q.options ?? null,
      correct_answer: q.correct_answer ?? null,
      points: q.points ?? 1,
    }));
    const { error: qErr } = await supabase.from("quiz_questions").insert(rows);
    if (qErr) throw qErr;
  }
  return quiz.id as string;
}

export async function deleteQuiz(id: string) {
  const { error } = await supabase.from("quizzes").delete().eq("id", id);
  if (error) throw error;
}

export async function startOrGetAttempt(quizId: string): Promise<QuizAttempt> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("سجّل الدخول أولاً");
  const { data: existing } = await supabase.from("quiz_attempts").select("*")
    .eq("quiz_id", quizId).eq("user_id", user.id).order("started_at", { ascending: false }).limit(1);
  if (existing && existing.length > 0) return existing[0] as QuizAttempt;
  const { data, error } = await supabase.from("quiz_attempts").insert({
    quiz_id: quizId, user_id: user.id,
  }).select().single();
  if (error) throw error;
  return data as QuizAttempt;
}

export async function fetchAttemptAnswers(attemptId: string): Promise<QuizAnswer[]> {
  const { data, error } = await supabase.from("quiz_answers").select("*").eq("attempt_id", attemptId);
  if (error) throw error;
  return (data ?? []) as QuizAnswer[];
}

// الإرسال + التصحيح صار بالكامل سيرفرياً (submitQuizAttempt) — المتصفح ما يشوف
// correct_answer ولا يكتب الدرجة مباشرة، فقط يرسل إجابات الطالب الخام.
export async function submitQuiz(args: {
  attemptId: string;
  quizId: string;
  answers: Record<string, string>; // question_id -> answer
}): Promise<QuizAttempt> {
  const { submitQuizAttempt } = await import("@/lib/api/quiz-grading.functions");
  const updated = await submitQuizAttempt({ data: args });
  return updated as QuizAttempt;
}

// ==================== VIDEOS ====================

export interface VideoItem {
  id: string;
  title: string;
  description: string | null;
  video_url: string;
  thumbnail_url: string | null;
  subject: string | null;
  grade: string | null;
  section: string | null;
  created_at: string;
}

export async function fetchVideos(): Promise<VideoItem[]> {
  const { data, error } = await supabase.from("videos").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as VideoItem[];
}

export async function createVideo(p: {
  title: string; description?: string; video_url: string; thumbnail_url?: string;
  subject?: string; grade?: string | null; section?: string | null;
}) {
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase.from("videos").insert({
    title: p.title,
    description: p.description ?? null,
    video_url: p.video_url,
    thumbnail_url: p.thumbnail_url ?? null,
    subject: p.subject ?? null,
    grade: p.grade ?? null,
    section: p.section ?? null,
    created_by: user?.id,
  });
  if (error) throw error;
}

export async function deleteVideo(id: string) {
  const { error } = await supabase.from("videos").delete().eq("id", id);
  if (error) throw error;
}

// YouTube helper: extract ID from various URL shapes
export function youtubeEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    if (u.hostname.includes("youtube.com")) {
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (u.pathname.startsWith("/embed/")) return url;
    }
  } catch { /* not a url */ }
  return null;
}

// ==================== PROFILE (extended) ====================

export interface FullProfile {
  id: string;
  full_name: string;
  student_id: string | null;
  grade: string | null;
  section: string | null;
  email: string | null;
  admin_label: string | null;
  is_teacher: boolean;
  teaching_grade: string | null;
  teaching_section: string | null;
  teaching_subject: string | null;
  phone: string | null;
  bio: string | null;
}

export async function fetchProfileById(id: string): Promise<FullProfile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, student_id, grade, section, email, admin_label, is_teacher, teaching_grade, teaching_section, teaching_subject, phone, bio")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return (data as FullProfile) ?? null;
}

// ==================== TEACHERS (from profiles) ====================

export interface TeacherProfile {
  id: string;
  full_name: string;
  teaching_subject: string | null;
  teaching_grade: string | null;
  teaching_section: string | null;
  phone: string | null;
  email: string | null;
  bio: string | null;
  admin_label: string | null;
}

export async function fetchTeacherProfiles(filter?: { grade?: string | null; section?: string | null }): Promise<TeacherProfile[]> {
  let q = supabase
    .from("profiles")
    .select("id, full_name, teaching_subject, teaching_grade, teaching_section, phone, email, bio, admin_label")
    .eq("is_teacher", true)
    .order("full_name", { ascending: true });
  if (filter?.grade) {
    q = q.or(`teaching_grade.is.null,teaching_grade.eq.${filter.grade}`);
  }
  const { data, error } = await q;
  if (error) throw error;
  let list = (data ?? []) as TeacherProfile[];
  if (filter?.section) {
    list = list.filter((t) => !t.teaching_section || t.teaching_section === filter.section);
  }
  return list;
}

// ==================== DIRECT MESSAGES ====================

export interface DirectMessage {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  attachment_url: string | null;
  attachment_type: AttachmentType | null;
  attachment_name: string | null;
  attachment_size: number | null;
  edited_at: string | null;
  deleted_at: string | null;
  read_at: string | null;
  created_at: string;
  reactions?: Reaction[];
}

export async function fetchDirectMessages(otherUserId: string): Promise<DirectMessage[]> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("سجّل الدخول أولاً");
  const { data, error } = await supabase
    .from("direct_messages")
    .select("*")
    .or(`and(sender_id.eq.${user.id},receiver_id.eq.${otherUserId}),and(sender_id.eq.${otherUserId},receiver_id.eq.${user.id})`)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as DirectMessage[];
}

export async function sendDirectMessage(
  receiverId: string,
  content: string,
  att?: { url: string; type: AttachmentType; name: string; size: number } | null,
): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("سجّل الدخول أولاً");
  const { error } = await supabase.from("direct_messages").insert({
    sender_id: user.id,
    receiver_id: receiverId,
    content: content.trim(),
    attachment_url: att?.url ?? null,
    attachment_type: att?.type ?? null,
    attachment_name: att?.name ?? null,
    attachment_size: att?.size ?? null,
  });
  if (error) {
    if (/blocked/i.test(error.message)) throw new Error("لا يمكن إرسال الرسالة — تم حظرك أو المستخدم غير متاح.");
    throw error;
  }
}

// ==================== CHAT MEDIA / EDIT / DELETE / REACTIONS / BLOCK ====================

async function compressImage(file: File, quality: "high" | "medium" | "low"): Promise<Blob> {
  if (quality === "high") return file;
  const maxSide = quality === "medium" ? 1600 : 900;
  const q = quality === "medium" ? 0.85 : 0.65;
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = url;
    });
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    c.getContext("2d")!.drawImage(img, 0, 0, w, h);
    return await new Promise<Blob>((res) => c.toBlob((b) => res(b || file), "image/jpeg", q));
  } finally { URL.revokeObjectURL(url); }
}

export function detectAttachmentType(file: File): AttachmentType {
  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("video/")) return "video";
  if (file.type.startsWith("audio/")) return "audio";
  return "file";
}

export async function uploadChatMedia(
  file: File | Blob,
  opts?: { filename?: string; quality?: "high" | "medium" | "low" },
): Promise<{ url: string; path: string; size: number; name: string; type: AttachmentType }> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("سجّل الدخول أولاً");
  let payload: Blob = file;
  const originalName = opts?.filename ?? (file instanceof File ? file.name : "media");
  const mime = file instanceof Blob ? file.type : "application/octet-stream";
  const type: AttachmentType = mime.startsWith("image/") ? "image"
    : mime.startsWith("video/") ? "video"
    : mime.startsWith("audio/") ? "audio" : "file";
  if (type === "image" && file instanceof File && opts?.quality && opts.quality !== "high") {
    payload = await compressImage(file, opts.quality);
  }
  const safe = originalName.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${user.id}/${Date.now()}_${safe}`;
  const up = await supabase.storage.from("chat-media").upload(path, payload, {
    contentType: mime || undefined,
    upsert: false,
  });
  if (up.error) throw up.error;
  const { data: signed, error: sErr } = await supabase.storage.from("chat-media").createSignedUrl(path, 60 * 60 * 24 * 7);
  if (sErr) throw sErr;
  return { url: signed.signedUrl, path, size: payload.size, name: originalName, type };
}

export async function refreshChatMediaUrl(publicOrSigned: string): Promise<string> {
  // extract path after /chat-media/
  const m = publicOrSigned.match(/chat-media\/([^?]+)/);
  if (!m) return publicOrSigned;
  const { data } = await supabase.storage.from("chat-media").createSignedUrl(m[1], 60 * 60);
  return data?.signedUrl ?? publicOrSigned;
}

export async function editMessage(id: string, content: string) {
  const { error } = await supabase.from("messages")
    .update({ content, edited_at: new Date().toISOString() }).eq("id", id);
  if (error) throw error;
}
export async function softDeleteMessage(id: string) {
  const { error } = await supabase.from("messages")
    .update({ content: "", attachment_url: null, deleted_at: new Date().toISOString() }).eq("id", id);
  if (error) throw error;
}
export async function editDirectMessage(id: string, content: string) {
  const { error } = await supabase.from("direct_messages")
    .update({ content, edited_at: new Date().toISOString() }).eq("id", id);
  if (error) throw error;
}
export async function softDeleteDirectMessage(id: string) {
  const { error } = await supabase.from("direct_messages")
    .update({ content: "", attachment_url: null, deleted_at: new Date().toISOString() }).eq("id", id);
  if (error) throw error;
}

export async function fetchReactions(messageIds: string[], scope: "group" | "dm"): Promise<Reaction[]> {
  if (messageIds.length === 0) return [];
  const table = scope === "group" ? "message_reactions" : "dm_reactions";
  const { data, error } = await supabase.from(table).select("*").in("message_id", messageIds);
  if (error) throw error;
  return (data ?? []) as Reaction[];
}
export async function toggleReaction(scope: "group" | "dm", messageId: string, emoji: string) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("سجّل الدخول");
  const table = scope === "group" ? "message_reactions" : "dm_reactions";
  const { data: existing } = await supabase.from(table).select("id")
    .eq("message_id", messageId).eq("user_id", user.id).eq("emoji", emoji).maybeSingle();
  if (existing) {
    await supabase.from(table).delete().eq("id", existing.id);
  } else {
    await supabase.from(table).insert({ message_id: messageId, user_id: user.id, emoji });
  }
}

export async function blockUser(otherId: string) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("سجّل الدخول");
  const { error } = await supabase.from("blocked_users").insert({ blocker_id: user.id, blocked_id: otherId });
  if (error && !/duplicate/i.test(error.message)) throw error;
}
export async function unblockUser(otherId: string) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("سجّل الدخول");
  const { error } = await supabase.from("blocked_users").delete()
    .eq("blocker_id", user.id).eq("blocked_id", otherId);
  if (error) throw error;
}
export async function isBlocked(otherId: string): Promise<boolean> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const { data } = await supabase.from("blocked_users").select("blocker_id")
    .eq("blocker_id", user.id).eq("blocked_id", otherId).maybeSingle();
  return !!data;
}

// ==================== CONVERSATIONS INBOX ====================

export interface ConversationSummary {
  other_id: string;
  other_name: string;
  last_content: string;
  last_at: string;
  unread: number;
}

export async function fetchConversations(): Promise<ConversationSummary[]> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data, error } = await supabase.from("direct_messages")
    .select("id, sender_id, receiver_id, content, created_at, read_at, deleted_at")
    .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) throw error;
  const map = new Map<string, ConversationSummary>();
  for (const m of data ?? []) {
    const other = m.sender_id === user.id ? m.receiver_id : m.sender_id;
    const existing = map.get(other);
    const preview = m.deleted_at ? "رسالة محذوفة" : (m.content || "📎 مرفق");
    if (!existing) {
      map.set(other, { other_id: other, other_name: "", last_content: preview, last_at: m.created_at, unread: 0 });
    }
    if (m.receiver_id === user.id && !m.read_at) {
      const cur = map.get(other)!; cur.unread += 1;
    }
  }
  const ids = [...map.keys()];
  if (ids.length > 0) {
    const { data: profs } = await supabase.from("profiles").select("id, full_name").in("id", ids);
    for (const p of profs ?? []) {
      const c = map.get(p.id); if (c) c.other_name = p.full_name;
    }
  }
  return [...map.values()];
}
