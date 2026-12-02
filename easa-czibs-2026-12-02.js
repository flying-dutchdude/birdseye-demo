/* EASA Conflict Zone Information Bulletins (CZIBs), active list as published by EASA, checked 2 December 2026.
   cat: no = do not operate at any level; lvl = do not operate below a flight level; part = parts of the airspace; caution = exercise caution
   Source: https://www.easa.europa.eu/en/domains/air-operations/czibs */
const EASA_META={checked:'2 Dec 2026',url:'https://www.easa.europa.eu/en/domains/air-operations/czibs'};
const EASA_CAT={no:['Do not operate, all levels','#f0474a'],lvl:['Do not operate below a flight level','#f59e3a'],part:['Parts of the airspace','#f07a4a'],caution:['Exercise caution','#f5c542']};
const CZIBS=[
{id:'CZIB-2026-04-R3',cc:['IR'],title:'Airspace of Iran',fir:'FIR Tehran (OIIX)',cat:'no',rev:'16/11/2026',valid:'31/01/2027',
 rec:'Do not operate in the airspace of Iran at any altitude or flight level.'},
{id:'CZIB-2026-05-R3',cc:['IQ'],title:'Airspace of Iraq',fir:'FIR Baghdad (ORBB)',cat:'no',rev:'16/11/2026',valid:'31/01/2027',
 rec:'Do not operate in the airspace of Iraq at any altitude or flight level.'},
{id:'CZIB-2026-06-R3',cc:['LB'],title:'Airspace of Lebanon',fir:'FIR Beirut (OLBB)',cat:'no',rev:'16/11/2026',valid:'31/01/2027',
 rec:'Do not operate at any level, except flights to and from Beirut (OLBA) that approach from and depart over the sea, based on an up-to-date risk assessment.'},
{id:'CZIB-2026-07R4',cc:['BH','KW','QA','AE','OM'],gulf:true,title:'Airspace of the Persian Gulf and Gulf of Oman',fir:'FIRs Bahrain, Kuwait, Doha, Emirates and Muscat',cat:'part',rev:'16/11/2026',valid:'31/01/2027',
 rec:'Do not operate over the waters of the Persian Gulf, except as needed to arrive at or depart from aerodromes in these FIRs, and not over the Gulf of Oman west of 58°E. Exercise caution over land in the affected FIRs.'},
{id:'CZIB-2026-08-R4',cc:['JO'],title:'Airspace of Jordan',fir:'FIR Amman (OJAC)',cat:'caution',rev:'16/11/2026',valid:'31/01/2027',
 rec:'Take potential risks into account, keep an up-to-date risk assessment and contingency planning, and be ready for short-notice instructions from State authorities.'},
{id:'CZIB-2026-09-R2',cc:['SA'],title:'Airspace of Saudi Arabia',fir:'FIR Jeddah (OEJD)',cat:'part',rev:'16/11/2026',valid:'31/01/2027',
 rec:'Do not operate at any level within two defined portions of the Jeddah FIR; exercise caution in the remainder. Houthi attacks increased in frequency and scope in September 2026.'},
{id:'2025-01 R3',cc:['RU'],west60:true,title:'Airspace of the Russian Federation',fir:'FIRs Moscow, Rostov-na-Donu, Sankt-Peterburg, Yekaterinburg and Samara',cat:'no',rev:'24/07/2026',valid:'31/01/2027',
 rec:'Do not operate west of longitude 60°E at any altitude or flight level, in the five FIRs listed. Separately, Russian airspace is closed to EU-registered aircraft.'},
{id:'CZIB-2022-01R14',cc:['UA'],title:'Airspace of Ukraine',fir:'FIRs Lviv, Kyiv, Dnipro, Simferopol and Odesa',cat:'no',rev:'24/07/2026',valid:'31/01/2027',
 rec:'Do not operate at any level, including landings and departures at airports in the affected airspace.'},
{id:'SD-2021-02/03',cc:['BY'],title:'Airspace of Belarus',fir:'FIR Minsk (UMMV)',cat:'no',rev:'',valid:'',sd:true,
 rec:'Operations in FIR Minsk are prohibited under EASA Safety Directives SD-2021-02 and SD-2021-03, as referenced in the Ukraine CZIB.'},
{id:'CZIB-2023-01R8',cc:['SD'],title:'Airspace of Sudan',fir:'FIR Khartoum (HSSS)',cat:'no',rev:'24/07/2026',valid:'31/01/2027',
 rec:'Do not fly over Sudan at any altitude or flight level.'},
{id:'CZIB-2017-07R20',cc:['YE'],title:'Airspace of Yemen',fir:'FIR Sana’a (OYSC)',cat:'no',rev:'30/09/2026',valid:'30/04/2027',
 rec:'Do not operate at any level, except on routes in the maritime part of the FIR east of route B400, where caution applies.'},
{id:'CZIB-2017-03R21',cc:['SY'],title:'Airspace of Syria',fir:'FIR Damascus (OSTT)',cat:'lvl',rev:'16/11/2026',valid:'30/04/2027',
 rec:'Do not operate at any level west of the line ZELAF, BASEM, LOTAX, LATEB; do not operate below FL260 in the rest of the FIR.'},
{id:'CZIB-2017-02R20',cc:['LY'],title:'Airspace of Libya',fir:'FIR Tripoli (HLLL)',cat:'lvl',rev:'24/07/2026',valid:'31/01/2027',
 rec:'Do not operate below FL320, except approaches from the sea to coastal airports with full ATC coordination and a robust risk assessment.'},
{id:'CZIB-2017-08R19',cc:['AF'],title:'Airspace of Afghanistan',fir:'FIR Kabul (OAKX)',cat:'lvl',rev:'24/07/2026',valid:'31/01/2027',
 rec:'Do not operate below FL320.'},
{id:'CZIB-2018-02R21',cc:['PK'],title:'Pakistan: Baluchistan and Khyber Pakhtunkhwa',fir:'FIRs Karachi (OPKR) and Lahore (OPLR)',cat:'lvl',rev:'24/07/2026',valid:'31/01/2027',partial:true,
 rec:'Do not operate below FL260 over Baluchistan and Khyber Pakhtunkhwa provinces.'},
{id:'CZIB-2017-01R21',cc:['ML'],title:'Airspace of Mali',fir:'FIRs Niamey (DRRR) and Dakar (GOOO)',cat:'lvl',rev:'30/09/2026',valid:'30/04/2027',
 rec:'Do not operate below FL260 over Mali, in particular in the north-east.'},
{id:'CZIB-2017-05R20',cc:['SO'],title:'Airspace of Somalia',fir:'FIR Mogadishu (HCSM)',cat:'lvl',rev:'30/09/2026',valid:'30/04/2027',
 rec:'Do not operate at or below FL260.'}
];
// Approximate outline of the Persian Gulf waters and the Gulf of Oman west of 58°E (lat, lon)
const GULF_POLY=[[30.1,48.6],[29.4,49.6],[28.6,50.7],[27.8,51.3],[27.1,52.5],[26.7,53.7],[26.9,55.2],[26.6,56.2],[26.1,56.9],[25.4,57.4],[24.8,57.9],[24.0,58.0],[23.7,57.9],[24.2,57.1],[24.9,56.5],[25.6,56.3],[26.1,56.0],[25.5,55.3],[24.6,54.4],[24.2,53.0],[24.3,51.8],[25.3,51.6],[26.0,51.3],[26.2,50.3],[26.7,50.1],[27.2,49.5],[28.0,48.8],[29.0,48.3]];
