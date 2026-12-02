# Birdseye · Manukai demo

Demonstration scenario with simulated data: a fictional global private jet operator, its aircraft and crew, six clustered threat situations and a 72-hour forecast.

Live: https://flying-dutchdude.github.io/birdseye-demo/

Fully offline after first load (service worker). On iPad: open in Safari, Share, Add to Home Screen. Triple-tap the logo to reset the demo.

Epilogue font: SIL Open Font License, see OFL-Epilogue.txt. Map data: Natural Earth (public domain).

GNSS interference layer: snapshot of GPSJAM (gpsjam.org, John Wiseman), daily data 2026-11-25 to 2026-12-01, derived from ADS-B data via airplanes.live and ADS-B Exchange. Each row: lat×10, lon×10, % of aircraft with low navigation accuracy on 2026-12-01, days (of 7) above 10%.

US airspace restrictions layer: FAA TFR list and shapes from tfr.faa.gov, fetched 2026-12-02 11:50 UTC (`faa-tfr-2026-12-02.txt`). Times are real UTC; the NOTAM text is authoritative.

Official travel advice: Netherlands Ministry of Foreign Affairs open data (opendata.nederlandwereldwijd.nl, CC0; colour derived from the advice introduction) and US Department of State travel advisories (cadataapi.state.gov), both fetched 2026-12-02 (`travel-advice-2026-12-02.json`: per ISO country code, nl = [main colour 0-3, worst colour 0-3, updated], us = [level 1-4, updated]).

Geopolitical outlook: drivers checked against open sources on 2026-12-02; probabilities are illustrative Manukai judgements for the demonstration.
