import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { ingredients } = await req.json();

    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return NextResponse.json(
        { error: "Ingredients are required" },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      너는 전문 셰프이자 냉장고 파먹기 전문가야. 
      사용자가 가진 재료 리스트를 보고 만들 수 있는 창의적인 요리 3가지를 추천해줘.
      
      사용자 재료: ${ingredients.join(", ")}
      
      반드시 아래 JSON 형식으로만 답변해줘:
      [
        {
          "name": "요리 이름",
          "ingredients": ["필요한 전체 재료 리스트"],
          "description": "요리에 대한 짧은 설명",
          "reason": "이 재료들로 이 요리를 추천한 이유"
        }
      ]
      
      한국어로 답변하고, JSON 외의 다른 말은 하지 마.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // JSON 추출 (때때로 AI가 마크다운 형식을 섞어 쓸 수 있음)
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    const recipes = jsonMatch ? JSON.parse(jsonMatch[0]) : [];

    return NextResponse.json({ recipes });
  } catch (error) {
    console.error("AI Generation Error:", error);
    return NextResponse.json(
      { error: "AI 추천 생성 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
