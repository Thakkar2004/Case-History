import React, { useState } from "react";
import trie from "./trieInstance";

// const WORDS = [
//   // --- Basic ---
//   "fever","fatigue","female","male","pain","headache","vomiting","nausea",
//   "abdominal","chest","cough","breathlessness","hypertension","diabetes",
//   "infection","inflammation","fracture","trauma","swelling","tenderness",
//   "normal","abnormal","severe","mild","chronic","acute","history","present",
//   "complains","patient","reports","examination","diagnosis","treatment",
//   "tablet","capsule","injection","syrup","daily","twice","thrice","night",
//   "morning","evening","blood","urine","xray","ct","mri","ultrasound",

//   // Oral anatomy
//   "mandible", "maxilla", "zygoma", "condyle", "coronoid",
//   "alveolar", "buccal", "lingual", "palate", "gingiva",
//   "vestibule", "oropharynx", "nasopharynx", "tongue", "frenulum",

//   // Dental
//   "caries", "periodontitis", "gingivitis", "malocclusion",
//   "impaction", "periapical", "pulpitis", "necrosis",
//   "mobility", "attrition", "abrasion", "erosion",

//   // Nerves & vessels
//   "inferior alveolar nerve", "mental nerve", "lingual nerve",
//   "maxillary artery", "facial artery", "trigeminal nerve",

//   // Pathology
//   "osteomyelitis", "fibroma", "papilloma", "leukoplakia",
//   "erythroplakia", "carcinoma", "sarcoma", "cyst", "granuloma",
//   "mucocele", "ranula", "lymphadenopathy",

//   // Radiology
//   "orthopantomogram", "cone beam CT", "radiolucent", "radiopaque",
//   "root resorption", "bone loss", "fracture line",

//   // Surgery
//   "extraction", "incision", "drainage", "suturing", "reduction",
//   "fixation", "osteotomy", "biopsy", "enucleation", "marsupialization",
//   "debridement", "resection",

//   // Anesthesia
//   "local anesthesia", "general anesthesia", "nerve block",
//   "inferior alveolar block", "posterior superior alveolar nerve block",

//   // TMJ
//   "temporomandibular joint", "trismus", "ankylosis",
//   "clicking", "deviation", "subluxation", "dislocation",

//   // Implants
//   "osseointegration", "implant placement", "bone graft",
//   "sinus lift", "ridge augmentation",

//   // Infection spaces
//   "submandibular space", "sublingual space", "buccal space",
//   "pterygomandibular space", "canine space",

//   // Oncology
//   "squamous cell carcinoma", "metastasis",
//   "staging", "lymph node involvement",

//   // Medications
//   "amoxicillin", "clindamycin", "metronidazole",
//   "ibuprofen", "diclofenac", "paracetamol",
//   "chlorhexidine", "analgesic", "antibiotic",

//   // Procedures
//   "root canal treatment", "apicoectomy",
//   "alveoloplasty", "frenectomy", "vestibuloplasty",

//   // Prosthodontics / Ortho
//   "crowns", "bridges", "dentures",
//   "orthodontic treatment", "brackets", "alignment"
// ];

export default function AutoCompleteTextarea({ label, value, setValue }) {
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const getLastWord = (text) => {
    const parts = text.split(/\s+/);
    return parts[parts.length - 1];
  };

  const replaceLastWord = (text, newWord) => {
    const parts = text.split(/\s+/);
    parts[parts.length - 1] = newWord;
    return parts.join(" ") + " ";
  };

  const handleChange = (e) => {
    const text = e.target.value;
    setValue(text);

    const lastWord = getLastWord(text).toLowerCase();

    if (!lastWord) {
      setSuggestions([]);
      return;
    }

    const matches = trie.searchPrefix(lastWord, 6);
      

    setSuggestions(matches);
    setActiveIndex(0);
  };

  const applySuggestion = (word) => {
    const updated = replaceLastWord(value, word);
    setValue(updated);
    setSuggestions([]);
    setActiveIndex(0);
  };

  const handleKeyDown = (e) => {
    if (!suggestions.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
    }

    if (e.key === "Tab" || e.key === "Enter") {
      e.preventDefault();
      applySuggestion(suggestions[activeIndex]);
    }
  };

  return (
    <div style={{ marginBottom: 14, position: "relative" }}>
      <label style={{ fontWeight: 600 }}>{label}</label>

      <textarea
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        style={{ width: "100%", height: 90, padding: 8 }}
      />

      {suggestions.length > 0 && (
        <div
          style={{
            position: "absolute",
            background: "#fff",
            border: "1px solid #ccc",
            width: "100%",
            zIndex: 10
          }}
        >
          {suggestions.map((s, i) => (
            <div
              key={i}
              onClick={() => applySuggestion(s)}
              style={{
                padding: 6,
                cursor: "pointer",
                background: i === activeIndex ? "#e6f0ff" : "#fff",
                borderBottom: "1px solid #eee"
              }}
            >
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
