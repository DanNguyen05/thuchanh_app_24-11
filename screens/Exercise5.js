import React, { useState, useRef } from 'react';
import { View, FlatList, Image, TouchableOpacity, Modal, StyleSheet, Dimensions, Text } from 'react-native';

const images = Array.from({ length: 15 }, (_, i) => ({
    id: i.toString(),
    uri: `https://picsum.photos/200/300?random=${i}`,
}));

const { width, height } = Dimensions.get('window');

export default function Exercise5() {
    const [selectedImageIndex, setSelectedImageIndex] = useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0); // Theo dõi ảnh hiện tại
    const flatListRef = useRef(null); // Tham chiếu đến FlatList để điều khiển

    // Hàm chuyển sang ảnh trước
    const goPrevious = () => {
        if (currentImageIndex > 0) {
            const newIndex = currentImageIndex - 1;
            setCurrentImageIndex(newIndex);
            flatListRef.current?.scrollToIndex({ index: newIndex, animated: true });
        }
    };

    // Hàm chuyển sang ảnh tiếp theo
    const goNext = () => {
        if (currentImageIndex < images.length - 1) {
            const newIndex = currentImageIndex + 1;
            setCurrentImageIndex(newIndex);
            flatListRef.current?.scrollToIndex({ index: newIndex, animated: true });
        }
    };

    // Khi mở modal, set currentImageIndex bằng selectedImageIndex
    const openModal = (index) => {
        setSelectedImageIndex(index);
        setCurrentImageIndex(index);
    };

    // Khi đóng modal
    const closeModal = () => {
        setSelectedImageIndex(null);
    };

    const renderItem = ({ item, index }) => (
        <TouchableOpacity onPress={() => openModal(index)}>
            <Image source={{ uri: item.uri }} style={styles.thumbnail} />
        </TouchableOpacity>
    );

    const renderFullScreen = ({ item }) => (
        <View style={styles.fullScreenContainer}>
            <Image source={{ uri: item.uri }} style={styles.fullScreenImage} resizeMode="contain" />
        </View>
    );

    // Callback khi FlatList scroll (optional: để cập nhật currentImageIndex khi swipe)
    const onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setCurrentImageIndex(viewableItems[0].index || 0);
        }
    }).current;

    const viewabilityConfig = useRef({
        itemVisiblePercentThreshold: 50
    }).current;

    return (
        <View style={styles.container}>
            <FlatList
                data={images}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                numColumns={3}
            />

            <Modal visible={selectedImageIndex !== null} transparent={true}>
                <View style={styles.modalContainer}>
                    {/* Nút Close */}
                    <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
                        <Text style={styles.closeText}>Close</Text>
                    </TouchableOpacity>

                    {/* Hiển thị số thứ tự ảnh */}
                    <View style={styles.counterContainer}>
                        <Text style={styles.counterText}>
                            {currentImageIndex + 1} / {images.length}
                        </Text>
                    </View>

                    {selectedImageIndex !== null && (
                        <>
                            <FlatList
                                ref={flatListRef}  // Tham chiếu để điều khiển
                                data={images}
                                renderItem={renderFullScreen}
                                horizontal
                                pagingEnabled
                                initialScrollIndex={selectedImageIndex}
                                getItemLayout={(data, index) => (
                                    { length: width, offset: width * index, index }
                                )}
                                keyExtractor={item => item.id}
                                onViewableItemsChanged={onViewableItemsChanged}
                                viewabilityConfig={viewabilityConfig}
                                showsHorizontalScrollIndicator={false}
                            />

                            {/* Nút Previous (←) */}
                            {currentImageIndex > 0 && (
                                <TouchableOpacity style={styles.leftButton} onPress={goPrevious}>
                                    <Text style={styles.arrowText}>‹</Text>
                                </TouchableOpacity>
                            )}

                            {/* Nút Next (→) */}
                            {currentImageIndex < images.length - 1 && (
                                <TouchableOpacity style={styles.rightButton} onPress={goNext}>
                                    <Text style={styles.arrowText}>›</Text>
                                </TouchableOpacity>
                            )}
                        </>
                    )}
                </View>
            </Modal>
        </View>
    );
}



const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    thumbnail: {
        width: width / 3,
        height: width / 3,
        margin: 1,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: 'black',
    },
    fullScreenContainer: {
        width: width,
        height: height,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fullScreenImage: {
        width: '100%',
        height: '80%',
    },
    closeButton: {
        position: 'absolute',
        top: 40,
        right: 20,
        zIndex: 1,
        padding: 10,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        borderRadius: 20,
    },
    closeText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    // ========== NÚT ĐIỀU KHIỂN ==========
    leftButton: {
        position: 'absolute',
        left: 20,
        top: '50%',
        transform: [{ translateY: -25 }],
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
    rightButton: {
        position: 'absolute',
        right: 20,
        top: '50%',
        transform: [{ translateY: -25 }],
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
    arrowText: {
        fontSize: 40,
        color: 'white',
        fontWeight: 'bold',
    },
    // ========== HIỂN THỊ SỐ THỨ TỰ ẢNH ==========
    counterContainer: {
        position: 'absolute',
        top: 40,
        left: '50%',
        transform: [{ translateX: -50 }],
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        zIndex: 1,
    },
    counterText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
