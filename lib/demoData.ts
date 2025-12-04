// Demo user profile for Saudi Genome 2040
export const demoUser = {
  id: "SG2040-00157294",
  name: "Fatima Al-Rashid",
  age: 42,
  sex: "Female",
}

// Demo health risks based on genomic profile
export const demoRisks = [
  {
    id: "type2-diabetes",
    name: "Type 2 Diabetes",
    arabicName: "السكري من النوع 2",
    level: "Moderate",
    geneticsImpact: "High",
    lifestyleImpact: "High",
  },
  {
    id: "hypertension",
    name: "Hypertension",
    arabicName: "ارتفاع ضغط الدم",
    level: "Moderate",
    geneticsImpact: "Moderate",
    lifestyleImpact: "Very High",
  },
  {
    id: "cardiovascular",
    name: "Cardiovascular Disease",
    arabicName: "أمراض القلب والأوعية الدموية",
    level: "Low",
    geneticsImpact: "Moderate",
    lifestyleImpact: "Very High",
  },
  {
    id: "metabolic",
    name: "Metabolic Syndrome",
    arabicName: "متلازمة الأيض",
    level: "Moderate",
    geneticsImpact: "Moderate",
    lifestyleImpact: "High",
  },
]

// Today's recommended actions
export const todayActions = [
  "Walk 10,000 steps",
  "Schedule diabetes screening",
  "Review medication with doctor",
  "Log daily nutrition",
]

// Risk color styling based on risk level
export function riskColor(level: string): string {
  switch (level.toLowerCase()) {
    case "high":
      return "border-red-500/50 bg-red-950/30"
    case "moderate":
      return "border-yellow-500/50 bg-yellow-950/30"
    case "low":
      return "border-green-500/50 bg-green-950/30"
    default:
      return "border-slate-700 bg-slate-900/30"
  }
}
