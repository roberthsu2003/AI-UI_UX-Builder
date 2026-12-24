/**
 * @schema 2.11
 * @input seats: number(min=0,max=20) = 12
 */
const ratio = Math.max(0, Math.min(20, pencil.input.seats)) / 20;
const bar = {type:"rectangle", x:0, y:0, width:pencil.width, height:20, fill:"#DBEAFE"};
return ratio ? [bar, {...bar, width:ratio*pencil.width, fill:"#2563EB"}] : [bar];
