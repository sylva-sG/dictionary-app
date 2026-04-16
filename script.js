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

    fetchWord(word);
  }});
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