const form = document.getElementById('searchForm');
  const input = document.getElementById('wordInput');
  const resultDiv = document.getElementById('result');
  const errorDiv = document.getElementById('error');

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const word = input.value.trim();

    if (!word) {
  errorDiv.textContent = "Please enter a word";
  resultDiv.innerHTML = "";
  return;
    }
    fetchWord(word);
  });
  function fetchWord(word) {
    resultDiv.innerHTML = "Loading...";
    errorDiv.textContent = "";

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
      .then(res => {
        if (!res.ok) {
          throw new Error("Word not found");
        }
        return res.json();
      })
      .then(data => displayWord(data[0]))
      .catch(err => {
        resultDiv.innerHTML = "";
        errorDiv.textContent = err.message;
      });
  }
  function displayWord(data) {
    const word = data.word;
    const phonetic = data.phonetic || "";

    const meaning = data.meanings[0];
    const definition = meaning.definitions[0].definition;
    const example = meaning.definitions[0].example || "No example available";
    const synonyms = meaning.synonyms.slice(0, 5).join(", ") || "None";

    const audio = data.phonetics.find(p => p.audio)?.audio;

    resultDiv.innerHTML = `
      <h2>${word}</h2>
      <p><strong>Pronunciation:</strong> ${phonetic}</p>
      <p><strong>Definition:</strong> ${definition}</p>
      <p><strong>Example:</strong> ${example}</p>
      <p><strong>Synonyms:</strong> ${synonyms}</p>
      ${audio ? `<audio controls src="${audio}"></audio>` : ""}
    `;
  }