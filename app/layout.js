import "./globals.css";
import { ProgressProvider } from "@/context/ProgressContext";
import AppShell from "@/components/AppShell";

export const metadata = {
  title: "InterviewPrep Pro — Build interview confidence",
  description: "A focused, spaced-repetition workspace for technical interview preparation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <body suppressHydrationWarning>
        <ProgressProvider>
          <AppShell>{children}</AppShell>
        </ProgressProvider>
      </body>
    </html>
  );
}
