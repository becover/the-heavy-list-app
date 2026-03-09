import React from 'react';

// 의도적으로 렌더링에 병목(Lag) 현상을 만들기 위해 심어둔 빌런(악당) 컴포넌트예요 😈
// 7교시에서 여러분이 무찔러야 할 핵심 타켓 중 하나랍니다!
const ExpensiveCalculation: React.FC = () => {
    const calculatePrimes = (limit: number) => {
        let count = 0;
        // 소수 찾기 루프! 일부러 비효율적으로 짜서 CPU를 더 괴롭히게 만들었어요.
        for (let i = 2; i <= limit; i++) {
            let isPrime = true;
            for (let j = 2; j <= Math.sqrt(i); j++) {
                if (i % j === 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) count++;
        }
        return count;
    };

    // 실무에서는 복잡한 데이터 변환이나 수학적 연산이 들어갈 수 있음을 가장하여 (200 정도로 가볍게 부하 부여)
    const primes = calculatePrimes(200);

    return (
        <div className="calculation">
            <span>연산된 소수 개수: {primes}</span>
        </div>
    );
};

export default ExpensiveCalculation;
