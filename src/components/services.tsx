import { Plus, ScrollText } from "lucide-react-native";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ServiceItem } from "./service-items";
import { useRef, useState } from "react";
import type { BottomSheetModal } from "@gorhom/bottom-sheet";
import { ServiceBottomCreate } from "./service-bottom-create";
import type { Service } from "../types/service";
import type { IService } from "../http/budget-storage";

interface ServicesProps {
    type: 'view' | 'create'
    services?: IService[]
    onSetServices?: (services: IService[]) => void
}

export function Services({ type, services, onSetServices }: ServicesProps) {

    const [selectedService, setSelectedService] = useState<IService | null>(null)

    function handleAddService(service: IService) {
        if (!services) {
            return
        }
        onSetServices?.([...services, service])
    }

    function handleSaveService(service: IService) {
        if (!services) {
            return
        }
        const servicesList = services.filter(item => item.id !== service.id)
        onSetServices?.([...servicesList, service])
    }

    function handleRemoveService(serviceId: string) {
        if (!services) {
            return
        }
        onSetServices?.([...services.filter(service => service.id !== serviceId)])
    }

    const serviceBottomCreate = useRef<BottomSheetModal>(null)

    function handleEditService(service: IService) {
        setSelectedService(service)
        serviceBottomCreate.current?.present()
    }

    if (!services) {
        return (
            <View>
                <Text>Não tem</Text>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <ScrollText size={18} color={'#6A46EB'} />
                <Text>Serviços incluídos</Text>
            </View>
            {services && services.map((item) => (
                <ServiceItem key={item.id} type={type} service={item} onEdit={handleEditService} />
            ))}
            {type === 'create' && (
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => serviceBottomCreate.current?.present()}
                >
                    <Plus color={'#6A46EB'} size={18} />
                    <Text style={{ color: '#6A46EB', fontWeight: '500' }}>Adicionar serviço</Text>
                </TouchableOpacity>
            )}
            <ServiceBottomCreate onSetService={setSelectedService} service={selectedService} onAdd={handleAddService} onEdit={handleSaveService} onRemove={handleRemoveService} ref={serviceBottomCreate} />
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
    header: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#E6E5E5'
    },
    button: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        backgroundColor: '#FAFAFA',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#E6E5E5'
    }
})