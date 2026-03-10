import { Info, Store } from "lucide-react-native"
import { StyleSheet, Text, TextInput, View } from "react-native"

export interface BudgetCreateInfoProps {
    title: string
    client: string
    onSetTitle: (title: string) => void
    onSetClient: (client: string) => void
}

export function BudgetCreateInfo({ title, client, onSetTitle, onSetClient }: BudgetCreateInfoProps) {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Store size={18} color={'#6A46EB'} />
                <Text>Informações gerais</Text>
            </View>
            <View style={styles.session}>
                <TextInput
                    style={styles.input}
                    placeholder="Título"
                    placeholderTextColor={'#000'}
                    value={title}
                    onChangeText={onSetTitle}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Cliente"
                    placeholderTextColor={'#000'}
                    value={client}
                    onChangeText={onSetClient}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F5F5F5',
        borderWidth: 1,
        borderColor: '#E6E5E5',
        borderRadius: 10,
        padding: 10,
        flexDirection: 'column',
        gap: 10
    },
    header: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#E6E5E5'
    },
    session: {
        flexDirection: 'column',
        gap: 8,
        padding: 10
    },
    input: {
        backgroundColor: '#FFF',
        borderRadius: 18,
        paddingLeft: 10,
        color: '#000'
    }
})