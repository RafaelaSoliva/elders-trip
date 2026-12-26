import { Pressable, StyleSheet, Text, View, TextInput } from 'react-native';
import { useAdicionarAtalho } from '@/hooks/use-adicionar-atalho';
import { SearchStatus, useSearchAddress } from '@/hooks/use-search-address';
import type { AddressSuggestions } from '@/services/address';

function getSearchMessage(status: SearchStatus, numeroResultados: number): string | null {
    if(status === 'carregando') return 'Buscando endereços';
    if(status === 'erro') return 'Não foi possível buscar endereços';
    if(status === 'sucesso' && numeroResultados === 0) return 'Nenhum endereço encontrado';
    return null;
}

export function DefinirAtalho() {
    const{name, setName, message, isSaving, selectAddress, clearSelectedAddress, save} = useAdicionarAtalho();
    const{text, setText, suggestions, status, select, clean} = useSearchAddress();

    const searchMessage = getSearchMessage(status, suggestions.length);

    function handleType(newText: string) {
        setText(newText);
        clearSelectedAddress();
    }

    function handleSelect(suggestion: AddressSuggestions) {
        select(suggestion);
        selectAddress(suggestion);
    }

    return (
        <View>
            <Text>Nome do local</Text>
            <TextInput value={name} onChangeText={setName} />
 
            <Text>Endereço</Text>
            <TextInput value={text} onChangeText={handleType} autoCorrect={false} />
 
            {searchMessage && <Text>{searchMessage}</Text>}
 
            {suggestions.map((suggestion, index) => (
                <Pressable key={`${suggestion.endereco}-${index}`} onPress={() => handleSelect(suggestion)}>
                    <Text>{suggestion.endereco}</Text>
                </Pressable>
            ))}
 
            <Pressable onPress={save} disabled={isSaving}>
                <Text>Salvar</Text>
            </Pressable>
 
            {message && <Text>{message}</Text>}
        </View>
    );
}