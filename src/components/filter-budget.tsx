import { SlidersHorizontal } from "lucide-react-native";
import { useRef } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { FilterBottomSheet } from "./filter-bottom";
import BottomSheet, { type BottomSheetModal } from '@gorhom/bottom-sheet';
import type { BudgetFiltering } from "../http/budget-storage";

interface FilterBudgetProps {
    filtering: BudgetFiltering | null
    onSetFiltering: (filtering: BudgetFiltering) => void
}

export function FilterBudget({ filtering, onSetFiltering }: FilterBudgetProps) {
    const bottomSheetRef = useRef<BottomSheetModal>(null);
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input} placeholder="Título..."
                placeholderTextColor="#999"
                value={filtering?.title ?? ''}
                onChangeText={(text) => onSetFiltering({ ...filtering, title: text })}
            />
            <TouchableOpacity
                style={styles.button}
                onPress={() => bottomSheetRef.current?.present()}
            >
                <SlidersHorizontal color={"#6A46EB"} />
            </TouchableOpacity>

            <FilterBottomSheet ref={bottomSheetRef} filtering={filtering} onSetFiltering={onSetFiltering} />
        </View >
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 12
    },
    input: {
        flex: 1,
        width: '100%',
        backgroundColor: '#F5F5F5',
        borderColor: '#E6E5E5',
        borderWidth: 1,
        borderRadius: 12,
        fontWeight: '400',
        fontSize: 15,
        paddingLeft: 10,
        color: '#333'
    },
    button: {
        borderWidth: 1,
        borderRadius: "100%",
        borderColor: '#E6E5E5',
        backgroundColor: '#F5F5F5',
        padding: 10,
        color: '#6A46EB'
    }
})