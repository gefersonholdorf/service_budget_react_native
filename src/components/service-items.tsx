import { Pencil } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { Service } from "../types/service";
import type { BottomSheetModal } from "@gorhom/bottom-sheet";
import type { IService } from "../http/budget-storage";

interface ServiceItemProps {
    type: 'view' | 'create'
    service: IService
    onEdit?: (service: IService) => void
}

export function ServiceItem({ type, service, onEdit }: ServiceItemProps) {
    return (
        <View style={styles.container}>
            <View style={[styles.base, { flex: 1 }]}>
                <Text style={{ fontWeight: '800' }}>{service.name}</Text>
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
                <TouchableOpacity
                    onPress={() => onEdit?.(service)}
                >
                    <Pencil color={'#6A46EB'} size={18} />
                </TouchableOpacity>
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