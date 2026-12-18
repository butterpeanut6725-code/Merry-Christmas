const vinyl = document.querySelector('.vinyl');
const song = document.getElementById('song');

vinyl.onclick = () => song.paused ? song.play() : song.pause();
song.onplay = () => vinyl.classList.add('playing');
song.onpause = () => vinyl.classList.remove('playing');

function makeSnowflake() {
  const flake = document.createElement('div');
  flake.className = 'snowflake';
  flake.textContent = '❅';

  flake.style.left = Math.random() * 100 + 'vw';           
  flake.style.fontSize = 10 + Math.random() * 20 + 'px';     
  flake.style.animationDuration = 5 + Math.random() * 5 + 's'; 

  document.body.appendChild(flake);
  flake.onanimationend = () => flake.remove();   
}

setInterval(makeSnowflake, 300);

