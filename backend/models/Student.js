
const mongoose = require('mongoose');
const studentSchema = new mongoose.Schema({
    studentId: { type: String, required: true, unique: true },
    categories: [String],
    subscription: Object
});
module.exports = mongoose.model('Student', studentSchema);
