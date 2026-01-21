import { useState } from "react";
import CasePDF from "./CasePDF";
import AutoCompleteTextarea from "./AutoCompleteTextarea";
import { ALL_WORDS } from "./dictionary";

//console.log("Total words:", ALL_WORDS.length);
//console.log(ALL_WORDS.filter(w => w.includes("sub")));

// console.log("Total words:", ALL_WORDS.length);


import { Trie } from "./trie";
// import { ALL_WORDS } from "./dictionary";

// const trie = new Trie();
// ALL_WORDS.forEach(w => trie.insert(w.toLowerCase()));

// console.log(trie.searchPrefix("sub"));
// console.log(trie.searchPrefix("car"));
// console.log(trie.searchPrefix("mand"));




const REPORTS_LIST = [
  "CBC",
  "RBS",
  "HIV",
  "HBsAg",
  "HbA1c",
  "OPG",
  "CBCT",
  "CT 3D Face",
  "CT PNS",
];

// UI shows ONLY brand names
const MEDICINES = [
  { key: "augmentin", label: "Tab Augmentin (10)" },
  { key: "zerodol", label: "Tab Zerodol-P (10)" },
  { key: "aciloc", label: "Tab Aciloc-RD (10)" },
  { key: "periogaurd", label: "Periogaurd Mouth Wash" },
  { key: "nervijenP", label: "Tab Nervijen P (10)" },
  { key: "mazetol", label: "Tab Mazetol 200 (10)" },
  { key: "nervijenNP", label: "Tab Nervijen NP (10)" },
];

// Combos
const MEDICINE_COMBOS = {
  "Combo 1": ["augmentin", "zerodol", "aciloc", "periogaurd"],
  //"Combo 2": ["augmentin", "zerodol", "aciloc"],
};

export default function App() {
  const today = new Date().toISOString().split("T")[0];

  const [name, setName] = useState("");
  const [date, setDate] = useState(today);
  const [complaints, setComplaints] = useState("");
  const [history, setHistory] = useState("");
  const [exam, setExam] = useState("");
  const [investigations, setInvestigations] = useState([]);
  const [diffDiagnosis, setDiffDiagnosis] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [plan, setPlan] = useState("");
  const [medicines, setMedicines] = useState([]);

  const toggleMedicine = (key) => {
    setMedicines((prev) =>
      prev.includes(key)
        ? prev.filter((m) => m !== key)
        : [...prev, key]
    );
  };

  const toggleCombo = (combo, checked) => {
    if (checked) {
      setMedicines((prev) => [...new Set([...prev, ...combo])]);
    } else {
      setMedicines((prev) =>
        prev.filter((m) => !combo.includes(m))
      );
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "auto", padding: 20 }}>
      <h2>Patient Case History</h2>

      <div style={{ display: "flex", gap: 10 }}>
        <input
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ padding: 8 }}
        />
      </div>

      <AutoCompleteTextarea label="C/O Complaints" value={complaints} setValue={setComplaints} />
      <AutoCompleteTextarea label="H/O History" value={history} setValue={setHistory} />
      <AutoCompleteTextarea label="O/E Examination" value={exam} setValue={setExam} />

      <div style={{ marginBottom: 14 }}>
        <label style={{ fontWeight: 600 }}>Investigations</label>
        {REPORTS_LIST.map((r) => (
          <label key={r} style={{ display: "block" }}>
            <input
              type="checkbox"
              checked={investigations.includes(r)}
              onChange={() =>
                setInvestigations((prev) =>
                  prev.includes(r)
                    ? prev.filter((i) => i !== r)
                    : [...prev, r]
                )
              }
            />{" "}
            {r}
          </label>
        ))}
      </div>

      <AutoCompleteTextarea
        label="Differential Diagnosis (Optional)"
        value={diffDiagnosis}
        setValue={setDiffDiagnosis}
      />

      <AutoCompleteTextarea label="Diagnosis" value={diagnosis} setValue={setDiagnosis} />
      <AutoCompleteTextarea label="Treatment Plan" value={plan} setValue={setPlan} />

      {/* Combos */}
      <div style={{ marginBottom: 14 }}>
        <label style={{ fontWeight: 600 }}>Medicine Combos</label>
        {Object.entries(MEDICINE_COMBOS).map(([name, combo]) => (
          <label key={name} style={{ display: "block" }}>
            <input
              type="checkbox"
              checked={combo.every((m) => medicines.includes(m))}
              onChange={(e) => toggleCombo(combo, e.target.checked)}
            />{" "}
            {name}
          </label>
        ))}
      </div>

      {/* Individual Medicines */}
      <div style={{ marginBottom: 14 }}>
        <label style={{ fontWeight: 600 }}>Medicines</label>
        {MEDICINES.map((m) => (
          <label key={m.key} style={{ display: "block" }}>
            <input
              type="checkbox"
              checked={medicines.includes(m.key)}
              onChange={() => toggleMedicine(m.key)}
            />{" "}
            {m.label}
          </label>
        ))}
      </div>

      {/* PRINT BUTTON */}
      <CasePDF
        name={name}
        date={date}
        complaints={complaints}
        history={history}
        exam={exam}
        investigations={investigations}
        diffDiagnosis={diffDiagnosis}
        diagnosis={diagnosis}
        plan={plan}
        medicines={medicines}
      />
    </div>
  );
}
