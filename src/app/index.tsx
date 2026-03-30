import { Input } from "@/app/components/input";
import { Image, StyleSheet, Text, View } from "react-native";
export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={styles.title}>Programação Mobile.</Text>
      <Text style={styles.title}>Acesse sua conta.</Text>
      <View style={styles.form}>
        <Input placeholder="E-mail" />
        <Input placeholder="Senha" />
      </View>

      <Image
        source={require("//home/escola/Srf-3DS-Programacao-Mobile/src/app/assets/filters_quality(95)format(webp).webp")}
        style={styles.illustration}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FDFDFD",
    padding: 32,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
  },
  illustration: {
    width: "25%",
    height: 300,
  },
  subtitle: {
    fontSize: 18,
  },
  form: {
    marginTop: 30,
    gap: 24,
  },
});
