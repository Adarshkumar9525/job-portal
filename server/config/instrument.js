// // Import with `import * as Sentry from "@sentry/node"` if you are using ESM
// import * as Sentry from "@sentry/node"
// const Sentry = require("@sentry/node");

// Sentry.init({
//   dsn: "https://2763164b2e991e91c8ecf893c5fd8dba@o4511060923908096.ingest.us.sentry.io/4511065958580224",
//   // Setting this option to true will send default PII data to Sentry.
//   // For example, automatic IP address collection on events
//   sendDefaultPii: true,
// });

import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: "https://2763164b2e991e91c8ecf893c5fd8dba@o4511060923908096.ingest.us.sentry.io/4511065958580224",
});