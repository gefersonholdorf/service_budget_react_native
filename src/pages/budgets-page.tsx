import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BudgetCard, type Budget } from '../components/budget-card';
import { StatusType } from '../types/status-type';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PlusCircleIcon } from 'lucide-react-native';
import { FilterBudget } from '../components/filter-budget';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamsList } from '../../App';
import { useCallback, useEffect, useState } from 'react';
import { getBudgets, type BudgetFiltering } from '../http/budget-storage';

type NavigationProps = NativeStackNavigationProp<
    RootStackParamsList,
    'BudgetDetail'
>;

export function BudgetsPage() {
    const navigation = useNavigation<NavigationProps>()
    const [budgets, setBudgets] = useState<Budget[]>([])

    const [filterStatus, setFilterStatus] = useState<BudgetFiltering | null>({ orderBy: 'desc' })

    async function handleFetchBudgets() {
        const budgetsList = await getBudgets(filterStatus ?? {})
        setBudgets(budgetsList)
    }

    useFocusEffect(
        useCallback(() => {
            handleFetchBudgets()
        }, [filterStatus])
    )

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#6A46EB' }}>
                        Orçamentos
                    </Text>
                    <Text style={{ fontSize: 16, fontWeight: '400' }}>
                        Você tem {budgets.filter(b => b.status === StatusType.RASCUNHO).length} itens em rascunho
                    </Text>
                </View>
                <TouchableOpacity
                    style={styles.button}
                    activeOpacity={0.7}
                    onPress={() => navigation.navigate('BudgetCreate')}
                >
                    <View>
                        <PlusCircleIcon color={'white'} size={20} />
                    </View>
                    <Text style={{ color: '#FFF', fontWeight: '600' }}>Novo</Text>
                </TouchableOpacity>
            </View>
            <FilterBudget filtering={filterStatus} onSetFiltering={setFilterStatus} />
            {budgets.length > 0 ? (
                <FlatList
                    style={{ width: '100%', flex: 1 }}
                    data={budgets}
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => navigation.navigate('BudgetDetail', { id: item.id })}
                        >
                            <BudgetCard budget={item} />
                        </TouchableOpacity>
                    )}
                    ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                />
            ) : (
                <Text style={{ flex: 1 }}>Nenhum orçamento encontrado.</Text>
            )}
        </SafeAreaView >
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        gap: 20,
        backgroundColor: '#FAFAFA',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 20,
        paddingLeft: 20,
        paddingRight: 20,
        paddingBottom: 10
    },
    header: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5E5',
        paddingBottom: 10,
    },
    button: {
        backgroundColor: '#6A46EB',
        color: '#fff',
        padding: 12,
        borderRadius: 15,
        flexDirection: 'row',
        gap: 8
    }
});