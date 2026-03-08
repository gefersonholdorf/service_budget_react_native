import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import { ChevronLeft } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { RootStackParamsList } from "../../App";
import type { Budget } from "../components/budget-card";
import { About } from "../components/budget-detail/about";
import { ServiceFooter } from "../components/budget-detail/footer";
import { Services } from "../components/services";
import { InvoiceSummary } from "../components/invoice-summary";
import { StatusComponent } from "../components/status-component";
import { StatusType } from "../types/status-type";
import { useEffect, useState } from "react";
import type { Service } from "../types/service";

type DetailRouteProp = RouteProp<RootStackParamsList, 'BudgetDetail'>

export interface BudgetDetailPageProps {
    budget: Budget
}

export function BudgetDetailtPage() {
    const route = useRoute<DetailRouteProp>()
    const navigation = useNavigation()
    const { id } = route.params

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
                            Orçamento #{id}
                        </Text>
                    </View>
                </View>
                <StatusComponent status={StatusType.ENVIADO} />
            </View>
            <About />
            <Services type="view" services={serviceList} onSetServices={setServicesList} />
            <InvoiceSummary
                type="view"
                subtotal={serviceList.reduce((total, item) => item.price * item.quantity + total, 0)}
            />
            <ServiceFooter />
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