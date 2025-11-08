// Movie
const movie = `
<div data-post-type="movie" hidden>
  <img src="{poster_image}" />
  <p id="tmdb-synopsis">{synopsis}</p>
</div>
<!--more-->

<!--

{title}

-->

<!-- Plantillasseo.builder@v1.0/©Plantillas-SEO -->
<div class="headline is-small mb-4">
  <h2 class="headline__title">Información</h2>
</div>

<!-- ¡No tocar ninguno de los atributos data a menos que sepas lo que haces! -->
<ul class="post-details mb-4" {if.trailer_id data-youtube-id='{trailer_id}' /} data-backdrop="{backdrop_image}" data-player-backdrop="{backdrop_image}" data-imdb="{imdb}">
  <li data="{title}"><span>Título</span>{title}</li>
  <li data-original-title="{original_title}"><span>Título original</span>{original_title}</li>
  <li data-duartion="{runtime}"><span>Duración</span>{runtime}</li>
  <li data-year="{year}"><span>Año</span>{year}</li>
  <li data-release-data="{release_data}"><span>Fecha de lanzamiento</span>{release_data}</li>
  <li data-genres="{genres}"><span>Géneros</span>{genres}</li>
</ul>

<!-- Telegram - BOT

🔴 <strong>Agregados</strong> 🔴 
<strong>Movie:</strong> {title}  
<strong>Calidad:</strong> HD     
<strong>Año:</strong> {year} 
<strong>Genero:</strong> {genres}.

🟡  Ya disponible en la Web

Redes sociales - https://linktr.ee/blogdepelis.info | Sitio web - SITIO_WEB

-->

<!--  

Movie,English,Español,Frances,Portugués,{genres}

{
		lang: "en",
		name: "Vidsrc",
		quality: "HD",
		url: "https://vidsrc.pro/embed/movie/{content}",
		tagVideo: false
},{
		lang: "en",
		name: "Vidsrc2",
		quality: "HD",
		url: "https://vidsrc.xyz//embed/movie/{content}",
		tagVideo: false
},{
		lang: "en",
		name: "Movies API",
		quality: "HD",
		url: "https://moviesapi.club/movie/{content}",
		tagVideo: false
},{
		lang: "fr",
		name: "Frembed",
		quality: "HD",
		url: "https://frembed.pro/api/film.php?id={content}",
		tagVideo: false
},{
		lang: "br",
		name: "Superflix API",
		quality: "HD",
		url: "https://superflixapi.top/filme/{content}",
		tagVideo: false
},

-->

{download}

{server}

<!-- Agrega código  adicional en la siguiente línea -->`;

// Serie
const serie = `
<div data-post-type="serie" hidden>
  <img src="{poster_image}" />
  <p id="tmdb-synopsis">{synopsis}</p>
</div>
<!--more-->

<!--

{title}
Serie,English,Español,Frances,Portugués,{genres}

-->

<!-- Plantillasseo.builder@v1.1/©Plantillas-SEO -->
<div class="headline is-small mb-4">
  <h2 class="headline__title">Información</h2>
</div>

<!-- ¡No tocar ninguno de los atributos data a menos que sepas lo que haces! -->
<ul class="post-details mb-4" {if.trailer_id data-youtube-id='{trailer_id}' /} data-backdrop="{backdrop_image}" data-imdb="{imdb}">
  <li data="{title}"><span>Título</span>{title}</li>
  <li data-original-title="{original_title}"><span>Título original</span>{original_title}</li>
  <li data-duartion="{runtime}"><span>Duración</span>{runtime}</li>
  <li data-year="{year}"><span>Año</span>{year}</li>
  <li data-seasons-count="{seasons}"><span>Temporadas</span>{seasons}</li>
  <li data-episodes-count="{episodes}"><span>Episodios</span>{episodes}</li>
  <li data-release-data="{release_data}"><span>Fecha de lanzamiento</span>{release_data}</li>
  <li data-genres="{genres}"><span>Géneros</span>{genres}</li>
</ul>

<!-- Telegram - BOT

🟣 <strong>Agregados</strong> 🟣
<strong>Serie:</strong> {title}
<strong>Calidad:</strong> HD
<strong>Temporadas:</strong> {seasons}
<strong>Año:</strong> {year}
<strong>Genero:</strong> {genres}.

🟡  Ya disponible en la Web

Redes sociales - https://linktr.ee/blogdepelis.info | Sitio web - SITIO_WEB

-->

{download}

<!-- Agrega código  adicional en la siguiente línea -->`;

// Episode
const episode = `
<div data-post-type="episode" hidden>
<img src="{episode_image}"/>
<p id="tmdb-synopsis">{synopsis}</p>
</div>
<!--more-->

<!-- 

{title} {season}x{episode}
Episode,English,Español,Frances,Portugués,{genres}

-->

<div data-backdrop="{episode_image}" {if.backdrop_player data-player-backdrop="{backdrop_player}" /}
{else.backdrop_player data-player-backdrop="{episode_image}" /}
data-episode-count="{episode}"
data-season-number="{season}"
data-serie-name="{title}"
data-serie-url="{serie_url}">
</div>

<!--

{
		lang: "br",
		name: "Superflix API",
		quality: "HD",
		url: "https://superflixapi.dev/serie/{content}",
		tagVideo: false
},{
		lang: "fr",
		name: "Frembed",
		quality: "HD",
		url: "https://frembed.pro/api/serie.php?id={content}&sa={season}&epi={episode}",
		tagVideo: false
},
-->

<header class="post-header">
  <span class="post-header__title">{title}</span>
  <div class="post-header__meta"><span class="ssn">Temporada {season}</span><span class="num">Episodio {episode}</span></div>
</header>

{download}

{server}

<!-- Agrega código  adicional en la siguiente línea -->`;

// 
window['template'] = {
    movie,
    serie,
    episode
}