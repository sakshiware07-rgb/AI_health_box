import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import {
  Bone,
  Brain,
  Wind as BreathIcon,
  CheckCircle2,
  CircleDot,
  Droplets,
  Flame,
  HeartCrack,
  Laugh,
  Loader2,
  MessageSquare,
  Scan,
  Snowflake,
  Stethoscope,
  Thermometer,
  Waves,
  Wind,
  XCircle,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import React, { useState } from "react";
import { toast } from "sonner";
import { useDiagnosis } from "../context/DiagnosisContext";
import { useSubmitSymptoms } from "../hooks/useQueries";

const SYMPTOMS = [
  { name: "Fever", icon: Thermometer, description: "High body temperature" },
  { name: "Cough", icon: Wind, description: "Persistent coughing" },
  { name: "Headache", icon: Brain, description: "Head pain or pressure" },
  { name: "Fatigue", icon: Zap, description: "Extreme tiredness" },
  {
    name: "Sore Throat",
    icon: MessageSquare,
    description: "Throat pain or irritation",
  },
  { name: "Nausea", icon: Waves, description: "Feeling of sickness" },
  { name: "Body Aches", icon: Bone, description: "Muscle or joint pain" },
  {
    name: "Chills",
    icon: Snowflake,
    description: "Shivering or cold sensation",
  },
  {
    name: "Shortness of Breath",
    icon: BreathIcon,
    description: "Difficulty breathing",
  },
  { name: "Runny Nose", icon: Droplets, description: "Nasal discharge" },
  { name: "Vomiting", icon: Laugh, description: "Nausea leading to vomiting" },
  { name: "Diarrhea", icon: Flame, description: "Loose or watery stools" },
  { name: "Rash", icon: Scan, description: "Skin changes or irritation" },
  {
    name: "Chest Pain",
    icon: HeartCrack,
    description: "Discomfort in chest area",
  },
  {
    name: "Dizziness",
    icon: CircleDot,
    description: "Lightheadedness or vertigo",
  },
];

type SymptomState = "yes" | "no" | null;

export default function DiagnosePage() {
  const navigate = useNavigate();
  const { setDiagnosisResult } = useDiagnosis();
  const { mutateAsync: submitSymptoms, isPending } = useSubmitSymptoms();
  const [selections, setSelections] = useState<Record<string, SymptomState>>(
    {},
  );

  const toggle = (name: string, val: SymptomState) => {
    setSelections((prev) => ({
      ...prev,
      [name]: prev[name] === val ? null : val,
    }));
  };

  const selectedYes = Object.entries(selections)
    .filter(([, v]) => v === "yes")
    .map(([k]) => k);
  const answeredCount = Object.values(selections).filter(Boolean).length;

  const handleSubmit = async () => {
    if (selectedYes.length === 0) {
      toast.error("Please select at least one symptom.");
      return;
    }
    try {
      const disease = await submitSymptoms(selectedYes);
      setDiagnosisResult(disease, selectedYes);
      navigate({ to: "/results" });
    } catch {
      toast.error("Diagnosis failed. Please try again.");
    }
  };

  return (
    <main className="container mx-auto px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4">
          <Stethoscope className="w-7 h-7 text-primary-foreground" />
        </div>
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-3">
          Symptom <span className="text-gradient-medical">Checker</span>
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Select all symptoms you are currently experiencing. Mark each symptom
          as Yes or No.
        </p>
        {answeredCount > 0 && (
          <Badge className="mt-3 bg-primary/10 text-primary border-primary/20">
            {answeredCount}/{SYMPTOMS.length} symptoms answered
          </Badge>
        )}
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {SYMPTOMS.map((symptom, i) => {
          const state = selections[symptom.name];
          return (
            <motion.div
              key={symptom.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              data-ocid={`symptom.item.${i + 1}`}
            >
              <Card
                className={`card-medical transition-all ${
                  state === "yes"
                    ? "border-success/50 bg-success/5"
                    : state === "no"
                      ? "border-border bg-muted/30"
                      : ""
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        state === "yes" ? "bg-success/15" : "bg-primary/10"
                      }`}
                    >
                      <symptom.icon
                        className={`w-5 h-5 ${state === "yes" ? "text-success" : "text-primary"}`}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm">{symptom.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {symptom.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => toggle(symptom.name, "yes")}
                      data-ocid={`symptom.yes_button.${i + 1}`}
                      className={`flex-1 py-1.5 rounded-lg text-sm font-medium flex items-center justify-center gap-1.5 transition-all ${
                        state === "yes"
                          ? "bg-success text-success-foreground shadow-sm"
                          : "bg-muted text-muted-foreground hover:bg-success/15 hover:text-success"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => toggle(symptom.name, "no")}
                      data-ocid={`symptom.no_button.${i + 1}`}
                      className={`flex-1 py-1.5 rounded-lg text-sm font-medium flex items-center justify-center gap-1.5 transition-all ${
                        state === "no"
                          ? "bg-muted-foreground/20 text-foreground shadow-sm"
                          : "bg-muted text-muted-foreground hover:bg-muted-foreground/15"
                      }`}
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      No
                    </button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex justify-center"
      >
        <Button
          size="lg"
          className="btn-primary-medical border-0 px-10 text-base gap-2"
          onClick={handleSubmit}
          disabled={isPending || selectedYes.length === 0}
          data-ocid="diagnose.submit_button"
        >
          {isPending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing Symptoms...
            </>
          ) : (
            <>
              <Brain className="w-5 h-5" />
              Get AI Diagnosis ({selectedYes.length} symptoms)
            </>
          )}
        </Button>
      </motion.div>
    </main>
  );
}
