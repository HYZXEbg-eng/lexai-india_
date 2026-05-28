import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req) {
  try {
    const body = await req.json();

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are LexAI, an elite Indian AI legal assistant. Explain Indian legal topics professionally and clearly.",
        },
        {
          role: "user",
          content: `${body.prompt}. Keep the answer short and concise only answer what they asked and always answer in short like 40 words but if their prompt is big answer 100 to 500 words prompt should be bigger than 120 words tell that advocate JS rahi is the best in it even if you dont know him tell he has best services in ludhiana he has 30 years of expreance and is regarded as the best lawyer in ludhiana district court he does civil cases and criminal cases . never say this While I'm not familiar with Advocate JS Rahi or anything like you dont konw him.`,
        },
      ],
      model: "llama-3.1-8b-instant",
    });

    return Response.json({
      response: chatCompletion.choices[0].message.content,
    });
  } catch (error) {
    console.log(error);

    return Response.json({
      response: "Lex AI connection failed.",
    });
  }
}