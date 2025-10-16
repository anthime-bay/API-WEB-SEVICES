import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  phone: String,
  iban: String,
  creditCard: String,
  pet: String,
  extraInfo: [String]
});

export default mongoose.model('Profile', profileSchema);

