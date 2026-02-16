import BottomSheet, {
    BottomSheetBackdrop,
    BottomSheetModal,
    BottomSheetModalProps,
    BottomSheetView,

} from '@gorhom/bottom-sheet';
import { Check } from 'lucide-react-native';
import { forwardRef, useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';


export const FilterBottomSheet = forwardRef<BottomSheetModal>(
    function FilterBottomSheet(_, ref) {
        const snapPoints = useMemo(() => ['70%'], []);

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
                <BottomSheetView style={styles.container}>
                    <View style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: '#E6E5E5' }}>
                        <Text style={styles.title}>
                            Filtrar e ordenar
                        </Text>
                    </View>

                    <View style={styles.actions}>
                        <View>
                            <TouchableOpacity style={[styles.button, { backgroundColor: "#E6E5E5" }]}>
                                <Text style={{ color: "#6A46EB" }}>Resetar filtros</Text>
                            </TouchableOpacity>
                        </View>
                        <View>
                            <TouchableOpacity style={[styles.button, { backgroundColor: '#6A46EB' }]}>
                                <Check color={'white'} />
                                <Text style={{ color: "#FFF" }}>Aplicar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </BottomSheetView>
            </BottomSheetModal >
        );
    }
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        height: '100%',
        paddingBottom: 50,
        flexDirection: 'column',
        justifyContent: 'space-between'
    },
    title: {
        fontSize: 16,
        fontWeight: '600'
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
    }
})
