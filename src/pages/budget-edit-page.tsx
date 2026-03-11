import { useFocusEffect, useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import { ChevronLeft } from "lucide-react-native";
import { useCallback, useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BudgetCreateFooter } from "../components/budget-create/footer";
import { BudgetCreateInfo } from "../components/budget-create/info";
import { BudgetStatusCheckbox } from "../components/budget-create/status-checkbox";
import { InvoiceSummary } from "../components/invoice-summary";
import { Services } from "../components/services";
import { getBudgetById, saveBudget, type IBudget, type IService } from "../http/budget-storage";
import { StatusType } from "../types/status-type";
import type { RootStackParamsList } from "../../App";

type DetailRouteProp = RouteProp<RootStackParamsList, 'BudgetEdit'>

export function BudgetEditPage() {
    const navigation = useNavigation()
    const route = useRoute<DetailRouteProp>()
    const { id } = route.params

    const [budget, setBudget] = useState<IBudget | null>(null)

    const [serviceList, setServicesList] = useState<IService[]>([])
    const [title, setTitle] = useState('')
    const [client, setClient] = useState('')
    const [status, setStatus] = useState<StatusType>(StatusType.RASCUNHO)
    const [discount, setDiscount] = useState(0)
    const [isPending, setIsPending] = useState(false)

    async function handleGetBudgetById(id: string) {
        const budget = await getBudgetById(id)
        setBudget(budget)
    }

    useFocusEffect(
        useCallback(() => {
            handleGetBudgetById(id)
        }, [id])
    )

    useEffect(() => {
        if (!budget) return

        setTitle(budget.title)
        setClient(budget.client)
        setStatus(budget.status)
        setDiscount(budget.discount)
        setServicesList(budget.services)
    }, [budget])

    async function handleCreateBudget() {
        if (!budget) return

        setIsPending(true)

        const today = new Date().toLocaleDateString('pt-BR')

        const updatedBudget: IBudget = {
            id: budget.id,
            title,
            client,
            status,
            discount,
            createdAt: budget.createdAt,
            updatedAt: today,
            services: serviceList.map(service => ({
                id: service.id,
                name: service.name,
                description: service.description,
                price: service.price,
                quantity: service.quantity
            }))
        }

        await saveBudget(updatedBudget)

        navigation.goBack()
        setIsPending(false)
    }

    if (!budget) {
        return (
            <SafeAreaView style={styles.container}>
                <Text>Carregando orçamento...</Text>
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={{ flexDirection: 'row', gap: 12, justifyContent: 'center', alignItems: 'center' }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <ChevronLeft />
                    </TouchableOpacity>
                    <View>
                        <Text style={{ fontSize: 18, fontWeight: "700" }}>
                            Editar Orçamento #{id}
                        </Text>
                    </View>
                </View>
            </View>

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <BudgetCreateInfo
                    client={client}
                    title={title}
                    onSetTitle={setTitle}
                    onSetClient={setClient}
                />

                <BudgetStatusCheckbox
                    selectStatus={status}
                    onSelectStatus={setStatus}
                />

                <Services
                    type="create"
                    services={serviceList}
                    onSetServices={setServicesList}
                />

                <InvoiceSummary
                    type="create"
                    subtotal={serviceList.reduce(
                        (total, item) => item.price * item.quantity + total,
                        0
                    )}
                    discount={discount}
                    onSetDiscount={setDiscount}
                />
            </ScrollView>

            <BudgetCreateFooter
                onCreateBudget={handleCreateBudget}
                onIsPending={isPending}
            />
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