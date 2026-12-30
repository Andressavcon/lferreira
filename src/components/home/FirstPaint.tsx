/**
 * Na chegada pelo topo, o navegador pinta a abertura antes de montar as seções
 * de baixo (regra em globals.css). Ao terminar de carregar, tudo volta ao
 * normal. Âncora, recarregar e voltar ficam de fora: dependem da altura real.
 */
const SCRIPT = `(function(){var r=document.documentElement,n=performance.getEntriesByType("navigation")[0];if(location.hash||!n||n.type!=="navigate")return;r.dataset.first="";addEventListener("load",function(){requestAnimationFrame(function(){setTimeout(function(){delete r.dataset.first})})})})()`;

export default function FirstPaint() {
	return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
