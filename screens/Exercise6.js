import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, ActivityIndicator, StyleSheet, ImageBackground, Keyboard, TouchableWithoutFeedback } from 'react-native';
import axios from 'axios';
import { LinearGradient } from 'expo-linear-gradient'; // Ensure expo-linear-gradient is installed or use View fallback if not

// Since we might not have expo-linear-gradient installed in the basic setup, 
// I will use a standard View with a nice background color or try to use it if available.
// For safety in this "blank" template without verifying installation, I'll stick to standard View but with premium styling.

export default function Exercise6() {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchWeather = async () => {
        if (!city) return;
        setLoading(true);
        setError('');
        setWeather(null);
        Keyboard.dismiss();

        try {
            // 1. Geocoding to get lat/lon from city name
            const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
            const geoRes = await axios.get(geoUrl);

            if (!geoRes.data.results || geoRes.data.results.length === 0) {
                throw new Error('City not found');
            }

            const { latitude, longitude, name, country } = geoRes.data.results[0];

            // 2. Get Weather Data
            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
            const weatherRes = await axios.get(weatherUrl);

            setWeather({
                name: name,
                country: country,
                temp: weatherRes.data.current_weather.temperature,
                wind: weatherRes.data.current_weather.windspeed,
                code: weatherRes.data.current_weather.weathercode,
            });

        } catch (err) {
            setError(err.message || 'Could not fetch weather');
        } finally {
            setLoading(false);
        }
    };

    // Helper to get description from WMO code
    const getWeatherDesc = (code) => {
        if (code === 0) return 'Clear Sky';
        if (code >= 1 && code <= 3) return 'Partly Cloudy';
        if (code >= 45 && code <= 48) return 'Foggy';
        if (code >= 51 && code <= 67) return 'Rainy';
        if (code >= 71 && code <= 77) return 'Snowy';
        if (code >= 80 && code <= 82) return 'Rain Showers';
        if (code >= 95 && code <= 99) return 'Thunderstorm';
        return 'Unknown';
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.container}>
                <View style={styles.card}>
                    <Text style={styles.title}>Weather Forecast</Text>

                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter City (e.g. Hanoi)"
                            placeholderTextColor="#999"
                            value={city}
                            onChangeText={setCity}
                        />
                    </View>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={fetchWeather}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.buttonText}>Get Weather</Text>
                    </TouchableOpacity>

                    {loading && <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />}

                    {error ? (
                        <View style={styles.errorContainer}>
                            <Text style={styles.errorText}>⚠️ {error}</Text>
                        </View>
                    ) : null}

                    {weather && (
                        <View style={styles.resultContainer}>
                            <Text style={styles.cityName}>{weather.name}, {weather.country}</Text>
                            <Text style={styles.temp}>{weather.temp}°C</Text>
                            <View style={styles.detailRow}>
                                <Text style={styles.detailText}>{getWeatherDesc(weather.code)}</Text>
                                <Text style={styles.detailText}>Wind: {weather.wind} km/h</Text>
                            </View>
                        </View>
                    )}
                </View>
            </View>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F7', // iOS System Gray 6
        padding: 20,
        justifyContent: 'center',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#1C1C1E',
        marginBottom: 24,
        textAlign: 'center',
        letterSpacing: -0.5,
    },
    inputContainer: {
        backgroundColor: '#F2F2F7',
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E5E5EA',
    },
    input: {
        padding: 16,
        fontSize: 17,
        color: '#000',
    },
    button: {
        backgroundColor: '#007AFF', // iOS Blue
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonText: {
        color: 'white',
        fontSize: 17,
        fontWeight: '600',
    },
    loader: {
        marginTop: 20,
    },
    errorContainer: {
        marginTop: 20,
        padding: 12,
        backgroundColor: '#FFEBEE',
        borderRadius: 8,
        alignItems: 'center',
    },
    errorText: {
        color: '#D32F2F',
        fontSize: 15,
    },
    resultContainer: {
        marginTop: 30,
        alignItems: 'center',
    },
    cityName: {
        fontSize: 24,
        fontWeight: '600',
        color: '#1C1C1E',
        marginBottom: 8,
    },
    temp: {
        fontSize: 64,
        fontWeight: '200',
        color: '#1C1C1E',
        letterSpacing: -2,
    },
    detailRow: {
        flexDirection: 'row',
        marginTop: 10,
        gap: 15,
    },
    detailText: {
        fontSize: 16,
        color: '#8E8E93',
        fontWeight: '500',
    },
});
