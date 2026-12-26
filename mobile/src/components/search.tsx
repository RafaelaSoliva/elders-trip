import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSearchAddress, type SearchStatus } from '@/hooks/use-search-address';
import type { AddressSuggestions } from '@/services/address';

type Props = {
  onSelect: (sugestao: AddressSuggestions) => void;
};

// Decide qual mensagem mostrar abaixo do campo (ou nenhuma)
function obterMensagem(status: SearchStatus, quantidade: number): string | null {
  if (status === 'carregando') return 'Buscando endereços...';
  if (status === 'erro') return 'Não foi possível buscar endereços. Tente de novo.';
  if (status === 'sucesso' && quantidade === 0) return 'Nenhum endereço encontrado.';
  return null;
}

export function SearchAddress({ onSelect }: Props) {
  const {text, setText, suggestions, status, select, clean} = useSearchAddress();

  const mensagem = obterMensagem(status, suggestions.length);

  function chooseAdress(suggestion: AddressSuggestions) {
    select(suggestion);
    onSelect(suggestion);
  }

  return (
    <View>
      <View style={estilos.campo}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Digite o endereço"
          placeholderTextColor="#666"
          autoCorrect={false}
          returnKeyType="search"
          style={estilos.input}
        />
      </View>

      {mensagem && <Text style={estilos.mensagem}>{mensagem}</Text>}

      {suggestions.map((suggestions, indice) => (
        <Pressable
          key={`${suggestions.endereco}-${indice}`}
          onPress={() => select(suggestions)}
          style={estilos.sugestao}
        >
          <Text style={estilos.textoSugestao}>{suggestions.endereco}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  campo: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    minHeight: 52,
    paddingHorizontal: 12,
    fontSize: 18,
    color: '#111',
  },
  mensagem: {
    marginTop: 8,
    fontSize: 16,
    color: '#555',
  },
  sugestao: {
    minHeight: 52,
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 4,
    borderRadius: 8,
    backgroundColor: '#f2f2f2',
  },
  textoSugestao: {
    fontSize: 18,
    color: '#111',
  },
});