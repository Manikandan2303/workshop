"use client"

import { useState } from "react"
import Input from "./components/Input"
import Output from "./components/Output"

export default function Home() {

  const [topic, setTopic] = useState("")
  const [quote, setQuote] = useState("No quote yet")
  const [loading, setLoading] = useState(false)

  const generateQuote = async () => {

    if (!topic) {
      alert("Please enter a topic")
      return
    }

    setLoading(true)

    try {

      const res = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ topic })
      })

      const data = await res.json()

      setQuote(data.quote)

    } catch (error) {

      setQuote("Error generating quote")

    }

    setLoading(false)
  }

  return (

    <div style={{ padding: "40px", fontFamily: "Arial", textAlign:"center",marginTop:"250PX"}}>

      <h1 className="text-[32px] text-red-500">AI Quote generator Workshop</h1>

      <Input
        topic={topic}
        setTopic={setTopic}
        generateQuote={generateQuote}
      />

      <Output
        quote={quote}
        loading={loading}
      />

    </div>

  )
}