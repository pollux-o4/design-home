export default {
  id: "dark-patterns",
  title: "다크 패턴",
  term: "Dark Patterns",
  desc: "유저를 속이는 흐름을 알아보고 정직한 설계와 비교합니다.",
  descEn: "Spot deceptive flows and compare them with honest design.",
  groups: [
    {
      id: "choice",
      title: "선택을 빼앗는 흐름",
      desc: "숨은 해지·미리 체크된 동의·몰래 자동 결제.",
      ids: ["dark-roach-motel", "dark-pre-checked", "dark-forced-continuity"],
    },
    {
      id: "pressure",
      title: "압박과 감정",
      desc: "가짜 마감 시계·죄책감 버튼·가짜 희소성·끝없는 권유.",
      ids: ["dark-fake-countdown", "dark-confirmshaming", "dark-fake-scarcity", "dark-nagging"],
    },
    {
      id: "pricing",
      title: "가격 속임수",
      desc: "끼워 팔기·숨은 비용.",
      ids: ["dark-sneak-into-basket", "dark-hidden-costs"],
    },
  ],
};
