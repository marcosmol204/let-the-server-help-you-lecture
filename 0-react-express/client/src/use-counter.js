import { useState, useEffect } from 'react';
import { getCount } from './api';

export function useCounter() {
    const [count, setCount] = useState(undefined);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCount = async () => {
            try {
                setLoading(true);
                const response = await getCount();
                setCount(response.count);
            } catch (error) {
                console.error('Failed to fetch count:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCount();
    }, []);

    return { count, setCount, loading };
}