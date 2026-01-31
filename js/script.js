//vowel or consonant
let value = 'p'; // The letter to check

// Convert to lowercase to handle both uppercase and lowercase
let ch = value.toLowerCase();

if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
  console.log("Value is Vowel");
} else {
  console.log("Value is Consonant");
}
