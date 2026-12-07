export default {
  id: "ai-interface",
  title: "AI 인터페이스",
  term: "AI Interface",
  desc: "스트리밍 응답, 중단, 재생성, 출처, 이어 묻기 등 AI 대화 패턴을 다룹니다.",
  descEn: "Streaming responses, stop controls, regeneration, citations, and follow-up patterns.",
  groups: [
    {
      id: "generation",
      title: "응답 생성",
      desc: "답변이 생성되는 과정과 대기 상태를 투명하게 보여줍니다.",
      ids: ["ai-streaming", "ai-thinking", "ai-stop"],
    },
    {
      id: "manipulation",
      title: "응답 조작",
      desc: "생성된 답변을 다시 만들거나 복사하고 질문을 고칩니다.",
      ids: ["ai-regenerate", "ai-copy", "ai-edit-prompt"],
    },
    {
      id: "trust",
      title: "신뢰와 탐색",
      desc: "피드백 수집, 출처 확인, 후속 질문으로 대화를 이어갑니다.",
      ids: ["ai-feedback", "ai-citations", "ai-followups"],
    },
  ],
};
