import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";
import { useState } from "react";
import FirstMatch from "../components/FirstMatch";

const filters = [
  { id: "1", label: "UCL" },
  { id: "2", label: "EPL" },
  { id: "3", label: "La Liga" },
  { id: "4", label: "Bundesliga" },
  { id: "5", label: "Serie A" },
];

const liveMatches = [
  {
    id: "1",
    league: "UEFA Champions League",
    matchday: "Matchday 1",
    homeTeam: "Real Madrid",
    homeLogo: require("../assets/images/inter.jpg"),
    awayTeam: "Arsenal",
    awayLogo: require("../assets/images/mil.jpg"),
    score: "3 : 1",
    minute: "85'",
    stadium: "Santiago Bernabéu, Real Madrid",
  },
  {
    id: "2",
    league: "UEFA Champions League",
    matchday: "Matchday 1",
    homeTeam: "BVB",
    homeLogo: require("../assets/images/foot.jpg"),
    awayTeam: "PSG",
    awayLogo: require("../assets/images/inter.jpg"),
    score: "1 : 0",
    minute: "67'",
    stadium: "Signal Iduna Park, Dortmund",
  },
];

const upcomingMatches = [
  {
    id: "1",
    homeTeam: "Inter Milan",
    homeLogo: require("../assets/images/inter.jpg"),
    awayTeam: "Chelsea F.C.",
    awayLogo: require("../assets/images/inter.jpg"),
    time: "08:30",
    date: "20 Aug",
    stadium: "San Siro Stadium, Inter Milan",
  },
  {
    id: "2",
    homeTeam: "Man City",
    homeLogo: require("../assets/images/foot.jpg"),
    awayTeam: "Atletico Madrid",
    awayLogo: require("../assets/images/foot.jpg"),
    time: "10:30",
    date: "20 Aug",
    stadium: "Riyadh Air Metropolitano, Atletico Madrid",
  },
  {
    id: "3",
    homeTeam: "Man United",
    homeLogo: require("../assets/images/mil.jpg"),
    awayTeam: "AC Milan",
    awayLogo: require("../assets/images/mil.jpg"),
    time: "08:30",
    date: "20 Aug",
    stadium: "San Siro Stadium, Inter Milan",
  },
];

export default function HomeScreen({ onNavigate }) {
  //navigation à la place de onNavigate
  const [selected, setSelected] = useState("UCL");

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterBar}
      >
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter.id}
            onPress={() => setSelected(filter.label)} //onPress={() =>navigation.navigate("Match")};
            //element courant et son label cf le tableau plus haut
            style={[
              styles.filterButton,
              selected === filter.label && styles.filterButtonActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                selected === filter.label && styles.filterTextActive,
              ]}
            >
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Live matches</Text>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={liveMatches}
        keyExtractor={(item) => item.id}
        style={{ flexGrow: 0 }}
        renderItem={({ item }) => (
          <View style={styles.liveCard}>
            <Text style={styles.liveLeague}>{item.league}</Text>
            <Text style={styles.liveMatchday}>{item.matchday}</Text>
            <View style={styles.liveScoreRow}>
              <View style={styles.liveTeamContainer}>
                <Image source={item.homeLogo} style={styles.liveLogo} />
                <Text style={styles.liveTeam}>{item.homeTeam}</Text>
              </View>
              <Text style={styles.liveScore}>{item.score}</Text>
              <View style={styles.liveTeamContainer}>
                <Image source={item.awayLogo} style={styles.liveLogo} />
                <Text style={styles.liveTeam}>{item.awayTeam}</Text>
              </View>
            </View>
            <Text style={styles.liveMinute}>{item.minute}</Text>
            <Text style={styles.liveStadium}>{item.stadium}</Text>
          </View>
        )}
      />

      <View style={styles.upcomingHeader}>
        <Text style={styles.sectionTitle}>Upcoming matches</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>
      {/* appel du component FirstMatch (bloc de code qui affiche les match*/}
      <FirstMatch upcomingMatches={upcomingMatches} onNavigate={onNavigate} />

      <View style={styles.navbar}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIconActive}>⌂</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>♡</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => onNavigate("Match")}
          //onPress={() =>navigation.navigate("MatchScreen")}
        >
          <Text style={styles.navIcon}>＋</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>▶</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>◯</Text>
        </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f0ff",
    paddingTop: 60,
  },
  filterBar: {
    paddingHorizontal: 15,
    marginVertical: 10,
    flexGrow: 0,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 10,
    backgroundColor: "white",
  },
  filterButtonActive: {
    backgroundColor: "#7B2FBE",
    borderColor: "#7B2FBE",
  },
  filterText: {
    fontSize: 14,
    color: "#333",
  },
  filterTextActive: {
    color: "white",
    fontWeight: "bold",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    paddingHorizontal: 15,
    marginTop: 20,
    marginBottom: 10,
  },
  liveCard: {
    backgroundColor: "#7B2FBE",
    borderRadius: 15,
    padding: 20,
    marginLeft: 15,
    width: 280,
    alignSelf: "flex-start",
  },
  liveLeague: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  liveMatchday: {
    color: "#ddd",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 15,
  },
  liveScoreRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
  },
  liveTeamContainer: {
    alignItems: "center",
  },
  liveLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 5,
  },
  liveTeam: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
  liveScore: {
    color: "white",
    fontWeight: "bold",
    fontSize: 28,
  },
  liveMinute: {
    color: "#ddd",
    textAlign: "center",
    fontSize: 12,
  },
  liveStadium: {
    color: "#ddd",
    textAlign: "center",
    fontSize: 11,
    marginTop: 10,
  },
  upcomingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    marginTop: 20,
    marginBottom: 10,
  },
  seeAll: {
    color: "#7B2FBE",
    fontSize: 14,
  },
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
  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "white",
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    marginBottom: 20,
  },
  navItem: {
    alignItems: "center",
    padding: 5,
  },
  navIcon: {
    fontSize: 24,
    color: "#999",
  },
  navIconActive: {
    fontSize: 24,
    color: "#7B2FBE",
  },
});
