const express = require("express")
const cors = require("cors")
const nodemailer = require("nodemailer");
const mongoose = require("mongoose")
const app = express()


app.use(express.json());
app.use(cors());

mongoose.connect("mongodb+srv://Mose:Mose%4011052@cluster0.znn2uxg.mongodb.net/passkey?appName=Cluster0").then(function () {
    console.log("Connected to DB")
}).catch(function () {
    console.log("Failed to Connect DB")
})

const credential = mongoose.model("credential", {}, "bulkmail")





app.post("/sendmail", function (req, res) {

    var msg = req.body.msg
    var emailList = req.body.emailList

    credential.find().then(function (data) {
    console.log(data[0].toJSON())
    // Create a test account or replace with real credentials.
    const transporter = nodemailer.createTransport({
        service: "gmail",
        // true for 465, false for other ports
        auth: {
            user: data[0].toJSON().user,
            pass: data[0].toJSON().pass,
        },
    });

     new Promise(async function (resolve, reject) {
        try {
            for (var i = 0; i < emailList.length; i++) {
                await transporter.sendMail(
                    {
                        from: "mosepavuniraj2501@gmail.com",
                        to: emailList[i],
                        subject: "A Message form Bulk Mail App",
                        text: msg,
                    }

                )
                console.log("Email sent to:" + emailList[i])
            }
            resolve("Seccess")
        }
        catch (error) {
            reject("Failed")
        }
    })
        .then(function () {
            res.send(true)
        })
        .catch(function () {
            res.send(false)
        })

}).catch(function (error) {
    console.log(error)
})
   
})

app.listen(5000, function () {
    console.log("Server Started...")
})