# V0.14.2 – Apps Script JavaScript transport

Replace all of Code.gs with this version, save, run testBetaConnection, then update the existing web-app deployment to a new version. Existing BETA_SHEET_ID and /exec URL stay unchanged. HTML Service now receives a small ASCII loader and base64-encoded UTF-8 JS, decoded into a classic script element in the browser. No eval or external dependencies. Syntax and exact roundtrip validated; actual Google-host browser test still required. Backend and release gate unchanged.
