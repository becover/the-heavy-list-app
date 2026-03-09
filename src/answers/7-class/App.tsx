import React, { useState, useCallback, Suspense, lazy, useEffect } from 'react';
import SearchBar from '../../components/SearchBar';
import FilterPanel from '../../components/FilterPanel';
import './index.css';

// 💚 7교시 최적화: 초기 로드 시간을 줄이기 위해 (번들 다이어트) 컴포넌트를 분할해서 부르기로 했어요!
// 렌더링 폭탄이었던 HeavyList는 이제 사용자가 볼 준비가 됐을 때만 따로 가져옵니다.
const LazyHeavyList = lazy(() => import('./HeavyList'));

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

    // 💚 7교시 최적화: 자식 컴포넌트한테 props로 내려줄 함수들을 매번 새로 만들지 않게 메모지에 고정해둡니다 (useCallback 활용)
    const handleSetKeyword = useCallback((val: React.SetStateAction<string>) => {
        setKeyword(val);
    }, []);

    const handleSetFilter = useCallback((val: React.SetStateAction<string>) => {
        setFilter(val);
    }, []);

    return (
        <div className="app-container">
            <header className="header">
                <h1>The Heavy List App (7교시 답안)</h1>
                <p>
                    드디어 글자 하나 입력할 때마다 수천 개의 ListItem이 다시 그려지는 대참사를...
                    <code>React.memo</code>를 붙여서 깔끔하게 해결했어요! 🧹
                </p>
                <p className="description">
                    초기 번들을 가볍게 하기 위한 <code>React.lazy</code> 마법까지 걸어놨으니 직접 확인해보세요!
                </p>

                {/* 💚 6교시 최적화 부분 유지: fetchPriority & aspect-ratio CLS 방어 */}
                <div className="banner-container">
                    {showBanner && (
                        <img
                            src="/heavy-banner.webp"
                            alt="Heavy Banner"
                            fetchPriority="high"
                            className="optimized-banner"
                        />
                    )}
                </div>
            </header>

            <main className="main-content">
                <SearchBar keyword={keyword} setKeyword={handleSetKeyword} />
                <FilterPanel filter={filter} setFilter={handleSetFilter} />

                {/* React.lazy를 썼다면 Suspense 컴포넌트로 지연 시간 동안 보여줄 뼈대(fallback)를 잡아줘야 해요! */}
                <Suspense fallback={<div className="loading">엄청 많은 사용자 데이터를 열심히 불러오는 중이에요... 🏃‍♂️💨</div>}>
                    <LazyHeavyList keyword={keyword} filter={filter} />
                </Suspense>
            </main>
        </div>
    );
}

export default App;
