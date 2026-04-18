// Generates a synthetic locale JSON file with random but plausible UI strings.
// Usage: bun scripts/gen-locale.mjs en-US > i18n/locales/en-US.json

import { writeFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'

const lang = process.argv[2] || 'en'

// 20 top-level groups, each with 5-8 keys, each value is 2-10 "words"
const GROUPS = 20
const KEYS_PER_GROUP = [5, 8]
const WORDS_PER_VALUE = [2, 10]

const WORDS = {
  'en': ['save', 'cancel', 'delete', 'create', 'update', 'search', 'filter', 'loading', 'error', 'success', 'warning', 'info', 'please', 'try', 'again', 'item', 'items', 'total', 'hello', 'world', 'profile', 'settings', 'language', 'country', 'city', 'address', 'email', 'phone', 'name', 'title', 'description', 'quantity', 'price', 'date', 'time', 'start', 'end', 'status', 'active', 'inactive', 'confirm', 'reject', 'submit', 'continue', 'back', 'next', 'home', 'about', 'contact', 'help'],
  'el': ['αποθήκευση', 'ακύρωση', 'διαγραφή', 'δημιουργία', 'ενημέρωση', 'αναζήτηση', 'φίλτρο', 'φόρτωση', 'σφάλμα', 'επιτυχία', 'προειδοποίηση', 'πληροφορίες', 'παρακαλώ', 'δοκιμή', 'ξανά', 'στοιχείο', 'στοιχεία', 'σύνολο', 'γεια', 'κόσμος', 'προφίλ', 'ρυθμίσεις', 'γλώσσα', 'χώρα', 'πόλη', 'διεύθυνση', 'email', 'τηλέφωνο', 'όνομα', 'τίτλος', 'περιγραφή', 'ποσότητα', 'τιμή', 'ημερομηνία', 'ώρα', 'έναρξη', 'λήξη', 'κατάσταση', 'ενεργό', 'ανενεργό', 'επιβεβαίωση', 'απόρριψη', 'υποβολή', 'συνέχεια', 'πίσω', 'επόμενο', 'αρχική', 'σχετικά', 'επικοινωνία', 'βοήθεια'],
}

const words = WORDS[lang.startsWith('el') ? 'el' : 'en']
const alphabet = 'abcdefghijklmnopqrstuvwxyz'

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)] }
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min }
function randomKey() {
  const len = randInt(4, 10)
  let k = ''
  for (let i = 0; i < len; i++) k += alphabet[Math.floor(Math.random() * alphabet.length)]
  return k
}
function randomValue() {
  const n = randInt(WORDS_PER_VALUE[0], WORDS_PER_VALUE[1])
  const out = []
  for (let i = 0; i < n; i++) out.push(pick(words))
  return out.join(' ')
}

// Seed randomness so regeneration is deterministic-ish (not strict)
const root = {}

// Always include the keys used by the repro page, so the bug's visible cascade
// ("Not found 'common.save'", etc.) matches the README.
root.common = {
  save: randomValue(),
  back: randomValue(),
  clear: randomValue(),
  error: randomValue(),
  loading: randomValue(),
  saved: randomValue(),
}

for (let g = 0; g < GROUPS; g++) {
  const group = randomKey()
  root[group] ||= {}
  const n = randInt(KEYS_PER_GROUP[0], KEYS_PER_GROUP[1])
  for (let k = 0; k < n; k++) {
    const subgroup = randomKey()
    root[group][subgroup] = {
      title: randomValue(),
      description: { short: randomValue(), long: randomValue() },
      cta: randomValue(),
      hint: randomValue(),
    }
  }
}

process.stdout.write(JSON.stringify(root, null, 2) + '\n')
