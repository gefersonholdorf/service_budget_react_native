import { useNavigation } from "@react-navigation/native";
import { Check } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function BudgetCreateFooter() {
    const navigation = useNavigation()
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[styles.button, { backgroundColor: '#FAFAFA' }]}
                onPress={() => navigation.goBack()}
            >
                <Text style={{ color: '#6A46EB', fontWeight: '600' }}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#6A46EB' }]}>
                <Check size={18} color={'#fff'} />
                <Text style={{ color: '#FFF', fontWeight: '600' }}>Salvar</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#E6E5E5'
    },
    button: {
        borderWidth: 1,
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        paddingLeft: 22,
        paddingRight: 22,
        borderRadius: 18,
        borderColor: '#E6E5E5'
    }
})