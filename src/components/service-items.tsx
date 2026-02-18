import { Pencil } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

interface ServiceItemProps {
    type: 'view' | 'create'
}

export function ServiceItem({ type }: ServiceItemProps) {
    return (
        <View style={styles.container}>
            <View style={[styles.base, { flex: 1 }]}>
                <Text style={{ fontWeight: '800' }}>Design de Interfaces</Text>
                <Text
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{ fontSize: 13, color: '#676767' }}
                >
                    Criação de wireframes e protótipos de alta fidelidade
                </Text>
            </View>
            <View style={[styles.base, { alignItems: 'flex-end' }]}>
                <Text style={{ fontWeight: '800' }}>R$ 3.876,88</Text>
                <Text style={{ fontSize: 13 }}>Qt: 1</Text>
            </View>
            {type === 'create' && (
                <Pencil color={'#6A46EB'} size={18} />
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 18,
        alignItems: 'center'
    },
    base: {
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: 4
    }
})