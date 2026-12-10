import { Questionnaire } from "@kumi/ui/questionnaire"

export default function QuestionnaireDemo() {
  return (
    <div className="w-full max-w-lg">
      <Questionnaire
        title="Workspace setup"
        description="Three quick questions so we can tailor the rollout."
        questions={[
          {
            id: "team-size",
            label: "How large is your team?",
            type: "single",
            options: [
              { value: "solo", label: "Just me" },
              { value: "small", label: "Small team (2–10)" },
              { value: "medium", label: "Medium team (11–50)" },
              { value: "large", label: "Large team (50+)" },
            ],
          },
          {
            id: "satisfaction",
            label: "How satisfied are you with your current setup?",
            description: "1 is rough, 5 is smooth.",
            type: "rating",
          },
          {
            id: "anything",
            label: "Anything else we should know?",
            type: "text",
            required: false,
            placeholder: "Migration timeline, compliance needs…",
          },
        ]}
      />
    </div>
  )
}
