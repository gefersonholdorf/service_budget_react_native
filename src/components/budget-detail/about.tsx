import { Store } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { AboutItem } from "./about-item";

export function About() {
    return (
        <View style={styles.container}>
            <View style={{ flexDirection: 'row', gap: 10, justifyContent: 'center', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#E6E5E5', paddingBottom: 10 }}>
                <View style={styles.icon}>
                    <Store size={20} color={'#6A46EB'} />
                </View>
                <Text style={styles.title}>
                    Desenvolvimento de aplicativo de loja online
                </Text>
            </View>
            <View style={{ flexDirection: 'column' }}>
                <View>
                    <AboutItem title="Cliente" value="Soluções Tecnológicas Beta" />
                </View>
                <View style={styles.footer}>
                    <AboutItem title="Criado em" value="09/02/2026" style={{ flex: 1 }} />
                    <AboutItem title="Atualizado em" value="10/02/2026" style={{ flex: 1 }} />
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