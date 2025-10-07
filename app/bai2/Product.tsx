import { Stack } from 'expo-router'
import React from 'react'
import { Button, StyleSheet, Text, View } from 'react-native'

export default function Product() {
    return (
        <View style={styles.container}>
            <view style={styles.HD}>
                <Text>Danh Sách sản phẩm</Text><Button title='Thêm'></Button>
            </view>
            <Text style={styles.center}> Chưa có sản phẩm nào!!</Text>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,

    },
    HD: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: 'aqua',
        alignItems: 'center',
        height: 50,
        fontWeight: 'bold',
        fontSize: 18
    },
    center: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        fontSize: 18
    }
})