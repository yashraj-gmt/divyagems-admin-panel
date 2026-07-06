import { useState, useCallback } from 'react';

export default function useTableSelection(data = [], keyField = 'id') {
  const [selectedKeys, setSelectedKeys] = useState(new Set());

  const handleSelectRow = useCallback((key) => {
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  }, []);

  const handleSelectAll = useCallback((checked) => {
    if (checked) {
      const keys = data.map((item) => item[keyField]);
      setSelectedKeys(new Set(keys));
    } else {
      setSelectedKeys(new Set());
    }
  }, [data, keyField]);

  const clearSelection = useCallback(() => {
    setSelectedKeys(new Set());
  }, []);

  const isSelected = useCallback((key) => {
    return selectedKeys.has(key);
  }, [selectedKeys]);

  const allSelected = data.length > 0 && selectedKeys.size === data.length;
  const someSelected = selectedKeys.size > 0 && selectedKeys.size < data.length;

  return {
    selectedKeys: Array.from(selectedKeys),
    isSelected,
    allSelected,
    someSelected,
    handleSelectRow,
    handleSelectAll,
    clearSelection,
  };
}
