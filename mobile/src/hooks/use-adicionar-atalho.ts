import { useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { adicionarLocal } from '@/database/locais';
import type { AddressSuggestions } from '@/services/address';

export function useAdicionarAtalho() {
    const db = useSQLiteContext();

    const[name, setName] = useState('');
    const[selectedAddress, setSelectedAddress] = useState<AddressSuggestions | null>(null);
    const[isSaving, setIsSaving] = useState(false);
    const[message, setMessage] = useState<string | null>(null);

    function selectAddress(suggestion: AddressSuggestions) {
        setSelectedAddress(suggestion);
        setMessage(null);
    }

    function clearSelectedAddress() {
        setSelectedAddress(null);
    }

    async function save() {
        if(name.trim().length === 0) {
            setMessage("Escolha como chamar o local");
            return;
        }

        if(!selectedAddress) {
            setMessage("Escolha um endereço da lista de sugestões");
            return;
        }

        setIsSaving(true);
        try {
            await adicionarLocal(db, {
                nome: name.trim(),
                endereco: selectedAddress.endereco,
                latitude: selectedAddress.latitude,
                longitude: selectedAddress.longitude,
            });

            setName('');
            setSelectedAddress(null);
            setMessage("Atalho salvo");
        } catch {
            setMessage("Não foi possível criar o atalho");
        } finally {
            setIsSaving(false);
        }
    }

    return {
        name,
        setName,
        message,
        isSaving,
        selectAddress,
        clearSelectedAddress,
        save,
    };
}
