import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req) {
    const { topic } = await req.json();

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash"
    });

    const result = await model.generateContent(
        `Write one short motivational quote about ${topic}`
    );

    const response = await result.response;
    const text = response.text();

    return Response.json({ quote: text });
}