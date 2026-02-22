import {
    BottomSheetBackdrop,
    BottomSheetModal,
    BottomSheetView
} from '@gorhom/bottom-sheet';
import { Check } from 'lucide-react-native';
import { forwardRef, useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusType } from '../types/status-type';
import { StatusComponent } from './status-component';


export const FilterBottomSheet = forwardRef<BottomSheetModal>(
    function FilterBottomSheet(_, ref) {
        const snapPoints = useMemo(() => ['70%'], []);

        const [selectedStatus, setSelectedStatus] = useState<StatusType | null>(null);
        const [ordinations, setOrdinations] = useState<string | null>(null);

        const statuses = [
            StatusType.RASCUNHO,
            StatusType.ENVIADO,
            StatusType.APROVADO,
            StatusType.RECUSADO,
        ];

        const ordinationsList = [
            'Mais recente',
            'Mais antigo',
            'Maior valor',
            'Menor valor'
        ]

        const renderBackdrop = useCallback(
            (props: any) => (
                <BottomSheetBackdrop
                    {...props}
                    appearsOnIndex={0}
                    disappearsOnIndex={-1}
                    pressBehavior="close"
                    opacity={0.3}
                />
            ),
            []
        );

        return (
            <BottomSheetModal
                ref={ref}
                snapPoints={snapPoints}
                index={1}
                backdropComponent={renderBackdrop}
            >
                <BottomSheetView style={{ height: '100%' }}>
                    <SafeAreaView style={styles.container}>
                        <View style={styles.header}>
                            <Text style={{ fontWeight: '600', fontSize: 16 }}>Filtrar e ordenar</Text>
                        </View>

                        <View>
                            <Text>Status</Text>
                            <View style={styles.gridContainer}>
                                {statuses.map((status) => {
                                    const isSelected = selectedStatus === status;

                                    return (
                                        <Pressable
                                            key={status}
                                            onPress={() => setSelectedStatus(status)}
                                            style={styles.checkboxContainer}
                                        >
                                            <View style={[styles.checkbox, isSelected && styles.checked, { borderRadius: 5 }]}>
                                                {isSelected && <Text style={styles.checkmark}>✓</Text>}
                                            </View>
                                            <StatusComponent status={status} />
                                        </Pressable>
                                    );
                                })}
                            </View>
                        </View>

                        <View>
                            <Text>Ordenação</Text>
                            <View style={styles.gridContainer}>
                                {ordinationsList.map((status) => {
                                    const isSelected = ordinations === status;

                                    return (
                                        <Pressable
                                            key={status}
                                            onPress={() => setOrdinations(status)}
                                            style={styles.checkboxContainer}
                                        >
                                            <View style={[styles.checkbox, isSelected && styles.checked]}>
                                                {isSelected && <Text style={styles.checkmark}>✓</Text>}
                                            </View>
                                            <Text style={{ fontWeight: '500' }}>{status}</Text>
                                        </Pressable>
                                    );
                                })}
                            </View>
                        </View>

                        <View style={styles.footer}>
                            <TouchableOpacity
                                style={[styles.button, { backgroundColor: '#FAFAFA' }]}
                                onPress={() => (ref as any)?.current?.dismiss()}
                            >
                                <Text style={{ color: '#6A46EB', fontWeight: '600' }}>Resetar filtros</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.button, { backgroundColor: '#6A46EB' }]}>
                                <Check size={18} color={'#fff'} />
                                <Text style={{ color: '#FFF', fontWeight: '600' }}>Aplicar</Text>
                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>
                </BottomSheetView>
            </BottomSheetModal >
        );
    }
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        height: '100%',
        padding: 20,
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 20
    },
    header: {
        borderBottomWidth: 1,
        borderBottomColor: '#E6E5E5',
        paddingBottom: 10
    },
    actions: {
        flexDirection: 'row',
        gap: 10,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        borderTopWidth: 1,
        borderTopColor: '#E6E5E5',
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: '5',
        borderWidth: 1,
        borderColor: '#E6E5E5',
        borderRadius: 12,
        padding: 10,
    },
    gridContainer: {
        flexDirection: "column",
        flexWrap: "wrap",
        justifyContent: "flex-start",
        gap: 4,
        marginTop: 10,
    },
    checkboxContainer: {
        flexDirection: "row",
        alignItems: "center",
        width: "48%",
        marginBottom: 10,
    },
    checkbox: {
        width: 18,
        height: 18,
        borderWidth: 1,
        borderColor: "#333",
        borderRadius: 9,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 8,
    },
    checked: {
        borderWidth: 5,
        borderColor: "#007AFF",
    },
    checkmark: {
        color: "#fff",
        fontWeight: "bold",
    },
    footer: {
        flexDirection: 'row',
        gap: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderTopColor: '#E6E5E5',
        borderTopWidth: 1,
        paddingTop: 10,
    }
})
