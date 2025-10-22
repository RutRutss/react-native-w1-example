import { View, Image, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView>
      <ScrollView>
        {/* โปรไฟล์ */}
        <View style={{ flexDirection: "row" }}>
          <Image
            source={require("./assets/ig_logo.jpg")}
            style={{ width: 100, height: 100, borderRadius: 50, margin: 20 }}
          />
          <View style={{ gap: 10, justifyContent: "center" }}>
            <Text style={{ fontSize: 20 }}>Intocomputerlab</Text>
            <Text style={{ fontSize: 14 }}>
              <Text style={{ fontWeight: "bold" }}>192</Text> posts
              <Text style={{ fontWeight: "bold" }}> 2684</Text> followers
              <Text style={{ fontWeight: "bold" }}> 94</Text> following
            </Text>
            <Text>แผนกคอมพิวเตอร์ อี.เทค</Text>
            <Text>#WeAreComputer</Text>
          </View>
        </View>

        {/* ไฮไลท์ */}
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={{ margin: 10 }}>
            <Image
              source={require("./assets/h1.jpg")}
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                borderWidth: 3,
                borderColor: "lightgray",
              }}
            />
            <Text style={{ textAlign: "center" }}>ไฮไลท์</Text>
          </View>

          <View style={{ margin: 10 }}>
            <Image
              source={require("./assets/h2.jpg")}
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                borderWidth: 3,
                borderColor: "lightgray",
              }}
            />
            <Text style={{ textAlign: "center" }}>ครูคอม</Text>
          </View>

          <View style={{ margin: 10 }}>
            <Image
              source={require("./assets/h3.jpg")}
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                borderWidth: 3,
                borderColor: "lightgray",
              }}
            />
            <Text style={{ textAlign: "center" }}>Template</Text>
          </View>

          <View style={{ margin: 10 }}>
            <Image
              source={require("./assets/h4.jpg")}
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                borderWidth: 3,
                borderColor: "lightgray",
              }}
            />
            <Text style={{ textAlign: "center" }}>E-TECH</Text>
          </View>

          <View style={{ margin: 10 }}>
            <Image
              source={require("./assets/h5.jpg")}
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                borderWidth: 3,
                borderColor: "lightgray",
              }}
            />
            <Text style={{ textAlign: "center" }}>สัมภาษณ์</Text>
          </View>

          <View style={{ margin: 10 }}>
            <Image
              source={require("./assets/h6.jpg")}
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                borderWidth: 3,
                borderColor: "lightgray",
              }}
            />
            <Text style={{ textAlign: "center" }}>เด็กคอม</Text>
          </View>
        </ScrollView>

        <View
          style={{
            flexDirection: "row",
            gap: 5,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Image
            source={require("./assets/p1.png")}
            style={{ width: "32%", height: 200 }}
          />
          <Image
            source={require("./assets/p2.png")}
            style={{ width: "32%", height: 200 }}
          />
          <Image
            source={require("./assets/p3.png")}
            style={{ width: "32%", height: 200 }}
          />
          <Image
            source={require("./assets/p4.png")}
            style={{ width: "32%", height: 200 }}
          />
          <Image
            source={require("./assets/p5.png")}
            style={{ width: "32%", height: 200 }}
          />
          <Image
            source={require("./assets/p6.png")}
            style={{ width: "32%", height: 200 }}
          />
          <Image
            source={require("./assets/p7.png")}
            style={{ width: "32%", height: 200 }}
          />
          <Image
            source={require("./assets/p8.png")}
            style={{ width: "32%", height: 200 }}
          />
          <Image
            source={require("./assets/p9.png")}
            style={{ width: "32%", height: 200 }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
