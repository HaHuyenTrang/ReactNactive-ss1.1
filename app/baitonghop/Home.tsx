import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Trang chủ</Text>
            <Button title="Xem sản phẩm" onPress={() => router.push('/baitonghop/Product')} />
            <Button title="Tài khoản" onPress={() => router.push('/baitonghop/Acc')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
});
