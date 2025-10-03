// Use the web-push library to hide the implementation details of the communication
// between the application server and the push service.
// For details, see https://tools.ietf.org/html/draft-ietf-webpush-protocol and
// https://tools.ietf.org/html/draft-ietf-webpush-encryption.
const webPush = require("web-push");
var express = require('express');
const path = require('path')

var app = express();

console.log(webPush.generateVAPIDKeys());
// Set the keys used for encrypting the push messages.
webPush.setVapidDetails(
  "https://example.com/",
  "BNf1TF5Ot3Y41Q_OTSBot8E16JvbN_eF73NGC_KIZs9WpbpSdKBEdAYjFWW4LBZ7liXF0PmFUS1jvcfCLGIVWm4",
  "Q6heM7kitVIArY2wVcVfhp_bMfcTEohIJV6Js7Moh_4"
);

app.use(express.json());

app.get("/", function (req, res) {
    res.sendFile(path.join(__dirname, 'index.html'))
});

app.use(express.static(path.join(__dirname, 'jss')));

app.get("/vapidPublicKey", function (req, res) {
    res.send("BNf1TF5Ot3Y41Q_OTSBot8E16JvbN_eF73NGC_KIZs9WpbpSdKBEdAYjFWW4LBZ7liXF0PmFUS1jvcfCLGIVWm4");
});

app.post("/register", function (req, res) {
    // A real world application would store the subscription info.
    console.log(req.body)
    res.sendStatus(201);
});

app.post("/sendNotification", function (req, res) {
    // console.log(req.body)
    const subscription = req.body.subscription;
    const payload = null;
    const options = {
      TTL: req.body.ttl,
    };

    setTimeout(function () {
      webPush
        .sendNotification(subscription, payload, options)
        .then(function () {
          res.sendStatus(201);
        })
        .catch(function (error) {
          res.sendStatus(500);
          console.log(error);
        });
    }, req.body.delay * 1000);
});

app.listen(3000, function didListen(err) {
    if (err) {
      reject(err);
      return;
    }
    console.log('app.listen on http://localhost:%d', 3000);
});