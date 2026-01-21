import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
} from "@react-pdf/renderer";

const medicineMaster = {
  augmentin: {
    brand: "Tab Augmentin 625 - (10)",
    dosage: "1-0-1 × 5 days",
  },
  zerodol: {
    brand: "Tab Zerodol-P - (10)",
    dosage: "1-0-1 × 5 days",
  },
  aciloc: {
    brand: "Tab Aciloc-RD - (10)",
    dosage: "1-0-1 × 5 days",
  },
  periogaurd: {
    brand: "Periogaurd Mouth Wash",
    dosage:
      "Rinse with 15–20 ml (50% diluted with equal part water) for 30–60 seconds, twice daily after brushing. Do not eat or drink for 30 minutes after use.",
    type: "mouthwash",
  },
  nervijenP: {
    brand: "Tab Nervijen P - (10)",
    dosage: "1-0-1 × 5 days",
  },
  mazetol: {
    brand: "Tab Mazetol 200 - (10)",
    dosage: "1-0-1 × 5 days",
  },
  nervijenNP: {
    brand: "Tab Nervijen NP - (10)",
    dosage: "1-0-1 × 5 days",
  },
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 124,
    paddingHorizontal: 40,
    fontSize: 11,
    lineHeight: 1.5,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  section: {
    marginBottom: 10,
  },
  heading: {
    fontWeight: "bold",
    marginBottom: 4,
  },
  medicineBlock: {
    marginLeft: 10,
    marginBottom: 6,
  },
  medicineBrand: {
    fontWeight: "bold",
    fontStyle: "italic",
  },
  medicineDosage: {
    marginLeft: 96, // <<< spacing adjustment happens here
  },
});

function PDFDoc(props) {
  const {
    name,
    date,
    complaints,
    history,
    exam,
    investigations,
    diffDiagnosis,
    diagnosis,
    plan,
    medicines,
  } = props;

  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-GB").replace(/\//g, "-")
    : "";

  const tabletMeds = medicines.filter(
    (m) => medicineMaster[m]?.type !== "mouthwash"
  );

  const mouthwashMeds = medicines.filter(
    (m) => medicineMaster[m]?.type === "mouthwash"
  );

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.headerRow}>
          <Text>
            <Text style={{ fontWeight: "bold" }}>Patient Name:</Text> {name}
          </Text>
          <Text>
            <Text style={{ fontWeight: "bold" }}>Date:</Text> {formattedDate}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Complaints of:</Text>
          <Text>{complaints}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>History of:</Text>
          <Text>{history}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>On Examination:</Text>
          <Text>{exam}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Investigations:</Text>
          {investigations.map((r, i) => (
            <Text key={i}>• {r}</Text>
          ))}
        </View>

        {diffDiagnosis && (
          <View style={styles.section}>
            <Text style={styles.heading}>Differential Diagnosis:</Text>
            <Text>{diffDiagnosis}</Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.heading}>Diagnosis:</Text>
          <Text>{diagnosis}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Treatment Plan:</Text>
          <Text>{plan}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Rx:</Text>
          {tabletMeds.map((k, i) => {
            const m = medicineMaster[k];
            return (
              <View key={i} style={styles.medicineBlock}>
                <Text style={styles.medicineBrand}>• {m.brand}</Text>
                <Text style={styles.medicineDosage}>{m.dosage}</Text>
              </View>
            );
          })}
        </View>

        {mouthwashMeds.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.heading}>
              Mouthwash / Local Application:
            </Text>
            {mouthwashMeds.map((k, i) => {
              const m = medicineMaster[k];
              return (
                <View key={i} style={styles.medicineBlock}>
                  <Text style={styles.medicineBrand}>• {m.brand}</Text>
                  <Text style={styles.medicineDosage}>{m.dosage}</Text>
                </View>
              );
            })}
          </View>
        )}
      </Page>
    </Document>
  );
}

export default function CasePDF(props) {
  const handlePrint = async () => {
    const blob = await pdf(<PDFDoc {...props} />).toBlob();
    const url = URL.createObjectURL(blob);
    const win = window.open(url);
    win.onload = () => win.print();
  };

  return (
    <div style={{ marginTop: 20 }}>
      <button onClick={handlePrint}>Print Case Sheet</button>
    </div>
  );
}
