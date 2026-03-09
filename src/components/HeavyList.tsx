import React, { useMemo } from 'react';
import ListItem from './ListItem';
import { INITIAL_DATA } from '../utils/dummyData';

interface HeavyListProps {
    keyword: string;
    filter: string;
}

const HeavyList: React.FC<HeavyListProps> = ({ keyword, filter }) => {
    // 원래라면 부모 컴포넌트에서 API로 내려받겠지만, 여기선 초기 데이터를 냅다 불러왔어요
    const data = INITIAL_DATA;

    // 입력된 검색어와 필터 버튼에 맞춰서 보여줄 데이터를 걸러냅니다.
    const filteredData = useMemo(() => {
        return data.filter((item) => {
            const matchKeyword = item.name.toLowerCase().includes(keyword.toLowerCase());

            // 필터는 가볍게 시연 용도로만! ('All' 이면 통과시키고 아니면 직업명이나 회사명에서 찾아요)
            const matchFilter = filter === 'All' ? true : item.jobTitle.includes(filter) || item.company.includes(filter);

            return matchKeyword && matchFilter;
        });
    }, [data, keyword, filter]);

    return (
        <div className="heavy-list-container">
            <h2>Found {filteredData.length} User(s)</h2>
            <ul className="heavy-list">
                {/* 🤔 요녀석이 오늘 문제의 핵심 원인 중 하나입니다! */}
                {/* 검색창에서 글자 하나 칠 때마다 이 수천 개의 ListItem이 '아무런 쉴드 없이' 통째로 다시 그려지고 있어요 😱 */}
                {filteredData.map((item) => (
                    <ListItem key={item.id} item={item} />
                ))}
            </ul>
        </div>
    );
};

export default HeavyList;
