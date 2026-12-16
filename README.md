# Mini CRM

„Angular“ vartotojo sąsaja įmonių ir jų kontaktinių asmenų registracijai. Prieiga prie CRM apsaugota naudojant „Firebase Authentication“.

## Funkcijos

- Įmonės duomenų forma su validacija.
- Dinaminis kontaktinių asmenų sąrašas (`FormArray`).
- Galimybė pridėti ir pašalinti kontaktus.
- Paspaudus „Registruoti įmonę“, validūs duomenys išvedami naršyklės konsolėje.
- Registracija ir prisijungimas el. paštu bei slaptažodžiu.
- Apsaugotas `/crm` maršrutas – neprisijungę vartotojai nukreipiami į `/login`.
- Atsijungimas ir automatinis nukreipimas į prisijungimo puslapį.
- Prisijungimo būsena išsaugoma ir atkuriama atnaujinus puslapį.
- Prisitaikantis dizainas kompiuteriams ir telefonams.

## Firebase Authentication paruošimas

1. Atidarykite „Firebase Console“ ir sukurkite arba pasirinkite projektą.
2. Skiltyje **Project settings → General** pridėkite interneto programėlę (`Web app`).
3. Nukopijuokite pateiktas `firebaseConfig` reikšmes.
4. Įrašykite jas į `src/environments/firebase.config.ts` vietoje `PAKEISKITE` reikšmių.
5. Atidarykite **Authentication → Sign-in method**.
6. Įjunkite **Email/Password** prisijungimo būdą.

## Paleidimas

```bash
npm install
npm start
```

Naršyklėje atidarykite `http://localhost:4200`. Konsolę atidarykite paspaudę `F12` ir pasirinkę **Console**.

## Validacija

- Įmonės pavadinimas: privalomas, 2–30 simbolių.
- Įmonės kodas: tik skaičiai, neprivalomas.
- PVM kodas: tik skaičiai arba `LT` ir skaičiai, neprivalomas.
- El. paštas: privalomas ir turi būti galiojantis.
- Telefonas: formatas `+37065312345`, 10–12 simbolių, neprivalomas.
- Kontaktinio asmens vardas ir pavardė: privalomi, ne trumpesni nei 2 simboliai.
