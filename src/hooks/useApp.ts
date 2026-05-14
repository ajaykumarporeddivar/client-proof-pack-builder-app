'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { ProofPack, Client, InputSource, SortDir } from '@/lib/types';
import { sortBy } from '@/lib/utils'; // Assuming sortBy utility exists

/**
 * Custom hook for managing state in localStorage, with SSR safety.
 * @param key The key to use for localStorage.
 * @param initial The initial value if no item is found in localStorage.
 * @returns A tuple containing the current value and a setter function.
 */
export function useLocalStorage<T>(key: string, initial: T): [T, (v: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initial;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initial;
    } catch (error) {
      console.error("Error reading localStorage key “" + key + "”:", error);
      return initial;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error("Error writing to localStorage key “" + key + "”:", error);
    }
  };

  return [storedValue, setValue];
}

/**
 * Custom hook for filtering and sorting data.
 */
export function useFilter<T>(
  data: T[],
  searchKeys: Array<keyof T>,
  defaultSortKey: keyof T,
  defaultSortDir: SortDir = 'asc'
) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortKey, setSortKey] = useState<keyof T>(defaultSortKey);
  const [sortDir, setSortDir] = useState<SortDir>(defaultSortDir);
  const [filter, setFilter] = useState<Record<string, string | number | boolean>>({});

  const filteredData = useMemo(() => {
    let result = data;

    // Apply generic filters
    Object.entries(filter).forEach(([key, value]) => {
      if (value !== '' && value !== null && value !== undefined) {
        result = result.filter(item => {
          const itemValue = item[key as keyof T];
          if (typeof itemValue === 'string') {
            return itemValue.toLowerCase().includes(String(value).toLowerCase());
          }
          return itemValue === value;
        });
      }
    });

    // Apply search term
    if (searchTerm) {
      const lowerSearchTerm = searchTerm.toLowerCase();
      result = result.filter(item =>
        searchKeys.some(key =>
          String(item[key]).toLowerCase().includes(lowerSearchTerm)
        )
      );
    }

    // Apply sorting
    if (sortKey) {
      result = sortBy(result, sortKey, sortDir);
    }

    return result;
  }, [data, searchTerm, sortKey, sortDir, filter, searchKeys]);

  const setSort = useCallback((key: keyof T) => {
    setSortKey(prevKey => {
      if (prevKey === key) {
        setSortDir(prevDir => (prevDir === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortDir('asc');
      }
      return key;
    });
  }, []);

  const getSortIndicator = useCallback((key: keyof T) => {
    if (sortKey !== key) return null;
    return sortDir === 'asc' ? '▲' : '▼';
  }, [sortKey, sortDir]);

  return {
    searchTerm,
    setSearchTerm,
    sortKey,
    sortDir,
    setSort,
    getSortIndicator,
    filter,
    setFilter,
    filteredData,
  };
}


type ModalState = {
  isOpen: boolean;
  type: string | null;
  data: any;
};

/**
 * Custom hook for managing modal state.
 */
export function useModal() {
  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    type: null,
    data: null,
  });

  const openModal = useCallback((type: string, data?: any) => {
    setModalState({ isOpen: true, type, data });
  }, []);

  const closeModal = useCallback(() => {
    setModalState({ isOpen: false, type: null, data: null });
  }, []);

  return {
    modalState,
    openModal,
    closeModal,
  };
}

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

/**
 * Custom hook for managing a demo toast notification system.
 */
export function useDemoToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const toastIdRef = useRef(0);

  const addToast = useCallback((message: string, type: ToastMessage['type'] = 'info', duration: number = 3000) => {
    const id = (toastIdRef.current++).toString();
    const newToast: ToastMessage = { id, message, type, duration };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      removeToast(id);
    }, duration);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
}