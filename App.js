import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import MataKuliahScreen from "./screens/MataKuliahScreen";
import PertemuanScreen from "./screens/PertemuanScreen";
import JadwalScreen from "./screens/JadwalScreen";

export default function App() {
  const [halaman, setHalaman] = useState("menu");

  const kembaliKeMenu = () => setHalaman("menu");

  return (
    <SafeAreaView style={styles.container}>

      {halaman === "menu" && (
        <>
          <Text style={styles.judul}>📚 Sistem Jadwal Kuliah</Text>

          <View style={styles.tombol}>
            <Button
              title="Ringkasan Mata Kuliah"
              onPress={() => setHalaman("mataKuliah")}
            />
          </View>

          <View style={styles.tombol}>
            <Button
              title="Daftar Pertemuan"
              onPress={() => setHalaman("pertemuan")}
            />
          </View>

          <View style={styles.tombol}>
            <Button
              title="Jadwal Kuliah"
              onPress={() => setHalaman("jadwal")}
            />
          </View>
        </>
      )}

      {halaman === "mataKuliah" && (
        <MataKuliahScreen kembali={kembaliKeMenu} />
      )}

      {halaman === "pertemuan" && (
        <PertemuanScreen kembali={kembaliKeMenu} />
      )}

      {halaman === "jadwal" && (
        <JadwalScreen kembali={kembaliKeMenu} />
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  judul: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
  },

  tombol: {
    marginBottom: 15,
  },
});