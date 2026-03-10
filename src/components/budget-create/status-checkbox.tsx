import { Tag } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { StatusComponent } from "../status-component";
import { StatusType } from "../../types/status-type";

interface BudgetStatusCheckboxProps {
    selectStatus: StatusType
    onSelectStatus: (status: StatusType) => void
}

export function BudgetStatusCheckbox({ selectStatus, onSelectStatus }: BudgetStatusCheckboxProps) {
    const statuses = [
        StatusType.RASCUNHO,
        StatusType.ENVIADO,
        StatusType.APROVADO,
        StatusType.RECUSADO,
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Tag size={18} color={"#6A46EB"} />
                <Text>Status</Text>
            </View>

            <View style={styles.gridContainer}>
                {statuses.map((status) => {
                    const isSelected = selectStatus === status;

                    return (
                        <Pressable
                            key={status}
                            onPress={() => onSelectStatus(status)}
                            style={styles.checkboxContainer}
                        >
                            <View style={[styles.checkbox, isSelected && styles.checked]}>
                                {isSelected && <Text style={styles.checkmark}>✓</Text>}
                            </View>
                            <StatusComponent status={status} />
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#F5F5F5",
        borderWidth: 1,
        borderColor: "#E6E5E5",
        borderRadius: 10,
        padding: 10,
        flexDirection: "column",
        gap: 10,
    },
    header: {
        flexDirection: "row",
        gap: 10,
        alignItems: "center",
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#E6E5E5",
    },
    gridContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "flex-start",
        gap: 10,
        marginTop: 10,
    },
    checkboxContainer: {
        flexDirection: "row",
        alignItems: "center",
        width: "48%", // duas colunas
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
});
