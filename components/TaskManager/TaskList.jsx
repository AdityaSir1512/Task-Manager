import { FlatList, Text, View, StyleSheet } from "react-native";
import { TaskCard } from "./TaskCard";

export const TaskList = ({ tasks, onDelete }) => {
    const renderItem = ({ item }) => (
        <TaskCard 
            task={item}
            onDelete={onDelete}
        />
    );

    const renderEmptyState = () => (
        <View style={emptyStyles.container}>
            <Text style={emptyStyles.emoji}>📝</Text>
            <Text style={emptyStyles.title}>No Tasks Yet</Text>
            <Text style={emptyStyles.subtitle}>Add your first task to get started!</Text>
        </View>
    );

    return (
        <FlatList
            data={tasks}
            renderItem={renderItem}
            keyExtractor={(item) => item.taskId.toString()}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={renderEmptyState}
            contentContainerStyle={tasks.length === 0 && emptyStyles.emptyList}
        />
    );
}

const emptyStyles = StyleSheet.create({
    emptyList: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40
    },
    emoji: {
        fontSize: 80,
        marginBottom: 20
    },
    title: {
        fontSize: 24,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 8
    },
    subtitle: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center'
    }
});