// Author: 书童. Fast E.164 normalizer: strip noise, resolve 00/011 prefixes, trunk 0, known calling codes.
const CODES=["998","997","996","995","994","993","992","991","886","880","856","855","852","850","84","82","81","86","91","92","94","95","98","65","66","62","63","60","61","64","55","54","52","51","56","57","58","44","49","33","34","39","31","32","41","43","45","46","47","48","30","36","40","420","421","380","375","372","371","370","353","351","358","7","1","27","20","212","213","216","234","254","971","972","90","966","974","965","968","962","961","964","977","975","976","960","93","880"];
let d="";process.stdin.setEncoding("utf8");process.stdin.on("data",c=>d+=c).on("end",()=>{
let lines=d.split("\n");if(lines.length&&lines[lines.length-1]==="")lines.pop();
let out=[];
for(const raw of lines){let s=raw.trim();if(!s){out.push("");continue}
let plus=s.startsWith("+");let dig=s.replace(/\D/g,"");
// extension strip: trailing x/ext digits already merged; ignore
if(!plus&&dig.startsWith("011")){dig=dig.slice(3);plus=true}
else if(!plus&&dig.startsWith("00")){dig=dig.slice(2);plus=true}
if(plus){out.push("+"+dig);continue}
// no plus: if starts with known code and length plausible, keep; else strip trunk 0 (assume already includes code? ambiguous)
let found=CODES.find(c=>dig.startsWith(c)&&dig.length>=c.length+7&&dig.length<=15);
if(found&&!(dig.startsWith("0"))){out.push("+"+dig);continue}
if(dig.startsWith("0"))dig=dig.slice(1);
out.push("+"+dig)}
process.stdout.write(out.join("\n")+(out.length?"\n":""))});
