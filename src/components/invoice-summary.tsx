import { CreditCard } from "lucide-react-native";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

interface InvoiceSummaryProps {
    type: 'view' | 'create'
    subtotal: number
    discount: number
    onSetDiscount?: (discount: number) => void
}

export function InvoiceSummary({ type, subtotal, discount, onSetDiscount }: InvoiceSummaryProps) {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.icon}>
                    <CreditCard size={20} color={'#6A46EB'} />
                </View>
                <View style={styles.summary}>
                    <View style={styles.summaryItems}>
                        <View style={styles.summaryItem}>
                            <Text style={{ fontSize: 13 }}>Subtotal</Text>
                            <Text style={{ fontSize: 13, textDecorationLine: 'line-through' }}>R$ {subtotal ? subtotal.toFixed(2) : '0.00'}</Text>
                        </View>
                        <View style={styles.summaryItem}>
                            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                                <Text style={{ fontSize: 13, }}>Desconto</Text>
                                {type === 'view' && (
                                    <Text style={styles.discount}>{discount} %</Text>
                                )}
                                {type === 'create' && (
                                    <View style={{ flexDirection: 'row', gap: 4, alignItems: 'center' }}>
                                        <TextInput
                                            value={discount ? String(discount) : ''}
                                            onChangeText={(text) => onSetDiscount?.(Number(text))}
                                            style={styles.discountCreate}
                                            keyboardType="numeric"
                                        />
                                        <Text style={{ fontWeight: '600', fontSize: 16 }}>%</Text>
                                    </ View>
                                )}
                            </View>
                            <Text style={{ color: '#30752F', fontSize: 13 }}>- R$ {subtotal ? (subtotal * discount / 100).toFixed(2) : '0.00'}</Text>
                        </View>
                    </View>
                    <View style={styles.summaryItem}>
                        <Text style={styles.textSummaryTotal}>Investimento total</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4 }}>
                            <Text style={{ fontSize: 12 }}>R$</Text>
                            <Text style={styles.textSummaryTotal}>{subtotal ? (subtotal - (subtotal * discount / 100)).toFixed(2) : '0.00'}</Text>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F5F5F5',
        borderWidth: 1,
        borderColor: '#E6E5E5',
        borderRadius: 10,
        padding: 10,
        flexDirection: 'column',
        gap: 10
    },
    icon: {
        borderWidth: 1,
        borderColor: '#DFDAF2',
        backgroundColor: '#DFDAF2',
        borderRadius: 8,
        padding: 8
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        gap: 10
    },
    summary: {
        flex: 1,
        paddingBottom: 10,
    },
    summaryItem: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    summaryItems: {
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#E6E5E5',
        gap: 8
    },
    textSummaryTotal: {
        paddingTop: 10,
        fontWeight: '800'
    },
    discount: {
        width: 'auto',
        backgroundColor: '#BFF7BE',
        borderRadius: 6,
        padding: 2,
        paddingLeft: 4,
        paddingRight: 4,
        color: '#30752F',
        fontSize: 12,
        alignItems: 'center'
    },
    discountCreate: {
        minWidth: 50,
        borderRadius: 9,
        borderWidth: 1,
        borderColor: '#E6E5E5',
        padding: 4,
        paddingLeft: 4,
        paddingRight: 4,
        fontSize: 14,
        alignItems: 'center',
        backgroundColor: '#F0F0F0',
        color: '#000',
        fontWeight: '700',
        fontStyle: 'normal',
        textAlign: 'center'
    }
})