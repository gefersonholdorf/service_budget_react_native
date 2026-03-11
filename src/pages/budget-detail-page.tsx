import { useFocusEffect, useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import { ChevronLeft } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { RootStackParamsList } from "../../App";
import { About } from "../components/budget-detail/about";
import { ServiceFooter } from "../components/budget-detail/footer";
import { Services } from "../components/services";
import { InvoiceSummary } from "../components/invoice-summary";
import { StatusComponent } from "../components/status-component";
import { StatusType } from "../types/status-type";
import { useCallback, useEffect, useState } from "react";
import { deleteBudget, getBudgetById, type IBudget } from "../http/budget-storage";

type DetailRouteProp = RouteProp<RootStackParamsList, 'BudgetDetail'>

export function BudgetDetailtPage() {
    const route = useRoute<DetailRouteProp>()
    const navigation = useNavigation()
    const { id } = route.params

    const [budget, setBudget] = useState<IBudget | null>(null)

    async function handleGetBudgetById(id: string) {
        const budget = await getBudgetById(id)
        setBudget(budget)
    }

    async function handleDeleteBudget() {
        await deleteBudget(id)
        navigation.goBack()
    }

    useFocusEffect(
        useCallback(() => {
            handleGetBudgetById(id)
        }, [id])
    )

    if (!budget) {
        return (
            <SafeAreaView style={styles.container}>
                <Text>Carregando...</Text>
            </SafeAreaView>
        )
    }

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
                            Orçamento #{id}
                        </Text>
                    </View>
                </View>
                <StatusComponent status={StatusType.ENVIADO} />
            </View>
            <About title={budget.title} client={budget.client} createdAt={budget.createdAt!} updatedAt={budget.updatedAt!} />
            <Services type="view" services={budget.services} />
            <InvoiceSummary
                type="view"
                subtotal={budget.services.reduce((total, item) => item.price * item.quantity + total, 0)}
                discount={budget.discount}
            />
            <ServiceFooter onDelete={handleDeleteBudget} budget={budget} />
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
})