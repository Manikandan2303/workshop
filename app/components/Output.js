"use client"

export default function Output({ quote, loading }) {

    return (

        <div style={{ marginTop: "30px" }}>

            {loading ? (
                <p>Generating quote...</p>
            ) : (
                <h3>{quote}</h3>
            )}

        </div>

    )
}