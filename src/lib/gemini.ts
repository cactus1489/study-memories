import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const classifyNoteWithGemini = async (content: string) => {
  if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
    console.warn("Gemini API Key is missing. Using mock classification.");
    return mockClassify(content);
  }

  try {
    const prompt = `당신은 ADsP 전문 과외 AI입니다. 입력된 텍스트를 분석하여 다음 형식의 JSON으로만 응답하세요:
    {
      "subject_id": "1", "2", 또는 "3",
      "subtopic": "분류 체계에 맞는 세부 주제명",
      "title": "요약된 제목",
      "summary": "핵심 내용 위주로 요약 및 정리된 내용 (마크다운 형식 가능)",
      "importance": "high" | "medium" | "low",
      "tags": ["태그1", "태그2"]
    }
    
    분류 체계:
    1과목: 데이터의 이해, 데이터 가치와 미래, 데이터베이스 이해
    2과목: 분석 기획 방향, 분석 방법론, 프로젝트 기획
    3과목: 통계분석, 데이터마이닝, 머신러닝, 모델 평가, 데이터 전처리

    내용: ${content}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    // JSON 부분만 추출
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Invalid AI response format");
  } catch (error) {
    console.error("Gemini Classification error:", error);
    return mockClassify(content);
  }
};

const mockClassify = (content: string) => {
  return {
    subject_id: "1",
    subtopic: "데이터의 이해",
    title: content.substring(0, 20) + "...",
    summary: content,
    importance: "medium",
    tags: ["자동분류"]
  };
};
