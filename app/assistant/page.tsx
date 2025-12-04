// FILE: app/assistant/page.tsx
"use client"

import { useState } from "react"

interface Message {
  from: "user" | "assistant"
  text: string
}

const starterMessages: Message[] = [
  {
    from: "assistant",
    text: "Welcome! I’m your Genome Assistant. Ask me about your genome, health risks, and prevention plan. This is educational only, not a diagnosis.",
  },
]

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>(starterMessages)
  const [input, setInput] = useState("")

  function handleSend() {
    if (!input.trim()) return
    const userMsg: Message = { from: "user", text: input.trim() }

    const reply: Message = {
      from: "assistant",
      text: "In this demo, I am not connected to a real genome. In a real system, I would explain how your genes influence your risk and what lifestyle and screening steps are recommended. Always discuss results with your doctor.",
    }

    setMessages((prev) => [...prev, userMsg, reply])
    setInput("")
  }

  return (
    <div className="flex flex-col h-[70vh] max-h-[70vh] rounded-3xl border border-slate-800 bg-slate-900/60">
      <header className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Genome Assistant 🤖</h1>
          <p className="text-xs text-slate-400">Educational only – not a medical diagnosis.</p>
        </div>
      </header>
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 text-sm">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`max-w-[80%] rounded-2xl px-3 py-2 ${
              m.from === "assistant" ? "bg-slate-800 text-slate-50" : "bg-teal-600 text-slate-950 ml-auto"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>
      <form
        className="border-t border-slate-800 px-3 py-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          handleSend()
        }}
      >
        <input
          className="flex-1 rounded-2xl bg-slate-950 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-teal-400"
          placeholder="Ask about your genome, e.g. 'What does high risk for diabetes mean?'"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-2xl bg-teal-500 text-slate-950 text-sm font-semibold hover:bg-teal-400"
        >
          Send
        </button>
      </form>
    </div>
  )
}
