// km ion locale data
// Element-derived ion names aligned with js/data/locales/km.js
export const km_ions = {
  "h_plus": {
    "name": "អ៊ីដ្រូហ្សែន",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុង / អាស៊ីត",
        "source": "អាស៊ីត (HCl, H₂SO₄) - ការបាត់បង់ 1 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq ជា H₃O⁺) - គ្មានពណ៌",
        "valence": "0 (ស្រទាប់ទទេ)",
        "keyCompounds": [
          { "formula": "HCl", "name": "អាស៊ីតក្រពះ" },
          { "formula": "H₂SO₄", "name": "អាស៊ីតអាគុយ" }
        ]
      },
      "level2": {
        "molarMass": "1.008 g/mol",
        "subatomic": "1 p⁺ | 0 e⁻",
        "statusBanner": "និយមន័យនៃកម្រិតអាស៊ីត (pH)",
        "slotA": {
          "label": "តេស្តក្រដាសលីតមុស",
          "result": "ប្រែជាពណ៌ក្រហម",
          "desc": "ប្ដូរក្រដាសពណ៌ខៀវទៅក្រហម"
        },
        "slotB": {
          "label": "ប្រតិកម្មភាព",
          "result": "ពុះពពុះ",
          "desc": "ជាមួយកាបូណាត"
        }
      },
      "level3": {
        "config": "[1s]⁰ (ទទេ)",
        "oxidation": "+1",
        "ionicRadius": "~0.84 fm (ស្នូលសុទ្ធ)",
        "hydrationEnthalpy": "-1091 kJ/mol (ខ្ពស់ខ្លាំង)",
        "coordination": "1 (ភ្ជាប់ទៅគូអេឡិចត្រុងសេរី)"
      },
      "level4": {
        "discoveryYear": "1884 (គំនិតត្រូវបានកំណត់)",
        "discoveredBy": "Svante Arrhenius",
        "namedBy": "ក្រិក Hydro (ទឹក) + Genes (បង្កើត)",
        "stse": [
          "អាស៊ីតកម្មនៃមហាសមុទ្រ (ការខូចខាតផ្កាថ្ម)",
          "ភ្លៀងអាស៊ីត (ការបំផ្លាញព្រៃឈើ)"
        ],
        "commonUses": [
          "ការរំលាយអាហារ (អាស៊ីតក្រពះ)",
          "អាគុយរថយន្ត (អេឡិចត្រូលីត)"
        ],
        "hazards": [
          "ស៊ីរូង (រលាកដោយសារធាតុគីមី)"
        ]
      }
    }
  },
  "li_plus": {
    "name": "លីចូម",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈអាល់កាឡាំង",
        "source": "ធាតុក្រុមទី១ - ការបាត់បង់ 1 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "0 (ឌុបឡេមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "Li-ion", "name": "អាគុយ/ថ្ម" },
          { "formula": "Li₂CO₃", "name": "ឱសថ" }
        ]
      },
      "level2": {
        "molarMass": "6.94 g/mol",
        "subatomic": "3 p⁺ | 2 e⁻",
        "statusBanner": "អ៊ីសូអេឡិចត្រុងជាមួយអេល្យូម",
        "slotA": {
          "label": "តេស្តអណ្តាតភ្លើង",
          "result": "ក្រហមក្រម៉ៅ",
          "desc": "(670 nm)"
        },
        "slotB": {
          "label": "លំហូរអាគុយ",
          "result": "ការដឹកជញ្ជូនអ៊ីយ៉ុង",
          "desc": "ក្នុងកោសិកាលីចូម-អ៊ីយ៉ុង"
        }
      },
      "level3": {
        "config": "[1s]² (ឌុបឡេមានស្ថិរភាព)",
        "oxidation": "+1",
        "ionicRadius": "76 pm (តូចជាងគេក្នុងក្រុមអាល់កាឡាំង)",
        "hydrationEnthalpy": "-519 kJ/mol (ខ្ពស់)",
        "coordination": "4 (អ៊ីដ្រាតកែររាងចតុមុខ)"
      },
      "level4": {
        "discoveryYear": "1817",
        "discoveredBy": "Johan August Arfwedson",
        "namedBy": "ក្រិក Lithos (ថ្ម)",
        "stse": [
          "បដិវត្តន៍រថយន្តអគ្គិសនី EV (អាគុយ)",
          "ភូមិសាស្ត្រនយោបាយ (\"មាសស\")"
        ],
        "commonUses": [
          "អាគុយលីចូម-អ៊ីយ៉ុង (ទូរស័ព្ទ/រថយន្ត)",
          "វេជ្ជសាស្ត្រ (ជំងឺបាយប៉ូឡា)"
        ],
        "hazards": [
          "ជាតិពុល (ប៉ះពាល់ដល់តម្រងនោម)",
          "ស៊ីរូង (LiOH)"
        ]
      }
    }
  },
  "na_plus": {
    "name": "សូដ្យូម",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈអាល់កាឡាំង",
        "source": "ធាតុក្រុមទី១ - ការបាត់បង់ 1 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "8 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "NaCl", "name": "អំបិលហូបបាយ" },
          { "formula": "Na₂CO₃", "name": "សូដា" }
        ]
      },
      "level2": {
        "molarMass": "22.99 g/mol",
        "subatomic": "11 p⁺ | 10 e⁻",
        "statusBanner": "រលាយជានិច្ច (អ៊ីយ៉ុងរលាយគ្រប់សមាសធាតុ)",
        "slotA": {
          "label": "តេស្តអណ្តាតភ្លើង",
          "result": "ពណ៌លឿងភ្លឺ",
          "desc": "(589 nm)"
        },
        "slotB": {
          "label": "ភាពរលាយ",
          "result": "រលាយ",
          "desc": "ភ្លាមៗ"
        }
      },
      "level3": {
        "config": "[Ne] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "+1",
        "ionicRadius": "102 pm (រួញតូចពី 186 pm)",
        "hydrationEnthalpy": "-406 kJ/mol",
        "coordination": "6 (រាងអដ្ឋមុខ)"
      },
      "level4": {
        "discoveryYear": "1807",
        "discoveredBy": "Humphry Davy",
        "namedBy": "ឡាតាំង Natrium (សូដាអេហ្ស៊ីប)",
        "stse": [
          "សុខភាពសាធារណៈ (ជំងឺលើសសម្ពាធឈាម)",
          "ការហូរច្រោះអំបិលរំលាយទឹកកកលើផ្លូវ"
        ],
        "commonUses": [
          "ចរន្តប្រសាទ",
          "អំពូលបំភ្លឺផ្លូវ",
          "សារធាតុរក្សាទុកចំណីអាហារ"
        ],
        "hazards": [
          "មានសុវត្ថិភាពជាទម្រង់អ៊ីយ៉ុង (សារធាតុចិញ្ចឹមចាំបាច់)"
        ]
      }
    }
  },
  "k_plus": {
    "name": "ប៉ូតាស្យូម",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈអាល់កាឡាំង",
        "source": "ធាតុក្រុមទី១ - ការបាត់បង់ 1 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "8 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "KCl", "name": "ជីកសិកម្ម" },
          { "formula": "KNO₃", "name": "រំសេវកាំភ្លើង" }
        ]
      },
      "level2": {
        "molarMass": "39.10 g/mol",
        "subatomic": "19 p⁺ | 18 e⁻",
        "statusBanner": "រលាយជានិច្ច (អ៊ីយ៉ុងរលាយគ្រប់សមាសធាតុ)",
        "slotA": {
          "label": "តេស្តអណ្តាតភ្លើង",
          "result": "ស្វាយព្រលែត / ស្វាយ",
          "desc": "(766 nm)"
        },
        "slotB": {
          "label": "ការលូតលាស់",
          "result": "ប្រសិទ្ធភាពជីកសិកម្ម",
          "desc": "សារធាតុចិញ្ចឹម N-P-K"
        }
      },
      "level3": {
        "config": "[Ar] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "+1",
        "ionicRadius": "138 pm (ធំជាង Na)",
        "hydrationEnthalpy": "-322 kJ/mol",
        "coordination": "6-8"
      },
      "level4": {
        "discoveryYear": "1807",
        "discoveredBy": "Humphry Davy",
        "namedBy": "អារ៉ាប់ al-qali (Potash)",
        "stse": [
          "សន្តិសុខស្បៀង (ជីកសិកម្ម)",
          "វិទ្យុសកម្ម (K-40)"
        ],
        "commonUses": [
          "ជីកសិកម្ម N-P-K",
          "សាប៊ូ",
          "មុខងារសាច់ដុំ"
        ],
        "hazards": [
          "ជំងឺលើសប៉ូតាស្យូមក្នុងឈាម (គាំងបេះដូង)",
          "មានសុវត្ថិភាពក្នុងរបបអាហារ"
        ]
      }
    }
  },
  "ag_plus": {
    "name": "ប្រាក់",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈឆ្លង",
        "source": "ធាតុក្រុមទី១១ - ការបាត់បង់ 1 e⁻",
        "phase": "សូលុយស្យុងទឹក / កករ",
        "valence": "18 (ស្រទាប់ឧស្ម័នកម្រក្លែង)",
        "keyCompounds": [
          { "formula": "AgNO₃", "name": "រលាយ" },
          { "formula": "AgCl", "name": "កករពណ៌ស" }
        ]
      },
      "level2": {
        "molarMass": "107.87 g/mol",
        "subatomic": "47 p⁺ | 46 e⁻",
        "statusBanner": "មិនរលាយជាមួយហាឡូសែនួរ (Cl/Br/I)",
        "slotA": {
          "label": "កករ",
          "result": "ពពកពណ៌ស",
          "desc": "ជាមួយ Cl⁻"
        },
        "slotB": {
          "label": "ប្រតិកម្មនឹងពន្លឺ",
          "result": "ប្រែជាងងឹត",
          "desc": "ក្នុងពន្លឺ"
        }
      },
      "level3": {
        "config": "[Kr] 4d¹⁰ (ស្រទាប់ d ពេញ)",
        "oxidation": "+1",
        "ionicRadius": "115 pm (ស្រដៀងនឹង K⁺)",
        "hydrationEnthalpy": "-473 kJ/mol",
        "coordination": "2 (លីនេអ៊ែរ)"
      },
      "level4": {
        "discoveryYear": "មុនប្រវត្តិសាស្ត្រ",
        "discoveredBy": "មិនស្គាល់",
        "namedBy": "ឡាតាំង Argentum",
        "stse": [
          "កាកសំណល់រូបថត (ក្នុងប្រវត្តិសាស្ត្រ)",
          "ផលប៉ះពាល់នៃណាណូប្រាក់"
        ],
        "commonUses": [
          "ការថតរូប (ហ្វីល)",
          "ការព្យាបាលរបួស",
          "គ្រឿងអេឡិចត្រូនិក"
        ],
        "hazards": [
          "ពុលដល់ជីវិតក្នុងទឹក",
          "ជំងឺ Argyria (ស្បែកប្រែពណ៌ខៀវ)"
        ]
      }
    }
  },
  "mg_2plus": {
    "name": "ម៉ាញេស្យូម",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈអាល់កាឡាំងដី",
        "source": "ធាតុក្រុមទី២ - ការបាត់បង់ 2 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "0 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "MgO", "name": "ម៉ាញេស្យូមអុកស៊ីត" },
          { "formula": "Mg", "name": "ម្សៅបញ្ចេញពន្លឺ" },
          { "formula": "MgSO₄", "name": "អំបិលអេបស៊ុម" }
        ]
      },
      "level2": {
        "molarMass": "24.31 g/mol",
        "subatomic": "12 p⁺ | 10 e⁻",
        "statusBanner": "មិនរលាយជាមួយ OH⁻ & CO₃²⁻",
        "slotA": {
          "label": "កករ",
          "result": "ជែលពណ៌ស",
          "desc": "ជាមួយអ៊ីដ្រុកស៊ីត"
        },
        "slotB": {
          "label": "ក្លរ៉ូភីល",
          "result": "អាតូមកណ្តាល",
          "desc": "ថាមពល"
        }
      },
      "level3": {
        "config": "[Ne] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "+2",
        "ionicRadius": "72 pm (ដង់ស៊ីតេបន្ទុកខ្ពស់)",
        "hydrationEnthalpy": "-1921 kJ/mol (ខ្ពស់ខ្លាំង)",
        "coordination": "6 (រាងអដ្ឋមុខ)"
      },
      "level4": {
        "discoveryYear": "1808",
        "discoveredBy": "Humphry Davy",
        "namedBy": "ក្រិក Magnesia (ឈ្មោះស្រុក/តំបន់)",
        "stse": [
          "កំណករទឹកកករ",
          "ម៉ាស៊ីនរស្មីសំយោគ"
        ],
        "commonUses": [
          "លោហៈផ្សំ (គ្រឿងបន្លាស់រថយន្ត)",
          "ថ្នាំបន្សាបជាតិអាស៊ីត (ទឹកដោះម៉ាញេស្យា)"
        ],
        "hazards": [
          "មានសុវត្ថិភាព (សារធាតុចិញ្ចឹមចាំបាច់)"
        ]
      }
    }
  },
  "ca_2plus": {
    "name": "កាល់ស្យូម",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈអាល់កាឡាំងដី",
        "source": "ធាតុក្រុមទី២ - ការបាត់បង់ 2 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "0 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "CaCO₃", "name": "ថ្មកំបោរ" },
          { "formula": "CaCl₂", "name": "អំបិលរំលាយទឹកកកលើផ្លូវ" }
        ]
      },
      "level2": {
        "molarMass": "40.08 g/mol",
        "subatomic": "20 p⁺ | 18 e⁻",
        "statusBanner": "មិនរលាយជាមួយកាបូណាត (CO₃²⁻)",
        "slotA": {
          "label": "តេស្តអណ្តាតភ្លើង",
          "result": "ក្រហមឥដ្ឋ",
          "desc": "/ ទឹកក្រូច"
        },
        "slotB": {
          "label": "រចនាសម្ព័ន្ធ",
          "result": "សារធាតុរ៉ែកកើតក្នុងជាលិកា",
          "desc": "ឆ្អឹង & សំបកខ្យង"
        }
      },
      "level3": {
        "config": "[Ar] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "+2",
        "ionicRadius": "100 pm (រួញតូចពី 197 pm)",
        "hydrationEnthalpy": "-1577 kJ/mol (ខ្ពស់)",
        "coordination": "6-8"
      },
      "level4": {
        "discoveryYear": "1808",
        "discoveredBy": "Humphry Davy",
        "namedBy": "ឡាតាំង Calx (កំបោរ)",
        "stse": [
          "ឧស្សាហកម្មបេតុង",
          "អាស៊ីតកម្មនៃមហាសមុទ្រ (CaCO₃)"
        ],
        "commonUses": [
          "ស៊ីម៉ង់ត៍",
          "ការរំលាយទឹកកក",
          "សុខភាពឆ្អឹង"
        ],
        "hazards": [
          "មានសុវត្ថិភាព (សារធាតុចិញ្ចឹមចាំបាច់)"
        ]
      }
    }
  },
  "ba_2plus": {
    "name": "បារ្យូម",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈអាល់កាឡាំងដីធ្ងន់",
        "source": "ធាតុក្រុមទី២ - ការបាត់បង់ 2 e⁻",
        "phase": "សូលុយស្យុងទឹក / អង្គធាតុរឹងមិនរលាយ",
        "valence": "0 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "BaSO₄", "name": "បារ្យូមលេបសម្រាប់ពិនិត្យ" },
          { "formula": "BaCl₂", "name": "ពុល" }
        ]
      },
      "level2": {
        "molarMass": "137.33 g/mol",
        "subatomic": "56 p⁺ | 54 e⁻",
        "statusBanner": "មិនរលាយជាមួយស៊ុលផាត (SO₄²⁻)",
        "slotA": {
          "label": "តេស្តអណ្តាតភ្លើង",
          "result": "បៃតងផ្លែប៉ោម",
          "desc": "(524 nm)"
        },
        "slotB": {
          "label": "ការថតរូបភាពវេជ្ជសាស្ត្រ",
          "result": "របាំងការពារកាំរស្មីអ៊ិច",
          "desc": "(កម្រិតច្បាស់)"
        }
      },
      "level3": {
        "config": "[Xe] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "+2",
        "ionicRadius": "135 pm (រួញតូចពី 217 pm)",
        "hydrationEnthalpy": "-1305 kJ/mol",
        "coordination": "8-12"
      },
      "level4": {
        "discoveryYear": "1808",
        "discoveredBy": "Humphry Davy",
        "namedBy": "ក្រិក Barys (ធ្ងន់)",
        "stse": [
          "សុវត្ថិភាពនៃការថតរូបភាពវេជ្ជសាស្ត្រ",
          "វត្ថុរាវសម្រាប់ខួងអណ្តូងប្រេង"
        ],
        "commonUses": [
          "កាំរស្មីអ៊ិចបំពង់រំលាយអាហារ",
          "កាំជ្រួច (ពណ៌បៃតង)"
        ],
        "hazards": [
          "មានជាតិពុល (ខ្វិនសាច់ដុំ) ប្រសិនបើរលាយ"
        ]
      }
    }
  },
  "zn_2plus": {
    "name": "ស័ង្កសី",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈឆ្លង",
        "source": "ធាតុក្រុមទី១២ - ការបាត់បង់ 2 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "18 (ស្រទាប់ឧស្ម័នកម្រក្លែង)",
        "keyCompounds": [
          { "formula": "ZnO", "name": "ឡេការពារកម្ដៅថ្ងៃ" },
          { "formula": "ZnCl₂", "name": "សារធាតុជួយរំលាយផ្សារ" }
        ]
      },
      "level2": {
        "molarMass": "65.38 g/mol",
        "subatomic": "30 p⁺ | 28 e⁻",
        "statusBanner": "អំផូទែ (រលាយក្នុងអាស៊ីត/បាស)",
        "slotA": {
          "label": "កករ",
          "result": "ជែលពណ៌ស",
          "desc": "(រលាយ)"
        },
        "slotB": {
          "label": "ការស្រោបស័ង្កសី",
          "result": "ការការពារដែកថែប",
          "desc": "ប្រឆាំងច្រេះ"
        }
      },
      "level3": {
        "config": "[Ar] 3d¹⁰ (ស្រទាប់ d ពេញ)",
        "oxidation": "+2",
        "ionicRadius": "74 pm (រួញតូចពី 134 pm)",
        "hydrationEnthalpy": "-2046 kJ/mol",
        "coordination": "4 (អ៊ីដ្រាតកែរ) ឬ 6"
      },
      "level4": {
        "discoveryYear": "1746",
        "discoveredBy": "Andreas Marggraf",
        "namedBy": "អាល្លឺម៉ង់ Zink (ចង្កូម/ធ្មេញស្រួច)",
        "stse": [
          "ការគ្រប់គ្រងច្រេះ",
          "ជំនួយប្រព័ន្ធស៊ាំ។"
        ],
        "commonUses": [
          "ការការពារច្រេះ",
          "ឡេការពារកម្ដៅថ្ងៃ",
          "លោហៈផ្សំ (លង្ហិន)។"
        ],
        "hazards": [
          "ជំងឺក្ដៅខ្លួនដោយសារផ្សែងផ្សារលោហៈ (ប្រសិនបើដកដង្ហើមស្រូបចូល)។"
        ]
      }
    }
  },
  "al_3plus": {
    "name": "អាលុយមីញ៉ូម",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈក្រោយឆ្លង",
        "source": "ធាតុក្រុមទី១៣ - ការបាត់បង់ 3 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "0 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "Al₂O₃", "name": "ត្បូងកណ្ដៀង (Sapphire)" },
          { "formula": "KAl(SO₄)₂", "name": "បត្យាសា (Alum)" }
        ]
      },
      "level2": {
        "molarMass": "26.98 g/mol",
        "subatomic": "13 p⁺ | 10 e⁻",
        "statusBanner": "កករអំផូទែ (ជែលពណ៌ស)",
        "slotA": {
          "label": "អុកស៊ីតកម្ម",
          "result": "ស្រទាប់ការពារថ្លា",
          "desc": "ស្រទាប់ Al₂O₃"
        },
        "slotB": {
          "label": "កករ",
          "result": "ជែលពណ៌ស",
          "desc": "អំផូទែ"
        }
      },
      "level3": {
        "config": "[Ne] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "+3",
        "ionicRadius": "54 pm (តូចខ្លាំង & បន្ទុកខ្ពស់)",
        "hydrationEnthalpy": "-4665 kJ/mol (ខ្លាំងបំផុត)",
        "coordination": "6 (រាងអដ្ឋមុខ)"
      },
      "level4": {
        "discoveryYear": "1825",
        "discoveredBy": "Hans Christian Oersted",
        "namedBy": "ឡាតាំង Alumen (អំបិលជូរចត់)",
        "stse": [
          "ប្រសិទ្ធភាពនៃការកែច្នៃឡើងវិញ",
          "កាកសំណល់ភក់ក្រហម។"
        ],
        "commonUses": [
          "លោហៈផ្សំសម្រាប់យន្តហោះ",
          "កំប៉ុង",
          "ប្រព្រឹត្តិកម្មទឹកស្អាត។"
        ],
        "hazards": [
          "ការព្រួយបារម្ភអំពីជាតិពុលដល់ប្រព័ន្ធប្រសាទ។"
        ]
      }
    }
  },
  "f_minus": {
    "name": "ភ្លុយអររួ",
    "customData": {
      "level1": {
        "type": "អាណូនហាឡូហ្សែន",
        "source": "ធាតុក្រុមទី១៧ - ការទទួលបាន 1 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "8 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "NaF", "name": "ថ្នាំដុសធ្មេញ" },
          { "formula": "CaF₂", "name": "រ៉ែហ្វ្លុយអូរីត" }
        ]
      },
      "level2": {
        "molarMass": "19.00 g/mol",
        "subatomic": "9 p⁺ | 10 e⁻",
        "statusBanner": "មិនរលាយជាមួយកាល់ស្យូម (Ca²⁺)",
        "slotA": {
          "label": "កករ",
          "result": "អង្គធាតុរឹងពណ៌ស",
          "desc": "ជាមួយ Ca²⁺"
        },
        "slotB": {
          "label": "ការការពារ",
          "result": "ពង្រឹងកាចាធ្មេញ",
          "desc": "ការការពារធ្មេញពុក"
        }
      },
      "level3": {
        "config": "[Ne] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "-1",
        "ionicRadius": "133 pm (រីកធំពី 71 pm)",
        "hydrationEnthalpy": "-515 kJ/mol",
        "coordination": "4-8"
      },
      "level4": {
        "discoveryYear": "1886",
        "discoveredBy": "Henri Moissan",
        "namedBy": "ឡាតាំង Fluere (ហូរ)",
        "stse": [
          "ការជជែកដេញដោលអំពីការបន្ថែមភ្លុយអររួក្នុងទឹក",
          "ការបំពុលដោយតេហ្វ្លុង។"
        ],
        "commonUses": [
          "ការការពារធ្មេញពុក",
          "ខ្ទះមិនជាប់បាត",
          "ការឆ្លាក់កញ្ចក់/លោហៈ។"
        ],
        "hazards": [
          "មានជាតិពុលក្នុងកម្រិតខ្ពស់ (ជំងឺ Fluorosis)។"
        ]
      }
    }
  },
  "cl_minus": {
    "name": "ក្លរួ",
    "customData": {
      "level1": {
        "type": "អាណូនហាឡូហ្សែន",
        "source": "ធាតុក្រុមទី១៧ - ការទទួលបាន 1 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "8 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "NaCl", "name": "អំបិលហូបបាយ" },
          { "formula": "AgCl", "name": "កករពណ៌ស" }
        ]
      },
      "level2": {
        "molarMass": "35.45 g/mol",
        "subatomic": "17 p⁺ | 18 e⁻",
        "statusBanner": "មិនរលាយជាមួយប្រាក់ (Ag⁺)",
        "slotA": {
          "label": "កករ",
          "result": "ពពកពណ៌ស",
          "desc": "ជាមួយ Ag⁺"
        },
        "slotB": {
          "label": "អនាម័យសម្លាប់មេរោគ",
          "result": "សម្លាប់មេរោគក្នុងទឹក",
          "desc": "អាងហែលទឹក & ទឹកម៉ាស៊ីន"
        }
      },
      "level3": {
        "config": "[Ar] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "-1",
        "ionicRadius": "181 pm (រីកធំពី 99 pm)",
        "hydrationEnthalpy": "-381 kJ/mol",
        "coordination": "6"
      },
      "level4": {
        "discoveryYear": "1774",
        "discoveredBy": "Carl Wilhelm Scheele",
        "namedBy": "ក្រិក Chloros (បៃតងខ្ចី)",
        "stse": [
          "អនាម័យ (ទឹកស្អាត)",
          "ការបំផ្លាញដោយអំបិលរំលាយទឹកកកលើផ្លូវ។"
        ],
        "commonUses": [
          "អំបិលហូបបាយ",
          "អាស៊ីតក្រពះ",
          "ប្លាស្ទិក PVC។"
        ],
        "hazards": [
          "មានសុវត្ថិភាពជាទម្រង់អ៊ីយ៉ុង (សារធាតុចិញ្ចឹមចាំបាច់)។"
        ]
      }
    }
  },
  "br_minus": {
    "name": "ប្រូមួរ",
    "customData": {
      "level1": {
        "type": "អាណូនហាឡូហ្សែន",
        "source": "ធាតុក្រុមទី១៧ - ការទទួលបាន 1 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "8 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "AgBr", "name": "ហ្វីលថតរូប" },
          { "formula": "NaBr", "name": "ថ្នាំរម្ងាប់អារម្មណ៍" }
        ]
      },
      "level2": {
        "molarMass": "79.90 g/mol",
        "subatomic": "35 p⁺ | 36 e⁻",
        "statusBanner": "មិនរលាយជាមួយប្រាក់ (កករពណ៌ក្រែម)",
        "slotA": {
          "label": "កករ",
          "result": "អង្គធាតុរឹងពណ៌ក្រែម",
          "desc": "ជាមួយ Ag⁺"
        },
        "slotB": {
          "label": "ការពន្លត់អគ្គិភ័យ",
          "result": "ឧបករណ៍ពន្លត់",
          "desc": "សារធាតុទប់ស្កាត់អណ្តាតភ្លើង"
        }
      },
      "level3": {
        "config": "[Kr] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "-1",
        "ionicRadius": "196 pm (រីកធំពី 114 pm)",
        "hydrationEnthalpy": "-347 kJ/mol",
        "coordination": "6"
      },
      "level4": {
        "discoveryYear": "1826",
        "discoveredBy": "Antoine Balard",
        "namedBy": "ក្រិក Bromos (ក្លិនស្អុយ)",
        "stse": [
          "ការថយចុះស្រទាប់អូហ្សូន",
          "សុវត្ថិភាពអគ្គិភ័យ (សារធាតុទប់ស្កាត់អណ្តាតភ្លើង)។"
        ],
        "commonUses": [
          "ការថតរូប",
          "សារធាតុទប់ស្កាត់អណ្តាតភ្លើង",
          "អាងទឹកក្ដៅ។"
        ],
        "hazards": [
          "ការពុលរ៉ាំរ៉ៃ (ជំងឺ Bromism)។"
        ]
      }
    }
  },
  "i_minus": {
    "name": "អ៊ីយ៉ូឌួរ",
    "customData": {
      "level1": {
        "type": "អាណូនហាឡូហ្សែន",
        "source": "ធាតុក្រុមទី១៧ - ការទទួលបាន 1 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "8 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "KI", "name": "អំបិលអ៊ីយ៉ូត" },
          { "formula": "PbI₂", "name": "ភ្លៀងមាស (Golden Rain)" }
        ]
      },
      "level2": {
        "molarMass": "126.90 g/mol",
        "subatomic": "53 p⁺ | 54 e⁻",
        "statusBanner": "មិនរលាយជាមួយ Pb²⁺ (ពណ៌លឿង)",
        "slotA": {
          "label": "កករ",
          "result": "ពណ៌លឿងភ្លឺ",
          "desc": "ជាមួយសំណ"
        },
        "slotB": {
          "label": "ក្រពេញទីរ៉ូអ៊ីត",
          "result": "ការពារជំងឺពកក",
          "desc": "អំបិលអ៊ីយ៉ូត"
        }
      },
      "level3": {
        "config": "[Xe] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "-1",
        "ionicRadius": "220 pm (ការរីកធំខ្លាំង)",
        "hydrationEnthalpy": "-305 kJ/mol",
        "coordination": "6"
      },
      "level4": {
        "discoveryYear": "1811",
        "discoveredBy": "Bernard Courtois",
        "namedBy": "ក្រិក Iodes (ពណ៌ស្វាយ)",
        "stse": [
          "ការការពារជំងឺពកក",
          "សុវត្ថិភាពនុយក្លេអ៊ែរ (ថ្នាំគ្រាប់ការពារវិទ្យុសកម្ម)។"
        ],
        "commonUses": [
          "អំបិលអ៊ីយ៉ូត",
          "ថ្នាំសម្លាប់មេរោគ",
          "ការបណ្ដុះពពកបង្កើតភ្លៀងសិប្បនិម្មិត។"
        ],
        "hazards": [
          "កម្រិតជាតិពុលទាប។"
        ]
      }
    }
  },
  "o_2minus": {
    "name": "អុកស៊ីត",
    "customData": {
      "level1": {
        "type": "អាណូនកាល់កូហ្សែន",
        "source": "ធាតុក្រុមទី១៦ - ការទទួលបាន 2 e⁻",
        "phase": "អុកស៊ីតរឹង (មានប្រតិកម្មក្នុងទឹក)",
        "valence": "8 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "MgO", "name": "ម៉ាញេស្យូមអុកស៊ីត" },
          { "formula": "Fe₂O₃", "name": "ច្រេះដែក" },
          { "formula": "CaO", "name": "កំបោររស់" }
        ]
      },
      "level2": {
        "molarMass": "16.00 g/mol",
        "subatomic": "8 p⁺ | 10 e⁻",
        "statusBanner": "បង្កើតសូលុយស្យុងបាស (OH⁻)",
        "slotA": {
          "label": "បាសិកភាព",
          "result": "បង្កើតអ៊ីដ្រុកស៊ីត",
          "desc": "O²⁻ + H₂O → 2OH⁻"
        },
        "slotB": {
          "label": "អុកស៊ីតកម្ម",
          "result": "ធ្វើឱ្យដែកច្រេះ",
          "desc": "Fe₂O₃ (ក្រហមត្នោត)"
        }
      },
      "level3": {
        "config": "[Ne] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "-2",
        "ionicRadius": "140 pm (រីកធំពី 73 pm)",
        "hydrationEnthalpy": "ខ្ពស់ (មានប្រតិកម្ម)",
        "coordination": "4-6"
      },
      "level4": {
        "discoveryYear": "1774",
        "discoveredBy": "Priestley / Scheele",
        "namedBy": "ក្រិក Oxys (អាស៊ីត - ការយល់ច្រឡំ)",
        "stse": [
          "ការខូចខាតសេដ្ឋកិច្ចដោយសារច្រេះ",
          "ការប្រែប្រួលអាកាសធាតុ (CO₂)។"
        ],
        "commonUses": [
          "គ្រឿងស្មូន/សេរ៉ាមិច",
          "បេតុង",
          "ការចម្រាញ់រ៉ែលោហៈ។"
        ],
        "hazards": [
          "ស៊ីរូងកាត់ (បង្កើតបាសខ្លាំង)។"
        ]
      }
    }
  },
  "s_2minus": {
    "name": "ស៊ុលផួរ",
    "customData": {
      "level1": {
        "type": "អាណូនកាល់កូហ្សែន",
        "source": "ធាតុក្រុមទី១៦ - ការទទួលបាន 2 e⁻",
        "phase": "រ៉ែរឹង / សូលុយស្យុងទឹក",
        "valence": "8 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "H₂S", "name": "ឧស្ម័នក្លិនស្អុយ" },
          { "formula": "FeS₂", "name": "រ៉ែភីរីត (Pyrite)" }
        ]
      },
      "level2": {
        "molarMass": "32.06 g/mol",
        "subatomic": "16 p⁺ | 18 e⁻",
        "statusBanner": "កករខ្មៅមិនរលាយ (HgS, CuS)",
        "slotA": {
          "label": "កករ",
          "result": "អង្គធាតុរឹងពណ៌ខ្មៅ",
          "desc": "ជាមួយលោហៈ"
        },
        "slotB": {
          "label": "ក្លិន",
          "result": "ពងទាស្អុយ",
          "desc": "ឧស្ម័ន H₂S"
        }
      },
      "level3": {
        "config": "[Ar] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "-2",
        "ionicRadius": "184 pm (រីកធំពី 100 pm)",
        "hydrationEnthalpy": "ខ្ពស់",
        "coordination": "6"
      },
      "level4": {
        "discoveryYear": "មុនប្រវត្តិសាស្ត្រ",
        "discoveredBy": "មិនស្គាល់",
        "namedBy": "សំស្ក្រឹត Sulvere",
        "stse": [
          "ទឹកអាស៊ីតហូរចេញពីរ៉ែ",
          "ថាមពលកម្ដៅក្នុងផែនដី។"
        ],
        "commonUses": [
          "រ៉ែលោហៈ (ស្ផាឡឺរីត)",
          "ឧស្សាហកម្មក្រដាស។"
        ],
        "hazards": [
          "ឧស្ម័នពុល (H₂S)។"
        ]
      }
    }
  },
  "n_3minus": {
    "name": "នីត្រួរ",
    "customData": {
      "level1": {
        "type": "អាណូននិកតូហ្សែន",
        "source": "ធាតុក្រុមទី១៥ - ការទទួលបាន 3 e⁻",
        "phase": "អង្គធាតុរឹង (គ្រឿងស្មូន/សេរ៉ាមិច)",
        "valence": "8 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "NH₃", "name": "អាម៉ូញាក់" },
          { "formula": "GaN", "name": "អំពូល LED" }
        ]
      },
      "level2": {
        "molarMass": "14.01 g/mol",
        "subatomic": "7 p⁺ | 10 e⁻",
        "statusBanner": "អ៊ីដ្រូលីសទៅជាអាម៉ូញាក់ (NH₃)",
        "slotA": {
          "label": "អ៊ីដ្រូលីស",
          "result": "បញ្ចេញអាម៉ូញាក់",
          "desc": "N³⁻ + 3H₂O → NH₃"
        },
        "slotB": {
          "label": "ពន្លឺ LED",
          "result": "ពន្លឺពណ៌ខៀវ",
          "desc": "បច្ចេកវិទ្យា GaN"
        }
      },
      "level3": {
        "config": "[Ne] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "-3",
        "ionicRadius": "146 pm (ការរីកធំខ្លាំង)",
        "hydrationEnthalpy": "មានប្រតិកម្មខ្លាំងក្លា",
        "coordination": "4-6"
      },
      "level4": {
        "discoveryYear": "1772",
        "discoveredBy": "Daniel Rutherford",
        "namedBy": "ក្រិក Nitron (សូដា)",
        "stse": [
          "អំពូល LED ពណ៌ខៀវ (រង្វាន់ណូបែល)",
          "សុវត្ថិភាពពោងខ្យល់រថយន្ត។"
        ],
        "commonUses": [
          "អង្គធាតុពាក់កណ្តាលចម្លង",
          "ស្រទាប់ស្រោបរឹងខ្លាំង។"
        ],
        "hazards": [
          "មានប្រតិកម្មខ្លាំងក្លាជាមួយទឹក។"
        ]
      }
    }
  },
  "p_3minus": {
    "name": "ផូស្វួរ",
    "customData": {
      "level1": {
        "type": "អាណូននិកតូហ្សែន",
        "source": "ធាតុក្រុមទី១៥ - ការទទួលបាន 3 e⁻",
        "phase": "អង្គធាតុរឹង",
        "valence": "8 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "AlP", "name": "ថ្នាំកម្ចាត់សត្វល្អិតដោយផ្សែង (Fumigant)" },
          { "formula": "InP", "name": "បន្ទះឈីប" }
        ]
      },
      "level2": {
        "molarMass": "30.97 g/mol",
        "subatomic": "15 p⁺ | 18 e⁻",
        "statusBanner": "បញ្ចេញឧស្ម័នពុលផូស្វីន",
        "slotA": {
          "label": "ឧស្ម័នពុល",
          "result": "ការបញ្ចេញផូស្វីន",
          "desc": "PH₃ (បណ្ដាលឱ្យស្លាប់)"
        },
        "slotB": {
          "label": "អេឡិចត្រូនិច",
          "result": "បន្ទះឈីបល្បឿនលឿន",
          "desc": "អង្គធាតុពាក់កណ្តាលចម្លង InP"
        }
      },
      "level3": {
        "config": "[Ar] (អដ្ឋកមានស្ថិរភាព)",
        "oxidation": "-3",
        "ionicRadius": "212 pm (រីកធំពី 110 pm)",
        "hydrationEnthalpy": "មានប្រតិកម្ម",
        "coordination": "4"
      },
      "level4": {
        "discoveryYear": "1669",
        "discoveredBy": "Hennig Brand",
        "namedBy": "ក្រិក Phosphoros (ពន្លឺ)",
        "stse": [
          "ការកម្ចាត់សត្វល្អិតចង្រៃ",
          "ការកែច្នៃកាកសំណល់អេឡិចត្រូនិចឡើងវិញ។"
        ],
        "commonUses": [
          "អង្គធាតុពាក់កណ្តាលចម្លង",
          "ថ្នាំសម្លាប់សត្វកកេរ។"
        ],
        "hazards": [
          "ឧស្ម័នពុលខ្លាំង។"
        ]
      }
    }
  },
  "co3_2minus": {
    "name": "កាបូណាត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូន",
        "source": "អាស៊ីតកាបូនិច (H₂CO₃) - ការបាត់បង់ 2 H⁺",
        "phase": "អង្គធាតុរឹង (ក្នុងអំបិល) - ពណ៌ស",
        "valence": "សរុប 24 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "CaCO₃", "name": "ថ្មកំបោរ" },
          { "formula": "Na₂CO₃", "name": "សូដាផេះ (Soda Ash)" }
        ]
      },
      "level2": {
        "molarMass": "60.01 g/mol",
        "subatomic": "1 C + 3 O | Charge -2",
        "statusBanner": "មិនរលាយ (លើកលែងក្រុមទី១ & NH₄⁺)",
        "slotA": {
          "label": "តេស្តជាមួយអាស៊ីត",
          "result": "CO₂",
          "desc": "ពុះពពុះខ្លាំងក្លា"
        },
        "slotB": {
          "label": "កករ",
          "result": "អង្គធាតុរឹងពណ៌ស",
          "desc": "ជាមួយ Ca²⁺"
        }
      },
      "level3": {
        "config": "ត្រីកោណប្លង់ (sp²)",
        "oxidation": "C គឺ +4",
        "ionicRadius": "178 pm",
        "hydrationEnthalpy": "-1314 kJ/mol",
        "coordination": "ត្រីកោណប្លង់ (120°)"
      },
      "level4": {
        "discoveryYear": "សម័យបុរាណ",
        "discoveredBy": "-",
        "namedBy": "ឡាតាំង Carbo (ធ្យូងថ្ម)",
        "stse": [
          "អាស៊ីតកម្មនៃមហាសមុទ្រ",
          "វដ្តកាបូន",
          "ការផលិតស៊ីម៉ង់ត៍។"
        ],
        "commonUses": [
          "ថ្នាំបន្សាបជាតិអាស៊ីត (Tums)",
          "ឧស្សាហកម្មកញ្ចក់",
          "ការធ្វើនំ។"
        ],
        "hazards": [
          "មានសុវត្ថិភាព (សូលុយស្យុងទ្រនាប់ឈាមចាំបាច់)។"
        ]
      }
    }
  },
  "c2o4_2minus": {
    "name": "អុកសាឡាត",
    "customData": {
      "level1": {
        "type": "អាណូនសរីរាង្គ",
        "source": "អាស៊ីតអុកសាលិច - ការបាត់បង់ 2 H⁺",
        "phase": "អង្គធាតុរឹង (ក្នុងអំបិល) - ពណ៌ស",
        "valence": "សរុប 34",
        "keyCompounds": [
          { "formula": "CaC₂O₄", "name": "គ្រួសក្នុងតម្រងនោម" },
          { "formula": "K₂C₂O₄", "name": "ប៉ូតាស្យូមអុកសាឡាត" }
        ]
      },
      "level2": {
        "molarMass": "88.02 g/mol",
        "subatomic": "2 C + 4 O | Charge -2",
        "statusBanner": "បង្កើតអំបិលកាល់ស្យូមមិនរលាយ",
        "slotA": {
          "label": "គីឡាតកម្ម (Chelation)",
          "result": "ការចងភ្ជាប់លោហៈ",
          "desc": "ចាប់ទាញលោហៈយ៉ាងណែន"
        },
        "slotB": {
          "label": "គ្រីស្តាល់",
          "result": "រាងម្ជុល",
          "desc": "ម្ជុលស្រួចៗ (គ្រួស)"
        }
      },
      "level3": {
        "config": "ប្លង់ (រមួលក្នុងសូលុយស្យុង)",
        "oxidation": "C គឺ +3",
        "ionicRadius": "អ៊ីយ៉ុងប្លង់ទំហំធំ",
        "hydrationEnthalpy": "ខ្ពស់",
        "coordination": "ទម្រង់ត្រីកោណប្លង់ពីរ"
      },
      "level4": {
        "discoveryYear": "1776",
        "discoveredBy": "Carl Wilhelm Scheele",
        "namedBy": "ឡាតាំង Oxalis (រុក្ខជាតិ Sorrel)",
        "stse": [
          "សុខភាព (គ្រួសក្នុងតម្រងនោម)",
          "រុក្ខសាស្ត្រ (ជាតិពុលនៃដើម Rhubarb)។"
        ],
        "commonUses": [
          "ថ្នាំជម្រះច្រេះ",
          "ការខាត់ជម្រះពណ៌ឈើ។"
        ],
        "hazards": [
          "មានជាតិពុល (ចាប់ចងភ្ជាប់កាល់ស្យូមក្នុងឈាម)។"
        ]
      }
    }
  },
  "no3_minus": {
    "name": "នីត្រាត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូន",
        "source": "អាស៊ីតនីទ្រិច (HNO₃) - ការបាត់បង់ 1 H⁺",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "សរុប 24 (រ៉េសូណង់)",
        "keyCompounds": [
          { "formula": "KNO₃", "name": "រំសេវកាំភ្លើង" },
          { "formula": "AgNO₃", "name": "ការធ្វើតេស្ត" }
        ]
      },
      "level2": {
        "molarMass": "62.00 g/mol",
        "subatomic": "1 N + 3 O | Charge -1",
        "statusBanner": "រលាយជានិច្ច (អ៊ីយ៉ុងរលាយគ្រប់សមាសធាតុ)",
        "slotA": {
          "label": "ភាពរលាយ",
          "result": "រលាយទាំងអស់",
          "desc": "មិនដែលកកើតកករឡើយ"
        },
        "slotB": {
          "label": "សារធាតុផ្ទុះ",
          "result": "អុកស៊ីតករ",
          "desc": "អុកស៊ីតកម្មរំសេវកាំភ្លើង"
        }
      },
      "level3": {
        "config": "ត្រីកោណប្លង់ (sp²)",
        "oxidation": "N គឺ +5",
        "ionicRadius": "179 pm",
        "hydrationEnthalpy": "-314 kJ/mol",
        "coordination": "ត្រីកោណប្លង់ (120°)"
      },
      "level4": {
        "discoveryYear": "សតវត្សទី ៩",
        "discoveredBy": "Chinese Alchemists",
        "namedBy": "Nitre (សាល់ប៉ែត)",
        "stse": [
          "បាតុភូតអឺត្រូភីកកម្ម (សារាយ)",
          "វដ្តអាសូត",
          "សុវត្ថិភាពសារធាតុផ្ទុះ។"
        ],
        "commonUses": [
          "ជីកសិកម្ម",
          "រំសេវកាំភ្លើង",
          "ការផ្អាប់កែច្នៃសាច់។"
        ],
        "hazards": [
          "ការហូរច្រោះបំពុលប្រភពទឹក",
          "អុកស៊ីតករខ្លាំង។"
        ]
      }
    }
  },
  "no2_minus": {
    "name": "នីទ្រីត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូន",
        "source": "អាស៊ីតនីត្រឺ (HNO₂) - ការបាត់បង់ 1 H⁺",
        "phase": "សូលុយស្យុងទឹក (aq) - ពណ៌លឿងស្លេក",
        "valence": "សរុប 18 (គូអេឡិចត្រុងសេរី)",
        "keyCompounds": [
          { "formula": "NaNO₂", "name": "សារធាតុរក្សាទុកអាហារ" },
          { "formula": "KNO₂", "name": "ប៉ូតាស្យូមនីទ្រីត" }
        ]
      },
      "level2": {
        "molarMass": "46.01 g/mol",
        "subatomic": "1 N + 2 O | Charge -1",
        "statusBanner": "មានជាតិពុលក្នុងកម្រិតខ្ពស់",
        "slotA": {
          "label": "ការរក្សាទុក",
          "result": "ប្រឆាំងមេរោគ",
          "desc": "រក្សាពណ៌សាច់ឱ្យនៅក្រហម"
        },
        "slotB": {
          "label": "រាងកោង",
          "result": "គូអេឡិចត្រុងសេរី",
          "desc": "កម្លាំងច្រាននៃគូអេឡិចត្រុងសេរី"
        }
      },
      "level3": {
        "config": "រាងកោង (sp²)",
        "oxidation": "N គឺ +3",
        "ionicRadius": "192 pm",
        "hydrationEnthalpy": "-410 kJ/mol",
        "coordination": "រាងកោង (<120°)"
      },
      "level4": {
        "discoveryYear": "សម័យឧស្សាហកម្ម",
        "discoveredBy": "-",
        "namedBy": "ក្រិក Nitron",
        "stse": [
          "សុវត្ថិភាពចំណីអាហារ (ជំងឺពុលប៊ូទុយលីសធៀបនឹងមហារីក)",
          "រោគសញ្ញាទារកខៀវ (Blue Baby Syndrome)។"
        ],
        "commonUses": [
          "សារធាតុរក្សាទុកសាច់កែច្នៃ",
          "ល័ក្ត/ថ្នាំជ្រលក់ពណ៌។"
        ],
        "hazards": [
          "មានជាតិពុល (រារាំងដល់ការដឹកនាំអុកស៊ីហ្សែន)។"
        ]
      }
    }
  },
  "so4_2minus": {
    "name": "ស៊ុលផាត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូន",
        "source": "អាស៊ីតស៊ុលផួរិច (H₂SO₄) - ការបាត់បង់ 2 H⁺",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "សរុប 32",
        "keyCompounds": [
          { "formula": "H₂SO₄", "name": "អាគុយរថយន្ត" },
          { "formula": "CaSO₄⋅2H₂O", "name": "ជីបស៊ូម (Gypsum)" }
        ]
      },
      "level2": {
        "molarMass": "96.06 g/mol",
        "subatomic": "1 S + 4 O | Charge -2",
        "statusBanner": "មិនរលាយជាមួយបារ្យូម/សំណ",
        "slotA": {
          "label": "កករ",
          "result": "BaSO₄",
          "desc": "កករសខាប់ជាមួយ Ba²⁺"
        },
        "slotB": {
          "label": "ថាមពល",
          "result": "អេឡិចត្រូលីត",
          "desc": "អាគុយអាស៊ីត-សំណ"
        }
      },
      "level3": {
        "config": "ចតុមុខ (sp³)",
        "oxidation": "S គឺ +6",
        "ionicRadius": "242 pm",
        "hydrationEnthalpy": "-1059 kJ/mol",
        "coordination": "ចតុមុខ (109.5°)"
      },
      "level4": {
        "discoveryYear": "សតវត្សទី ៨",
        "discoveredBy": "Jabir ibn Hayyan",
        "namedBy": "Vitriol (ដូចកញ្ចក់)",
        "stse": [
          "ភ្លៀងអាស៊ីត (ការបំផ្លាញព្រៃឈើ)",
          "ការកែច្នៃអាគុយឡើងវិញ។"
        ],
        "commonUses": [
          "អាគុយរថយន្ត",
          "ប្លាស្ទ័រ (Plaster of Paris)",
          "បត្យាសា។"
        ],
        "hazards": [
          "សារធាតុនាំមុខនៃភ្លៀងអាស៊ីត។"
        ]
      }
    }
  },
  "so3_2minus": {
    "name": "ស៊ុលភីត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូន",
        "source": "អាស៊ីតស៊ុលភូរឺ (H₂SO₃)",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "សរុប 26 (គូអេឡិចត្រុងសេរី)",
        "keyCompounds": [
          { "formula": "Na₂SO₃", "name": "សារធាតុរក្សាទុកអាហារ" },
          { "formula": "MgSO₃", "name": "ម៉ាញេស្យូមស៊ុលភីត" }
        ]
      },
      "level2": {
        "molarMass": "80.06 g/mol",
        "subatomic": "1 S + 3 O | Charge -2",
        "statusBanner": "រេដុករ / ភ្នាក់ងារជម្រះពណ៌",
        "slotA": {
          "label": "ការជម្រះពណ៌",
          "result": "បំបាត់ក្លិន",
          "desc": "ធ្វើឱ្យក្រដាសប្រែជាពណ៌ស"
        },
        "slotB": {
          "label": "ក្លិនឆួល",
          "result": "ឧស្ម័ន SO₂",
          "desc": "ក្លិនស្អុយ (ពេលត្រូវអាស៊ីត)"
        }
      },
      "level3": {
        "config": "ពីរ៉ាមីតត្រីកោណ (sp³)",
        "oxidation": "S គឺ +4",
        "ionicRadius": "ធំ",
        "hydrationEnthalpy": "-1300 kJ/mol",
        "coordination": "ពីរ៉ាមីតត្រីកោណ (<109.5°)"
      },
      "level4": {
        "discoveryYear": "សម័យបុរាណ",
        "discoveredBy": "(ការដុតស្ពាន់ធ័រ)",
        "namedBy": "ស្ពាន់ធ័រ (Sulfur)",
        "stse": [
          "ប្រតិកម្មអាលែកហ្ស៊ីស្រាទំពាំងបាយជូរ (ស៊ុលភីត)",
          "ប្រភពនៃភ្លៀងអាស៊ីត។"
        ],
        "commonUses": [
          "សារធាតុរក្សាទុកស្រាទំពាំងបាយជូរ",
          "ការជម្រះពណ៌ក្រដាស។"
        ],
        "hazards": [
          "កត្តាបង្កជំងឺហឺត",
          "ការបញ្ចេញឧស្ម័នពុល។"
        ]
      }
    }
  },
  "po4_3minus": {
    "name": "ផូស្វាត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូន",
        "source": "អាស៊ីតផូស្វរិច (H₃PO₄) - ការបាត់បង់ 3 H⁺",
        "phase": "អង្គធាតុរឹង (ឆ្អឹង) / សូលុយស្យុងទឹក",
        "valence": "សរុប 32",
        "keyCompounds": [
          { "formula": "Ca₃(PO₄)₂", "name": "ឆ្អឹង" },
          { "formula": "ATP", "name": "ថាមពល" }
        ]
      },
      "level2": {
        "molarMass": "94.97 g/mol",
        "subatomic": "1 P + 4 O | Charge -3",
        "statusBanner": "មិនរលាយ លើកលែងក្រុមទី១",
        "slotA": {
          "label": "កករ",
          "result": "ពណ៌លឿង",
          "desc": "ពណ៌លឿងជាមួយប្រាក់ (Ag₃PO₄)"
        },
        "slotB": {
          "label": "ជីវិត",
          "result": "ឆ្អឹងខ្នង",
          "desc": "ឆ្អឹងខ្នងនៃ DNA"
        }
      },
      "level3": {
        "config": "ចតុមុខ (sp³)",
        "oxidation": "P គឺ +5",
        "ionicRadius": "238 pm",
        "hydrationEnthalpy": "-2765 kJ/mol",
        "coordination": "ចតុមុខ (109.5°)"
      },
      "level4": {
        "discoveryYear": "1669",
        "discoveredBy": "Hennig Brand",
        "namedBy": "ក្រិក Phosphoros (ពន្លឺ)",
        "stse": [
          "បាតុភូតអឺត្រូភីកកម្ម (ការរីកសាយភាយសារាយ)",
          "កង្វះខាតផូស្វ័រ។"
        ],
        "commonUses": [
          "ជីកសិកម្ម",
          "ភេសជ្ជៈកូឡា (ភ្នាក់ងារបង្កើនជាតិអាស៊ីត)",
          "សាប៊ូ/សារធាតុសម្អាត។"
        ],
        "hazards": [
          "ការបំពុលទឹក (សារាយ)។"
        ]
      }
    }
  },
  "clo3_minus": {
    "name": "ក្លរ៉ាត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូនហាឡូហ្សែន",
        "source": "អាស៊ីតក្លរិច (HClO₃)",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "សរុប 26",
        "keyCompounds": [
          { "formula": "KClO₃", "name": "កាំជ្រួច" },
          { "formula": "NaClO₃", "name": "សូដ្យូមក្លរ៉ាត" }
        ]
      },
      "level2": {
        "molarMass": "83.45 g/mol",
        "subatomic": "1 Cl + 3 O | Charge -1",
        "statusBanner": "អុកស៊ីតករខ្លាំង",
        "slotA": {
          "label": "ការផ្ទុះ",
          "result": "អុកស៊ីតករ",
          "desc": "អុកស៊ីតករបង្កើតពណ៌"
        },
        "slotB": {
          "label": "ថ្នាំសម្លាប់ស្មៅ",
          "result": "ថ្នាំជម្រុះស្លឹក",
          "desc": "សម្លាប់ស្មៅចង្រៃ"
        }
      },
      "level3": {
        "config": "ពីរ៉ាមីតត្រីកោណ (sp³)",
        "oxidation": "Cl គឺ +5",
        "ionicRadius": "171 pm",
        "hydrationEnthalpy": "ទាប",
        "coordination": "ពីរ៉ាមីតត្រីកោណ (<109.5°)"
      },
      "level4": {
        "discoveryYear": "1786",
        "discoveredBy": "Claude Louis Berthollet",
        "namedBy": "ក្លរ (Chlorine)",
        "stse": [
          "សុវត្ថិភាព (ស្ថិរភាពសារធាតុផ្ទុះ)",
          "កសិកម្ម (ការកម្ចាត់ស្មៅចង្រៃ)។"
        ],
        "commonUses": [
          "កាំជ្រួច",
          "ទៀនបញ្ចេញអុកស៊ីហ្សែន (នាវាមុជទឹក)។"
        ],
        "hazards": [
          "ហានិភ័យនៃអគ្គិភ័យ/ការផ្ទុះជាមួយសារធាតុសរីរាង្គ។"
        ]
      }
    }
  },
  "clo_minus": {
    "name": "អ៊ីប៉ូក្លរីត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូនហាឡូហ្សែន",
        "source": "ទឹកថ្នាំជម្រះពណ៌ (OCl⁻)",
        "phase": "សូលុយស្យុងទឹក (aq) - ពណ៌លឿងស្លេក",
        "valence": "សរុប 14",
        "keyCompounds": [
          { "formula": "NaClO", "name": "ទឹកថ្នាំជម្រះពណ៌/ទឹកជែក (Bleach)" },
          { "formula": "Ca(ClO)₂", "name": "កាល់ស្យូមអ៊ីប៉ូក្លរីត" }
        ]
      },
      "level2": {
        "molarMass": "51.45 g/mol",
        "subatomic": "1 Cl + 1 O | Charge -1",
        "statusBanner": "ភ្នាក់ងារជម្រះពណ៌/ទឹកជែក",
        "slotA": {
          "label": "ការធ្វើឱ្យស",
          "result": "អុកស៊ីតកម្ម",
          "desc": "កម្ចាត់ស្នាមប្រឡាក់"
        },
        "slotB": {
          "label": "សម្លាប់មេរោគ",
          "result": "ការក្រៀវមេរោគ",
          "desc": "សម្លាប់មេរោគ"
        }
      },
      "level3": {
        "config": "លីនេអ៊ែរ",
        "oxidation": "Cl គឺ +1",
        "ionicRadius": "150 pm",
        "hydrationEnthalpy": "-350 kJ/mol",
        "coordination": "លីនេអ៊ែរ"
      },
      "level4": {
        "discoveryYear": "1789",
        "discoveredBy": "Berthollet (Javel Water)",
        "namedBy": "ក្រិក Hypo (ក្រោម/ទាប)",
        "stse": [
          "សុខភាពសាធារណៈ (ការដាក់ក្លរកម្ចាត់មេរោគក្នុងទឹក)",
          "អនាម័យ។"
        ],
        "commonUses": [
          "ទឹកជែក/ទឹកថ្នាំជម្រះពណ៌តាមគេហដ្ឋាន",
          "អនាម័យអាងហែលទឹក។"
        ],
        "hazards": [
          "ឧស្ម័នពុល (Cl₂) ប្រសិនបើលាយជាមួយអាស៊ីត ឬអាម៉ូញាក់។"
        ]
      }
    }
  },
  "clo4_minus": {
    "name": "ពែរក្លរ៉ាត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូនហាឡូហ្សែន",
        "source": "អាស៊ីតពែរក្លរិច",
        "phase": "អង្គធាតុរឹង (អំបិល)",
        "valence": "សរុប 32",
        "keyCompounds": [
          { "formula": "NH₄ClO₄", "name": "ឥន្ធនៈគ្រាប់រ៉ុក្កែត" },
          { "formula": "KClO₄", "name": "ប៉ូតាស្យូមពែរក្លរ៉ាត" }
        ]
      },
      "level2": {
        "molarMass": "99.45 g/mol",
        "subatomic": "1 Cl + 4 O | Charge -1",
        "statusBanner": "អុកស៊ីតករសម្រាប់ឥន្ធនៈគ្រាប់រ៉ុក្កែត",
        "slotA": {
          "label": "ការបាញ់បង្ហោះ",
          "result": "សារធាតុរុញច្រាន",
          "desc": "ឥន្ធនៈរុញច្រានរឹង"
        },
        "slotB": {
          "label": "ដីភពអង្គារ",
          "result": "ដីលើភពអង្គារ",
          "desc": "រកឃើញនៅលើភពអង្គារ"
        }
      },
      "level3": {
        "config": "ចតុមុខ (sp³)",
        "oxidation": "Cl គឺ +7 (អតិបរមា)",
        "ionicRadius": "240 pm",
        "hydrationEnthalpy": "ទាប",
        "coordination": "ចតុមុខ (109.5°)"
      },
      "level4": {
        "discoveryYear": "1816",
        "discoveredBy": "Friedrich von Stadion",
        "namedBy": "ក្រិក Hyper (លើស/ខ្ពស់)",
        "stse": [
          "ការរុករកអវកាស",
          "ការបំពុលទឹកក្រោមដី",
          "សុខភាពក្រពេញទីរ៉ូអ៊ីត។"
        ],
        "commonUses": [
          "សារធាតុរុញច្រានរ៉ុក្កែត",
          "ឧបករណ៍បំប៉ោងពោងខ្យល់រថយន្ត។"
        ],
        "hazards": [
          "ហានិភ័យនៃការផ្ទុះ",
          "ជាតិពុលដល់ក្រពេញទីរ៉ូអ៊ីត។"
        ]
      }
    }
  },
  "cu_plus": {
    "name": "ទង់ដែង(I)",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈឆ្លង",
        "source": "ធាតុក្រុមទី១១ - ការបាត់បង់ 1 e⁻",
        "phase": "សូលុយស្យុងទឹក (មិនមានស្ថិរភាព) / អង្គធាតុរឹង",
        "valence": "18 (ស្រទាប់ឧស្ម័នកម្រក្លែង)",
        "keyCompounds": [
          { "formula": "Cu₂O", "name": "ពណ៌ក្រហម" },
          { "formula": "CuCl", "name": "ពណ៌ស" }
        ]
      },
      "level2": {
        "molarMass": "63.55 g/mol",
        "subatomic": "29 p⁺ | 28 e⁻",
        "statusBanner": "អាស៊ីតឡេវីសខ្សោយ (Soft Lewis Acid)",
        "slotA": {
          "label": "គ្មានពណ៌",
          "result": "ថ្លា",
          "desc": "ថ្លាក្នុងទឹកបរិសុទ្ធ"
        },
        "slotB": {
          "label": "ឌីសមាមាត្រកម្ម",
          "result": "មិនមានស្ថិរភាព",
          "desc": "2Cu⁺ ➔ Cu²⁺ + Cu"
        }
      },
      "level3": {
        "config": "[Ar] 3d¹⁰ (ស្រទាប់ d ពេញ)",
        "oxidation": "+1",
        "ionicRadius": "77 pm (ធំធៀបនឹងបន្ទុក)",
        "hydrationEnthalpy": "-593 kJ/mol",
        "coordination": "2 (លីនេអ៊ែរ)"
      },
      "level4": {
        "discoveryYear": "មុនប្រវត្តិសាស្ត្រ",
        "discoveredBy": "មិនស្គាល់",
        "namedBy": "ឡាតាំង Cuprum (មកពីកោះ Cyprus)",
        "stse": [
          "លោហកម្មបុរាណ",
          "ការផ្ទេរអេឡិចត្រុងក្នុងជីវសាស្ត្រ។"
        ],
        "commonUses": [
          "កាតាលីករ",
          "ដំណើរការជ្រលក់ពណ៌",
          "ថ្នាំសម្លាប់សត្វល្អិត (Cu₂O)។"
        ],
        "hazards": [
          "ពុលដល់ជីវិតក្នុងទឹក។"
        ]
      }
    }
  },
  "cu_2plus": {
    "name": "ទង់ដែង(II)",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈឆ្លង",
        "source": "ធាតុក្រុមទី១១ - ការបាត់បង់ 2 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - ពណ៌ខៀវភ្លឺ",
        "valence": "សរុប 17 (d⁹)",
        "keyCompounds": [
          { "formula": "CuSO₄", "name": "កម្សៅខៀវ/តុត្យា (Blue Vitriol)" },
          { "formula": "CuCO₃", "name": "ច្រេះខៀវនៃទង់ដែង (Verdigris)" }
        ]
      },
      "level2": {
        "molarMass": "63.55 g/mol",
        "subatomic": "29 p⁺ | 27 e⁻",
        "statusBanner": "ប៉ារ៉ាម៉ាញេទិច (ពណ៌ខៀវ)",
        "slotA": {
          "label": "ពណ៌",
          "result": "ខៀវភ្លឺ",
          "desc": "សូលុយស្យុងពណ៌ផ្ទៃមេឃ/ខៀវភ្លឺ"
        },
        "slotB": {
          "label": "តេស្តអណ្តាតភ្លើង",
          "result": "ខៀវបៃតង",
          "desc": "អណ្តាតភ្លើងពណ៌ខៀវបៃតង"
        }
      },
      "level3": {
        "config": "[Ar] 3d⁹",
        "oxidation": "+2 (មានស្ថិរភាពបំផុត)",
        "ionicRadius": "73 pm",
        "hydrationEnthalpy": "-2100 kJ/mol (ខ្ពស់ខ្លាំងបំផុត)",
        "coordination": "6 (អដ្ឋមុខ Jahn-Teller)"
      },
      "level4": {
        "discoveryYear": "មុនប្រវត្តិសាស្ត្រ",
        "discoveredBy": "មិនស្គាល់",
        "namedBy": "ឡាតាំង Cuprum",
        "stse": [
          "គ្រឿងអេឡិចត្រូនិក (ការឆ្លាក់បន្ទះសៀគ្វី PCB)",
          "ល្បាយប័រដូ (ថ្នាំសម្លាប់ផ្សិត)។"
        ],
        "commonUses": [
          "ការស្រោបដោយចរន្តអគ្គិសនី (Electroplating)",
          "សារធាតុពណ៌/ល័ក្ត",
          "សារធាតុការពារឈើ។"
        ],
        "hazards": [
          "ស៊ីរូង",
          "បង្កគ្រោះថ្នាក់ប្រសិនបើលេបចូល។"
        ]
      }
    }
  },
  "fe_2plus": {
    "name": "ដែក(II)",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈឆ្លង",
        "source": "ធាតុក្រុមទី៨ - ការបាត់បង់ 2 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - ពណ៌បៃតងស្លេក",
        "valence": "សរុប 18 (d⁶)",
        "keyCompounds": [
          { "formula": "FeSO₄", "name": "កម្សៅបៃតង (Green Vitriol)" },
          { "formula": "FeCl₂", "name": "ដែក(II) ក្លរួ" }
        ]
      },
      "level2": {
        "molarMass": "55.85 g/mol",
        "subatomic": "26 p⁺ | 24 e⁻",
        "statusBanner": "ភ្នាក់ងារដឹកនាំអុកស៊ីហ្សែនក្នុងឈាម",
        "slotA": {
          "label": "អេម៉ូក្លូប៊ីន",
          "result": "ការចងភ្ជាប់ O₂",
          "desc": "ចងភ្ជាប់អុកស៊ីហ្សែនក្នុងសួត"
        },
        "slotB": {
          "label": "កករ",
          "result": "បៃតងស្រអាប់",
          "desc": "ពណ៌បៃតងស្រអាប់ជាមួយ OH⁻"
        }
      },
      "level3": {
        "config": "[Ar] 3d⁶",
        "oxidation": "+2 (ហ្វែរ៉ូ)",
        "ionicRadius": "78 pm (ស្ពីនខ្ពស់)",
        "hydrationEnthalpy": "-1920 kJ/mol",
        "coordination": "6 (រាងអដ្ឋមុខ)"
      },
      "level4": {
        "discoveryYear": "មុនប្រវត្តិសាស្ត្រ",
        "discoveredBy": "វប្បធម៌ផ្សេងៗ",
        "namedBy": "ឡាតាំង Ferrum",
        "stse": [
          "ជំងឺខ្វះឈាមដោយសារកង្វះជាតិដែក",
          "រេដុកម្មជីវសាស្ត្រ។"
        ],
        "commonUses": [
          "អាហារបំប៉នសុខភាព",
          "ប្រព្រឹត្តិកម្មទឹកស្អាត។"
        ],
        "hazards": [
          "ការលើសកម្រិតជាតិដែកស្រួចស្រាវអាចបង្កជាតិពុល។"
        ]
      }
    }
  },
  "fe_3plus": {
    "name": "ដែក(III)",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈឆ្លង",
        "source": "ធាតុក្រុមទី៨ - ការបាត់បង់ 3 e⁻",
        "phase": "សូលុយស្យុងទឹក (aq) - ពណ៌លឿង/ត្នោត",
        "valence": "សរុប 17 (d⁵)",
        "keyCompounds": [
          { "formula": "FeCl₃", "name": "ទឹកថ្នាំឆ្លាក់សៀគ្វី (Etchant)" },
          { "formula": "Fe₂O₃", "name": "ច្រេះដែក" }
        ]
      },
      "level2": {
        "molarMass": "55.85 g/mol",
        "subatomic": "26 p⁺ | 23 e⁻",
        "statusBanner": "ដង់ស៊ីតេបន្ទុកខ្ពស់ខ្លាំង",
        "slotA": {
          "label": "ច្រេះ",
          "result": "អុកស៊ីតកម្ម",
          "desc": "ផ្ទៃដែកដែលច្រេះស៊ីរូង"
        },
        "slotB": {
          "label": "កករ",
          "result": "ក្រហមត្នោត",
          "desc": "ជែលក្រហមត្នោតជាមួយ OH⁻"
        }
      },
      "level3": {
        "config": "[Ar] 3d⁵ (ស្ថិរភាពស្រទាប់ពាក់កណ្តាលពេញ)",
        "oxidation": "+3 (ហ្វែរិច)",
        "ionicRadius": "64.5 pm (តូចខ្លាំង)",
        "hydrationEnthalpy": "-4430 kJ/mol (ខ្លាំងបំផុត)",
        "coordination": "6 (រាងអដ្ឋមុខ)"
      },
      "level4": {
        "discoveryYear": "មុនប្រវត្តិសាស្ត្រ",
        "discoveredBy": "វប្បធម៌ផ្សេងៗ",
        "namedBy": "ឡាតាំង Ferrum",
        "stse": [
          "ទឹកអាស៊ីតហូរចេញពីរ៉ែ (ទន្លេប្រែជាពណ៌ទឹកក្រូច)",
          "ច្រេះស៊ីរូង។"
        ],
        "commonUses": [
          "ប្រព្រឹត្តិកម្មទឹកកខ្វក់ (សារធាតុកកជាដុំ)",
          "ការផលិតទឹកថ្នាំសរសេរ។"
        ],
        "hazards": [
          "ស៊ីរូង",
          "បង្កស្នាមប្រឡាក់ជាប់។"
        ]
      }
    }
  },
  "pb_2plus": {
    "name": "សំណ(II)",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងលោហៈក្រោយឆ្លង",
        "source": "ធាតុក្រុមទី១៤ - ការបាត់បង់គូអេឡិចត្រុងក្រៅ 6s²",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "2 (គូ 6s² មានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "PbI₂", "name": "កករពណ៌មាស" },
          { "formula": "PbSO₄", "name": "អង្គធាតុរឹងក្នុងអាគុយ" }
        ]
      },
      "level2": {
        "molarMass": "207.2 g/mol",
        "subatomic": "82 p⁺ | 80 e⁻",
        "statusBanner": "ជាតិពុលលោហៈធ្ងន់",
        "slotA": {
          "label": "កករ",
          "result": "ភ្លៀងមាស (Golden Rain)",
          "desc": "ភ្លៀងមាសជាមួយអ៊ីយ៉ូឌួរ"
        },
        "slotB": {
          "label": "ការផ្ទុកថាមពល",
          "result": "អាគុយ",
          "desc": "អាគុយផ្ទុកអាស៊ីត-សំណ"
        }
      },
      "level3": {
        "config": "[Xe] 4f¹⁴ 5d¹⁰ 6s²",
        "oxidation": "+2 (មានស្ថិរភាពបំផុតសម្រាប់សំណ)",
        "ionicRadius": "119 pm (ធំ)",
        "hydrationEnthalpy": "-1481 kJ/mol",
        "coordination": "6-12 (បត់បែន)"
      },
      "level4": {
        "discoveryYear": "សម័យបុរាណ (៧០០០ ម.គ.ស)",
        "discoveredBy": "មិនស្គាល់",
        "namedBy": "ឡាតាំង Plumbum",
        "stse": [
          "វិបត្តិទឹកកខ្វក់នៅទីក្រុង Flint",
          "ប្រវត្តិសាស្ត្រសាំងមានជាតិសំណ។"
        ],
        "commonUses": [
          "អាគុយរថយន្ត",
          "បន្ទះការពារវិទ្យុសកម្ម។"
        ],
        "hazards": [
          "ជាតិពុលបំផ្លាញប្រព័ន្ធប្រសាទ (ខូចខួរក្បាល)",
          "ការប្រមូលផ្តុំជីវសាស្ត្រ (Bioaccumulative)។"
        ]
      }
    }
  },
  "mno4_minus": {
    "name": "ពែរម៉ង់កាណាត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូនលោហៈឆ្លង",
        "source": "ម៉ង់កាណែសក្នុងស្ថានភាព +7",
        "phase": "សូលុយស្យុងទឹក (aq) - ពណ៌ស្វាយចាស់",
        "valence": "សរុប 31 (រ៉េសូណង់)",
        "keyCompounds": [
          { "formula": "KMnO₄", "name": "គ្រីស្តាល់ខនឌី (Condy's Crystals)" }
        ]
      },
      "level2": {
        "molarMass": "118.94 g/mol",
        "subatomic": "1 Mn + 4 O | -1",
        "statusBanner": "អុកស៊ីតករខ្លាំងបំផុត",
        "slotA": {
          "label": "ពណ៌ស្វាយចាស់",
          "result": "ដិតខ្លាំង",
          "desc": "ពណ៌ដិតខ្លាំងទោះបីកំហាប់ត្រឹម 1ppm"
        },
        "slotB": {
          "label": "អុកស៊ីតករ",
          "result": "មានប្រតិកម្មខ្លាំង",
          "desc": "ឆេះគ្លីសេរីនភ្លាមៗ"
        }
      },
      "level3": {
        "config": "ចតុមុខ (កុំផ្លិច d⁰)",
        "oxidation": "Mn គឺ +7 (អតិបរមា)",
        "ionicRadius": "240 pm",
        "hydrationEnthalpy": "ខ្ពស់",
        "coordination": "ចតុមុខ (109.5°)"
      },
      "level4": {
        "discoveryYear": "1774 (ធាតុ)",
        "discoveredBy": "Scheele / Gahn",
        "namedBy": "ឡាតាំង Magnes (មេដែក)",
        "stse": [
          "ការចម្រោះទឹកស្អាត (កម្ចាត់សារធាតុសរីរាង្គ)",
          "សារធាតុសម្លាប់មេរោគ។"
        ],
        "commonUses": [
          "អត្រាកម្មក្នុងបន្ទប់ពិសោធន៍",
          "ថ្នាំសម្លាប់មេរោគ",
          "ការរក្សាទុកផ្លែឈើឱ្យស្រស់។"
        ],
        "hazards": [
          "អុកស៊ីតករមានឥទ្ធិពលខ្លាំង",
          "ប្រឡាក់ស្បែកទៅជាពណ៌ត្នោត (MnO₂)។"
        ]
      }
    }
  },
  "cro4_2minus": {
    "name": "ក្រូម៉ាត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូនលោហៈឆ្លង",
        "source": "ក្រូមក្នុងស្ថានភាព +6",
        "phase": "សូលុយស្យុងទឹក (aq) - ពណ៌លឿងភ្លឺ",
        "valence": "សរុប 32",
        "keyCompounds": [
          { "formula": "K₂CrO₄", "name": "ប៉ូតាស្យូមក្រូម៉ាត" },
          { "formula": "PbCrO₄", "name": "ពណ៌លឿងក្រូម (Chrome Yellow)" }
        ]
      },
      "level2": {
        "molarMass": "116.00 g/mol",
        "subatomic": "1 Cr + 4 O | -2",
        "statusBanner": "បង្កមហារីក / សារធាតុពណ៌លឿង",
        "slotA": {
          "label": "សារធាតុពណ៌",
          "result": "ពណ៌លឿង",
          "desc": "ពណ៌លឿងក្រូមបុរាណ"
        },
        "slotB": {
          "label": "ប្រតិកម្មនឹង pH",
          "result": "លំនឹង",
          "desc": "ប្រែជាពណ៌ទឹកក្រូចក្នុងអាស៊ីត"
        }
      },
      "level3": {
        "config": "ចតុមុខ",
        "oxidation": "Cr គឺ +6",
        "ionicRadius": "242 pm",
        "hydrationEnthalpy": "-1000 kJ/mol",
        "coordination": "ចតុមុខ (109.5°)"
      },
      "level4": {
        "discoveryYear": "1797",
        "discoveredBy": "Louis Nicolas Vauquelin",
        "namedBy": "ក្រិក Chroma (ពណ៌)",
        "stse": [
          "ការបំពុលដី",
          "កាកសំណល់ពីការស្រោបក្រូម។"
        ],
        "commonUses": [
          "សារធាតុទប់ស្កាត់ច្រេះ",
          "ល័ក្ត/ទឹកថ្នាំពណ៌លឿង។"
        ],
        "hazards": [
          "បង្កជំងឺមហារីក (ក្រូមប្រាំមួយស៊េរី)។"
        ]
      }
    }
  },
  "cr2o7_2minus": {
    "name": "ឌីក្រូម៉ាត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូនលោហៈឆ្លង",
        "source": "ទម្រង់ក្រូម៉ាតពីរភ្ជាប់គ្នា (ក្នុងមជ្ឈដ្ឋានអាស៊ីត)",
        "phase": "សូលុយស្យុងទឹក (aq) - ពណ៌ទឹកក្រូចភ្លឺ",
        "valence": "សរុប 52",
        "keyCompounds": [
          { "formula": "K₂Cr₂O₇", "name": "ប៉ូតាស្យូមឌីក្រូម៉ាត" },
          { "formula": "(NH₄)₂Cr₂O₇", "name": "ភ្នំភ្លើងគីមី (Volcano)" }
        ]
      },
      "level2": {
        "molarMass": "216.00 g/mol",
        "subatomic": "2 Cr + 7 O | -2",
        "statusBanner": "អុកស៊ីតករដ៏ខ្លាំងក្នុងបន្ទប់ពិសោធន៍",
        "slotA": {
          "label": "កម្ដៅ",
          "result": "ភ្នំភ្លើង",
          "desc": "\"ផេះ\" ពណ៌បៃតង Cr₂O₃"
        },
        "slotB": {
          "label": "អត្រាកម្ម",
          "result": "រេដុក",
          "desc": "ប្តូរពីទឹកក្រូចទៅបៃតងបែបបុរាណ"
        }
      },
      "level3": {
        "config": "ចតុមុខពីរប៉ះគ្នាតាមកំពូលរួម",
        "oxidation": "Cr គឺ +6",
        "ionicRadius": "អ៊ីយ៉ុងឌីមែរទំហំធំ",
        "hydrationEnthalpy": "ខ្ពស់",
        "coordination": "ស្ពាន Cr-O-Cr (126°)"
      },
      "level4": {
        "discoveryYear": "1797",
        "discoveredBy": "Vauquelin",
        "namedBy": "ក្រិក Di (ពីរ) + Chroma (ពណ៌)",
        "stse": [
          "ការធ្វើតេស្តជាតិស្រវឹងតាមខ្យល់ដង្ហើម (ក្នុងប្រវត្តិសាស្ត្រ)",
          "ការសម្លាប់ស្បែកសត្វ (Leather Tanning)។"
        ],
        "commonUses": [
          "ការសម្អាតកែវពិសោធន៍",
          "ការឆ្លាក់ពុម្ពរូបថត។"
        ],
        "hazards": [
          "ពុលខ្លាំង",
          "បង្កមហារីក",
          "អុកស៊ីតករ។"
        ]
      }
    }
  },
  "nh4_plus": {
    "name": "អាម៉ូញ៉ូម",
    "customData": {
      "level1": {
        "type": "កាទីយ៉ុងពហុអាតូម",
        "source": "អាម៉ូញាក់ - ការទទួលបាន 1 H⁺",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "8 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "NH₄NO₃", "name": "ជីកសិកម្ម" },
          { "formula": "NH₄Cl", "name": "អំបិលអាម៉ូញាក់ (Sal Ammoniac)" }
        ]
      },
      "level2": {
        "molarMass": "18.04 g/mol",
        "subatomic": "1 N + 4 H | Charge +1",
        "statusBanner": "⭐ រលាយជានិច្ច (អ៊ីយ៉ុងរលាយគ្រប់សមាសធាតុ)",
        "slotA": {
          "label": "ក្លិន",
          "result": "បញ្ចេញអាម៉ូញាក់ជាមួយបាស",
          "desc": "តេស្តជាមួយ NaOH"
        },
        "slotB": {
          "label": "ការលូតលាស់",
          "result": "ប្រភពអាសូត",
          "desc": "ជីកសិកម្ម"
        }
      },
      "level3": {
        "config": "ចតុមុខ",
        "oxidation": "N គឺ -3",
        "ionicRadius": "143 pm (ស្រដៀងនឹង K⁺)",
        "hydrationEnthalpy": "-307 kJ/mol",
        "coordination": "ចតុមុខ (109.5°)"
      },
      "level4": {
        "discoveryYear": "សម័យបុរាណ",
        "discoveredBy": "វប្បធម៌ផ្សេងៗ",
        "namedBy": "មកពីប្រាសាទអាម៉ុន (Temple of Ammon)",
        "stse": [
          "សន្តិសុខស្បៀងសកល (ជីកសិកម្ម)",
          "វដ្តអាសូត។"
        ],
        "commonUses": [
          "ជីកសិកម្ម",
          "អំបិលហិតដាស់ស្មារតី (Smelling Salts)",
          "សារធាតុផ្ទុះ។"
        ],
        "hazards": [
          "បញ្ចេញឧស្ម័នអាម៉ូញាក់ពុល។"
        ]
      }
    }
  },
  "oh_minus": {
    "name": "អ៊ីដ្រុកស៊ីត",
    "customData": {
      "level1": {
        "type": "អាណូនពហុអាតូម / បាស",
        "source": "ទឹក / បាស - ការបាត់បង់ H⁺",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "8 (អដ្ឋកមានស្ថិរភាព)",
        "keyCompounds": [
          { "formula": "NaOH", "name": "សូដាកាត់ (Lye)" },
          { "formula": "Ca(OH)₂", "name": "ទឹកកំបោរថ្លា (Lime Water)" }
        ]
      },
      "level2": {
        "molarMass": "17.01 g/mol",
        "subatomic": "1 O + 1 H | Charge -1",
        "statusBanner": "និយមន័យនៃបាសិកភាព (pOH)",
        "slotA": {
          "label": "តេស្តក្រដាសលីតមុស",
          "result": "ប្តូរក្រដាសក្រហមទៅខៀវ",
          "desc": "pH > 7"
        },
        "slotB": {
          "label": "រអិល",
          "result": "សាប៊ូកម្មជាតិខ្លាញ់លើស្បែក",
          "desc": "អារម្មណ៍រអិលដូចសាប៊ូ"
        }
      },
      "level3": {
        "config": "លីនេអ៊ែរ",
        "oxidation": "O គឺ -2",
        "ionicRadius": "137 pm",
        "hydrationEnthalpy": "-460 kJ/mol",
        "coordination": "លីនេអ៊ែរ (180°)"
      },
      "level4": {
        "discoveryYear": "សម័យបុរាណ (ការផលិតសាប៊ូ)",
        "discoveredBy": "វប្បធម៌ផ្សេងៗ",
        "namedBy": "ក្រិក Hydro + Oxys",
        "stse": [
          "ការផលិតសាប៊ូ (សាប៊ូកម្ម)",
          "ការបន្សាបអាស៊ីត។"
        ],
        "commonUses": [
          "ទឹកថ្នាំលាងសម្អាតបំពង់បង្ហូរទឹក",
          "សាប៊ូ",
          "ថ្នាំបន្សាបជាតិអាស៊ីត។"
        ],
        "hazards": [
          "ស៊ីរូង (រលាកដោយសារធាតុកាត់)",
          "ហានិភ័យនៃការខ្វាក់ភ្នែក។"
        ]
      }
    }
  },
  "hco3_minus": {
    "name": "ប៊ីកាបូណាត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូនអំផូទែ",
        "source": "អាស៊ីតកាបូនិច - ការបាត់បង់ 1 H⁺",
        "phase": "អង្គធាតុរឹង (ពណ៌ស) / សូលុយស្យុងទឹក",
        "valence": "សរុប 24",
        "keyCompounds": [
          { "formula": "NaHCO₃", "name": "ម្សៅដុតនំ/ម្សៅសូដា (Baking Soda)" },
          { "formula": "KHCO₃", "name": "ប៉ូតាស្យូមប៊ីកាបូណាត" }
        ]
      },
      "level2": {
        "molarMass": "61.02 g/mol",
        "subatomic": "1 C + 3 O + 1 H | Charge -1",
        "statusBanner": "អំផូទែ (សូលុយស្យុងទ្រនាប់ឈាម)",
        "slotA": {
          "label": "ទ្រនាប់",
          "result": "ទប់ទល់នឹងបម្រែបម្រួល pH",
          "desc": "pH ឈាម 7.4"
        },
        "slotB": {
          "label": "ពុះពពុះ",
          "result": "បញ្ចេញ CO₂ ជាមួយអាស៊ីត",
          "desc": "ម្សៅដុតនំ"
        }
      },
      "level3": {
        "config": "ត្រីកោណប្លង់",
        "oxidation": "C គឺ +4",
        "ionicRadius": "156 pm",
        "hydrationEnthalpy": "-380 kJ/mol",
        "coordination": "ត្រីកោណប្លង់ (នៅត្រង់ C)"
      },
      "level4": {
        "discoveryYear": "1801",
        "discoveredBy": "Valentin Rose",
        "namedBy": "បុព្វបទ Bi- (កាបូណាតទ្វេ)",
        "stse": [
          "ទ្រនាប់ pH ក្នុងឈាម (លំនឹងសារពាង្គកាយ/Homeostasis)",
          "អាងស្រូបកាបូនក្នុងមហាសមុទ្រ។"
        ],
        "commonUses": [
          "ការធ្វើនំ (មេដំបែ/ម្សៅហើម)",
          "ថ្នាំបន្សាបជាតិអាស៊ីត",
          "បំពង់ពន្លត់អគ្គិភ័យ។"
        ],
        "hazards": [
          "មានសុវត្ថិភាព (ចាំបាច់សម្រាប់ជីវិត)។"
        ]
      }
    }
  },
  "hso4_minus": {
    "name": "ប៊ីស៊ុលផាត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូនអាស៊ីត",
        "source": "អាស៊ីតស៊ុលផួរិច - ការបាត់បង់ 1 H⁺",
        "phase": "អង្គធាតុរឹង (ពណ៌ស) / សូលុយស្យុងទឹក",
        "valence": "សរុប 32",
        "keyCompounds": [
          { "formula": "NaHSO₄", "name": "ទឹកថ្នាំលាងបន្ទប់ទឹក" }
        ]
      },
      "level2": {
        "molarMass": "97.07 g/mol",
        "subatomic": "1 S + 4 O + 1 H | Charge -1",
        "statusBanner": "អំបិលអាស៊ីតខ្លាំង",
        "slotA": {
          "label": "លក្ខណៈអាស៊ីត",
          "result": "ប្តូរក្រដាសខៀវទៅក្រហម",
          "desc": "pH < 1"
        },
        "slotB": {
          "label": "ការលាងសម្អាត",
          "result": "រំលាយកំណករកំបោរ",
          "desc": "ទឹកថ្នាំលាងបន្ទប់ទឹក"
        }
      },
      "level3": {
        "config": "ចតុមុខ",
        "oxidation": "S គឺ +6",
        "ionicRadius": "ធំ",
        "hydrationEnthalpy": "ខ្ពស់",
        "coordination": "ចតុមុខ (109.5°)"
      },
      "level4": {
        "discoveryYear": "សម័យឧស្សាហកម្ម",
        "discoveredBy": "វប្បធម៌ផ្សេងៗ",
        "namedBy": "មកពីអាស៊ីតស៊ុលផួរិច",
        "stse": [
          "ការគ្រប់គ្រងកម្រិត pH ក្នុងឧស្សាហកម្ម",
          "សុវត្ថិភាពនៃសារធាតុលាងសម្អាត។"
        ],
        "commonUses": [
          "ទឹកថ្នាំលាងចានបង្គន់",
          "ការបញ្ចុះកម្រិត pH អាងហែលទឹក។"
        ],
        "hazards": [
          "ស៊ីរូង (បំផ្លាញជាលិកា)។"
        ]
      }
    }
  },
  "h2po4_minus": {
    "name": "ឌីអ៊ីដ្រូហ្សែនផូស្វាត",
    "customData": {
      "level1": {
        "type": "អុកស៊ីអាណូនអាស៊ីត",
        "source": "អាស៊ីតផូស្វរិច - ការបាត់បង់ 1 H⁺",
        "phase": "អង្គធាតុរឹង / សូលុយស្យុងទឹក",
        "valence": "សរុប 32",
        "keyCompounds": [
          { "formula": "Ca(H₂PO₄)₂", "name": "ស៊ុបពែរផូស្វាត (Superphosphate)" }
        ]
      },
      "level2": {
        "molarMass": "96.99 g/mol",
        "subatomic": "1 P + 4 O + 2 H | Charge -1",
        "statusBanner": "ជីកសិកម្មងាយរលាយ",
        "slotA": {
          "label": "ឫស",
          "result": "ជំរុញការលូតលាស់ឫស",
          "desc": "ជីកសិកម្ម N-P-K"
        },
        "slotB": {
          "label": "ភាពរលាយ",
          "result": "រលាយជាមួយកាល់ស្យូម",
          "desc": "ស៊ុបពែរផូស្វាត"
        }
      },
      "level3": {
        "config": "ចតុមុខ",
        "oxidation": "P គឺ +5",
        "ionicRadius": "ធំ",
        "hydrationEnthalpy": "ខ្ពស់",
        "coordination": "ចតុមុខ (109.5°)"
      },
      "level4": {
        "discoveryYear": "1840s",
        "discoveredBy": "Lawes",
        "namedBy": "មកពីផូស្វាត (Phosphate)",
        "stse": [
          "បដិវត្តន៍បៃតង (ជីកសិកម្ម)",
          "បាតុភូតអឺត្រូភីកកម្ម។"
        ],
        "commonUses": [
          "ជីកសិកម្មស៊ុបពែរផូស្វាត",
          "ម្សៅដុតនំ/ម្សៅមេដំបែ",
          "សូលុយស្យុងទ្រនាប់។"
        ],
        "hazards": [
          "រលាកភ្នែក",
          "ការបំពុលទឹក។"
        ]
      }
    }
  },
  "ch3coo_minus": {
    "name": "អាសេតាត",
    "customData": {
      "level1": {
        "type": "អាណូនសរីរាង្គ",
        "source": "ទឹកខ្មេះ (CH₃COOH) - ការបាត់បង់ 1 H⁺",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "សរុប 24",
        "keyCompounds": [
          { "formula": "CH₃COONa", "name": "ទឹកកកក្ដៅ (Hot Ice)" },
          { "formula": "Vinegar", "name": "ទឹកខ្មេះ" }
        ]
      },
      "level2": {
        "molarMass": "59.04 g/mol",
        "subatomic": "2 C + 2 O + 3 H | Charge -1",
        "statusBanner": "⭐ រលាយជានិច្ច (អ៊ីយ៉ុងរលាយគ្រប់សមាសធាតុ)",
        "slotA": {
          "label": "ទឹកខ្មេះ",
          "result": "ក្លិនឆួល (អាស៊ីត)",
          "desc": "CH₃COOH"
        },
        "slotB": {
          "label": "ទឹកកកក្ដៅ",
          "result": "គ្រីស្តាល់កម្មបញ្ចេញកម្ដៅ",
          "desc": "សូដ្យូមអាសេតាត"
        }
      },
      "level3": {
        "config": "ត្រីកោណប្លង់ (កាបុកស៊ីល)",
        "oxidation": "C គឺ +3 (កាបុកស៊ីល)",
        "ionicRadius": "162 pm",
        "hydrationEnthalpy": "-400 kJ/mol",
        "coordination": "ចតុមុខ (មេទីល) + ប្លង់ (កាបុកស៊ីល)"
      },
      "level4": {
        "discoveryYear": "សម័យបុរាណ",
        "discoveredBy": "វប្បធម៌ផ្សេងៗ",
        "namedBy": "ឡាតាំង Acetum (ទឹកខ្មេះ)",
        "stse": [
          "ដំណើរការផ្អាប់ (ជីវបច្ចេកវិទ្យា)",
          "ប្លាស្ទិកដែលអាចរលាយក្នុងធម្មជាតិបាន។"
        ],
        "commonUses": [
          "ទឹកខ្មេះ (ម្ហូបអាហារ)",
          "កញ្ចប់កម្ដៅដៃ (ទឹកកកក្ដៅ)",
          "វាយនភណ្ឌ។"
        ],
        "hazards": [
          "អាស៊ីតកំហាប់ខ្ពស់ស៊ីរូងកាត់។"
        ]
      }
    }
  },
  "cn_minus": {
    "name": "ស៊ីយានួរ",
    "customData": {
      "level1": {
        "type": "ហាឡូហ្សែនក្លែងមានជាតិពុល",
        "source": "អាស៊ីតព្រូស៊ិក (HCN) - ការបាត់បង់ 1 H⁺",
        "phase": "សូលុយស្យុងទឹក (aq) - គ្មានពណ៌",
        "valence": "10 (អ៊ីសូអេឡិចត្រុងជាមួយ N₂)",
        "keyCompounds": [
          { "formula": "NaCN", "name": "ការចម្រាញ់យករ៉ែមាស" },
          { "formula": "KCN", "name": "ថ្នាំពុល" }
        ]
      },
      "level2": {
        "molarMass": "26.02 g/mol",
        "subatomic": "1 C + 1 N | Charge -1",
        "statusBanner": "⚠️ ជាតិពុលកម្រិតធ្ងន់ធ្ងរខ្លាំង",
        "slotA": {
          "label": "ជាតិពុល",
          "result": "បញ្ឈប់ដង្ហើមកោសិកា",
          "desc": "រារាំងស៊ីតូក្រូម"
        },
        "slotB": {
          "label": "ការរំលាយចម្រាញ់",
          "result": "រំលាយមាស",
          "desc": "កុំផ្លិច Au(CN)₂⁻"
        }
      },
      "level3": {
        "config": "លីនេអ៊ែរ",
        "oxidation": "C គឺ +2",
        "ionicRadius": "191 pm",
        "hydrationEnthalpy": "-350 kJ/mol",
        "coordination": "លីនេអ៊ែរ (សម្ព័ន្ធបី)"
      },
      "level4": {
        "discoveryYear": "1782",
        "discoveredBy": "Scheele",
        "namedBy": "ក្រិក Kyanos (ពណ៌ខៀវចាស់)",
        "stse": [
          "សីលធម៌នៃការធ្វើអាជីវកម្មរ៉ែ (ការកំពប់ធ្លាយ)",
          "ការបំពុលបរិស្ថាន។"
        ],
        "commonUses": [
          "ការចម្រាញ់យករ៉ែមាស",
          "ការស្រោបដោយចរន្តអគ្គិសនី។"
        ],
        "hazards": [
          "បណ្ដាលឱ្យស្លាប់ (រារាំងដង្ហើមកោសិកា)។"
        ]
      }
    }
  }
};
