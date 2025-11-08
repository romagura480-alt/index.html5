window['template.download'] = `
<!-- Enlaces de descarga -->
<script>
const _DL_LINKS = {
msg: \`<svg class="i i-circle-exclamation" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4m0 4h0"></path></svg> Si los enlaces están caidos, no dudes en reportarlos!\`,
list: [
	{download_list}]}
</script>
`;

/*
      {
    	name: "mega",
      	quality: "1080p",
      	size: "300mb",
     	url: "#url-mega-1"
      }
*/
window['template.download:fn'] = function ( n ) {
	if (n.length == 0) return "";
	
	const template = window['template.download'];
	let dl="";

	n.forEach(link=>{
		dl+="{";
		dl+="\n name: " + `"${link.name}",`;
		dl+="\n quality: " + `"${link.quality}",`;
		dl+="\n size: " + `"${link.size}",`;
		dl+="\n url: " + `"${link.url}"`;
		dl+="\n},";
	});

	return template.replace(/{download_list}/g, dl);

}