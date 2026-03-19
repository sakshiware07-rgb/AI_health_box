import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import { Brain, HeartPulse, Lock, Shield } from "lucide-react";
import { motion } from "motion/react";
import React, { useEffect } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loginStatus, identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/diagnose" });
    }
  }, [isAuthenticated, navigate]);

  return (
    <main className="min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4">
            <HeartPulse className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-display font-bold mb-2">
            Welcome to MediAI
          </h1>
          <p className="text-muted-foreground">
            Secure login required to access your health dashboard
          </p>
        </div>

        <Card className="card-medical shadow-card">
          <CardContent className="p-8">
            <div className="space-y-4 mb-8">
              {[
                { icon: Lock, text: "Secured with Internet Identity" },
                { icon: Shield, text: "Your data is private and encrypted" },
                { icon: Brain, text: "AI-powered health diagnosis" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3 text-sm text-muted-foreground"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  {item.text}
                </div>
              ))}
            </div>

            <Button
              className="w-full btn-primary-medical border-0 text-base py-6"
              onClick={login}
              disabled={isLoggingIn}
              data-ocid="login.primary_button"
            >
              {isLoggingIn ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Connecting...
                </span>
              ) : (
                "Login to Continue"
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center mt-4">
              By logging in, you agree to our health data privacy policy. This
              service is for informational purposes only.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </main>
  );
}
