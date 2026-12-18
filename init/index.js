const initData = require("./data.js");
const Listing = require("../models/listing.js");
const mongoose = require("mongoose");

const initDB = async () => {
await Listing.deleteMany({});
await Listing.insertMany(initData.data);
console.log("Data was initialized");
};

main()
  .then(() => {
    console.log("Connected to DB");
    initDB();
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}
