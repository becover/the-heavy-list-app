import React, { memo } from 'react';
import ExpensiveCalculation from '../../components/ExpensiveCalculation';
import type { ItemType } from '../../utils/dummyData';

interface ListItemProps {
    item: ItemType;
}

// 💚 7교시 최적화: 부모 컴포넌트가 다시 그려지더라도, 내가 받은 데이터(item)가 그대로라면 나는 안 그릴래요!
// React.memo로 이 컴포넌트를 예쁘게 감싸서 쓸데없는 렌더링 낭비를 막아줬답니다 😁
const ListItem: React.FC<ListItemProps> = memo(({ item }) => {
    return (
        <li className="list-item">
            <img src={item.avatar} alt="avatar" className="avatar" loading="lazy" />
            <div className="item-info">
                <h3>{item.name}</h3>
                <p>{item.email}</p>
                <p className="job">{item.company} - {item.jobTitle}</p>
                <ExpensiveCalculation />
            </div>
        </li>
    );
}, (prevProps, nextProps) => {
    // 깊은 비교: 원칙적으로 ID가 똑같으면 굳이 다시 그릴 필요가 없죠!
    return prevProps.item.id === nextProps.item.id;
});

// React DevTools에 이름 표시
ListItem.displayName = 'ListItem';

export default ListItem;
