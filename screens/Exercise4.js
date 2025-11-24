import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, FlatList, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Exercise4() {
    const [task, setTask] = useState('');
    const [todos, setTodos] = useState([]);
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        loadTodos();
    }, []);

    useEffect(() => {
        saveTodos(todos);
    }, [todos]);

    const loadTodos = async () => {
        try {
            const storedTodos = await AsyncStorage.getItem('todos');
            if (storedTodos) setTodos(JSON.parse(storedTodos));
        } catch (e) {
            console.error(e);
        }
    };

    const saveTodos = async (newTodos) => {
        try {
            await AsyncStorage.setItem('todos', JSON.stringify(newTodos));
        } catch (e) {
            console.error(e);
        }
    };

    const handleAddTodo = () => {
        if (!task.trim()) return;
        if (editingId) {
            setTodos(todos.map(t => t.id === editingId ? { ...t, text: task } : t));
            setEditingId(null);
        } else {
            setTodos([...todos, { id: Date.now().toString(), text: task, completed: false }]);
        }
        setTask('');
    };

    const handleDelete = (id) => {
        setTodos(todos.filter(t => t.id !== id));
    };

    const handleEdit = (item) => {
        setTask(item.text);
        setEditingId(item.id);
    };

    const toggleComplete = (id) => {
        setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const renderItem = ({ item }) => (
        <View style={styles.item}>
            <TouchableOpacity onPress={() => toggleComplete(item.id)} style={{ flex: 1 }}>
                <Text style={[styles.text, item.completed && styles.completed]}>{item.text}</Text>
            </TouchableOpacity>
            <View style={styles.actions}>
                <Button title="Edit" onPress={() => handleEdit(item)} />
                <View style={{ width: 10 }} />
                <Button title="Del" color="red" onPress={() => handleDelete(item.id)} />
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Enter task"
                    value={task}
                    onChangeText={setTask}
                />
                <Button title={editingId ? "Update" : "Add"} onPress={handleAddTodo} />
            </View>
            <FlatList
                data={todos}
                renderItem={renderItem}
                keyExtractor={item => item.id}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    inputContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginRight: 10,
        borderRadius: 5,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    text: {
        fontSize: 16,
    },
    completed: {
        textDecorationLine: 'line-through',
        color: '#aaa',
    },
    actions: {
        flexDirection: 'row',
    },
});
