"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Award, BookOpen, Bot, CheckCircle2, ChevronDown, GraduationCap, Languages, Mail, Menu, MessageCircle, Mic, MicOff, Moon, Send, Settings, Star, Sun, UserRound, UsersRound, Volume2, X } from "lucide-react";
import { loadSuccessStories, SUCCESS_STORIES_STORAGE_KEY, SUCCESS_STORIES_UPDATED_EVENT, type SuccessStory } from "@/lib/success-stories";
import type { SpeechRecognitionInstance } from "@/lib/speech-recognition";
import { saveCourseApplication } from "@/lib/course-applications";
import { loadStudentTalents, STUDENT_TALENTS_STORAGE_KEY, STUDENT_TALENTS_UPDATED_EVENT, type StudentTalent } from "@/lib/student-talents";

const courses: { name: string; detail: string; fee: string; duration: string; level: string }[] = [];

function subscribeToPreferenceChanges(eventName: string, onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(eventName, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(eventName, onStoreChange);
  };
}

function subscribeToThemeChanges(onStoreChange: () => void) {
  return subscribeToPreferenceChanges("ayaz-theme-change", onStoreChange);
}

function subscribeToLanguageChanges(onStoreChange: () => void) {
  return subscribeToPreferenceChanges("ayaz-language-change", onStoreChange);
}

function getThemeSnapshot(): "Maroon" | "Dark" {
  return localStorage.getItem("ayaz-theme") === "Dark" ? "Dark" : "Maroon";
}

function getServerThemeSnapshot(): "Maroon" | "Dark" {
  return "Maroon";
}

function getLanguageSnapshot(): "EN" | "RU" {
  return localStorage.getItem("ayaz-language") === "RU" ? "RU" : "EN";
}

function getServerLanguageSnapshot(): "EN" | "RU" {
  return "EN";
}

function updateTheme(theme: "Maroon" | "Dark") {
  localStorage.setItem("ayaz-theme", theme);
  window.dispatchEvent(new Event("ayaz-theme-change"));
}

function updateLanguage(language: "EN" | "RU") {
  localStorage.setItem("ayaz-language", language);
  window.dispatchEvent(new Event("ayaz-language-change"));
}

const publicRomanUrduTranslations: Record<string, string> = {
  "Home": "Home",
  "About": "Taaruf",
  "Courses": "Courses",
  "Apply": "Darkhwast",
  "Register": "Register karein",
  "Success Stories": "Kamiyabi ki kahaniyan",
  "Student Talent": "Students ke hunar",
  "Contact": "Raabta",
  "Settings": "Settings",
  "Ayaz Institute home": "Ayaz Institute home",
  "Switch to dark theme": "Dark theme lagayein",
  "Switch to maroon theme": "Maroon theme lagayein",
  "Switch to Roman Urdu": "Roman Urdu chunein",
  "Switch to English": "English chunein",
  "Open portal sign-in menu": "Portal sign-in menu kholein",
  "Close menu": "Menu band karein",
  "Open menu": "Menu kholein",
  "Sign in to your portal": "Apne portal mein sign in karein",
  "Student sign in": "Student sign in",
  "Teacher sign in": "Teacher sign in",
  "Admin sign in": "Admin sign in",
  "Personalize your website": "Apni website customize karein",
  "Close settings": "Settings band karein",
  "Theme": "Theme",
  "Language": "Zaban",
  "Learn. Build. Grow.": "Seekhein. Banayein. Taraqqi karein.",
  "Build practical skills.": "Amli skills seekhein.",
  "Shape your future.": "Apna mustaqbil banayein.",
  "Professional courses, supportive teachers and a modern learning environment at Ayaz Institute.": "Ayaz Institute mein professional courses, madadgar teachers aur jadeed taleemi mahaul.",
  "Explore Courses": "Courses dekhein",
  "Apply Now": "Abhi apply karein",
  "Contact Us": "Hum se rabta karein",
  "Students": "Students",
  "Teachers": "Teachers",
  "Education for tomorrow": "Mustaqbil ki taleem",
  "Practical Learning": "Amli taleem",
  "Expert Teachers": "Maher teachers",
  "ABOUT AYAZ INSTITUTE": "AYAZ INSTITUTE KA TAARUF",
  "Practical learning for brighter futures": "Roshan mustaqbil ke liye amli taleem",
  "Ayaz Institute helps learners build useful, career-focused skills through hands-on courses, supportive teachers and a welcoming learning environment.": "Ayaz Institute amli courses, madadgar teachers aur behtareen taleemi mahaul ke zariye career ke liye mufeed skills sikhata hai.",
  "Our goal is to make quality education accessible and help every student turn their interests into confidence, projects and real opportunities.": "Hamara maqsad mayari taleem ko asaan banana aur har student ki dilchaspi ko aitmaad, projects aur haqiqi mauqon mein badalna hai.",
  "Learn by doing": "Kar ke seekhein",
  "Practical lessons and projects": "Amli sabaq aur projects",
  "Supportive teaching": "Madadgar taleem",
  "Guidance at every step": "Har qadam par rehnumai",
  "Skills that matter": "Kaam aane wali skills",
  "Build confidence for your future": "Apne mustaqbil ke liye aitmaad banayein",
  "OUR COURSES": "HAMARE COURSES",
  "Choose what you want to learn": "Jo seekhna chahte hain, chunein",
  "Find a practical course that matches your goals.": "Apne maqsad ke mutabiq amli course chunein.",
  "Duration": "Muddat",
  "Fee": "Fees",
  "APPLICATIONS": "DARKHWASTEN",
  "Apply to join Ayaz Institute": "Ayaz Institute mein dakhle ke liye apply karein",
  "Students can apply for a course, and teachers can apply to teach. Share your contact details and area of interest.": "Students course ke liye aur teachers parhane ke liye apply kar sakte hain. Apni rabtay ki tafseel aur dilchaspi ka shoba batayein.",
  "Application submitted": "Darkhwast jama ho gayi",
  "Thank you. Ayaz Institute will contact you soon.": "Shukriya. Ayaz Institute jald aap se rabta karega.",
  "Submit another application": "Doosri darkhwast jama karein",
  "Apply as": "Apply karein",
  "Student": "Student",
  "Teacher": "Teacher",
  "Full Name": "Poora naam",
  "Enter your name": "Apna naam likhein",
  "Phone Number": "Phone number",
  "Email Address": "Email address",
  "Course of Interest": "Pasandeeda course",
  "Subject / Expertise": "Mauzu / maharat",
  "Enter the course": "Course ka naam likhein",
  "Enter your subject or expertise": "Apna mauzu ya maharat likhein",
  "Submit Application": "Darkhwast jama karein",
  "SUCCESS STORIES": "KAMYABI KI KAHANIYAN",
  "Students making real progress": "Students ki haqiqi taraqqi",
  "STUDENT TALENT": "STUDENT KE HUNAR",
  "Learn, create and showcase your talent": "Seekhein, banayein aur apna hunar dikhayein",
  "Students can display projects, designs, presentations and creative work through the academy community.": "Students academy community mein apne projects, designs, presentations aur creative kaam dikha sakte hain.",
  "Student talent highlights will appear here.": "Student ke hunar yahan dikhaye jayenge.",
  "COMMENTS": "RAAY",
  "Share your feedback": "Apni raay dein",
  "Tell us about your experience or ask for information. Your comment will be saved on this website.": "Apna tajurba batayein ya maloomat poochein. Aapki raay is website par save hogi.",
  "Comment submitted": "Raay jama ho gayi",
  "Thank you for your feedback.": "Raay dene ka shukriya.",
  "Write another comment": "Mazeed raay likhein",
  "Your Name": "Aapka naam",
  "Your Comment": "Aapki raay",
  "Write your comment here...": "Apni raay yahan likhein...",
  "Submit Comment": "Raay jama karein",
  "CONTACT AYAZ INSTITUTE": "AYAZ INSTITUTE SE RABTA",
  "Ready to begin your learning journey?": "Taleem ka safar shuru karne ke liye tayyar?",
  "Message us for course details and admissions.": "Course ki tafseel aur dakhle ke liye paigham bhejein.",
  "Professional education for a brighter future.": "Roshan mustaqbil ke liye professional taleem.",
  "Admin / Teacher / Student Login": "Portal mein sign in karein",
  "Ayaz Institute assistant": "Ayaz Institute assistant",
  "Ask about courses and admissions": "Courses aur dakhle ke bare mein poochein",
  "Close assistant": "Assistant band karein",
  "Open assistant": "Assistant kholein",
  "Thinking...": "Soch raha hai...",
  "Listening": "Sun raha hai",
  "Start voice input": "Voice input shuru karein",
  "Ask a question...": "Apna sawal likhein...",
  "Message the assistant": "Assistant ko paigham bhejein",
  "Send message": "Paigham bhejein",
  "Speak last response": "Aakhri jawab sunayein",
  "COURSE APPLICATION": "COURSE KI DARKHWAST",
  "Apply for": "Apply karein:",
  "Close": "Band karein",
};

function publicText(language: "EN" | "RU", text: string) {
  return language === "RU" ? publicRomanUrduTranslations[text] ?? text : text;
}

export default function PublicSite() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);
  const [agentInput, setAgentInput] = useState("");
  const [agentLanguage, setAgentLanguage] = useState<"EN" | "RU">("EN");
  const [agentSending, setAgentSending] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [agentMessages, setAgentMessages] = useState<{ role: "user" | "agent"; text: string }[]>([
    { role: "agent", text: "Hello! I am Ayaz Institute's assistant. Ask me about courses, admissions, fees or academy services." },
  ]);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const [stories, setStories] = useState<SuccessStory[]>(() => loadSuccessStories());
  const [studentTalents, setStudentTalents] = useState<StudentTalent[]>(() => loadStudentTalents());
  const theme = useSyncExternalStore(
    subscribeToThemeChanges,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const language = useSyncExternalStore(
    subscribeToLanguageChanges,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );
  const t = (text: string) => publicText(language, text);
  const [applyOpen, setApplyOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [applicationName, setApplicationName] = useState("");
  const [applicationPhone, setApplicationPhone] = useState("");
  const [applicationEmail, setApplicationEmail] = useState("");
  const [applicantType, setApplicantType] = useState<"Student" | "Teacher">("Student");
  const [publicApplicationName, setPublicApplicationName] = useState("");
  const [publicApplicationPhone, setPublicApplicationPhone] = useState("");
  const [publicApplicationEmail, setPublicApplicationEmail] = useState("");
  const [publicApplicationSubject, setPublicApplicationSubject] = useState("");
  const [publicApplicationSubmitted, setPublicApplicationSubmitted] = useState(false);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme.toLowerCase();
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === "RU" ? "ur" : "en";
  }, [language]);
  useEffect(() => {
    const refreshStories = () => setStories(loadSuccessStories());
    const refreshTalents = () => setStudentTalents(loadStudentTalents());
    const handleStorage = (event: StorageEvent) => {
      if (event.key === SUCCESS_STORIES_STORAGE_KEY) refreshStories();
      if (event.key === STUDENT_TALENTS_STORAGE_KEY) refreshTalents();
    };
    window.addEventListener("storage", handleStorage);
    window.addEventListener(SUCCESS_STORIES_UPDATED_EVENT, refreshStories);
    window.addEventListener(STUDENT_TALENTS_UPDATED_EVENT, refreshTalents);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(SUCCESS_STORIES_UPDATED_EVENT, refreshStories);
      window.removeEventListener(STUDENT_TALENTS_UPDATED_EVENT, refreshTalents);
    };
  }, []);

  useEffect(() => () => {
    recognitionRef.current?.stop();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".public-reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("public-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("public-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveCourseApplication({
      name: applicationName.trim(),
      phone: applicationPhone.trim(),
      email: applicationEmail.trim(),
      course: selectedCourse,
      type: "Student",
      submittedAt: new Intl.DateTimeFormat("en", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date()),
    });
    setApplicationName("");
    setApplicationPhone("");
    setApplicationEmail("");
    setSubmitted(true);
  }

  function submitPublicApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveCourseApplication({
      type: applicantType,
      name: publicApplicationName.trim(),
      phone: publicApplicationPhone.trim(),
      email: publicApplicationEmail.trim(),
      course: publicApplicationSubject.trim(),
      submittedAt: new Intl.DateTimeFormat("en", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date()),
    });
    setPublicApplicationName("");
    setPublicApplicationPhone("");
    setPublicApplicationEmail("");
    setPublicApplicationSubject("");
    setPublicApplicationSubmitted(true);
  }

  function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    const savedComments = window.localStorage.getItem("ayaz-public-comments");
    let comments: { name: string; comment: string; submittedAt: string }[] = [];
    if (savedComments) {
      try {
        const parsed: unknown = JSON.parse(savedComments);
        if (Array.isArray(parsed)) comments = parsed as { name: string; comment: string; submittedAt: string }[];
      } catch (error) {
        console.error("Could not read public comments.", error);
      }
    }

    comments.unshift({
      name: commentName.trim(),
      comment: commentText.trim(),
      submittedAt: new Intl.DateTimeFormat("en", { day: "2-digit", month: "short", year: "numeric" }).format(new Date()),
    });
    window.localStorage.setItem("ayaz-public-comments", JSON.stringify(comments));
    setCommentName("");
    setCommentText("");
    setCommentSubmitted(true);
  }

  async function sendAgentMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = agentInput.trim();
    if (!message || agentSending) return;

    setAgentMessages((current) => [...current, { role: "user", text: message }]);
    setAgentInput("");
    setAgentSending(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, language: agentLanguage }),
      });
      const result: { reply?: string; error?: string } = await response.json();
      if (!response.ok) throw new Error(result.error || "The assistant could not process your message.");
      const reply = result.reply;
      if (!reply) throw new Error("The assistant returned an empty response.");
      setAgentMessages((current) => [...current, { role: "agent", text: reply }]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unable to connect to the assistant.";
      setAgentMessages((current) => [...current, { role: "agent", text: errorMessage }]);
    } finally {
      setAgentSending(false);
    }
  }

  function startVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setAgentMessages((current) => [...current, { role: "agent", text: "Voice input is not available in this browser." }]);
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
    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  }

  function speakLastResponse() {
    const lastMessage = [...agentMessages].reverse().find((message) => message.role === "agent");
    if (!lastMessage || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(lastMessage.text);
    speech.lang = agentLanguage === "RU" ? "ur-PK" : "en-US";
    window.speechSynthesis.speak(speech);
  }

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  return (
    <main className="public-site">
      <header className="public-header">
        <button className="public-brand" onClick={() => scrollTo("home")} aria-label={t("Ayaz Institute home")}>
          <span><GraduationCap size={22} /></span><div><strong>AYAZ</strong><small>INSTITUTE</small></div>
        </button>
        <nav className={menuOpen ? "open" : ""}>
          <button onClick={() => scrollTo("home")}>{t("Home")}</button>
          <button onClick={() => scrollTo("about")}>{t("About")}</button>
          <button onClick={() => scrollTo("courses")}>{t("Courses")}</button>
          <button onClick={() => scrollTo("apply")}>{t("Apply")}</button>
          <button onClick={() => scrollTo("apply")}>{t("Register")}</button>
          <button onClick={() => scrollTo("stories")}>{t("Success Stories")}</button>
          <button onClick={() => scrollTo("talent")}>{t("Student Talent")}</button>
          <button onClick={() => scrollTo("contact")}>{t("Contact")}</button>
          <button onClick={() => { setSettingsOpen(true); setMenuOpen(false); setProfileOpen(false); }}><Settings size={15} /> {t("Settings")}</button>
        </nav>
        <div className="public-header-actions">
          <button className="public-quick-toggle" onClick={() => updateTheme(theme === "Dark" ? "Maroon" : "Dark")} aria-label={t(theme === "Dark" ? "Switch to maroon theme" : "Switch to dark theme")} title={t(theme === "Dark" ? "Switch to maroon theme" : "Switch to dark theme")}>
            {theme === "Dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="public-quick-toggle public-language-toggle" onClick={() => updateLanguage(language === "EN" ? "RU" : "EN")} aria-label={t(language === "EN" ? "Switch to Roman Urdu" : "Switch to English")} title={t(language === "EN" ? "Switch to Roman Urdu" : "Switch to English")}>
            <Languages size={17} /><span>{language}</span>
          </button>
          <button className="public-profile-button" onClick={() => { setProfileOpen(!profileOpen); setSettingsOpen(false); setMenuOpen(false); }} aria-label={t("Open portal sign-in menu")} aria-expanded={profileOpen}>
            <UserRound size={18} /><ChevronDown size={14} />
          </button>
          <button className="public-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={t(menuOpen ? "Close menu" : "Open menu")}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </header>

      {profileOpen && (
        <aside className="public-profile-menu">
          <strong>{t("Sign in to your portal")}</strong>
          <button onClick={() => router.push("/login/student")}><UserRound size={16} /> {t("Student sign in")}</button>
          <button onClick={() => router.push("/login/teacher")}><UsersRound size={16} /> {t("Teacher sign in")}</button>
          <button onClick={() => router.push("/login/admin")}><Settings size={16} /> {t("Admin sign in")}</button>
        </aside>
      )}

      {settingsOpen && (
        <aside className="public-settings-panel">
          <div className="public-settings-heading"><div><strong>{t("Settings")}</strong><span>{t("Personalize your website")}</span></div><button onClick={() => setSettingsOpen(false)} aria-label={t("Close settings")}><X size={18} /></button></div>
          <section><h3>{t("Theme")}</h3><div className="public-settings-options">{(["Maroon", "Dark"] as const).map((item) => <button key={item} className={theme === item ? "active" : ""} onClick={() => updateTheme(item)}>{item}</button>)}</div></section>
          <section><h3>{t("Language")}</h3><div className="public-settings-options">{(["EN", "RU"] as const).map((item) => <button key={item} className={language === item ? "active" : ""} onClick={() => updateLanguage(item)}>{item === "EN" ? "English" : "Roman Urdu"}</button>)}</div></section>
        </aside>
      )}

      <section className="public-hero" id="home">
        <div className="public-hero-copy">
          <span className="public-eyebrow"><Award size={15} /> {t("Learn. Build. Grow.")}</span>
          <h1>{t("Build practical skills.")}<br /><em>{t("Shape your future.")}</em></h1>
          <p>{t("Professional courses, supportive teachers and a modern learning environment at Ayaz Institute.")}</p>
          <div className="public-hero-actions">
            <button className="public-primary" onClick={() => scrollTo("courses")}>{t("Explore Courses")} <ArrowRight size={17} /></button>
            <button className="public-secondary" onClick={() => scrollTo("apply")}>{t("Apply Now")} <ArrowRight size={17} /></button>
            <button className="public-secondary" onClick={() => scrollTo("contact")}><MessageCircle size={17} /> {t("Contact Us")}</button>
          </div>
          <div className="public-hero-stats"><div><strong>0</strong><span>{t("Courses")}</span></div><div><strong>0</strong><span>{t("Students")}</span></div><div><strong>0</strong><span>{t("Teachers")}</span></div></div>
        </div>
        <div className="public-hero-art" aria-hidden="true">
          <div className="public-orbit orbit-one" /><div className="public-orbit orbit-two" />
          <div className="public-main-card"><GraduationCap size={72} /><strong>AYAZ INSTITUTE</strong><span>{t("Education for tomorrow")}</span></div>
          <div className="public-floating-card floating-one"><BookOpen size={19} /><span>{t("Practical Learning")}</span></div>
          <div className="public-floating-card floating-two"><UsersRound size={19} /><span>{t("Expert Teachers")}</span></div>
        </div>
      </section>

      <section className="public-section public-about public-reveal" id="about">
        <div className="public-about-copy">
          <span>{t("ABOUT AYAZ INSTITUTE")}</span>
          <h2>{t("Practical learning for brighter futures")}</h2>
          <p>{t("Ayaz Institute helps learners build useful, career-focused skills through hands-on courses, supportive teachers and a welcoming learning environment.")}</p>
          <p>{t("Our goal is to make quality education accessible and help every student turn their interests into confidence, projects and real opportunities.")}</p>
        </div>
        <div className="public-about-highlights">
          <article><GraduationCap size={22} /><strong>{t("Learn by doing")}</strong><span>{t("Practical lessons and projects")}</span></article>
          <article><UsersRound size={22} /><strong>{t("Supportive teaching")}</strong><span>{t("Guidance at every step")}</span></article>
          <article><Award size={22} /><strong>{t("Skills that matter")}</strong><span>{t("Build confidence for your future")}</span></article>
        </div>
      </section>

      <section className="public-section public-reveal" id="courses">
        <div className="public-section-heading"><div><span>{t("OUR COURSES")}</span><h2>{t("Choose what you want to learn")}</h2></div><p>{t("Find a practical course that matches your goals.")}</p></div>
        <div className="public-course-grid">
          {courses.map((course, index) => (
            <article className="public-course-card" key={course.name}>
              <div className="public-course-top"><span>0{index + 1}</span><b>{course.level}</b></div>
              <div className="public-course-icon"><BookOpen size={22} /></div>
              <h3>{course.name}</h3><p>{course.detail}</p>
              <div className="public-course-meta"><span><b>{course.duration}</b> {t("Duration")}</span><span><b>{course.fee}</b> {t("Fee")}</span></div>
              <button onClick={() => { setSelectedCourse(course.name); setSubmitted(false); setApplyOpen(true); }}>{t("Apply Now")} <ArrowRight size={15} /></button>
            </article>
          ))}
        </div>
      </section>

      <section className="public-comment-section public-reveal" id="apply">
        <div className="public-comment-copy">
          <span>{t("APPLICATIONS")}</span>
          <h2>{t("Apply to join Ayaz Institute")}</h2>
          <p>{t("Students can apply for a course, and teachers can apply to teach. Share your contact details and area of interest.")}</p>
        </div>
        {publicApplicationSubmitted ? (
          <div className="public-comment-success"><CheckCircle2 size={32} /><strong>{t("Application submitted")}</strong><span>{t("Thank you. Ayaz Institute will contact you soon.")}</span><button type="button" onClick={() => setPublicApplicationSubmitted(false)}>{t("Submit another application")}</button></div>
        ) : (
          <form className="public-comment-form" onSubmit={submitPublicApplication}>
            <label>{t("Apply as")}<select required value={applicantType} onChange={(event) => setApplicantType(event.target.value === "Teacher" ? "Teacher" : "Student")}><option value="Student">{t("Student")}</option><option value="Teacher">{t("Teacher")}</option></select></label>
            <label>{t("Full Name")}<input required value={publicApplicationName} onChange={(event) => setPublicApplicationName(event.target.value)} placeholder={t("Enter your name")} /></label>
            <label>{t("Phone Number")}<input required type="tel" value={publicApplicationPhone} onChange={(event) => setPublicApplicationPhone(event.target.value)} placeholder="+92 300 1234567" /></label>
            <label>{t("Email Address")}<input required type="email" value={publicApplicationEmail} onChange={(event) => setPublicApplicationEmail(event.target.value)} placeholder="you@example.com" /></label>
            <label>{t(applicantType === "Student" ? "Course of Interest" : "Subject / Expertise")}<input required value={publicApplicationSubject} onChange={(event) => setPublicApplicationSubject(event.target.value)} placeholder={t(applicantType === "Student" ? "Enter the course" : "Enter your subject or expertise")} /></label>
            <button type="submit" className="public-primary">{t("Submit Application")} <Send size={16} /></button>
          </form>
        )}
      </section>

      <section className="public-section public-stories public-reveal" id="stories">
        <div className="public-section-heading"><div><span>{t("SUCCESS STORIES")}</span><h2>{t("Students making real progress")}</h2></div></div>
        <div className="public-story-grid">
          {stories.map((story) => (
            <article key={story.name}><div className="public-story-avatar">{story.name.split(" ").map((part) => part[0]).join("")}</div><div className="public-stars">{[1,2,3,4,5].map((star) => <Star key={star} size={13} fill="currentColor" />)}</div><p>“{story.quote}”</p><strong>{story.name}</strong><span>{story.course}</span></article>
          ))}
        </div>
      </section>

      <section className="public-section public-reveal" id="talent">
        <div className="public-talent">
          <div><span>{t("STUDENT TALENT")}</span><h2>{t("Learn, create and showcase your talent")}</h2><p>{t("Students can display projects, designs, presentations and creative work through the academy community.")}</p></div>
          <div className="public-talent-cards">
            {studentTalents.length ? studentTalents.map((talent, index) => (
              <article key={`${talent.student}-${index}`}><Award size={21} /><strong>{talent.student}</strong><b>{talent.talent}</b><span>{talent.details}</span></article>
            )) : <p className="public-talent-empty">{t("Student talent highlights will appear here.")}</p>}
          </div>
        </div>
      </section>

      <section className="public-comment-section public-reveal" id="comments">
        <div className="public-comment-copy">
          <span>{t("COMMENTS")}</span>
          <h2>{t("Share your feedback")}</h2>
          <p>{t("Tell us about your experience or ask for information. Your comment will be saved on this website.")}</p>
        </div>
        {commentSubmitted ? (
          <div className="public-comment-success"><CheckCircle2 size={32} /><strong>{t("Comment submitted")}</strong><span>{t("Thank you for your feedback.")}</span><button type="button" onClick={() => setCommentSubmitted(false)}>{t("Write another comment")}</button></div>
        ) : (
          <form className="public-comment-form" onSubmit={submitComment}>
            <label>{t("Your Name")}<input required value={commentName} onChange={(event) => setCommentName(event.target.value)} placeholder={t("Enter your name")} /></label>
            <label>{t("Your Comment")}<textarea required value={commentText} onChange={(event) => setCommentText(event.target.value)} placeholder={t("Write your comment here...")} /></label>
            <button type="submit" className="public-primary">{t("Submit Comment")} <Send size={16} /></button>
          </form>
        )}
      </section>

      <section className="public-contact public-reveal" id="contact">
        <div><span>{t("CONTACT AYAZ INSTITUTE")}</span><h2>{t("Ready to begin your learning journey?")}</h2><p>{t("Message us for course details and admissions.")}</p></div>
        <div className="public-contact-actions"><a href="https://wa.me/923099675642" target="_blank" rel="noreferrer"><MessageCircle size={18} /><span>WhatsApp<br /><strong>+92 309 9675642</strong></span></a><a href="mailto:maniayaz84@gmail.com"><Mail size={18} /><span>Email<br /><strong>maniayaz84@gmail.com</strong></span></a></div>
      </section>

      <footer className="public-footer"><div className="public-brand"><span><GraduationCap size={22} /></span><div><strong>AYAZ</strong><small>INSTITUTE</small></div></div><p>{t("Professional education for a brighter future.")}</p><button onClick={() => router.push("/login")}>{t("Admin / Teacher / Student Login")}</button></footer>

      {agentOpen && (
        <section className="public-agent-panel" aria-label={t("Ayaz Institute assistant")}>
          <div className="public-agent-heading">
            <div className="public-agent-avatar"><Bot size={19} /></div>
            <div><strong>{t("Ayaz Institute assistant")}</strong><span>{t("Ask about courses and admissions")}</span></div>
            <button onClick={() => setAgentOpen(false)} aria-label={t("Close assistant")}><X size={17} /></button>
          </div>
          <div className="public-agent-language">
            <button className={agentLanguage === "EN" ? "active" : ""} onClick={() => setAgentLanguage("EN")}>English</button>
            <button className={agentLanguage === "RU" ? "active" : ""} onClick={() => setAgentLanguage("RU")}>Roman Urdu</button>
          </div>
          <div className="public-agent-messages" aria-live="polite">
            {agentMessages.map((message, index) => <p key={`${message.role}-${index}`} className={message.role === "user" ? "user" : "agent"}>{message.text}</p>)}
            {agentSending && <p className="agent">{t("Thinking...")}</p>}
          </div>
          <form className="public-agent-form" onSubmit={sendAgentMessage}>
            <button type="button" className={isListening ? "listening" : ""} onClick={startVoiceInput} aria-label={t(isListening ? "Listening" : "Start voice input")}>{isListening ? <MicOff size={17} /> : <Mic size={17} />}</button>
            <input value={agentInput} onChange={(event) => setAgentInput(event.target.value)} placeholder={agentLanguage === "RU" ? "Apna sawal likhein..." : t("Ask a question...")} aria-label={t("Message the assistant")} />
            <button type="submit" disabled={agentSending || !agentInput.trim()} aria-label={t("Send message")}><Send size={17} /></button>
            <button type="button" onClick={speakLastResponse} aria-label={t("Speak last response")}><Volume2 size={17} /></button>
          </form>
        </section>
      )}
      <button className="public-agent-launcher" onClick={() => setAgentOpen(!agentOpen)} aria-label={t(agentOpen ? "Close assistant" : "Open assistant")} aria-expanded={agentOpen}>
        {agentOpen ? <X size={21} /> : <MessageCircle size={21} />}
      </button>

      {applyOpen && (
        <div className="public-modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setApplyOpen(false)}>
          <form className="public-modal" onSubmit={apply}>
            {submitted ? (
            <div className="public-success"><CheckCircle2 size={42} /><h3>{t("Application submitted")}</h3><p>{t("Thank you. Ayaz Institute will contact you soon.")}</p><button type="button" onClick={() => setApplyOpen(false)}>{t("Close")}</button></div>
            ) : (
              <>
              <div className="public-modal-heading"><div><span>{t("COURSE APPLICATION")}</span><h3>{t("Apply for")} {selectedCourse}</h3></div><button type="button" onClick={() => setApplyOpen(false)} aria-label={t("Close")}><X size={18} /></button></div>
              <label>{t("Full Name")}<input required value={applicationName} onChange={(event) => setApplicationName(event.target.value)} placeholder={t("Enter your name")} /></label>
              <label>{t("Phone Number")}<input required type="tel" value={applicationPhone} onChange={(event) => setApplicationPhone(event.target.value)} placeholder="+92 300 1234567" /></label>
              <label>{t("Email Address")}<input required type="email" value={applicationEmail} onChange={(event) => setApplicationEmail(event.target.value)} placeholder="you@example.com" /></label>
              <button className="public-primary" type="submit">{t("Submit Application")} <ArrowRight size={16} /></button>
              </>
            )}
          </form>
        </div>
      )}
    </main>
  );
}
