# Nobody’s Voice · Fable 5.2 제작 흐름과 Animation 적용

확인일: 2026-11-13. **판단:** 재현 가능한 제작의 설계 사례로 유용하지만, 동일 결과를 다시 만드는 실행 패키지는 부족하다. 아래 ‘기사 보고’는 제작자의 설명이며, ‘판단·제안’은 이를 바탕으로 한 해석이다. 음원을 실행·측정하거나 청취하여 결과를 독립 검증하지 않았다.

Anthropic은 Claude Fable 5.2를 2026-11-09에 발표했고, Higgsfield도 같은 날 Supercomputer 지원을 공지했다. 이 교차 확인은 모델 공개 시점만 확인하며, 기사 속 결과물의 품질을 검증하지는 않는다. [Anthropic 발표](https://www.anthropic.com/claude-fable-and-mythos-5-2), [Higgsfield 변경 기록](https://higgsfield.ai/creator-hub/changelog)

## 기사 보고: 명세 → 합성 → 시각화 → 측정·수정

1. **입력·제약:** 기사가 ‘Claude Fable 5.2’라고 부르는 모델에 30~40초 영어 노래와 코드 기반 영상을 요청한다. Python·NumPy·SciPy 실행 환경과 Higgsfield MCP 연결을 전제로 하며, 녹음·TTS·음성 모델·음악 생성기를 음원 생성에 쓰지 않도록 제한한다. 모델이 작곡·작사와 합성 코드를 작성했다는 보고다. [공식 기사](https://higgsfield.ai/ko/@higgsfield.studio/blogs/nobody-s-voice-a-song-sung-from-scratch-by-code)
2. **오디오 구성:** 단어별 발음 사전과 음표·음절 타이밍에서 성문 펄스, 포먼트, 자음 잡음, 호흡·비브라토를 계산한다. 리드, 이중 녹음처럼 겹친 6성부 합창, 두 화음 보컬을 합쳐 15개 보컬 트랙이며, 반주·믹스도 코드로 만들었다고 한다. 결과는 96 BPM, C장조, 14마디, 37.8초다. [공식 기사](https://higgsfield.ai/ko/@higgsfield.studio/blogs/nobody-s-voice-a-song-sung-from-scratch-by-code)
3. **공통 데이터로 영상화:** 합성기의 음높이와 음절 시간을 선·점·가사 강조에 사용했다. 화면의 최대 25개 라벨은 팀 피드백으로 3~4개로 줄였다. 최종 출력은 1440×1080, 30 fps, 1,134프레임이며 Mac CPU에서 30초 이내 렌더했다고 보고한다. 하드웨어·실행 조건이 충분히 제시된 벤치마크는 아니다. [공식 기사](https://higgsfield.ai/ko/@higgsfield.studio/blogs/nobody-s-voice-a-song-sung-from-scratch-by-code)
4. **측정 후 수정:** 음성인식은 큰 모델에서 단독 보컬·전체 믹스 모두 40/40단어, 작은 모델에서는 각각 39/40·32/40이었다. 52개 음표의 음높이 오차 중앙값은 0.6센트, 마스터는 −14.0 LUFS·−1.5 dBTP로 보고한다. 믹스에서 오인식된 단어를 교체하고, 킥·저음 꼬리의 급격한 종료에 페이드를 넣어 검출 클릭을 10개에서 0개로 줄였다고 한다. [공식 기사](https://higgsfield.ai/ko/@higgsfield.studio/blogs/nobody-s-voice-a-song-sung-from-scratch-by-code)

## 판단: 재현성과 오디오 QA의 경계

- **동일 결과 재현은 미확인:** 확인한 기사에는 완성 MP4·스틸과 요청문이 있지만, 실행 소스, 확정 악보·음소 타이밍 데이터, 분리된 원본 오디오·스템, 의존성 버전·시드·전체 수정 이력이 없다. 새 합성을 시작하는 데 녹음 입력이 필요 없다는 주장과, 기존 결과를 재현·검사할 자료가 충분하다는 판단은 별개다. 재현하려면 이 자료와 렌더 설정·측정 로그를 묶어야 한다. [공식 기사 및 첨부 구성](https://higgsfield.ai/ko/@higgsfield.studio/blogs/nobody-s-voice-a-song-sung-from-scratch-by-code)
- **MCP 역할은 제한적으로 해석:** 기사는 Higgsfield MCP 연결을 전제하지만, 오디오 생성 자체는 NumPy·SciPy 코드라고 설명하고 cover/video 생성은 MCP로 할 수 있다고 별도로 적는다. MCP가 오디오 합성이나 Python 실행에 필수였다고 결론 내릴 근거는 없다. 다만 Higgsfield를 연결 에이전트에서 사용하려면 현재 공식 안내상 활성 유료 구독이 필요하고, MCP 생성은 계정 크레딧을 사용한다. [공식 기사](https://higgsfield.ai/ko/@higgsfield.studio/blogs/nobody-s-voice-a-song-sung-from-scratch-by-code), [연결 및 크레딧 안내](https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-ai-agent)
- **생성자와 검증자 구분:** ‘신경망 미사용’은 음원 합성 경로의 제약으로 읽어야 한다. 기사는 AI가 코드를 작성했고, 별도의 음성인식 모델과 피치 추적기를 측정에 썼다고 명시한다. 모델의 성공 설명이나 악보 데이터에서 그린 피치 선만으로 실제 출력의 정확성을 입증할 수 없다. 출력 파형을 별도 분석기로 다시 측정하고, 분석기 버전·설정·원시 결과를 남겨야 한다. [공식 기사](https://higgsfield.ai/ko/@higgsfield.studio/blogs/nobody-s-voice-a-song-sung-from-scratch-by-code)
- **수치 통과와 청취 품질 구분:** 기사도 기계적인 장모음, 약한 자음 구별, 반주 아래 가사 전달력 저하를 인정한다. 음성인식 점수는 인식기 의존적이며, 피치·음량·클릭 수치만으로 자연스러움·명료성을 보장하지 못한다. 납품 QA에는 단독 음성·전체 믹스 비교, 헤드폰·스피커 청취, 자막 동기화, 최종 인코딩 후 왜곡·끊김 확인을 추가하자는 제안이다. −14 LUFS를 모든 제품 영상의 고정 기준으로 복사하지 않는다. [기사의 측정 및 한계](https://higgsfield.ai/ko/@higgsfield.studio/blogs/nobody-s-voice-a-song-sung-from-scratch-by-code)

## Animation으로 옮길 단계

Higgsfield Insights는 ‘문제 → 제품 동작 → 가치 → 브랜드’ 장면과 카피·UI·타이밍의 분리를 제시한다. 현재 확인한 화면은 제작 원칙과 도구 역할을 안내하므로, 아래는 구현 완료 보고가 아닌 적용 제안이다. 저장소 근거: `higgsfield-insights/index.html`, `docs/design-home-components.md`의 ‘학습 홈’.

| 단계             | 실제로 전이할 원칙·도구                                                                                                                                                                                                                                                                                          | SaaS 적용 판단                                                                                                                                                    |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 명세·시간 데이터 | 기사처럼 시각과 소리의 시간을 공유한다. Remotion의 `useCurrentFrame()`은 현재 프레임을 제공한다. [공식 API](https://www.remotion.dev/docs/use-current-frame)                                                                                                                                                     | 장면 ID·시작/종료 프레임·카피·UI 상태·오디오 큐를 한 원본에 두고 화면 강조와 자막을 파생한다. 제품 동작의 원인·결과를 먼저 확정한다.                              |
| 레이어·장면 제작 | Remotion으로 프레임 기반 UI·타이포그래피를 구성하고, 필요한 3D만 Blender로 제작한다. Blender는 `.blend` 설정으로 백그라운드 전체 애니메이션 렌더를 지원한다. [Remotion](https://www.remotion.dev/docs/use-current-frame), [Blender](https://docs.blender.org/manual/en/latest/advanced/command_line/render.html) | UI·카피를 수정 가능한 상태로 유지하고 3D 출력의 fps·프레임 범위를 공통 시간축에 맞춘다. 기사의 라벨 축소는 장면당 핵심 메시지와 작은 화면 가독성 검토에 적용한다. |
| 출력·검수        | FFmpeg `loudnorm`은 음량·트루피크 목표를 다루며, `ffprobe`는 컨테이너·스트림 정보를 기계 판독 형태로 제공한다. [필터](https://ffmpeg.org/ffmpeg-filters.html#loudnorm), [출력 검사](https://ffmpeg.org/ffprobe.html)                                                                                             | 납품별 코덱·해상도·fps·길이·오디오 규격을 기록하고 최종 파일을 검사한다. 음량 측정과 별도로 UI 정확성·텍스트 가독성·청취 품질을 사람이 확인한다.                  |

**우선순위:** 공통 타임라인, 편집 가능한 레이어, 화면 정보량 축소, 출력 파일을 대상으로 한 측정·검토는 전이 가치가 높다. 성문·포먼트 합성기를 새로 만들거나 녹음·TTS를 금지하는 실험 조건은 SaaS 제품 설명의 필수 단계가 아니다. 제품명·핵심 카피가 잘 안 들리면 발음·믹스를 먼저 고치고, 기사처럼 인식 점수를 위해 문구를 바꾸는 방식은 의미를 유지할 수 있을 때만 검토한다.
