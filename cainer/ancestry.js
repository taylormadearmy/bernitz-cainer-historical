function progress(){
 return heading('Historical ancestry · Kanner & Goldman','Documented nineteenth-century roots','This public historical edition omits living relatives. Explore Solomon Kanner, Leah Gross, Harris Goldman, and Dora Goldman in the tree.')+
  '<div class="chips">'+['solk','leahk','harrisg','doragold','abramt'].filter(id=>Object.hasOwn(P,id)).map(id=>href('tree/'+id,esc(P[id].name),'chip')).join('')+'</div>'
}
