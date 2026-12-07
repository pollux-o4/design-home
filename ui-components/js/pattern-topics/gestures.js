export default {
  id: "gestures",
  title: "제스처",
  term: "Gestures",
  desc: "무심코 하는 손짓에도 이름이 있어요. 터치와 마우스로 직접 해봅니다.",
  descEn: "Try taps, swipes, drags and pinches with touch or mouse.",
  groups: [
    {
      id: "press",
      title: "누르기",
      desc: "탭·길게 누르기·두 번 탭.",
      ids: ["gesture-tap", "gesture-long-press", "gesture-double-tap"],
    },
    {
      id: "swipe",
      title: "밀기",
      desc: "스와이프·밀어서 삭제·가장자리 스와이프.",
      ids: ["gesture-swipe", "gesture-swipe-delete", "gesture-edge-swipe"],
    },
    {
      id: "drag",
      title: "끌기와 확대",
      desc: "드래그·당겨서 새로고침·핀치.",
      ids: ["gesture-drag-drop", "gesture-pull-refresh", "gesture-pinch"],
    },
  ],
};
