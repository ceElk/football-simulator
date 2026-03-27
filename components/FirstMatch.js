import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function FirstMatch({ upcomingMatches, onNavigate }) {
  return (
    <FlatList
      data={upcomingMatches}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={() => onNavigate("MatchSimulator", item)}>
          <View style={styles.upcomingCard}>
            <View style={styles.upcomingRow}>
              <View style={styles.teamContainer}>
                <Text style={styles.upcomingTeam}>{item.homeTeam}</Text>
                <Image source={item.homeLogo} style={styles.logo} />
              </View>
              <View style={styles.upcomingTime}>
                <Text style={styles.upcomingTimeText}>{item.time}</Text>
                <Text style={styles.upcomingDate}>{item.date}</Text>
              </View>
              <View
                style={[styles.teamContainer, { justifyContent: "flex-end" }]}
              >
                <Image source={item.awayLogo} style={styles.logo} />
                <Text style={styles.upcomingTeam}>{item.awayTeam}</Text>
              </View>
            </View>
            <Text style={styles.upcomingStadium}>{item.stadium}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  upcomingCard: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 10,
  },
  upcomingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  teamContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  logo: {
    width: 30,
    height: 30,
    marginHorizontal: 8,
    borderRadius: 15,
  },
  upcomingTeam: {
    fontWeight: "bold",
    fontSize: 14,
  },
  upcomingTime: {
    alignItems: "center",
    flex: 1,
  },
  upcomingTimeText: {
    fontWeight: "bold",
    fontSize: 16,
  },
  upcomingDate: {
    color: "#999",
    fontSize: 12,
  },
  upcomingStadium: {
    color: "#999",
    fontSize: 12,
    textAlign: "center",
  },
});
