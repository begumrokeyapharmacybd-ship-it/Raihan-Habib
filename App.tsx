import React, { useState } from "react";
import { Linking, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View, useColorScheme, Platform, StatusBar } from "react-native";
import { data } from "./data";

const TABS = ["Home", "Videos", "Career", "Education", "Interests", "Contact"] as const;
type Tab = (typeof TABS)[number];

function open(url: string) {
  if (url.startsWith("https://")) Linking.openURL(url);
}

export default function App() {
  const dark = useColorScheme() === "dark";
  const c = dark
    ? { bg: "#0c1118", card: "#151c27", ink: "#e8ecf3", mut: "#9aa5b8", navy: "#8fb4e8", line: "#263042" }
    : { bg: "#f7f8fb", card: "#ffffff", ink: "#1c2230", mut: "#5b6475", navy: "#0f2a4a", line: "#e3e7ee" };
  const [tab, setTab] = useState<Tab>("Home");

  const Card = ({ children }: { children: React.ReactNode }) => (
    <View style={[s.card, { backgroundColor: c.card, borderColor: c.line }]}>{children}</View>
  );
  const H = ({ t }: { t: string }) => <Text style={[s.h2, { color: c.navy }]}>{t}</Text>;
  const Btn = ({ t, url, bg }: { t: string; url: string; bg: string }) => (
    <Pressable onPress={() => open(url)} style={[s.btn, { backgroundColor: bg }]}>
      <Text style={s.btnT}>{t}</Text>
    </Pressable>
  );

  const initials = data.name.split(" ").map((w) => w[0]).join("").slice(0, 2);

  return (
    <SafeAreaView style={[s.root, { backgroundColor: c.bg, paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0 }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {tab === "Home" && (
          <>
            <View style={s.hero}>
              <View style={s.av}><Text style={s.avT}>{initials}</Text></View>
              <Text style={s.name}>{data.name}</Text>
              <Text style={s.tag}>{data.tagline}</Text>
              <Text style={s.intro}>{data.intro}</Text>
            </View>
            <View style={s.pad}>
              <View style={[s.panel, { backgroundColor: "#d71e14" }]}>
                <Text style={s.panelT}>YouTube Channel</Text>
                <Text style={s.panelP}>Watch my videos and subscribe.</Text>
                <Pressable onPress={() => open(data.youtube)} style={s.white}><Text style={s.whiteT}>Subscribe / Visit Channel</Text></Pressable>
              </View>
              <View style={[s.panel, { backgroundColor: "#1877f2" }]}>
                <Text style={s.panelT}>Facebook Profile</Text>
                <Text style={s.panelP}>Follow for updates and posts.</Text>
                <Pressable onPress={() => open(data.facebook)} style={s.white}><Text style={s.whiteT}>Visit Facebook Profile</Text></Pressable>
              </View>
              <H t="About Me" />
              <Text style={[s.p, { color: c.ink }]}>{data.about}</Text>
            </View>
          </>
        )}
        {tab === "Videos" && (
          <View style={s.pad}>
            <H t="YouTube Videos" />
            {data.videos.length === 0 && <Text style={[s.p, { color: c.mut }]}>Featured videos will appear here once added in data.ts.</Text>}
            {data.videos.map((v) => (
              <Pressable key={v.id} onPress={() => open("https://www.youtube.com/watch?v=" + v.id)}>
                <Card><Text style={[s.b, { color: c.navy }]}>▶ {v.title}</Text></Card>
              </Pressable>
            ))}
            <Btn t="Open full YouTube channel" url={data.youtube} bg="#d71e14" />
            <Btn t="Open Facebook profile" url={data.facebook} bg="#1877f2" />
          </View>
        )}
        {tab === "Career" && (
          <View style={s.pad}>
            <H t="Professional Career" />
            {data.jobs.map((j) => (
              <Card key={j.role}>
                <Text style={[s.b, { color: c.navy }]}>{j.role}</Text>
                <Text style={{ color: c.ink }}>{j.company}</Text>
                <Text style={{ color: c.mut }}>{j.when}</Text>
              </Card>
            ))}
            <H t="Areas of Expertise" />
            <View style={s.chips}>{data.skills.map((k) => <Text key={k} style={[s.chip, { color: c.ink, borderColor: c.line, backgroundColor: c.card }]}>{k}</Text>)}</View>
            <Text style={[s.p, { color: c.mut, marginTop: 12 }]}>{data.knowledge}</Text>
          </View>
        )}
        {tab === "Education" && (
          <View style={s.pad}>
            <H t="Education" />
            {data.education.map((e) => (
              <Card key={e.degree}>
                <Text style={[s.b, { color: c.navy }]}>{e.degree}</Text>
                <Text style={{ color: c.mut }}>{e.school}</Text>
              </Card>
            ))}
          </View>
        )}
        {tab === "Interests" && (
          <View style={s.pad}>
            <H t="Interests & Lifestyle" />
            <View style={s.chips}>{data.interests.map((k) => <Text key={k} style={[s.chip, { color: c.ink, borderColor: c.line, backgroundColor: c.card }]}>{k}</Text>)}</View>
          </View>
        )}
        {tab === "Contact" && (
          <View style={s.pad}>
            <H t="Contact" />
            {data.email !== "" && <Btn t={"Email: " + data.email} url={"mailto:" + data.email} bg="#0f2a4a" />}
            <Btn t="Facebook" url={data.facebook} bg="#1877f2" />
            <Btn t="YouTube" url={data.youtube} bg="#d71e14" />
            {data.linkedin !== "" && <Btn t="LinkedIn" url={data.linkedin} bg="#0a66c2" />}
          </View>
        )}
      </ScrollView>
      <View style={[s.bar, { backgroundColor: c.card, borderColor: c.line }]}>
        {TABS.map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={s.tabBtn}>
            <Text style={{ color: tab === t ? "#c8963e" : c.mut, fontWeight: tab === t ? "700" : "400", fontSize: 11 }}>{t}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  hero: { backgroundColor: "#0f2a4a", padding: 28, alignItems: "center" },
  av: { width: 96, height: 96, borderRadius: 48, backgroundColor: "#c8963e", alignItems: "center", justifyContent: "center", marginBottom: 12 },
  avT: { color: "#fff", fontSize: 34, fontWeight: "700" },
  name: { color: "#fff", fontSize: 28, fontWeight: "700" },
  tag: { color: "#e9c98d", marginTop: 4, textAlign: "center" },
  intro: { color: "#dbe4f0", marginTop: 12, textAlign: "center", lineHeight: 22 },
  pad: { padding: 16 },
  panel: { borderRadius: 16, padding: 20, marginBottom: 14 },
  panelT: { color: "#fff", fontSize: 20, fontWeight: "700" },
  panelP: { color: "#fff", marginVertical: 6, opacity: 0.9 },
  white: { backgroundColor: "#fff", borderRadius: 24, paddingVertical: 10, paddingHorizontal: 18, alignSelf: "flex-start", marginTop: 6 },
  whiteT: { fontWeight: "700", color: "#111" },
  h2: { fontSize: 22, fontWeight: "700", marginTop: 8, marginBottom: 10 },
  p: { fontSize: 15, lineHeight: 23 },
  b: { fontSize: 16, fontWeight: "700", marginBottom: 2 },
  card: { borderWidth: 1, borderRadius: 14, padding: 16, marginBottom: 12 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { borderWidth: 1, borderRadius: 18, paddingVertical: 6, paddingHorizontal: 12, fontSize: 13, overflow: "hidden" },
  btn: { borderRadius: 26, padding: 14, marginBottom: 10, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "700" },
  bar: { flexDirection: "row", borderTopWidth: 1 },
  tabBtn: { flex: 1, paddingVertical: 14, alignItems: "center" },
});
