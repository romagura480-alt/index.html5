window['template.server'] = `
<!-- Server list -->
<div class="plyer-node" data-selected-lang="lat"></div>
<script>
  const _SV_LINKS = [
    {embed_list}
  ]
</script>
`;

window['template.server:fn'] = function (n) {
	if (n.length == 0) return "";

	const template = window['template.server'];
	let embed="";

	n.forEach(e=>{
		embed+=`{\n
		lang: "${e.lang}",
		name: "${e.name}",
		quality: "${e.quality}",
		url: "${e.url}",
		tagVideo: ${e.video}
		\n},`;
	});

return template.replace(/{embed_list}/g, embed);
}


