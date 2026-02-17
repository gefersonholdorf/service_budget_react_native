import { Pencil, Send, Trash, Trash2 } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View, Share } from "react-native";

export function ServiceFooter() {
    async function shareBudget() {
        try {
            await Share.share({
                'message': 'Olha esse orçamento incrível! 💰'
            })
        } catch (error) {
            console.error(error)
        }
    }
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.item}>
                <Trash size={20} color={'red'} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.item}>
                <Pencil size={20} color={'#6A46EB'} />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.button}
                onPress={shareBudget}
            >
                <Send size={18} color={'#FFF'} />
                <Text style={{ color: '#FFF', fontWeight: '600' }}>
                    Compartilhar
                </Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 10,
        borderTopWidth: 1,
        borderTopColor: '#E6E5E5',
        padding: 10
    },
    item: {
        borderWidth: 1,
        borderRadius: '100%',
        padding: 10,
        backgroundColor: '#F5F5F5',
        borderColor: '#E6E5E5'
    },
    button: {
        marginLeft: 'auto',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        gap: 8,
        borderWidth: 1,
        borderColor: '#E6E5E5',
        borderRadius: 20,
        backgroundColor: '#6A46EB'
    }
})