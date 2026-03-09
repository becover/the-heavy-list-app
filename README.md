# The Heavy List App 실습 프로젝트

이 프로젝트는 React와 Vite 환경에서 **성능 저하 케이스를 겪어보고 최적화하는 것을 목표로 설계된 실습용 저장소**입니다. 불필요한 렌더링과 저품질의 LCP/CLS 지표가 의도적으로 구현되어 있습니다.

## 시작하기

```bash
npm install
npm run dev
```

## 실습 목표 (요구사항)

### 🚀 Quest 1 (6교시): 에셋 및 네트워크 최적화 (LCP / CLS / FOIT)
크롬 개발자 도구를 열고 **Lighthouse** 탭에서 성능(Performance)을 측정하세요. (네트워크 속도를 **Fast 3G**로 늦추면 시각적인 현상 파악이 더 쉽습니다!)

1. **[이미지 최적화]** `public/heavy-banner.jpg` (약 3MB급) 이미지 때문에 화면이 뜨는 시간(LCP)이 크게 지연되고 있습니다.
   * `public/heavy-banner.webp`를 사용하도록 수정하고, 이미지 태그에 `fetchPriority="high"` 속성을 추가하여 브라우저의 다운로드 우선순위를 끌어올리세요.
2. **[레이아웃 시프트 방지]** 이미지 태그에 가로세로 비율이 지정되지 않아 이미지가 늦게 로드될 때 큰 레이아웃 시프트(CLS)가 발생합니다.
   * CSS를 통해 메인 배너 영역에 `aspect-ratio`를 지정하여 빈 공간을 먼저 확보해 두세요.
3. **[웹 폰트 렌더링 최적화]** 네트워크가 느릴 때, 폰트 파일이 로딩될 때까지 글자가 화면에 아예 나타나지 않는 현상(FOIT)이 발생합니다.
   * `index.css`에 있던 무거운 `@import` 방식을 제거하세요.
   * `@font-face` 블록에서 `font-display: swap`을 사용해 시스템 폰트가 먼저 노출되도록 땜빵(?)하고, `index.html`의 `<head>`에 `<link rel="preload" ...>` 태그를 추가하여 핵심 폰트 파일을 미리 다운받도록 구현해보세요.
   
> **💡 정답 확인 방법**
> `src/answers/6-class/App.tsx`, `index.css`, `index.html` 의 최적화 기법을 직접 확인하고 기존 파일들과 교체해 테스트해 보세요!

---

### 🚀 Quest 2 (7교시): 컴포넌트 렌더링 최적화
검색창에 글자를 하나 입력할 때마다 화면이 끊기는(Lag) 현상을 겪고 계신가요? **React Profiler**를 켜고 범인이 누구인지 확인해 보세요.
* 목표점수: 최적화 후 Profiler 기준 재렌더링 대상(노란 막대) 거의 0으로 만들기

1. `ListItem` 내부에 `ExpensiveCalculation`이라는 굉장히 비효율적인 연산이 포함되어 있습니다. 검색어 상태(state)가 루트 엘리먼트(`App`)에 있어 타이핑 때마다 수천 개의 `ListItem`이 무의미하게 재렌더링됩니다.
   * `React.memo`와 `useCallback`을 사용해 불필요한 렌더링 차단을 구현하세요.
2. `HeavyList` 컴포넌트 자체가 너무 무겁습니다.
   * 초기 번들 사이즈를 줄이기 위해 `React.lazy`와 `<Suspense>`를 활용해 지연 로딩을 구현해 보세요.

> **💡 정답 확인 방법**
> `src/answers/7-class/ListItem.tsx` 및 `HeavyList.tsx` 에 적용된 최적화 기법을 확인하고 코드를 이식해보세요!
