
const getPoke = async () => {
  try{
  const pokemonName = document.querySelector(".pokemon-name").value.toLowerCase();
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
  if (!res.ok) {
      throw new Error("Could not fetch pokemon...");
    }
  const data = await res.json();
  const image = data.sprites.front_default;
  const pokemonImage = document.querySelector(".pokemon-img");
  const pokemonType = document.querySelector(".pokemon-type"); 
  pokemonImage.src = image;
  pokemonType.innerHTML = `<span class="type">Type: <span/>${data.types[0].type.name}`;
  }catch(error){
    console.log("Error:",error)
  }
}

document.querySelector(".search-btn").addEventListener("click",getPoke);
document.addEventListener("keydown",function(event){
  if(event.key === "Enter"){
    getPoke();
  }
})