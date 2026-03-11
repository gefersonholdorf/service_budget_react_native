import { Store } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { AboutItem } from "./about-item";

export interface AboutProps {
    title: string
    client: string
    createdAt: string
    updatedAt: string
}

export function About({ title, client, createdAt, updatedAt }: AboutProps) {
    return (
        <View style={styles.container}>
            <View style={{ flexDirection: 'row', gap: 10, justifyContent: 'center', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#E6E5E5', paddingBottom: 10 }}>
                <View style={styles.icon}>
                    <Store size={20} color={'#6A46EB'} />
                </View>
                <Text style={styles.title}>
                    {title}
                </Text>
            </View>
            <View style={{ flexDirection: 'column' }}>
                <View>
                    <AboutItem title="Cliente" value={client} />
                </View>
                <View style={styles.footer}>
                    <AboutItem title="Criado em" value={createdAt} style={{ flex: 1 }} />
                    <AboutItem title="Atualizado em" value={updatedAt} style={{ flex: 1 }} />
                </View>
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
    title: {
        flex: 1,
        fontWeight: 'bold',
        fontSize: 18,
    },
    icon: {
        borderWidth: 1,
        borderColor: '#DFDAF2',
        backgroundColor: '#DFDAF2',
        borderRadius: 8,
        padding: 8
    },
    footer: {
        flexDirection: 'row',
        gap: 10,
        justifyContent: 'space-between',
    }
})