import { View, Text, StyleSheet } from "react-native";
import { StatusType } from "../types/status-type";

const statusColor: Record<StatusType, string> = {
    'Rascunho': '#E6E5E5',
    'Enviado': '#CEEFFF',
    'Aprovado': '#BFF7BE',
    'Recusado': '#FFD6D6'
}

const statusColorDot: Record<StatusType, string> = {
    'Rascunho': '#A1A2A1',
    'Enviado': '#2AA1D9',
    'Aprovado': '#4BB84A',
    'Recusado': '#DB4D4D'
}

interface StatusComponentProps {
    status: StatusType
}

export function StatusComponent({ status }: StatusComponentProps) {
    return (
        <View style={[styles.container, { backgroundColor: statusColor[status] }]}>
            <View style={[{ backgroundColor: statusColorDot[status] }, styles.dot]} />
            <Text style={styles.text}>{status}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    text: {
        fontSize: 13,
        fontWeight: '500',
    }
})