import React from 'react';

interface SearchBarProps {
    keyword: string;
    setKeyword: React.Dispatch<React.SetStateAction<string>>;
}

const SearchBar: React.FC<SearchBarProps> = ({ keyword, setKeyword }) => {
    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="사용자 이름을 검색해보세요..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
            />
        </div>
    );
};

export default SearchBar;
