import React, { useState, useEffect, useCallback, memo } from 'react';
import {
    View,
    FlatList,
    Text,
    TextInput,
    ActivityIndicator,
    StyleSheet,
    RefreshControl,
    TouchableOpacity,
    Platform,
    StatusBar
} from 'react-native';


const vietnameseArticles = [
    { id: 1, title: 'Giá vàng hôm nay tăng mạnh, vượt mốc 80 triệu đồng/lượng', body: 'Giá vàng trong nước hôm nay tiếp tục tăng mạnh, vượt mốc 80 triệu đồng mỗi lượng do ảnh hưởng từ đà tăng của giá vàng thế giới.', category: 'Kinh tế', color: '#FF9500' },
    { id: 2, title: 'Thời tiết miền Bắc chuyển rét, Hà Nội xuống 15 độ C', body: 'Không khí lạnh tăng cường khiến nhiệt độ ở miền Bắc giảm sâu, Hà Nội và các tỉnh đồng bằng xuống còn 15-17 độ C.', category: 'Thời tiết', color: '#5AC8FA' },
    { id: 3, title: 'Đội tuyển Việt Nam chuẩn bị cho vòng loại World Cup 2026', body: 'HLV Philippe Troussier đang tập trung lực lượng tốt nhất cho kỳ vòng loại World Cup 2026 khu vực châu Á sắp tới.', category: 'Thể thao', color: '#34C759' },
    { id: 4, title: 'Hà Nội mở rộng tuyến Metro số 3, dự kiến hoàn thành 2027', body: 'Dự án tuyến Metro số 3 Hà Nội (Nhổn - Ga Hà Nội) đang được đẩy nhanh tiến độ, dự kiến hoàn thành vào năm 2027.', category: 'Giao thông', color: '#007AFF' },
    { id: 5, title: 'iPhone 16 Pro Max giảm giá mạnh tại Việt Nam', body: 'Các nhà bán lẻ điện thoại đang giảm giá iPhone 16 Pro Max lên tới 5 triệu đồng để kích cầu trước Tết Nguyên Đán.', category: 'Công nghệ', color: '#AF52DE' },
    { id: 6, title: 'Phát hiện di tích khảo cổ quan trọng tại Hà Nội', body: 'Các nhà khảo cổ học vừa phát hiện di tích niên đại hơn 1000 năm tại quận Hoàn Kiếm, Hà Nội.', category: 'Văn hóa', color: '#FF2D55' },
    { id: 7, title: 'Thị trường bất động sản TP.HCM bắt đầu phục hồi', body: 'Sau giai đoạn đóng băng, thị trường bất động sản TP.HCM đang có dấu hiệu phục hồi với lượng giao dịch tăng 20%.', category: 'Bất động sản', color: '#FF9500' },
    { id: 8, title: 'Học sinh Việt Nam đạt giải cao tại Olympic Toán quốc tế', body: 'Đoàn học sinh Việt Nam giành 4 huy chương vàng và 2 huy chương bạc tại kỳ thi Olympic Toán quốc tế 2024.', category: 'Giáo dục', color: '#34C759' },
    { id: 9, title: 'Chính phủ ban hành chính sách hỗ trợ doanh nghiệp nhỏ', body: 'Chính phủ vừa công bố gói hỗ trợ 50.000 tỷ đồng cho các doanh nghiệp vừa và nhỏ vượt qua khó khăn.', category: 'Chính trị', color: '#FF3B30' },
    { id: 10, title: 'Vinfast mở rộng thị trường sang châu Âu', body: 'Tập đoàn Vinfast thông báo kế hoạch mở showroom và trung tâm dịch vụ tại 5 quốc gia châu Âu trong năm 2025.', category: 'Ô tô', color: '#007AFF' },
    { id: 11, title: 'Mùa du lịch Tết: Đà Nẵng, Nha Trang kín phòng', body: 'Các điểm du lịch nổi tiếng như Đà Nẵng, Nha Trang đã kín phòng khách sạn từ trước Tết 2 tháng.', category: 'Du lịch', color: '#5AC8FA' },
    { id: 12, title: 'Ngân hàng Nhà nước giữ nguyên lãi suất điều hành', body: 'Ngân hàng Nhà nước quyết định giữ nguyên lãi suất điều hành ở mức 4.5% để ổn định kinh tế vĩ mô.', category: 'Tài chính', color: '#FF9500' },
    { id: 13, title: 'Việt Nam xuất khẩu gạo đạt kỷ lục trong 10 năm', body: 'Xuất khẩu gạo Việt Nam năm 2024 đạt 9 triệu tấn, mức cao nhất trong 10 năm qua với giá trị 4.5 tỷ USD.', category: 'Nông nghiệp', color: '#34C759' },
    { id: 14, title: 'Sân bay Long Thành khởi công giai đoạn 2', body: 'Dự án sân bay quốc tế Long Thành bắt đầu giai đoạn 2 với tổng vốn đầu tư 15 tỷ USD.', category: 'Hạ tầng', color: '#007AFF' },
    { id: 15, title: 'Giải bóng đá V-League 2025 chính thức khởi tranh', body: 'V-League 2025 khai mạc với sự tham gia của 14 đội bóng, hứa hẹn một mùa giải hấp dẫn.', category: 'Thể thao', color: '#34C759' },
    { id: 16, title: 'Start-up Việt gọi vốn thành công 100 triệu USD', body: 'Một start-up công nghệ Việt Nam vừa gọi vốn thành công 100 triệu USD từ các quỹ đầu tư quốc tế.', category: 'Start-up', color: '#AF52DE' },
    { id: 17, title: 'Hà Nội cấm xe máy trong nội thành từ 2030', body: 'UBND Hà Nội công bố kế hoạch cấm xe máy lưu thông trong khu vực nội đô từ năm 2030.', category: 'Giao thông', color: '#007AFF' },
    { id: 18, title: 'Xuất khẩu cà phê Việt Nam tăng trưởng 25%', body: 'Xuất khẩu cà phê Việt Nam 11 tháng đầu năm đạt 27 tỷ USD, tăng 25% so với cùng kỳ năm ngoái.', category: 'Xuất khẩu', color: '#FF9500' },
    { id: 19, title: 'Phim Việt đoạt giải tại Liên hoan phim Cannes', body: 'Bộ phim Việt Nam "Những người vợ hạnh phúc" giành giải Đạo diễn xuất sắc tại Cannes.', category: 'Điện ảnh', color: '#FF2D55' },
    { id: 20, title: 'Chương trình vaccine COVID-19 miễn phí toàn quốc', body: 'Bộ Y tế triển khai chương trình tiêm vaccine COVID-19 mũi nhắc lại miễn phí cho toàn dân.', category: 'Y tế', color: '#FF3B30' },
];

const ArticleItem = memo(({ item, onPress }) => {
    return (
        <TouchableOpacity
            style={styles.item}
            activeOpacity={0.6}
            onPress={onPress}
        >
            <View style={[styles.categoryBadge, { backgroundColor: item.color }]}>
                <Text style={styles.categoryText}>{item.category}</Text>
            </View>
            <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
            <Text style={styles.body} numberOfLines={3}>{item.body}</Text>
        </TouchableOpacity>
    );
});

export default function Exercise8() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [refreshing, setRefreshing] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    useEffect(() => {
        fetchArticles();
    }, [page]);

    const fetchArticles = async () => {
        if (loading) return;
        setLoading(true);

        await new Promise(resolve => setTimeout(resolve, 300));

        try {
            const itemsPerPage = 5;
            const startIndex = (page - 1) * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            const newArticles = vietnameseArticles.slice(startIndex, endIndex);

            if (newArticles.length === 0) {
                setHasMore(false);
            } else {
                setArticles(prev => page === 1 ? newArticles : [...prev, ...newArticles]);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const handleRefresh = useCallback(() => {
        setRefreshing(true);
        setPage(1);
        setHasMore(true);
        setArticles([]);
        setTimeout(() => {
            if (page === 1) {
                fetchArticles();
            }
        }, 100);
    }, [page]);

    const handleLoadMore = useCallback(() => {
        if (!loading && hasMore && !search) {
            setPage(prev => prev + 1);
        }
    }, [loading, hasMore, search]);

    const filteredArticles = search
        ? articles.filter(item =>
            item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.body.toLowerCase().includes(search.toLowerCase()) ||
            item.category.toLowerCase().includes(search.toLowerCase())
        )
        : articles;

    const handleItemPress = useCallback((item) => {
        console.log('Pressed:', item.title);
    }, []);

    const renderItem = useCallback(({ item }) => (
        <ArticleItem item={item} onPress={() => handleItemPress(item)} />
    ), [handleItemPress]);

    const keyExtractor = useCallback((item) => item.id.toString(), []);

    const getItemLayout = useCallback((data, index) => ({
        length: 160,
        offset: 160 * index,
        index,
    }), []);

    const renderFooter = useCallback(() => {
        if (!loading) return null;
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="small" color="#007AFF" />
            </View>
        );
    }, [loading]);

    const EmptyList = useCallback(() => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📰</Text>
            <Text style={styles.emptyText}>
                {search ? 'Không tìm thấy bài viết' : 'Chưa có bài viết'}
            </Text>
            <Text style={styles.emptySubtext}>
                {search ? 'Thử tìm kiếm từ khóa khác' : 'Kéo xuống để tải bài viết'}
            </Text>
        </View>
    ), [search]);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            <View style={styles.header}>
                <Text style={styles.largeTitle}>Tin tức</Text>
                <View style={styles.searchContainer}>
                    <Text style={styles.searchIcon}>🔍</Text>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Tìm kiếm"
                        placeholderTextColor="#8E8E93"
                        value={search}
                        onChangeText={setSearch}
                    />
                    {search ? (
                        <TouchableOpacity onPress={() => setSearch('')} style={styles.clearButton}>
                            <Text style={styles.clearText}>✕</Text>
                        </TouchableOpacity>
                    ) : null}
                </View>
            </View>

            <FlatList
                data={filteredArticles}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                getItemLayout={getItemLayout}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={renderFooter}
                ListEmptyComponent={EmptyList}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        tintColor="#007AFF"
                    />
                }
                contentContainerStyle={filteredArticles.length === 0 && styles.emptyListContent}
                removeClippedSubviews={true}
                maxToRenderPerBatch={10}
                updateCellsBatchingPeriod={50}
                initialNumToRender={10}
                windowSize={10}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F7',
    },
    header: {
        backgroundColor: '#FFFFFF',
        paddingTop: Platform.OS === 'ios' ? 60 : 20,
        paddingBottom: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 0,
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
        marginBottom: 12,
        letterSpacing: -0.5,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F2F2F7',
        borderRadius: 10,
        paddingHorizontal: 12,
        height: 36,
    },
    searchIcon: {
        fontSize: 16,
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 17,
        color: '#000000',
        paddingVertical: 0,
    },
    clearButton: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#C7C7CC',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    clearText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '600',
    },
    item: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 16,
        marginVertical: 6,
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    categoryBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
        marginBottom: 10,
    },
    categoryText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000000',
        marginBottom: 8,
        lineHeight: 24,
        letterSpacing: -0.3,
    },
    body: {
        fontSize: 15,
        color: '#3C3C43',
        lineHeight: 22,
        letterSpacing: -0.2,
        opacity: 0.8,
    },
    loaderContainer: {
        paddingVertical: 20,
        alignItems: 'center',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 60,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#000000',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 15,
        color: '#8E8E93',
    },
    emptyListContent: {
        flexGrow: 1,
    },
});
