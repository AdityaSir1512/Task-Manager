import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: "#E5E7EB",
        width: "85%",
        marginBottom: 12,
        marginHorizontal: "auto",
        padding: 14,
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        fontSize: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2
    },
    btn: {
        width: "85%",
        marginHorizontal: "auto",
        padding: 14,
        backgroundColor: "#6366F1",
        borderRadius: 12,
        marginTop: 8,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4
    },
    btnText: {
        textAlign: "center",
        fontSize: 18,
        fontWeight: "600",
        color: "#FFFFFF",
        letterSpacing: 0.5
    }
})