import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";

const teams = [
  { id: "1", name: "Real Madrid", logo: require("../assets/images/inter.jpg") },
  { id: "2", name: "FC Barcelona", logo: require("../assets/images/mil.jpg") },
  {
    id: "3",
    name: "Atletico Madrid",
    logo: require("../assets/images/foot.jpg"),
  },
  { id: "4", name: "PSG", logo: require("../assets/images/inter.jpg") },
  {
    id: "5",
    name: "FC Bayern Munich",
    logo: require("../assets/images/mil.jpg"),
  },
  { id: "6", name: "Juventus FC", logo: require("../assets/images/foot.jpg") },
  { id: "7", name: "Inter Milan", logo: require("../assets/images/inter.jpg") },
  { id: "8", name: "AC Milan", logo: require("../assets/images/mil.jpg") },
  { id: "9", name: "Juventus FC", logo: require("../assets/images/foot.jpg") },
  { id: "10", name: "Liverpool", logo: require("../assets/images/inter.jpg") },
  {
    id: "11",
    name: "Manchester United",
    logo: require("../assets/images/mil.jpg"),
  },
  {
    id: "12",
    name: "Manchester City",
    logo: require("../assets/images/foot.jpg"),
  },
  {
    id: "13",
    name: "Chelsea F.C.",
    logo: require("../assets/images/inter.jpg"),
  },
  { id: "14", name: "Arsenal", logo: require("../assets/images/mil.jpg") },
  {
    id: "15",
    name: "Tottenham Hotspur",
    logo: require("../assets/images/foot.jpg"),
  },
];

export default function MatchScreen({ onNavigate }) {
  // navigation a la place de onNavigate
  const selected = "Club";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select your favorite team</Text>

      <View style={styles.filterRow}>
        <TouchableOpacity style={styles.filterActive}>
          <Text style={styles.filterActiveText}>Club</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterInactive}>
          <Text style={styles.filterInactiveText}>National</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => onNavigate("Home")}
        //onPress={() =>navigation.navigate("HomeScreen")}
        style={{ padding: 15 }}
        //bouton retour vers page home
      >
        <Text style={{ fontSize: 16, color: "#7B2FBE" }}>← Retour</Text>
      </TouchableOpacity>

      <FlatList
        data={teams}
        keyExtractor={(item) => item.id}
        numColumns={3}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.teamCard}>
            <Image source={item.logo} style={styles.teamLogo} />
            <Text style={styles.teamName}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f0ff",
    paddingTop: 60,
    paddingHorizontal: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  filterRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
    backgroundColor: "white",
    borderRadius: 25,
    padding: 5,
    alignSelf: "center",
  },
  filterActive: {
    backgroundColor: "#7B2FBE",
    borderRadius: 20,
    paddingHorizontal: 30,
    paddingVertical: 8,
  },
  filterActiveText: {
    color: "white",
    fontWeight: "bold",
  },
  filterInactive: {
    paddingHorizontal: 30,
    paddingVertical: 8,
  },
  filterInactiveText: {
    color: "#999",
  },
  teamCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 15,
    margin: 5,
    padding: 15,
    alignItems: "center",
  },
  teamLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  teamName: {
    fontSize: 12,
    textAlign: "center",
    color: "#333",
  },
});
