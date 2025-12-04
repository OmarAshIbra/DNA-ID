// FILE: lib/demoData.ts
export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "VERY_HIGH"

export interface Risk {
  id: string
  name: string
  arabicName: string
  level: RiskLevel
  geneticsImpact: "Low" | "Moderate" | "High"
  lifestyleImpact: "Low" | "Moderate" | "High"
}

export const demoUser = {
  id: "GNS-2040-000123",
  name: "Abdulaziz Al Saud",
  age: 34,
  sex: "Male",
  reportReady: true,
}

export const demoRisks: Risk[] = [
  {
    id: "heart",
    name: "Heart Disease",
    arabicName: "أمراض القلب",
    level: "HIGH",
    geneticsImpact: "Moderate",
    lifestyleImpact: "High",
  },
  {
    id: "t2d",
    name: "Type 2 Diabetes",
    arabicName: "السكري من النوع الثاني",
    level: "MEDIUM",
    geneticsImpact: "High",
    lifestyleImpact: "High",
  },
  {
    id: "htn",
    name: "Hypertension",
    arabicName: "ارتفاع ضغط الدم",
    level: "LOW",
    geneticsImpact: "Moderate",
    lifestyleImpact: "Moderate",
  },
  {
    id: "obesity",
    name: "Obesity",
    arabicName: "السمنة",
    level: "VERY_HIGH",
    geneticsImpact: "High",
    lifestyleImpact: "High",
  },
]

export const todayActions = [
  "Walk 30 minutes after dinner",
  "Increase fibre and vegetables today",
  "Measure blood pressure once this week",
]

export function riskColor(level: RiskLevel) {
  switch (level) {
    case "LOW":
      return "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
    case "MEDIUM":
      return "bg-amber-500/20 text-amber-300 border-amber-500/40"
    case "HIGH":
      return "bg-orange-500/20 text-orange-300 border-orange-500/40"
    case "VERY_HIGH":
      return "bg-red-500/20 text-red-300 border-red-500/40"
  }
}
