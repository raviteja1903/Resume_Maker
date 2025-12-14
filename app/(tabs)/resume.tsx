 
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";

export default function resume() {
  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        {/* <TouchableOpacity>
          
        </TouchableOpacity> */}

        <Text style={styles.headerTitle}>Resume Bulider</Text>

        <TouchableOpacity style={{ padding: 15 ,marginTop:30 }}>
          <Ionicons name="person-circle-outline" size={35} color="#fff"  />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* GRID SECTION */}
        <View style={styles.grid}>
          <Card icon={<Ionicons name="person" size={28} color="#5e55a6" />} title="Personal Details" />
          <Card icon={<Ionicons name="school" size={28} color="#5e55a6" />} title="Education" />
          <Card icon={<Ionicons name="briefcase" size={28} color="#5e55a6" />} title="Experience" />
          <Card icon={<Ionicons name="shield-checkmark" size={28} color="#5e55a6" />} title="Skills" />
          <Card icon={<FontAwesome5 name="flag" size={26} color="#5e55a6" />} title="Objective" />
          <Card icon={<Ionicons name="people" size={28} color="#5e55a6" />} title="Reference" />
        </View>

        {/* MORE SECTIONS */}
        <Text style={styles.sectionTitle}>More Sections</Text>

        <View style={styles.row}>
          <Card icon={<Ionicons name="folder" size={28} color="#8a8a8a" />} title="Projects" gray />
          <Card icon={<Ionicons name="add" size={32} color="#8a8a8a" />} title="Add More\nSections" gray />
        </View>

        {/* MANAGE SECTIONS */}
        <Text style={styles.sectionTitle}>Manage Sections</Text>

        <TouchableOpacity style={styles.manageCard}>
          <MaterialIcons name="swap-vert" size={26} color="#8a8a8a" />
          <Text style={styles.manageText}>Rearrange / Headings</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- CARD COMPONENT ---------------- */
const Card = ({ icon, title, gray = false }: any) => (
  <TouchableOpacity style={[styles.card, gray && styles.grayCard]}>
    {icon}
    <Text style={styles.cardText}>{title}</Text>
  </TouchableOpacity>
);

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },

  
  header: {
    height: 100,
    backgroundColor: "#5e55a6",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    // margin:6,
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
    padding:15,
    marginTop:30
  },

  /* CONTENT */
  content: {
    padding: 16,
    paddingBottom: 30,
  },

  /* GRID */
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  /* CARD */
  card: {
    width: "48%",
    height: 115,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,

    /* iOS shadow */
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,

    /* Android shadow */
    elevation: 4,
  },

  grayCard: {
    backgroundColor: "#fafafa",
    height: 100,
  },

  cardText: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    color: "#333333",
    lineHeight: 18,
  },

  /* SECTION TITLE */
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#e57373",
    marginVertical: 14,
  },

  /* MANAGE CARD */
  manageCard: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  manageText: {
    marginLeft: 14,
    fontSize: 15,
    fontWeight: "500",
    color: "#333333",
  },
});
