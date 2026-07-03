import React from "react";
import {
    View,
    Text,
    SectionList,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

import { jadwal } from "../data/jadwal.js";

export default function JadwalScreen({ kembali }) {
    console.log("JADWAL:", jadwal);
    return (
        <View style={styles.container}>
            <Text style={styles.title}>🗓 Jadwal Kuliah</Text>

            <SectionList
                sections={jadwal}
                keyExtractor={(item, index) => item + index}
                renderSectionHeader={({ section }) => (
                    <Text style={styles.header}>{section.title}</Text>
                )}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text>{item}</Text>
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

    header: {
        fontSize: 20,
        fontWeight: "bold",
        backgroundColor: "#1565C0",
        color: "white",
        padding: 10,
        borderRadius: 8,
        marginTop: 15,
    },

    card: {
        backgroundColor: "white",
        padding: 12,
        marginVertical: 5,
        borderRadius: 8,
        elevation: 3,
    },

    button: {
        backgroundColor: "#1565C0",
        padding: 14,
        borderRadius: 10,
        marginTop: 20,
    },

    buttonText: {
        color: "white",
        textAlign: "center",
        fontSize: 18,
        fontWeight: "bold",
    },
});
