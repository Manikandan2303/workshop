"use client"

export default function Input({ topic, setTopic, generateQuote }) {

    return (

        <div style={{ marginBottom: "20px"  }}>

            <input
                type="text"
                placeholder="Enter topic (success, coding, life...)"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                style={{
                    padding: "10px",
                    width: "300px",
                    marginRight: "10px"
                }}
            />

            <button
                onClick={generateQuote}
                style={{
                    padding: "10px 20px",
                    cursor: "pointer",
                    backgroundColor:"blue",
                    color:"white"
                }}
            >
                Generate Quote
            </button>

        </div>

    )
}