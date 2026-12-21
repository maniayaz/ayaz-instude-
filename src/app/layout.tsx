import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayaz Institute | Academy Management",
  description: "Complete academy management system",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("ayaz-theme")||"Maroon";if(t==="Shine Blue"||t==="Blue"||t==="Light")t="Maroon";document.documentElement.dataset.theme=t.toLowerCase().replace(/\\s+/g,"-")}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
