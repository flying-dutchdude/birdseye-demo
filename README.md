# Birdseye · Manukai demo

Demonstration scenario with simulated data: a fictional global private jet operator, its aircraft and crew, six clustered threat situations and a 72-hour forecast.

Live: https://flying-dutchdude.github.io/birdseye-demo/

Fully offline after first load (service worker). Online, a detailed street map (MapLibre GL 4.7.1 with the OpenFreeMap dark style, © OpenFreeMap, © OpenMapTiles, © OpenStreetMap contributors) loads underneath and the map zooms to street level; offline it falls back to the built-in world map. The map uses Web Mercator. On iPad: open in Safari, Share, Add to Home Screen. Triple-tap the logo to reset the demo.

Epilogue font: SIL Open Font License, see OFL-Epilogue.txt. Map data: Natural Earth (public domain).

GNSS interference layer: snapshot of GPSJAM (gpsjam.org, John Wiseman), daily data 2026-12-24 to 2026-12-30 (H3 resolution 4 cells converted to cell centres with the H3 library), derived from ADS-B data via airplanes.live and ADS-B Exchange. Each row: lat×10, lon×10, % of aircraft with low navigation accuracy on 2026-12-08, days (of 7) above 10%.

US airspace restrictions layer: FAA TFR list and shapes from tfr.faa.gov, fetched 2026-12-31 07:25 UTC (`faa-tfr-2026-12-31.txt`; circle-only TFRs are left out). Times are real UTC; the NOTAM text is authoritative.

Official travel advice: Netherlands Ministry of Foreign Affairs open data (opendata.nederlandwereldwijd.nl, CC0; colour derived from the advice introduction) and US Department of State travel advisories (cadataapi.state.gov), both fetched 2026-12-31 (`travel-advice-2026-12-31.json`: per ISO country code, nl = [main colour 0-3, worst colour 0-3, updated], us = [level 1-4, updated]).

Geopolitical outlook: drivers checked against open sources on 2026-12-04; probabilities are illustrative Manukai judgements for the demonstration.

Operator data (Settings): profile, fleet, crew, flight schedule, monitored locations and own advisories are stored in the browser on this device (localStorage), not on a server. Settings > Display > Reset returns to the demonstration scenario. Business jet types offered for new aircraft are those in production as of December 2026 (GAMA 2025 shipment report and manufacturer news); schedule import connectors (Leon, FL3XX, Avinode Schedaero) are simulated, CSV upload is real.

Intelligence refresh 31 Dec 2026: real disruptions snapshot (strike calendars, Airspace Times, Cuba and Saudi airport events), EASA CZIB-2026-10 (Cuba) and state advisories on Cuba (FAA, France, Germany), geopolitical outlook (new: US strikes on Cuba), GPSJAM 24-30 Dec (`gnss-gpsjam-2026-12-30.txt`, percentage = (bad-1)/all aircraft per cell, as GPSJAM does), EUROCONTROL delays 1 Sep to 30 Nov 2026. Travel advice and FAA TFRs refreshed 31 Dec. NOTAMs are still the 16 Dec snapshot: the FAA NOTAM Search blocks requests from the cloud container.

Transavia demo operator (31 Dec 2026, behind the operator PIN): 21 Airbus A321neo and 29 Boeing 737-800 with PH- registrations from the public Flightradar24 fleet list; 48 destinations from Amsterdam from the Schiphol airlines-and-destinations list (Wikipedia, Dec 2026). Departure times, frequencies and HV flight numbers are illustrative, a fixed weekly pattern that repeats by weekday. Crew: A321neo 2 pilots + 5 cabin crew, 737-800 2 pilots + 4 cabin crew. Airport reports also for EHRD, EHEH and EBBR. Situations S8 (East Med GNSS) and S9 (Iberia hoax threats) are fictional.
