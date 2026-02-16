import { StyleSheet, Text, View } from "react-native";
import { StatusType } from "../types/status-type";
import { StatusComponent } from "./status-component";

export interface Budget {
    id: string
    title: string
    client: string
    amount: string
    status: StatusType
}

interface BudgetCardProps {
    budget: Budget
}

export function BudgetCard({ budget }: BudgetCardProps) {
    return (
        <View style={styles.container}>
            <View style={[styles.session, { alignItems: 'flex-start', flex: 2 }]}>
                <Text style={styles.title}>
                    {budget.title}
                </Text>
                <Text style={styles.description}>
                    {budget.client}
                </Text>
            </View>
            <View style={[styles.session, { alignItems: 'flex-end' }]}>
                <StatusComponent status={budget.status} />
                <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
                    <Text style={{ fontSize: 12, color: '#666' }}>
                        R$
                    </Text>
                    <Text style={styles.title}>
                        {budget.amount}
                    </Text>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 12,
        borderColor: '#F0F0F0',
        borderWidth: 1,
        borderRadius: 12,
        padding: 10,
        backgroundColor: '#F5F5F5'
    },
    session: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 4,
        padding: 8,
    },
    title: {
        fontWeight: 'bold',
        fontSize: 18,
    },
    description: {
        fontSize: 14,
        fontWeight: '500',
        color: '#666',
    },
})