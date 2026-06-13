const searchForm = document.querySelector("#search-form");
const wordInput = document.querySelector("#word-input");

const wordTitle = document.querySelector("#word-title");
const phonetic = document.querySelector("#phonetic");
const partOfSpeech = document.querySelector("#part-of-speech");
const definition = document.querySelector("#definition");
const example = document.querySelector("#example");

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const word = wordInput.value.trim();

  if (!word) return;

  showLoading();

  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`,
    );

    if (!response.ok) {
      throw new Error("Word not found");
    }

    const data = await response.json();

    displayWordData(data[0]);
  } catch (error) {
    showError();
  }
});

function displayWordData(data) {
  const meaning = data.meanings?.[0];

  if (!meaning) {
    showError();
    return;
  }

  const definitionData = meaning.definitions?.[0];

  if (!definitionData) {
    showError();
    return;
  }

  wordTitle.textContent = data.word || "Not Available";

  phonetic.textContent =
    data.phonetic ||
    data.phonetics?.find((item) => item.text)?.text ||
    "No phonetic available";

  partOfSpeech.textContent =
    meaning.partOfSpeech || "Part of speech unavailable";

  definition.textContent =
    definitionData.definition || "Definition unavailable";

  example.textContent = definitionData.example || "No example available";
}

function showLoading() {
  wordTitle.textContent = "Loading...";
  phonetic.textContent = "";
  partOfSpeech.textContent = "";
  definition.textContent = "Fetching definition...";
  example.textContent = "";
}

function showError() {
  wordTitle.textContent = "Word Not Found";
  phonetic.textContent = "";
  partOfSpeech.textContent = "";
  definition.textContent = "Please check the spelling and try again.";
  example.textContent = "";
}
