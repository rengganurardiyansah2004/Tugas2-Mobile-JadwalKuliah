import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { mataKuliah } from "../data/mataKuliah";

export default function MataKuliahScreen({ kembali }) {

    const COLORS = {
        primary: "#1565C0",
        background: "#F5F7FA",
        card: "#FFFFFF",
        text: "#1F2937",
        subtitle: "#6B7280",
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: COLORS.background }]}>

            <Text style={[styles.title, { color: COLORS.primary }]}>
                📚 Ringkasan Mata Kuliah
            </Text>

            {mataKuliah.map((item) => (
                <View key={item.id} style={[styles.card, { backgroundColor: COLORS.card }]}>

                    <Text style={[styles.nama, { color: COLORS.primary }]}>
                        {item.nama}
                    </Text>

                    <Text style={styles.info}>Kode: {item.kode}</Text>
                    <Text style={styles.info}>SKS: {item.sks}</Text>
                    <Text style={styles.info}>Dosen: {item.dosen}</Text>

                </View>
            ))}

            {/* BUTTON KEMBALI */}
            <TouchableOpacity style={styles.button} onPress={kembali}>
                <Text style={styles.buttonText}>⬅ Kembali</Text>
            </TouchableOpacity>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 15 },

    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20
    },

    card: {
        padding: 15,
        borderRadius: 12,
        marginBottom: 12,
        elevation: 3,
    },

    nama: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 8
    },

    info: {
        fontSize: 14,
        marginBottom: 3
    },

    button: {
        backgroundColor: "#1565C0",
        padding: 14,
        borderRadius: 10,
        marginTop: 10,
        marginBottom: 30,
        alignItems: "center"
    },

    buttonText: {
        color: "white",
        fontWeight: "bold"
    }
});