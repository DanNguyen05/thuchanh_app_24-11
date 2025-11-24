import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen({ navigation }) {
    const exercises = [
        { id: 1, title: 'BÀI 1: DANH SÁCH SINH VIÊN', screen: 'Exercise1' },
        { id: 2, title: 'BÀI 2: FORM ĐĂNG NHẬP', screen: 'Exercise2' },
        { id: 3, title: 'BÀI 3: ĐỒNG HỒ ĐẾM NGƯỢC', screen: 'Exercise3' },
        { id: 4, title: 'BÀI 4: ỨNG DỤNG TO-DO', screen: 'Exercise4' },
        { id: 5, title: 'BÀI 5: XEM HÌNH ẢNH', screen: 'Exercise5' },
        { id: 6, title: 'BÀI 6: DỰ BÁO THỜI TIẾT', screen: 'Exercise6' },
        { id: 7, title: 'BÀI 7: ĐIỀU HƯỚNG 3 TAB', screen: 'Exercise7' },
        { id: 8, title: 'BÀI 8: DANH SÁCH TIN TỨC', screen: 'Exercise8' },
    ];

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.headerContainer}>
                <Text style={styles.header}>Bài tập React Native</Text>
                <Text style={styles.subtitle}>8 bài tập thực hành</Text>
            </View>

            {exercises.map(exercise => (
                <TouchableOpacity
                    key={exercise.id}
                    style={styles.button}
                    onPress={() => navigation.navigate(exercise.screen)}
                    activeOpacity={0.7}
                >
                    <Text style={styles.buttonText}>{exercise.title}</Text>
                    <Text style={styles.arrow}>›</Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F7',
    },
    contentContainer: {
        padding: 20,
    },
    headerContainer: {
        alignItems: 'center',
        marginBottom: 30,
        paddingTop: 20,
    },
    header: {
        fontSize: 32,
        fontWeight: '700',
        color: '#000000',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: '#8E8E93',
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    buttonText: {
        flex: 1,
        fontSize: 17,
        fontWeight: '600',
        color: '#000000',
    },
    arrow: {
        fontSize: 24,
        color: '#C7C7CC',
        fontWeight: '300',
    },
});
