import { ScrollText } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { ServiceItem } from "./service-items";

export function Services() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <ScrollText size={18} color={'#6A46EB'} />
                <Text>Serviços incluídos</Text>
            </View>
            <ServiceItem />
            <ServiceItem />
            <ServiceItem />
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
    }
})