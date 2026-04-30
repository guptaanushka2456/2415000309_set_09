const mongoose = require('mongoose');
// Use the .default property if the package exports an object containing the plugin
const passportLocalMongoose = require('passport-local-mongoose').default || require('passport-local-mongoose');

const userSchema = new mongoose.Schema({
    isBuyer: { type: Boolean, required: true },
    age: { type: Number, required: true },
    phoneNumber: { type: String, required: true },
    favColor: { type: String, required: true }
});

userSchema.plugin(passportLocalMongoose);
module.exports = mongoose.model('User', userSchema);