import { useState, useEffect } from 'react';
import SearchBar from '../../components/SearchBar';
import FilterPanel from '../../components/FilterPanel';
import HeavyList from '../../components/HeavyList';
import './index.css';

function App() {
    const [keyword, setKeyword] = useState('');
    const [filter, setFilter] = useState('All');
    const [showBanner, setShowBanner] = useState(false);

    // 💚 6교시 최적화: 딜레이 로직은 그대로 두지만, 
    // 부모 컨테이너(.banner-container)에 aspect-ratio를 걸어 빈 공간을 미리 확보함으로써 
    // 이미지가 나중에 로딩되더라도 레이아웃이 밀리는 참사(CLS)를 완벽히 막아냅니다!
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowBanner(true);
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="app-container">
            <header className="header">
                <h1>The Heavy List App (6교시 답안)</h1>
                <p>LCP 이미지가 무지막지한 jpg에서 가벼운 WebP로 폼갈이를 마쳤어요! fetchPriority도 아주 야무지게 들어갔죠.</p>
                <p className="description">
                    가장 중요한 건, CLS(누적 레이아웃 이동)를 원천 차단하기 위해 "메인 배너 컨테이너 구조"에 CSS <code>aspect-ratio</code>를 달아 스켈레톤처럼 뼈대를 먼저 잡았다는 거예요!
                </p>

                {/* 💚 6교시 최적화: fetchPriority="high"를 주면 브라우저가 이 이미지를 제일 먼저 가져오려고 기를 씁니다! (LCP 개선) */}
                <div className="banner-container">
                    {showBanner && (
                        <img
                            src="/src/answers/6-class/heavy-banner.webp"
                            alt="Heavy Banner"
                            fetchPriority="high"
                            className="optimized-banner"
                        />
                    )}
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
