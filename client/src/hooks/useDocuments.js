//part of foxtrot-293
import { useState, useEffect } from 'react';

function useDocuments() {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    async function load() {
        try {
            const response = await fetch('/api/documents');
            const data = await response.json();
            if(response.ok && Array.isArray(data)) {
                setDocuments(data);
            } else {
                setError("Documents can't be loaded right now, please try again later.");
            }
        } catch (err) {
            setError("Documents can't be loaded right now, please try again later.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();
    }, []);

    return { documents, loading, error, reload: load };
}

    export default useDocuments;