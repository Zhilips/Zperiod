// Electron affinity added for educational display.
// Source strategy: broad table values from PeriodicTable.com / Wolfram ElementData; missing values kept as N/A.

export const finallyData = {
  "1": {
    "id": 1,
    "symbol": "H",
    "name": "Hydrogen",
    "level1_basic": {
      "type": "Ikke-metall",
      "group": 1,
      "period": "1",
      "phaseAtSTP": "Gass",
      "valenceElectrons": "1",
      "commonIons": "H⁺ (Hydrogenion), H⁻ (Hydrid)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "1.008",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 1,
      "electronsNeutral": 1,
      "naturalIsotopes": [
        {
          "name": "H-1",
          "neutron": "0n",
          "percent": "Stabil (99.98%)"
        },
        {
          "name": "H-2",
          "neutron": "1n",
          "percent": "Stabil (0.02%)"
        },
        {
          "name": "H-3",
          "neutron": "2n",
          "percent": "Radioaktiv (spormengde)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "1s¹",
        "oxidationStates": {
          "common": [
            "+1",
            "-1"
          ],
          "possible": [
            "0"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.2,
        "firstIonization": "1312 kJ/mol",
        "density": "0.08988 g/L",
        "meltingPoint": "-259.16°C",
        "boilingPoint": "-252.87°C",
        "electronAffinity": "72.8 kJ/mol",
        "atomicRadius": "53 pm",
        "specificHeat": "14.3000 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1766",
        "discoveredBy": "Henry Cavendish",
        "namedBy": "Antoine Lavoisier"
      },
      "stseContext": [
        "Energiomstilling (brenselceller)",
        "Hydrogen som energibærer",
        "Tungtvann (D₂O) i CANDU-reaktorer"
      ],
      "commonUses": [
        "Ammoniakkproduksjon",
        "Hydrogenering"
      ],
      "hazards": [
        "Svært brannfarlig",
        "Eksplosjonsfare"
      ]
    }
  },
  "2": {
    "id": 2,
    "symbol": "He",
    "name": "Helium",
    "level1_basic": {
      "type": "Edelgass",
      "group": 18,
      "period": "1",
      "phaseAtSTP": "Gass",
      "valenceElectrons": "2",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "0"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "4.0026",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 2,
      "electronsNeutral": 2,
      "naturalIsotopes": [
        {
          "name": "He-3",
          "neutron": "1n",
          "percent": "Stabil (0.0001%)"
        },
        {
          "name": "He-4",
          "neutron": "2n",
          "percent": "Stabil (99.9999%)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "1s²",
        "oxidationStates": {
          "common": [
            "0"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "2372 kJ/mol",
        "density": "0.1786 g/L",
        "meltingPoint": "0.95 K (at 2.5 MPa)",
        "boilingPoint": "-268.93°C",
        "electronAffinity": "N/A",
        "atomicRadius": "31 pm",
        "specificHeat": "5.1931 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1868 (spektroskopisk); 1895 (isolert)",
        "discoveredBy": "William Ramsay, Per Teodor Cleve",
        "namedBy": "Lockyer & Frankland"
      },
      "stseContext": [
        "Kryoteknikk (supermagneter i MR)",
        "Bevaring av ikke-fornybare ressurser"
      ],
      "commonUses": [
        "Kjøling av MR-maskiner",
        "Løftegass (ballonger)",
        "Dekkgass (sveising)"
      ],
      "hazards": [
        "Kvelningsfare i trange rom"
      ]
    }
  },
  "3": {
    "id": 3,
    "symbol": "Li",
    "name": "Litium",
    "level1_basic": {
      "type": "Alkalimetall",
      "group": 1,
      "period": "2",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "1",
      "commonIons": "Li⁺ (Litium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "6.941",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 3,
      "electronsNeutral": 3,
      "naturalIsotopes": [
        {
          "name": "Li-6",
          "neutron": "3n",
          "percent": "Stabil (7.6%)"
        },
        {
          "name": "Li-7",
          "neutron": "4n",
          "percent": "Stabil (92.4%)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[He] 2s¹",
        "oxidationStates": {
          "common": [
            "+1"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 0.98,
        "firstIonization": "520 kJ/mol",
        "density": "0.534 g/cm³",
        "meltingPoint": "180.5°C",
        "boilingPoint": "1342°C",
        "electronAffinity": "59.6 kJ/mol",
        "atomicRadius": "167 pm",
        "specificHeat": "3.5700 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1817",
        "discoveredBy": "Johan August Arfwedson",
        "namedBy": "Jöns Jakob Berzelius"
      },
      "stseContext": [
        "Batteriteknologi (elbilrevolusjonen)",
        "Psykisk helse (stemningsstabiliserende medisin)"
      ],
      "commonUses": [
        "Litiumionbatterier",
        "Keramikk",
        "Smøremidler"
      ],
      "hazards": [
        "Reagerer kraftig med vann",
        "Etsende"
      ]
    }
  },
  "4": {
    "id": 4,
    "symbol": "Be",
    "name": "Beryllium",
    "level1_basic": {
      "type": "Jordalkalimetall",
      "group": 2,
      "period": "2",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "2",
      "commonIons": "Be²⁺ (Beryllium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "9.0122",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 4,
      "electronsNeutral": 4,
      "naturalIsotopes": [
        {
          "name": "Be-9",
          "neutron": "5n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[He] 2s²",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 1.57,
        "firstIonization": "900 kJ/mol",
        "density": "1.85 g/cm³",
        "meltingPoint": "1287°C",
        "boilingPoint": "2469°C",
        "electronAffinity": "N/A",
        "atomicRadius": "112 pm",
        "specificHeat": "1.8200 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1798",
        "discoveredBy": "Louis-Nicolas Vauquelin",
        "namedBy": "Friedrich Wöhler"
      },
      "stseContext": [
        "Romfartsteknologi (speilene i James Webb-teleskopet)",
        "Kjernefysikk (nøytronreflektor)"
      ],
      "commonUses": [
        "Røntgenvinduer",
        "Gnistfrie verktøy (legeringer)"
      ],
      "hazards": [
        "Svært giftig (berylliose)",
        "Kreftframkallende"
      ]
    }
  },
  "5": {
    "id": 5,
    "symbol": "B",
    "name": "Bor",
    "level1_basic": {
      "type": "Halvmetall",
      "group": 13,
      "period": "2",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "3",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "10.81",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 5,
      "electronsNeutral": 5,
      "naturalIsotopes": [
        {
          "name": "B-10",
          "neutron": "5n",
          "percent": "Stabil (19.9%)"
        },
        {
          "name": "B-11",
          "neutron": "6n",
          "percent": "Stabil (80.1%)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[He] 2s² 2p¹",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+1",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.04,
        "firstIonization": "801 kJ/mol",
        "density": "2.34 g/cm³",
        "meltingPoint": "2076°C",
        "boilingPoint": "3927°C",
        "electronAffinity": "26.7 kJ/mol",
        "atomicRadius": "87 pm",
        "specificHeat": "1.0300 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1808",
        "discoveredBy": "Gay-Lussac & Thénard (og Davy)",
        "namedBy": "Avledet av «boraks»"
      },
      "stseContext": [
        "Landbruk (viktig plantenæringsstoff)",
        "Atomsikkerhet (kontrollstaver)"
      ],
      "commonUses": [
        "Pyrex-glass (borosilikat)",
        "Glassfiber",
        "Vaskemidler"
      ],
      "hazards": [
        "Lav giftighet som rent grunnstoff",
        "noen forbindelser er giftige"
      ]
    },
    "chemistryNotes": "Bor danner ikke et enkelt B³⁺-ion i løsning. Kjemien domineres av kovalente bindinger, særlig i borater (BO₃³⁻, B₄O₇²⁻) og borhydrider."
  },
  "6": {
    "id": 6,
    "symbol": "C",
    "name": "Karbon",
    "level1_basic": {
      "type": "Ikke-metall",
      "group": 14,
      "period": "2",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "4",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "-4, +4"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "12.011",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 6,
      "electronsNeutral": 6,
      "naturalIsotopes": [
        {
          "name": "C-12",
          "neutron": "6n",
          "percent": "Stabil (98.9%)"
        },
        {
          "name": "C-13",
          "neutron": "7n",
          "percent": "Stabil (1.1%)"
        },
        {
          "name": "C-14",
          "neutron": "8n",
          "percent": "Radioaktiv (spormengde)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[He] 2s² 2p²",
        "oxidationStates": {
          "common": [
            "-4",
            "+4"
          ],
          "possible": [
            "-3",
            "-2",
            "-1",
            "+1",
            "+2",
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.55,
        "firstIonization": "1086 kJ/mol",
        "density": "2.26 g/cm³ (grafitt)",
        "meltingPoint": "~3642°C (sublimerer)",
        "boilingPoint": "N/A",
        "electronAffinity": "153.9 kJ/mol",
        "atomicRadius": "67 pm",
        "specificHeat": "0.7100 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "Forhistorisk",
        "discoveredBy": "Oldtidssivilisasjoner",
        "namedBy": "Antoine Lavoisier"
      },
      "stseContext": [
        "Klimaendringer (karbonkretsløpet)",
        "Organisk kjemi (grunnlaget for alt liv)",
        "Karbondatering"
      ],
      "commonUses": [
        "Stålproduksjon",
        "Filtre",
        "Edelstener",
        "Drivstoff"
      ],
      "hazards": [
        "CO/CO₂ fra forbrenning",
        "innånding av støv"
      ]
    },
    "chemistryNotes": "Karbon danner ikke enkle enatomige ioner. C⁴⁻ (metanid) finnes bare i noen få ioniske karbider (f.eks. Al₄C₃). Karbonkjemien er nesten helt kovalent."
  },
  "7": {
    "id": 7,
    "symbol": "N",
    "name": "Nitrogen",
    "level1_basic": {
      "type": "Ikke-metall",
      "group": 15,
      "period": "2",
      "phaseAtSTP": "Gass",
      "valenceElectrons": "5",
      "commonIons": "N³⁻ (Nitrid)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "14.007",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 7,
      "electronsNeutral": 7,
      "naturalIsotopes": [
        {
          "name": "N-14",
          "neutron": "7n",
          "percent": "Stabil"
        },
        {
          "name": "N-15",
          "neutron": "8n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[He] 2s² 2p³",
        "oxidationStates": {
          "common": [
            "-3",
            "+3",
            "+5"
          ],
          "possible": [
            "+1",
            "+2",
            "+4"
          ]
        }
      },
      "physical": {
        "electronegativity": 3.04,
        "firstIonization": "1402 kJ/mol",
        "density": "1.251 g/L",
        "meltingPoint": "-210.0°C",
        "boilingPoint": "-195.79°C",
        "electronAffinity": "7 kJ/mol",
        "atomicRadius": "56 pm",
        "specificHeat": "1.0400 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1772",
        "discoveredBy": "Daniel Rutherford",
        "namedBy": "Jean-Antoine Chaptal"
      },
      "stseContext": [
        "Landbruk (Haber-Bosch-prosessen/gjødsel)",
        "Kryoteknikk (flytende N₂)"
      ],
      "commonUses": [
        "Gjødsel",
        "Sprengstoff",
        "Matemballasje (inert atmosfære)"
      ],
      "hazards": [
        "Kvelende (fortrenger oksygen)"
      ]
    }
  },
  "8": {
    "id": 8,
    "symbol": "O",
    "name": "Oksygen",
    "level1_basic": {
      "type": "Ikke-metall",
      "group": 16,
      "period": "2",
      "phaseAtSTP": "Gass",
      "valenceElectrons": "6",
      "commonIons": "O²⁻ (Oksid)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "15.999",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 8,
      "electronsNeutral": 8,
      "naturalIsotopes": [
        {
          "name": "O-16",
          "neutron": "8n",
          "percent": "Stabil (99.76%)"
        },
        {
          "name": "O-17",
          "neutron": "9n",
          "percent": "Stabil (0.04%)"
        },
        {
          "name": "O-18",
          "neutron": "10n",
          "percent": "Stabil (0.20%)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[He] 2s² 2p⁴",
        "oxidationStates": {
          "common": [
            "-2"
          ],
          "possible": [
            "-1",
            "0",
            "+1",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 3.44,
        "firstIonization": "1314 kJ/mol",
        "density": "1.429 g/L",
        "meltingPoint": "-218.79°C",
        "boilingPoint": "-182.96°C",
        "electronAffinity": "141 kJ/mol",
        "atomicRadius": "48 pm",
        "specificHeat": "0.9190 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1774",
        "discoveredBy": "Joseph Priestley / Carl Wilhelm Scheele",
        "namedBy": "Antoine Lavoisier"
      },
      "stseContext": [
        "Celleånding",
        "Forbrenningsmotorer",
        "Beskyttelse av ozonlaget"
      ],
      "commonUses": [
        "Stålproduksjon",
        "Livsstøttende medisinsk utstyr",
        "Vannbehandling"
      ],
      "hazards": [
        "Oksidasjonsmiddel (får branner til å blusse opp)"
      ]
    }
  },
  "9": {
    "id": 9,
    "symbol": "F",
    "name": "Fluor",
    "level1_basic": {
      "type": "Halogen",
      "group": 17,
      "period": "2",
      "phaseAtSTP": "Gass",
      "valenceElectrons": "7",
      "commonIons": "F⁻ (Fluorid)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "18.998",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 9,
      "electronsNeutral": 9,
      "naturalIsotopes": [
        {
          "name": "F-19",
          "neutron": "10n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[He] 2s² 2p⁵",
        "oxidationStates": {
          "common": [
            "-1"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 3.98,
        "firstIonization": "1681 kJ/mol",
        "density": "1.696 g/L",
        "meltingPoint": "-219.67°C",
        "boilingPoint": "-188.11°C",
        "electronAffinity": "328 kJ/mol",
        "atomicRadius": "42 pm",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1886",
        "discoveredBy": "Henri Moissan",
        "namedBy": "Humphry Davy (foreslo navnet)"
      },
      "stseContext": [
        "Tannhelse (fluor i drikkevann)",
        "Kjernebrensel (anriking med UF₆)"
      ],
      "commonUses": [
        "Teflon (PTFE)",
        "Tannkrem",
        "Kjølemidler"
      ],
      "hazards": [
        "Svært giftig",
        "Etsende",
        "Reagerer med nesten alt"
      ]
    }
  },
  "10": {
    "id": 10,
    "symbol": "Ne",
    "name": "Neon",
    "level1_basic": {
      "type": "Edelgass",
      "group": 18,
      "period": "2",
      "phaseAtSTP": "Gass",
      "valenceElectrons": "8",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "0"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "20.180",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 10,
      "electronsNeutral": 10,
      "naturalIsotopes": [
        {
          "name": "Ne-20",
          "neutron": "10n",
          "percent": "Stabil (90.5%)"
        },
        {
          "name": "Ne-21",
          "neutron": "11n",
          "percent": "Stabil (0.27%)"
        },
        {
          "name": "Ne-22",
          "neutron": "12n",
          "percent": "Stabil (9.25%)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[He] 2s² 2p⁶",
        "oxidationStates": {
          "common": [
            "0"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "2080 kJ/mol",
        "density": "0.9002 g/L",
        "meltingPoint": "-248.59°C",
        "boilingPoint": "-246.05°C",
        "electronAffinity": "N/A",
        "atomicRadius": "38 pm",
        "specificHeat": "1.0300 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1898",
        "discoveredBy": "William Ramsay & Morris Travers",
        "namedBy": "Ramsay (fra gresk neos)"
      },
      "stseContext": [
        "Lysteknologi",
        "Lasere"
      ],
      "commonUses": [
        "Neonskilt",
        "Høyspenningsindikatorer",
        "Kryoteknikk"
      ],
      "hazards": [
        "Kvelende gass"
      ]
    }
  },
  "11": {
    "id": 11,
    "symbol": "Na",
    "name": "Natrium",
    "level1_basic": {
      "type": "Alkalimetall",
      "group": 1,
      "period": "3",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "1",
      "commonIons": "Na⁺ (Natrium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "22.990",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 11,
      "electronsNeutral": 11,
      "naturalIsotopes": [
        {
          "name": "Na-23",
          "neutron": "12n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ne] 3s¹",
        "oxidationStates": {
          "common": [
            "+1"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 0.93,
        "firstIonization": "496 kJ/mol",
        "density": "0.968 g/cm³",
        "meltingPoint": "97.79°C",
        "boilingPoint": "883°C",
        "electronAffinity": "52.8 kJ/mol",
        "atomicRadius": "190 pm",
        "specificHeat": "1.2300 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1807",
        "discoveredBy": "Humphry Davy",
        "namedBy": "Humphry Davy"
      },
      "stseContext": [
        "Menneskets biologi (nerveimpulser)",
        "Kjernereaktorer (kjølemiddel i hurtigreaktorer)"
      ],
      "commonUses": [
        "Bordsalt (NaCl)",
        "Gatelys",
        "Såpeproduksjon"
      ],
      "hazards": [
        "Reagerer voldsomt med vann"
      ]
    }
  },
  "12": {
    "id": 12,
    "symbol": "Mg",
    "name": "Magnesium",
    "level1_basic": {
      "type": "Jordalkalimetall",
      "group": 2,
      "period": "3",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "2",
      "commonIons": "Mg²⁺ (Magnesium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "24.305",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 12,
      "electronsNeutral": 12,
      "naturalIsotopes": [
        {
          "name": "Mg-24",
          "neutron": "12n",
          "percent": "Stabil (78.99%)"
        },
        {
          "name": "Mg-25",
          "neutron": "13n",
          "percent": "Stabil (10.00%)"
        },
        {
          "name": "Mg-26",
          "neutron": "14n",
          "percent": "Stabil (11.01%)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ne] 3s²",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 1.31,
        "firstIonization": "738 kJ/mol",
        "density": "1.74 g/cm³",
        "meltingPoint": "650°C",
        "boilingPoint": "1090°C",
        "electronAffinity": "N/A",
        "atomicRadius": "145 pm",
        "specificHeat": "1.0200 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1755 (påvist); 1808 (isolert)",
        "discoveredBy": "Joseph Black (påvist); Humphry Davy (isolert)",
        "namedBy": "Avledet av distriktet Magnesia"
      },
      "stseContext": [
        "Fotosyntese (sentrum i klorofyll)",
        "Lette legeringer"
      ],
      "commonUses": [
        "Fly- og romfartslegeringer",
        "Nødbluss/fyrverkeri",
        "Syrenøytraliserende midler"
      ],
      "hazards": [
        "Brannfarlig (metallbrann er vanskelig å slukke)"
      ]
    }
  },
  "13": {
    "id": 13,
    "symbol": "Al",
    "name": "Aluminium",
    "level1_basic": {
      "type": "Ettovergangsmetall",
      "group": 13,
      "period": "3",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "3",
      "commonIons": "Al³⁺ (Aluminium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "26.982",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 13,
      "electronsNeutral": 13,
      "naturalIsotopes": [
        {
          "name": "Al-27",
          "neutron": "14n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ne] 3s² 3p¹",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+1"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.61,
        "firstIonization": "578 kJ/mol",
        "density": "2.70 g/cm³",
        "meltingPoint": "660.3°C",
        "boilingPoint": "2519°C",
        "electronAffinity": "42.5 kJ/mol",
        "atomicRadius": "118 pm",
        "specificHeat": "0.8970 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1825",
        "discoveredBy": "Hans Christian Ørsted",
        "namedBy": "Humphry Davy"
      },
      "stseContext": [
        "Gjenvinning (kan gjenvinnes i det uendelige)",
        "Effektiv transport (vektreduksjon)"
      ],
      "commonUses": [
        "Flykonstruksjoner",
        "Bokser/folie",
        "Kraftledninger"
      ],
      "hazards": [
        "Støv er brannfarlig/eksplosivt"
      ]
    }
  },
  "14": {
    "id": 14,
    "symbol": "Si",
    "name": "Silisium",
    "level1_basic": {
      "type": "Halvmetall",
      "group": 14,
      "period": "3",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "4",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "-4, +4"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "28.085",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 14,
      "electronsNeutral": 14,
      "naturalIsotopes": [
        {
          "name": "Si-28",
          "neutron": "14n",
          "percent": "Stabil"
        },
        {
          "name": "Si-29",
          "neutron": "15n",
          "percent": "Stabil"
        },
        {
          "name": "Si-30",
          "neutron": "16n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ne] 3s² 3p²",
        "oxidationStates": {
          "common": [
            "-4",
            "+4"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.9,
        "firstIonization": "787 kJ/mol",
        "density": "2.33 g/cm³",
        "meltingPoint": "1414°C",
        "boilingPoint": "3265°C",
        "electronAffinity": "133.6 kJ/mol",
        "atomicRadius": "111 pm",
        "specificHeat": "0.7050 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1824",
        "discoveredBy": "Jöns Jakob Berzelius",
        "namedBy": "Thomas Thomson"
      },
      "stseContext": [
        "Den digitale tidsalderen (halvledere/mikrobrikker)",
        "Solenergi (solceller)"
      ],
      "commonUses": [
        "Elektronikk",
        "Glass/betong (som silikater)",
        "Silikoner"
      ],
      "hazards": [
        "Silikose (langvarig innånding av støv)"
      ]
    },
    "chemistryNotes": "Silisium danner ikke enkle Si⁴⁻- eller Si⁴⁺-ioner. Kjemien domineres av kovalente bindinger, særlig i silikater (SiO₄⁴⁻) og silikoner."
  },
  "15": {
    "id": 15,
    "symbol": "P",
    "name": "Fosfor",
    "level1_basic": {
      "type": "Ikke-metall",
      "group": 15,
      "period": "3",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "5",
      "commonIons": "P³⁻ (Fosfid)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "30.974",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 15,
      "electronsNeutral": 15,
      "naturalIsotopes": [
        {
          "name": "P-31",
          "neutron": "16n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ne] 3s² 3p³",
        "oxidationStates": {
          "common": [
            "-3",
            "+3",
            "+5"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 2.19,
        "firstIonization": "1012 kJ/mol",
        "density": "1.82 g/cm³ (hvit fosfor)",
        "meltingPoint": "44.15°C (hvit fosfor)",
        "boilingPoint": "280.5°C (hvit fosfor)",
        "electronAffinity": "71 kJ/mol",
        "atomicRadius": "98 pm",
        "specificHeat": "0.7690 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1669",
        "discoveredBy": "Hennig Brand",
        "namedBy": "Fra gresk for «lysbærer»"
      },
      "stseContext": [
        "Landbruk (viktig gjødsel)",
        "Biologi (DNA-ryggraden/ATP)",
        "Overgjødsling (eutrofiering)"
      ],
      "commonUses": [
        "Gjødsel",
        "Fyrstikkesker (rød fosfor)",
        "Stålproduksjon"
      ],
      "hazards": [
        "Hvit fosfor er svært giftig og selvantenner i luft"
      ]
    }
  },
  "16": {
    "id": 16,
    "symbol": "S",
    "name": "Svovel",
    "level1_basic": {
      "type": "Ikke-metall",
      "group": 16,
      "period": "3",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "6",
      "commonIons": "S²⁻ (Sulfid)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "32.06",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 16,
      "electronsNeutral": 16,
      "naturalIsotopes": [
        {
          "name": "S-32",
          "neutron": "16n",
          "percent": "Stabil"
        },
        {
          "name": "S-33",
          "neutron": "17n",
          "percent": "Stabil"
        },
        {
          "name": "S-34",
          "neutron": "18n",
          "percent": "Stabil"
        },
        {
          "name": "S-36",
          "neutron": "20n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ne] 3s² 3p⁴",
        "oxidationStates": {
          "common": [
            "-2",
            "+4",
            "+6"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.58,
        "firstIonization": "1000 kJ/mol",
        "density": "2.07 g/cm³",
        "meltingPoint": "115.2°C",
        "boilingPoint": "444.6°C",
        "electronAffinity": "200 kJ/mol",
        "atomicRadius": "88 pm",
        "specificHeat": "0.7050 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "Forhistorisk",
        "discoveredBy": "Oldtidssivilisasjoner",
        "namedBy": "Antoine Lavoisier (fastslo at det var et grunnstoff)"
      },
      "stseContext": [
        "Industrikjemi (produksjon av svovelsyre)",
        "Miljøfag (sur nedbør/SO₂)"
      ],
      "commonUses": [
        "Gjødsel",
        "Krutt",
        "Vulkanisering av gummi"
      ],
      "hazards": [
        "SO₂-gass er giftig og etsende"
      ]
    }
  },
  "17": {
    "id": 17,
    "symbol": "Cl",
    "name": "Klor",
    "level1_basic": {
      "type": "Halogen",
      "group": 17,
      "period": "3",
      "phaseAtSTP": "Gass",
      "valenceElectrons": "7",
      "commonIons": "Cl⁻ (Klorid)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "35.45",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 17,
      "electronsNeutral": 17,
      "naturalIsotopes": [
        {
          "name": "Cl-35",
          "neutron": "18n",
          "percent": "Stabil (75.8%)"
        },
        {
          "name": "Cl-37",
          "neutron": "20n",
          "percent": "Stabil (24.2%)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ne] 3s² 3p⁵",
        "oxidationStates": {
          "common": [
            "-1",
            "+1",
            "+5",
            "+7"
          ],
          "possible": [
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": 3.16,
        "firstIonization": "1251 kJ/mol",
        "density": "3.21 g/L",
        "meltingPoint": "-101.5°C",
        "boilingPoint": "-34.0°C",
        "electronAffinity": "349 kJ/mol",
        "atomicRadius": "79 pm",
        "specificHeat": "0.4782 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1774",
        "discoveredBy": "Carl Wilhelm Scheele",
        "namedBy": "Humphry Davy (fra gresk chloros)"
      },
      "stseContext": [
        "Folkehelse (klorering/desinfeksjon av vann)",
        "Kjemisk krigføring (kvelende gass i første verdenskrig)"
      ],
      "commonUses": [
        "PVC (plast)",
        "Blekemiddel",
        "Vannrensing"
      ],
      "hazards": [
        "Svært giftig gass",
        "Irriterer luftveiene"
      ]
    }
  },
  "18": {
    "id": 18,
    "symbol": "Ar",
    "name": "Argon",
    "level1_basic": {
      "type": "Edelgass",
      "group": 18,
      "period": "3",
      "phaseAtSTP": "Gass",
      "valenceElectrons": "8",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "0"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "39.948",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 18,
      "electronsNeutral": 18,
      "naturalIsotopes": [
        {
          "name": "Ar-36",
          "neutron": "18n",
          "percent": "Stabil (0.334%)"
        },
        {
          "name": "Ar-38",
          "neutron": "20n",
          "percent": "Stabil (0.063%)"
        },
        {
          "name": "Ar-40",
          "neutron": "22n",
          "percent": "Stabil (99.60%)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ne] 3s² 3p⁶",
        "oxidationStates": {
          "common": [
            "0"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "1521 kJ/mol",
        "density": "1.78 g/L",
        "meltingPoint": "-189.4°C",
        "boilingPoint": "-185.8°C",
        "electronAffinity": "N/A",
        "atomicRadius": "71 pm",
        "specificHeat": "0.5203 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1894",
        "discoveredBy": "Lord Rayleigh & William Ramsay",
        "namedBy": "Fra gresk argos (lat/uvirksom)"
      },
      "stseContext": [
        "Konservering (museumsdokumenter oppbevares i argon)",
        "Atmosfæreforskning"
      ],
      "commonUses": [
        "Sveising (dekkgass)",
        "Glødepærer",
        "Isolerglassvinduer"
      ],
      "hazards": [
        "Kvelningsfare i trange rom"
      ]
    }
  },
  "19": {
    "id": 19,
    "symbol": "K",
    "name": "Kalium",
    "level1_basic": {
      "type": "Alkalimetall",
      "group": 1,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "1",
      "commonIons": "K⁺ (Kalium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "39.098",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 19,
      "electronsNeutral": 19,
      "naturalIsotopes": [
        {
          "name": "K-39",
          "neutron": "20n",
          "percent": "Stabil (93.26%)"
        },
        {
          "name": "K-40",
          "neutron": "21n",
          "percent": "Radioaktiv (0.012%)"
        },
        {
          "name": "K-41",
          "neutron": "22n",
          "percent": "Stabil (6.73%)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 4s¹",
        "oxidationStates": {
          "common": [
            "+1"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 0.82,
        "firstIonization": "419 kJ/mol",
        "density": "0.862 g/cm³",
        "meltingPoint": "63.5°C",
        "boilingPoint": "759°C",
        "electronAffinity": "48.4 kJ/mol",
        "atomicRadius": "243 pm",
        "specificHeat": "0.7570 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1807",
        "discoveredBy": "Humphry Davy",
        "namedBy": "Humphry Davy (fra «pottaske»)"
      },
      "stseContext": [
        "Landbruk (NPK-gjødsel)",
        "Geologi (K-Ar-datering)",
        "Biologi (nervesignaler)"
      ],
      "commonUses": [
        "Gjødsel",
        "Såper",
        "Krutt (KNO₃)"
      ],
      "hazards": [
        "Reagerer voldsomt med vann"
      ]
    }
  },
  "20": {
    "id": 20,
    "symbol": "Ca",
    "name": "Kalsium",
    "level1_basic": {
      "type": "Jordalkalimetall",
      "group": 2,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "2",
      "commonIons": "Ca²⁺ (Kalsium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "40.078",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 20,
      "electronsNeutral": 20,
      "naturalIsotopes": [
        {
          "name": "Ca-40",
          "neutron": "20n",
          "percent": "Stabil (96.94%)"
        },
        {
          "name": "Ca-42",
          "neutron": "22n",
          "percent": "Stabil (0.647%)"
        },
        {
          "name": "Ca-43",
          "neutron": "23n",
          "percent": "Stabil (0.135%)"
        },
        {
          "name": "Ca-44",
          "neutron": "24n",
          "percent": "Stabil (2.086%)"
        },
        {
          "name": "Ca-48",
          "neutron": "28n",
          "percent": "Radioaktiv (0.187%)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 4s²",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 1,
        "firstIonization": "590 kJ/mol",
        "density": "1.55 g/cm³",
        "meltingPoint": "842°C",
        "boilingPoint": "1484°C",
        "electronAffinity": "2.37 kJ/mol",
        "atomicRadius": "194 pm",
        "specificHeat": "0.6310 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1808",
        "discoveredBy": "Humphry Davy",
        "namedBy": "Fra latin calx (kalk)"
      },
      "stseContext": [
        "Byggebransjen (betong-/sementkjemi)",
        "Menneskekroppen (bein og tenner)"
      ],
      "commonUses": [
        "Sement",
        "Stålproduksjon (avsvovling)",
        "Kosttilskudd"
      ],
      "hazards": [
        "Reagerer med vann (langsomt sammenlignet med Na/K)"
      ]
    }
  },
  "21": {
    "id": 21,
    "symbol": "Sc",
    "name": "Skandium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 3,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Sc³⁺ (Skandium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "44.956",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 21,
      "electronsNeutral": 21,
      "naturalIsotopes": [
        {
          "name": "Sc-45",
          "neutron": "24n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d¹ 4s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2",
            "+1"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.36,
        "firstIonization": "633 kJ/mol",
        "density": "2.985 g/cm³",
        "meltingPoint": "1541°C",
        "boilingPoint": "2836°C",
        "electronAffinity": "18.1 kJ/mol",
        "atomicRadius": "184 pm",
        "specificHeat": "0.5670 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1879",
        "discoveredBy": "Lars Fredrik Nilson",
        "namedBy": "Fra latin Scandia (Skandinavia)"
      },
      "stseContext": [
        "Bekreftet forutsigelse (Mendelejev forutsa det som «eka-bor»)"
      ],
      "commonUses": [
        "Flylegeringer (aluminium-scandium i MiG-jagerfly)",
        "Stadionbelysning"
      ],
      "hazards": [
        "Støv av grunnstoffet er brannfarlig"
      ]
    }
  },
  "22": {
    "id": 22,
    "symbol": "Ti",
    "name": "Titan",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 4,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ti³⁺ (Titan(III)), Ti⁴⁺ (Titan(IV))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "47.867",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 22,
      "electronsNeutral": 22,
      "naturalIsotopes": [
        {
          "name": "Ti-46",
          "neutron": "24n",
          "percent": "Stabil"
        },
        {
          "name": "Ti-47",
          "neutron": "25n",
          "percent": "Stabil"
        },
        {
          "name": "Ti-48",
          "neutron": "26n",
          "percent": "Stabil"
        },
        {
          "name": "Ti-49",
          "neutron": "27n",
          "percent": "Stabil"
        },
        {
          "name": "Ti-50",
          "neutron": "28n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d² 4s²",
        "oxidationStates": {
          "common": [
            "+4"
          ],
          "possible": [
            "+3",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.54,
        "firstIonization": "659 kJ/mol",
        "density": "4.507 g/cm³",
        "meltingPoint": "1668°C",
        "boilingPoint": "3287°C",
        "electronAffinity": "7.6 kJ/mol",
        "atomicRadius": "176 pm",
        "specificHeat": "0.5200 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1791",
        "discoveredBy": "William Gregor",
        "namedBy": "Martin Heinrich Klaproth (etter titanene i mytologien)"
      },
      "stseContext": [
        "Medisinsk teknologi (biokompatible implantater)",
        "Fly og romfart (høy styrke i forhold til vekt)"
      ],
      "commonUses": [
        "Leddproteser",
        "Flymotorer",
        "Pigment (TiO₂)"
      ],
      "hazards": [
        "Ikke giftig (biologisk inert)"
      ]
    }
  },
  "23": {
    "id": 23,
    "symbol": "V",
    "name": "Vanadium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 5,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "V²⁺ (Vanadium(II)), V³⁺ (Vanadium(III))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "50.942",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 23,
      "electronsNeutral": 23,
      "naturalIsotopes": [
        {
          "name": "V-50",
          "neutron": "27n",
          "percent": "Radioaktiv"
        },
        {
          "name": "V-51",
          "neutron": "28n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d³ 4s²",
        "oxidationStates": {
          "common": [
            "+5",
            "+4",
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.63,
        "firstIonization": "651 kJ/mol",
        "density": "6.11 g/cm³",
        "meltingPoint": "1910°C",
        "boilingPoint": "3407°C",
        "electronAffinity": "50.6 kJ/mol",
        "atomicRadius": "171 pm",
        "specificHeat": "0.4890 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1801",
        "discoveredBy": "Andrés Manuel del Río",
        "namedBy": "Nils Gabriel Sefström (Vanadis, norrøn gudinne)"
      },
      "stseContext": [
        "Materialteknologi (hurtigstålverktøy)"
      ],
      "commonUses": [
        "Ferrovanadium alloys (Tools, Axles)",
        "Katalysator for svovelsyre (V₂O₅)"
      ],
      "hazards": [
        "Forbindelser (særlig V₂O₅) er giftige"
      ]
    }
  },
  "24": {
    "id": 24,
    "symbol": "Cr",
    "name": "Krom",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 6,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Cr²⁺ (Krom(II)), Cr³⁺ (Krom(III))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "51.996",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 24,
      "electronsNeutral": 24,
      "naturalIsotopes": [
        {
          "name": "Cr-50",
          "neutron": "26n",
          "percent": "Stabil"
        },
        {
          "name": "Cr-52",
          "neutron": "28n",
          "percent": "Stabil"
        },
        {
          "name": "Cr-53",
          "neutron": "29n",
          "percent": "Stabil"
        },
        {
          "name": "Cr-54",
          "neutron": "30n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d⁵ 4s¹",
        "oxidationStates": {
          "common": [
            "+3",
            "+6"
          ],
          "possible": [
            "+1",
            "+2",
            "+4",
            "+5"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.66,
        "firstIonization": "653 kJ/mol",
        "density": "7.19 g/cm³",
        "meltingPoint": "1907°C",
        "boilingPoint": "2671°C",
        "electronAffinity": "64.3 kJ/mol",
        "atomicRadius": "166 pm",
        "specificHeat": "0.4480 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1797",
        "discoveredBy": "Louis-Nicolas Vauquelin",
        "namedBy": "Fra gresk chroma (farge)"
      },
      "stseContext": [
        "Korrosjonsbeskyttelse (passivering av rustfritt stål)",
        "Miljøtoksikologi (seksverdig krom)"
      ],
      "commonUses": [
        "Rustfritt stål (minst 10.5 %)",
        "Forkromming",
        "Pigmenter"
      ],
      "hazards": [
        "Cr(VI) er kreftframkallende og svært giftig",
        "Om Cr(III) er essensielt, diskuteres i nyere forskning"
      ]
    },
    "biologicalRole": "Cr(III) ble tradisjonelt regnet som et essensielt sporstoff, men nyere gjennomganger (EFSA 2014, NAS 2001) har sådd tvil om dette; ingen klar biokjemisk funksjon er påvist.",
    "chemistryNotes": "Cr(VI)-forbindelser (kromater, dikromater) er sterke oksidasjonsmidler og kjente kreftframkallende stoffer. Cr(III) er langt mindre giftig."
  },
  "25": {
    "id": 25,
    "symbol": "Mn",
    "name": "Mangan",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 7,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Mn²⁺ (Mangan(II)), Mn³⁺ (Mangan(III))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "54.938",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 25,
      "electronsNeutral": 25,
      "naturalIsotopes": [
        {
          "name": "Mn-55",
          "neutron": "30n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d⁵ 4s²",
        "oxidationStates": {
          "common": [
            "+2",
            "+4",
            "+7"
          ],
          "possible": [
            "+1",
            "+3",
            "+5",
            "+6"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.55,
        "firstIonization": "717 kJ/mol",
        "density": "7.21 g/cm³",
        "meltingPoint": "1246°C",
        "boilingPoint": "2061°C",
        "electronAffinity": "N/A",
        "atomicRadius": "161 pm",
        "specificHeat": "0.4790 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1774",
        "discoveredBy": "Johan Gottlieb Gahn",
        "namedBy": "Avledet av Magnesia"
      },
      "stseContext": [
        "Metallurgi (avgjørende for styrken i stål)",
        "Batterier (alkaliske celler)"
      ],
      "commonUses": [
        "Stållegeringer",
        "Aluminiumsbokser",
        "Tørrbatterier (MnO₂)"
      ],
      "hazards": [
        "Manganisme (nerveskade) ved langvarig innånding av støv"
      ]
    }
  },
  "26": {
    "id": 26,
    "symbol": "Fe",
    "name": "Jern",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 8,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Fe²⁺ (Jern(II)), Fe³⁺ (Jern(III))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "55.845",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 26,
      "electronsNeutral": 26,
      "naturalIsotopes": [
        {
          "name": "Fe-54",
          "neutron": "28n",
          "percent": "Stabil"
        },
        {
          "name": "Fe-56",
          "neutron": "30n",
          "percent": "Stabil"
        },
        {
          "name": "Fe-57",
          "neutron": "31n",
          "percent": "Stabil"
        },
        {
          "name": "Fe-58",
          "neutron": "32n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d⁶ 4s²",
        "oxidationStates": {
          "common": [
            "+2",
            "+3"
          ],
          "possible": [
            "+6"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.83,
        "firstIonization": "763 kJ/mol",
        "density": "7.874 g/cm³",
        "meltingPoint": "1538°C",
        "boilingPoint": "2862°C",
        "electronAffinity": "15.7 kJ/mol",
        "atomicRadius": "156 pm",
        "specificHeat": "0.4490 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "Forhistorisk (~4000 f.Kr.)",
        "discoveredBy": "Oldtidssivilisasjoner (jernalderen)",
        "namedBy": "Fra gammelengelsk iren (symbolet Fe fra latin ferrum)"
      },
      "stseContext": [
        "Sivilisasjonsutvikling (infrastruktur av stål)",
        "Biologi (hemoglobin/oksygentransport)"
      ],
      "commonUses": [
        "Byggebransjen (stål)",
        "Kjøretøy",
        "Maskineri"
      ],
      "hazards": [
        "Lav giftighet",
        "giftig ved akutt overdose"
      ]
    }
  },
  "27": {
    "id": 27,
    "symbol": "Co",
    "name": "Kobolt",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 9,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Co²⁺ (Kobolt(II)), Co³⁺ (Kobolt(III))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "58.933",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 27,
      "electronsNeutral": 27,
      "naturalIsotopes": [
        {
          "name": "Co-59",
          "neutron": "32n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d⁷ 4s²",
        "oxidationStates": {
          "common": [
            "+2",
            "+3"
          ],
          "possible": [
            "+1",
            "+4"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.88,
        "firstIonization": "760 kJ/mol",
        "density": "8.90 g/cm³",
        "meltingPoint": "1495°C",
        "boilingPoint": "2927°C",
        "electronAffinity": "63.7 kJ/mol",
        "atomicRadius": "152 pm",
        "specificHeat": "0.4210 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1735",
        "discoveredBy": "Georg Brandt",
        "namedBy": "Fra tysk Kobold (nisse/ånd)"
      },
      "stseContext": [
        "Fornybar energi (elbilbatterier)",
        "Medisin (strålebehandling med Co-60)",
        "Biologi (vitamin B12)"
      ],
      "commonUses": [
        "Katoder i litiumionbatterier",
        "Superlegeringer (turbiner)",
        "Blå pigmenter"
      ],
      "hazards": [
        "Giftig",
        "Kan gi hudallergi"
      ]
    }
  },
  "28": {
    "id": 28,
    "symbol": "Ni",
    "name": "Nikkel",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 10,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ni²⁺ (Nikkel(II)), Ni³⁺ (Nikkel(III))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "58.693",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 28,
      "electronsNeutral": 28,
      "naturalIsotopes": [
        {
          "name": "Ni-58",
          "neutron": "30n",
          "percent": "Stabil"
        },
        {
          "name": "Ni-60",
          "neutron": "32n",
          "percent": "Stabil"
        },
        {
          "name": "Ni-61",
          "neutron": "33n",
          "percent": "Stabil"
        },
        {
          "name": "Ni-62",
          "neutron": "34n",
          "percent": "Stabil"
        },
        {
          "name": "Ni-64",
          "neutron": "36n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d⁸ 4s²",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": [
            "+1",
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.91,
        "firstIonization": "737 kJ/mol",
        "density": "8.908 g/cm³",
        "meltingPoint": "1455°C",
        "boilingPoint": "2913°C",
        "electronAffinity": "112 kJ/mol",
        "atomicRadius": "149 pm",
        "specificHeat": "0.4450 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1751",
        "discoveredBy": "Axel Fredrik Cronstedt",
        "namedBy": "Fra Kupfernickel («djevelens kopper»)"
      },
      "stseContext": [
        "Penger (mynter)",
        "Legeringer (rustfritt stål)",
        "Katalyse (hydrogenering)"
      ],
      "commonUses": [
        "Rustfritt stål",
        "Batterier",
        "Overflatebelegg",
        "Mynter"
      ],
      "hazards": [
        "Vanlig allergen (kontakteksem)"
      ]
    }
  },
  "29": {
    "id": 29,
    "symbol": "Cu",
    "name": "Kopper",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 11,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Cu⁺ (Kopper(I)), Cu²⁺ (Kopper(II))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "63.546",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 29,
      "electronsNeutral": 29,
      "naturalIsotopes": [
        {
          "name": "Cu-63",
          "neutron": "34n",
          "percent": "Stabil"
        },
        {
          "name": "Cu-65",
          "neutron": "36n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d¹⁰ 4s¹",
        "oxidationStates": {
          "common": [
            "+1",
            "+2"
          ],
          "possible": [
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.9,
        "firstIonization": "746 kJ/mol",
        "density": "8.96 g/cm³",
        "meltingPoint": "1084.6°C",
        "boilingPoint": "2562°C",
        "electronAffinity": "118.4 kJ/mol",
        "atomicRadius": "145 pm",
        "specificHeat": "0.3844 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "Forhistorisk (~9000 f.Kr.)",
        "discoveredBy": "Sivilisasjoner i Midtøsten",
        "namedBy": "Fra latin Cyprium («metallet fra Kypros»)"
      },
      "stseContext": [
        "Elektrifisering (strømnett verden over)",
        "Antibakterielle egenskaper (sykehusoverflater)"
      ],
      "commonUses": [
        "Ledninger",
        "Rørleggerarbeid",
        "Legeringer (bronse/messing)"
      ],
      "hazards": [
        "Giftig for virvelløse dyr og vannlevende organismer",
        "essensielt for mennesker"
      ]
    }
  },
  "30": {
    "id": 30,
    "symbol": "Zn",
    "name": "Sink",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 12,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "2 (d-underskallet er fullt)",
      "commonIons": "Zn²⁺ (Sink)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "65.38",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 30,
      "electronsNeutral": 30,
      "naturalIsotopes": [
        {
          "name": "Zn-64",
          "neutron": "34n",
          "percent": "Stabil"
        },
        {
          "name": "Zn-66",
          "neutron": "36n",
          "percent": "Stabil"
        },
        {
          "name": "Zn-67",
          "neutron": "37n",
          "percent": "Stabil"
        },
        {
          "name": "Zn-68",
          "neutron": "38n",
          "percent": "Stabil"
        },
        {
          "name": "Zn-70",
          "neutron": "40n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d¹⁰ 4s²",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": [
            "+1"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.65,
        "firstIonization": "906 kJ/mol",
        "density": "7.14 g/cm³",
        "meltingPoint": "419.5°C",
        "boilingPoint": "907°C",
        "electronAffinity": "N/A",
        "atomicRadius": "142 pm",
        "specificHeat": "0.3880 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "~1000 e.Kr. (India); 1746 (isolert i Europa)",
        "discoveredBy": "Indiske metallurger; Andreas Sigismund Marggraf",
        "namedBy": "Paracelsus (fra tysk Zinke)"
      },
      "stseContext": [
        "Korrosjonsbeskyttelse (offeranode)",
        "Biokjemi (enzymkofaktor)"
      ],
      "commonUses": [
        "Galvanisering av stål",
        "Trykkstøping",
        "Messinglegering"
      ],
      "hazards": [
        "Metallrøykfeber (fra sveising)"
      ]
    }
  },
  "31": {
    "id": 31,
    "symbol": "Ga",
    "name": "Gallium",
    "level1_basic": {
      "type": "Ettovergangsmetall",
      "group": 13,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "3",
      "commonIons": "Ga³⁺ (Gallium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "69.723",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 31,
      "electronsNeutral": 31,
      "naturalIsotopes": [
        {
          "name": "Ga-69",
          "neutron": "38n",
          "percent": "Stabil"
        },
        {
          "name": "Ga-71",
          "neutron": "40n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d¹⁰ 4s² 4p¹",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+1",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.81,
        "firstIonization": "579 kJ/mol",
        "density": "5.91 g/cm³",
        "meltingPoint": "29.76°C",
        "boilingPoint": "2204°C",
        "electronAffinity": "28.9 kJ/mol",
        "atomicRadius": "136 pm",
        "specificHeat": "0.3710 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1875",
        "discoveredBy": "Paul-Émile Lecoq de Boisbaudran",
        "namedBy": "Lecoq de Boisbaudran (Gallia/Frankrike)"
      },
      "stseContext": [
        "Halvlederfysikk (LED/lasere)",
        "Mendelejevs «eka-aluminium»"
      ],
      "commonUses": [
        "Blå/fiolette LED-lys (GaN)",
        "Integrerte kretser",
        "Høytemperaturtermometre"
      ],
      "hazards": [
        "Tærer på aluminium (gjør metallet sprøtt)"
      ]
    }
  },
  "32": {
    "id": 32,
    "symbol": "Ge",
    "name": "Germanium",
    "level1_basic": {
      "type": "Halvmetall",
      "group": 14,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "4",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+4, +2"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "72.630",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 32,
      "electronsNeutral": 32,
      "naturalIsotopes": [
        {
          "name": "Ge-70",
          "neutron": "38n",
          "percent": "Stabil"
        },
        {
          "name": "Ge-72",
          "neutron": "40n",
          "percent": "Stabil"
        },
        {
          "name": "Ge-73",
          "neutron": "41n",
          "percent": "Stabil"
        },
        {
          "name": "Ge-74",
          "neutron": "42n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d¹⁰ 4s² 4p²",
        "oxidationStates": {
          "common": [
            "+4",
            "+2"
          ],
          "possible": [
            "-4"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.01,
        "firstIonization": "762 kJ/mol",
        "density": "5.323 g/cm³",
        "meltingPoint": "938.3°C",
        "boilingPoint": "2833°C",
        "electronAffinity": "119 kJ/mol",
        "atomicRadius": "125 pm",
        "specificHeat": "0.3214 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1886",
        "discoveredBy": "Clemens Winkler",
        "namedBy": "Winkler (Germania/Tyskland)"
      },
      "stseContext": [
        "Elektronikkhistorie (de første transistorene var av germanium)",
        "Fiberoptikk"
      ],
      "commonUses": [
        "Fiberoptikk",
        "Infrarød optikk",
        "Polymeriseringskatalysatorer"
      ],
      "hazards": [
        "Noen organiske forbindelser er giftige"
      ]
    }
  },
  "33": {
    "id": 33,
    "symbol": "As",
    "name": "Arsen",
    "level1_basic": {
      "type": "Halvmetall",
      "group": 15,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "5",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "-3, +3, +5"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "74.922",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 33,
      "electronsNeutral": 33,
      "naturalIsotopes": [
        {
          "name": "As-75",
          "neutron": "42n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d¹⁰ 4s² 4p³",
        "oxidationStates": {
          "common": [
            "-3",
            "+3",
            "+5"
          ],
          "possible": [
            "+1"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.18,
        "firstIonization": "947 kJ/mol",
        "density": "5.727 g/cm³",
        "meltingPoint": "616°C (sublimerer)",
        "boilingPoint": "N/A",
        "electronAffinity": "78 kJ/mol",
        "atomicRadius": "114 pm",
        "specificHeat": "0.3280 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "~1250 (isolert)",
        "discoveredBy": "Albertus Magnus (tilskrevet)",
        "namedBy": "Fra persisk zarnikh (gul auripigment)"
      },
      "stseContext": [
        "Toksikologi (historisk gift)",
        "Doping av halvledere (n-type)"
      ],
      "commonUses": [
        "Halvledere (GaAs)",
        "Treimpregnering (historisk)",
        "Legeringer"
      ],
      "hazards": [
        "Svært giftig",
        "Kreftframkallende"
      ]
    }
  },
  "34": {
    "id": 34,
    "symbol": "Se",
    "name": "Selen",
    "level1_basic": {
      "type": "Ikke-metall",
      "group": 16,
      "period": "4",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "6",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "-2, +4, +6"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "78.971",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 34,
      "electronsNeutral": 34,
      "naturalIsotopes": [
        {
          "name": "Se-74",
          "neutron": "40n",
          "percent": "Stabil"
        },
        {
          "name": "Se-76",
          "neutron": "42n",
          "percent": "Stabil"
        },
        {
          "name": "Se-77",
          "neutron": "43n",
          "percent": "Stabil"
        },
        {
          "name": "Se-78",
          "neutron": "44n",
          "percent": "Stabil"
        },
        {
          "name": "Se-80",
          "neutron": "46n",
          "percent": "Stabil"
        },
        {
          "name": "Se-82",
          "neutron": "48n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d¹⁰ 4s² 4p⁴",
        "oxidationStates": {
          "common": [
            "-2",
            "+4",
            "+6"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.55,
        "firstIonization": "941 kJ/mol",
        "density": "4.81 g/cm³ (grå)",
        "meltingPoint": "220.8°C",
        "boilingPoint": "685°C",
        "electronAffinity": "195 kJ/mol",
        "atomicRadius": "103 pm",
        "specificHeat": "0.3212 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1817",
        "discoveredBy": "Jöns Jakob Berzelius",
        "namedBy": "Fra gresk selene (månen)"
      },
      "stseContext": [
        "Xerox-prosessen (fotoledningsevne)",
        "Biologisk sporstoff"
      ],
      "commonUses": [
        "Fotokopiering",
        "Avfarging av glass",
        "Solceller"
      ],
      "hazards": [
        "Giftig i store mengder",
        "essensielt i spormengder"
      ]
    }
  },
  "35": {
    "id": 35,
    "symbol": "Br",
    "name": "Brom",
    "level1_basic": {
      "type": "Halogen",
      "group": 17,
      "period": "4",
      "phaseAtSTP": "Væske",
      "valenceElectrons": "7",
      "commonIons": "Br⁻ (Bromid)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "79.904",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 35,
      "electronsNeutral": 35,
      "naturalIsotopes": [
        {
          "name": "Br-79",
          "neutron": "44n",
          "percent": "Stabil"
        },
        {
          "name": "Br-81",
          "neutron": "46n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d¹⁰ 4s² 4p⁵",
        "oxidationStates": {
          "common": [
            "-1",
            "+1",
            "+5",
            "+7"
          ],
          "possible": [
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.96,
        "firstIonization": "1140 kJ/mol",
        "density": "3.1028 g/cm³ (flytende)",
        "meltingPoint": "-7.2°C",
        "boilingPoint": "58.8°C",
        "electronAffinity": "324.6 kJ/mol",
        "atomicRadius": "94 pm",
        "specificHeat": "0.9473 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1826",
        "discoveredBy": "Antoine Jérôme Balard",
        "namedBy": "Fra gresk bromos (stank)"
      },
      "stseContext": [
        "Flammehemmere",
        "Nedbryting av ozonlaget"
      ],
      "commonUses": [
        "Flammehemmere",
        "Borevæsker",
        "Fotografisk film (AgBr)"
      ],
      "hazards": [
        "Etsende væske",
        "dampen er svært giftig"
      ]
    }
  },
  "36": {
    "id": 36,
    "symbol": "Kr",
    "name": "Krypton",
    "level1_basic": {
      "type": "Edelgass",
      "group": 18,
      "period": "4",
      "phaseAtSTP": "Gass",
      "valenceElectrons": "8",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "0"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "83.798",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 36,
      "electronsNeutral": 36,
      "naturalIsotopes": [
        {
          "name": "Kr-78",
          "neutron": "42n",
          "percent": "Stabil"
        },
        {
          "name": "Kr-80",
          "neutron": "44n",
          "percent": "Stabil"
        },
        {
          "name": "Kr-82",
          "neutron": "46n",
          "percent": "Stabil"
        },
        {
          "name": "Kr-83",
          "neutron": "47n",
          "percent": "Stabil"
        },
        {
          "name": "Kr-84",
          "neutron": "48n",
          "percent": "Stabil"
        },
        {
          "name": "Kr-86",
          "neutron": "50n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Ar] 3d¹⁰ 4s² 4p⁶",
        "oxidationStates": {
          "common": [
            "0"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 3,
        "firstIonization": "1351 kJ/mol",
        "density": "3.749 g/L",
        "meltingPoint": "-157.37°C",
        "boilingPoint": "-153.42°C",
        "electronAffinity": "N/A",
        "atomicRadius": "88 pm",
        "specificHeat": "0.2481 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1898",
        "discoveredBy": "William Ramsay & Morris Travers",
        "namedBy": "Fra gresk kryptos (skjult)"
      },
      "stseContext": [
        "Målestandarder (meteren ble definert med Kr-86-lys 1960-1983)"
      ],
      "commonUses": [
        "Blits for høyhastighetsfoto",
        "Lysstoffrør",
        "Isolerglassvinduer"
      ],
      "hazards": [
        "Kvelende gass",
        "Radioaktiv ⁸⁵Kr er et fisjonsprodukt"
      ]
    }
  },
  "37": {
    "id": 37,
    "symbol": "Rb",
    "name": "Rubidium",
    "level1_basic": {
      "type": "Alkalimetall",
      "group": 1,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "1",
      "commonIons": "Rb⁺ (Rubidium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "85.468",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 37,
      "electronsNeutral": 37,
      "naturalIsotopes": [
        {
          "name": "Rb-85",
          "neutron": "48n",
          "percent": "Stabil"
        },
        {
          "name": "Rb-87",
          "neutron": "50n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 5s¹",
        "oxidationStates": {
          "common": [
            "+1"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 0.82,
        "firstIonization": "403 kJ/mol",
        "density": "1.532 g/cm³",
        "meltingPoint": "39.3°C",
        "boilingPoint": "688°C",
        "electronAffinity": "46.9 kJ/mol",
        "atomicRadius": "265 pm",
        "specificHeat": "0.3640 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1861",
        "discoveredBy": "Robert Bunsen & Gustav Kirchhoff",
        "namedBy": "Fra latin rubidius (dyprød, etter spekteret)"
      },
      "stseContext": [
        "Geokronologi (datering av bergarter og mineraler)",
        "Atomur"
      ],
      "commonUses": [
        "Gettere i vakuumrør",
        "Fotoceller",
        "Atomur"
      ],
      "hazards": [
        "Reagerer voldsomt med vann (selvantenner)"
      ]
    }
  },
  "38": {
    "id": 38,
    "symbol": "Sr",
    "name": "Strontium",
    "level1_basic": {
      "type": "Jordalkalimetall",
      "group": 2,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "2",
      "commonIons": "Sr²⁺ (Strontium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "87.62",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 38,
      "electronsNeutral": 38,
      "naturalIsotopes": [
        {
          "name": "Sr-84",
          "neutron": "46n",
          "percent": "Stabil"
        },
        {
          "name": "Sr-86",
          "neutron": "48n",
          "percent": "Stabil"
        },
        {
          "name": "Sr-87",
          "neutron": "49n",
          "percent": "Stabil"
        },
        {
          "name": "Sr-88",
          "neutron": "50n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 5s²",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 0.95,
        "firstIonization": "550 kJ/mol",
        "density": "2.64 g/cm³",
        "meltingPoint": "777°C",
        "boilingPoint": "1377°C",
        "electronAffinity": "5.03 kJ/mol",
        "atomicRadius": "219 pm",
        "specificHeat": "0.3000 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1790 (påvist); 1808 (isolert)",
        "discoveredBy": "Adair Crawford (påvist); Humphry Davy (isolert)",
        "namedBy": "Fra Strontian i Skottland"
      },
      "stseContext": [
        "Sporing av radioaktivt nedfall (Sr-90 etterligner kalsium i beinvev)",
        "Fyrverkeri"
      ],
      "commonUses": [
        "Rødt fyrverkeri/nødbluss",
        "Selvlysende maling (SrAl₂O₄)"
      ],
      "hazards": [
        "Sr-90 er et farlig radioaktivt giftstoff",
        "metallisk Sr reagerer med vann"
      ]
    }
  },
  "39": {
    "id": 39,
    "symbol": "Y",
    "name": "Yttrium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 3,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Y³⁺ (Yttrium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "88.906",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 39,
      "electronsNeutral": 39,
      "naturalIsotopes": [
        {
          "name": "Y-89",
          "neutron": "50n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d¹ 5s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2",
            "+1"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.22,
        "firstIonization": "600 kJ/mol",
        "density": "4.472 g/cm³",
        "meltingPoint": "1526°C",
        "boilingPoint": "3345°C",
        "electronAffinity": "29.6 kJ/mol",
        "atomicRadius": "212 pm",
        "specificHeat": "0.2980 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1794",
        "discoveredBy": "Johan Gadolin",
        "namedBy": "Fra Ytterby i Sverige"
      },
      "stseContext": [
        "Superledere (YBCO)",
        "LEDs"
      ],
      "commonUses": [
        "Røde fosforer (CRT-skjermer/LED)",
        "Laserkrystaller (Nd:YAG)",
        "Superledere"
      ],
      "hazards": [
        "Forbindelser kan være giftige",
        "støv er brannfarlig"
      ]
    }
  },
  "40": {
    "id": 40,
    "symbol": "Zr",
    "name": "Zirkonium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 4,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+4"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "91.224",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 40,
      "electronsNeutral": 40,
      "naturalIsotopes": [
        {
          "name": "Zr-90",
          "neutron": "50n",
          "percent": "Stabil"
        },
        {
          "name": "Zr-91",
          "neutron": "51n",
          "percent": "Stabil"
        },
        {
          "name": "Zr-92",
          "neutron": "52n",
          "percent": "Stabil"
        },
        {
          "name": "Zr-94",
          "neutron": "54n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d² 5s²",
        "oxidationStates": {
          "common": [
            "+4"
          ],
          "possible": [
            "+3",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.33,
        "firstIonization": "640 kJ/mol",
        "density": "6.52 g/cm³",
        "meltingPoint": "1855°C",
        "boilingPoint": "4377°C",
        "electronAffinity": "41.1 kJ/mol",
        "atomicRadius": "206 pm",
        "specificHeat": "0.2780 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1789",
        "discoveredBy": "Martin Heinrich Klaproth",
        "namedBy": "Fra persisk zargun (gullfarget)"
      },
      "stseContext": [
        "Kjernekraft (kapsling av brenselstaver på grunn av lav nøytronabsorpsjon)",
        "Edelstener"
      ],
      "commonUses": [
        "Kapsling av kjernebrensel",
        "Kjemikalierør",
        "Falske diamanter (CZ)"
      ],
      "hazards": [
        "Pulver er svært brannfarlig/eksplosivt",
        "biologisk inert"
      ]
    }
  },
  "41": {
    "id": 41,
    "symbol": "Nb",
    "name": "Niob",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 5,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+5"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "92.906",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 41,
      "electronsNeutral": 41,
      "naturalIsotopes": [
        {
          "name": "Nb-93",
          "neutron": "52n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d⁴ 5s¹",
        "oxidationStates": {
          "common": [
            "+5"
          ],
          "possible": [
            "+4",
            "+3",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.6,
        "firstIonization": "652 kJ/mol",
        "density": "8.57 g/cm³",
        "meltingPoint": "2477°C",
        "boilingPoint": "4744°C",
        "electronAffinity": "86.1 kJ/mol",
        "atomicRadius": "198 pm",
        "specificHeat": "0.2650 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1801",
        "discoveredBy": "Charles Hatchett",
        "namedBy": "Niobe (datter av Tantalos)"
      },
      "stseContext": [
        "MR-teknologi (superledende magneter)",
        "Stålproduksjon"
      ],
      "commonUses": [
        "Superledende magneter (MR)",
        "Rørledninger",
        "Allergivennlige smykker"
      ],
      "hazards": [
        "Støv irriterer øyne og hud"
      ]
    }
  },
  "42": {
    "id": 42,
    "symbol": "Mo",
    "name": "Molybden",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 6,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+6"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "95.95",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 42,
      "electronsNeutral": 42,
      "naturalIsotopes": [
        {
          "name": "Mo-92",
          "neutron": "50n",
          "percent": "Stabil"
        },
        {
          "name": "Mo-94",
          "neutron": "52n",
          "percent": "Stabil"
        },
        {
          "name": "Mo-95",
          "neutron": "53n",
          "percent": "Stabil"
        },
        {
          "name": "Mo-96",
          "neutron": "54n",
          "percent": "Stabil"
        },
        {
          "name": "Mo-97",
          "neutron": "55n",
          "percent": "Stabil"
        },
        {
          "name": "Mo-98",
          "neutron": "56n",
          "percent": "Stabil"
        },
        {
          "name": "Mo-100",
          "neutron": "58n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d⁵ 5s¹",
        "oxidationStates": {
          "common": [
            "+6"
          ],
          "possible": [
            "+4",
            "+5",
            "+3",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.16,
        "firstIonization": "684 kJ/mol",
        "density": "10.28 g/cm³",
        "meltingPoint": "2623°C",
        "boilingPoint": "4639°C",
        "electronAffinity": "71.9 kJ/mol",
        "atomicRadius": "190 pm",
        "specificHeat": "0.2510 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1778",
        "discoveredBy": "Carl Wilhelm Scheele",
        "namedBy": "Fra gresk molybdos (blylignende)"
      },
      "stseContext": [
        "Enzymfunksjon (nødvendig for nitrogenfiksering i planter)"
      ],
      "commonUses": [
        "Høyfaste stållegeringer",
        "Smøremidler (MoS₂)",
        "Nukleær bildediagnostikk (utgangsstoff for Mo-99)"
      ],
      "hazards": [
        "Giftig i høye doser",
        "essensielt sporstoff"
      ]
    }
  },
  "43": {
    "id": 43,
    "symbol": "Tc",
    "name": "Teknetium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 7,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+7"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "[98] (radioaktiv)",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 43,
      "electronsNeutral": 43,
      "longestLivedIsotopes": [
        {
          "name": "Tc-97",
          "neutron": "54n",
          "percent": "Radioaktiv"
        },
        {
          "name": "Tc-98",
          "neutron": "55n",
          "percent": "Radioaktiv"
        },
        {
          "name": "Tc-99",
          "neutron": "56n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d⁵ 5s²",
        "oxidationStates": {
          "common": [
            "+7"
          ],
          "possible": [
            "+4",
            "+6",
            "+5"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.9,
        "firstIonization": "702 kJ/mol",
        "density": "11.0 g/cm³",
        "meltingPoint": "2157°C",
        "boilingPoint": "4265°C",
        "electronAffinity": "53 kJ/mol",
        "atomicRadius": "183 pm",
        "specificHeat": "0.0630 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1937",
        "discoveredBy": "Carlo Perrier & Emilio Segrè",
        "namedBy": "Fra gresk technetos (kunstig)"
      },
      "stseContext": [
        "Nukleærmedisin (Tc-99m er verdens mest brukte medisinske sporstoff)"
      ],
      "commonUses": [
        "Medisinsk bildediagnostikk (skjelett- og hjerteskanning)",
        "Forskning"
      ],
      "hazards": [
        "Radioaktiv (radiotoksisiteten avhenger av isotopen)"
      ]
    },
    "isotopeNotes": "Tc-97, Tc-98 og Tc-99 er de mest langlivede. Tc-99m er mye brukt i medisinsk bildediagnostikk."
  },
  "44": {
    "id": 44,
    "symbol": "Ru",
    "name": "Rutenium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 8,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3, +4"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "101.07",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 44,
      "electronsNeutral": 44,
      "naturalIsotopes": [
        {
          "name": "Ru-96",
          "neutron": "52n",
          "percent": "Stabil"
        },
        {
          "name": "Ru-98",
          "neutron": "54n",
          "percent": "Stabil"
        },
        {
          "name": "Ru-99",
          "neutron": "55n",
          "percent": "Stabil"
        },
        {
          "name": "Ru-100",
          "neutron": "56n",
          "percent": "Stabil"
        },
        {
          "name": "Ru-101",
          "neutron": "57n",
          "percent": "Stabil"
        },
        {
          "name": "Ru-102",
          "neutron": "58n",
          "percent": "Stabil"
        },
        {
          "name": "Ru-104",
          "neutron": "60n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d⁷ 5s¹ [exc]",
        "oxidationStates": {
          "common": [
            "+3",
            "+4"
          ],
          "possible": [
            "+2",
            "+6",
            "+7",
            "+8"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.2,
        "firstIonization": "710 kJ/mol",
        "density": "12.45 g/cm³",
        "meltingPoint": "2334°C",
        "boilingPoint": "4150°C",
        "electronAffinity": "101.3 kJ/mol",
        "atomicRadius": "178 pm",
        "specificHeat": "0.2380 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1844",
        "discoveredBy": "Karl Ernst Claus",
        "namedBy": "Fra Ruthenia (latin for Russland)"
      },
      "stseContext": [
        "Grønn kjemi (katalysatorer)",
        "Elektronikk (chipmotstander)"
      ],
      "commonUses": [
        "Elektriske kontakter",
        "Harddisker",
        "Solenergi"
      ],
      "hazards": [
        "RuO₄ er svært giftig og flyktig"
      ]
    }
  },
  "45": {
    "id": 45,
    "symbol": "Rh",
    "name": "Rodium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 9,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "102.91",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 45,
      "electronsNeutral": 45,
      "naturalIsotopes": [
        {
          "name": "Rh-103",
          "neutron": "58n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d⁸ 5s¹",
        "configurationNote": "Observert avvikende grunntilstandskonfigurasjon.",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+1",
            "+2",
            "+4",
            "+5"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.28,
        "firstIonization": "720 kJ/mol",
        "density": "12.41 g/cm³",
        "meltingPoint": "1963°C",
        "boilingPoint": "3695°C",
        "electronAffinity": "109.7 kJ/mol",
        "atomicRadius": "173 pm",
        "specificHeat": "0.2400 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1803",
        "discoveredBy": "William Hyde Wollaston",
        "namedBy": "Fra gresk rhodon (rose, på grunn av saltenes farge)"
      },
      "stseContext": [
        "Bilindustri (katalysatorer som reduserer NOx)"
      ],
      "commonUses": [
        "Katalysatorer i biler (80 % av bruken)",
        "Smykkebelegg (gullfinish)"
      ],
      "hazards": [
        "Forbindelsene er giftige/kreftframkallende",
        "metallet er inert"
      ]
    }
  },
  "46": {
    "id": 46,
    "symbol": "Pd",
    "name": "Palladium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 10,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (bare ytre d-elektroner her)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+2"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "106.42",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 46,
      "electronsNeutral": 46,
      "naturalIsotopes": [
        {
          "name": "Pd-102",
          "neutron": "56n",
          "percent": "Stabil"
        },
        {
          "name": "Pd-104",
          "neutron": "58n",
          "percent": "Stabil"
        },
        {
          "name": "Pd-105",
          "neutron": "59n",
          "percent": "Stabil"
        },
        {
          "name": "Pd-106",
          "neutron": "60n",
          "percent": "Stabil"
        },
        {
          "name": "Pd-108",
          "neutron": "62n",
          "percent": "Stabil"
        },
        {
          "name": "Pd-110",
          "neutron": "64n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d¹⁰",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": [
            "0",
            "+1",
            "+3",
            "+4"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.2,
        "firstIonization": "804 kJ/mol",
        "density": "12.023 g/cm³",
        "meltingPoint": "1554.9°C",
        "boilingPoint": "2963°C",
        "electronAffinity": "53.7 kJ/mol",
        "atomicRadius": "169 pm",
        "specificHeat": "0.2400 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1803",
        "discoveredBy": "William Hyde Wollaston",
        "namedBy": "Etter asteroiden Pallas"
      },
      "stseContext": [
        "Hydrogenøkonomi (kan absorbere 900 ganger sitt eget volum H₂)",
        "Katalysatorer i biler"
      ],
      "commonUses": [
        "Katalysatorer i biler",
        "Tannpleie",
        "Brenselceller",
        "Rensing av hydrogen"
      ],
      "hazards": [
        "Lav giftighet",
        "men kan gi allergiske reaksjoner"
      ]
    }
  },
  "47": {
    "id": 47,
    "symbol": "Ag",
    "name": "Sølv",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 11,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ag⁺ (Sølv)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "107.87",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 47,
      "electronsNeutral": 47,
      "naturalIsotopes": [
        {
          "name": "Ag-107",
          "neutron": "60n",
          "percent": "Stabil"
        },
        {
          "name": "Ag-109",
          "neutron": "62n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d¹⁰ 5s¹",
        "oxidationStates": {
          "common": [
            "+1"
          ],
          "possible": [
            "+2",
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.93,
        "firstIonization": "731 kJ/mol",
        "density": "10.49 g/cm³",
        "meltingPoint": "961.8°C",
        "boilingPoint": "2162°C",
        "electronAffinity": "125.6 kJ/mol",
        "atomicRadius": "165 pm",
        "specificHeat": "0.2350 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "Forhistorisk (~3000 f.Kr.)",
        "discoveredBy": "Oldtidssivilisasjoner",
        "namedBy": "Gammelengelsk seolfor (symbolet Ag fra latin argentum)"
      },
      "stseContext": [
        "Medisin (antibakterielle egenskaper)",
        "Fotografi (tradisjonell filmkjemi)"
      ],
      "commonUses": [
        "Smykker",
        "Elektronikk (den beste lederen)",
        "Speil",
        "Solcellepaneler"
      ],
      "hazards": [
        "Argyri (huden blir blå ved langvarig eksponering)",
        "giftig for vannlevende organismer"
      ]
    }
  },
  "48": {
    "id": 48,
    "symbol": "Cd",
    "name": "Kadmium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 12,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "2 (d-underskallet er fullt)",
      "commonIons": "Cd²⁺ (Kadmium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "112.41",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 48,
      "electronsNeutral": 48,
      "naturalIsotopes": [
        {
          "name": "Cd-110",
          "neutron": "62n",
          "percent": "Stabil"
        },
        {
          "name": "Cd-111",
          "neutron": "63n",
          "percent": "Stabil"
        },
        {
          "name": "Cd-112",
          "neutron": "64n",
          "percent": "Stabil"
        },
        {
          "name": "Cd-113",
          "neutron": "65n",
          "percent": "Stabil"
        },
        {
          "name": "Cd-114",
          "neutron": "66n",
          "percent": "Stabil"
        },
        {
          "name": "Cd-116",
          "neutron": "68n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d¹⁰ 5s²",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": [
            "+1"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.69,
        "firstIonization": "868 kJ/mol",
        "density": "8.65 g/cm³",
        "meltingPoint": "321.1°C",
        "boilingPoint": "767°C",
        "electronAffinity": "N/A",
        "atomicRadius": "161 pm",
        "specificHeat": "0.2300 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1817",
        "discoveredBy": "Friedrich Stromeyer",
        "namedBy": "Fra latin cadmia (galmei)"
      },
      "stseContext": [
        "Miljøforurensning (kassering av Ni-Cd-batterier)",
        "Pigmenter"
      ],
      "commonUses": [
        "Ni-Cd-batterier (fases ut)",
        "Solceller (CdTe)",
        "Pigmenter"
      ],
      "hazards": [
        "Svært giftig",
        "Kreftframkallende",
        "Hoper seg opp i nyrene"
      ]
    }
  },
  "49": {
    "id": 49,
    "symbol": "In",
    "name": "Indium",
    "level1_basic": {
      "type": "Ettovergangsmetall",
      "group": 13,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "3",
      "commonIons": "In³⁺ (Indium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "114.82",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 49,
      "electronsNeutral": 49,
      "naturalIsotopes": [
        {
          "name": "In-113",
          "neutron": "64n",
          "percent": "Stabil"
        },
        {
          "name": "In-115",
          "neutron": "66n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d¹⁰ 5s² 5p¹",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+1",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.78,
        "firstIonization": "558 kJ/mol",
        "density": "7.31 g/cm³",
        "meltingPoint": "156.6°C",
        "boilingPoint": "2072°C",
        "electronAffinity": "28.9 kJ/mol",
        "atomicRadius": "156 pm",
        "specificHeat": "0.2330 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1863",
        "discoveredBy": "Ferdinand Reich & H.T. Richter",
        "namedBy": "Etter den indigoblå spektrallinjen"
      },
      "stseContext": [
        "Berøringsskjermer (indiumtinnoksid-filmer)"
      ],
      "commonUses": [
        "LCD-/OLED-skjermer (ITO)",
        "Loddemetaller",
        "Halvledere"
      ],
      "hazards": [
        "Forbindelsene er giftige",
        "skader lunger/nyrer"
      ]
    }
  },
  "50": {
    "id": 50,
    "symbol": "Sn",
    "name": "Tinn",
    "level1_basic": {
      "type": "Ettovergangsmetall",
      "group": 14,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "4",
      "commonIons": "Sn²⁺ (Tinn(II)), Sn⁴⁺ (Tinn(IV))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "118.71",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 50,
      "electronsNeutral": 50,
      "naturalIsotopes": [
        {
          "name": "Sn-112",
          "neutron": "62n",
          "percent": "Stabil"
        },
        {
          "name": "Sn-114",
          "neutron": "64n",
          "percent": "Stabil"
        },
        {
          "name": "Sn-115",
          "neutron": "65n",
          "percent": "Stabil"
        },
        {
          "name": "Sn-116",
          "neutron": "66n",
          "percent": "Stabil"
        },
        {
          "name": "Sn-117",
          "neutron": "67n",
          "percent": "Stabil"
        },
        {
          "name": "Sn-118",
          "neutron": "68n",
          "percent": "Stabil"
        },
        {
          "name": "Sn-119",
          "neutron": "69n",
          "percent": "Stabil"
        },
        {
          "name": "Sn-120",
          "neutron": "70n",
          "percent": "Stabil"
        },
        {
          "name": "Sn-122",
          "neutron": "72n",
          "percent": "Stabil"
        },
        {
          "name": "Sn-124",
          "neutron": "74n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d¹⁰ 5s² 5p²",
        "oxidationStates": {
          "common": [
            "+2",
            "+4"
          ],
          "possible": [
            "-4"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.96,
        "firstIonization": "709 kJ/mol",
        "density": "7.265 g/cm³ (hvitt tinn)",
        "meltingPoint": "231.9°C",
        "boilingPoint": "2602°C",
        "electronAffinity": "107.3 kJ/mol",
        "atomicRadius": "145 pm",
        "specificHeat": "0.2170 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "Forhistorisk (~3000 f.Kr.)",
        "discoveredBy": "Oldtidssivilisasjoner (bronsealderen)",
        "namedBy": "Gammelengelsk tin (symbolet Sn fra latin stannum)"
      },
      "stseContext": [
        "Mattrygghet (hermetikkbokser)",
        "Metallurgi (bronse/loddetinn)"
      ],
      "commonUses": [
        "Loddetinn (elektronikk)",
        "Belegg (hermetikkbokser av stål)",
        "Bronselegeringer"
      ],
      "hazards": [
        "Organiske tinnforbindelser er giftige",
        "metallet er ikke giftig"
      ]
    }
  },
  "51": {
    "id": 51,
    "symbol": "Sb",
    "name": "Antimon",
    "level1_basic": {
      "type": "Halvmetall",
      "group": 15,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "5",
      "commonIons": "Sb³⁻ (Antimonid), Sb³⁺ (Antimon(III))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "121.76",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 51,
      "electronsNeutral": 51,
      "naturalIsotopes": [
        {
          "name": "Sb-121",
          "neutron": "70n",
          "percent": "Stabil"
        },
        {
          "name": "Sb-123",
          "neutron": "72n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d¹⁰ 5s² 5p³",
        "oxidationStates": {
          "common": [
            "-3",
            "+3",
            "+5"
          ],
          "possible": [
            "+1"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.05,
        "firstIonization": "834 kJ/mol",
        "density": "6.697 g/cm³",
        "meltingPoint": "630.6°C",
        "boilingPoint": "1587°C",
        "electronAffinity": "103.2 kJ/mol",
        "atomicRadius": "145 pm",
        "specificHeat": "0.2070 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "~3000 BCE",
        "discoveredBy": "Oldtidssivilisasjoner",
        "namedBy": "Symbolet Sb fra latin stibium (sminke)"
      },
      "stseContext": [
        "Brannsikkerhet (flammehemmere)",
        "Blybatterikjemi"
      ],
      "commonUses": [
        "Flammehemmere (Sb₂O₃)",
        "Herding av blybatterier",
        "Mikroelektronikk"
      ],
      "hazards": [
        "Giftig (ligner arsen)",
        "gir forgiftning"
      ]
    }
  },
  "52": {
    "id": 52,
    "symbol": "Te",
    "name": "Tellur",
    "level1_basic": {
      "type": "Halvmetall",
      "group": 16,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "6",
      "commonIons": "Te²⁻ (Tellurid)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "127.60",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 52,
      "electronsNeutral": 52,
      "naturalIsotopes": [
        {
          "name": "Te-125",
          "neutron": "73n",
          "percent": "Stabil"
        },
        {
          "name": "Te-126",
          "neutron": "74n",
          "percent": "Stabil"
        },
        {
          "name": "Te-128",
          "neutron": "76n",
          "percent": "Stabil"
        },
        {
          "name": "Te-130",
          "neutron": "78n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d¹⁰ 5s² 5p⁴",
        "oxidationStates": {
          "common": [
            "-2",
            "+4",
            "+6"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.1,
        "firstIonization": "869 kJ/mol",
        "density": "6.24 g/cm³",
        "meltingPoint": "449.5°C",
        "boilingPoint": "988°C",
        "electronAffinity": "190.2 kJ/mol",
        "atomicRadius": "140 pm",
        "specificHeat": "0.2010 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1782",
        "discoveredBy": "Franz-Joseph Müller von Reichenstein",
        "namedBy": "Fra latin tellus (jorden)"
      },
      "stseContext": [
        "Fornybar energi (CdTe-solcellepaneler)",
        "Overskrivbare optiske plater"
      ],
      "commonUses": [
        "Solcellepaneler",
        "Legeringer (bedrer bearbeidbarheten)",
        "Termoelektriske enheter"
      ],
      "hazards": [
        "Giftig",
        "svelging gir hvitløksaktig ånde"
      ]
    }
  },
  "53": {
    "id": 53,
    "symbol": "I",
    "name": "Jod",
    "level1_basic": {
      "type": "Halogen",
      "group": 17,
      "period": "5",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "7",
      "commonIons": "I⁻ (Jodid)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "126.90",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 53,
      "electronsNeutral": 53,
      "naturalIsotopes": [
        {
          "name": "I-127",
          "neutron": "74n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d¹⁰ 5s² 5p⁵",
        "oxidationStates": {
          "common": [
            "-1",
            "+1",
            "+5",
            "+7"
          ],
          "possible": [
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.66,
        "firstIonization": "1008 kJ/mol",
        "density": "4.933 g/cm³",
        "meltingPoint": "113.7°C",
        "boilingPoint": "184.3°C",
        "electronAffinity": "295.2 kJ/mol",
        "atomicRadius": "140 pm",
        "specificHeat": "0.4290 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1811",
        "discoveredBy": "Bernard Courtois",
        "namedBy": "Fra gresk iodes (fiolett)"
      },
      "stseContext": [
        "Folkehelse (jodert salt forebygger struma)",
        "Atomsikkerhet (beskyttelse mot I-131)"
      ],
      "commonUses": [
        "Desinfeksjonsmiddel (Betadine)",
        "Kontrastmiddel (røntgen)",
        "Næringsstoff for skjoldbruskkjertelen"
      ],
      "hazards": [
        "Damp irriterer øyne og lunger",
        "misfarger huden"
      ]
    }
  },
  "54": {
    "id": 54,
    "symbol": "Xe",
    "name": "Xenon",
    "level1_basic": {
      "type": "Edelgass",
      "group": 18,
      "period": "5",
      "phaseAtSTP": "Gass",
      "valenceElectrons": "8",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "0"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "131.29",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 54,
      "electronsNeutral": 54,
      "naturalIsotopes": [
        {
          "name": "Xe-124",
          "neutron": "70n",
          "percent": "Stabil"
        },
        {
          "name": "Xe-126",
          "neutron": "72n",
          "percent": "Stabil"
        },
        {
          "name": "Xe-128",
          "neutron": "74n",
          "percent": "Stabil"
        },
        {
          "name": "Xe-129",
          "neutron": "75n",
          "percent": "Stabil"
        },
        {
          "name": "Xe-130",
          "neutron": "76n",
          "percent": "Stabil"
        },
        {
          "name": "Xe-131",
          "neutron": "77n",
          "percent": "Stabil"
        },
        {
          "name": "Xe-132",
          "neutron": "78n",
          "percent": "Stabil"
        },
        {
          "name": "Xe-134",
          "neutron": "80n",
          "percent": "Stabil"
        },
        {
          "name": "Xe-136",
          "neutron": "82n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Kr] 4d¹⁰ 5s² 5p⁶",
        "oxidationStates": {
          "common": [
            "0"
          ],
          "possible": [
            "+2",
            "+4",
            "+6",
            "+8"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.6,
        "firstIonization": "1170 kJ/mol",
        "density": "5.894 g/L",
        "meltingPoint": "-111.75°C",
        "boilingPoint": "-108.1°C",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "0.1583 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1898",
        "discoveredBy": "William Ramsay & Morris Travers",
        "namedBy": "Fra gresk xenos (fremmed)"
      },
      "stseContext": [
        "Romframdrift (ionemotorer)",
        "Medisinsk anestesi"
      ],
      "commonUses": [
        "Ionemotorer (satellitter)",
        "Kraftige blitslys",
        "Narkosemiddel"
      ],
      "hazards": [
        "Kvelende gass",
        "forbindelser (f.eks. oksider) kan være eksplosive"
      ]
    }
  },
  "55": {
    "id": 55,
    "symbol": "Cs",
    "name": "Cesium",
    "level1_basic": {
      "type": "Alkalimetall",
      "group": 1,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "1",
      "commonIons": "Cs⁺ (Cesium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "132.91",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 55,
      "electronsNeutral": 55,
      "naturalIsotopes": [
        {
          "name": "Cs-133",
          "neutron": "78n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 6s¹",
        "oxidationStates": {
          "common": [
            "+1"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 0.79,
        "firstIonization": "376 kJ/mol",
        "density": "1.93 g/cm³",
        "meltingPoint": "28.44°C",
        "boilingPoint": "671°C",
        "electronAffinity": "45.5 kJ/mol",
        "atomicRadius": "260 pm",
        "specificHeat": "0.2420 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1860",
        "discoveredBy": "Robert Bunsen & Gustav Kirchhoff",
        "namedBy": "Fra latin caesius (himmelblå spektrallinje)"
      },
      "stseContext": [
        "Global tidsmåling (sekundet er definert ut fra Cs-133)"
      ],
      "commonUses": [
        "Atomur (GPS-standard)",
        "Borevæsker (cesiumformiat)",
        "Fotoelektriske celler"
      ],
      "hazards": [
        "Reagerer eksplosivt med kaldt vann"
      ]
    }
  },
  "56": {
    "id": 56,
    "symbol": "Ba",
    "name": "Barium",
    "level1_basic": {
      "type": "Jordalkalimetall",
      "group": 2,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "2",
      "commonIons": "Ba²⁺ (Barium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "137.33",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 56,
      "electronsNeutral": 56,
      "naturalIsotopes": [
        {
          "name": "Ba-134",
          "neutron": "78n",
          "percent": "Stabil"
        },
        {
          "name": "Ba-135",
          "neutron": "79n",
          "percent": "Stabil"
        },
        {
          "name": "Ba-136",
          "neutron": "80n",
          "percent": "Stabil"
        },
        {
          "name": "Ba-137",
          "neutron": "81n",
          "percent": "Stabil"
        },
        {
          "name": "Ba-138",
          "neutron": "82n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 6s²",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 0.89,
        "firstIonization": "503 kJ/mol",
        "density": "3.51 g/cm³",
        "meltingPoint": "727°C",
        "boilingPoint": "1845°C",
        "electronAffinity": "13.95 kJ/mol",
        "atomicRadius": "215 pm",
        "specificHeat": "0.2050 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1808",
        "discoveredBy": "Humphry Davy",
        "namedBy": "Fra gresk barys (tung)"
      },
      "stseContext": [
        "Medisinsk bildediagnostikk (røntgen med bariumkontrast)",
        "Oljeboring"
      ],
      "commonUses": [
        "Boreslam (baritt)",
        "Fyrverkeri (grønn farge)",
        "Medisinsk kontrastmiddel"
      ],
      "hazards": [
        "Løselige forbindelser er giftige",
        "BaSO₄ er trygt (uløselig)"
      ]
    }
  },
  "57": {
    "id": 57,
    "symbol": "La",
    "name": "Lantan",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "La³⁺ (Lantan)",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "138.91",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 57,
      "electronsNeutral": 57,
      "naturalIsotopes": [
        {
          "name": "La-138",
          "neutron": "81n",
          "percent": "Radioaktiv"
        },
        {
          "name": "La-139",
          "neutron": "82n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 5d¹ 6s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.1,
        "firstIonization": "538 kJ/mol",
        "density": "6.162 g/cm³",
        "meltingPoint": "920°C",
        "boilingPoint": "3464°C",
        "electronAffinity": "48 kJ/mol",
        "atomicRadius": "195 pm",
        "specificHeat": "0.1950 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1839",
        "discoveredBy": "Carl Gustaf Mosander",
        "namedBy": "Fra gresk lanthanein («å ligge skjult»)"
      },
      "stseContext": [
        "Hybridbiler (NiMH-batterier)"
      ],
      "commonUses": [
        "Kameralinser (glass med høy brytningsindeks)",
        "Hybridbilbatterier",
        "Flint til lightere"
      ],
      "hazards": [
        "Lav giftighet",
        "støv er brannfarlig"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "6",
      "fallbackDisplayColumn": 3
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "58": {
    "id": 58,
    "symbol": "Ce",
    "name": "Cerium",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Ce³⁺ (Cerium(III)), Ce⁴⁺ (Cerium(IV))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "140.12",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 58,
      "electronsNeutral": 58,
      "naturalIsotopes": [
        {
          "name": "Ce-136",
          "neutron": "78n",
          "percent": "Stabil"
        },
        {
          "name": "Ce-138",
          "neutron": "80n",
          "percent": "Stabil"
        },
        {
          "name": "Ce-140",
          "neutron": "82n",
          "percent": "Stabil"
        },
        {
          "name": "Ce-142",
          "neutron": "84n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹ 5d¹ 6s²",
        "oxidationStates": {
          "common": [
            "+3",
            "+4"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.12,
        "firstIonization": "534 kJ/mol",
        "density": "6.770 g/cm³",
        "meltingPoint": "799°C",
        "boilingPoint": "3443°C",
        "electronAffinity": "50 kJ/mol",
        "atomicRadius": "185 pm",
        "specificHeat": "0.1920 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1803",
        "discoveredBy": "Martin Heinrich Klaproth, Jöns Jakob Berzelius",
        "namedBy": "Etter asteroiden Ceres"
      },
      "stseContext": [
        "Utslippskontroll (dieseltilsetninger)",
        "Selvrensende ovner"
      ],
      "commonUses": [
        "Katalysatorer i biler",
        "Mischmetall (flint til lightere)",
        "Glasspolering"
      ],
      "hazards": [
        "Pyrofor (gnistrer ved slag)",
        "lav giftighet"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 4
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "59": {
    "id": 59,
    "symbol": "Pr",
    "name": "Praseodym",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Pr³⁺ (Praseodym(III))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "140.91",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 59,
      "electronsNeutral": 59,
      "naturalIsotopes": [
        {
          "name": "Pr-141",
          "neutron": "82n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f³ 6s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+4",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.13,
        "firstIonization": "527 kJ/mol",
        "density": "6.77 g/cm³",
        "meltingPoint": "931°C",
        "boilingPoint": "3520°C",
        "electronAffinity": "50 kJ/mol",
        "atomicRadius": "185 pm",
        "specificHeat": "0.1930 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1885",
        "discoveredBy": "Carl Auer von Welsbach",
        "namedBy": "Fra gresk prasios didymos (grønn tvilling)"
      },
      "stseContext": [
        "Fornybar energi (magneter i vindturbiner)"
      ],
      "commonUses": [
        "Sterke magneter (legert med Nd)",
        "Didymglass (sveisebriller)",
        "Gule pigmenter"
      ],
      "hazards": [
        "Lav giftighet",
        "støv er brannfarlig"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 5
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "60": {
    "id": 60,
    "symbol": "Nd",
    "name": "Neodym",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Nd³⁺ (Neodym(III))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "144.24",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 60,
      "electronsNeutral": 60,
      "naturalIsotopes": [
        {
          "name": "Nd-142",
          "neutron": "82n",
          "percent": "Stabil"
        },
        {
          "name": "Nd-143",
          "neutron": "83n",
          "percent": "Stabil"
        },
        {
          "name": "Nd-144",
          "neutron": "84n",
          "percent": "Stabil"
        },
        {
          "name": "Nd-145",
          "neutron": "85n",
          "percent": "Stabil"
        },
        {
          "name": "Nd-146",
          "neutron": "86n",
          "percent": "Stabil"
        },
        {
          "name": "Nd-148",
          "neutron": "88n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f⁴ 6s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.14,
        "firstIonization": "533 kJ/mol",
        "density": "7.01 g/cm³",
        "meltingPoint": "1016°C",
        "boilingPoint": "3074°C",
        "electronAffinity": "50 kJ/mol",
        "atomicRadius": "185 pm",
        "specificHeat": "0.1900 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1885",
        "discoveredBy": "Carl Auer von Welsbach",
        "namedBy": "Fra gresk neos didymos (ny tvilling)"
      },
      "stseContext": [
        "Grønn teknologi (nødvendig i elbilmotorer og vindturbiner)"
      ],
      "commonUses": [
        "De sterkeste permanentmagnetene (NdFeB)",
        "Lasere (Nd:YAG)",
        "Glassfarging (lilla)"
      ],
      "hazards": [
        "Støv er brannfarlig",
        "magneter kan gi klemskader"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 6
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "61": {
    "id": 61,
    "symbol": "Pm",
    "name": "Prometium",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Pm³⁺ (Prometium(III))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "[145] (radioaktiv)",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 61,
      "electronsNeutral": 61,
      "longestLivedIsotopes": [
        {
          "name": "Pm-145",
          "neutron": "84n",
          "percent": "Radioaktiv"
        },
        {
          "name": "Pm-147",
          "neutron": "86n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f⁵ 6s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.13,
        "firstIonization": "540 kJ/mol",
        "density": "7.26 g/cm³",
        "meltingPoint": "1042°C",
        "boilingPoint": "3000°C",
        "electronAffinity": "50 kJ/mol",
        "atomicRadius": "185 pm",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1945",
        "discoveredBy": "Marinsky, Glendenin, Coryell",
        "namedBy": "Etter Prometevs (den greske titanen som stjal ilden)"
      },
      "stseContext": [
        "Atombatterier (betavoltaikk)"
      ],
      "commonUses": [
        "Atombatterier i styrte missiler og pacemakere",
        "Selvlysende maling"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Pm-145 (t½ 17.7 år) og Pm-147 (t½ 2.62 år) er de mest langlivede.",
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 7
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "62": {
    "id": 62,
    "symbol": "Sm",
    "name": "Samarium",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Sm²⁺ (Samarium(II)), Sm³⁺ (Samarium(III))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "150.36",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 62,
      "electronsNeutral": 62,
      "naturalIsotopes": [
        {
          "name": "Sm-144",
          "neutron": "82n",
          "percent": "Stabil"
        },
        {
          "name": "Sm-147",
          "neutron": "85n",
          "percent": "Radioaktiv"
        },
        {
          "name": "Sm-149",
          "neutron": "87n",
          "percent": "Stabil"
        },
        {
          "name": "Sm-150",
          "neutron": "88n",
          "percent": "Stabil"
        },
        {
          "name": "Sm-152",
          "neutron": "90n",
          "percent": "Stabil"
        },
        {
          "name": "Sm-154",
          "neutron": "92n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f⁶ 6s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.17,
        "firstIonization": "545 kJ/mol",
        "density": "7.52 g/cm³",
        "meltingPoint": "1072°C",
        "boilingPoint": "1794°C",
        "electronAffinity": "50 kJ/mol",
        "atomicRadius": "185 pm",
        "specificHeat": "0.1960 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1879",
        "discoveredBy": "Lecoq de Boisbaudran",
        "namedBy": "Fra mineralet samarskitt"
      },
      "stseContext": [
        "Magnetteknologi (SmCo-magneter)"
      ],
      "commonUses": [
        "Samarium-kobolt-magneter (stabile ved høy temperatur)",
        "Kreftbehandling (Sm-153)"
      ],
      "hazards": [
        "Lav giftighet"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 8
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "63": {
    "id": 63,
    "symbol": "Eu",
    "name": "Europium",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Eu²⁺ (Europium(II)), Eu³⁺ (Europium(III))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "151.96",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 63,
      "electronsNeutral": 63,
      "naturalIsotopes": [
        {
          "name": "Eu-151",
          "neutron": "88n",
          "percent": "Stabil"
        },
        {
          "name": "Eu-153",
          "neutron": "90n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f⁷ 6s²",
        "oxidationStates": {
          "common": [
            "+2",
            "+3"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 1.2,
        "firstIonization": "547 kJ/mol",
        "density": "5.244 g/cm³",
        "meltingPoint": "826°C",
        "boilingPoint": "1529°C",
        "electronAffinity": "50 kJ/mol",
        "atomicRadius": "185 pm",
        "specificHeat": "0.1820 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1901",
        "discoveredBy": "Eugène-Anatole Demarçay",
        "namedBy": "Etter Europa"
      },
      "stseContext": [
        "Sikkerhetstrykk (lysende fargestoff i eurosedler)"
      ],
      "commonUses": [
        "Røde fosforer i TV-skjermer og LED-lys",
        "Fluorescerende prober"
      ],
      "hazards": [
        "Reagerer livlig med vann",
        "ikke giftig"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 9
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "64": {
    "id": 64,
    "symbol": "Gd",
    "name": "Gadolinium",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d + f)",
      "commonIons": "Gd³⁺ (Gadolinium(III))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "157.25",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 64,
      "electronsNeutral": 64,
      "naturalIsotopes": [
        {
          "name": "Gd-154",
          "neutron": "90n",
          "percent": "Stabil"
        },
        {
          "name": "Gd-155",
          "neutron": "91n",
          "percent": "Stabil"
        },
        {
          "name": "Gd-156",
          "neutron": "92n",
          "percent": "Stabil"
        },
        {
          "name": "Gd-157",
          "neutron": "93n",
          "percent": "Stabil"
        },
        {
          "name": "Gd-158",
          "neutron": "94n",
          "percent": "Stabil"
        },
        {
          "name": "Gd-160",
          "neutron": "96n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f⁷ 5d¹ 6s²",
        "configurationNote": "Avvikende konfigurasjon knyttet til ekstra stabilitet i det halvfylte 4f-underskallet.",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.2,
        "firstIonization": "593 kJ/mol",
        "density": "7.90 g/cm³",
        "meltingPoint": "1313°C",
        "boilingPoint": "3273°C",
        "electronAffinity": "50 kJ/mol",
        "atomicRadius": "180 pm",
        "specificHeat": "0.2400 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1880",
        "discoveredBy": "Jean Charles Galissard de Marignac",
        "namedBy": "Fra mineralet gadolinitt (etter Johan Gadolin)"
      },
      "stseContext": [
        "Medisinsk bildediagnostikk (MR-kontrastmidler)"
      ],
      "commonUses": [
        "MR-kontrastmidler (Magnevist)",
        "Nøytronskjerming",
        "Magnetisk kjøling"
      ],
      "hazards": [
        "Fritt ion er giftig",
        "chelatert form brukes medisinsk"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 10
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "65": {
    "id": 65,
    "symbol": "Tb",
    "name": "Terbium",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Tb³⁺ (Terbium(III))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "158.93",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 65,
      "electronsNeutral": 65,
      "naturalIsotopes": [
        {
          "name": "Tb-159",
          "neutron": "94n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f⁹ 6s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+4",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.1,
        "firstIonization": "566 kJ/mol",
        "density": "8.23 g/cm³",
        "meltingPoint": "1356°C",
        "boilingPoint": "3230°C",
        "electronAffinity": "50 kJ/mol",
        "atomicRadius": "175 pm",
        "specificHeat": "0.1820 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1843",
        "discoveredBy": "Carl Gustaf Mosander",
        "namedBy": "Fra Ytterby i Sverige"
      },
      "stseContext": [
        "Grønn energi (fosforer i sparepærer)"
      ],
      "commonUses": [
        "Grønne fosforer (lysstoffrør)",
        "Terfenol-D (magnetostriktiv legering)"
      ],
      "hazards": [
        "Lav giftighet"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 11
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "66": {
    "id": 66,
    "symbol": "Dy",
    "name": "Dysprosium",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Dy³⁺ (Dysprosium(III))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "162.50",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 66,
      "electronsNeutral": 66,
      "naturalIsotopes": [
        {
          "name": "Dy-156",
          "neutron": "90n",
          "percent": "Stabil"
        },
        {
          "name": "Dy-158",
          "neutron": "92n",
          "percent": "Stabil"
        },
        {
          "name": "Dy-160",
          "neutron": "94n",
          "percent": "Stabil"
        },
        {
          "name": "Dy-161",
          "neutron": "95n",
          "percent": "Stabil"
        },
        {
          "name": "Dy-162",
          "neutron": "96n",
          "percent": "Stabil"
        },
        {
          "name": "Dy-163",
          "neutron": "97n",
          "percent": "Stabil"
        },
        {
          "name": "Dy-164",
          "neutron": "98n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁰ 6s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.22,
        "firstIonization": "573 kJ/mol",
        "density": "8.540 g/cm³",
        "meltingPoint": "1412°C",
        "boilingPoint": "2567°C",
        "electronAffinity": "50 kJ/mol",
        "atomicRadius": "175 pm",
        "specificHeat": "0.1670 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1886",
        "discoveredBy": "Lecoq de Boisbaudran",
        "namedBy": "Fra gresk dysprositos («vanskelig å få tak i»)"
      },
      "stseContext": [
        "Elbiler (tilsetning i magneter)"
      ],
      "commonUses": [
        "Tilsetning i neodymmagneter (øker varmebestandigheten)",
        "Kontrollstaver"
      ],
      "hazards": [
        "Lav giftighet",
        "støv er brannfarlig"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 12
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "67": {
    "id": 67,
    "symbol": "Ho",
    "name": "Holmium",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Ho³⁺ (Holmium(III))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "164.93",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 67,
      "electronsNeutral": 67,
      "naturalIsotopes": [
        {
          "name": "Ho-165",
          "neutron": "98n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹¹ 6s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.23,
        "firstIonization": "581 kJ/mol",
        "density": "8.795 g/cm³",
        "meltingPoint": "1474°C",
        "boilingPoint": "2700°C",
        "electronAffinity": "50 kJ/mol",
        "atomicRadius": "175 pm",
        "specificHeat": "0.1650 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1878",
        "discoveredBy": "Jacques-Louis Soret",
        "namedBy": "Fra Holmia (latin for Stockholm)"
      },
      "stseContext": [
        "Kirurgi (Ho:YAG-lasere)"
      ],
      "commonUses": [
        "Kirurgiske lasere (nyrestein)",
        "Sterkeste magnetfelt (konsentrerer magnetisk fluks)"
      ],
      "hazards": [
        "Lav giftighet"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 13
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "68": {
    "id": 68,
    "symbol": "Er",
    "name": "Erbium",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Er³⁺ (Erbium(III))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "167.26",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 68,
      "electronsNeutral": 68,
      "naturalIsotopes": [
        {
          "name": "Er-162",
          "neutron": "94n",
          "percent": "Stabil"
        },
        {
          "name": "Er-164",
          "neutron": "96n",
          "percent": "Stabil"
        },
        {
          "name": "Er-166",
          "neutron": "98n",
          "percent": "Stabil"
        },
        {
          "name": "Er-167",
          "neutron": "99n",
          "percent": "Stabil"
        },
        {
          "name": "Er-168",
          "neutron": "100n",
          "percent": "Stabil"
        },
        {
          "name": "Er-170",
          "neutron": "102n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹² 6s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.24,
        "firstIonization": "589 kJ/mol",
        "density": "9.066 g/cm³",
        "meltingPoint": "1529°C",
        "boilingPoint": "2868°C",
        "electronAffinity": "50 kJ/mol",
        "atomicRadius": "175 pm",
        "specificHeat": "0.1680 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1843",
        "discoveredBy": "Carl Gustaf Mosander",
        "namedBy": "Fra Ytterby i Sverige"
      },
      "stseContext": [
        "Telekommunikasjon (signalforsterkere i fiberoptikk)"
      ],
      "commonUses": [
        "EDFA (erbiumdopede fiberforsterkere)",
        "Hudlasere",
        "Rosa glassfarging"
      ],
      "hazards": [
        "Lav giftighet"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 14
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "69": {
    "id": 69,
    "symbol": "Tm",
    "name": "Tulium",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Tm³⁺ (Tulium(III))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "168.93",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 69,
      "electronsNeutral": 69,
      "naturalIsotopes": [
        {
          "name": "Tm-169",
          "neutron": "100n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹³ 6s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.25,
        "firstIonization": "597 kJ/mol",
        "density": "9.32 g/cm³",
        "meltingPoint": "1545°C",
        "boilingPoint": "1950°C",
        "electronAffinity": "50 kJ/mol",
        "atomicRadius": "175 pm",
        "specificHeat": "0.1600 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1879",
        "discoveredBy": "Per Teodor Cleve",
        "namedBy": "Etter Thule (det mytiske Norden)"
      },
      "stseContext": [
        "Bærbar røntgen (Tm-170-kilde)"
      ],
      "commonUses": [
        "Bærbare røntgenapparater",
        "Lasere",
        "Eurosedler"
      ],
      "hazards": [
        "Lav giftighet"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 15
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "70": {
    "id": 70,
    "symbol": "Yb",
    "name": "Ytterbium",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Yb²⁺ (Ytterbium(II)), Yb³⁺ (Ytterbium(III))",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "173.05",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 70,
      "electronsNeutral": 70,
      "naturalIsotopes": [
        {
          "name": "Yb-168",
          "neutron": "98n",
          "percent": "Stabil"
        },
        {
          "name": "Yb-170",
          "neutron": "100n",
          "percent": "Stabil"
        },
        {
          "name": "Yb-171",
          "neutron": "101n",
          "percent": "Stabil"
        },
        {
          "name": "Yb-172",
          "neutron": "102n",
          "percent": "Stabil"
        },
        {
          "name": "Yb-173",
          "neutron": "103n",
          "percent": "Stabil"
        },
        {
          "name": "Yb-174",
          "neutron": "104n",
          "percent": "Stabil"
        },
        {
          "name": "Yb-176",
          "neutron": "106n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 6s²",
        "oxidationStates": {
          "common": [
            "+2",
            "+3"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 1.1,
        "firstIonization": "603 kJ/mol",
        "density": "6.90 g/cm³",
        "meltingPoint": "824°C",
        "boilingPoint": "1196°C",
        "electronAffinity": "N/A",
        "atomicRadius": "175 pm",
        "specificHeat": "0.1540 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1878",
        "discoveredBy": "Jean Charles Galissard de Marignac",
        "namedBy": "Fra Ytterby i Sverige"
      },
      "stseContext": [
        "Atomur (verdens mest stabile klokker)"
      ],
      "commonUses": [
        "Fiberlasere",
        "Belastningsmålere",
        "Atomur"
      ],
      "hazards": [
        "Irriterer øyne og hud"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 16
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "71": {
    "id": 71,
    "symbol": "Lu",
    "name": "Lutetium",
    "level1_basic": {
      "type": "Lantanoid",
      "group": null,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Lu³⁺ (Lutetium)",
      "block": "f",
      "series": "Lantanoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "174.97",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 71,
      "electronsNeutral": 71,
      "naturalIsotopes": [
        {
          "name": "Lu-175",
          "neutron": "104n",
          "percent": "Stabil"
        },
        {
          "name": "Lu-176",
          "neutron": "105n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d¹ 6s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.27,
        "firstIonization": "524 kJ/mol",
        "density": "9.841 g/cm³",
        "meltingPoint": "1663°C",
        "boilingPoint": "3402°C",
        "electronAffinity": "31 kJ/mol",
        "atomicRadius": "175 pm",
        "specificHeat": "0.1540 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1907",
        "discoveredBy": "Georges Urbain",
        "namedBy": "Fra Lutetia (Paris)"
      },
      "stseContext": [
        "Kreftbehandling (Lu-177-stråleterapi)",
        "Krakking av råolje"
      ],
      "commonUses": [
        "PET-skannerdetektorer (LSO-krystaller)",
        "Kreftbehandling",
        "Katalysatorer"
      ],
      "hazards": [
        "Lav giftighet"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "9",
      "fallbackDisplayColumn": 17
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "72": {
    "id": 72,
    "symbol": "Hf",
    "name": "Hafnium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 4,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+4"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "178.49",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 72,
      "electronsNeutral": 72,
      "naturalIsotopes": [
        {
          "name": "Hf-176",
          "neutron": "104n",
          "percent": "Stabil"
        },
        {
          "name": "Hf-177",
          "neutron": "105n",
          "percent": "Stabil"
        },
        {
          "name": "Hf-178",
          "neutron": "106n",
          "percent": "Stabil"
        },
        {
          "name": "Hf-179",
          "neutron": "107n",
          "percent": "Stabil"
        },
        {
          "name": "Hf-180",
          "neutron": "108n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d² 6s²",
        "oxidationStates": {
          "common": [
            "+4"
          ],
          "possible": [
            "+3",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.3,
        "firstIonization": "659 kJ/mol",
        "density": "13.31 g/cm³",
        "meltingPoint": "2233°C",
        "boilingPoint": "4603°C",
        "electronAffinity": "78.6 kJ/mol",
        "atomicRadius": "155 pm",
        "specificHeat": "0.1440 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1923",
        "discoveredBy": "Dirk Coster & George de Hevesy",
        "namedBy": "Fra Hafnia (København)"
      },
      "stseContext": [
        "Kjernereaktorer (kontrollstaver)",
        "Mikroprosessorer"
      ],
      "commonUses": [
        "Kontrollstaver i reaktorer (absorberer nøytroner)",
        "Dyser til plasmakuttere",
        "Intel-brikker (high-k-dielektrikum)"
      ],
      "hazards": [
        "Fint støv selvantenner i luft"
      ]
    }
  },
  "73": {
    "id": 73,
    "symbol": "Ta",
    "name": "Tantal",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 5,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+5"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "180.95",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 73,
      "electronsNeutral": 73,
      "naturalIsotopes": [
        {
          "name": "Ta-180m",
          "neutron": "107n",
          "percent": "Stabil (metastabil isomer, 0.012%)"
        },
        {
          "name": "Ta-181",
          "neutron": "108n",
          "percent": "Stabil (99.988%)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d³ 6s²",
        "oxidationStates": {
          "common": [
            "+5"
          ],
          "possible": [
            "+4",
            "+3",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.5,
        "firstIonization": "761 kJ/mol",
        "density": "16.69 g/cm³",
        "meltingPoint": "3017°C",
        "boilingPoint": "5458°C",
        "electronAffinity": "14.5 kJ/mol",
        "atomicRadius": "145 pm",
        "specificHeat": "0.1400 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1802",
        "discoveredBy": "Anders Gustaf Ekeberg",
        "namedBy": "Etter Tantalos (gresk mytologi)"
      },
      "stseContext": [
        "Elektronikkens leverandørkjede («konfliktmineral»)"
      ],
      "commonUses": [
        "Kondensatorer i smarttelefoner og bærbare PC-er",
        "Kirurgiske implantater (inerte)"
      ],
      "hazards": [
        "Lav giftighet",
        "biokompatibelt"
      ]
    },
    "isotopeNotes": "Naturlig forekommende ¹⁸⁰ᵐTa er en metastabil kjerneisomer — den eneste som finnes naturlig. Grunntilstanden ¹⁸⁰Ta (t½ ~8 t) er aldri observert i naturen. ¹⁸⁰ᵐTa er observasjonsmessig stabil (t½ > 1.2×10¹⁵ år).",
    "chemistryNotes": "Tantal opptrer oftest i oksidasjonstrinn +5 i forbindelser som Ta₂O₅. Den tidligere oppføringen «ingen» for vanlige ioner var feil. Tantal har oksidasjonstrinn +5, men danner ikke enkle Ta⁵⁺-ioner i vannløsning."
  },
  "74": {
    "id": 74,
    "symbol": "W",
    "name": "Wolfram",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 6,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+6, +5, +4"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "183.84",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 74,
      "electronsNeutral": 74,
      "naturalIsotopes": [
        {
          "name": "W-180",
          "neutron": "106n",
          "percent": "Radioaktiv (0.12%, α-henfall, t½ ~1.8×10¹⁸ år)"
        },
        {
          "name": "W-182",
          "neutron": "108n",
          "percent": "Stabil (26.50%)"
        },
        {
          "name": "W-183",
          "neutron": "109n",
          "percent": "Stabil (14.31%)"
        },
        {
          "name": "W-184",
          "neutron": "110n",
          "percent": "Stabil (30.64%)"
        },
        {
          "name": "W-186",
          "neutron": "112n",
          "percent": "Radioaktiv (28.43%, t½ ~4.1×10¹⁸ år, α)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d⁴ 6s²",
        "oxidationStates": {
          "common": [
            "+6"
          ],
          "possible": [
            "+5",
            "+4",
            "+3",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.36,
        "firstIonization": "770 kJ/mol",
        "density": "19.25 g/cm³",
        "meltingPoint": "3422°C",
        "boilingPoint": "5555°C",
        "electronAffinity": "106.1 kJ/mol",
        "atomicRadius": "135 pm",
        "specificHeat": "0.1320 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1783",
        "discoveredBy": "Juan José & Fausto Elhuyar",
        "namedBy": "Svensk tung sten («tung stein»); symbolet W fra Wolfram"
      },
      "stseContext": [
        "Belysning (glødetråder)",
        "Militært (kinetiske våpen)"
      ],
      "commonUses": [
        "Glødetråder i lyspærer",
        "TIG-sveising",
        "Panserbrytende ammunisjon"
      ],
      "hazards": [
        "Støv irriterer lungene",
        "stort sett ikke giftig"
      ]
    },
    "isotopeNotes": "Naturlig wolfram har fem isotoper. ¹⁸⁰W og ¹⁸⁶W er svakt radioaktive (α-emittere med ekstremt lang halveringstid). ¹⁸²W, ¹⁸³W og ¹⁸⁴W er observasjonsmessig stabile.",
    "chemistryNotes": "Oksidasjonstrinn +6 er vanligst (WO₃, WO₄²⁻, WF₆). Det eldre kokepunktet 5930°C i noen kilder regnes nå som utdatert; moderne konsensus er ~5555°C (CRC, RSC). Wolfram danner ikke et enkelt enatomig W⁶⁺-ion."
  },
  "75": {
    "id": 75,
    "symbol": "Re",
    "name": "Renium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 7,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+7"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "186.21",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 75,
      "electronsNeutral": 75,
      "naturalIsotopes": [
        {
          "name": "Re-185",
          "neutron": "110n",
          "percent": "Stabil"
        },
        {
          "name": "Re-187",
          "neutron": "112n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d⁵ 6s²",
        "oxidationStates": {
          "common": [
            "+7"
          ],
          "possible": [
            "+6",
            "+5",
            "+4",
            "+3",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.9,
        "firstIonization": "760 kJ/mol",
        "density": "21.02 g/cm³",
        "meltingPoint": "3186°C",
        "boilingPoint": "5596°C",
        "electronAffinity": "151 kJ/mol",
        "atomicRadius": "135 pm",
        "specificHeat": "0.1370 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1925",
        "discoveredBy": "Walter Noddack, Ida Tacke, Otto Berg",
        "namedBy": "Fra Rhenus (elven Rhinen)"
      },
      "stseContext": [
        "Luftfart (superlegeringer i jetmotorer)"
      ],
      "commonUses": [
        "Turbinblader i jetmotorer",
        "Termoelementer",
        "Katalysatorer"
      ],
      "hazards": [
        "Lav giftighet"
      ]
    }
  },
  "76": {
    "id": 76,
    "symbol": "Os",
    "name": "Osmium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 8,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+4, +8"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "190.23",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 76,
      "electronsNeutral": 76,
      "naturalIsotopes": [
        {
          "name": "Os-186",
          "neutron": "110n",
          "percent": "Stabil"
        },
        {
          "name": "Os-187",
          "neutron": "111n",
          "percent": "Stabil"
        },
        {
          "name": "Os-188",
          "neutron": "112n",
          "percent": "Stabil"
        },
        {
          "name": "Os-189",
          "neutron": "113n",
          "percent": "Stabil"
        },
        {
          "name": "Os-190",
          "neutron": "114n",
          "percent": "Stabil"
        },
        {
          "name": "Os-192",
          "neutron": "116n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d⁶ 6s²",
        "oxidationStates": {
          "common": [
            "+4",
            "+8"
          ],
          "possible": [
            "+2",
            "+3",
            "+6",
            "+7"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.2,
        "firstIonization": "840 kJ/mol",
        "density": "22.59 g/cm³",
        "meltingPoint": "3033°C",
        "boilingPoint": "5012°C",
        "electronAffinity": "205.3 kJ/mol",
        "atomicRadius": "130 pm",
        "specificHeat": "0.1300 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1803",
        "discoveredBy": "Smithson Tennant",
        "namedBy": "Fra gresk osme (lukt)"
      },
      "stseContext": [
        "Tetthetsgrenser (det tetteste naturlig forekommende stoffet)"
      ],
      "commonUses": [
        "Fyllepennspisser",
        "Elektriske kontakter",
        "Framkalling av fingeravtrykk"
      ],
      "hazards": [
        "OsO₄ er ekstremt giftig og flyktig (kan gi blindhet)"
      ]
    }
  },
  "77": {
    "id": 77,
    "symbol": "Ir",
    "name": "Iridium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 9,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3, +4"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "192.22",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 77,
      "electronsNeutral": 77,
      "naturalIsotopes": [
        {
          "name": "Ir-191",
          "neutron": "114n",
          "percent": "Stabil"
        },
        {
          "name": "Ir-193",
          "neutron": "116n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d⁷ 6s²",
        "oxidationStates": {
          "common": [
            "+3",
            "+4"
          ],
          "possible": [
            "+1",
            "+2",
            "+5",
            "+6"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.2,
        "firstIonization": "880 kJ/mol",
        "density": "22.56 g/cm³",
        "meltingPoint": "2466°C",
        "boilingPoint": "4428°C",
        "electronAffinity": "222.8 kJ/mol",
        "atomicRadius": "135 pm",
        "specificHeat": "0.1310 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1803",
        "discoveredBy": "Smithson Tennant",
        "namedBy": "Fra gresk iris (regnbue, på grunn av saltenes farger)"
      },
      "stseContext": [
        "Geologi (K-Pg-grenselaget som bevis for dinosaurenes utryddelse)"
      ],
      "commonUses": [
        "Tennplugger",
        "Digler",
        "Meterstandarden (Pt-Ir-legering)"
      ],
      "hazards": [
        "Lav giftighet",
        "støv er brannfarlig"
      ]
    }
  },
  "78": {
    "id": 78,
    "symbol": "Pt",
    "name": "Platina",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 10,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+2, +4"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "195.08",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 78,
      "electronsNeutral": 78,
      "naturalIsotopes": [
        {
          "name": "Pt-190",
          "neutron": "112n",
          "percent": "Radioaktiv"
        },
        {
          "name": "Pt-192",
          "neutron": "114n",
          "percent": "Stabil"
        },
        {
          "name": "Pt-194",
          "neutron": "116n",
          "percent": "Stabil"
        },
        {
          "name": "Pt-195",
          "neutron": "117n",
          "percent": "Stabil"
        },
        {
          "name": "Pt-196",
          "neutron": "118n",
          "percent": "Stabil"
        },
        {
          "name": "Pt-198",
          "neutron": "120n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d⁹ 6s¹",
        "oxidationStates": {
          "common": [
            "+2",
            "+4"
          ],
          "possible": [
            "0",
            "+1",
            "+3",
            "+6"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.28,
        "firstIonization": "870 kJ/mol",
        "density": "21.45 g/cm³",
        "meltingPoint": "1768.3°C",
        "boilingPoint": "3825°C",
        "electronAffinity": "N/A",
        "atomicRadius": "135 pm",
        "specificHeat": "0.1330 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1735",
        "discoveredBy": "Antonio de Ulloa",
        "namedBy": "Fra spansk platina («lite sølv»)"
      },
      "stseContext": [
        "Grønn teknologi (hydrogenbrenselceller)",
        "Medisin (cellegift)"
      ],
      "commonUses": [
        "Katalysatorer i biler",
        "Smykker",
        "Pacemakerelektroder",
        "Cisplatin (kreftmedisin)"
      ],
      "hazards": [
        "Metallisk Pt er inert",
        "salter kan gi astma"
      ]
    }
  },
  "79": {
    "id": 79,
    "symbol": "Au",
    "name": "Gull",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 11,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Au⁺ (Gull(I)), Au³⁺ (Gull(III))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "196.97",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 79,
      "electronsNeutral": 79,
      "naturalIsotopes": [
        {
          "name": "Au-197",
          "neutron": "118n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d¹⁰ 6s¹",
        "oxidationStates": {
          "common": [
            "+1",
            "+3"
          ],
          "possible": [
            "+2",
            "+5"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.54,
        "firstIonization": "890 kJ/mol",
        "density": "19.30 g/cm³",
        "meltingPoint": "1064.2°C",
        "boilingPoint": "2856°C",
        "electronAffinity": "19.2 kJ/mol",
        "atomicRadius": "135 pm",
        "specificHeat": "0.1291 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "Forhistorisk (~6000 f.Kr.)",
        "discoveredBy": "Oldtidssivilisasjoner",
        "namedBy": "Gammelengelsk gold (symbolet Au fra latin aurum)"
      },
      "stseContext": [
        "Økonomi (gullstandarden)",
        "Elektronikk (korrosjonsfrie kontakter)"
      ],
      "commonUses": [
        "Penger/smykker",
        "Belegg i elektronikk",
        "Strålingsskjerming"
      ],
      "hazards": [
        "Ikke giftig (spiselig som bladgull)"
      ]
    }
  },
  "80": {
    "id": 80,
    "symbol": "Hg",
    "name": "Kvikksølv",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 12,
      "period": "6",
      "phaseAtSTP": "Væske",
      "valenceElectrons": "2",
      "commonIons": "Hg₂²⁺ (Kvikksølv(I)), Hg²⁺ (Kvikksølv(II))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "200.59",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 80,
      "electronsNeutral": 80,
      "naturalIsotopes": [
        {
          "name": "Hg-196",
          "neutron": "116n",
          "percent": "Stabil"
        },
        {
          "name": "Hg-198",
          "neutron": "118n",
          "percent": "Stabil"
        },
        {
          "name": "Hg-199",
          "neutron": "119n",
          "percent": "Stabil"
        },
        {
          "name": "Hg-200",
          "neutron": "120n",
          "percent": "Stabil"
        },
        {
          "name": "Hg-201",
          "neutron": "121n",
          "percent": "Stabil"
        },
        {
          "name": "Hg-202",
          "neutron": "122n",
          "percent": "Stabil"
        },
        {
          "name": "Hg-204",
          "neutron": "124n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d¹⁰ 6s²",
        "oxidationStates": {
          "common": [
            "+1",
            "+2"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 2,
        "firstIonization": "1007 kJ/mol",
        "density": "13.534 g/cm³",
        "meltingPoint": "-38.83°C",
        "boilingPoint": "356.7°C",
        "electronAffinity": "35.1 kJ/mol",
        "atomicRadius": "150 pm",
        "specificHeat": "0.1395 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "~1500 BCE",
        "discoveredBy": "Oldtidens egyptere/kinesere",
        "namedBy": "Etter planeten Merkur (symbolet Hg fra hydrargyrum)"
      },
      "stseContext": [
        "Miljøtoksikologi (Minamata-sykdommen)",
        "Bioakkumulering i fisk"
      ],
      "commonUses": [
        "Termometre (historisk)",
        "Tannamalgam",
        "Lysstoffrør"
      ],
      "hazards": [
        "Svært giftig nervegift (damp og forbindelser)"
      ]
    }
  },
  "81": {
    "id": 81,
    "symbol": "Tl",
    "name": "Tallium",
    "level1_basic": {
      "type": "Ettovergangsmetall",
      "group": 13,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "3 (oppfører seg som 1)",
      "commonIons": "Tl⁺ (Tallium(I)), Tl³⁺ (Tallium(III))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "204.38",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 81,
      "electronsNeutral": 81,
      "naturalIsotopes": [
        {
          "name": "Tl-203",
          "neutron": "122n",
          "percent": "Stabil"
        },
        {
          "name": "Tl-205",
          "neutron": "124n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹",
        "oxidationStates": {
          "common": [
            "+1",
            "+3"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 1.62,
        "firstIonization": "589 kJ/mol",
        "density": "11.85 g/cm³",
        "meltingPoint": "304°C",
        "boilingPoint": "1473°C",
        "electronAffinity": "91.2 kJ/mol",
        "atomicRadius": "190 pm",
        "specificHeat": "0.1290 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1861",
        "discoveredBy": "William Crookes",
        "namedBy": "Fra gresk thallos (grønn kvist)"
      },
      "stseContext": [
        "Rettsmedisin («giftmorderens gift»)"
      ],
      "commonUses": [
        "Rottegift (forbudt)",
        "Elektronikk",
        "Hjerteundersøkelser (Tl-201)"
      ],
      "hazards": [
        "Ekstremt giftig",
        "hoper seg opp i kroppen"
      ]
    }
  },
  "82": {
    "id": 82,
    "symbol": "Pb",
    "name": "Bly",
    "level1_basic": {
      "type": "Ettovergangsmetall",
      "group": 14,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "4",
      "commonIons": "Pb²⁺ (Bly(II)), Pb⁴⁺ (Bly(IV))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "207.2",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 82,
      "electronsNeutral": 82,
      "naturalIsotopes": [
        {
          "name": "Pb-204",
          "neutron": "122n",
          "percent": "Stabil"
        },
        {
          "name": "Pb-206",
          "neutron": "124n",
          "percent": "Stabil"
        },
        {
          "name": "Pb-207",
          "neutron": "125n",
          "percent": "Stabil"
        },
        {
          "name": "Pb-208",
          "neutron": "126n",
          "percent": "Stabil"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²",
        "oxidationStates": {
          "common": [
            "+2",
            "+4"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 2.33,
        "firstIonization": "716 kJ/mol",
        "density": "11.34 g/cm³",
        "meltingPoint": "327.5°C",
        "boilingPoint": "1749°C",
        "electronAffinity": "183.3 kJ/mol",
        "atomicRadius": "180 pm",
        "specificHeat": "0.1270 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "~7000 BCE",
        "discoveredBy": "Oldtidssivilisasjoner",
        "namedBy": "Gammelengelsk lead (symbolet Pb fra latin plumbum)"
      },
      "stseContext": [
        "Folkehelse (vannkrisen i Flint)",
        "Miljøforbud (blyholdig bensin)"
      ],
      "commonUses": [
        "Bilbatterier (blysyre)",
        "Strålingsskjerming",
        "Prosjektiler"
      ],
      "hazards": [
        "Kraftig nervegift",
        "påvirker IQ hos barn"
      ]
    }
  },
  "83": {
    "id": 83,
    "symbol": "Bi",
    "name": "Vismut",
    "level1_basic": {
      "type": "Ettovergangsmetall",
      "group": 15,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "5",
      "commonIons": "Bi³⁺ (Vismut(III))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "208.98",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 83,
      "electronsNeutral": 83,
      "naturalIsotopes": [
        {
          "name": "Bi-209",
          "neutron": "126n",
          "percent": "Radioaktiv (100%, α, t½ ~2.01×10¹⁹ år)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³",
        "oxidationStates": {
          "common": [
            "+3",
            "+5"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 2.02,
        "firstIonization": "703 kJ/mol",
        "density": "9.78 g/cm³",
        "meltingPoint": "271.4°C",
        "boilingPoint": "1564°C",
        "electronAffinity": "270.1 kJ/mol",
        "atomicRadius": "160 pm",
        "specificHeat": "0.1220 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "~1000 CE",
        "discoveredBy": "Alkymister (forvekslet med Pb/Sn)",
        "namedBy": "Tysk Wismut (masse)"
      },
      "stseContext": [
        "Grønn kjemi (giftfri blyerstatning)"
      ],
      "commonUses": [
        "Pepto-Bismol (magemedisin)",
        "Blyfri hagl/loddetinn",
        "Sprinkleranlegg"
      ],
      "hazards": [
        "Lav giftighet (uvanlig for tungmetaller)"
      ]
    },
    "isotopeNotes": "²⁰⁹Bi ble lenge regnet som den tyngste stabile isotopen. I 2003 ble det vist at den er α-radioaktiv med en ekstremt lang halveringstid på ~2.01×10¹⁹ år."
  },
  "84": {
    "id": 84,
    "symbol": "Po",
    "name": "Polonium",
    "level1_basic": {
      "type": "Ettovergangsmetall",
      "group": 16,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "6",
      "commonIons": "Po²⁺ (Polonium(II)), Po⁴⁺ (Polonium(IV))"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "[209] (radioaktiv)",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 84,
      "electronsNeutral": 84,
      "naturallyOccurringRadioisotopes": [
        {
          "name": "Po-209",
          "neutron": "125n",
          "percent": "Radioaktiv"
        },
        {
          "name": "Po-210",
          "neutron": "126n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴",
        "oxidationStates": {
          "common": [
            "-2",
            "+4"
          ],
          "possible": [
            "+2",
            "+6"
          ]
        }
      },
      "physical": {
        "electronegativity": 2,
        "firstIonization": "812 kJ/mol",
        "density": "9.196 g/cm³",
        "meltingPoint": "254°C",
        "boilingPoint": "962°C",
        "electronAffinity": "N/A",
        "atomicRadius": "190 pm",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1898",
        "discoveredBy": "Marie & Pierre Curie",
        "namedBy": "Etter Polen (Maries hjemland)"
      },
      "stseContext": [
        "Atomattentat (Litvinenko-forgiftningen)",
        "Fjerning av statisk elektrisitet"
      ],
      "commonUses": [
        "Antistatiske børster",
        "Varmekilde i satellitter (sjelden)"
      ],
      "hazards": [
        "Ekstremt radiotoksisk (alfa-emitter)",
        "dødelig i mikrogram-mengder"
      ]
    }
  },
  "85": {
    "id": 85,
    "symbol": "At",
    "name": "Astat",
    "level1_basic": {
      "type": "Halogen",
      "group": 17,
      "period": "6",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "7",
      "commonIons": "At⁻ (Astatid, antatt)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "[210] (radioaktiv)",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 85,
      "electronsNeutral": 85,
      "naturallyOccurringRadioisotopes": [
        {
          "name": "At-218",
          "neutron": "133n",
          "percent": "Radioaktiv (spormengde, fra ²³⁸U-kjeden)"
        },
        {
          "name": "At-219",
          "neutron": "134n",
          "percent": "Radioaktiv (spormengde, fra ²³⁵U-kjeden)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵",
        "oxidationStates": {
          "common": [
            "-1"
          ],
          "possible": [
            "+1",
            "+3",
            "+5",
            "+7"
          ]
        }
      },
      "physical": {
        "electronegativity": 2.2,
        "firstIonization": "899 kJ/mol (anslått)",
        "density": "~6.2–6.5 g/cm³ (anslått)",
        "meltingPoint": "~302°C (anslått)",
        "boilingPoint": "~337°C (anslått)",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1940",
        "discoveredBy": "Dale R. Corson, Kenneth Ross MacKenzie, Emilio Segrè",
        "namedBy": "Fra gresk astatos (ustabil)"
      },
      "stseContext": [
        "Målrettet alfaterapi (kreftforskning)"
      ],
      "commonUses": [
        "Kun medisinsk forskning (det sjeldneste naturlige grunnstoffet)"
      ],
      "hazards": [
        "Svært radioaktivt"
      ]
    },
    "isotopeNotes": "At-218 og At-219 finnes i spormengder i naturlige henfallskjeder fra uran. At-210 og At-211 er bare framstilt syntetisk. At-211 (t½ 7.2 t) er aktuell for målrettet alfaterapi.",
    "dataQualityNotes": [
      "Tettheten er anslått ut fra periodiske trender; astat i store mengder er aldri observert. Smelte- og kokepunkt er ekstrapolert og svært usikre."
    ]
  },
  "86": {
    "id": 86,
    "symbol": "Rn",
    "name": "Radon",
    "level1_basic": {
      "type": "Edelgass",
      "group": 18,
      "period": "6",
      "phaseAtSTP": "Gass",
      "valenceElectrons": "8",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "0"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "[222] (radioaktiv)",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 86,
      "electronsNeutral": 86,
      "naturallyOccurringRadioisotopes": [
        {
          "name": "Rn-219",
          "neutron": "133n",
          "percent": "Radioaktiv (fra ²³⁵U-kjeden, t½ 3.96 s)"
        },
        {
          "name": "Rn-220",
          "neutron": "134n",
          "percent": "Radioaktiv (fra ²³²Th-kjeden, t½ 55.6 s)"
        },
        {
          "name": "Rn-222",
          "neutron": "136n",
          "percent": "Radioaktiv (fra ²³⁸U-kjeden, t½ 3.82 d)"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶",
        "oxidationStates": {
          "common": [
            "0"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "1037 kJ/mol",
        "density": "9.73 g/L",
        "meltingPoint": "-71°C",
        "boilingPoint": "-61.7°C",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "0.0937 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1900",
        "discoveredBy": "Friedrich Ernst Dorn",
        "namedBy": "Avledet av radium"
      },
      "stseContext": [
        "Inneklima (risiko for lungekreft i kjellere)"
      ],
      "commonUses": [
        "Strålebehandling (historisk)",
        "Forskning på jordskjelvvarsling"
      ],
      "hazards": [
        "Radioaktiv gass",
        "kreftframkallende ved innånding"
      ]
    },
    "isotopeNotes": "Rn-211 var tidligere feilaktig oppført. De tre naturlig forekommende radonisotopene er ²¹⁹Rn (actinon), ²²⁰Rn (thoron) og ²²²Rn (radon), som dannes i hver sin naturlige henfallskjede. ²²²Rn betyr mest for helse og miljø."
  },
  "87": {
    "id": 87,
    "symbol": "Fr",
    "name": "Francium",
    "level1_basic": {
      "type": "Alkalimetall",
      "group": 1,
      "period": "7",
      "phaseAtSTP": "Væske (antatt)",
      "valenceElectrons": "1",
      "commonIons": "Fr⁺ (Francium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "[223] (radioaktiv)",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 87,
      "electronsNeutral": 87,
      "naturallyOccurringRadioisotopes": [
        {
          "name": "Fr-223",
          "neutron": "136n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 7s¹",
        "oxidationStates": {
          "common": [
            "+1"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 0.79,
        "firstIonization": "380 kJ/mol",
        "density": "~2.48 g/cm³ (beregnet)",
        "meltingPoint": "~21°C (beregnet)",
        "boilingPoint": "~677°C (beregnet)",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1939",
        "discoveredBy": "Marguerite Perey",
        "namedBy": "Etter Frankrike"
      },
      "stseContext": [
        "Grunnleggende fysikk (studier av paritetsbrudd)"
      ],
      "commonUses": [
        "Kun forskning (ekstremt sjeldent og radioaktivt)"
      ],
      "hazards": [
        "Svært radioaktivt"
      ]
    },
    "dataQualityNotes": [
      "Alle fysiske egenskaper er beregnede anslag. Francium er aldri framstilt i veibare mengder."
    ]
  },
  "88": {
    "id": 88,
    "symbol": "Ra",
    "name": "Radium",
    "level1_basic": {
      "type": "Jordalkalimetall",
      "group": 2,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "2",
      "commonIons": "Ra²⁺ (Radium)"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "[226] (radioaktiv)",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 88,
      "electronsNeutral": 88,
      "naturallyOccurringRadioisotopes": [
        {
          "name": "Ra-223",
          "neutron": "135n",
          "percent": "Radioaktiv"
        },
        {
          "name": "Ra-224",
          "neutron": "136n",
          "percent": "Radioaktiv"
        },
        {
          "name": "Ra-226",
          "neutron": "138n",
          "percent": "Radioaktiv"
        },
        {
          "name": "Ra-228",
          "neutron": "140n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 7s²",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 0.9,
        "firstIonization": "509 kJ/mol",
        "density": "5.5 g/cm³",
        "meltingPoint": "696°C",
        "boilingPoint": "1737°C",
        "electronAffinity": "N/A",
        "atomicRadius": "215 pm",
        "specificHeat": "0.0920 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1898",
        "discoveredBy": "Marie & Pierre Curie",
        "namedBy": "Latin radius (stråle)"
      },
      "stseContext": [
        "Arbeiderrettigheter (forgiftningssakene med «Radium Girls»)",
        "Kreftmedisinens historie"
      ],
      "commonUses": [
        "Historisk selvlysende maling (forbudt)",
        "Kreftbehandling (Ra-223)"
      ],
      "hazards": [
        "Svært radiotoksisk, søker til beinvev (etterligner kalsium)"
      ]
    }
  },
  "89": {
    "id": 89,
    "symbol": "Ac",
    "name": "Aktinium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ac³⁺ (Aktinium)",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "[227] (radioaktiv)",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 89,
      "electronsNeutral": 89,
      "naturallyOccurringRadioisotopes": [
        {
          "name": "Ac-227",
          "neutron": "138n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 6d¹ 7s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 1.1,
        "firstIonization": "499 kJ/mol",
        "density": "10.07 g/cm³",
        "meltingPoint": "1050°C",
        "boilingPoint": "3198°C",
        "electronAffinity": "N/A",
        "atomicRadius": "195 pm",
        "specificHeat": "0.1200 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1899",
        "discoveredBy": "André-Louis Debierne",
        "namedBy": "Gresk aktis (stråle)"
      },
      "stseContext": [
        "Målrettet alfaterapi (TAT) mot kreft"
      ],
      "commonUses": [
        "Nøytronkilde",
        "Immunterapi (Ac-225)"
      ],
      "hazards": [
        "Svært radioaktivt"
      ]
    },
    "dataQualityNotes": [
      "Noen fysiske egenskaper er usikre på grunn av begrensede eksperimentelle data.",
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ],
    "uiLayout": {
      "fallbackDisplayRow": "7",
      "fallbackDisplayColumn": 3
    }
  },
  "90": {
    "id": 90,
    "symbol": "Th",
    "name": "Thorium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d + f)",
      "commonIons": "Th⁴⁺ (Thorium(IV))",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "232.04",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 90,
      "electronsNeutral": 90,
      "naturallyOccurringRadioisotopes": [
        {
          "name": "Th-232",
          "neutron": "142n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 6d² 7s²",
        "oxidationStates": {
          "common": [
            "+4"
          ],
          "possible": [
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.3,
        "firstIonization": "587 kJ/mol",
        "density": "11.72 g/cm³",
        "meltingPoint": "1750°C",
        "boilingPoint": "4788°C",
        "electronAffinity": "N/A",
        "atomicRadius": "180 pm",
        "specificHeat": "0.1180 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1829",
        "discoveredBy": "Jöns Jakob Berzelius",
        "namedBy": "Tor (norrøn tordengud)"
      },
      "stseContext": [
        "Framtidens energi (thorium-saltsmeltereaktorer)"
      ],
      "commonUses": [
        "Glødenett i gasslamper",
        "TIG-sveiseelektroder",
        "Mulig kjernebrensel"
      ],
      "hazards": [
        "Lav radioaktivitet",
        "tungmetallforgiftning"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 4
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "91": {
    "id": 91,
    "symbol": "Pa",
    "name": "Protaktinium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d + f)",
      "commonIons": "Pa⁴⁺ (Protaktinium(IV))",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "231.04",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 91,
      "electronsNeutral": 91,
      "naturallyOccurringRadioisotopes": [
        {
          "name": "Pa-231",
          "neutron": "140n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f² 6d¹ 7s²",
        "oxidationStates": {
          "common": [
            "+5"
          ],
          "possible": [
            "+4",
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.5,
        "firstIonization": "568 kJ/mol",
        "density": "15.37 g/cm³",
        "meltingPoint": "1572°C",
        "boilingPoint": "4027°C (anslått)",
        "electronAffinity": "N/A",
        "atomicRadius": "180 pm",
        "specificHeat": "0.0991 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1913",
        "discoveredBy": "Fajans & Göhring",
        "namedBy": "Gresk protos (først) + actinium"
      },
      "stseContext": [
        "Radiometrisk datering (protactinium-thorium-datering)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Svært giftig og radioaktivt"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 5
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "92": {
    "id": 92,
    "symbol": "U",
    "name": "Uran",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d + f)",
      "commonIons": "U³⁺ (Uran(III)), U⁴⁺ (Uran(IV))",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "238.03",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 92,
      "electronsNeutral": 92,
      "naturallyOccurringRadioisotopes": [
        {
          "name": "U-235",
          "neutron": "143n",
          "percent": "Radioaktiv"
        },
        {
          "name": "U-238",
          "neutron": "146n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f³ 6d¹ 7s²",
        "oxidationStates": {
          "common": [
            "+6",
            "+4"
          ],
          "possible": [
            "+5",
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.38,
        "firstIonization": "598 kJ/mol",
        "density": "19.1 g/cm³",
        "meltingPoint": "1132.2°C",
        "boilingPoint": "4131°C",
        "electronAffinity": "N/A",
        "atomicRadius": "175 pm",
        "specificHeat": "0.1160 J/(g·°C)"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1789",
        "discoveredBy": "Martin Heinrich Klaproth",
        "namedBy": "Etter planeten Uranus"
      },
      "stseContext": [
        "Atomalderen (kjernekraft, atomvåpen)",
        "Geotermisk varme (jordens kjerne)"
      ],
      "commonUses": [
        "Kjernebrensel",
        "Panserplater (utarmet uran)",
        "Gult glass (historisk)"
      ],
      "hazards": [
        "Radiotoksisk og kjemisk giftig (nyreskade)"
      ]
    },
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 6
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "93": {
    "id": 93,
    "symbol": "Np",
    "name": "Neptunium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d + f)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+5",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "237",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 93,
      "electronsNeutral": 93,
      "longestLivedIsotopes": [
        {
          "name": "Np-237",
          "neutron": "144n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f⁴ 6d¹ 7s²",
        "oxidationStates": {
          "common": [
            "+5"
          ],
          "possible": [
            "+3",
            "+4",
            "+6",
            "+7"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.36,
        "firstIonization": "605 kJ/mol",
        "density": "20.45 g/cm³",
        "meltingPoint": "644°C",
        "boilingPoint": "3902°C (anslått)",
        "electronAffinity": "N/A",
        "atomicRadius": "175 pm",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1940",
        "discoveredBy": "McMillan & Abelson",
        "namedBy": "Etter planeten Neptun"
      },
      "stseContext": [
        "Det første transuranet"
      ],
      "commonUses": [
        "Utgangsstoff for produksjon av Pu-238; nøytrondetektorer"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Neptunium er i hovedsak syntetisk. Np-237 (t½ 2.14×10⁶ år) er den mest langlivede isotopen. Spormengder av Np-237 og Np-239 dannes naturlig ved nøytronreaksjoner på uran.",
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 7
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "94": {
    "id": 94,
    "symbol": "Pu",
    "name": "Plutonium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+4",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "244",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 94,
      "electronsNeutral": 94,
      "longestLivedIsotopes": [
        {
          "name": "Pu-239",
          "neutron": "145n",
          "percent": "Radioaktiv"
        },
        {
          "name": "Pu-244",
          "neutron": "150n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f⁶ 7s²",
        "oxidationStates": {
          "common": [
            "+4"
          ],
          "possible": [
            "+3",
            "+5",
            "+6",
            "+7"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.28,
        "firstIonization": "585 kJ/mol",
        "density": "19.816 g/cm³",
        "meltingPoint": "640°C",
        "boilingPoint": "3228°C",
        "electronAffinity": "N/A",
        "atomicRadius": "175 pm",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1940",
        "discoveredBy": "Seaborg, McMillan, Kennedy, Wahl",
        "namedBy": "Etter Pluto"
      },
      "stseContext": [
        "Global sikkerhet (ikkespredning av atomvåpen)",
        "Romfart (RTG-batterier)"
      ],
      "commonUses": [
        "Atomvåpen",
        "RTG-strøm til romsonder (Voyager/Mars-rovere)"
      ],
      "hazards": [
        "Ekstremt radiotoksisk",
        "kritikalitetsfare"
      ]
    },
    "isotopeNotes": "Plutonium er i hovedsak syntetisk. Pu-244 (t½ 8.0×10⁷ år) er mest langlivet. Pu-239 (t½ 24 110 år) er viktigst for kjernefysiske anvendelser. Spormengder av Pu-244 og Pu-239 finnes naturlig.",
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 8
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "95": {
    "id": 95,
    "symbol": "Am",
    "name": "Americium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "243",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 95,
      "electronsNeutral": 95,
      "longestLivedIsotopes": [
        {
          "name": "Am-241",
          "neutron": "146n",
          "percent": "Radioaktiv"
        },
        {
          "name": "Am-243",
          "neutron": "148n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f⁷ 7s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2",
            "+4",
            "+5",
            "+6"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.13,
        "firstIonization": "578 kJ/mol",
        "density": "12.0 g/cm³",
        "meltingPoint": "1176°C",
        "boilingPoint": "2607°C (anslått)",
        "electronAffinity": "N/A",
        "atomicRadius": "175 pm",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1944",
        "discoveredBy": "Glenn T. Seaborg et al.",
        "namedBy": "Amerika"
      },
      "stseContext": [
        "Sikkerhet i hjemmet (ioniske røykvarslere)"
      ],
      "commonUses": [
        "Røykvarslere (Am-241)",
        "Nøytronkilder"
      ],
      "hazards": [
        "Radioaktivt (hoper seg opp i beinvev)"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Am-243 (t½ 7 370 år) er mest langlivet. Am-241 (t½ 432.2 år) brukes i røykvarslere.",
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 9
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "96": {
    "id": 96,
    "symbol": "Cm",
    "name": "Curium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + d + f)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "247",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 96,
      "electronsNeutral": 96,
      "longestLivedIsotopes": [
        {
          "name": "Cm-247",
          "neutron": "151n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f⁷ 6d¹ 7s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2",
            "+4"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.28,
        "firstIonization": "581 kJ/mol",
        "density": "13.51 g/cm³",
        "meltingPoint": "1345°C",
        "boilingPoint": "3110°C (anslått)",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1944",
        "discoveredBy": "Seaborg, James, Ghiorso",
        "namedBy": "Marie & Pierre Curie"
      },
      "stseContext": [
        "Romfart (alfapartikkel-røntgenspektrometre)"
      ],
      "commonUses": [
        "Alfakilde i Mars-rovere (APXS)"
      ],
      "hazards": [
        "Svært radioaktivt"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Cm-247 (t½ 1.56×10⁷ år) er den mest langlivede isotopen.",
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 10
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "97": {
    "id": 97,
    "symbol": "Bk",
    "name": "Berkelium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "247",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 97,
      "electronsNeutral": 97,
      "longestLivedIsotopes": [
        {
          "name": "Bk-247",
          "neutron": "150n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f⁹ 7s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2",
            "+4"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.3,
        "firstIonization": "601 kJ/mol",
        "density": "14.78 g/cm³",
        "meltingPoint": "986°C",
        "boilingPoint": "2627°C (anslått)",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1949",
        "discoveredBy": "Thompson, Ghiorso, Seaborg",
        "namedBy": "Berkeley, California"
      },
      "stseContext": [
        "Syntese av tunge grunnstoff (målmateriale)"
      ],
      "commonUses": [
        "Syntese av tenness (grunnstoff 117)"
      ],
      "hazards": [
        "Svært radioaktivt"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Bk-247 (t½ 1 380 år) er den mest langlivede isotopen.",
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 11
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "98": {
    "id": 98,
    "symbol": "Cf",
    "name": "Californium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "251",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 98,
      "electronsNeutral": 98,
      "longestLivedIsotopes": [
        {
          "name": "Cf-251",
          "neutron": "153n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁰ 7s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2",
            "+4"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.3,
        "firstIonization": "608 kJ/mol",
        "density": "15.1 g/cm³",
        "meltingPoint": "900°C",
        "boilingPoint": "N/A (anslått)",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1950",
        "discoveredBy": "Thompson, Street, Ghiorso, Seaborg",
        "namedBy": "Delstaten California"
      },
      "stseContext": [
        "Industrimåling (nøytronbaserte fuktmålere)"
      ],
      "commonUses": [
        "Nøytronkilde for oppstart av reaktorer",
        "Leting etter gull/olje"
      ],
      "hazards": [
        "Kraftig nøytronkilde"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Cf-251 (t½ 898 år) er den mest langlivede isotopen. Cf-252 er en kraftig nøytronkilde som brukes industrielt.",
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 12
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "99": {
    "id": 99,
    "symbol": "Es",
    "name": "Einsteinium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "252",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 99,
      "electronsNeutral": 99,
      "longestLivedIsotopes": [
        {
          "name": "Es-252",
          "neutron": "153n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹¹ 7s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.3,
        "firstIonization": "619 kJ/mol",
        "density": "8.84 g/cm³ (anslått)",
        "meltingPoint": "860°C (anslått)",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1952",
        "discoveredBy": "Albert Ghiorso et al.",
        "namedBy": "Albert Einstein"
      },
      "stseContext": [
        "Kald krig-vitenskap (oppdaget i restene etter «Ivy Mike»-hydrogenbomben)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Svært radioaktivt"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Es-252 (t½ 471.7 d) er den mest langlivede isotopen som kan studeres. Es-254 har t½ 275.7 d.",
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 13
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "100": {
    "id": 100,
    "symbol": "Fm",
    "name": "Fermium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "257",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 100,
      "electronsNeutral": 100,
      "longestLivedIsotopes": [
        {
          "name": "Fm-257",
          "neutron": "157n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹² 7s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.3,
        "firstIonization": "627 kJ/mol",
        "density": "N/A",
        "meltingPoint": "1527°C (anslått)",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1952",
        "discoveredBy": "Albert Ghiorso et al.",
        "namedBy": "Enrico Fermi"
      },
      "stseContext": [
        "Grensen for nøytroninnfanging (tyngste grunnstoff som kan lages ved bombardering)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Svært radioaktivt"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Fm-257 (t½ 100.5 d) er den mest langlivede isotopen.",
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 14
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "101": {
    "id": 101,
    "symbol": "Md",
    "name": "Mendelevium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "258",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 101,
      "electronsNeutral": 101,
      "longestLivedIsotopes": [
        {
          "name": "Md-258",
          "neutron": "157n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹³ 7s²",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.3,
        "firstIonization": "635 kJ/mol",
        "density": "N/A",
        "meltingPoint": "827°C (anslått)",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1955",
        "discoveredBy": "Ghiorso, Harvey, Choppin, Thompson, Seaborg",
        "namedBy": "Dmitrij Mendelejev"
      },
      "stseContext": [
        "Syntese «ett atom om gangen» (første grunnstoff laget slik)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Md-258 (t½ 51.5 d) er den mest langlivede isotopen.",
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 15
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "102": {
    "id": 102,
    "symbol": "No",
    "name": "Nobelium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "Varierende (ytre s + f)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+2",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "259",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 102,
      "electronsNeutral": 102,
      "longestLivedIsotopes": [
        {
          "name": "No-259",
          "neutron": "157n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 7s²",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": [
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": 1.3,
        "firstIonization": "642 kJ/mol",
        "density": "N/A",
        "meltingPoint": "827°C (anslått)",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1966",
        "discoveredBy": "JINR (Russland)",
        "namedBy": "Alfred Nobel"
      },
      "stseContext": [
        "Navnestrid (omstridt mellom USA, Sverige og Sovjetunionen)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. No-259 (t½ 58 min) er den mest langlivede isotopen.",
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 16
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "103": {
    "id": 103,
    "symbol": "Lr",
    "name": "Lawrencium",
    "level1_basic": {
      "type": "Aktinoid",
      "group": null,
      "period": "7",
      "phaseAtSTP": "Fast stoff",
      "valenceElectrons": "3",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3",
      "block": "f",
      "series": "Aktinoid"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "266",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 103,
      "electronsNeutral": 103,
      "longestLivedIsotopes": [
        {
          "name": "Lr-266",
          "neutron": "163n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 7s² 7p¹",
        "configurationNote": "Beregnet grunntilstandskonfigurasjon.",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": []
        }
      },
      "physical": {
        "electronegativity": 1.3,
        "firstIonization": "443 kJ/mol",
        "density": "N/A",
        "meltingPoint": "1627°C (beregnet)",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1961",
        "discoveredBy": "Ghiorso et al.",
        "namedBy": "Ernest Lawrence"
      },
      "stseContext": [
        "Periodisitetsdebatt (plassering i d-blokk eller f-blokk)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Lr-266 (t½ ~11 t) er den mest langlivede isotopen.",
    "uiLayout": {
      "fallbackDisplayRow": "10",
      "fallbackDisplayColumn": 17
    },
    "dataQualityNotes": [
      "Gruppe er ikke angitt fordi f-blokkgrunnstoffene vanligvis holdes utenfor gruppenummereringen 1-18."
    ]
  },
  "104": {
    "id": 104,
    "symbol": "Rf",
    "name": "Rutherfordium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 4,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+4"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "267",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 104,
      "electronsNeutral": 104,
      "longestLivedIsotopes": [
        {
          "name": "Rf-267",
          "neutron": "163n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d² 7s²",
        "oxidationStates": {
          "common": [
            "+4"
          ],
          "possible": [
            "+3",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "580 kJ/mol (beregnet)",
        "density": "23.2 g/cm³ (beregnet)",
        "meltingPoint": "N/A",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1964",
        "discoveredBy": "Dubna (Sovjetunionen) / Berkeley (USA)",
        "namedBy": "Ernest Rutherford"
      },
      "stseContext": [
        "Kald krig-vitenskap («transfermium-krigene»)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Rf-267 (t½ ~1.3 t) er den mest langlivede kjente isotopen."
  },
  "105": {
    "id": 105,
    "symbol": "Db",
    "name": "Dubnium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 5,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+5"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "268",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 105,
      "electronsNeutral": 105,
      "longestLivedIsotopes": [
        {
          "name": "Db-268",
          "neutron": "163n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d³ 7s²",
        "oxidationStates": {
          "common": [
            "+5"
          ],
          "possible": [
            "+4",
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "665 kJ/mol (beregnet)",
        "density": "29.3 g/cm³ (beregnet)",
        "meltingPoint": "N/A",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1968",
        "discoveredBy": "Dubna (Sovjetunionen) / Berkeley (USA)",
        "namedBy": "Dubna, Russland"
      },
      "stseContext": [
        "Internasjonalt samarbeid (IUPACs navneavgjørelse)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Db-268 (t½ ~16 t) er den mest langlivede kjente isotopen."
  },
  "106": {
    "id": 106,
    "symbol": "Sg",
    "name": "Seaborgium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 6,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+6"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "269",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 106,
      "electronsNeutral": 106,
      "longestLivedIsotopes": [
        {
          "name": "Sg-269",
          "neutron": "163n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d⁴ 7s²",
        "oxidationStates": {
          "common": [
            "+6"
          ],
          "possible": [
            "+5",
            "+4"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "757 kJ/mol (beregnet)",
        "density": "35.0 g/cm³ (beregnet)",
        "meltingPoint": "N/A",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1974",
        "discoveredBy": "Lawrence Berkeley-laboratoriet",
        "namedBy": "Glenn T. Seaborg"
      },
      "stseContext": [
        "Navnestrid (første grunnstoff oppkalt etter en levende person)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Sg-269 (t½ ~14 min) er den mest langlivede bekreftede isotopen."
  },
  "107": {
    "id": 107,
    "symbol": "Bh",
    "name": "Bohrium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 7,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+7"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "270",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 107,
      "electronsNeutral": 107,
      "longestLivedIsotopes": [
        {
          "name": "Bh-270",
          "neutron": "163n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d⁵ 7s²",
        "oxidationStates": {
          "common": [
            "+7"
          ],
          "possible": [
            "+5",
            "+4",
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "740 kJ/mol (beregnet)",
        "density": "37.1 g/cm³ (beregnet)",
        "meltingPoint": "N/A",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1981",
        "discoveredBy": "GSI Helmholtz-senteret (Tyskland)",
        "namedBy": "Niels Bohr"
      },
      "stseContext": [
        "Tungioneforskning"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Bh-270 (t½ ~2.4 min) er den mest langlivede kjente isotopen."
  },
  "108": {
    "id": 108,
    "symbol": "Hs",
    "name": "Hassium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 8,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+8"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "277",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 108,
      "electronsNeutral": 108,
      "longestLivedIsotopes": [
        {
          "name": "Hs-269",
          "neutron": "161n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d⁶ 7s²",
        "oxidationStates": {
          "common": [
            "+8"
          ],
          "possible": [
            "+6",
            "+4",
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "730 kJ/mol (beregnet)",
        "density": "40.7 g/cm³ (beregnet)",
        "meltingPoint": "N/A",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1984",
        "discoveredBy": "GSI Helmholtz-senteret (Tyskland)",
        "namedBy": "Delstaten Hessen (Hassia)"
      },
      "stseContext": [
        "Supertung kjemi (påvist å danne det flyktige tetroksidet HsO₄)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Hs-269 (t½ ~16 s) er blant de mest langlivede. Kjemiske studier bekreftet at Hs danner flyktig HsO₄ i likhet med osmium."
  },
  "109": {
    "id": 109,
    "symbol": "Mt",
    "name": "Meitnerium",
    "level1_basic": {
      "type": "Ukjent",
      "group": 9,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+3"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "278",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 109,
      "electronsNeutral": 109,
      "longestLivedIsotopes": [
        {
          "name": "Mt-278",
          "neutron": "169n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d⁷ 7s²",
        "configurationNote": "Beregnet grunntilstandskonfigurasjon.",
        "oxidationStates": {
          "common": [
            "+3"
          ],
          "possible": [
            "+2",
            "+4",
            "+6"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "800 kJ/mol (beregnet)",
        "density": "37.4 g/cm³ (beregnet)",
        "meltingPoint": "N/A",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1982",
        "discoveredBy": "GSI Helmholtz-senteret (Tyskland)",
        "namedBy": "Lise Meitner"
      },
      "stseContext": [
        "Kvinner i vitenskap (Meitner oppdaget fisjon, men ble forbigått til nobelprisen)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Mt-278 (t½ ~4.5 s) er den mest langlivede kjente isotopen. Ingen kjemiske egenskaper er eksperimentelt bekreftet."
  },
  "110": {
    "id": 110,
    "symbol": "Ds",
    "name": "Darmstadtium",
    "level1_basic": {
      "type": "Ukjent",
      "group": 10,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+2"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "281",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 110,
      "electronsNeutral": 110,
      "longestLivedIsotopes": [
        {
          "name": "Ds-281",
          "neutron": "171n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d⁹ 7s¹",
        "configurationNote": "Beregnet grunntilstandskonfigurasjon.",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": [
            "+4"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "N/A",
        "density": "34.8 g/cm³ (beregnet)",
        "meltingPoint": "N/A",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1994",
        "discoveredBy": "GSI Helmholtz-senteret (Tyskland)",
        "namedBy": "Darmstadt, Tyskland"
      },
      "stseContext": [
        "Ionestråleteknologi"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Ds-281 (t½ ~12.7 s) er den mest langlivede kjente isotopen."
  },
  "111": {
    "id": 111,
    "symbol": "Rg",
    "name": "Roentgenium",
    "level1_basic": {
      "type": "Ukjent",
      "group": 11,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "Varierende (ytre s + d)",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+1"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "282",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 111,
      "electronsNeutral": 111,
      "longestLivedIsotopes": [
        {
          "name": "Rg-282",
          "neutron": "171n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d¹⁰ 7s¹",
        "configurationNote": "Beregnet grunntilstandskonfigurasjon.",
        "oxidationStates": {
          "common": [
            "+1"
          ],
          "possible": [
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "N/A",
        "density": "28.7 g/cm³ (beregnet)",
        "meltingPoint": "N/A",
        "boilingPoint": "N/A",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1994",
        "discoveredBy": "GSI Helmholtz-senteret (Tyskland)",
        "namedBy": "Wilhelm Röntgen"
      },
      "stseContext": [
        "Røntgenstrålenes historie"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Rg-282 (t½ ~0.5 min) er den mest langlivede kjente isotopen."
  },
  "112": {
    "id": 112,
    "symbol": "Cn",
    "name": "Copernicium",
    "level1_basic": {
      "type": "Overgangsmetall",
      "group": 12,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "2",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+2"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "285",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 112,
      "electronsNeutral": 112,
      "longestLivedIsotopes": [
        {
          "name": "Cn-285",
          "neutron": "173n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d¹⁰ 7s²",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": [
            "+1",
            "+4"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "N/A",
        "density": "Ukjent",
        "meltingPoint": "~10°C (beregnet)",
        "boilingPoint": "~67°C (beregnet)",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1996",
        "discoveredBy": "GSI Helmholtz-senteret (Tyskland)",
        "namedBy": "Nikolaus Kopernikus"
      },
      "stseContext": [
        "Relativistisk kjemi (oppfører seg mer som en edelgass enn et metall)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Cn-285 (t½ ~28 s) er den mest langlivede kjente isotopen. Kjemiske forsøk tyder på høy flyktighet, muligens flytende eller gassformig ved STP."
  },
  "113": {
    "id": 113,
    "symbol": "Nh",
    "name": "Nihonium",
    "level1_basic": {
      "type": "Ettovergangsmetall",
      "group": 13,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "3",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+1"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "286",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 113,
      "electronsNeutral": 113,
      "longestLivedIsotopes": [
        {
          "name": "Nh-286",
          "neutron": "173n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹",
        "oxidationStates": {
          "common": [
            "+1"
          ],
          "possible": [
            "+3"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "N/A",
        "density": "~16 g/cm³ (beregnet)",
        "meltingPoint": "~430°C (beregnet)",
        "boilingPoint": "~1130°C (beregnet)",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "2003",
        "discoveredBy": "RIKEN (Japan)",
        "namedBy": "Fra Nihon (Japan)"
      },
      "stseContext": [
        "Første grunnstoff oppdaget i Asia"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Nh-286 (t½ ~8 s) er den mest langlivede kjente isotopen."
  },
  "114": {
    "id": 114,
    "symbol": "Fl",
    "name": "Flerovium",
    "level1_basic": {
      "type": "Ettovergangsmetall",
      "group": 14,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "4",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+2"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "289",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 114,
      "electronsNeutral": 114,
      "longestLivedIsotopes": [
        {
          "name": "Fl-289",
          "neutron": "175n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": [
            "+4"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "N/A",
        "density": "~14 g/cm³ (beregnet)",
        "meltingPoint": "~-73°C (beregnet)",
        "boilingPoint": "~107°C (beregnet)",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "1998",
        "discoveredBy": "JINR (Russland)",
        "namedBy": "Flerov-laboratoriet"
      },
      "stseContext": [
        "Forskning på «stabilitetsøya»"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Fl-289 (t½ ~1.9 s) er den mest langlivede kjente isotopen. Antas å ligge nær stabilitetsøya."
  },
  "115": {
    "id": 115,
    "symbol": "Mc",
    "name": "Moscovium",
    "level1_basic": {
      "type": "Ukjent",
      "group": 15,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "5",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+1"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "290",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 115,
      "electronsNeutral": 115,
      "longestLivedIsotopes": [
        {
          "name": "Mc-290",
          "neutron": "175n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³",
        "oxidationStates": {
          "common": [
            "+1"
          ],
          "possible": [
            "+3",
            "+5"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "N/A",
        "density": "~13.5 g/cm³ (beregnet)",
        "meltingPoint": "~400°C (beregnet)",
        "boilingPoint": "~1100°C (beregnet)",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "2003",
        "discoveredBy": "JINR (Russland) og Vanderbilt/LLNL (USA)",
        "namedBy": "Moskva-regionen"
      },
      "stseContext": [
        "Syntese av ekstrem materie"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Svært radioaktivt"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Mc-290 (t½ ~0.65 s) er den mest langlivede kjente isotopen."
  },
  "116": {
    "id": 116,
    "symbol": "Lv",
    "name": "Livermorium",
    "level1_basic": {
      "type": "Ukjent",
      "group": 16,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "6",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "+2"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "293",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 116,
      "electronsNeutral": 116,
      "longestLivedIsotopes": [
        {
          "name": "Lv-293",
          "neutron": "177n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴",
        "oxidationStates": {
          "common": [
            "+2"
          ],
          "possible": [
            "+4",
            "+6"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "N/A",
        "density": "~12.9 g/cm³ (beregnet)",
        "meltingPoint": "364–507°C (beregnet)",
        "boilingPoint": "762–862°C (beregnet)",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "2000",
        "discoveredBy": "LLNL (USA) og JINR (Russland)",
        "namedBy": "Lawrence Livermore National Laboratory"
      },
      "stseContext": [
        "Internasjonalt forskningssamarbeid"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Svært radioaktivt"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Lv-293 (t½ ~53 ms) er den mest langlivede kjente isotopen."
  },
  "117": {
    "id": 117,
    "symbol": "Ts",
    "name": "Tenness",
    "level1_basic": {
      "type": "Ukjent",
      "group": 17,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "7",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "-1"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "294",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 117,
      "electronsNeutral": 117,
      "longestLivedIsotopes": [
        {
          "name": "Ts-294",
          "neutron": "177n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵",
        "oxidationStates": {
          "common": [
            "-1"
          ],
          "possible": [
            "+1",
            "+3",
            "+5",
            "+7"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "N/A",
        "density": "~7.17 g/cm³ (beregnet)",
        "meltingPoint": "350–550°C (beregnet)",
        "boilingPoint": "610°C (beregnet)",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "2010",
        "discoveredBy": "JINR (Russland), ORNL/Vanderbilt (USA)",
        "namedBy": "Delstaten Tennessee (Oak Ridge-laboratoriet)"
      },
      "stseContext": [
        "Syntesen krevde et berkelium-mål"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Svært radioaktivt"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Ts-294 (t½ ~51 ms) er den mest langlivede kjente isotopen."
  },
  "118": {
    "id": 118,
    "symbol": "Og",
    "name": "Oganesson",
    "level1_basic": {
      "type": "Ukjent",
      "group": 18,
      "period": "7",
      "phaseAtSTP": "Ukjent",
      "valenceElectrons": "8",
      "commonIons": "Ingen vanlige ioner",
      "commonOxidationStates": "0"
    },
    "level2_atomic": {
      "mass": {
        "highSchool": "294",
        "universityConventional": null,
        "universityInterval": null
      },
      "protons": 118,
      "electronsNeutral": 118,
      "longestLivedIsotopes": [
        {
          "name": "Og-294",
          "neutron": "176n",
          "percent": "Radioaktiv"
        }
      ]
    },
    "level3_properties": {
      "electronic": {
        "configuration": "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶",
        "oxidationStates": {
          "common": [
            "0"
          ],
          "possible": [
            "+2"
          ]
        }
      },
      "physical": {
        "electronegativity": null,
        "firstIonization": "N/A",
        "density": "~4.9–5.1 g/cm³ (beregnet)",
        "meltingPoint": "~50°C (beregnet)",
        "boilingPoint": "~80°C (beregnet)",
        "electronAffinity": "N/A",
        "atomicRadius": "N/A",
        "specificHeat": "N/A"
      }
    },
    "level4_history_stse": {
      "history": {
        "discoveryYear": "2002",
        "discoveredBy": "JINR (Russland) og LLNL (USA)",
        "namedBy": "Yuri Oganessian"
      },
      "stseContext": [
        "Relativistiske effekter (antas å være fast stoff, ikke gass)"
      ],
      "commonUses": [
        "Kun forskning"
      ],
      "hazards": [
        "Radioaktiv"
      ]
    },
    "isotopeNotes": "Syntetisk grunnstoff. Og-294 (t½ ~0.69 ms) er den eneste bekreftede isotopen. Relativistiske effekter tilsier at det kan være et fast stoff eller en halvleder snarere enn en edelgass."
  }
};

export const elements = [
  {
    "number": 1,
    "symbol": "H",
    "name": "Hydrogen",
    "row": 1,
    "column": 1,
    "category": "Ikke-metall"
  },
  {
    "number": 2,
    "symbol": "He",
    "name": "Helium",
    "row": 1,
    "column": 18,
    "category": "Edelgass"
  },
  {
    "number": 3,
    "symbol": "Li",
    "name": "Litium",
    "row": 2,
    "column": 1,
    "category": "Alkalimetall"
  },
  {
    "number": 4,
    "symbol": "Be",
    "name": "Beryllium",
    "row": 2,
    "column": 2,
    "category": "Jordalkalimetall"
  },
  {
    "number": 5,
    "symbol": "B",
    "name": "Bor",
    "row": 2,
    "column": 13,
    "category": "Halvmetall"
  },
  {
    "number": 6,
    "symbol": "C",
    "name": "Karbon",
    "row": 2,
    "column": 14,
    "category": "Ikke-metall"
  },
  {
    "number": 7,
    "symbol": "N",
    "name": "Nitrogen",
    "row": 2,
    "column": 15,
    "category": "Ikke-metall"
  },
  {
    "number": 8,
    "symbol": "O",
    "name": "Oksygen",
    "row": 2,
    "column": 16,
    "category": "Ikke-metall"
  },
  {
    "number": 9,
    "symbol": "F",
    "name": "Fluor",
    "row": 2,
    "column": 17,
    "category": "Halogen"
  },
  {
    "number": 10,
    "symbol": "Ne",
    "name": "Neon",
    "row": 2,
    "column": 18,
    "category": "Edelgass"
  },
  {
    "number": 11,
    "symbol": "Na",
    "name": "Natrium",
    "row": 3,
    "column": 1,
    "category": "Alkalimetall"
  },
  {
    "number": 12,
    "symbol": "Mg",
    "name": "Magnesium",
    "row": 3,
    "column": 2,
    "category": "Jordalkalimetall"
  },
  {
    "number": 13,
    "symbol": "Al",
    "name": "Aluminium",
    "row": 3,
    "column": 13,
    "category": "Ettovergangsmetall"
  },
  {
    "number": 14,
    "symbol": "Si",
    "name": "Silisium",
    "row": 3,
    "column": 14,
    "category": "Halvmetall"
  },
  {
    "number": 15,
    "symbol": "P",
    "name": "Fosfor",
    "row": 3,
    "column": 15,
    "category": "Ikke-metall"
  },
  {
    "number": 16,
    "symbol": "S",
    "name": "Svovel",
    "row": 3,
    "column": 16,
    "category": "Ikke-metall"
  },
  {
    "number": 17,
    "symbol": "Cl",
    "name": "Klor",
    "row": 3,
    "column": 17,
    "category": "Halogen"
  },
  {
    "number": 18,
    "symbol": "Ar",
    "name": "Argon",
    "row": 3,
    "column": 18,
    "category": "Edelgass"
  },
  {
    "number": 19,
    "symbol": "K",
    "name": "Kalium",
    "row": 4,
    "column": 1,
    "category": "Alkalimetall"
  },
  {
    "number": 20,
    "symbol": "Ca",
    "name": "Kalsium",
    "row": 4,
    "column": 2,
    "category": "Jordalkalimetall"
  },
  {
    "number": 21,
    "symbol": "Sc",
    "name": "Skandium",
    "row": 4,
    "column": 3,
    "category": "Overgangsmetall"
  },
  {
    "number": 22,
    "symbol": "Ti",
    "name": "Titan",
    "row": 4,
    "column": 4,
    "category": "Overgangsmetall"
  },
  {
    "number": 23,
    "symbol": "V",
    "name": "Vanadium",
    "row": 4,
    "column": 5,
    "category": "Overgangsmetall"
  },
  {
    "number": 24,
    "symbol": "Cr",
    "name": "Krom",
    "row": 4,
    "column": 6,
    "category": "Overgangsmetall"
  },
  {
    "number": 25,
    "symbol": "Mn",
    "name": "Mangan",
    "row": 4,
    "column": 7,
    "category": "Overgangsmetall"
  },
  {
    "number": 26,
    "symbol": "Fe",
    "name": "Jern",
    "row": 4,
    "column": 8,
    "category": "Overgangsmetall"
  },
  {
    "number": 27,
    "symbol": "Co",
    "name": "Kobolt",
    "row": 4,
    "column": 9,
    "category": "Overgangsmetall"
  },
  {
    "number": 28,
    "symbol": "Ni",
    "name": "Nikkel",
    "row": 4,
    "column": 10,
    "category": "Overgangsmetall"
  },
  {
    "number": 29,
    "symbol": "Cu",
    "name": "Kopper",
    "row": 4,
    "column": 11,
    "category": "Overgangsmetall"
  },
  {
    "number": 30,
    "symbol": "Zn",
    "name": "Sink",
    "row": 4,
    "column": 12,
    "category": "Overgangsmetall"
  },
  {
    "number": 31,
    "symbol": "Ga",
    "name": "Gallium",
    "row": 4,
    "column": 13,
    "category": "Ettovergangsmetall"
  },
  {
    "number": 32,
    "symbol": "Ge",
    "name": "Germanium",
    "row": 4,
    "column": 14,
    "category": "Halvmetall"
  },
  {
    "number": 33,
    "symbol": "As",
    "name": "Arsen",
    "row": 4,
    "column": 15,
    "category": "Halvmetall"
  },
  {
    "number": 34,
    "symbol": "Se",
    "name": "Selen",
    "row": 4,
    "column": 16,
    "category": "Ikke-metall"
  },
  {
    "number": 35,
    "symbol": "Br",
    "name": "Brom",
    "row": 4,
    "column": 17,
    "category": "Halogen"
  },
  {
    "number": 36,
    "symbol": "Kr",
    "name": "Krypton",
    "row": 4,
    "column": 18,
    "category": "Edelgass"
  },
  {
    "number": 37,
    "symbol": "Rb",
    "name": "Rubidium",
    "row": 5,
    "column": 1,
    "category": "Alkalimetall"
  },
  {
    "number": 38,
    "symbol": "Sr",
    "name": "Strontium",
    "row": 5,
    "column": 2,
    "category": "Jordalkalimetall"
  },
  {
    "number": 39,
    "symbol": "Y",
    "name": "Yttrium",
    "row": 5,
    "column": 3,
    "category": "Overgangsmetall"
  },
  {
    "number": 40,
    "symbol": "Zr",
    "name": "Zirkonium",
    "row": 5,
    "column": 4,
    "category": "Overgangsmetall"
  },
  {
    "number": 41,
    "symbol": "Nb",
    "name": "Niob",
    "row": 5,
    "column": 5,
    "category": "Overgangsmetall"
  },
  {
    "number": 42,
    "symbol": "Mo",
    "name": "Molybden",
    "row": 5,
    "column": 6,
    "category": "Overgangsmetall"
  },
  {
    "number": 43,
    "symbol": "Tc",
    "name": "Teknetium",
    "row": 5,
    "column": 7,
    "category": "Overgangsmetall"
  },
  {
    "number": 44,
    "symbol": "Ru",
    "name": "Rutenium",
    "row": 5,
    "column": 8,
    "category": "Overgangsmetall"
  },
  {
    "number": 45,
    "symbol": "Rh",
    "name": "Rodium",
    "row": 5,
    "column": 9,
    "category": "Overgangsmetall"
  },
  {
    "number": 46,
    "symbol": "Pd",
    "name": "Palladium",
    "row": 5,
    "column": 10,
    "category": "Overgangsmetall"
  },
  {
    "number": 47,
    "symbol": "Ag",
    "name": "Sølv",
    "row": 5,
    "column": 11,
    "category": "Overgangsmetall"
  },
  {
    "number": 48,
    "symbol": "Cd",
    "name": "Kadmium",
    "row": 5,
    "column": 12,
    "category": "Overgangsmetall"
  },
  {
    "number": 49,
    "symbol": "In",
    "name": "Indium",
    "row": 5,
    "column": 13,
    "category": "Ettovergangsmetall"
  },
  {
    "number": 50,
    "symbol": "Sn",
    "name": "Tinn",
    "row": 5,
    "column": 14,
    "category": "Ettovergangsmetall"
  },
  {
    "number": 51,
    "symbol": "Sb",
    "name": "Antimon",
    "row": 5,
    "column": 15,
    "category": "Halvmetall"
  },
  {
    "number": 52,
    "symbol": "Te",
    "name": "Tellur",
    "row": 5,
    "column": 16,
    "category": "Halvmetall"
  },
  {
    "number": 53,
    "symbol": "I",
    "name": "Jod",
    "row": 5,
    "column": 17,
    "category": "Halogen"
  },
  {
    "number": 54,
    "symbol": "Xe",
    "name": "Xenon",
    "row": 5,
    "column": 18,
    "category": "Edelgass"
  },
  {
    "number": 55,
    "symbol": "Cs",
    "name": "Cesium",
    "row": 6,
    "column": 1,
    "category": "Alkalimetall"
  },
  {
    "number": 56,
    "symbol": "Ba",
    "name": "Barium",
    "row": 6,
    "column": 2,
    "category": "Jordalkalimetall"
  },
  {
    "number": "57-71",
    "symbol": "La-Lu",
    "name": "Lantanoider",
    "row": 6,
    "column": 3,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 72,
    "symbol": "Hf",
    "name": "Hafnium",
    "row": 6,
    "column": 4,
    "category": "Overgangsmetall"
  },
  {
    "number": 73,
    "symbol": "Ta",
    "name": "Tantal",
    "row": 6,
    "column": 5,
    "category": "Overgangsmetall"
  },
  {
    "number": 74,
    "symbol": "W",
    "name": "Wolfram",
    "row": 6,
    "column": 6,
    "category": "Overgangsmetall"
  },
  {
    "number": 75,
    "symbol": "Re",
    "name": "Renium",
    "row": 6,
    "column": 7,
    "category": "Overgangsmetall"
  },
  {
    "number": 76,
    "symbol": "Os",
    "name": "Osmium",
    "row": 6,
    "column": 8,
    "category": "Overgangsmetall"
  },
  {
    "number": 77,
    "symbol": "Ir",
    "name": "Iridium",
    "row": 6,
    "column": 9,
    "category": "Overgangsmetall"
  },
  {
    "number": 78,
    "symbol": "Pt",
    "name": "Platina",
    "row": 6,
    "column": 10,
    "category": "Overgangsmetall"
  },
  {
    "number": 79,
    "symbol": "Au",
    "name": "Gull",
    "row": 6,
    "column": 11,
    "category": "Overgangsmetall"
  },
  {
    "number": 80,
    "symbol": "Hg",
    "name": "Kvikksølv",
    "row": 6,
    "column": 12,
    "category": "Overgangsmetall"
  },
  {
    "number": 81,
    "symbol": "Tl",
    "name": "Tallium",
    "row": 6,
    "column": 13,
    "category": "Ettovergangsmetall"
  },
  {
    "number": 82,
    "symbol": "Pb",
    "name": "Bly",
    "row": 6,
    "column": 14,
    "category": "Ettovergangsmetall"
  },
  {
    "number": 83,
    "symbol": "Bi",
    "name": "Vismut",
    "row": 6,
    "column": 15,
    "category": "Ettovergangsmetall"
  },
  {
    "number": 84,
    "symbol": "Po",
    "name": "Polonium",
    "row": 6,
    "column": 16,
    "category": "Ettovergangsmetall"
  },
  {
    "number": 85,
    "symbol": "At",
    "name": "Astat",
    "row": 6,
    "column": 17,
    "category": "Halogen"
  },
  {
    "number": 86,
    "symbol": "Rn",
    "name": "Radon",
    "row": 6,
    "column": 18,
    "category": "Edelgass"
  },
  {
    "number": 87,
    "symbol": "Fr",
    "name": "Francium",
    "row": 7,
    "column": 1,
    "category": "Alkalimetall"
  },
  {
    "number": 88,
    "symbol": "Ra",
    "name": "Radium",
    "row": 7,
    "column": 2,
    "category": "Jordalkalimetall"
  },
  {
    "number": "89-103",
    "symbol": "Ac-Lr",
    "name": "Aktinoider",
    "row": 7,
    "column": 3,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 104,
    "symbol": "Rf",
    "name": "Rutherfordium",
    "row": 7,
    "column": 4,
    "category": "Overgangsmetall"
  },
  {
    "number": 105,
    "symbol": "Db",
    "name": "Dubnium",
    "row": 7,
    "column": 5,
    "category": "Overgangsmetall"
  },
  {
    "number": 106,
    "symbol": "Sg",
    "name": "Seaborgium",
    "row": 7,
    "column": 6,
    "category": "Overgangsmetall"
  },
  {
    "number": 107,
    "symbol": "Bh",
    "name": "Bohrium",
    "row": 7,
    "column": 7,
    "category": "Overgangsmetall"
  },
  {
    "number": 108,
    "symbol": "Hs",
    "name": "Hassium",
    "row": 7,
    "column": 8,
    "category": "Overgangsmetall"
  },
  {
    "number": 109,
    "symbol": "Mt",
    "name": "Meitnerium",
    "row": 7,
    "column": 9,
    "category": "Ukjent"
  },
  {
    "number": 110,
    "symbol": "Ds",
    "name": "Darmstadtium",
    "row": 7,
    "column": 10,
    "category": "Ukjent"
  },
  {
    "number": 111,
    "symbol": "Rg",
    "name": "Roentgenium",
    "row": 7,
    "column": 11,
    "category": "Ukjent"
  },
  {
    "number": 112,
    "symbol": "Cn",
    "name": "Copernicium",
    "row": 7,
    "column": 12,
    "category": "Overgangsmetall"
  },
  {
    "number": 113,
    "symbol": "Nh",
    "name": "Nihonium",
    "row": 7,
    "column": 13,
    "category": "Ettovergangsmetall"
  },
  {
    "number": 114,
    "symbol": "Fl",
    "name": "Flerovium",
    "row": 7,
    "column": 14,
    "category": "Ettovergangsmetall"
  },
  {
    "number": 115,
    "symbol": "Mc",
    "name": "Moscovium",
    "row": 7,
    "column": 15,
    "category": "Ukjent"
  },
  {
    "number": 116,
    "symbol": "Lv",
    "name": "Livermorium",
    "row": 7,
    "column": 16,
    "category": "Ukjent"
  },
  {
    "number": 117,
    "symbol": "Ts",
    "name": "Tenness",
    "row": 7,
    "column": 17,
    "category": "Ukjent"
  },
  {
    "number": 118,
    "symbol": "Og",
    "name": "Oganesson",
    "row": 7,
    "column": 18,
    "category": "Ukjent"
  },
  {
    "number": 57,
    "symbol": "La",
    "name": "Lantan",
    "row": 9,
    "column": 3,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 58,
    "symbol": "Ce",
    "name": "Cerium",
    "row": 9,
    "column": 4,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 59,
    "symbol": "Pr",
    "name": "Praseodym",
    "row": 9,
    "column": 5,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 60,
    "symbol": "Nd",
    "name": "Neodym",
    "row": 9,
    "column": 6,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 61,
    "symbol": "Pm",
    "name": "Prometium",
    "row": 9,
    "column": 7,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 62,
    "symbol": "Sm",
    "name": "Samarium",
    "row": 9,
    "column": 8,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 63,
    "symbol": "Eu",
    "name": "Europium",
    "row": 9,
    "column": 9,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 64,
    "symbol": "Gd",
    "name": "Gadolinium",
    "row": 9,
    "column": 10,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 65,
    "symbol": "Tb",
    "name": "Terbium",
    "row": 9,
    "column": 11,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 66,
    "symbol": "Dy",
    "name": "Dysprosium",
    "row": 9,
    "column": 12,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 67,
    "symbol": "Ho",
    "name": "Holmium",
    "row": 9,
    "column": 13,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 68,
    "symbol": "Er",
    "name": "Erbium",
    "row": 9,
    "column": 14,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 69,
    "symbol": "Tm",
    "name": "Tulium",
    "row": 9,
    "column": 15,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 70,
    "symbol": "Yb",
    "name": "Ytterbium",
    "row": 9,
    "column": 16,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 71,
    "symbol": "Lu",
    "name": "Lutetium",
    "row": 9,
    "column": 17,
    "category": "Lantanoid",
    "series": "lanthanide"
  },
  {
    "number": 89,
    "symbol": "Ac",
    "name": "Aktinium",
    "row": 10,
    "column": 3,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 90,
    "symbol": "Th",
    "name": "Thorium",
    "row": 10,
    "column": 4,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 91,
    "symbol": "Pa",
    "name": "Protaktinium",
    "row": 10,
    "column": 5,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 92,
    "symbol": "U",
    "name": "Uran",
    "row": 10,
    "column": 6,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 93,
    "symbol": "Np",
    "name": "Neptunium",
    "row": 10,
    "column": 7,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 94,
    "symbol": "Pu",
    "name": "Plutonium",
    "row": 10,
    "column": 8,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 95,
    "symbol": "Am",
    "name": "Americium",
    "row": 10,
    "column": 9,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 96,
    "symbol": "Cm",
    "name": "Curium",
    "row": 10,
    "column": 10,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 97,
    "symbol": "Bk",
    "name": "Berkelium",
    "row": 10,
    "column": 11,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 98,
    "symbol": "Cf",
    "name": "Californium",
    "row": 10,
    "column": 12,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 99,
    "symbol": "Es",
    "name": "Einsteinium",
    "row": 10,
    "column": 13,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 100,
    "symbol": "Fm",
    "name": "Fermium",
    "row": 10,
    "column": 14,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 101,
    "symbol": "Md",
    "name": "Mendelevium",
    "row": 10,
    "column": 15,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 102,
    "symbol": "No",
    "name": "Nobelium",
    "row": 10,
    "column": 16,
    "category": "Aktinoid",
    "series": "actinide"
  },
  {
    "number": 103,
    "symbol": "Lr",
    "name": "Lawrencium",
    "row": 10,
    "column": 17,
    "category": "Aktinoid",
    "series": "actinide"
  }
];
