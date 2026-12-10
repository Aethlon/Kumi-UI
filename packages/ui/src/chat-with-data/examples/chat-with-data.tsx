import { ChatWithData } from "@kumi/ui/chat-with-data"

export default function ChatWithDataDemo() {
  return (
    <div className="w-full max-w-md">
      <ChatWithData
        heading="Ask your data"
        datasetLabel="sales_q4"
        defaultTurns={[
          {
            id: "turn-1",
            question: "How did revenue trend this year?",
            answer: "Revenue grew every quarter, with Q4 the strongest period in the dataset.",
            rows: [
              { label: "Q1", value: 3.1, unit: "M" },
              { label: "Q2", value: 3.8, unit: "M" },
              { label: "Q3", value: 4.0, unit: "M" },
              { label: "Q4", value: 4.2, unit: "M" },
            ],
            confidence: 0.94,
          },
        ]}
      />
    </div>
  )
}
