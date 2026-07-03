import React from "react";
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

import { pertemuan } from "../data/pertemuan.js";

export default function PertemuanScreen({ kembali }) {
    console.log("PERTEMUAN:", pertemuan);
    return (
        <View style={styles.container}>
            <Text style={styles.title}>📖 Daftar Pertemuan</Text>

            <FlatList
                data={pertemuan}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.minggu}>{item.minggu}</Text>
                        <Text>{item.materi}</Text>
                    </View>
                )}
            />

            <TouchableOpacity style={styles.button} onPress={kembali}>
                <Text style={styles.buttonText}>⬅ Kembali</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        backgroundColor: "#F5F7FA",
    },

    title: {
        fontSize: 25,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
        color: "#1565C0",
    },

    card: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 12,
        elevation: 4,
    },

    minggu: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#0D47A1",
    },

    button: {
        backgroundColor: "#1565C0",
        padding: 14,
        borderRadius: 10,
        marginTop: 10,
    },

    buttonText: {
        color: "white",
        textAlign: "center",
        fontSize: 18,
        fontWeight: "bold",
    },
});
