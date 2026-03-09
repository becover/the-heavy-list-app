import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import HeavyList from './components/HeavyList';
import './index.css';

function App() {
  const [keyword, setKeyword] = useState('');
  const [filter, setFilter] = useState('All');

  // CLS(Cumulative Layout Shift) 점수를 제대로 망쳐보기 위해 배너를 살짝 늦게 띄우는 꼼수예요!
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // 0.8초 뒤에 배너 렌더링 -> 텍스트가 먼저 그려지고 나중에 툭 튀어나와서 화면이 훅! 밀리는 현상을 재현합니다.
    const timer = setTimeout(() => {
      setShowBanner(true);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-container">
      <header className="header">
        <h1>The Heavy List App</h1>
        <p>일부러 렌더링 성능을 엉망으로 만들어둔 실습용 앱입니다 하하 😅</p>
        <p className="description">
          Lighthouse를 돌려서 LCP(최대 콘텐츠 풀 페인트)와 CLS(누적 레이아웃 이동) 점수가 얼마나 처참한지 확인해보세요!<br />
          그리고 React Profiler를 켜둔 상태로 검색어에 글자를 하나 입력해보면... 엄청난 렌더링 폭포수를 감상할 수 있답니다.
        </p>

        {/* 🚨 CLS와 LCP를 심하게 유발하는 고용량 배너! 🚨 */}
        {/* 가로세로 비율(aspect-ratio)이나 높이 지정을 안 해놔서, 나중에 이미지가 로딩되면 아래 내용들이 무참히 밀려나갑니다. */}
        <div className="banner-container">
          {showBanner && <img src="/heavy-banner.jpg" alt="Heavy Banner" />}
        </div>
      </header>

      <main className="main-content">
        <SearchBar keyword={keyword} setKeyword={setKeyword} />
        <FilterPanel filter={filter} setFilter={setFilter} />

        <HeavyList keyword={keyword} filter={filter} />
      </main>
    </div>
  );
}

export default App;
