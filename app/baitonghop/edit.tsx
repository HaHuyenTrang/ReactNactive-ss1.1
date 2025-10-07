import { View, Text, TextInput, Button } from "react-native";
import { useState } from "react";
import { useLocalSearchParams, router } from "expo-router";

export default function Edit() {
    const { id } = useLocalSearchParams();
    const saved = localStorage.getItem("products");
    const products = saved ? JSON.parse(saved) : [];

    const current = products.find((p: any) => p.id == id);

    const [name, setName] = useState(current?.name || "");
    const [price, setPrice] = useState(current?.price || "");

    const handleUpdate = () => {
        const updated = products.map((p: any) =>
            p.id == id ? { ...p, name, price } : p
        );
        localStorage.setItem("products", JSON.stringify(updated));
        alert("Cập nhật thành công!");
        router.push("/baitonghop/Product");
    };

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 18 }}>Sửa sản phẩm</Text>
            <TextInput
                value={name}
                onChangeText={setName}
                style={{ borderWidth: 1, marginVertical: 10, padding: 5 }}
            />
            <TextInput
                value={price}
                onChangeText={setPrice}
                style={{ borderWidth: 1, marginVertical: 10, padding: 5 }}
            />
            <Button title="Cập nhật" onPress={handleUpdate} />
        </View>
    );
}
