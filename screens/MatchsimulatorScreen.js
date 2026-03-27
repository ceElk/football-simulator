import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useState } from "react";

export default function MatchsimulatorScreen({ match, onNavigate }) {
  const [matchData, setMatchData] = useState({
    home: match.homeTeam,
    away: match.awayTeam,
    scoreHome: 0,
    scoreAway: 0,
    status: "Prêt",
    minute: 0,
  });

  const [isRunning, setIsRunning] = useState(false);

  const startSimulation = () => {
    if (isRunning) return;

    setIsRunning(true);
    setMatchData((prev) => ({
      ...prev,
      status: "En cours",
      minute: 1,
      scoreHome: 0,
      scoreAway: 0,
    }));

    const intervalId = setInterval(() => {
      setMatchData((prev) => {
        if (prev.minute >= 90) {
          clearInterval(intervalId);
          setIsRunning(false);
          return { ...prev, status: "Terminé" };
        }

        const homeGoal = Math.random() < 0.05;
        const awayGoal = !homeGoal && Math.random() < 0.05;

        return {
          ...prev,
          minute: prev.minute + 1,
          scoreHome: prev.scoreHome + (homeGoal ? 1 : 0),
          scoreAway: prev.scoreAway + (awayGoal ? 1 : 0),
        };
      });
    }, 1000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity
        onPress={() => onNavigate("Home")}
        style={styles.backButton}
      >
        <Text style={styles.backText}>← Retour</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.status}>{matchData.status}</Text>
        <Text style={styles.teams}>
          {matchData.home} vs {matchData.away}
        </Text>
        <Text style={styles.score}>
          {matchData.scoreHome} : {matchData.scoreAway}
        </Text>
        <Text style={styles.minute}>{matchData.minute}'</Text>
        <Text style={styles.stadium}>{match.stadium}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={startSimulation}>
        <Text style={styles.buttonText}>
          {isRunning ? "Simulation en cours..." : "Lancer la simulation"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f0ff",
  },
  content: {
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  backButton: {
    marginBottom: 20,
  },
  backText: {
    color: "#7B2FBE",
    fontSize: 16,
  },
  card: {
    backgroundColor: "#7B2FBE",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
  },
  status: {
    color: "#ddd",
    fontSize: 14,
    marginBottom: 10,
  },
  teams: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
    textAlign: "center",
    marginBottom: 10,
  },
  score: {
    color: "white",
    fontWeight: "bold",
    fontSize: 48,
    marginVertical: 10,
  },
  minute: {
    color: "#ddd",
    fontSize: 16,
    marginBottom: 10,
  },
  stadium: {
    color: "#ddd",
    fontSize: 12,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#7B2FBE",
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
