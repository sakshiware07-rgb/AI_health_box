import { Heart, HeartPulse } from "lucide-react";
import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <HeartPulse className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-gradient-medical">
              MediAI
            </span>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            &copy; {year}. Built with{" "}
            <Heart className="inline w-3 h-3 text-destructive fill-current mx-0.5" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs text-muted-foreground">
            AI-powered. Not a substitute for medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
