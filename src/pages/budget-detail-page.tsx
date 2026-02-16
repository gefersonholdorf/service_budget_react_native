import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { Budget } from "../components/budget-card";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { RootStackParamsList } from "../../App";
import { StatusComponent } from "../components/status-component";
import { StatusType } from "../types/status-type";
import { ArrowBigLeft, ArrowLeft, ChevronLeft } from "lucide-react-native";
import { About } from "../components/budget-detail/about";
import { InvoiceSummary } from "../components/budget-detail/invoice-summary";
import { Services } from "../components/budget-detail/services";

type DetailRouteProp = RouteProp<RootStackParamsList, 'BudgetDetail'>

export interface BudgetDetailPageProps {
    budget: Budget
}

export function BudgetDetailtPage() {
    const route = useRoute<DetailRouteProp>()
    const navigation = useNavigation()
    const { id } = route.params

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
            <Services />
            <InvoiceSummary />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        flex: 1,
        backgroundColor: '#FAFAFA',
        flexDirection: 'column',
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