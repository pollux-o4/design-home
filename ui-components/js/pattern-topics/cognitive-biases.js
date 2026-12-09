export default {
  id: "cognitive-biases",
  title: "심리와 편향",
  term: "Cognitive Biases",
  desc: "사람은 생각보다 기분으로 골라요. 화면이 선택을 기울이는 방식을 체험합니다.",
  descEn: "Feel how screens tilt choices through anchors, defaults and framing.",
  groups: [
    {
      id: "value",
      title: "가치 판단",
      desc: "앵커링·손실 회피·프레이밍.",
      ids: ["bias-anchoring", "bias-loss-aversion", "bias-framing"],
    },
    {
      id: "choice",
      title: "선택 설계",
      desc: "기본값 효과·사회적 증거·희소성·선택 과부하.",
      ids: ["bias-default-effect", "bias-social-proof", "bias-scarcity", "bias-choice-overload"],
    },
    {
      id: "memory",
      title: "기억과 완결",
      desc: "피크엔드 법칙·자이가르닉 효과.",
      ids: ["bias-peak-end", "bias-zeigarnik"],
    },
  ],
};
