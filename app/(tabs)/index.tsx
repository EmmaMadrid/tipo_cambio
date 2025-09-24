import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function BanxicoScreen() {
  const [tipoCambio, setTipoCambio] = useState<string | null>(null);


  useEffect(() => {
    const fetchBanxico = async () => {
      try {
        const res = await fetch(
          "https://www.banxico.org.mx/SieAPIRest/service/v1/series/SF43718/datos/oportuno", 
          {
            headers: {
              "Bmx-Token": "64fb85aaaebe79afe0ced2db7e613be1effde1a1fb86e03b055346272d0c7c50"
            }
          }
        );
        const data = await res.json();
        const serie = data.bmx.series[0].datos[0];
        setTipoCambio(serie.dato);
      } catch (err) {
        console.error(err);
      }
    };

    fetchBanxico();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tipo de cambio FIX (Banxico)</Text>
      <Text style={styles.value}>
        {tipoCambio ? `$ ${tipoCambio} MXN/USD` : "Cargando..."}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 18, fontWeight: "bold" },
  value: { fontSize: 22, marginTop: 10, color: "green" }
});
