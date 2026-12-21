import { NextResponse } from "next/server";

const academyTerms = /ayaz|institute|course|courses|fee|fees|admission|teacher|attendance|hazri|timing|class|announcement|book|resource|registration/i;

export async function POST(request: Request) {
  let body: { message?: unknown; language?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 });
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message) return NextResponse.json({ error: "Message is required." }, { status: 400 });
  if (message.length > 500) return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  const isRomanUrdu = body.language === "RU";

  if (!academyTerms.test(message)) {
    return NextResponse.json({
      reply: isRomanUrdu
        ? "Main Ayaz Institute ka AI Assistant hoon. Main sirf courses, admissions, fees, teachers aur academy services ke bare mein madad kar sakta hoon."
        : "I am Ayaz Institute AI Assistant. I can only help you with information related to Ayaz Institute, including courses, admissions, fees, teachers and academy services.",
    });
  }

  const lower = message.toLowerCase();
  let reply = isRomanUrdu ? "Filhal course ya academy ka koi record mojood nahi hai." : "There are currently no course or academy records.";
  if (lower.includes("fee") || lower.includes("fees")) reply = isRomanUrdu ? "Filhal fees ka koi record mojood nahi hai." : "There are currently no fee records.";
  if (lower.includes("admission") || lower.includes("registration")) reply = isRomanUrdu ? "Filhal student registration ka koi record mojood nahi hai." : "There are currently no student registration records.";
  if (lower.includes("attendance") || lower.includes("hazri")) reply = isRomanUrdu ? "Filhal attendance ka koi record mojood nahi hai." : "There are currently no attendance records.";

  return NextResponse.json({ reply });
}
