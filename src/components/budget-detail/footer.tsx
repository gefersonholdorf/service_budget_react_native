import { Pencil, Send, Trash, Trash2 } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View, Share } from "react-native";
import type { IBudget } from "../../http/budget-storage";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamsList } from "../../../App";

interface ServiceFooterProps {
    onDelete: () => void
    budget: IBudget
}

type NavigationProps = NativeStackNavigationProp<
    RootStackParamsList,
    'BudgetEdit'
>;

export function ServiceFooter({ onDelete, budget }: ServiceFooterProps) {
    async function shareBudget(budget: IBudget) {
        try {
            const servicesText = budget.services
                .map(service =>
                    `• ${service.name}
  ${service.description}
  ${service.quantity}x R$ ${service.price.toFixed(2)}`
                )
                .join("\n\n")

            const total = budget.services.reduce(
                (sum, service) => sum + service.price * service.quantity,
                0
            )

            const totalWithDiscount = total - budget.discount

            const message = `
📄 *Orçamento: ${budget.title}*

👤 Cliente: ${budget.client}
📌 Status: ${budget.status}

🛠️ Serviços
${servicesText}

💰 Subtotal: R$ ${total.toFixed(2)}
🏷️ Desconto: R$ ${budget.discount.toFixed(2)}
✅ Total: R$ ${totalWithDiscount.toFixed(2)}

📅 Criado em: ${budget.createdAt ?? "-"}
        `.trim()

            await Share.share({
                message
            })

        } catch (error) {
            console.error(error)
        }
    }

    const navigation = useNavigation<NavigationProps>()

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.item} onPress={onDelete}>
                <Trash size={20} color={'red'} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('BudgetEdit', { id: budget.id })}>
                <Pencil size={20} color={'#6A46EB'} />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.button}
                onPress={() => shareBudget(budget)}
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