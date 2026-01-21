

document.addEventListener('DOMContentLoaded', () => {

  const buildBtn = document.querySelector('.build-pic');
  const memeTitle = document.querySelector('.meme-title');
  const memeImage = document.querySelector('.meme-image');
  const author = document.querySelector('.author');

  buildBtn.addEventListener('click', () => {

    memeTitle.innerText = "Loading meme...";
    author.innerText = "";
    memeImage.src = "";

    fetch('https://meme-api.com/gimme')
      .then(res => res.json())
      .then(data => {
        memeTitle.innerText = data.title;
        memeImage.src = data.url;
        author.innerText = `By: ${data.author}`;
      })
      .catch(err => {
        memeTitle.innerText = "Failed to load meme 😢";
        console.error(err);
      });

  });

});

let count = 0;

function Counter(){
  count++;
  document.getElementById("count").innerText = count;
}

