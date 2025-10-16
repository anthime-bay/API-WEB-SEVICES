import { getPhone, getIban, getCreditCard, getName } from '../services/randommerService.mjs';
import { getAdvice } from '../services/adviceApi.mjs';
import { getJoke } from '../services/jokeApi.mjs';
import { getRandomAnimal } from '../services/animalService.mjs';
import { saveProfileToMongo } from '../services/mongoService.mjs';

export async function generateProfile(req, res) {
  try {
    const [phone, iban, card, name, extra1, extra2] = await Promise.all([
      getPhone(),
      getIban(),
      getCreditCard(),
      getName(),
      getAdvice(), 
      getJoke()
    ]);
    

    const animal = getRandomAnimal();

    const profile = {
      name,
      phone,
      iban,
      card,
      pet: animal,
      hobby: extra1,
      fun: extra2
    };

    await saveProfileToMongo(profile);
    res.json(profile);
  } catch (err) {
    console.error("Erreur capturée dans generateProfile:", err);
    res.status(500).json({ error: "Erreur lors de la génération du profil" });
  }
}
