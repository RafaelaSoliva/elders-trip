import { useEffect, useState, useRef } from 'react';
import { buscarEnderecos, type AddressSuggestions } from '@/services/address';

const ESPERA_MS = 500;
const MINIMO_CARACTERES = 5;

export type SearchStatus = 'ocioso' | 'carregando' | 'sucesso' | 'erro';

export function useSearchAddress() {
    const[text, setText] = useState('');
    const[suggestions, setSuggestions] = useState<AddressSuggestions[]>([]);
    const[status, setStatus] = useState<SearchStatus>('ocioso');

    const selectedText = useRef<string | null>(null);

    useEffect(() => {
        const testText = text.trim();

        if(testText.length < MINIMO_CARACTERES || testText === selectedText.current) {
            setSuggestions([]);
            setStatus('ocioso');
            return;
        }

        const controller = new AbortController();

        const timer = setTimeout(async () => {
            setStatus('carregando');
            try {
                const list = await buscarEnderecos(testText, controller.signal);
                setSuggestions(list);
                setStatus('sucesso');
            } catch (erro) {
                if(erro instanceof Error && erro.name === 'AbortError') return;
                setSuggestions([]);
                setStatus('erro');
            }
        }, ESPERA_MS);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [text]);

    function select(suggestion: AddressSuggestions) {
        selectedText.current = suggestion.endereco.trim();
        setText(suggestion.endereco);
        setSuggestions([]);
        setStatus('ocioso');
    }

    function clean() {
        selectedText.current = null;
        setText('');
        setSuggestions([]);
        setStatus('ocioso');
    }

    return {text, setText, suggestions, status, select, clean};
}