export type AddressSuggestions = {
    endereco: string,
    latitude: number,
    longitude: number,
}

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export async function buscarEnderecos(
    text: string,
    signal?: AbortSignal
): Promise<AddressSuggestions[]> {
    if(!API_URL) {
        throw new Error("A variável de URL está incorreta");
    }

    const response = await fetch(`${API_URL}/api/GetAddress?q=${encodeURIComponent(text)}`, {signal});

    if(!response.ok) {
        throw new Error(`Não foi possível buscar endereços (status ${response.status})`);
    }

    return (await response.json()) as AddressSuggestions[];
}