import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function ProductDetailScreen() {
    return (
        <View>
            <Text> ProductDetailScreen</Text>
            <Text style={styles.textDT}>Trang chi tiết sản phẩm</Text>
        </View>
    )
}


const styles = StyleSheet.create({
    textDT: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'pink'
    }
})