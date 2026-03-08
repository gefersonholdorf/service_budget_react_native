import { useNavigation } from "@react-navigation/native";
import { ChevronLeft } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { InvoiceSummary } from "../components/invoice-summary";
import { BudgetCreateFooter } from "../components/budget-create/footer";
import { BudgetCreateInfo } from "../components/budget-create/info";
import { Services } from "../components/services";
import { BudgetStatusCheckbox } from "../components/budget-create/status-checkbox";
import { useState } from "react";
import type { Service } from "../types/service";

export function BudgetCreatePage() {
    const navigation = useNavigation()
    const [serviceList, setServicesList] = useState<Service[]>([
        {
            id: '1',
            title: 'Teste',
            description: 'Descrição do teste',
            price: 100,
            quantity: 1,
        }
    ])


    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={{ flexDirection: 'row', gap: 12, justifyContent: 'center', alignItems: 'center' }}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                    >
                        <ChevronLeft />
                    </TouchableOpacity>
                    <View>
                        <Text style={{ fontSize: 18, fontWeight: "700" }}>
                            Orçamento
                        </Text>
                    </View>
                </View>
            </View>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <BudgetCreateInfo />
                <BudgetStatusCheckbox />
                <Services type="create" services={serviceList} onSetServices={setServicesList} />
                <InvoiceSummary
                    type="create"
                    subtotal={serviceList.reduce((total, item) => item.price * item.quantity + total, 0)}
                />
            </ScrollView>
            <BudgetCreateFooter />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        flex: 1,
        backgroundColor: '#FAFAFA',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 20
    },
    header: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5E5',
        paddingBottom: 20,
    },
    content: {
        gap: 15
    }
})