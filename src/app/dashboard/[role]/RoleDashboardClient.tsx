"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Bell, BookOpen, CalendarCheck, ChevronDown, GraduationCap, LayoutDashboard, LogOut, Mail, Menu, MessageCircle, Mic, MicOff, Search, Send, Settings, TrendingUp, UserRound, UsersRound, Volume2, WalletCards, X, Plus } from "lucide-react";
import { loadSuccessStories, saveSuccessStories, type SuccessStory } from "@/lib/success-stories";
import { COURSE_APPLICATIONS_STORAGE_KEY, COURSE_APPLICATIONS_UPDATED_EVENT, loadCourseApplications, type CourseApplication } from "@/lib/course-applications";
import { loadStudentTalents, saveStudentTalents, type StudentTalent } from "@/lib/student-talents";
import { loadTimetableEntries, saveTimetableEntries, TIMETABLE_DAYS, TIMETABLE_STORAGE_KEY, TIMETABLE_UPDATED_EVENT, type TimetableEntry } from "@/lib/timetables";

function subscribeToDateChange() {
  return () => {};
}

function subscribeToLanguageChange(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("ayaz-language-change", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("ayaz-language-change", onStoreChange);
  };
}

function getLanguageSnapshot(): "EN" | "RU" {
  return localStorage.getItem("ayaz-language") === "RU" ? "RU" : "EN";
}

function getServerLanguageSnapshot(): "EN" | "RU" {
  return "EN";
}

function updateLanguage(language: "EN" | "RU") {
  localStorage.setItem("ayaz-language", language);
  window.dispatchEvent(new Event("ayaz-language-change"));
}

function getToday() {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

function getServerToday() {
  return "";
}

const romanUrduTranslations: Record<string, string> = {
  "Dashboard": "Dashboard",
  "Students": "Students",
  "Teachers": "Ustads",
  "Courses": "Courses",
  "Attendance": "Hazri",
  "Fees": "Fees",
  "Announcements": "Ailanat",
  "Success Stories": "Kamiyabi ki kahaniyan",
  "Ayaz Institute Talent": "Ayaz Institute ke hunarmand",
  "Inbox": "Inbox",
  "My Courses": "Mere Courses",
  "My Students": "Mere Students",
  "Timetable": "Time Table",
  "Fee Status": "Fees ki surat-e-haal",
  "Teacher": "Ustad",
  "Student": "Student",
  "Admin": "Admin",
  "Settings": "Settings",
  "Log out": "Logout",
  "Search anything...": "Kuch bhi talash karein...",
  "Good morning": "Assalam-o-Alaikum",
  "Total Students": "Kul students",
  "Total Teachers": "Kul ustad",
  "Active Courses": "Jari courses",
  "Fees Collected": "Wasool shuda fees",
  "Today's Classes": "Aaj ki classes",
  "Portal": "Portal",
  "Here is today’s overview of your academy activity.": "Aaj ki academy activity ka khulasa yahan hai.",
  "View and manage": "Dekhein aur manage karein",
  "information.": "ki maloomat.",
  "Today": "Aaj",
  "Assigned Courses": "Mansub courses",
  "No records yet": "Abhi koi record nahi",
  "No registrations yet": "Abhi koi registration nahi",
  "No records": "Koi record nahi",
  "Nothing has been added yet.": "Abhi tak kuch add nahi kiya gaya.",
  "View all": "Sab dekhein",
  "Recent Registrations": "Haliya registrations",
  "recent student records": "haliya student records",
  "Today's Attendance": "Aaj ki hazri",
  "Attendance Summary": "Hazri ka khulasa",
  "No activity yet": "Abhi koi activity nahi",
  "No course": "Koi course nahi",
  "Course": "Course",
  "Date": "Tareekh",
  "Contact": "Rabtay ki maloomat",
  "Present": "Hazir",
  "Recorded": "Darj",
  "Paid": "Ada shuda",
  "students present": "students hazir",
  "students marked": "students ki hazri darj",
  "PKR 0 remaining": "PKR 0 baqi",
  "records": "records",
  "No records added yet": "Abhi koi record add nahi hua",
  "No timetable entries yet.": "Abhi koi time table nahi hai.",
  "Manage the weekly schedule.": "Haftawar schedule manage karein.",
  "View the weekly schedule.": "Haftawar schedule dekhein.",
  "Create timetable": "Time Table banayein",
  "Add timetable entry": "Time Table mein entry add karein",
  "Edit timetable entry": "Time Table entry edit karein",
  "Day": "Din",
  "Start time": "Shuru hone ka waqt",
  "End time": "Khatam hone ka waqt",
  "Room / location": "Classroom / jagah",
  "Time": "Waqt",
  "Actions": "Actions",
  "Edit": "Edit",
  "Delete": "Delete",
  "Delete this timetable entry?": "Kya aap yeh time table entry delete karna chahte hain?",
  "Course and teacher are required.": "Course aur ustad ka naam zaroori hai.",
  "End time must be after start time.": "Khatam hone ka waqt, shuru hone ke waqt ke baad hona chahiye.",
  "Monday": "Peer",
  "Tuesday": "Mangal",
  "Wednesday": "Budh",
  "Thursday": "Jumeraat",
  "Friday": "Jumma",
  "Saturday": "Hafta",
  "Sunday": "Itwaar",
  "Add": "Add",
  "Add Student": "Student add karein",
  "Sr. No.": "Silsila number",
  "Contact Number": "Rabtay ka number",
  "Email": "Email",
  "Status": "Haalat",
  "Subject": "Mauzu",
  "Salary": "Tankhwa",
  "Duration": "Muddat",
  "Record Status": "Record ka haal",
  "Fee Amount": "Fees ki raqam",
  "Payment Status": "Adaigi ka haal",
  "Announcement": "Ailan",
  "Details": "Tafseel",
  "Audience": "Kin ke liye",
  "Story": "Kahani",
  "Talent / Skill": "Hunar",
  "Type": "Qisam",
  "Applicant": "Darkhwast guzar",
  "Course / Subject": "Course / Mauzu",
  "Extra": "Mazeed",
  "Name": "Naam",
  "Student Attendance": "Student ki hazri",
  "Teacher Attendance": "Ustad ki hazri",
  "Notifications": "Notifications",
  "Notifications enabled": "Notifications chalu hain",
  "Notifications off": "Notifications band hain",
  "Receive notifications": "Notifications hasil karein",
  "Personalize your dashboard": "Apna dashboard customize karein",
  "Theme": "Theme",
  "Language": "Zaban",
  "Close settings": "Settings band karein",
  "Add student": "Student add karein",
  "Enter student details": "Student ki tafseel darj karein",
  "Full name": "Poora naam",
  "Student name": "Student ka naam",
  "Contact number": "Rabtay ka number",
  "Email address": "Email address",
  "Course name": "Course ka naam",
  "Cancel": "Mansookh",
  "Add announcement": "Ailan add karein",
  "Add success story": "Kamiyabi ki kahani add karein",
  "Add student talent": "Student ka hunar add karein",
  "Enter the required details": "Zaroori tafseel darj karein",
  "Student / Teacher name": "Student / Ustad ka naam",
  "Announcement title": "Ailan ka unwan",
  "Fee amount": "Fees ki raqam",
  "Course details": "Course ki tafseel",
  "Attendance status": "Hazri ka haal",
  "Payment status": "Adaigi ka haal",
  "Student story": "Student ki kahani",
  "Talent / skill": "Hunar",
  "Talent details": "Hunar ki tafseel",
  "Extra information": "Mazeed maloomat",
  "Salary (PKR)": "Tankhwa (PKR)",
  "Enter name": "Naam darj karein",
  "Enter details": "Tafseel darj karein",
  "Enter extra information": "Mazeed maloomat darj karein",
  "Save": "Save karein",
  "Online": "Online",
  "Ayaz Institute AI Agent": "Ayaz Institute AI Agent",
  "Ayaz Teacher Assistant": "Ayaz Teacher Assistant",
  "Ayaz Student Assistant": "Ayaz Student Assistant",
  "Open AI Agent": "AI Agent kholein",
  "Listening": "Sun raha hai",
  "Start voice input": "Voice input shuru karein",
  "Ask the agent...": "Agent se poochein...",
  "Speak": "Bol kar sunayein",
  "Speak last response": "Aakhri jawab sunayein",
  "Send": "Bhejein",
};

function dashboardText(language: "EN" | "RU", text: string) {
  return language === "RU" ? romanUrduTranslations[text] ?? text : text;
}

function formatRecordDate(value: string) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default function RoleDashboardClient({ role }: { role: string }) {
  const router = useRouter();
  const roleName = role === "admin" ? "Admin" : role === "teacher" ? "Teacher" : "Student";
  const today = useSyncExternalStore(subscribeToDateChange, getToday, getServerToday);
  const [active, setActive] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);
  const [agentInput, setAgentInput] = useState("");
  const [agentLanguage, setAgentLanguage] = useState<"EN" | "RU">("EN");
  const [isListening, setIsListening] = useState(false);
  const [agentMessages, setAgentMessages] = useState<{role: "user" | "agent"; text: string}[]>([
    { role: "agent", text: "Assalam-o-Alaikum! Main Ayaz Institute AI Management Assistant hoon. Main academy information provide kar sakta hoon." },
  ]);
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "Maroon";
    const savedTheme = localStorage.getItem("ayaz-theme");
    return savedTheme === "Light" || savedTheme === "Dark" || savedTheme === "Maroon" ? savedTheme : "Maroon";
  });
  const language = useSyncExternalStore(subscribeToLanguageChange, getLanguageSnapshot, getServerLanguageSnapshot);
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => typeof window === "undefined" ? true : localStorage.getItem("ayaz-notifications") !== "off");
  const [addStudentOpen, setAddStudentOpen] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentCourse, setStudentCourse] = useState("");
  const [students, setStudents] = useState<string[][]>([]);
  const [teachers, setTeachers] = useState<string[][]>([]);
  const [courses, setCourses] = useState<string[][]>([]);
  const [studentAttendance, setStudentAttendance] = useState<string[][]>([]);
  const [teacherAttendance, setTeacherAttendance] = useState<string[][]>([]);
  const [attendanceType, setAttendanceType] = useState<"Student" | "Teacher">("Student");
  const [fees, setFees] = useState<string[][]>([]);
  const [announcements, setAnnouncements] = useState<string[][]>([]);
  const [successStories, setSuccessStories] = useState<SuccessStory[]>(() => loadSuccessStories());
  const [studentTalents, setStudentTalents] = useState<StudentTalent[]>(() => loadStudentTalents());
  const [applications, setApplications] = useState<CourseApplication[]>(() => loadCourseApplications());
  const [timetableEntries, setTimetableEntries] = useState<TimetableEntry[]>(() => loadTimetableEntries());
  const [moduleModalOpen, setModuleModalOpen] = useState(false);
  const [recordName, setRecordName] = useState("");
  const [recordDetail, setRecordDetail] = useState("");
  const [recordExtra, setRecordExtra] = useState("");
  const [teacherPhone, setTeacherPhone] = useState("");
  const isAdmin = roleName === "Admin";
  const isTeacher = roleName === "Teacher";
  const nav = isAdmin ? ["Dashboard","Students","Teachers","Courses","Attendance","Timetable","Fees","Announcements","Success Stories","Ayaz Institute Talent","Inbox"] : isTeacher ? ["Dashboard","My Courses","My Students","Attendance","Timetable","Announcements"] : ["Dashboard","My Courses","Attendance","Timetable","Fee Status","Announcements"];
  const stats = isAdmin ? [[String(students.length),"Total Students"],["0","Total Teachers"],["0","Active Courses"],["PKR 0","Fees Collected"]] : isTeacher ? [["0","Assigned Courses"],["0","My Students"],["0%","Attendance"],["0","Today's Classes"]] : [["0","My Courses"],["0%","Attendance"],["PKR 0","Paid Fees"],["0","New Notices"]];
  const profileName = isAdmin ? "Ali Khan" : isTeacher ? "Sara Khan" : "Ahmed Khan";
  const t = (text: string) => dashboardText(language, text);

  useEffect(() => {
    document.documentElement.dataset.theme = theme.toLowerCase();
    localStorage.setItem("ayaz-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === "RU" ? "ur" : "en";
  }, [language]);

  useEffect(() => {
    const refreshApplications = () => setApplications(loadCourseApplications());
    const handleStorage = (event: StorageEvent) => {
      if (event.key === COURSE_APPLICATIONS_STORAGE_KEY) refreshApplications();
    };
    window.addEventListener("storage", handleStorage);
    window.addEventListener(COURSE_APPLICATIONS_UPDATED_EVENT, refreshApplications);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(COURSE_APPLICATIONS_UPDATED_EVENT, refreshApplications);
    };
  }, []);

  useEffect(() => {
    const refreshTimetable = () => setTimetableEntries(loadTimetableEntries());
    const handleStorage = (event: StorageEvent) => {
      if (event.key === TIMETABLE_STORAGE_KEY) refreshTimetable();
    };
    window.addEventListener("storage", handleStorage);
    window.addEventListener(TIMETABLE_UPDATED_EVENT, refreshTimetable);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(TIMETABLE_UPDATED_EVENT, refreshTimetable);
    };
  }, []);

  function addStudent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!studentName.trim() || !studentPhone.trim()) return;
    setStudents((current) => [...current, [studentName, studentPhone, studentEmail, studentCourse, new Date().toISOString()]]);
    setStudentName("");
    setStudentPhone("");
    setStudentEmail("");
    setStudentCourse("");
    setAddStudentOpen(false);
  }

  function sendAgentMessage() {
    const text = agentInput.trim();
    if (!text) return;
    const lower = text.toLowerCase();
    let reply = agentLanguage === "RU"
      ? "Students, teachers, courses, attendance aur fees ke bare mein poochein."
      : "Please ask about students, teachers, courses, attendance or fees.";
    if (roleName === "Student") reply = agentLanguage === "RU"
      ? "Main aapke course, attendance aur fee status mein madad kar sakta hoon."
      : "I can help you with your course, attendance and fee status.";
    else if (lower.includes("attendance") || lower.includes("hazri")) reply = agentLanguage === "RU" ? "Attendance records abhi khali hain." : "Attendance records are currently empty.";
    else if (lower.includes("fee") || lower.includes("fees")) reply = agentLanguage === "RU" ? "Fee records abhi khali hain." : "Fee records are currently empty.";
    else if (lower.includes("student")) reply = isAdmin
      ? (agentLanguage === "RU" ? `${students.length} students registered hain.` : `There are ${students.length} registered students.`)
      : (agentLanguage === "RU" ? "Student records sirf authorized role ko milengi." : "Student records are available only to authorized roles.");
    else if (lower.includes("teacher")) reply = isAdmin
      ? (agentLanguage === "RU" ? "Abhi current teacher records khali hain." : "There are 0 teachers in the current records.")
      : (agentLanguage === "RU" ? "Aap sirf apne assigned course ki information dekh sakte hain." : "You can view only your assigned course information.");
    else if (lower.includes("course")) reply = agentLanguage === "RU" ? "Abhi koi course record nahi hai." : "There are currently no course records.";
    setAgentMessages((current) => [...current, { role: "user", text }, { role: "agent", text: reply }]);
    setAgentInput("");
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const speech = new SpeechSynthesisUtterance(reply);
      speech.lang = agentLanguage === "RU" ? "ur-PK" : "en-US";
      window.speechSynthesis.speak(speech);
    }
  }

  function startVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setAgentMessages((current) => [...current, { role: "agent", text: agentLanguage === "RU" ? "Is browser mein voice input available nahi hai." : "Voice input is not available in this browser." }]);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = agentLanguage === "RU" ? "ur-PK" : "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript;
      if (transcript) setAgentInput(transcript);
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    setIsListening(true);
    recognition.start();
  }

  function changeAgentLanguage(language: "EN" | "RU") {
    setAgentLanguage(language);
    setAgentMessages((current) => [...current, { role: "agent", text: language === "RU" ? "Roman Urdu mode active hai." : "English mode is active." }]);
  }

  function speakLastResponse() {
    const lastAgentMessage = [...agentMessages].reverse().find((message) => message.role === "agent");
    if (!lastAgentMessage || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(lastAgentMessage.text);
    speech.lang = agentLanguage === "RU" ? "ur-PK" : "en-US";
    window.speechSynthesis.speak(speech);
  }

  function addModuleRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!recordName.trim()) return;
    if (active === "Teachers" && !teacherPhone.trim()) return;
    if (active === "Success Stories" && (!recordDetail.trim() || !recordExtra.trim())) return;
    const createdAt = new Date().toISOString();
    const record = [recordName.trim(), recordDetail.trim(), recordExtra.trim(), "Active", createdAt];
    if (active === "Teachers") setTeachers((current) => [...current, [recordName.trim(), recordDetail.trim(), recordExtra.trim(), teacherPhone.trim(), "Active", createdAt]]);
    else if (active === "Courses" || active === "My Courses") setCourses((current) => [...current, record]);
    else if (active === "Attendance") {
      if (attendanceType === "Teacher") setTeacherAttendance((current) => [...current, record]);
      else setStudentAttendance((current) => [...current, record]);
    }
    else if (active === "Fees" || active === "Fee Status") setFees((current) => [...current, record]);
    else if (active === "Announcements") setAnnouncements((current) => [...current, [recordName.trim(), recordDetail.trim(), "Published", "All", createdAt]]);
    else if (active === "Success Stories") {
      const nextStories = [...successStories, { name: recordName.trim(), course: recordDetail.trim(), quote: recordExtra.trim(), createdAt }];
      setSuccessStories(nextStories);
      saveSuccessStories(nextStories);
    }
    else if (active === "Ayaz Institute Talent") {
      if (!recordDetail.trim() || !recordExtra.trim()) return;
      const nextTalents = [...studentTalents, { student: recordName.trim(), talent: recordDetail.trim(), details: recordExtra.trim(), createdAt }];
      setStudentTalents(nextTalents);
      saveStudentTalents(nextTalents);
    }
    setRecordName("");
    setRecordDetail("");
    setRecordExtra("");
    setTeacherPhone("");
    setModuleModalOpen(false);
  }

  return (
    <main className="role-dashboard">
      {mobileOpen && <button className="role-sidebar-backdrop" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`role-dashboard-sidebar ${isAdmin ? "admin-scroll-menu" : ""} ${mobileOpen ? "open" : ""}`}>
        <div className="brand"><div className="brand-mark"><GraduationCap size={23} /></div><div><strong>AYAZ</strong><span>INSTITUTE</span></div></div>
        <button className="role-sidebar-close" onClick={() => setMobileOpen(false)}><X size={18} /></button>
        <nav>{nav.map((item) => <button key={item} className={active === item ? "active" : ""} onClick={() => { setActive(item); setMobileOpen(false); }}><LayoutDashboard size={18} /><span>{t(item)}</span></button>)}</nav>
        <button className="role-sidebar-settings" onClick={() => { setSettingsOpen(true); setMobileOpen(false); }}><Settings size={18} /><span>{t("Settings")}</span></button>
        <div className="role-dashboard-profile"><div className="avatar">{profileName.split(" ").map((item) => item[0]).join("")}</div><div><strong>{profileName}</strong><span>{t(roleName)}</span></div><button onClick={() => router.push("/login")} aria-label={t("Log out")}><LogOut size={17} /></button></div>
      </aside>
      <section className={`role-dashboard-main ${mobileOpen ? "mobile-menu-open" : ""}`}>
        <header>
          <button className="role-menu-button" onClick={() => setMobileOpen(true)}><Menu size={20} /></button>
          <div className="role-search"><Search size={17} /><input placeholder={t("Search anything...")} /></div>
          <div className="role-header-actions">
            <a className="role-contact" href="https://wa.me/923099675642" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={17} /></a>
            <a className="role-contact" href="mailto:maniayaz84@gmail.com" aria-label="Email"><Mail size={17} /></a>
            <button className="role-settings-button" onClick={() => setSettingsOpen(true)} aria-label={t("Settings")} title={t("Settings")}><Settings size={18} /></button>
            <button className="role-notification" onClick={() => setNotificationOpen(!notificationOpen)}><Bell size={18} />{notificationsEnabled && <i />}</button>
            <button className="role-profile-button" onClick={() => setProfileOpen(!profileOpen)}><div>{profileName.split(" ").map((item) => item[0]).join("")}</div><span>{profileName}<small>{t(roleName)}</small></span><ChevronDown size={15} /></button>
          </div>
        </header>
        <div className="role-dashboard-content">
          <div className="role-welcome">
            <div><p>{t(roleName)} {t("Portal")}</p><h1>{active === "Dashboard" ? `${t("Good morning")}, ${profileName}` : t(active)}</h1><span>{active === "Dashboard" ? t("Here is today’s overview of your academy activity.") : active === "Timetable" ? t(isAdmin || isTeacher ? "Manage the weekly schedule." : "View the weekly schedule.") : `${t("View and manage")} ${t(active)} ${t("information.")}`}</span>{today && <div className="role-welcome-date"><CalendarCheck size={14} aria-hidden="true" /><time>{today}</time></div>}</div>
            {!isAdmin && <button><CalendarCheck size={17} /> {t("Today")}</button>}
          </div>
          {active === "Dashboard" ? (
          <>
          <div className="role-stat-grid">{stats.map(([value,label],index) => {
            const Icon = index === 0 ? UsersRound : index === 1 ? isAdmin ? UserRound : WalletCards : index === 2 ? CalendarCheck : TrendingUp;
            return <article key={label}><div className={`role-stat-icon tone-${index}`}><Icon size={20} /></div><div><p>{t(label)}</p><strong>{value}</strong></div><span className="role-stat-trend"><TrendingUp size={12} /> 0%</span></article>;
          })}</div>
          <div className="role-dashboard-grid">
            <article className="role-course-card"><div className="role-card-heading"><div><h2>{t(isAdmin ? "Recent Registrations" : isTeacher ? "Assigned Courses" : "My Courses")}</h2><p>{isAdmin ? (students.length ? `${students.length} ${t("recent student records")}` : t("No registrations yet")) : t("No records yet")}</p></div>{!isAdmin && <button>{t("View all")}</button>}</div>{isAdmin && students.length ? students.slice(-3).reverse().map((student) => <div className="role-record" key={`${student[0]}-${student[1]}`}><div className="role-record-icon"><UserRound size={18} /></div><div><strong>{student[0]}</strong><span>{student[1]} • {student[3] || t("No course")}</span></div><b>ACTIVE</b></div>) : <div className="role-empty-state"><BookOpen size={28} /><strong>{t("No records")}</strong><span>{t("Nothing has been added yet.")}</span></div>}</article>
            <article className="role-attendance-card"><div className="role-card-heading"><div><h2>{t(isAdmin ? "Today's Attendance" : isTeacher ? "Attendance Summary" : "Fee Status")}</h2><p>{t("No activity yet")}</p></div></div><div className="role-progress"><div className="role-progress-ring"><div><strong>0%</strong><span>{t(isAdmin ? "Present" : isTeacher ? "Recorded" : "Paid")}</span></div></div><div className="role-progress-label"><i /><span>{isAdmin ? `0 ${t("students present")}` : isTeacher ? `0 ${t("students marked")}` : t("PKR 0 remaining")}</span></div></div></article>
          </div>
          </>
          ) : active === "Timetable" ? (
            <TimetablePanel
              entries={timetableEntries}
              canManage={isAdmin || isTeacher}
              language={language}
              onSave={saveTimetableEntries}
            />
          ) : (
          <ModuleTable
            active={active}
            isAdmin={isAdmin}
            isTeacher={isTeacher}
            students={students}
            teachers={teachers}
            courses={courses}
            fees={fees}
            announcements={announcements}
            successStories={successStories}
            studentTalents={studentTalents}
            applications={applications}
            language={language}
            attendanceType={attendanceType}
            setAttendanceType={setAttendanceType}
            studentAttendance={studentAttendance}
            teacherAttendance={teacherAttendance}
            onAdd={() => active === "Students" ? setAddStudentOpen(true) : setModuleModalOpen(true)}
          />
          )}
        </div>
      </section>

      {profileOpen && (
        <aside className="role-profile-menu">
          <div className="role-profile-menu-heading"><div>{profileName.split(" ").map((item) => item[0]).join("")}</div><span><strong>{profileName}</strong><small>{roleName}</small></span></div>
          <button onClick={() => { setProfileOpen(false); setSettingsOpen(true); }}><Settings size={16} /> {t("Settings")}</button>
          <button className="role-profile-logout" onClick={() => router.push("/login")}><LogOut size={16} /> {t("Log out")}</button>
        </aside>
      )}

      {notificationOpen && (
        <aside className="role-notification-panel">
          <div className="role-notification-heading"><div><strong>{t("Notifications")}</strong><span>{t(notificationsEnabled ? "Notifications enabled" : "Notifications off")}</span></div><button onClick={() => setNotificationOpen(false)} aria-label={t("Close settings")}><X size={16} /></button></div>
          <div className="role-notification-toggle"><span>{t("Receive notifications")}</span><button className={notificationsEnabled ? "on" : ""} onClick={() => { const next = !notificationsEnabled; setNotificationsEnabled(next); localStorage.setItem("ayaz-notifications", next ? "on" : "off"); }}><i /></button></div>
        </aside>
      )}

      {settingsOpen && (
        <aside className="role-settings-panel">
          <div className="role-settings-heading"><div><strong>{t("Settings")}</strong><span>{t("Personalize your dashboard")}</span></div><button onClick={() => setSettingsOpen(false)} aria-label={t("Close settings")}><X size={18} /></button></div>
          <section><h3>{t("Theme")}</h3><div className="role-theme-options">{["Maroon", "Light", "Dark"].map((item) => <button key={item} className={theme === item ? "active" : ""} onClick={() => { setTheme(item); localStorage.setItem("ayaz-theme", item); }}><i className={`role-theme-preview ${item.toLowerCase()}`} /><span>{item}</span></button>)}</div></section>
          <section><h3>{t("Language")}</h3><div className="role-language-options">{(["EN", "RU"] as const).map((item) => <button key={item} className={language === item ? "active" : ""} onClick={() => updateLanguage(item)}>{item === "EN" ? "English" : "Roman Urdu"}</button>)}</div></section>
          <button className="role-settings-logout" onClick={() => router.push("/login")}><LogOut size={16} /> {t("Log out")}</button>
        </aside>
      )}

      {addStudentOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setAddStudentOpen(false)}>
          <form className="student-modal" onSubmit={addStudent}>
            <div className="student-modal-heading"><div><strong>{t("Add student")}</strong><span>{t("Enter student details")}</span></div><button type="button" onClick={() => setAddStudentOpen(false)} aria-label={t("Cancel")}><X size={18} /></button></div>
            <label>{t("Full name")}<input required value={studentName} onChange={(event) => setStudentName(event.target.value)} placeholder={t("Student name")} /></label>
            <label>{t("Contact number")}<input required type="tel" value={studentPhone} onChange={(event) => setStudentPhone(event.target.value)} placeholder="+92 300 1234567" /></label>
            <label>{t("Email address")}<input type="email" value={studentEmail} onChange={(event) => setStudentEmail(event.target.value)} placeholder="student@example.com" /></label>
            <label>{t("Course")}<input value={studentCourse} onChange={(event) => setStudentCourse(event.target.value)} placeholder={t("Course name")} /></label>
            <div className="student-modal-actions"><button type="button" onClick={() => setAddStudentOpen(false)}>{t("Cancel")}</button><button type="submit" className="primary-button"><Plus size={16} /> {t("Add Student")}</button></div>
          </form>
        </div>
      )}

      {moduleModalOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setModuleModalOpen(false)}>
          <form className="student-modal" onSubmit={addModuleRecord}>
            <div className="student-modal-heading"><div><strong>{t(active === "Announcements" ? "Add announcement" : active === "Success Stories" ? "Add success story" : active === "Ayaz Institute Talent" ? "Add student talent" : "Add")} {active === "Announcements" || active === "Success Stories" || active === "Ayaz Institute Talent" ? "" : t(active.replace("My ", "").replace("Fee Status", "fee"))}</strong><span>{t("Enter the required details")}</span></div><button type="button" onClick={() => setModuleModalOpen(false)} aria-label={t("Cancel")}><X size={18} /></button></div>
            <label>{t(active === "Attendance" ? "Student / Teacher name" : active === "Announcements" ? "Announcement title" : active === "Fees" || active === "Fee Status" ? "Student name" : active === "Courses" || active === "My Courses" ? "Course name" : active === "Success Stories" || active === "Ayaz Institute Talent" ? "Student name" : "Name")}<input required value={recordName} onChange={(event) => setRecordName(event.target.value)} placeholder={t("Enter name")} /></label>
            <label>{t(active === "Teachers" ? "Subject" : active === "Courses" || active === "My Courses" ? "Course details" : active === "Attendance" ? "Attendance status" : active === "Fees" || active === "Fee Status" ? "Fee amount" : active === "Success Stories" ? "Course" : active === "Ayaz Institute Talent" ? "Talent / skill" : "Details")}<input required={active === "Success Stories" || active === "Ayaz Institute Talent"} value={recordDetail} onChange={(event) => setRecordDetail(event.target.value)} placeholder={t("Enter details")} /></label>
            <label>{t(active === "Teachers" ? "Salary (PKR)" : active === "Courses" || active === "My Courses" ? "Duration" : active === "Attendance" ? "Date" : active === "Fees" || active === "Fee Status" ? "Payment status" : active === "Success Stories" ? "Student story" : active === "Ayaz Institute Talent" ? "Talent details" : "Extra information")}<input required={active === "Success Stories" || active === "Ayaz Institute Talent"} value={recordExtra} onChange={(event) => setRecordExtra(event.target.value)} placeholder={t("Enter extra information")} /></label>
            {active === "Teachers" && <label>{t("Contact number")}<input required type="tel" value={teacherPhone} onChange={(event) => setTeacherPhone(event.target.value)} placeholder="+92 300 1234567" /></label>}
            <div className="student-modal-actions"><button type="button" onClick={() => setModuleModalOpen(false)}>{t("Cancel")}</button><button type="submit" className="primary-button"><Plus size={16} /> {t("Save")}</button></div>
          </form>
        </div>
      )}

      <button className={`role-agent-fab ${agentOpen ? "open" : ""}`} onClick={() => setAgentOpen(!agentOpen)} aria-label={t("Open AI Agent")}>
        {agentOpen ? <X size={22} /> : <span className="chat-agent-icon" aria-hidden="true"><i /><i /><b /></span>}
      </button>
      {agentOpen && (
        <aside className="role-agent-panel">
          <div className="role-agent-header">
            <div className="role-agent-icon"><span className="chat-agent-icon small" aria-hidden="true"><i /><i /><b /></span></div>
            <div><strong>{t(isAdmin ? "Ayaz Institute AI Agent" : isTeacher ? "Ayaz Teacher Assistant" : "Ayaz Student Assistant")}</strong><span><i /> {t("Online")}</span></div>
            <div className="role-agent-language"><button className={agentLanguage === "EN" ? "active" : ""} onClick={() => changeAgentLanguage("EN")}>EN</button><button className={agentLanguage === "RU" ? "active" : ""} onClick={() => changeAgentLanguage("RU")}>RU</button></div>
            <button onClick={() => setAgentOpen(false)}><X size={17} /></button>
          </div>
          <div className="role-agent-messages">{agentMessages.map((message, index) => <div key={index} className={`role-agent-message ${message.role}`}>{message.text}</div>)}</div>
          <div className="role-agent-input">
          <button className={`role-voice-button ${isListening ? "listening" : ""}`} onClick={startVoiceInput} aria-label={t(isListening ? "Listening" : "Start voice input")}>{isListening ? <MicOff size={16} /> : <Mic size={16} />}</button>
            <input value={agentInput} onChange={(event) => setAgentInput(event.target.value)} onKeyDown={(event) => event.key === "Enter" && sendAgentMessage()} placeholder={agentLanguage === "RU" ? "Agent se poochein..." : t("Ask the agent...")} />
          <button onClick={() => sendAgentMessage()} aria-label={t("Send")}><Send size={16} /></button>
          <button onClick={speakLastResponse} aria-label={t("Speak last response")} title={t("Speak")}><Volume2 size={16} /></button>
          </div>
        </aside>
      )}
    </main>
  );
}

function TimetablePanel({
  entries,
  canManage,
  language,
  onSave,
}: {
  entries: TimetableEntry[];
  canManage: boolean;
  language: "EN" | "RU";
  onSave: (entries: TimetableEntry[]) => void;
}) {
  const t = (text: string) => dashboardText(language, text);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState<Omit<TimetableEntry, "id">>({
    course: "",
    teacher: "",
    day: "Monday",
    startTime: "",
    endTime: "",
    room: "",
  });
  const orderedEntries = [...entries].sort((first, second) =>
    TIMETABLE_DAYS.indexOf(first.day) - TIMETABLE_DAYS.indexOf(second.day)
    || first.startTime.localeCompare(second.startTime),
  );
  const columnCount = canManage ? 6 : 5;

  function openCreateForm() {
    setEditingId(null);
    setForm({ course: "", teacher: "", day: "Monday", startTime: "", endTime: "", room: "" });
    setFormError("");
    setFormOpen(true);
  }

  function openEditForm(entry: TimetableEntry) {
    setEditingId(entry.id);
    setForm({
      course: entry.course,
      teacher: entry.teacher,
      day: entry.day,
      startTime: entry.startTime,
      endTime: entry.endTime,
      room: entry.room,
    });
    setFormError("");
    setFormOpen(true);
  }

  function saveEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.course.trim() || !form.teacher.trim()) {
      setFormError(t("Course and teacher are required."));
      return;
    }
    if (form.endTime <= form.startTime) {
      setFormError(t("End time must be after start time."));
      return;
    }

    const entry: TimetableEntry = {
      ...form,
      course: form.course.trim(),
      teacher: form.teacher.trim(),
      room: form.room.trim(),
      id: editingId ?? crypto.randomUUID(),
    };
    const nextEntries = editingId
      ? entries.map((current) => current.id === editingId ? entry : current)
      : [...entries, entry];
    onSave(nextEntries);
    setFormOpen(false);
  }

  function deleteEntry(id: string) {
    if (!window.confirm(t("Delete this timetable entry?"))) return;
    onSave(entries.filter((entry) => entry.id !== id));
  }

  return (
    <>
      <article className="role-module-card timetable-card">
        <div className="role-card-heading">
          <div><h2>{t("Timetable")}</h2><p>{t(canManage ? "Manage the weekly schedule." : "View the weekly schedule.")}</p></div>
          {canManage && <button className="timetable-create-button" onClick={openCreateForm}><Plus size={15} /> {t("Create timetable")}</button>}
        </div>
        <div className="role-module-table">
          <table>
            <thead><tr>
              <th>{t("Day")}</th>
              <th>{t("Time")}</th>
              <th>{t("Course")}</th>
              <th>{t("Teacher")}</th>
              <th>{t("Room / location")}</th>
              {canManage && <th>{t("Actions")}</th>}
            </tr></thead>
            <tbody>
              {orderedEntries.length === 0
                ? <tr><td colSpan={columnCount} className="role-table-empty">{t("No timetable entries yet.")}</td></tr>
                : orderedEntries.map((entry) => (
                  <tr key={entry.id}>
                    <td>{t(entry.day)}</td>
                    <td>{entry.startTime} - {entry.endTime}</td>
                    <td>{entry.course}</td>
                    <td>{entry.teacher}</td>
                    <td>{entry.room || "-"}</td>
                    {canManage && <td><div className="timetable-row-actions">
                      <button onClick={() => openEditForm(entry)}>{t("Edit")}</button>
                      <button onClick={() => deleteEntry(entry.id)}>{t("Delete")}</button>
                    </div></td>}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </article>
      {formOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setFormOpen(false)}>
          <form className="student-modal timetable-modal" onSubmit={saveEntry}>
            <div className="student-modal-heading">
              <div><strong>{t(editingId ? "Edit timetable entry" : "Add timetable entry")}</strong><span>{t("Enter the required details")}</span></div>
              <button type="button" onClick={() => setFormOpen(false)} aria-label={t("Cancel")}><X size={18} /></button>
            </div>
            <label>{t("Course")}<input required value={form.course} onChange={(event) => setForm((current) => ({ ...current, course: event.target.value }))} /></label>
            <label>{t("Teacher")}<input required value={form.teacher} onChange={(event) => setForm((current) => ({ ...current, teacher: event.target.value }))} /></label>
            <label>{t("Day")}<select value={form.day} onChange={(event) => {
              const day = TIMETABLE_DAYS.find((candidate) => candidate === event.target.value);
              if (day) setForm((current) => ({ ...current, day }));
            }}>{TIMETABLE_DAYS.map((day) => <option key={day} value={day}>{t(day)}</option>)}</select></label>
            <label>{t("Start time")}<input required type="time" value={form.startTime} onChange={(event) => setForm((current) => ({ ...current, startTime: event.target.value }))} /></label>
            <label>{t("End time")}<input required type="time" value={form.endTime} onChange={(event) => setForm((current) => ({ ...current, endTime: event.target.value }))} /></label>
            <label>{t("Room / location")}<input value={form.room} onChange={(event) => setForm((current) => ({ ...current, room: event.target.value }))} /></label>
            {formError && <p className="timetable-form-error" role="alert">{formError}</p>}
            <div className="student-modal-actions">
              <button type="button" onClick={() => setFormOpen(false)}>{t("Cancel")}</button>
              <button type="submit" className="primary-button">{t("Save")}</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

function ModuleTable({
  active,
  isAdmin,
  isTeacher,
  students,
  teachers,
  courses,
  fees,
  announcements,
  successStories,
  studentTalents,
  applications,
  language,
  attendanceType,
  setAttendanceType,
  studentAttendance,
  teacherAttendance,
  onAdd,
}: {
  active: string;
  isAdmin: boolean;
  isTeacher: boolean;
  students: string[][];
  teachers: string[][];
  courses: string[][];
  fees: string[][];
  announcements: string[][];
  successStories: SuccessStory[];
  studentTalents: StudentTalent[];
  applications: CourseApplication[];
  language: "EN" | "RU";
  attendanceType: "Student" | "Teacher";
  setAttendanceType: (type: "Student" | "Teacher") => void;
  studentAttendance: string[][];
  teacherAttendance: string[][];
  onAdd: () => void;
}) {
  const t = (text: string) => dashboardText(language, text);
  const baseColumns =
    active === "Students" ? ["Student", "Contact Number", "Email", "Status"]
    : active === "Teachers" ? ["Teacher", "Subject", "Salary", "Contact Number", "Status"]
    : active === "Courses" || active === "My Courses" ? ["Course", "Details", "Duration", "Status"]
    : active === "Attendance" ? [attendanceType === "Teacher" ? "Teacher" : "Student", "Status", "Date", "Record Status"]
    : active === "Fees" || active === "Fee Status" ? ["Student", "Fee Amount", "Payment Status", "Status"]
    : active === "Announcements" ? ["Announcement", "Details", "Audience", "Status"]
    : active === "Success Stories" ? ["Student", "Course", "Story", "Status"]
    : active === "Ayaz Institute Talent" ? ["Student", "Talent / Skill", "Details", "Status"]
    : active === "Inbox" ? ["Type", "Applicant", "Course / Subject", "Contact"]
    : active === "My Students" ? ["Student", "Course", "Attendance", "Status"]
    : ["Name", "Details", "Extra", "Status"];

  const columns = [
    ...(isAdmin ? ["Sr. No."] : []),
    ...baseColumns,
    ...(isAdmin && active !== "Attendance" ? ["Date"] : []),
  ];

  const records: { cells: string[]; date: string }[] =
    active === "Students" ? students.map((student) => ({ cells: [student[0], student[1], student[2], "Active"], date: student[4] ?? "" }))
    : active === "Teachers" ? teachers.map((teacher) => ({ cells: teacher.slice(0, 5), date: teacher[5] ?? "" }))
    : active === "Courses" || active === "My Courses" ? courses.map((course) => ({ cells: course.slice(0, 4), date: course[4] ?? "" }))
    : active === "Attendance"
      ? (!isAdmin && isTeacher ? teacherAttendance : !isAdmin ? studentAttendance : attendanceType === "Teacher" ? teacherAttendance : studentAttendance)
        .map((record) => ({
          cells: [record[0] ?? "", record[1] ?? "", formatRecordDate(record[2] || record[4] || ""), record[3] || "Active"],
          date: record[4] ?? "",
        }))
    : active === "Fees" || active === "Fee Status" ? fees.map((fee) => ({ cells: fee.slice(0, 4), date: fee[4] ?? "" }))
    : active === "Announcements" ? announcements.map((announcement) => ({ cells: announcement.slice(0, 4), date: announcement[4] ?? "" }))
    : active === "Success Stories" ? successStories.map((story) => ({ cells: [story.name, story.course, story.quote, "Published"], date: story.createdAt ?? "" }))
    : active === "Ayaz Institute Talent" ? studentTalents.map((talent) => ({ cells: [talent.student, talent.talent, talent.details, "Published"], date: talent.createdAt ?? "" }))
    : active === "Inbox" ? applications.map((application) => ({ cells: [application.type ?? "Student", application.name, application.course, `${application.phone} | ${application.email}`], date: application.submittedAt }))
    : [];

  const canAdd =
    isAdmin && ["Students", "Teachers", "Courses", "Attendance", "Fees", "Announcements", "Success Stories", "Ayaz Institute Talent"].includes(active)
    || isTeacher && ["My Courses", "My Students", "Attendance", "Announcements"].includes(active);

  return (
    <article className={`role-module-card ${isAdmin ? "admin-records" : ""}`}>
      <div className="role-card-heading">
        <div><h2>{t(active === "Attendance" && !isAdmin ? "My Attendance" : active)}</h2><p>{records.length ? `${records.length} ${t("records")}` : t("No records added yet")}</p></div>
        {canAdd && <button className={active === "Students" ? "role-add-student-button" : undefined} onClick={onAdd}><Plus size={15} /> {t(active === "Students" ? "Add Student" : "Add")}</button>}
      </div>
      {active === "Attendance" && isAdmin && (
        <div className="attendance-type-tabs">
          {(["Student", "Teacher"] as const).map((type) => (
            <button key={type} className={attendanceType === type ? "active" : ""} onClick={() => setAttendanceType(type)}>
              {t(type)} {t("Attendance")}
            </button>
          ))}
        </div>
      )}
      <div className="role-module-table">
        <table>
          <thead><tr>{columns.map((column) => <th key={column}>{t(column)}</th>)}</tr></thead>
          <tbody>{records.length === 0 ? <tr><td colSpan={columns.length} className="role-table-empty">{t("No records")}</td></tr> : records.map(({ cells, date }, index) => (
            <tr key={`${cells[0]}-${index}`}>
              {isAdmin && <td>{index + 1}</td>}
              {cells.map((cell, cellIndex) => <td key={cellIndex}>{((active === "Teachers" && cellIndex === 4) || (active !== "Teachers" && active !== "Inbox" && cellIndex === 3)) ? <span className="role-status">{t(cell)}</span> : cell}</td>)}
              {isAdmin && active !== "Attendance" && <td>{formatRecordDate(date)}</td>}
            </tr>
          ))}</tbody>
        </table>
      </div>
    </article>
  );
}
