import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, Text, Vibration, StyleSheet, Platform } from 'react-native';

const showAlert = (message) => {
    if (Platform.OS === 'web') {
        window.alert(message);
    }
};

export default function Exercise3() {
    const [seconds, setSeconds] = useState('');
    const [timeLeft, setTimeLeft] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let interval = null;
        if (isRunning && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && isRunning) {
            setIsRunning(false);
            if (Platform.OS !== 'web') {
                Vibration.vibrate();
            }
            showAlert("Hết giờ!");
        }
        return () => clearInterval(interval);
    }, [isRunning, timeLeft]);

    const handleStart = () => {
        const s = parseInt(seconds, 10);
        if (!isNaN(s) && s > 0) {
            setTimeLeft(s);
            setIsRunning(true);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Nhập số giây:</Text>
            <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={seconds}
                onChangeText={setSeconds}
                placeholder="Ví dụ: 10"
            />
            <Button title="Bắt đầu" onPress={handleStart} disabled={isRunning} />
            <Text style={styles.timer}>{timeLeft}s</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#fff',
    },
    label: {
        fontSize: 18,
        marginBottom: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        width: '80%',
        marginBottom: 20,
        textAlign: 'center',
        borderRadius: 5,
    },
    timer: {
        fontSize: 48,
        fontWeight: 'bold',
        marginTop: 20,
    },
});
