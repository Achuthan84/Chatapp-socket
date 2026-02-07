import React, { useState, useEffect } from "react";

interface Props {
  onSearch: (q: string) => void;
}

const UserSearch: React.FC<Props> = ({ onSearch }) => {
  const [q, setQ] = useState("");

  useEffect(() => {
    const t = setTimeout(() => onSearch(q), 300);
    return () => clearTimeout(t);
  }, [q, onSearch]);

  return (
    <div className="mt-3">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search users..."
        className="w-full p-2 rounded border bg-gray-50 dark:bg-gray-700"
      />
    </div>
  );
};

export default UserSearch;
