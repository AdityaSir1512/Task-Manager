import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        padding: 18,
        minHeight: 130,
        width: '90%',
        marginHorizontal: '5%',
        marginTop: 15,
        justifyContent: "space-between",
        borderRadius: 16,
        marginBottom: 8,
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        elevation: 3,
        borderLeftWidth: 4,
        borderLeftColor: '#6366F1'
    },
    taskTitle: {
        fontSize: 19,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 6
    },
    taskDesc: {
        fontSize: 15,
        color: '#6B7280',
        lineHeight: 20,
        marginTop: 4
    },
    deleteText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "600",
        backgroundColor: "#EF4444",
        paddingHorizontal: 20,
        paddingVertical: 8,
        textAlign: "center",
        borderRadius: 10,
        overflow: 'hidden',
        alignSelf: 'flex-start'
    }
});