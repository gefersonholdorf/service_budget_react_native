import { StyleSheet, View, Text, type ViewProps } from "react-native"

interface AboutItemProps extends ViewProps {
    title: string
    value: string
}

export function AboutItem({ title, value, style }: AboutItemProps) {
    return (
        <View style={[styles.container, style]}>
            <Text>
                {title}
            </Text>
            <Text style={{ fontWeight: '700' }}>
                {value}
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        justifyContent: 'flex-start',
        padding: 4,
    }
})