import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View
      // style={{
      //   flex: 1,
      //   justifyContent: "center",
      //   alignItems: "center",
      // }}
      style={styles.container}
    >
      <Text style={styles.title}>You are Hacked</Text>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "Red",
    fontSize:50
  },

})