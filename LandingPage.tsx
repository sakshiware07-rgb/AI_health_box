import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import {
  Activity,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronRight,
  Clock,
  Shield,
  Stethoscope,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import React from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Diagnosis",
    description:
      "Advanced machine learning algorithms analyze your symptoms to suggest the most probable conditions with confidence scores.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Shield,
    title: "Clinically Informed",
    description:
      "All diagnoses are backed by clinical data and professional medical knowledge, ensuring reliable precautions and care tips.",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description:
      "Get your diagnosis in seconds. No waiting rooms, no appointments needed for initial symptom assessment.",
    color: "text-warning",
    bg: "bg-warning/10",
  },
  {
    icon: BookOpen,
    title: "Health Resources",
    description:
      "Access a curated library of health articles, prevention guides, and wellness tips from trusted medical sources.",
    color: "text-success",
    bg: "bg-success/10",
  },
];

const stats = [
  { icon: Users, value: "50K+", label: "Diagnoses Made" },
  { icon: Activity, value: "95%", label: "Accuracy Rate" },
  { icon: Stethoscope, value: "200+", label: "Conditions Covered" },
  { icon: Clock, value: "<30s", label: "Avg. Diagnosis Time" },
];

const symptoms = [
  "Fever",
  "Cough",
  "Headache",
  "Fatigue",
  "Nausea",
  "Chills",
  "Body Aches",
  "Sore Throat",
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();

  const handleDiagnose = () => {
    if (identity) {
      navigate({ to: "/diagnose" });
    } else {
      navigate({ to: "/login" });
    }
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-medical.dim_1200x500.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background" />
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-1">
              AI-Powered Healthcare
            </Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
              Your Personal{" "}
              <span className="text-gradient-medical">AI Health</span> Companion
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Describe your symptoms and get an instant, clinically-informed
              diagnosis powered by advanced AI. Know what condition you might
              have and what steps to take next.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="btn-primary-medical border-0 text-base gap-2"
                onClick={handleDiagnose}
                data-ocid="hero.primary_button"
              >
                <Brain className="w-5 h-5" />
                AI-Powered Diagnosis
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base gap-2 border-primary/30 text-primary hover:bg-primary/5"
                onClick={() => navigate({ to: "/resources" })}
                data-ocid="hero.secondary_button"
              >
                <Shield className="w-5 h-5" />
                Clinically Informed
              </Button>
            </div>
          </motion.div>

          {/* Floating symptom badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-2 mt-10"
          >
            {symptoms.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.07 }}
                className="px-3 py-1 rounded-full bg-card border border-border text-sm text-muted-foreground shadow-xs"
              >
                {s}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center text-primary-foreground"
              >
                <stat.icon className="w-5 h-5 mx-auto mb-1 opacity-80" />
                <div className="text-2xl font-display font-bold">
                  {stat.value}
                </div>
                <div className="text-xs opacity-75">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20" id="features">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Why Choose <span className="text-gradient-medical">MediAI?</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Cutting-edge AI meets clinical expertise to provide you with
            reliable health insights, 24/7.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="card-medical h-full hover:shadow-card-hover">
                <CardContent className="p-6">
                  <div
                    className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-4`}
                  >
                    <f.icon className={`w-6 h-6 ${f.color}`} />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {f.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-accent/30 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Three simple steps to get your health insights.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              {
                step: "1",
                title: "Login Securely",
                desc: "Sign in with Internet Identity for secure, private access.",
                icon: Shield,
              },
              {
                step: "2",
                title: "Select Symptoms",
                desc: "Choose from 15 common symptoms with simple Yes/No cards.",
                icon: Stethoscope,
              },
              {
                step: "3",
                title: "Get Diagnosis",
                desc: "Receive an AI-powered result with precautions and home care tips.",
                icon: Brain,
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-full btn-primary-medical flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <Card className="card-medical max-w-2xl mx-auto bg-gradient-to-br from-primary/5 to-secondary/5">
            <CardContent className="p-10">
              <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl font-display font-bold mb-4">
                Ready to Check Your Health?
              </h2>
              <p className="text-muted-foreground mb-6">
                Start your free AI diagnosis now. Secure, private, and
                clinically informed.
              </p>
              <Button
                size="lg"
                className="btn-primary-medical border-0"
                onClick={handleDiagnose}
                data-ocid="cta.primary_button"
              >
                Start Diagnosis
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </main>
  );
}
