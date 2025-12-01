export interface State {
  name: string;
  code: string;
}

export interface Country {
  name: string;
  code: string;
  phoneCode: string;
  states: State[];
}

export const countriesWithStates: Country[] = [
  {
    name: "Afghanistan",
    code: "AF",
    phoneCode: "+93",
    states: []
  },
  {
    name: "Albania",
    code: "AL",
    phoneCode: "+355",
    states: []
  },
  {
    name: "Algeria",
    code: "DZ",
    phoneCode: "+213",
    states: []
  },
  {
    name: "Andorra",
    code: "AD",
    phoneCode: "+376",
    states: []
  },
  {
    name: "Angola",
    code: "AO",
    phoneCode: "+244",
    states: []
  },
  {
    name: "Antigua and Barbuda",
    code: "AG",
    phoneCode: "+1-268",
    states: []
  },
  {
    name: "Argentina",
    code: "AR",
    phoneCode: "+54",
    states: []
  },
  {
    name: "Armenia",
    code: "AM",
    phoneCode: "+374",
    states: []
  },
  {
    name: "Australia",
    code: "AU",
    phoneCode: "+61",
    states: [
      { name: "New South Wales", code: "NSW" },
      { name: "Victoria", code: "VIC" },
      { name: "Queensland", code: "QLD" },
      { name: "Western Australia", code: "WA" },
      { name: "South Australia", code: "SA" },
      { name: "Tasmania", code: "TAS" },
      { name: "Australian Capital Territory", code: "ACT" },
      { name: "Northern Territory", code: "NT" }
    ]
  },
  {
    name: "Austria",
    code: "AT",
    phoneCode: "+43",
    states: []
  },
  {
    name: "Azerbaijan",
    code: "AZ",
    phoneCode: "+994",
    states: []
  },
  {
    name: "Bahamas",
    code: "BS",
    phoneCode: "+1-242",
    states: []
  },
  {
    name: "Bahrain",
    code: "BH",
    phoneCode: "+973",
    states: []
  },
  {
    name: "Bangladesh",
    code: "BD",
    phoneCode: "+880",
    states: [
      { name: "Dhaka", code: "DH" },
      { name: "Chittagong", code: "CT" },
      { name: "Rajshahi", code: "RJ" },
      { name: "Khulna", code: "KH" },
      { name: "Barisal", code: "BR" },
      { name: "Sylhet", code: "SY" },
      { name: "Rangpur", code: "RP" },
      { name: "Mymensingh", code: "MM" }
    ]
  },
  {
    name: "Barbados",
    code: "BB",
    phoneCode: "+1-246",
    states: []
  },
  {
    name: "Belarus",
    code: "BY",
    phoneCode: "+375",
    states: []
  },
  {
    name: "Belgium",
    code: "BE",
    phoneCode: "+32",
    states: []
  },
  {
    name: "Belize",
    code: "BZ",
    phoneCode: "+501",
    states: []
  },
  {
    name: "Benin",
    code: "BJ",
    phoneCode: "+229",
    states: []
  },
  {
    name: "Bhutan",
    code: "BT",
    phoneCode: "+975",
    states: []
  },
  {
    name: "Bolivia",
    code: "BO",
    phoneCode: "+591",
    states: []
  },
  {
    name: "Bosnia and Herzegovina",
    code: "BA",
    phoneCode: "+387",
    states: []
  },
  {
    name: "Botswana",
    code: "BW",
    phoneCode: "+267",
    states: []
  },
  {
    name: "Brazil",
    code: "BR",
    phoneCode: "+55",
    states: []
  },
  {
    name: "Brunei",
    code: "BN",
    phoneCode: "+673",
    states: []
  },
  {
    name: "Bulgaria",
    code: "BG",
    phoneCode: "+359",
    states: []
  },
  {
    name: "Burkina Faso",
    code: "BF",
    phoneCode: "+226",
    states: []
  },
  {
    name: "Burundi",
    code: "BI",
    phoneCode: "+257",
    states: []
  },
  {
    name: "Cambodia",
    code: "KH",
    phoneCode: "+855",
    states: []
  },
  {
    name: "Cameroon",
    code: "CM",
    phoneCode: "+237",
    states: []
  },
  {
    name: "Canada",
    code: "CA",
    phoneCode: "+1",
    states: [
      { name: "Alberta", code: "AB" },
      { name: "British Columbia", code: "BC" },
      { name: "Manitoba", code: "MB" },
      { name: "New Brunswick", code: "NB" },
      { name: "Newfoundland and Labrador", code: "NL" },
      { name: "Northwest Territories", code: "NT" },
      { name: "Nova Scotia", code: "NS" },
      { name: "Nunavut", code: "NU" },
      { name: "Ontario", code: "ON" },
      { name: "Prince Edward Island", code: "PE" },
      { name: "Quebec", code: "QC" },
      { name: "Saskatchewan", code: "SK" },
      { name: "Yukon", code: "YT" }
    ]
  },
  {
    name: "Cape Verde",
    code: "CV",
    phoneCode: "+238",
    states: []
  },
  {
    name: "Central African Republic",
    code: "CF",
    phoneCode: "+236",
    states: []
  },
  {
    name: "Chad",
    code: "TD",
    phoneCode: "+235",
    states: []
  },
  {
    name: "Chile",
    code: "CL",
    phoneCode: "+56",
    states: []
  },
  {
    name: "China",
    code: "CN",
    phoneCode: "+86",
    states: [
      { name: "Beijing", code: "BJ" },
      { name: "Shanghai", code: "SH" },
      { name: "Guangdong", code: "GD" },
      { name: "Hong Kong", code: "HK" },
      { name: "Macau", code: "MO" }
    ]
  },
  {
    name: "Colombia",
    code: "CO",
    phoneCode: "+57",
    states: []
  },
  {
    name: "Comoros",
    code: "KM",
    phoneCode: "+269",
    states: []
  },
  {
    name: "Congo",
    code: "CG",
    phoneCode: "+242",
    states: []
  },
  {
    name: "Costa Rica",
    code: "CR",
    phoneCode: "+506",
    states: []
  },
  {
    name: "Croatia",
    code: "HR",
    phoneCode: "+385",
    states: []
  },
  {
    name: "Cuba",
    code: "CU",
    phoneCode: "+53",
    states: []
  },
  {
    name: "Cyprus",
    code: "CY",
    phoneCode: "+357",
    states: []
  },
  {
    name: "Czech Republic",
    code: "CZ",
    phoneCode: "+420",
    states: []
  },
  {
    name: "Denmark",
    code: "DK",
    phoneCode: "+45",
    states: []
  },
  {
    name: "Djibouti",
    code: "DJ",
    phoneCode: "+253",
    states: []
  },
  {
    name: "Dominica",
    code: "DM",
    phoneCode: "+1-767",
    states: []
  },
  {
    name: "Dominican Republic",
    code: "DO",
    phoneCode: "+1-809",
    states: []
  },
  {
    name: "DR Congo",
    code: "CD",
    phoneCode: "+243",
    states: []
  },
  {
    name: "Ecuador",
    code: "EC",
    phoneCode: "+593",
    states: []
  },
  {
    name: "Egypt",
    code: "EG",
    phoneCode: "+20",
    states: []
  },
  {
    name: "El Salvador",
    code: "SV",
    phoneCode: "+503",
    states: []
  },
  {
    name: "Equatorial Guinea",
    code: "GQ",
    phoneCode: "+240",
    states: []
  },
  {
    name: "Eritrea",
    code: "ER",
    phoneCode: "+291",
    states: []
  },
  {
    name: "Estonia",
    code: "EE",
    phoneCode: "+372",
    states: []
  },
  {
    name: "Eswatini",
    code: "SZ",
    phoneCode: "+268",
    states: []
  },
  {
    name: "Ethiopia",
    code: "ET",
    phoneCode: "+251",
    states: []
  },
  {
    name: "Fiji",
    code: "FJ",
    phoneCode: "+679",
    states: []
  },
  {
    name: "Finland",
    code: "FI",
    phoneCode: "+358",
    states: []
  },
  {
    name: "France",
    code: "FR",
    phoneCode: "+33",
    states: []
  },
  {
    name: "Gabon",
    code: "GA",
    phoneCode: "+241",
    states: []
  },
  {
    name: "Gambia",
    code: "GM",
    phoneCode: "+220",
    states: []
  },
  {
    name: "Georgia",
    code: "GE",
    phoneCode: "+995",
    states: []
  },
  {
    name: "Germany",
    code: "DE",
    phoneCode: "+49",
    states: []
  },
  {
    name: "Ghana",
    code: "GH",
    phoneCode: "+233",
    states: []
  },
  {
    name: "Greece",
    code: "GR",
    phoneCode: "+30",
    states: []
  },
  {
    name: "Grenada",
    code: "GD",
    phoneCode: "+1-473",
    states: []
  },
  {
    name: "Guatemala",
    code: "GT",
    phoneCode: "+502",
    states: []
  },
  {
    name: "Guinea",
    code: "GN",
    phoneCode: "+224",
    states: []
  },
  {
    name: "Guinea-Bissau",
    code: "GW",
    phoneCode: "+245",
    states: []
  },
  {
    name: "Guyana",
    code: "GY",
    phoneCode: "+592",
    states: []
  },
  {
    name: "Haiti",
    code: "HT",
    phoneCode: "+509",
    states: []
  },
  {
    name: "Honduras",
    code: "HN",
    phoneCode: "+504",
    states: []
  },
  {
    name: "Hungary",
    code: "HU",
    phoneCode: "+36",
    states: []
  },
  {
    name: "Iceland",
    code: "IS",
    phoneCode: "+354",
    states: []
  },
  {
    name: "India",
    code: "IN",
    phoneCode: "+91",
    states: [
      { name: "Andhra Pradesh", code: "AP" },
      { name: "Arunachal Pradesh", code: "AR" },
      { name: "Assam", code: "AS" },
      { name: "Bihar", code: "BR" },
      { name: "Chhattisgarh", code: "CG" },
      { name: "Goa", code: "GA" },
      { name: "Gujarat", code: "GJ" },
      { name: "Haryana", code: "HR" },
      { name: "Himachal Pradesh", code: "HP" },
      { name: "Jharkhand", code: "JH" },
      { name: "Karnataka", code: "KA" },
      { name: "Kerala", code: "KL" },
      { name: "Madhya Pradesh", code: "MP" },
      { name: "Maharashtra", code: "MH" },
      { name: "Manipur", code: "MN" },
      { name: "Meghalaya", code: "ML" },
      { name: "Mizoram", code: "MZ" },
      { name: "Nagaland", code: "NL" },
      { name: "Odisha", code: "OR" },
      { name: "Punjab", code: "PB" },
      { name: "Rajasthan", code: "RJ" },
      { name: "Sikkim", code: "SK" },
      { name: "Tamil Nadu", code: "TN" },
      { name: "Telangana", code: "TG" },
      { name: "Tripura", code: "TR" },
      { name: "Uttar Pradesh", code: "UP" },
      { name: "Uttarakhand", code: "UK" },
      { name: "West Bengal", code: "WB" },
      { name: "Andaman and Nicobar Islands", code: "AN" },
      { name: "Chandigarh", code: "CH" },
      { name: "Dadra and Nagar Haveli and Daman and Diu", code: "DN" },
      { name: "Delhi", code: "DL" },
      { name: "Jammu and Kashmir", code: "JK" },
      { name: "Ladakh", code: "LA" },
      { name: "Lakshadweep", code: "LD" },
      { name: "Puducherry", code: "PY" }
    ]
  },
  {
    name: "Indonesia",
    code: "ID",
    phoneCode: "+62",
    states: []
  },
  {
    name: "Iran",
    code: "IR",
    phoneCode: "+98",
    states: []
  },
  {
    name: "Iraq",
    code: "IQ",
    phoneCode: "+964",
    states: []
  },
  {
    name: "Ireland",
    code: "IE",
    phoneCode: "+353",
    states: []
  },
  {
    name: "Israel",
    code: "IL",
    phoneCode: "+972",
    states: []
  },
  {
    name: "Italy",
    code: "IT",
    phoneCode: "+39",
    states: []
  },
  {
    name: "Ivory Coast",
    code: "CI",
    phoneCode: "+225",
    states: []
  },
  {
    name: "Jamaica",
    code: "JM",
    phoneCode: "+1-876",
    states: []
  },
  {
    name: "Japan",
    code: "JP",
    phoneCode: "+81",
    states: []
  },
  {
    name: "Jordan",
    code: "JO",
    phoneCode: "+962",
    states: []
  },
  {
    name: "Kazakhstan",
    code: "KZ",
    phoneCode: "+7",
    states: []
  },
  {
    name: "Kenya",
    code: "KE",
    phoneCode: "+254",
    states: []
  },
  {
    name: "Kiribati",
    code: "KI",
    phoneCode: "+686",
    states: []
  },
  {
    name: "Kosovo",
    code: "XK",
    phoneCode: "+383",
    states: []
  },
  {
    name: "Kuwait",
    code: "KW",
    phoneCode: "+965",
    states: []
  },
  {
    name: "Kyrgyzstan",
    code: "KG",
    phoneCode: "+996",
    states: []
  },
  {
    name: "Laos",
    code: "LA",
    phoneCode: "+856",
    states: []
  },
  {
    name: "Latvia",
    code: "LV",
    phoneCode: "+371",
    states: []
  },
  {
    name: "Lebanon",
    code: "LB",
    phoneCode: "+961",
    states: []
  },
  {
    name: "Lesotho",
    code: "LS",
    phoneCode: "+266",
    states: []
  },
  {
    name: "Liberia",
    code: "LR",
    phoneCode: "+231",
    states: []
  },
  {
    name: "Libya",
    code: "LY",
    phoneCode: "+218",
    states: []
  },
  {
    name: "Liechtenstein",
    code: "LI",
    phoneCode: "+423",
    states: []
  },
  {
    name: "Lithuania",
    code: "LT",
    phoneCode: "+370",
    states: []
  },
  {
    name: "Luxembourg",
    code: "LU",
    phoneCode: "+352",
    states: []
  },
  {
    name: "Madagascar",
    code: "MG",
    phoneCode: "+261",
    states: []
  },
  {
    name: "Malawi",
    code: "MW",
    phoneCode: "+265",
    states: []
  },
  {
    name: "Malaysia",
    code: "MY",
    phoneCode: "+60",
    states: []
  },
  {
    name: "Maldives",
    code: "MV",
    phoneCode: "+960",
    states: []
  },
  {
    name: "Mali",
    code: "ML",
    phoneCode: "+223",
    states: []
  },
  {
    name: "Malta",
    code: "MT",
    phoneCode: "+356",
    states: []
  },
  {
    name: "Marshall Islands",
    code: "MH",
    phoneCode: "+692",
    states: []
  },
  {
    name: "Mauritania",
    code: "MR",
    phoneCode: "+222",
    states: []
  },
  {
    name: "Mauritius",
    code: "MU",
    phoneCode: "+230",
    states: []
  },
  {
    name: "Mexico",
    code: "MX",
    phoneCode: "+52",
    states: []
  },
  {
    name: "Micronesia",
    code: "FM",
    phoneCode: "+691",
    states: []
  },
  {
    name: "Moldova",
    code: "MD",
    phoneCode: "+373",
    states: []
  },
  {
    name: "Monaco",
    code: "MC",
    phoneCode: "+377",
    states: []
  },
  {
    name: "Mongolia",
    code: "MN",
    phoneCode: "+976",
    states: []
  },
  {
    name: "Montenegro",
    code: "ME",
    phoneCode: "+382",
    states: []
  },
  {
    name: "Morocco",
    code: "MA",
    phoneCode: "+212",
    states: []
  },
  {
    name: "Mozambique",
    code: "MZ",
    phoneCode: "+258",
    states: []
  },
  {
    name: "Myanmar",
    code: "MM",
    phoneCode: "+95",
    states: []
  },
  {
    name: "Namibia",
    code: "NA",
    phoneCode: "+264",
    states: []
  },
  {
    name: "Nauru",
    code: "NR",
    phoneCode: "+674",
    states: []
  },
  {
    name: "Nepal",
    code: "NP",
    phoneCode: "+977",
    states: []
  },
  {
    name: "Netherlands",
    code: "NL",
    phoneCode: "+31",
    states: []
  },
  {
    name: "New Zealand",
    code: "NZ",
    phoneCode: "+64",
    states: []
  },
  {
    name: "Nicaragua",
    code: "NI",
    phoneCode: "+505",
    states: []
  },
  {
    name: "Niger",
    code: "NE",
    phoneCode: "+227",
    states: []
  },
  {
    name: "Nigeria",
    code: "NG",
    phoneCode: "+234",
    states: []
  },
  {
    name: "North Korea",
    code: "KP",
    phoneCode: "+850",
    states: []
  },
  {
    name: "North Macedonia",
    code: "MK",
    phoneCode: "+389",
    states: []
  },
  {
    name: "Norway",
    code: "NO",
    phoneCode: "+47",
    states: []
  },
  {
    name: "Oman",
    code: "OM",
    phoneCode: "+968",
    states: []
  },
  {
    name: "Pakistan",
    code: "PK",
    phoneCode: "+92",
    states: []
  },
  {
    name: "Palau",
    code: "PW",
    phoneCode: "+680",
    states: []
  },
  {
    name: "Palestine",
    code: "PS",
    phoneCode: "+970",
    states: []
  },
  {
    name: "Panama",
    code: "PA",
    phoneCode: "+507",
    states: []
  },
  {
    name: "Papua New Guinea",
    code: "PG",
    phoneCode: "+675",
    states: []
  },
  {
    name: "Paraguay",
    code: "PY",
    phoneCode: "+595",
    states: []
  },
  {
    name: "Peru",
    code: "PE",
    phoneCode: "+51",
    states: []
  },
  {
    name: "Philippines",
    code: "PH",
    phoneCode: "+63",
    states: []
  },
  {
    name: "Poland",
    code: "PL",
    phoneCode: "+48",
    states: []
  },
  {
    name: "Portugal",
    code: "PT",
    phoneCode: "+351",
    states: []
  },
  {
    name: "Qatar",
    code: "QA",
    phoneCode: "+974",
    states: []
  },
  {
    name: "Romania",
    code: "RO",
    phoneCode: "+40",
    states: []
  },
  {
    name: "Russia",
    code: "RU",
    phoneCode: "+7",
    states: []
  },
  {
    name: "Rwanda",
    code: "RW",
    phoneCode: "+250",
    states: []
  },
  {
    name: "Saint Kitts and Nevis",
    code: "KN",
    phoneCode: "+1-869",
    states: []
  },
  {
    name: "Saint Lucia",
    code: "LC",
    phoneCode: "+1-758",
    states: []
  },
  {
    name: "Saint Vincent and the Grenadines",
    code: "VC",
    phoneCode: "+1-784",
    states: []
  },
  {
    name: "Samoa",
    code: "WS",
    phoneCode: "+685",
    states: []
  },
  {
    name: "San Marino",
    code: "SM",
    phoneCode: "+378",
    states: []
  },
  {
    name: "Sao Tome and Principe",
    code: "ST",
    phoneCode: "+239",
    states: []
  },
  {
    name: "Saudi Arabia",
    code: "SA",
    phoneCode: "+966",
    states: []
  },
  {
    name: "Senegal",
    code: "SN",
    phoneCode: "+221",
    states: []
  },
  {
    name: "Serbia",
    code: "RS",
    phoneCode: "+381",
    states: []
  },
  {
    name: "Seychelles",
    code: "SC",
    phoneCode: "+248",
    states: []
  },
  {
    name: "Sierra Leone",
    code: "SL",
    phoneCode: "+232",
    states: []
  },
  {
    name: "Singapore",
    code: "SG",
    phoneCode: "+65",
    states: []
  },
  {
    name: "Slovakia",
    code: "SK",
    phoneCode: "+421",
    states: []
  },
  {
    name: "Slovenia",
    code: "SI",
    phoneCode: "+386",
    states: []
  },
  {
    name: "Solomon Islands",
    code: "SB",
    phoneCode: "+677",
    states: []
  },
  {
    name: "Somalia",
    code: "SO",
    phoneCode: "+252",
    states: []
  },
  {
    name: "South Africa",
    code: "ZA",
    phoneCode: "+27",
    states: []
  },
  {
    name: "South Korea",
    code: "KR",
    phoneCode: "+82",
    states: []
  },
  {
    name: "South Sudan",
    code: "SS",
    phoneCode: "+211",
    states: []
  },
  {
    name: "Spain",
    code: "ES",
    phoneCode: "+34",
    states: []
  },
  {
    name: "Sri Lanka",
    code: "LK",
    phoneCode: "+94",
    states: []
  },
  {
    name: "Sudan",
    code: "SD",
    phoneCode: "+249",
    states: []
  },
  {
    name: "Suriname",
    code: "SR",
    phoneCode: "+597",
    states: []
  },
  {
    name: "Sweden",
    code: "SE",
    phoneCode: "+46",
    states: []
  },
  {
    name: "Switzerland",
    code: "CH",
    phoneCode: "+41",
    states: []
  },
  {
    name: "Syria",
    code: "SY",
    phoneCode: "+963",
    states: []
  },
  {
    name: "Taiwan",
    code: "TW",
    phoneCode: "+886",
    states: []
  },
  {
    name: "Tajikistan",
    code: "TJ",
    phoneCode: "+992",
    states: []
  },
  {
    name: "Tanzania",
    code: "TZ",
    phoneCode: "+255",
    states: []
  },
  {
    name: "Thailand",
    code: "TH",
    phoneCode: "+66",
    states: []
  },
  {
    name: "Timor-Leste",
    code: "TL",
    phoneCode: "+670",
    states: []
  },
  {
    name: "Togo",
    code: "TG",
    phoneCode: "+228",
    states: []
  },
  {
    name: "Tonga",
    code: "TO",
    phoneCode: "+676",
    states: []
  },
  {
    name: "Trinidad and Tobago",
    code: "TT",
    phoneCode: "+1-868",
    states: []
  },
  {
    name: "Tunisia",
    code: "TN",
    phoneCode: "+216",
    states: []
  },
  {
    name: "Turkey",
    code: "TR",
    phoneCode: "+90",
    states: []
  },
  {
    name: "Turkmenistan",
    code: "TM",
    phoneCode: "+993",
    states: []
  },
  {
    name: "Tuvalu",
    code: "TV",
    phoneCode: "+688",
    states: []
  },
  {
    name: "Uganda",
    code: "UG",
    phoneCode: "+256",
    states: []
  },
  {
    name: "Ukraine",
    code: "UA",
    phoneCode: "+380",
    states: []
  },
  {
    name: "United Arab Emirates",
    code: "AE",
    phoneCode: "+971",
    states: []
  },
  {
    name: "United Kingdom",
    code: "GB",
    phoneCode: "+44",
    states: [
      { name: "England", code: "ENG" },
      { name: "Scotland", code: "SCT" },
      { name: "Wales", code: "WLS" },
      { name: "Northern Ireland", code: "NIR" }
    ]
  },
  {
    name: "United States",
    code: "US",
    phoneCode: "+1",
    states: [
      { name: "Alabama", code: "AL" },
      { name: "Alaska", code: "AK" },
      { name: "Arizona", code: "AZ" },
      { name: "Arkansas", code: "AR" },
      { name: "California", code: "CA" },
      { name: "Colorado", code: "CO" },
      { name: "Connecticut", code: "CT" },
      { name: "Delaware", code: "DE" },
      { name: "Florida", code: "FL" },
      { name: "Georgia", code: "GA" },
      { name: "Hawaii", code: "HI" },
      { name: "Idaho", code: "ID" },
      { name: "Illinois", code: "IL" },
      { name: "Indiana", code: "IN" },
      { name: "Iowa", code: "IA" },
      { name: "Kansas", code: "KS" },
      { name: "Kentucky", code: "KY" },
      { name: "Louisiana", code: "LA" },
      { name: "Maine", code: "ME" },
      { name: "Maryland", code: "MD" },
      { name: "Massachusetts", code: "MA" },
      { name: "Michigan", code: "MI" },
      { name: "Minnesota", code: "MN" },
      { name: "Mississippi", code: "MS" },
      { name: "Missouri", code: "MO" },
      { name: "Montana", code: "MT" },
      { name: "Nebraska", code: "NE" },
      { name: "Nevada", code: "NV" },
      { name: "New Hampshire", code: "NH" },
      { name: "New Jersey", code: "NJ" },
      { name: "New Mexico", code: "NM" },
      { name: "New York", code: "NY" },
      { name: "North Carolina", code: "NC" },
      { name: "North Dakota", code: "ND" },
      { name: "Ohio", code: "OH" },
      { name: "Oklahoma", code: "OK" },
      { name: "Oregon", code: "OR" },
      { name: "Pennsylvania", code: "PA" },
      { name: "Rhode Island", code: "RI" },
      { name: "South Carolina", code: "SC" },
      { name: "South Dakota", code: "SD" },
      { name: "Tennessee", code: "TN" },
      { name: "Texas", code: "TX" },
      { name: "Utah", code: "UT" },
      { name: "Vermont", code: "VT" },
      { name: "Virginia", code: "VA" },
      { name: "Washington", code: "WA" },
      { name: "West Virginia", code: "WV" },
      { name: "Wisconsin", code: "WI" },
      { name: "Wyoming", code: "WY" },
      { name: "District of Columbia", code: "DC" }
    ]
  },
  {
    name: "Uruguay",
    code: "UY",
    phoneCode: "+598",
    states: []
  },
  {
    name: "Uzbekistan",
    code: "UZ",
    phoneCode: "+998",
    states: []
  },
  {
    name: "Vanuatu",
    code: "VU",
    phoneCode: "+678",
    states: []
  },
  {
    name: "Vatican City",
    code: "VA",
    phoneCode: "+379",
    states: []
  },
  {
    name: "Venezuela",
    code: "VE",
    phoneCode: "+58",
    states: []
  },
  {
    name: "Vietnam",
    code: "VN",
    phoneCode: "+84",
    states: []
  },
  {
    name: "Yemen",
    code: "YE",
    phoneCode: "+967",
    states: []
  },
  {
    name: "Zambia",
    code: "ZM",
    phoneCode: "+260",
    states: []
  },
  {
    name: "Zimbabwe",
    code: "ZW",
    phoneCode: "+263",
    states: []
  }
];
