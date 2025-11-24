import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Dữ liệu mẫu cho Home
const sampleItems = [
    { id: '1', title: 'Tin tức công nghệ mới nhất', subtitle: '5 phút trước', emoji: '📱' },
    { id: '2', title: 'Thị trường chứng khoán hôm nay', subtitle: '15 phút trước', emoji: '📈' },
    { id: '3', title: 'Dự báo thời tiết tuần này', subtitle: '30 phút trước', emoji: '⛅' },
    { id: '4', title: 'Khám phá địa điểm du lịch', subtitle: '1 giờ trước', emoji: '✈️' },
    { id: '5', title: 'Mẹo nấu ăn hằng ngày', subtitle: '2 giờ trước', emoji: '🍳' },
];

// Home Screen
function HomeScreen({ navigation }) {
    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Details', {
                itemId: item.id,
                title: item.title
            })}
            activeOpacity={0.6}
        >
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.largeTitle}>Trang chủ</Text>
            </View>
            <FlatList
                data={sampleItems}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

// Details Screen
function DetailsScreen({ route, navigation }) {
    const { itemId, title } = route.params;

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.detailsContent}>
                <View style={styles.detailsCard}>
                    <Text style={styles.detailsLabel}>ID</Text>
                    <Text style={styles.detailsValue}>{itemId}</Text>
                </View>

                <View style={styles.detailsCard}>
                    <Text style={styles.detailsLabel}>Tiêu đề</Text>
                    <Text style={styles.detailsValue}>{title}</Text>
                </View>

                <View style={styles.detailsCard}>
                    <Text style={styles.detailsLabel}>Mô tả</Text>
                    <Text style={styles.detailsDescription}>
                        Đây là màn hình chi tiết của item {itemId}. Bạn có thể xem thêm thông tin về "{title}" tại đây.
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <Text style={styles.backButtonText}>← Quay lại</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

// News Screen
function NewsScreen() {
    const newsCategories = [
        { id: '1', name: 'Thế giới', count: '245', color: '#FF3B30' },
        { id: '2', name: 'Kinh doanh', count: '187', color: '#FF9500' },
        { id: '3', name: 'Công nghệ', count: '312', color: '#007AFF' },
        { id: '4', name: 'Thể thao', count: '156', color: '#34C759' },
        { id: '5', name: 'Giải trí', count: '98', color: '#AF52DE' },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.largeTitle}>Tin tức</Text>
            </View>
            <View style={styles.newsContent}>
                {newsCategories.map(category => (
                    <TouchableOpacity
                        key={category.id}
                        style={[styles.newsCard, { borderLeftColor: category.color }]}
                        activeOpacity={0.6}
                    >
                        <View>
                            <Text style={styles.newsCategory}>{category.name}</Text>
                            <Text style={styles.newsCount}>{category.count} bài viết</Text>
                        </View>
                        <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
}

// Profile Screen
function ProfileScreen() {
    const [stats] = useState([
        { label: 'Bài đăng', value: '42', icon: '📝' },
        { label: 'Theo dõi', value: '1.2K', icon: '👥' },
        { label: 'Điểm', value: '856', icon: '⭐' },
    ]);

    const menuItems = [
        { id: '1', title: 'Cài đặt tài khoản', icon: '⚙️' },
        { id: '2', title: 'Quyền riêng tư', icon: '🔒' },
        { id: '3', title: 'Thông báo', icon: '🔔' },
        { id: '4', title: 'Trợ giúp', icon: '❓' },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.largeTitle}>Cá nhân</Text>
            </View>
            <ScrollView contentContainerStyle={styles.profileContent}>
                <View style={styles.profileHeader}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>NV</Text>
                    </View>
                    <Text style={styles.profileName}>Nguyễn Văn A</Text>
                    <Text style={styles.profileEmail}>nguyenvana@email.com</Text>
                </View>

                <View style={styles.statsContainer}>
                    {stats.map((stat, index) => (
                        <View key={index} style={styles.statItem}>
                            <Text style={styles.statIcon}>{stat.icon}</Text>
                            <Text style={styles.statValue}>{stat.value}</Text>
                            <Text style={styles.statLabel}>{stat.label}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.menuSection}>
                    {menuItems.map(item => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.menuItem}
                            activeOpacity={0.6}
                        >
                            <Text style={styles.menuIcon}>{item.icon}</Text>
                            <Text style={styles.menuTitle}>{item.title}</Text>
                            <Text style={styles.arrow}>›</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
}

// Home Stack
function HomeStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: '#FFFFFF',
                },
                headerTintColor: '#007AFF',
                headerTitleStyle: {
                    fontWeight: '600',
                },
            }}
        >
            <Stack.Screen
                name="HomeMain"
                component={HomeScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="Details"
                component={DetailsScreen}
                options={{ title: 'Chi tiết' }}
            />
        </Stack.Navigator>
    );
}

export default function Exercise7() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#007AFF',
                tabBarInactiveTintColor: '#8E8E93',
                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    borderTopWidth: 0.5,
                    borderTopColor: '#E5E5EA',
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '500',
                },
            }}
        >
            <Tab.Screen
                name="HomeTab"
                component={HomeStack}
                options={{
                    title: 'Trang chủ',
                    tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🏠</Text>
                }}
            />
            <Tab.Screen
                name="NewsTab"
                component={NewsScreen}
                options={{
                    title: 'Tin tức',
                    tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>📰</Text>
                }}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileScreen}
                options={{
                    title: 'Cá nhân',
                    tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>👤</Text>
                }}
            />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F7',
    },
    header: {
        backgroundColor: '#FFFFFF',
        paddingTop: 20,
        paddingBottom: 12,
        paddingHorizontal: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    largeTitle: {
        fontSize: 34,
        fontWeight: '700',
        color: '#000000',
        letterSpacing: -0.5,
    },
    listContent: {
        padding: 16,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    emoji: {
        fontSize: 32,
        marginRight: 16,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: '#000000',
        marginBottom: 4,
    },
    cardSubtitle: {
        fontSize: 14,
        color: '#8E8E93',
    },
    arrow: {
        fontSize: 24,
        color: '#C7C7CC',
        fontWeight: '300',
    },
    detailsContent: {
        padding: 16,
    },
    detailsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    detailsLabel: {
        fontSize: 13,
        color: '#8E8E93',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    detailsValue: {
        fontSize: 20,
        fontWeight: '600',
        color: '#000000',
    },
    detailsDescription: {
        fontSize: 16,
        color: '#3C3C43',
        lineHeight: 24,
    },
    backButton: {
        backgroundColor: '#007AFF',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginTop: 8,
    },
    backButtonText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },
    newsContent: {
        padding: 16,
    },
    newsCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 12,
        borderLeftWidth: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    newsCategory: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000000',
        marginBottom: 4,
    },
    newsCount: {
        fontSize: 14,
        color: '#8E8E93',
    },
    profileContent: {
        padding: 16,
    },
    profileHeader: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 32,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarText: {
        fontSize: 36,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    profileName: {
        fontSize: 24,
        fontWeight: '700',
        color: '#000000',
        marginBottom: 4,
    },
    profileEmail: {
        fontSize: 15,
        color: '#8E8E93',
    },
    statsContainer: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        justifyContent: 'space-around',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    statItem: {
        alignItems: 'center',
    },
    statIcon: {
        fontSize: 28,
        marginBottom: 8,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '700',
        color: '#000000',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 13,
        color: '#8E8E93',
    },
    menuSection: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 0.5,
        borderBottomColor: '#E5E5EA',
    },
    menuIcon: {
        fontSize: 24,
        marginRight: 16,
    },
    menuTitle: {
        flex: 1,
        fontSize: 17,
        color: '#000000',
    },
});
