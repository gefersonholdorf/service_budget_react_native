import { Pencil } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import type { Service } from "../types/service";

interface ServiceItemProps {
    type: 'view' | 'create'
    service: Service
}

export function ServiceItem({ type, service }: ServiceItemProps) {
    return (
        <View style={styles.container}>
            <View style={[styles.base, { flex: 1 }]}>
                <Text style={{ fontWeight: '800' }}>{service.title}</Text>
                <Text
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{ fontSize: 13, color: '#676767' }}
                >
                    {service.description}
                </Text>
            </View>
            <View style={[styles.base, { alignItems: 'flex-end' }]}>
                <Text style={{ fontWeight: '800' }}>R$ {service.price.toFixed(2)}</Text>
                <Text style={{ fontSize: 13 }}>Qt: {service.quantity}</Text>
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