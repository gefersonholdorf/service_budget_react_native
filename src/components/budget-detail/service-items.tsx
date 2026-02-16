import { StyleSheet, Text, View } from "react-native";

export function ServiceItem() {
    return (
        <View style={styles.container}>
            <View style={[styles.base, { flex: 1 }]}>
                <Text style={{ fontWeight: '800' }}>Design de Interfaces</Text>
                <Text style={{ fontSize: 12 }}>Criação de wireframes e protótipos de alta fidelidade</Text>
            </View>
            <View style={[styles.base, { alignItems: 'flex-end' }]}>
                <Text style={{ fontWeight: '800' }}>R$ 3.876,88</Text>
                <Text style={{ fontSize: 12 }}>Qt: 1</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 10
    },
    base: {
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: 4
    }
})