import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ChevronRight,
  Clock,
  Heart,
  RefreshCw,
  Shield,
  Stethoscope,
} from "lucide-react";
import { motion } from "motion/react";
import React from "react";
import { Urgency } from "../backend.d";
import { useDiagnosis } from "../context/DiagnosisContext";
import { useGetDiagnosisHistory } from "../hooks/useQueries";

function urgencyConfig(urgency: Urgency) {
  switch (urgency) {
    case Urgency.high:
      return {
        label: "High Urgency",
        color: "text-destructive",
        bg: "bg-destructive/10 border-destructive/30",
        badgeClass: "bg-destructive text-destructive-foreground",
        icon: AlertTriangle,
      };
    case Urgency.medium:
      return {
        label: "Moderate Urgency",
        color: "text-warning",
        bg: "bg-warning/10 border-warning/30",
        badgeClass: "bg-warning text-warning-foreground",
        icon: AlertTriangle,
      };
    default:
      return {
        label: "Low Urgency",
        color: "text-success",
        bg: "bg-success/10 border-success/30",
        badgeClass: "bg-success text-success-foreground",
        icon: Activity,
      };
  }
}

export default function ResultsPage() {
  const navigate = useNavigate();
  const { lastDisease, lastSymptoms, clearDiagnosis } = useDiagnosis();
  const { data: history } = useGetDiagnosisHistory();

  if (!lastDisease) {
    return (
      <main className="container mx-auto px-4 py-20 text-center">
        <Stethoscope className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-2xl font-display font-bold mb-2">
          No Diagnosis Found
        </h2>
        <p className="text-muted-foreground mb-6">
          Please complete a symptom check first.
        </p>
        <Button
          className="btn-primary-medical border-0"
          onClick={() => navigate({ to: "/diagnose" })}
          data-ocid="results.empty_state"
        >
          Start Diagnosis
        </Button>
      </main>
    );
  }

  const urg = urgencyConfig(lastDisease.urgency);
  const UrgIcon = urg.icon;

  const handleDiagnoseAgain = () => {
    clearDiagnosis();
    navigate({ to: "/diagnose" });
  };

  return (
    <main className="container mx-auto px-4 py-10 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Disease Header */}
        <Card className="card-medical mb-6 overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary to-secondary" />
          <CardContent className="p-6">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Predicted Condition
                </p>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-gradient-medical">
                  {lastDisease.name}
                </h1>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <Badge className={urg.badgeClass}>
                    <UrgIcon className="w-3 h-3 mr-1" />
                    {urg.label}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-primary border-primary/30"
                  >
                    {Number(lastDisease.confidence)}% Confidence
                  </Badge>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">
                  Symptoms analyzed
                </p>
                <p className="text-2xl font-bold text-primary">
                  {lastSymptoms.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Urgency Banner */}
        <div
          className={`rounded-xl border p-4 mb-6 flex items-center gap-3 ${urg.bg}`}
        >
          <UrgIcon className={`w-5 h-5 shrink-0 ${urg.color}`} />
          <div>
            <p className={`font-semibold ${urg.color}`}>
              {urg.label} — Action Required
            </p>
            <p className="text-sm text-muted-foreground">
              {lastDisease.urgency === Urgency.high
                ? "Please seek medical attention immediately."
                : lastDisease.urgency === Urgency.medium
                  ? "Consult a healthcare provider within 24 hours."
                  : "Monitor symptoms. Rest and home care recommended."}
            </p>
          </div>
        </div>

        {/* Doctor Recommendation */}
        <Card
          className="card-medical mb-6 bg-primary/5 border-primary/20"
          data-ocid="results.card"
        >
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0">
              <Stethoscope className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <p className="font-display font-bold text-lg">Consult a Doctor</p>
              <p className="text-sm text-muted-foreground">
                AI diagnosis is not a substitute for professional medical
                advice. Please visit a qualified healthcare provider for proper
                evaluation.
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-primary shrink-0" />
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Precautions — highlighted card */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card
              className="card-medical h-full border-2 border-primary/50 bg-primary/5 shadow-md"
              data-ocid="results.precautions.card"
            >
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-primary">
                  <span className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <Shield className="w-4 h-4 text-primary-foreground" />
                  </span>
                  Precautions
                  <Badge className="ml-auto bg-primary/15 text-primary border-primary/30 text-xs">
                    Important
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                {lastDisease.precautions.length > 0 ? (
                  <ul className="space-y-2">
                    {lastDisease.precautions.map((p, idx) => (
                      <li
                        key={p}
                        className="flex items-start gap-2 text-sm"
                        data-ocid={`results.precautions.item.${idx + 1}`}
                      >
                        <span className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
                          <Shield className="w-3 h-3 text-primary" />
                        </span>
                        <span className="font-medium">{p}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No specific precautions listed.
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Home Care Tips */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card
              className="card-medical h-full"
              data-ocid="results.homecare.card"
            >
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Heart className="w-5 h-5 text-destructive" />
                  Home Care Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                {lastDisease.homeCareTips.length > 0 ? (
                  <ul className="space-y-2">
                    {lastDisease.homeCareTips.map((tip, idx) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2 text-sm"
                        data-ocid={`results.homecare.item.${idx + 1}`}
                      >
                        <Heart className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No specific home care tips.
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Symptoms Summary */}
        <Card className="card-medical mb-6" data-ocid="results.symptoms.card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-primary" />
              Symptoms You Reported
              <Badge
                variant="outline"
                className="ml-auto text-xs border-primary/30 text-primary"
              >
                {lastSymptoms.length} selected
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            {lastSymptoms.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {lastSymptoms.map((s) => (
                  <Badge
                    key={s}
                    variant="secondary"
                    className="bg-primary/10 text-primary border-primary/20"
                  >
                    {s}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No symptoms recorded.
              </p>
            )}
          </CardContent>
        </Card>

        <div className="flex justify-center mb-10">
          <Button
            className="btn-primary-medical border-0 gap-2"
            onClick={handleDiagnoseAgain}
            data-ocid="results.primary_button"
          >
            <RefreshCw className="w-4 h-4" />
            Diagnose Again
          </Button>
        </div>

        {/* History */}
        {history && history.length > 0 && (
          <div>
            <Separator className="mb-6" />
            <h2 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Past Diagnoses
            </h2>
            <div className="space-y-3">
              {history.map((d, i) => {
                const hUrg = urgencyConfig(d.disease.urgency);
                return (
                  <Card
                    key={`${d.disease.name}-${String(d.timestamp)}`}
                    className="card-medical"
                    data-ocid={`history.item.${i + 1}`}
                  >
                    <CardContent className="p-4 flex items-center justify-between gap-4 flex-wrap">
                      <div>
                        <p className="font-semibold">{d.disease.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(
                            Number(d.timestamp) / 1_000_000,
                          ).toLocaleDateString()}{" "}
                          · {d.symptoms.length} symptoms
                        </p>
                      </div>
                      <Badge className={hUrg.badgeClass}>{hUrg.label}</Badge>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </motion.div>
    </main>
  );
}
