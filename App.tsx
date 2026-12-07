import { StatusBar } from "expo-status-bar";
import { Alert, Platform, ScrollView, StyleSheet, Text } from "react-native";
import UserProfileCard from "./components/UserProfileCard";

// Alert.alert não funciona no navegador; no web usamos o alert do próprio browser
const showMessage = (title: string, message: string) => {
  if (Platform.OS === "web") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};

export default function App() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar style="light" />

      <Text style={styles.title}>Equipe</Text>

      {/* Variação 1: todas as props, status online e ação no botão */}
      <UserProfileCard
        name="Marina Costa"
        role="Product Designer"
        avatarUrl="https://i.pravatar.cc/300?img=47"
        bio="Designer de produto há 8 anos, com foco em sistemas de design e acessibilidade."
        status="online"
        onPressFollow={() => showMessage("Seguindo", "Você agora segue Marina Costa.")}
      />

      {/* Variação 2: só as obrigatórias e o status — sem bio e sem botão */}
      <UserProfileCard
        name="Rafael Andrade"
        role="Desenvolvedor Back-end"
        avatarUrl="https://i.pravatar.cc/300?img=12"
        status="offline"
      />

      {/* Variação 3: obrigatórias e bio, sem status — a bolinha não aparece */}
      <UserProfileCard
        name="Juliana Reis"
        role="Analista de Dados"
        avatarUrl="https://i.pravatar.cc/300?img=32"
        bio="Trabalha com modelagem preditiva e visualização de dados no setor de varejo."
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  content: {
    padding: 20,
    paddingTop: 60,
    gap: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#f8fafc",
    marginBottom: 8,
  },
});
