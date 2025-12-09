import React, { useState, useEffect } from "react";
import { View, Text } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import styles from "./styles";

const connectedMap = {
  none: "Disconnected",
  unknown: "Disconnected",
  wifi: "Connected",
  cell: "Connected",
  mobile: "Connected",
};

export default function NetworkStatus() {
  const [connected, setConnected] = useState("");

  useEffect(() => {
    function onNetworkChange(state) {

      setConnected(connectedMap[state.type] || "Disconnected");
    }

    const unsubscribe = NetInfo.addEventListener(onNetworkChange);

    NetInfo.fetch().then(onNetworkChange);

    return () => {
      unsubscribe();
    };
  }, []);

  if (connected === "" || connected === "Connected") {
    return null;
  }

  return (
    <View style={styles.networkContainer}>
      <Text style={styles.networkText}>
        No network connection detected. Star Wars data may not be available.
      </Text>
    </View>
  );
}