import { View, Text, Button, FlatList } from "react-native";
import { useState } from "react";
import { router } from "expo-router";

export default function Product() {
    const [products, setProducts] = useState(() => {
        const saved = localStorage.getItem("products");
        return saved ? JSON.parse(saved) : [];
    });

    const deleteProduct = (id: number) => {
        const updated = products.filter((p: any) => p.id !== id);
        setProducts(updated);
        localStorage.setItem("products", JSON.stringify(updated));
    };

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 18, marginBottom: 10 }}>Danh sách sản phẩm</Text>

            <Button title="Thêm sản phẩm" onPress={() => router.push("/baitonghop/add")} />

            <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }: any) => (
                    <View style={{ marginTop: 10, borderWidth: 1, padding: 10 }}>
                        <Text>Tên: {item.name}</Text>
                        <Text>Giá: {item.price}</Text>
                        <View style={{ flexDirection: "row", gap: 10, marginTop: 5 }}>
                            <Button title="Sửa" onPress={() => router.push({ pathname: "/baitonghop/edit", params: { id: item.id } })} />
                            <Button title="Xóa" onPress={() => deleteProduct(item.id)} />
                        </View>
                    </View>
                )}
            />
        </View>
    );
}
