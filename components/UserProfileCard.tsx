import { Image, Pressable, StyleSheet, Text, View } from "react-native";

// Contrato de props: o que o componente pai pode (ou deve) enviar
interface UserProfileCardProps {
  name: string;
  role: string;
  avatarUrl: string;
  bio?: string;
  status?: "online" | "offline";
  onPressFollow?: () => void;
}

export default function UserProfileCard({
  name,
  role,
  avatarUrl,
  // Valor padrão: entra em ação quando o pai não envia a bio
  bio = "Este usuário não possui biografia.",
  status,
  onPressFollow,
}: UserProfileCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.avatarWrapper}>
        <Image source={{ uri: avatarUrl }} style={styles.avatar} />

        {/* Curto-circuito: sem a prop status, a bolinha nem é criada */}
        {status && (
          <View
            style={[
              styles.statusDot,
              // Ternário: verde para online, cinza para offline
              status === "online" ? styles.statusOnline : styles.statusOffline,
            ]}
          />
        )}
      </View>

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.role}>{role}</Text>
      <Text style={styles.bio}>{bio}</Text>

      {/* O botão só existe quando o pai envia uma ação para ele */}
      {onPressFollow && (
        <Pressable
          onPress={onPressFollow}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Seguir</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#334155",
    padding: 24,
    alignItems: "center",
    gap: 6,
  },
  avatarWrapper: {
    marginBottom: 10,
  },
  avatar: {
    // Largura e altura explícitas: imagem remota não aparece sem elas
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#334155",
  },
  statusDot: {
    // Único absolute do projeto: a bolinha precisa sobrepor o canto do avatar
    position: "absolute",
    bottom: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    // A borda na cor do card "recorta" a bolinha e destaca ela da foto
    borderWidth: 3,
    borderColor: "#1e293b",
  },
  statusOnline: {
    backgroundColor: "#4ade80",
  },
  statusOffline: {
    backgroundColor: "#94a3b8",
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#f8fafc",
  },
  role: {
    fontSize: 14,
    color: "#60a5fa",
  },
  bio: {
    fontSize: 13,
    lineHeight: 19,
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 6,
  },
  button: {
    backgroundColor: "#2563eb",
    borderRadius: 999,
    paddingVertical: 11,
    paddingHorizontal: 36,
    marginTop: 16,
  },
  buttonPressed: {
    backgroundColor: "#1d4ed8",
  },
  buttonText: {
    color: "#f8fafc",
    fontWeight: "bold",
  },
});
