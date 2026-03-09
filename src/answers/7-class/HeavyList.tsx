import React, { useMemo, useState, memo } from 'react';
import ListItem from './ListItem';
import { INITIAL_DATA } from '../../utils/dummyData';

interface HeavyListProps {
    keyword: string;
    filter: string;
}

const ITEMS_PER_PAGE = 20;

// 💚 7교시 최적화: 아무리 메모이제이션을 해도 최초 렌더링 1,000개는 브라우저를 죽입니다.
// 실무에서는 백엔드와 상의해서 "한 번에 볼 만큼만(Pagination)" 자르는 것이 진정한 최적화입니다!
// (💡 참고: 스크롤 기반의 무한한 리스트가 필요하다면 '가상화 렌더링(Virtualization, 예: react-window)' 기법을 쓸 수도 있어요!)
const HeavyList: React.FC<HeavyListProps> = memo(({ keyword, filter }) => {
    const data = INITIAL_DATA;
    const [currentPage, setCurrentPage] = useState(1);

    // 검색이나 필터가 바뀌면 무조건 1페이지로 돌아가야겠죠?
    useMemo(() => {
        setCurrentPage(1);
    }, [keyword, filter]);

    // 1. 전체 데이터 필터링
    const filteredData = useMemo(() => {
        return data.filter((item) => {
            const matchKeyword = item.name.toLowerCase().includes(keyword.toLowerCase());
            const matchFilter = filter === 'All' ? true : item.jobTitle.includes(filter) || item.company.includes(filter);
            return matchKeyword && matchFilter;
        });
    }, [data, keyword, filter]);

    // 2. 현재 페이지에 해당하는 데이터만 싹둑 자르기 (이게 렌더링 최적화의 핵심!)
    const currentData = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredData, currentPage]);

    const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

    return (
        <div className="heavy-list-container">
            <h2>Found {filteredData.length} User(s)</h2>

            <ul className="heavy-list">
                {/* 1,000개가 아니라 딱 20개만 렌더링 되므로 브라우저가 숨을 쉽니다! */}
                {currentData.map((item) => (
                    <ListItem key={item.id} item={item} />
                ))}
            </ul>

            {/* 페이지네이션 UI */}
            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                    >
                        Prev
                    </button>
                    <span className="page-info">
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
});

HeavyList.displayName = 'HeavyList';

export default HeavyList;
