import React, { useMemo, memo } from 'react';
import ListItem from './ListItem'; // 최적화된 ListItem 쉴드를 가져옵니다!
import { INITIAL_DATA } from '../../utils/dummyData';

interface HeavyListProps {
    keyword: string;
    filter: string;
}

// 💚 7교시 최적화: 이 거대한 리스트가 불필요하게 렌더링되지 않도록 memo 쉴드를 하나 더 둘러줬어요!
const HeavyList: React.FC<HeavyListProps> = memo(({ keyword, filter }) => {
    const data = INITIAL_DATA;

    // 검색어와 필터가 바뀔 때만 이 연산이 다시 돌게끔 꽉 잠가뒀죠 (useMemo 활용)
    const filteredData = useMemo(() => {
        return data.filter((item) => {
            const matchKeyword = item.name.toLowerCase().includes(keyword.toLowerCase());
            const matchFilter = filter === 'All' ? true : item.jobTitle.includes(filter) || item.company.includes(filter);
            return matchKeyword && matchFilter;
        });
    }, [data, keyword, filter]);

    return (
        <div className="heavy-list-container">
            <h2>Found {filteredData.length} User(s)</h2>
            <ul className="heavy-list">
                {filteredData.map((item) => (
                    <ListItem key={item.id} item={item} />
                ))}
            </ul>
        </div>
    );
});

HeavyList.displayName = 'HeavyList';

export default HeavyList;
