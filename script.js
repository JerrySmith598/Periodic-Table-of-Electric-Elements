const elements = [
  { number: 1, symbol: "H", name: "Hydrogen", type: "Nonmetal", weight: 1.008, row: 1, col: 1 },
  { number: 2, symbol: "He", name: "Helium", type: "Noble Gas", weight: 4.0026, row: 1, col: 38 },
  { number: 3, symbol: "Li", name: "Lithium", type: "Alkali Metals", weight: 6.941, row: 2, col: 1 },
  { number: 4, symbol: "Be", name: "Beryllium", type: "Alkaline Metals", weight: 9.012, row: 2, col: 2 },
  { number: 5, symbol: "B", name: "Boron", type: "Metalloids", weight: 10.811, row: 2, col: 33 },
  { number: 6, symbol: "C", name: "Carbon", type: "Nonmetal", weight: 12.011, row: 2, col: 34 },
  { number: 7, symbol: "N", name: "Nitrogen", type: "Nonmetal", weight: 14.007, row: 2, col: 35 },
  { number: 8, symbol: "O", name: "Oxygen", type: "Nonmetal", weight: 15.999, row: 2, col: 36 },
  { number: 9, symbol: "F", name: "Fluorine", type: "Halogens", weight: 18.998, row: 2, col: 37 },
  { number: 10, symbol: "Ne", name: "Neon", type: "Noble Gas", weight: 20.18, row: 2, col: 38 },
  { number: 11, symbol: "Na", name: "Sodium", type: "Alkali Metals", weight: 22.99, row: 3, col: 1 },
  { number: 12, symbol: "Mg", name: "Magnesium", type: "Alkaline Metals", weight: 24.305, row: 3, col: 2 },
  { number: 13, symbol: "Al", name: "Aluminum", type: "Post Transition Metals", weight: 26.982, row: 3, col: 33 },
  { number: 14, symbol: "Si", name: "Silicon", type: "Metalloids", weight: 28.086, row: 3, col: 34 },
  { number: 15, symbol: "P", name: "Phosphorus", type: "Nonmetal", weight: 30.974, row: 3, col: 35 },
  { number: 16, symbol: "S", name: "Sulfur", type: "Nonmetal", weight: 32.065, row: 3, col: 36 },
  { number: 17, symbol: "Cl", name: "Chlorine", type: "Halogens", weight: 35.453, row: 3, col: 37 },
  { number: 18, symbol: "Ar", name: "Argon", type: "Noble Gas", weight: 39.948, row: 3, col: 38 },
  { number: 19, symbol: "K", name: "Potassium", type: "Alkali Metals", weight: 39.098, row: 4, col: 1 },
  { number: 20, symbol: "Ca", name: "Calcium", type: "Alkaline Metals", weight: 40.078, row: 4, col: 2 },
  { number: 21, symbol: "Sc", name: "Scandium", type: "Transition Metals", weight: 44.956, row: 4, col: 21 },
  { number: 22, symbol: "Ti", name: "Titanium", type: "Transition Metals", weight: 47.867, row: 4, col: 22 },
  { number: 23, symbol: "V", name: "Vanadium", type: "Transition Metals", weight: 50.942, row: 4, col: 23 },
  { number: 24, symbol: "Cr", name: "Chromium", type: "Transition Metals", weight: 51.996, row: 4, col: 24 },
  { number: 25, symbol: "Mn", name: "Manganese", type: "Transition Metals", weight: 54.938, row: 4, col: 25 },
  { number: 26, symbol: "Fe", name: "Iron", type: "Transition Metals", weight: 55.845, row: 4, col: 26 },
  { number: 27, symbol: "Co", name: "Cobalt", type: "Transition Metals", weight: 58.933, row: 4, col: 27 },
  { number: 28, symbol: "Ni", name: "Nickel", type: "Transition Metals", weight: 58.693, row: 4, col: 28 },
  { number: 29, symbol: "Cu", name: "Copper", type: "Transition Metals", weight: 63.546, row: 4, col: 29 },
  { number: 30, symbol: "Zn", name: "Zinc", type: "Post Transition Metals", weight: 65.378, row: 4, col: 30 },
  { number: 31, symbol: "Ga", name: "Gallium", type: "Post Transition Metals", weight: 69.723, row: 4, col: 33 },
  { number: 32, symbol: "Ge", name: "Germanium", type: "Metalloids", weight: 72.64, row: 4, col: 34 },
  { number: 33, symbol: "As", name: "Arsenic", type: "Metalloids", weight: 74.922, row: 4, col: 35 },
  { number: 34, symbol: "Se", name: "Selenium", type: "Nonmetal", weight: 78.96, row: 4, col: 36 },
  { number: 35, symbol: "Br", name: "Bromine", type: "Halogens", weight: 79.904, row: 4, col: 37 },
  { number: 36, symbol: "Kr", name: "Krypton", type: "Noble Gas", weight: 83.798, row: 4, col: 38 },
  { number: 37, symbol: "Rb", name: "Rubidium", type: "Alkali Metals", weight: 85.468, row: 5, col: 1 },
  { number: 38, symbol: "Sr", name: "Strontium", type: "Alkaline Metals", weight: 87.62, row: 5, col: 2 },
  { number: 39, symbol: "Y", name: "Yttrium", type: "Transition Metals", weight: 88.906, row: 5, col: 21 },
  { number: 40, symbol: "Zr", name: "Zirconium", type: "Transition Metals", weight: 91.224, row: 5, col: 22 },
  { number: 41, symbol: "Nb", name: "Niobium", type: "Transition Metals", weight: 92.906, row: 5, col: 23 },
  { number: 42, symbol: "Mo", name: "Molybdenum", type: "Transition Metals", weight: 95.94, row: 5, col: 24 },
  { number: 43, symbol: "Tc", name: "Technetium", type: "Transition Metals", weight: 98, row: 5, col: 25 },
  { number: 44, symbol: "Ru", name: "Ruthenium", type: "Transition Metals", weight: 101.07, row: 5, col: 26 },
  { number: 45, symbol: "Rh", name: "Rhodium", type: "Transition Metals", weight: 102.906, row: 5, col: 27 },
  { number: 46, symbol: "Pd", name: "Palladium", type: "Transition Metals", weight: 106.42, row: 5, col: 28 },
  { number: 47, symbol: "Ag", name: "Silver", type: "Transition Metals", weight: 107.868, row: 5, col: 29 },
  { number: 48, symbol: "Cd", name: "Cadmium", type: "Post Transition Metals", weight: 112.414, row: 5, col: 30 },
  { number: 49, symbol: "In", name: "Indium", type: "Post Transition Metals", weight: 114.818, row: 5, col: 33 },
  { number: 50, symbol: "Sn", name: "Tin", type: "Post Transition Metals", weight: 118.71, row: 5, col: 34 },
  { number: 51, symbol: "Sb", name: "Antimony", type: "Metalloids", weight: 121.76, row: 5, col: 35 },
  { number: 52, symbol: "Te", name: "Tellurium", type: "Metalloids", weight: 127.6, row: 5, col: 36 },
  { number: 53, symbol: "I", name: "Iodine", type: "Halogens", weight: 126.904, row: 5, col: 37 },
  { number: 54, symbol: "Xe", name: "Xenon", type: "Noble Gas", weight: 131.293, row: 5, col: 38 },
  { number: 55, symbol: "Cs", name: "Ceasium", type: "Alkali Metals", weight: 132.905, row: 6, col: 1 },
  { number: 56, symbol: "Ba", name: "Barium", type: "Alkaline Metals", weight: 137.327, row: 6, col: 2 },
  { number: 57, symbol: "La", name: "Lanthanum", type: "Inner Transition Metals", weight: 138.906, row: 6, col: 5 },
  { number: 58, symbol: "Ce", name: "Cerium", type: "Inner Transition Metals", weight: 140.116, row: 6, col: 6 },
  { number: 59, symbol: "Pr", name: "Praseodymium", type: "Inner Transition Metals", weight: 140.907, row: 6, col: 7 },
  { number: 60, symbol: "Nd", name: "Neodymium", type: "Inner Transition Metals", weight: 144.242, row: 6, col: 8 },
  { number: 61, symbol: "Pm", name: "Promethium", type: "Inner Transition Metals", weight: 145, row: 6, col: 9 },
  { number: 62, symbol: "Sm", name: "Samarium", type: "Inner Transition Metals", weight: 150, row: 6, col: 10 },
  { number: 63, symbol: "Eu", name: "Europium", type: "Inner Transition Metals", weight: 151.964, row: 6, col: 11 },
  { number: 64, symbol: "Gd", name: "Gadolinium", type: "Inner Transition Metals", weight: 157.25, row: 6, col: 12 },
  { number: 65, symbol: "Tb", name: "Terbium", type: "Inner Transition Metals", weight: 158.925, row: 6, col: 13 },
  { number: 66, symbol: "Dy", name: "Dysprosium", type: "Inner Transition Metals", weight: 162.5, row: 6, col: 14 },
  { number: 67, symbol: "Ho", name: "Holmium", type: "Inner Transition Metals", weight: 164.93, row: 6, col: 15 },
  { number: 68, symbol: "Er", name: "Erbium", type: "Inner Transition Metals", weight: 167.259, row: 6, col: 16 },
  { number: 69, symbol: "Tm", name: "Thulium", type: "Inner Transition Metals", weight: 168.934, row: 6, col: 17 },
  { number: 70, symbol: "Yb", name: "Ytterbium", type: "Inner Transition Metals", weight: 173.04, row: 6, col: 18 },
  { number: 71, symbol: "Lu", name: "Lutetium", type: "Transition Metals", weight: 174.966, row: 6, col: 21 },
  { number: 72, symbol: "Hf", name: "Hafnium", type: "Transition Metals", weight: 178.49, row: 6, col: 22 },
  { number: 73, symbol: "Ta", name: "Tantalum", type: "Transition Metals", weight: 180.947, row: 6, col: 23 },
  { number: 74, symbol: "W", name: "Tungsten", type: "Transition Metals", weight: 183.84, row: 6, col: 24 },
  { number: 75, symbol: "Re", name: "Rhenium", type: "Transition Metals", weight: 186.207, row: 6, col: 25 },
  { number: 76, symbol: "Os", name: "Osmium", type: "Transition Metals", weight: 190.23, row: 6, col: 26 },
  { number: 77, symbol: "Ir", name: "Iridium", type: "Transition Metals", weight: 192.217, row: 6, col: 27 },
  { number: 78, symbol: "Pt", name: "Platinum", type: "Transition Metals", weight: 195.084, row: 6, col: 28 },
  { number: 79, symbol: "Au", name: "Gold", type: "Transition Metals", weight: 196.966, row: 6, col: 29 },
  { number: 80, symbol: "Hg", name: "Mercury", type: "Post Transition Metals", weight: 200.592, row: 6, col: 30 },
  { number: 81, symbol: "Tl", name: "Thallium", type: "Post Transition Metals", weight: 204.38, row: 6, col: 33 },
  { number: 82, symbol: "Pb", name: "Lead", type: "Post Transition Metals", weight: 207.2, row: 6, col: 34 },
  { number: 83, symbol: "Bi", name: "Bismuth", type: "Post Transition Metals", weight: 208.98, row: 6, col: 35 },
  { number: 84, symbol: "Po", name: "Polonium", type: "Metalloids", weight: 209, row: 6, col: 36 },
  { number: 85, symbol: "At", name: "Astatine", type: "Halogens", weight: 210, row: 6, col: 37 },
  { number: 86, symbol: "Rn", name: "Radon", type: "Noble Gas", weight: 222, row: 6, col: 38 },
  { number: 87, symbol: "Fr", name: "Francium", type: "Alkali Metals", weight: 223, row: 7, col: 1 },
  { number: 88, symbol: "Ra", name: "Radium", type: "Alkaline Metals", weight: 226, row: 7, col: 2 },
  { number: 89, symbol: "Ac", name: "Actinium", type: "Inner Transition Metals", weight: 227, row: 7, col: 5 },
  { number: 90, symbol: "Th", name: "Thorium", type: "Inner Transition Metals", weight: 232.038, row: 7, col: 6 },
  { number: 91, symbol: "Pa", name: "Protactinium", type: "Inner Transition Metals", weight: 231.035, row: 7, col: 7 },
  { number: 92, symbol: "U", name: "Uranium", type: "Inner Transition Metals", weight: 238.028, row: 7, col: 8 },
  { number: 93, symbol: "Np", name: "Neptunium", type: "Inner Transition Metals", weight: 237, row: 7, col: 9 },
  { number: 94, symbol: "Pu", name: "Plutonium", type: "Inner Transition Metals", weight: 244, row: 7, col: 10 },
  { number: 95, symbol: "Am", name: "Americium", type: "Inner Transition Metals", weight: 243, row: 7, col: 11 },
  { number: 96, symbol: "Cm", name: "Curium", type: "Inner Transition Metals", weight: 247, row: 7, col: 12 },
  { number: 97, symbol: "Bk", name: "Berkelium", type: "Inner Transition Metals", weight: 247, row: 7, col: 13 },
  { number: 98, symbol: "Cf", name: "Californium", type: "Inner Transition Metals", weight: 251, row: 7, col: 14 },
  { number: 99, symbol: "Es", name: "Einsteinium", type: "Inner Transition Metals", weight: 252, row: 7, col: 15 },
  { number: 100, symbol: "Fm", name: "Fermium", type: "Inner Transition Metals", weight: 257, row: 7, col: 16 },
  { number: 101, symbol: "Md", name: "Mendelevium", type: "Inner Transition Metals", weight: 258, row: 7, col: 17 },
  { number: 102, symbol: "No", name: "Nobelium", type: "Inner Transition Metals", weight: 259, row: 7, col: 18 },
  { number: 103, symbol: "Lr", name: "Lawrencium", type: "Transition Metals", weight: 262, row: 7, col: 21 },
  { number: 104, symbol: "Rf", name: "Rutherfordium", type: "Transition Metals", weight: 267, row: 7, col: 22 },
  { number: 105, symbol: "Db", name: "Dubnium", type: "Transition Metals", weight: 270, row: 7, col: 23 },
  { number: 106, symbol: "Sg", name: "Seaborgium", type: "Transition Metals", weight: 271, row: 7, col: 24 },
  { number: 107, symbol: "Bh", name: "Bohrium", type: "Transition Metals", weight: 270, row: 7, col: 25 },
  { number: 108, symbol: "Hs", name: "Hassium", type: "Transition Metals", weight: 277, row: 7, col: 26 },
  { number: 109, symbol: "Mt", name: "Meitnerium", type: "Transition Metals", weight: 276, row: 7, col: 27 },
  { number: 110, symbol: "Ds", name: "Darmstadtium", type: "Transition Metals", weight: 281, row: 7, col: 28 },
  { number: 111, symbol: "Rg", name: "Roentgenium", type: "Transition Metals", weight: 282, row: 7, col: 29 },
  { number: 112, symbol: "Cn", name: "Copernicium", type: "Post Transition Metals", weight: 285, row: 7, col: 30 },
  { number: 113, symbol: "Nh", name: "Nihonium", type: "Post Transition Metals", weight: 288, row: 7, col: 33 },
  { number: 114, symbol: "Fl", name: "Flerovium", type: "Post Transition Metals", weight: 289, row: 7, col: 34 },
  { number: 115, symbol: "Mc", name: "Moscovium", type: "Post Transition Metals", weight: 290, row: 7, col: 35 },
  { number: 116, symbol: "Lv", name: "Livermorium", type: "Post Transition Metals", weight: 292, row: 7, col: 36 },
  { number: 117, symbol: "Ts", name: "Tennessine", type: "Halogens", weight: 294, row: 7, col: 37 },
  { number: 118, symbol: "Og", name: "Oganesson", type: "Noble Gas", weight: 295, row: 7, col: 38 },
  { number: 119, symbol: "Nw", name: "Newtonium", type: "Alkali Metals", weight: 322, row: 8, col: 1 },
  { number: 120, symbol: "Gl", name: "Galileum", type: "Alkaline Metals", weight: 325, row: 8, col: 2 },
  { number: 121, symbol: "Ls", name: "Lavoisium", type: "Lavosides", weight: 327, row: 10, col: 5 },
  { number: 122, symbol: "Pk", name: "Planckium", type: "Lavosides", weight: 324, row: 10, col: 6 },
  { number: 123, symbol: "Mx", name: "Maxwellium", type: "Lavosides", weight: 333, row: 10, col: 7 },
  { number: 124, symbol: "Av", name: "Avogadrium", type: "Lavosides", weight: 333, row: 10, col: 8 },
  { number: 125, symbol: "Tu", name: "Teslium", type: "Lavosides", weight: 334, row: 10, col: 9 },
  { number: 126, symbol: "Du", name: "Dumasium", type: "Lavosides", weight: 336, row: 10, col: 10 },
  { number: 127, symbol: "Da", name: "Davium", type: "Lavosides", weight: 343, row: 10, col: 11 },
  { number: 128, symbol: "Lw", name: "Lewisium", type: "Lavosides", weight: 345, row: 10, col: 12 },
  { number: 129, symbol: "Vh", name: "Vanthoffnium", type: "Lavosides", weight: 350, row: 10, col: 13 },
  { number: 130, symbol: "Hu", name: "Hundium", type: "Lavosides", weight: 353, row: 10, col: 14 },
  { number: 131, symbol: "Dr", name: "Diracium", type: "Lavosides", weight: 356, row: 10, col: 15 },
  { number: 132, symbol: "Vw", name: "Vanderwaalsium", type: "Lavosides", weight: 360, row: 10, col: 16 },
  { number: 133, symbol: "By", name: "Boylium", type: "Lavosides", weight: 364, row: 10, col: 17 },
  { number: 134, symbol: "Gb", name: "Gibbsium", type: "Lavosides", weight: 369, row: 10, col: 18 },
  { number: 135, symbol: "Dt", name: "Daltonium", type: "Lavosides", weight: 372, row: 10, col: 19 },
  { number: 136, symbol: "Bu", name: "Butlerovium", type: "Lavosides", weight: 376, row: 10, col: 20 },
  { number: 137, symbol: "Fy", name: "Feynmanium", type: "Lavosides", weight: 377, row: 10, col: 21 },
  { number: 138, symbol: "Pn", name: "Penrosium", type: "Lavosides", weight: 380, row: 10, col: 22 },
  { number: 139, symbol: "Ak", name: "Abrikosovium", type: "Lavosides", weight: 383, row: 10, col: 23 },
  { number: 140, symbol: "Dn", name: "Dysonium", type: "Lavosides", weight: 382, row: 10, col: 24 },
  { number: 141, symbol: "Va", name: "Vonbraunium", type: "Lavosides", weight: 388, row: 10, col: 25 },
  { number: 142, symbol: "Bo", name: "Boltzmannium", type: "Lavosides", weight: 390, row: 10, col: 26 },
  { number: 143, symbol: "Ah", name: "Arrhenium", type: "Inner Transition Metals", weight: 394, row: 8, col: 5 },
  { number: 144, symbol: "Ob", name: "Oberthium", type: "Inner Transition Metals", weight: 398, row: 8, col: 6 },
  { number: 145, symbol: "Lg", name: "Lagrangium", type: "Inner Transition Metals", weight: 401, row: 8, col: 7 },
  { number: 146, symbol: "Hn", name: "Hofmannium", type: "Inner Transition Metals", weight: 405, row: 8, col: 8 },
  { number: 147, symbol: "Sd", name: "Sednium", type: "Inner Transition Metals", weight: 406, row: 8, col: 9 },
  { number: 148, symbol: "Ha", name: "Haumium", type: "Inner Transition Metals", weight: 411, row: 8, col: 10 },
  { number: 149, symbol: "Jo", name: "Jovium", type: "Inner Transition Metals", weight: 416, row: 8, col: 11 },
  { number: 150, symbol: "Pl", name: "Polarium", type: "Inner Transition Metals", weight: 422, row: 8, col: 12 },
  { number: 151, symbol: "Hm", name: "Helmholtzium", type: "Inner Transition Metals", weight: 428, row: 8, col: 13 },
  { number: 152, symbol: "My", name: "Marygoldium", type: "Inner Transition Metals", weight: 426, row: 8, col: 14 },
  { number: 153, symbol: "Ed", name: "Edisonium", type: "Inner Transition Metals", weight: 436, row: 8, col: 15 },
  { number: 154, symbol: "Fo", name: "Floridium", type: "Inner Transition Metals", weight: 440, row: 8, col: 16 },
  { number: 155, symbol: "Hr", name: "Hamburgium", type: "Inner Transition Metals", weight: 444, row: 8, col: 17 },
  { number: 156, symbol: "L", name: "Latinium", type: "Inner Transition Metals", weight: 445, row: 8, col: 18 },
  { number: 157, symbol: "Ab", name: "Abeggium", type: "Transition Metals", weight: 450, row: 8, col: 21 },
  { number: 157, symbol: "Cv", name: "Cavendishium", type: "Transition Metals", weight: 457, row: 8, col: 22 },
  { number: 159, symbol: "A", name: "Astonium", type: "Transition Metals", weight: 456, row: 8, col: 23 },
  { number: 160, symbol: "Bz", name: "Berzelium", type: "Transition Metals", weight: 459, row: 8, col: 24 },
  { number: 161, symbol: "Ms", name: "Moselium", type: "Transition Metals", weight: 463, row: 8, col: 25 },
  { number: 162, symbol: "To", name: "Thomsonium", type: "Transition Metals", weight: 466, row: 8, col: 26 },
  { number: 163, symbol: "Bq", name: "Bequerium", type: "Transition Metals", weight: 470, row: 8, col: 27 },
  { number: 164, symbol: "Wt", name: "Witternium", type: "Transition Metals", weight: 474, row: 8, col: 28 },
  { number: 165, symbol: "Ps", name: "Parisium", type: "Transition Metals", weight: 477, row: 8, col: 29 },
  { number: 166, symbol: "G", name: "Genevium", type: "Post Transition Metals", weight: 481, row: 8, col: 30 },
  { number: 167, symbol: "Fa", name: "Faradium", type: "Post Transition Metals", weight: 485, row: 8, col: 33 },
  { number: 168, symbol: "Sh", name: "Scheelium", type: "Post Transition Metals", weight: 489, row: 8, col: 34 },
  { number: 169, symbol: "Hb", name: "Heisenbergium", type: "Post Transition Metals", weight: 493, row: 8, col: 35 },
  { number: 170, symbol: "So", name: "Schrodium", type: "Post Transition Metals", weight: 496, row: 8, col: 36 },
  { number: 171, symbol: "Bs", name: "Bunsenine", type: "Halogens", weight: 500, row: 8, col: 37 },
  { number: 172, symbol: "Rs", name: "Ramson", type: "Noble Gas", weight: 504, row: 8, col: 38 },
  

  { number: 173, symbol: "Me", name: "Messierium", type: "Alkali Metals", weight: 508, row: 9, col: 1 },
];

const particles = [
  { mass: 1.007, charge: 1.6, symbol: "p", name: "proton", type: "particle", row: 10, col: 29 },
  { mass: 1.008, charge: 0, symbol: "n", name: "neutron", type: "particle", row: 10, col: 30 },
  { mass: 0.00055, charge: -1.6, symbol: "e", name: "electron", type: "particle", row: 10, col: 31 },
  ];


const table = document.getElementById("table");

// ------------------ ELEMENTS ------------------

elements.forEach(el => {
  const div = document.createElement("div");
  div.classList.add("element");
  const typeClass = el.type.toLowerCase().replace(/\s+/g, "");
  div.classList.add(typeClass); //translates the "Noble Gas" type to .noblegas
  div.style.gridColumn = el.col;
  div.style.gridRow = el.row;

  div.innerHTML = `
    <div class="number">${el.number}</div>
    <div class="symbol">${el.symbol}</div>
    <div class="name">${el.name}</div>
    <div class="weight">${el.weight}</div>
  `;
  // listens for my click
  div.addEventListener("click", (event) => {
    event.stopPropagation();
    const isActive = div.classList.contains("active");
    document.querySelectorAll(".element").forEach(e => {
      e.classList.remove("active");
      e.classList.remove("dimmed");
    });
    if (!isActive) {
      document.querySelectorAll(".element").forEach(e => {
        if (e !== div) e.classList.add("dimmed");
      });
      div.classList.add("active");
      div.innerHTML = `
        <div class="number">${el.number}</div>
        <div class="symbol">${el.symbol}</div>
        <div class="name">${el.name}</div>
        <div class="weight">${el.weight}</div>
      `;
    } else {
      div.innerHTML = `
        <div class="number">${el.number}</div>
        <div class="symbol">${el.symbol}</div>
        <div class="name">${el.name}</div>
        <div class="weight">${el.weight}</div>
      `;
    }
  });

  table.appendChild(div);
});

// Add a document click listener to reset all tiles if clicking outside any tile
document.addEventListener("click", (event) => {
  // If the click is not on an element tile
  if (!event.target.closest('.element')) {
    document.querySelectorAll(".element").forEach(e => {
      e.classList.remove("active");
      e.classList.remove("dimmed");
      // Optionally, restore default view if needed
      const el = elements.find(ele => ele.symbol === e.querySelector('.symbol')?.textContent);
      if (el) {
        e.innerHTML = `
          <div class=\"number\">${el.number}</div>
          <div class=\"symbol\">${el.symbol}</div>
          <div class=\"name\">${el.name}</div>
          <div class=\"weight\">${el.weight}</div>
        `;
      }
    });
  }
});


// ------------------ PARTICLES ------------------
  

particles.forEach(pa => {
  const div = document.createElement("div");
  div.classList.add("particle");
  const typeClass = pa.type.toLowerCase().replace(/\s+/g, "");
  div.classList.add(typeClass); //translates the "Noble Gas" type to .noblegas
  div.style.gridColumn = pa.col;
  div.style.gridRow = pa.row;

  div.innerHTML = `
    <div class="number">${pa.number}</div>
    <div class="symbol">${pa.symbol}</div>
    <div class="name">${pa.name}</div>
    <div class="weight">${pa.weight}</div>
  `;

  div.addEventListener("click", (event) => {
    event.stopPropagation();
    const isActive = div.classList.contains("active");
    document.querySelectorAll(".particle").forEach(p => {
      p.classList.remove("active");
      p.classList.remove("dimmed");
    });

    if (!isActive) {
      document.querySelectorAll(".particle").forEach(p => {
        if (p !== div) p.classList.add("dimmed");
      });
      div.classList.add("active");
      div.innerHTML = `
        <div class="symbol">${pa.symbol}</div>
        <div class="name">${pa.name}</div>
        <div class="mass">${pa.mass}</div>
        <div class="charge">${pa.charge}</div>
      `;
    } else {
      // restore default view
      div.innerHTML = `
        <div class="symbol">${pa.symbol}</div>
        <div class="name">${pa.name}</div>
        <div class="mass">${pa.mass}</div>
        <div class="charge">${pa.charge}</div>
      `;
    }
  });

  table.appendChild(div);
});

// Add a document click listener to reset all tiles if clicking outside any tile
document.addEventListener("click", (event) => {
  // If the click is not on an particle tile
  if (!event.target.closest('.particle')) {
    document.querySelectorAll(".particle").forEach(p => {
      p.classList.remove("active");
      p.classList.remove("dimmed");
      // Optionally, restore default view if needed
      const pa = particles.find(par => par.symbol === p.querySelector('.symbol')?.textContent);
      if (pa) {
        p.innerHTML = `
            <div class="symbol">${pa.symbol}</div>
            <div class="name">${pa.name}</div>
            <div class="mass">${pa.mass}</div>
            <div class="charge">${pa.charge}</div>
        `;
      }
    });
  }
});