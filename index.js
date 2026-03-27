/*import { registerRootComponent } from "expo";
import HomeScreen from "./screens/HomeScreen";
import MatchScreen from "./screens/MatchScreen";




si je fai sl nav en class avec app.js:

import { registerRootComponent } from "expo";
import App from "./App";

registerRootComponent(App);


/*
registerRootComponent(HomeScreen);*/
import { registerRootComponent } from "expo";
import { useState } from "react";
import HomeScreen from "./screens/HomeScreen";
import MatchScreen from "./screens/MatchScreen";
import MatchsimulatorScreen from "./screens/MatchsimulatorScreen";

function Root() {
  const [screen, setScreen] = useState("Home");
  const [selectedMatch, setSelectedMatch] = useState(null);

  const navigate = (screenName, match = null) => {
    setSelectedMatch(match);
    setScreen(screenName);
  };

  if (screen === "Home") {
    return <HomeScreen onNavigate={navigate} />;
  }
  if (screen === "Match") {
    return <MatchScreen onNavigate={navigate} />;
  }
  if (screen === "MatchSimulator") {
    return <MatchsimulatorScreen match={selectedMatch} onNavigate={navigate} />;
  }
}

registerRootComponent(Root);
