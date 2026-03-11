import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { Check, Minus, Plus, Trash } from "lucide-react-native";
import { forwardRef, useCallback, useEffect, useMemo, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { Service } from "../types/service";
import type { IService } from "../http/budget-storage";

interface ServiceBottomCreateProps {
    onAdd: (service: IService) => void
    onEdit?: (service: IService) => void
    onRemove: (serviceId: string) => void
    service: IService | null
    onSetService: (service: IService | null) => void
}

export const ServiceBottomCreate = forwardRef<BottomSheetModal, ServiceBottomCreateProps>(
    function ServiceBottomCreate({ onAdd, onRemove, onEdit, service, onSetService }: ServiceBottomCreateProps, ref,) {
        const snapPoints = useMemo(() => ['60%'], [])

        const [title, setTitle] = useState(service ? service.name : '')
        const [description, setDescription] = useState(service ? service.description : '')
        const [price, setPrice] = useState(service ? service.price : 0)
        const [quantityValue, setQuantityValue] = useState(service ? service.quantity : 1)

        function handleAddQuantity() {
            setQuantityValue((prev) => prev + 1)
        }

        function handleRemoveQuantity() {
            if (quantityValue <= 1) {
                return
            }

            setQuantityValue((prev) => prev - 1)
        }

        function handleDelete() {
            if (!service) {
                return
            }
            setTitle('')
            setDescription('')
            setPrice(0)
            setQuantityValue(1)
            onRemove(service.id!)
            onSetService(null)
            if (ref && typeof ref !== "function" && ref?.current) {
                ref.current.dismiss()
            }
        }

        function handleSaveService() {

            if (service) {
                const updatedService: IService = {
                    id: service.id!,
                    name: title,
                    description,
                    price,
                    quantity: quantityValue,
                }
                onEdit?.(updatedService)

                if (ref && typeof ref !== "function" && ref?.current) {
                    ref.current.dismiss()
                }

                setTitle('')
                setDescription('')
                setPrice(0)
                setQuantityValue(1)
                onSetService(null)
                return
            }

            const newService: IService = {
                id: Math.random().toString(),
                name: title,
                description: description,
                price: price,
                quantity: quantityValue,
            }

            onAdd(newService)
            setTitle('')
            setDescription('')
            setPrice(0)
            setQuantityValue(1)

            if (ref && typeof ref !== "function" && ref?.current) {
                ref.current.dismiss()
            }
        }

        useEffect(() => {
            if (service) {
                setTitle(service.name)
                setDescription(service.description)
                setPrice(service.price)
                setQuantityValue(service.quantity)
            }
        }, [service])

        const renderBackdrop = useCallback((props: any) => (
            <BottomSheetBackdrop
                {...props}
                appearsOnIndex={0}
                disappearsOnIndex={-1}
                pressBehavior={"close"}
                opacity={0.3}
            />
        ), [])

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
                            <Text style={{ fontWeight: '600', fontSize: 16 }}>Serviço</Text>
                        </View>
                        <TextInput
                            placeholder="Título"
                            style={styles.input}
                            placeholderTextColor={'#000'}
                            value={title}
                            onChangeText={setTitle}
                        />
                        <TextInput
                            multiline
                            placeholder="Descrição"
                            placeholderTextColor={'#000'}
                            style={[styles.input, { minHeight: 100, textAlignVertical: 'top' }]}
                            value={description}
                            onChangeText={setDescription}
                        />
                        <View style={{ flexDirection: 'row', gap: 10 }}>
                            <TextInput
                                keyboardType="numeric"
                                placeholder="R$"
                                placeholderTextColor={'#000'}
                                style={styles.input}
                                value={price <= 0 ? '' : price.toString()}
                                onChangeText={(text) => setPrice(Number(text))}
                            />
                            <View style={styles.quantity}>
                                <TouchableOpacity
                                    onPress={handleRemoveQuantity}
                                >
                                    <Minus size={22} color={"#6A46EB"} />
                                </TouchableOpacity>
                                <TextInput
                                    value={quantityValue.toString()}
                                    keyboardType="numeric"
                                    editable={false}
                                    style={{ fontSize: 16, fontWeight: '700', padding: 4 }}
                                />
                                <TouchableOpacity
                                    onPress={handleAddQuantity}
                                >
                                    <Plus size={22} color={"#6A46EB"} />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={styles.footer}>
                            <TouchableOpacity
                                style={[styles.button, styles.deleteButton, { backgroundColor: '#FAFAFA', borderRadius: 22 }]}
                                onPress={handleDelete}
                            >
                                <Trash size={18} color={'red'} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.button, { backgroundColor: '#6A46EB' }]}
                                onPress={handleSaveService}
                            >
                                <Check size={18} color={'#fff'} />
                                <Text style={{ color: '#FFF', fontWeight: '600' }}>Salvar</Text>
                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>
                </BottomSheetView>
            </BottomSheetModal>
        )
    }
)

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
    input: {
        backgroundColor: '#FAFAFA',
        borderWidth: 1,
        borderColor: '#E6E5E5',
        borderRadius: 18,
        padding: 10,
        paddingLeft: 10,
        flex: 1,
        color: '#000',
    },
    quantity: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FAFAFA',
        borderWidth: 1,
        borderColor: '#E6E5E5',
        borderRadius: 18,
        padding: 2,
        paddingLeft: 18,
        paddingRight: 18,
        textAlignVertical: 'top',
    },
    footer: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#E6E5E5'
    },
    button: {
        borderWidth: 1,
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        paddingLeft: 22,
        paddingRight: 22,
        borderRadius: 18,
        borderColor: '#E6E5E5'
    },
    deleteButton: {
        width: 44,
        height: 44,
    }
})