import React from 'react';
import ExpensiveCalculation from './ExpensiveCalculation';
import type { ItemType } from '../utils/dummyData';

interface ListItemProps {
    item: ItemType;
}

// 😱 리액트 초보자들이 가장 많이 저지르는 실수!
// 이 녀석한테 React.memo 같은 보호막(쉴드)이 없어서, 부모 컴포넌트의 상태가 변할 때마다 무조건 다시 그려집니다.
const ListItem: React.FC<ListItemProps> = ({ item }) => {
    return (
        <li className="list-item">
            <img src={item.avatar} alt="avatar" className="avatar" loading="lazy" />
            <div className="item-info">
                <h3>{item.name}</h3>
                <p>{item.email}</p>
                <p className="job">{item.company} - {item.jobTitle}</p>

                {/* 설상가상! 이 안에는 쓸데없이 CPU를 잡아먹는 무거운 연산 컴포넌트까지 숨어있네요 💦 */}
                <ExpensiveCalculation />
            </div>
        </li>
    );
};

export default ListItem;
