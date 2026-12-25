/* FITZONE app core (extracted from index.html) */
/* qrcode-generator (c) Kazuhiko Arase, MIT */var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}(function(){return qrcode});
;
(function(){
var $=function(i){return document.getElementById(i)},K="coach:v1",view="h",ses=null,place="g",cm=new Date(),sel=null;
var D=load()||{};
D.p=D.p||null;D.nt=D.nt||[];D.gf=D.gf||[];D.prog=D.prog||{};D.lad=D.lad||{};D.pain=D.pain||{};D.n=D.n||0;D.goals=(D.goals&&D.goals.length)?D.goals:["strength"];D.days=D.days||[6,1,3];D.log=D.log||{};D.un=D.un||[];if(!D.ph&&Object.keys(D.log).length){D.un=D.goals.slice();D.ph={g:D.goals[0],s:Object.keys(D.log).sort()[0]}}D.w=D.w||{};D.bw=D.bw||[];D.up=D.up||{};D.tmp=D.tmp||{};D.pe=D.pe||[];D.ret=D.ret||{};D.pf=D.pf||{};D.fd=D.fd||{};D.bd=D.bd||{};D.ch=D.ch||{a:[],dn:{}};D.ch.a=D.ch.a||[];D.ch.dn=D.ch.dn||{};D.bn=D.bn||[];D.mu=D.mu||{auto:1,vol:.8,shuf:0,links:[]};D.lg=D.lg||{me:{id:Math.random().toString(36).slice(2,8),n:"",e:"💪"},code:"",mem:{}};D.lg.mem=D.lg.mem||{};D.gym=D.gym||null;D.mu.links=D.mu.links||[];if(D.pl)place=D.pl;if(!D.p)view="on";
var LANG=D.lang==="en"?"en":"ar",DICT=window.EN_DICT||{};
var RUNRE=/[\u0600-\u06FF](?:[ \u0600-\u06FF\d.,:;!?()\/×+·—…%\-–،؛؟]*[\u0600-\u06FF][.)!؟?:]*|[.)!؟?:]*)/g,DK=null,tc={};
function gr(r){if(!DK)DK=Object.keys(DICT).sort(function(a,b){return b.length-a.length});var o="",i=0,j,k,hit,A=/[\u0621-\u0652\u0671-\u06D3]/;while(i<r.length){hit=null;if(A.test(r[i])&&(i===0||!A.test(r[i-1]))){for(j=0;j<DK.length;j++){k=DK[j];if(r.substr(i,k.length)===k&&!A.test(r[i+k.length]||"")){hit=k;break}}}if(hit){o+=DICT[hit];i+=hit.length}else{o+=r[i];i++}}return o}
function loadEn(cb){var q=window.__enq;if(window.EN_DICT){DICT=window.EN_DICT;tc={};DK=null;cb&&cb();return}if(q){q.push(cb);return}window.__enq=[cb];var sc=document.createElement("script");sc.src="en.js";sc.onload=function(){DICT=window.EN_DICT;tc={};DK=null;var l=window.__enq;window.__enq=null;l.forEach(function(f){f&&f()})};sc.onerror=function(){window.__enq=null;if(LANG==="en"){LANG="ar";D.lang="ar";save();document.body.style.visibility="";draw()}};document.head.appendChild(sc)}
function tr1(r){if(tc[r]===undefined)tc[r]=DICT[r]!==undefined?DICT[r]:gr(r);return tc[r]}
function T(h){if(LANG!=="en")return h;return h.replace(RUNRE,tr1).replace(/،/g,",").replace(/؟/g,"?").replace(/[›‹◀]/g,function(c){return c==="›"?"‹":c==="‹"?"›":"▶"})}
function applyLang(){var en=LANG==="en",h=document.documentElement,L1=en?{6:"S",0:"S",1:"M",2:"T",3:"W",4:"T",5:"F"}:{6:"س",0:"ح",1:"ن",2:"ث",3:"ر",4:"خ",5:"ج"},k;h.lang=en?"en":"ar";h.dir=en?"ltr":"rtl";document.title=en?"FITZONE: Workout Sessions":"FITZONE: جلسات تدريب";if(typeof DLT!=="undefined")for(k in L1)DLT[k]=L1[k]}
function LGB(){return'<button data-a="lg" aria-label="EN / ع" style="padding:8px 12px;font-weight:700">'+(LANG==="en"?"ع":"EN")+'</button>'}
function vid(id){var e=X[id];if(!e)return"";var q=(DICT[e.n]||e.n)+" exercise proper form";return'<p style="margin:6px 0"><a class="vl" href="https://www.youtube.com/results?search_query='+encodeURIComponent(q)+'" target="_blank" rel="noopener">▶ شاهد طريقة الأداء</a></p>'}
function cbtn(){var on=ses.cxw&&Date.now()-ses.cxw<4000;return'<button data-a="cx" class="big" style="width:100%;margin-top:10px;'+(on?'background:var(--w);color:#fff;border-color:var(--w)':'color:var(--m)')+'">'+(on?'⚠ اضغط تاني لإلغاء الجلسة (من غير تسجيل)':'✕ إلغاء الجلسة')+'</button>'}
function load(){var r=null;try{r=localStorage.getItem(K);return JSON.parse(r)}catch(e){try{if(r)localStorage.setItem(K+":bad",r)}catch(x){}return null}}
var saveErr=0,LDM=null,LV=0,EVK="",BSC={};
function save(){LDM=null;LV++;try{localStorage.setItem(K,JSON.stringify(D));saveErr=0}catch(e){saveErr=1}}
function sesSave(){try{if(ses&&ses.ph&&ses.ph!=="d")localStorage.setItem(K+":ses",JSON.stringify(ses));else localStorage.removeItem(K+":ses")}catch(e){}}
function sesLoad(){try{var r=localStorage.getItem(K+":ses");if(!r)return null;var o=JSON.parse(r);if(!o||!o.steps||!o.steps.length||o.ph==="d")return null;if(Date.now()-(o.t0||0)>12*3600e3)return null;if(o.ph==="r"&&o.end&&Date.now()>o.end){o.ph="w";o.s=(o.s||1)+1;o.end=0;o.tot=0;o.bz=0}return o}catch(e){return null}}
function dk(d){d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
var X={
g_legpress:{n:"ضغط الرجل بالجهاز",m:"الفخذ",w:"جيم",t:["knee"],c:"ضهرك لاصق في المسند، انزل ببطء ومتقفلش الركبة في آخر الحركة."},
g_chest:{n:"ضغط الصدر بالجهاز",m:"الصدر",w:"جيم",t:["shoulder"],c:"كتفك لورا، ادفع ببطء ورجّع في 3 ثواني."},
g_lat:{n:"سحب أمامي بالجهاز",m:"الضهر",w:"جيم",t:["shoulder"],c:"اسحب المقبض لصدرك وشد لوحي الكتف."},
g_row:{n:"سحب جلوس بالكابل",m:"الضهر",w:"جيم",t:[],c:"ضهرك مفرود، اسحب الكوعين لورا."},
g_walk:{n:"مشي على السير",m:"كارديو",w:"جيم",t:[],c:"بسرعة تقدر تتكلم فيها وانت ماشي."},
h_chair:{n:"قعدة وقيام من على كرسي",m:"الفخذ",w:"بيت",t:[],c:"اقعد على الكرسي وقوم من غير ما تسند إيدك."},
h_squat:{n:"سكوات بوزن الجسم",m:"الفخذ",w:"بيت",t:["knee"],c:"رجليك بعرض الكتف والركبة في اتجاه الصوابع."},
h_wall:{n:"ضغط على الحيطة",m:"الصدر",w:"بيت",t:[],c:"جسمك مستقيم، انزل بصدرك ناحية الحيطة وادفع."},
h_knee:{n:"ضغط من على الركب",m:"الصدر",w:"بيت",t:["shoulder"],c:"ابدأ من الركب وجسمك خط مستقيم."},
h_row:{n:"سحب بزجاجتين مياه وانت مايل",m:"الضهر",w:"بيت",t:["back"],c:"ميّل من الحوض وضهرك مفرود واسحب الزجاجتين لجنبك."},
h_bridge:{n:"جسر الحوض",m:"المؤخرة",w:"جيم وبيت",t:[],c:"اضغط بكعبك وارفع حوضك وشد المؤخرة."},
h_bird:{n:"بيرد دوج",m:"البطن والضهر",w:"جيم وبيت",t:[],c:"مدّ دراع ورجل عكس بعض ببطء وضهرك ثابت.",u:"ث"},
h_plank:{n:"بلانك على الركب",m:"البطن",w:"جيم وبيت",t:["shoulder"],c:"جسمك خط مستقيم وماتحبسش نفسك.",u:"ث"},
h_march:{n:"مشي سريع في المكان",m:"كارديو",w:"بيت",t:[],c:"ارفع ركبك براحة وحافظ على نفس منتظم."}
};
var SL0={legs:{g:["g_legpress"],h:["h_chair","h_squat"]},push:{g:["g_chest"],h:["h_wall","h_knee"]},pull:{g:["g_lat","g_row"],h:["h_row"]},glu:{g:["h_bridge"],h:["h_bridge"]},core:{g:["h_bird","h_plank"],h:["h_bird","h_plank"]},cardio:{g:["g_walk"],h:["h_march"]}};
function E(id,n,m,w,t,c,p,u){X[id]={n:n,m:m,w:w,t:t,c:c,p:p};if(u)X[id].u="ث"}
E("g_legcurl","ثني الرجل بالجهاز","الفخذ الخلفي","جيم",[],"اضبط الجهاز واثني بالمقبض ببطء من غير ما ترفع حوضك.","sit");
E("g_legext","فرد الرجل بالجهاز","الفخذ الأمامي","جيم",["knee"],"افرد ببطء وماتقفلش الركبة بقوة، وانزل في 3 ثواني.","sit");
E("g_goblet","سكوات بدمبل قدام الصدر","الفخذ","جيم",["knee"],"امسك الدمبل عند صدرك، انزل لحد ما فخدك يوازي الأرض وضهرك مفرود.","sq");
E("g_pecdeck","فراشة بالجهاز","الصدر","جيم",["shoulder"],"ضم الدراعين قدامك ببطء وكتفك لورا ومرتاح.","sit");
E("g_shpress","ضغط كتف بالجهاز","الكتف","جيم",["shoulder"],"ادفع لفوق من غير ما تقوّس ضهرك وماتشدش كتفك لودنك.","sit");
E("g_dbpress","ضغط دمبل على البنش","الصدر","جيم",["shoulder"],"انزل الدمبلز لمستوى الصدر بتحكم وادفع لفوق، ومع الوزن التقيل خلّي حد جنبك.","sit");
E("g_dbrow","سحب دمبل بدراع واحدة","الضهر","جيم",["back"],"سنّد إيد على البنش وضهرك مفرود، واسحب الدمبل لجنبك.","rw");
E("g_facepull","سحب كابل ناحية الوش","الكتف الخلفي","جيم",["shoulder"],"اسحب الحبل لوشك وكوعك عالي، بوزن خفيف.","sit");
E("g_hipthrust","دفع الحوض بدمبل","المؤخرة","جيم",[],"ضهرك على البنش والدمبل على حوضك، ارفع حوضك وشد المؤخرة.","br");
E("g_bike","عجلة ثابتة","كارديو","جيم",[],"بسرعة تقدر تتكلم فيها، وظبط الكرسي علشان ركبتك ما تتفردش بالكامل.","sit");
E("h_stepup","طلوع على سلمة","الفخذ","بيت",["knee"],"اطلع على سلمة ثابتة بقدم وانزل ببطء، وبدّل الرجلين.","st");
E("h_lunge","اندفاع للخلف","الفخذ","بيت",["knee"],"خطوة لورا وانزل بتحكم والركبة مش بتعدي الصوابع، وبدّل الرجلين.","st");
E("h_incl","ضغط مائل على ترابيزة ثابتة","الصدر","بيت",["shoulder"],"إيديك على حافة ترابيزة ثابتة وجسمك خط مستقيم، انزل وادفع.","pu");
E("h_pushup","ضغط عادي","الصدر","بيت",["shoulder"],"جسمك خط مستقيم وانزل بصدرك لقرب الأرض وادفع.","pu");
E("h_super","سوبرمان","الضهر","بيت",["back"],"نايم على بطنك، ارفع دراعك ورجلك عكس بعض ببطء وثبّت ثانيتين.","br");
E("h_ytw","رفع الدراعين على شكل T","الكتف الخلفي","بيت",["shoulder"],"نايم على بطنك، افتح دراعيك على الجنب وارفعهم وشد لوحي الكتف.","br");
E("h_sbridge","جسر الحوض برجل واحدة","المؤخرة","بيت",[],"ارفع رجل لفوق وارفع حوضك بالرجل التانية وحافظ على الحوض مستوي.","br");
E("h_kick","ركلة خلفية على اليدين والركب","المؤخرة","بيت",["knee"],"على اليدين والركب، ارفع رجل لورا وفوق من غير ما تقوّس ضهرك.","pu");
E("h_dead","ديد باج","البطن","بيت",[],"نايم على ضهرك، نزّل دراع ورجل عكس بعض ببطء وضهرك لازق في الأرض.","br");
E("h_crunch","كرنش بسيط","البطن","بيت",[],"ارفع كتفك بس عن الأرض وماتشدش رقبتك.","br");
E("h_side","بلانك جانبي على الركبة","البطن","بيت",["shoulder"],"على جنبك وكوعك تحت كتفك، ارفع حوضك وثبّت.","pu",1);
E("h_stair","طلوع ونزول سلم","كارديو","بيت",["knee"],"امسك الدرابزين وامشي على السلم بإيقاع منتظم.","st");
var PZ={g_legpress:"sit",g_chest:"sit",g_lat:"sit",g_row:"sit",g_walk:"st",h_chair:"sq",h_squat:"sq",h_wall:"pu",h_knee:"pu",h_row:"rw",h_bridge:"br",h_bird:"pu",h_plank:"pu",h_march:"st"};
Object.keys(PZ).forEach(function(k){X[k].p=PZ[k]});
var SL={legs:{g:[["g_legpress","g_legcurl"],["g_legext","g_goblet"]],h:[["h_chair"],["h_squat","h_stepup"],["h_lunge"]]},
push:{g:[["g_chest","g_pecdeck"],["g_shpress","g_dbpress"]],h:[["h_wall"],["h_knee","h_incl"],["h_pushup"]]},
pull:{g:[["g_lat","g_row"],["g_dbrow","g_facepull"]],h:[["h_row","h_super"],["h_ytw"]]},
glu:{g:[["h_bridge"],["g_hipthrust"]],h:[["h_bridge"],["h_sbridge","h_kick"]]},
core:{g:[["h_dead","h_bird"],["h_plank","h_crunch"],["h_side"]],h:[["h_dead","h_bird"],["h_plank","h_crunch"],["h_side"]]},
cardio:{g:[["g_walk","g_bike"]],h:[["h_march"],["h_stair"]]}};
var PS={sq:"M50 16L46 34L60 38L58 54M50 20L66 24",st:"M50 14L50 34L42 54M50 34L58 54M50 18L40 28M50 18L60 28",pu:"M18 30L70 40L88 46M24 32L24 50",br:"M20 48L52 32L66 34L68 50M20 50L40 50",rw:"M34 18L58 34L56 54M40 24L46 40",sit:"M45 16L45 36L70 38L70 54M45 22L64 24"},HD={sq:[50,10],st:[50,8],pu:[14,26],br:[14,46],rw:[30,14],sit:[45,10]};
var P3={
sq:[[180,0,0,70,100],[150,75,-15,80,100]],
lg:[[180,0,0,0,0,0,0],[175,80,-5,0,0,-10,-75]],
hg:[[180,5,0,0,0],[115,15,-5,0,0]],
lp:[[-135,135,70,-60,-120],[-135,105,105,-60,-120]],
le:[[180,90,0,0,20],[180,90,90,0,20]],
bp:[[-90,120,30,60,180],[-90,120,30,180,180]],
pu:[[-117,63,63,0,0],[-97,83,83,70,-60]],
sp:[[180,0,0,60,180],[180,0,0,158,176]],
rs:[[180,0,0,0,0],[180,0,0,90,90]],
rw:[[125,20,-20,0,0],[125,20,-20,-110,10]],
pd:[[180,10,-30,165,170],[180,10,-30,40,165]],
cu:[[180,0,0,0,0],[180,0,0,15,150]],
tr:[[180,0,0,0,120],[180,0,0,0,10]],
cf:[[180,0,0,0,0],[180,0,0,0,0,null,null,55]],
br:[[-90,120,30,0,0],[-65,85,15,0,0]],
pk:[[-97,85,85,0,-90]],
cr:[[-90,120,30,-150,-60],[-125,120,30,-150,-60]],
tw:[[180,0,0,-150,-150],[180,0,0,40,40]],
wk:[[180,90,0,-40,20,-10,-10],[180,-10,-10,40,-20,90,0]],
sup:[[-90,90,90,-90,-90],[-100,80,80,-100,-100]],
nk:[[180,0,0,120,-150]],
hd:[[180,0,0,0,0]],mp:[[170,90,0,40,-140],[170,90,0,90,90]]};
function poseOf(id,p){var e=X[id]||{},n=(e.n||"")+" "+id,t=function(r){return r.test(n)};
if(t(/رقبة ثابتة/))return"nk";if(t(/هز الكتف/))return"hd";if(t(/(ضغط الصدر|ضغط كتف|فراشة|ضغط صدر).*(بالجهاز|بجهاز)/))return"mp";
if(t(/بلانك|بيرد|جروينرز|ضغط بلس|جسر.*بلانك/))return"pk";
if(t(/ضغط عادي|ضغط مائل|ضغط من على الركب|ضغط على الحيطة|ركلة خلفية|رفع الرجل للجنب|حوض جانبي|كيك/)&&!t(/كيك باك/))return"pu";
if(t(/كيك باك|سحب بالإيدين مع الميلان|سحب دمبل|سحب بار مع|تي بار|بزجاجتين|سحب جلوس|سحب أفقي عكسي|رفع جانبي بدمبل مع الميلان|فتح خلفي/))return"rw";
if(t(/عقلة|سحب أمامي|بولوفر|سحب بدراعات/))return"pd";
if(t(/ضغط الرجل|هاك/))return"lp";
if(t(/فرد الرجل|ثني الرجل|جهاز ضم|إبعاد الفخذين|جهاز إبعاد|رفع بجهاز/))return"le";
if(t(/ديد ليفت|جود مورنينج|أرجحة/))return"hg";
if(t(/اندفاع|بلغاري|طلوع/))return"lg";
if(t(/سكوات|جلسة الحيطة|قعدة|مشية البطة/))return"sq";
if(t(/جسر|دفع الحوض|محارة|ضفدع|رفع الحوض|ثني الرجل بالانزلاق/))return"br";
if(t(/كرنش|ديد باج|رفع الرجلين|رفع الركبتين|هولو|إل سيت/))return"cr";
if(t(/سوبرمان|تمديد الضهر|رفع الدراعين على شكل/))return"sup";
if(t(/لف|قطع الخشب/))return"tw";
if(t(/السمانة|مقدمة القدم/))return"cf";
if(t(/التراي|فرنش|متوازي|دفع التراي/))return"tr";
if(t(/ثني الباي|ثني هامر|ثني تركيز|ثني عكسي|ثني الرسغ|فرد الرسغ|كيرل/))return"cu";
if(t(/ضغط كتف|ضغط بالبار واقف|ضغط دمبل على|ضغط بار|ضغط الصدر|فراشة|فتح دمبل|تجميع|ضغط دمبل/))return/كتف/.test(n)?"sp":"bp";
if(t(/رفع جانبي|رفع أمامي|سحب بار لتحت|سحب كابل ناحية|دوران خارجي/))return"rs";
if(t(/مشي|ركبة|سلم|بيربيز|قفز|عجلة|ركض/))return"wk";
return{sit:"le",sq:"sq",pu:"pu",br:"br",rw:"rw",st:"hd"}[p]||"hd"}
function fgFrame(P,ox,eq){var R=Math.PI/180,v=function(a,l){return[Math.sin(a*R)*l,Math.cos(a*R)*l]},ad=function(a,b){return[a[0]+b[0],a[1]+b[1]]},
hip=[0,0],sho=ad(hip,v(P[0],18)),el=ad(sho,v(P[3],12)),ha=ad(el,v(P[4],12)),kn=ad(hip,v(P[1],17)),an=ad(kn,v(P[2],17)),to=ad(an,v(P[7]==null?90:P[7],6)),hd=ad(sho,v(P[0],9)),k2=null,a2=null;
if(P[5]!=null){k2=ad(hip,v(P[5],17));a2=ad(k2,v(P[6],17))}
var pts=[hip,sho,el,ha,kn,an,to,hd];if(a2)pts.push(a2);
var ys=pts.map(function(q){return q[1]}),my=Math.max.apply(null,ys),mn=Math.min.apply(null,ys)-7,K=Math.min(1,66/(my-mn)),dy=74-my*K,dx=ox+50,T=function(q){return(q[0]*K+dx).toFixed(1)+","+(q[1]*K+dy).toFixed(1)};
var L=function(a,b,w,c){return'<path d="M'+T(a)+'L'+T(b)+'" style="stroke:'+c+';stroke-width:'+w+';stroke-linecap:round;fill:none"/>'},
Q=function(a,b,c,w,col){return'<path d="M'+T(a)+'L'+T(b)+'L'+T(c)+'" style="stroke:'+col+';stroke-width:'+w+';stroke-linecap:round;stroke-linejoin:round;fill:none"/>'};
var o='',b="var(--o)",d="var(--m)";
if(k2)o+=Q(hip,k2,a2,6,d);
o+=L(hip,sho,9,b)+Q(hip,kn,an,7,b)+L(an,to,4,b)+Q(sho,el,ha,5,b);
o+='<circle cx="'+T(hd).split(",")[0]+'" cy="'+T(hd).split(",")[1]+'" r="6.5" style="fill:var(--a)"/>';
if(eq==="db"||eq==="bb"){var c=T(ha).split(",");o+=eq==="bb"?'<path d="M'+(+c[0]-9)+' '+c[1]+'H'+(+c[0]+9)+'" style="stroke:var(--m);stroke-width:2.5"/><circle cx="'+(+c[0]-9)+'" cy="'+c[1]+'" r="4" style="fill:var(--m)"/><circle cx="'+(+c[0]+9)+'" cy="'+c[1]+'" r="4" style="fill:var(--m)"/>':'<rect x="'+(+c[0]-5)+'" y="'+(+c[1]-2.5)+'" width="10" height="5" rx="1.5" style="fill:var(--m)"/>'}
return o}
function fig(p,id){var k=poseOf(id,p),F=P3[k]||P3.hd,n=(X[id]&&X[id].n)||"",eq=/دمبل|زجاجة|كيتل/.test(n)?"db":/بار|سميث/.test(n)?"bb":"",
two=F.length>1,o='<svg viewBox="0 0 200 84" role="img" aria-label="رسم توضيحي للتمرين: بداية ثم نهاية الحركة" style="width:100%;max-width:340px;height:auto;display:block;margin:0 auto;direction:ltr"><path d="M6 76H194" style="stroke:var(--l);stroke-width:2;stroke-linecap:round"/>';
if(/بنش|ضغط (بار|دمبل) على|فراشة|فتح دمبل/.test(n)&&k==="bp"){o+='<rect x="'+(two?10:60)+'" y="62" width="80" height="6" rx="2" style="fill:var(--l)"/>'+(two?'<rect x="110" y="62" width="80" height="6" rx="2" style="fill:var(--l)"/>':'')}
o+='<g style="opacity:'+(two?".5":"1")+'">'+fgFrame(F[0],two?0:50,eq)+'</g>';
if(two)o+='<path d="M92 40h16M102 34l7 6-7 6" style="stroke:var(--a);stroke-width:2.5;fill:none;stroke-linecap:round;stroke-linejoin:round"/>'+fgFrame(F[1],100,eq);
return o+'</svg>'}
function cpw(){return place==="g"?"جيم":place==="c"?"كاليستنكس":"بيت"}
function cpn(){return place==="g"?"الجيم":place==="c"?"الكاليستنكس":"البيت"}
function cpf(){return place==="g"?"في الجيم":place==="c"?"في الكاليستنكس":"في البيت"}
function tierOf(id){var r=0;Object.keys(SL).forEach(function(s){["g","h","c"].forEach(function(p){SL[s][p].forEach(function(T,i){if(T.indexOf(id)>=0)r=i+1})})});return r}
var ORD=["legs","push","pull","glu","core","cardio"],SN={legs:"رجل",push:"صدر",pull:"ضهر",glu:"مؤخرة",core:"بطن",cardio:"كارديو"};
var GL={muscle:{i:"💪",n:"ضخامة عضلية",d:"حجم تمارين أعلى + فائض سعرات بسيط + بروتين عالي"},
strength:{i:"🏋️",n:"قوة عضلية",d:"تمارين أساسية ثقيلة (6 تكرارات) وراحة أطول"},
loss:{i:"🔥",n:"تخسيس",d:"كارديو + عجز سعرات معتدل"},
end:{i:"🏃",n:"قوة تحمل",d:"كارديو أطول وراحة قصيرة"},
fail:{i:"⚡",n:"تقنية الفشل العضلي",d:"آخر مجموعة في تمرين أو اتنين لحد ما متقدرش تكمّل بشكل سليم، وبتشتغل جوه الضخامة العضلية."}};
var CP={"muscle,strength":1,"loss,muscle":1,"fail,muscle":1,"loss,strength":1,"end,loss":1,"fail,loss":1};
function okP(a,b){return!!CP[[a,b].sort().join(",")]}
var gpd=30,gpEnd=0;
function gpAct(){return null}
function gpN(a){return a.map(function(x){return GL[x]?GL[x].n:x}).join(" + ")}
function gpLeft(g){return Math.round((new Date(g.e+"T12:00:00")-new Date(dk()+"T12:00:00"))/864e5)+1}
function gpSync(){var g=gpAct();if(!g)return;var ed=D.p&&D.p.risk&&D.p.risk.indexOf("ed")>=0;g.g=g.g.filter(function(x){return GL[x]&&!(ed&&x==="loss")});if(!g.g.length){D.gp=null;save();return}if(D.goals.join()!==g.g.join()){D.goals=g.g.slice();save()}}
var T1=["strength","loss"],prArm=0;
function phNeed(){return Math.max(6,Math.ceil(D.days.length*4*.75))}
function phSt(){var p=D.ph;if(!p)return null;var d=Math.floor((new Date(dk()+"T12:00:00")-new Date(p.s+"T12:00:00"))/864e5)+1,n=0,need=phNeed();Object.keys(D.log).forEach(function(k){if(k>=p.s&&D.log[k]&&D.log[k].g&&D.log[k].g.indexOf(p.g)>=0)n++});return{d:d,n:n,need:need,ok:d>=30&&n>=need,left:d<30,more:n<need}}
function unlockFor(g){return T1.indexOf(g)>=0?["strength","loss","muscle","end"]:g==="muscle"?["fail"]:[]}
function phChk(){var p=D.ph,s=phSt();if(!p||p.done||!s||!s.ok)return;p.done=dk();D.un=D.un||[];unlockFor(p.g).forEach(function(x){if(D.un.indexOf(x)<0)D.un.push(x)});save()}
function lockWhy(k){return k==="fail"?"بتتفتح بعد ما تخلّص شهر ضخامة عضلية، وبتشتغل معاها بس.":"بتتفتح بعد ما تخلّص شهر كامل من قوة عضلية أو تخسيس."}
function gLock(k){var P=D.ph,un=(D.un||[]).indexOf(k)>=0,T=T1.indexOf(k)>=0;
if(P&&!P.done){if(k===P.g)return"";if(!un)return T?"بتتفتح بعد ما تخلّص شهر هدفك الحالي.":lockWhy(k);if(k==="fail")return P.g==="muscle"?"":"تقنية الفشل بتشتغل مع الضخامة العضلية بس.";return okP(k,P.g)?"":"مش متوافق مع هدف مرحلتك الحالية."}
return(T||un)?"":lockWhy(k)}
function phCard(h){var P=D.ph,s=phSt(),b=h?'<button class="p" data-a="og" style="margin-top:8px">'+(!P?"اختار هدفك الأول":P.done?"اختار مرحلتك الجاية":"")+'</button>':'';
if(!P)return'<div class="c" style="margin:0 0 10px"><h2>🎯 ابدأ بهدف واحد</h2><p class="m">اختار قوة عضلية أو تخسيس. بعد ما تكمّل شهر كامل منه وتلتزم بجلساته، بتتفتح أهداف جديدة: ضخامة عضلية وقوة تحمل، وبعدها تقنية الفشل العضلي.</p>'+b+'</div>';
if(P.done)return'<div class="c" style="margin:0 0 10px"><h2>✅ خلّصت مرحلة '+GL[P.g].n+'</h2><p class="m">اتفتحت أهداف جديدة. اختار مرحلتك الجاية من الأهداف تحت.</p>'+b+'</div>';
var d=Math.min(s.d,30),n=Math.min(s.n,s.need),pc=Math.round(Math.min(d/30,n/s.need)*100),m=s.left&&s.more?"كمّل الشهر وعدد الجلسات المطلوب علشان تفتح أهداف جديدة.":s.more?"عدّى الشهر، فاضل بس الجلسات المطلوبة.":"جلساتك كفاية، فاضل بس إن الشهر يخلص.";
return'<div class="c" style="margin:0 0 10px"><h2>🎯 مرحلتك: '+GL[P.g].n+(D.goals.length>1?' + '+GL[D.goals[1]].n:'')+'</h2><p class="m">اليوم رقم <b>'+d+'</b> / 30 · الجلسات المنجزة <b>'+n+'</b> / '+s.need+'</p><div class="bar"><i style="width:'+pc+'%"></i></div><p class="m">'+m+'</p>'+'<button data-a="prs" style="font-size:.85rem;margin-top:6px">'+(Date.now()-prArm<4000?"اضغط تاني للتأكيد":"🎯 إعادة تحديد الهدف (بيصفّر الشهر)")+'</button>'+'</div>'}
function gpHome(){return phCard(1)}
function goalsUI(gm){var P=D.ph,o='<h2 class="sec">1) '+(!P?"ابدأ بهدفك الأول":P.done?"اختار مرحلتك الجاية":"أهدافك")+'</h2>'+(gm?'<div class="warn">'+gm+'</div>':'');
["strength","loss","muscle","end","fail"].forEach(function(k){if(k==="loss"&&D.p&&D.p.risk.indexOf("ed")>=0)return;
var on=P?has(k):false,lk=gLock(k);
o+='<button class="gb'+(on?" on":"")+(lk?" dis":"")+'" data-a="tg" data-x="'+k+'" aria-pressed="'+on+'"><span style="font-size:1.6rem">'+(lk?"🔒":GL[k].i)+'</span><span><b>'+GL[k].n+'</b>'+(on&&P&&P.g===k?' <span class="chip or">مرحلتك</span>':on?' <span class="chip">مع المرحلة</span>':'')+'<br><span class="m">'+GL[k].d+'</span>'+(lk?'<br><span class="m" style="color:var(--w)">'+lk+'</span>':'')+'</span></button>'});
return o}
function gpCard(){var g=gpAct();
if(g)return'<div class="c" style="margin:0 0 10px"><h2>🔒 الهدف مثبّت</h2><p class="m">'+gpN(g.g)+' · لحد '+g.e+' (باقي '+gpLeft(g)+' يوم). الأهداف اللي تحت مقفولة لحد ما الفترة تنتهي.</p><button data-a="ge" style="font-size:.8rem">إنهاء مبكر (للضرورة)</button></div>';
return'<div class="c" style="margin:0 0 10px"><h2>🎯 ثبّت هدف الفترة</h2><p class="m">اختار الأهداف تحت، وبعدين المدة. بعد التثبيت مش هتقدر تغيّرها لحد ما الفترة تنتهي.</p><div class="g g2">'+[[7,"أسبوع"],[14,"أسبوعين"],[30,"شهر"],[90,"3 شهور"]].map(function(q){return'<button data-a="gd" data-x="'+q[0]+'" class="'+(gpd===q[0]?"on":"")+'">'+q[1]+'</button>'}).join("")+'</div><button class="p big" data-a="gl">ثبّت '+gpN(D.goals)+' لمدة '+gpd+' يوم</button></div>'}
function goalFix(g){var o=[];(g||[]).forEach(function(x){if(!GL[x]||o.indexOf(x)>=0)return;if(o.length<2&&o.every(function(y){return okP(x,y)}))o.push(x)});if(!o.length)o=["muscle"];return o}
var SG={muscle:["legs","push","pull","glu","core"],strength:["legs","push","pull","core"],loss:["legs","push","pull","glu","cardio"],end:["legs","push","core","cardio"],fail:["legs","push","pull","glu","core"]};
var TP={muscle:"ضخامة: وزّع البروتين على 3-4 وجبات، وبعد التمرين وجبة فيها بروتين وكارب (زبادي مع موزة، أو فراخ مع رز).",
strength:"قوة: كارب قبل التمرين بساعة أو ساعتين (رز، مكرونة، عيش بلدي) علشان الأوزان التقيلة، ونوم كفاية.",
loss:"تخسيس: نص الطبق خضار، وقلل الزيت والسكر والمشروبات الغازية، وكمّل بالمشي.",
end:"تحمل: كارب كفاية قبل الكارديو (نص رغيف بلدي أو موزة) ومياه بالتدريج.",
fail:"فشل عضلي: كارب وبروتين قبل التمرين، وراحة 48 ساعة قبل ما تشغّل نفس العضلة تاني."};
var AR={knee:"الركبة",back:"الضهر",shoulder:"الكتف",wrist:"الرسغ",elbow:"الكوع",neck:"الرقبة",hip:"الحوض والورك",ankle:"الكاحل"};
var XT=0;function xt(){if(XT)return;XT=1;var R={wrist:function(n,m){return m==="الساعد"||/الرسغ|ضغط عادي|ضغط مائل|ضغط من على الركب|ضغط بلس|على اليدين|بيربيز|جروينرز|القيام|متوازي|ثني التراي على كرسي|عقلة|شنطتين|بلانك|بيرد دوج|فرنش|ثني عكسي/.test(n)},elbow:function(n,m){return m==="التراي"||m==="الباي"||/عقلة|متوازي|بقبضة عكسية|ثني التراي على كرسي|ضغط عادي|بلانك مع القيام/.test(n)},neck:function(n,m){return m==="الترابيس"||m==="الرقبة"||/ورا الرقبة|الرقبة|تحت الذقن|هز الكتف|سكوات بالبار|سكوات أمامي|ضغط كتف بالبار واقف|كرنش/.test(n)},hip:function(n,m){return/سومو|بلغاري|اندفاع|الضفدع|إبعاد|ضم الفخذين|محارة|جروينرز|سكوات|ديد ليفت|طلوع|ركبة عالية|رفع الركبة|مشية البطة|جود مورنينج|ضغط الرجل|هاك/.test(n)},ankle:function(n,m){return m==="السمانة"||/قفز|بيربيز|طلوع|اندفاع|مشية البطة|مشي جانبي|ركلة|رفع مقدمة القدم|سلم|ركبة عالية|رفع الركبة/.test(n)}};Object.keys(X).forEach(function(id){var e=X[id];e.t=e.t||[];Object.keys(R).forEach(function(a){if(e.t.indexOf(a)<0&&R[a](e.n||"",e.m||""))e.t.push(a)})})}
var DAYS=[[6,"السبت"],[0,"الأحد"],[1,"الاتنين"],[2,"التلات"],[3,"الأربع"],[4,"الخميس"],[5,"الجمعة"]];
var MN=["يناير","فبراير","مارس","إبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
function has(g){return D.goals.indexOf(g)>=0}
function lite(){return!has("muscle")&&!has("strength")&&!has("fail")}
function inj(){return((D.p&&D.p.inj)||[]).concat(Object.keys(D.tmp))}
function okEx(id){return!X[id].t.some(function(t){return inj().indexOf(t)>=0})}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function nrm(t){return String(t).replace(/[\u064B-\u065F]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").toLowerCase()}
var ISO={biceps:1,triceps:1,forearm:1,calf:1,adduct:1,traps:1};
function failOK(id){var e=X[id],p=pr(id);if(e.u||D.pf[id]||!p)return false;if(ISO[p]||p==="abs"||p==="obl")return true;return/بالجهاز|بالكابل|كابل|فتح|رفع جانبي|رفع أمامي|ثني الرجل|فرد/.test(e.n)}
function failRest(id){return!(D.fd&&D.fd[id]&&D.fd[id]>addDays(dk(),-2))}
function setFl(st){if(!has("fail")||st.hv||st.rt||!failOK(st.id)||!failRest(st.id))return;if(ses.steps.filter(function(x){return x.fl&&x!==st}).length<2)st.fl=1}
function wtCard(){var ids=LD.filter(function(id){return D.w[id]&&D.w[id].length>=2}).sort(function(a,b){var x=D.w[a],y=D.w[b];return x[x.length-1].d<y[y.length-1].d?1:-1}).slice(0,3);if(!ids.length)return"";
var o='<div class="c"><h2>تطور الأوزان</h2>';ids.forEach(function(id){var a=D.w[id],f=a[0].kg,l=a[a.length-1].kg;o+='<div style="margin-bottom:6px"><b>'+X[id].n+'</b> <span class="chip or">'+l+' كجم</span><span class="chip bl">'+(l-f>=0?"+":"")+(l-f)+' كجم</span>'+spark(a.slice(-10).map(function(x){return x.kg}),"var(--a)")+'</div>'});return o+'</div>'}
function vVol(){var d=new Date(),s0=dk(new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+1)%7)),c={};
Object.keys(D.log).forEach(function(k){if(k<s0)return;var x=D.log[k].x;if(!x)return;Object.keys(x).forEach(function(id){var p=X[id]&&pr(id);if(p)c[p]=(c[p]||0)+x[id]})});
var o='<div class="c"><h2>مجموعات الأسبوع لكل عضلة</h2><p class="m">الأسبوع بيبدأ السبت. المعتاد للبناء من 10 لـ 20 مجموعة في الأسبوع للعضلة (للمبتدئ 10 كفاية، وفوق 20 غالبًا بتزيد الإرهاق من غير فايدة. رقم تقديري يحتاج مراجعة مدرب). بتتحسب المجموعات الأساسية بس.</p>';
Object.keys(RG).forEach(function(r){var n=c[r]||0;o+='<div style="margin:6px 0"><div style="display:flex;justify-content:space-between"><span>'+RG[r].n+'</span><b><bdi dir="ltr">'+n+' / 10'+(n>20?' ⚠ كتير':'')+'</bdi></b></div><div class="bar"><i style="width:'+Math.min(100,n*10)+'%"></i></div></div>'});return o+'</div>'}
var WU={upf:"لفّ الكتفين وافتح الصدر وحرّك الكوع والرسغ حوالي 5 دقايق.",upb:"لفّ الكتفين وشد لوحي الكتف وحرّك الكوع والرسغ حوالي 5 دقايق.",lof:"حرّك الحوض والركبتين والكاحل وامشي مشي سريع حوالي 5 دقايق.",lob:"حرّك الحوض ومدّد الفخذ الخلفي برفق وسخّن المؤخرة حوالي 5 دقايق.",full:"حرّك المفاصل كلها وامشي مشي خفيف حوالي 5 دقايق."};
var pkNT=1;
function RGN2(id){var p=pr(id),m=X[id].m;if(!p)return[];if(p==="abs"||p==="obl")return["UF","LF"];if(p==="delts")return[m==="الكتف الخلفي"?"UB":"UF"];if(p==="chest"||p==="biceps"||p==="forearm")return["UF"];if(p==="traps"||p==="lats"||p==="triceps")return["UB"];if(p==="quad"||p==="adduct")return["LF"];return["LB"]}
function inR(id,r){return!r||RGN2(id).indexOf(r)>=0}
function pat(id){if(id.indexOf("u_")===0)return rtL("تمريني","My exercise");var p=pr(id),m=X[id].m;if(!p)return"كارديو";if(p==="chest"||p==="triceps")return"دفع";if(p==="delts")return m==="الكتف الخلفي"?"سحب":"دفع";if(p==="lats"||p==="biceps"||p==="traps"||p==="forearm")return"سحب";if(p==="quad"||p==="ham"||p==="glutes"||p==="adduct"||p==="calf")return"رجل";return"جذع"}
function regNames(id){var M={UF:"علوي أمامي",UB:"علوي خلفي",LF:"سفلي أمامي",LB:"سفلي خلفي"};return RGN2(id).map(function(r){return M[r]})}
function lastDoneMap(){var m={};Object.keys(D.log).sort().forEach(function(k){var x=D.log[k].x||{};Object.keys(x).forEach(function(id){m[id]=k})});return m}
function pick(slot,pl,rg,used){var T=SL[slot][pl].map(function(g){return g.filter(function(id){return inR(id,rg)})}).filter(function(g){return g.length}),i,k,j,g,r,o=[],s,M;pkNT=T.length;if(!T.length)return null;s=Math.min(D.lad[pl+slot+(rg||"")]||0,T.length-1);M=LDM||(LDM=lastDoneMap());
for(i=0;i<T.length;i++){k=(s+i)%T.length;g=T[k];r=(Math.floor(D.n/3)+k)%g.length;var gg=[];for(j=0;j<g.length;j++)gg.push([g[(r+j)%g.length],j]);
gg.sort(function(a,b){var x=M[a[0]]||"",y=M[b[0]]||"";return x<y?-1:x>y?1:a[1]-b[1]});gg.forEach(function(q){o.push(q[0])})}
for(i=0;i<o.length;i++)if(okEx(o[i])&&(used||[]).indexOf(o[i])<0)return o[i];return null}
function slotsG(){var u={};D.goals.forEach(function(g){SG[g].forEach(function(s){u[s]=1})});return ORD.filter(function(s){return u[s]})}
function hvSlot(s){return has("strength")&&(s==="legs"||s==="push"||s==="pull")}
function cdur(){return Math.max(has("end")?900:0,has("loss")?720:0)}
function rmMonth(){try{return +new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{month:"numeric"}).format(new Date())}catch(e){return 0}}
function rmMode(){var r=D.rm||{};return r.mode||(r.on?"on":"auto")}
function rmOn(){var m=rmMode();return m==="on"||(m==="auto"&&rmMonth()===9)}
function rmFast(){return rmOn()&&D.rm&&D.rm.t==="pre"}
function rmSoon(){var m=rmMonth();return m===8||m===9}
var CITY=[["القاهرة","Cairo",30.044,31.236],["الإسكندرية","Alexandria",31.2,29.919],["المنصورة","Mansoura",31.041,31.378],["طنطا","Tanta",30.787,31.0],["بورسعيد","Port Said",31.265,32.302],["السويس","Suez",29.967,32.55],["الإسماعيلية","Ismailia",30.604,32.272],["الفيوم","Fayoum",29.31,30.842],["المنيا","Minya",28.11,30.75],["أسيوط","Asyut",27.181,31.184],["سوهاج","Sohag",26.557,31.695],["الأقصر","Luxor",25.687,32.64],["أسوان","Aswan",24.089,32.9],["الغردقة","Hurghada",27.258,33.812]];
// Egyptian General Authority of Survey angles: Fajr 19.5, Isha 17.5; Asr shadow factor 1
function prTimes(date,lat,lng){var R=Math.PI/180,base=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()),n=base/864e5-10957.5+.5-lng/360,
g=(357.529+.98560028*n)*R,q=280.459+.98564736*n,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-.00000036*n)*R,ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/R,
dec=Math.asin(Math.sin(e)*Math.sin(L)),eqt=((q-ra)%360+540)%360-180,noon=12-lng/15-eqt/15;
function ha(alt){return Math.acos((Math.sin(alt*R)-Math.sin(lat*R)*Math.sin(dec))/(Math.cos(lat*R)*Math.cos(dec)))/R/15}
var asr=Math.atan(1/(1+Math.tan(Math.abs(lat*R-dec))))/R,at=function(h){return new Date(base+Math.round(h*60)*6e4)};
return{fajr:at(noon-ha(-19.5)),dhuhr:at(noon),asr:at(noon+ha(asr)),maghrib:at(noon+ha(-.833)),isha:at(noon+ha(-17.5))}}
function rmCard(){
var L=rtL,r=D.rm||{},t=r.t||"post",md=rmMode(),on=rmOn(),n=nutr(),row='<div style="display:flex;gap:8px;flex-wrap:wrap">',B=function(a,x,l,sel){return'<button data-a="'+a+'" data-x="'+x+'" class="'+(sel?"p":"")+'" aria-pressed="'+!!sel+'">'+l+'</button>'};
var c=CITY[r.city]||CITY[0],geo=r.geo,P=prTimes(new Date(),geo?geo[0]:c[2],geo?geo[1]:c[3]),f=function(d){return d.toLocaleTimeString(LANG==="en"?"en-US":"ar-EG",{hour:"numeric",minute:"2-digit"})};
var o='<div class="c"><h2 style="margin-top:0">🌙 '+L("رمضان ومواقيت الصلاة","Ramadan and prayer times")+'</h2>'+row+B("rmm","auto",L("تلقائي","Automatic"),md==="auto")+B("rmm","on",L("شغّال","On"),md==="on")+B("rmm","off",L("مقفول","Off"),md==="off")+'</div>';
o+='<p class="m">'+(md==="auto"?L("بيشتغل لوحده في شهر رمضان حسب تقويم أم القرى، وممكن يفرق يوم عن الرؤية في مصر.","Turns on by itself in Ramadan (Umm al-Qura calendar), which can differ by a day from Egypt's moon sighting."):on?L("وضع رمضان شغّال.","Ramadan mode is on."):L("وضع رمضان مقفول.","Ramadan mode is off."))+'</p>';
o+='<label class="m">'+L("المدينة","City")+' <select id="rmc" style="padding:8px;border-radius:10px;background:var(--soft);color:var(--t)">'+(geo?'<option value="g" selected>'+L("موقعي","My location")+'</option>':'')+CITY.map(function(x,i){return'<option value="'+i+'"'+(!geo&&(r.city||0)===i?" selected":"")+'>'+L(x[0],x[1])+'</option>'}).join("")+'</select></label> '+B("rmg",0,L("استخدم موقعي","Use my location"))+'<p id="rmgm" class="m" role="status"></p>';
o+='<div id="prt" style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;text-align:center">'+[["fajr","الفجر","Fajr"],["dhuhr","الظهر","Dhuhr"],["asr","العصر","Asr"],["maghrib","المغرب","Maghrib"],["isha","العشاء","Isha"]].map(function(x){return'<div><span class="m">'+L(x[1],x[2])+'</span><br><b>'+f(P[x[0]])+'</b></div>'}).join("")+'</div><p class="m">'+L("مواقيت محسوبة بطريقة الهيئة المصرية العامة للمساحة، وبتوقيت جهازك. راجعها على الأذان.","Calculated with the Egyptian General Authority of Survey method, in your device's time zone. Check them against the adhan.")+'</p>';
if(!on)return o+'</div>';
var at=function(d,m){return f(new Date(d.getTime()+m*6e4))};
o+='<p>'+L("هتتمرن إمتى؟","When will you train?")+'</p>'+row+[["pre",L("قبل الفطار","Before iftar")],["post",L("بعد الفطار","After iftar")],["suh",L("قبل السحور","Before suhoor")]].map(function(x){return B("rmt",x[0],x[1],t===x[0])}).join("")+'</div>';
o+='<p>'+(t==="pre"?L("ابدأ حوالي ","Start around ")+at(P.maghrib,-75)+L(". الجلسة أخف: مجموعة أقل، راحة أطول، ومن غير فشل عضلي.",". Lighter session: one set less, longer rest, no failure sets."):t==="post"?L("ابدأ بين ","Start between ")+at(P.maghrib,90)+L(" و"," and ")+at(P.maghrib,120)+L(". الدراسات بتقول إن التمرين بعد الفطار أحسن للقوة، والاتنين آمنين."," — studies suggest training after iftar is better for strength; both are safe.")+".":L("خلّص تمرينك حوالي ","Finish around ")+at(P.fajr,-90)+L(" علشان تلحق السحور."," to leave time for suhoor."))+'</p>';
if(n){o+='<p><b>'+L("وجباتك","Your meals")+'</b><br>'+mealPlan(n).M.map(function(m){return m.t+": "+Math.round(m.k)+L(" كالوري"," kcal")}).join("<br>")+'<br>'+L("المية: حوالي ","Water: about ")+n.water+L(" لتر، من المغرب للفجر"," L, from sunset to dawn")+'</p>'}
return o+'<div class="warn">'+L("لو عندك سكر أو ضغط أو مرض مزمن أو بتاخد دوا، أو حامل، اسأل دكتورك قبل ما تصوم وتتمرن. لو حسيت بدوخة أو رعشة أو زغللة وإنت صايم، وقّف التمرين وافطر واطلب مساعدة.","If you have diabetes, blood pressure or a chronic condition, take medication or are pregnant, ask your doctor before fasting and training. If you feel dizzy, shaky or your vision blurs while fasting, stop, break your fast and get help.")+'</div></div>'}
function rmBind(){var s=$("rmc");if(s)s.onchange=function(){if(s.value==="g")return;D.rm=D.rm||{t:"post"};D.rm.city=+s.value;delete D.rm.geo;save();draw()}}
var rtE=null,rtDel=-1;
function rtL(a,e){return LANG==="en"?e:a}
function rtName(){var i=$("rtn");if(i&&rtE)rtE.n=i.value}
function rtCard(){
var L=rtL,B=function(a,x,t,c){return'<button data-a="'+a+'" data-x="'+x+'" class="'+(c||"")+'">'+t+'</button>'},row='<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0">',o='<div class="c"><h2 style="margin-top:0">📋 '+L("روتيناتي","My routines")+'</h2>';
if(!rtE){(D.rts||[]).forEach(function(r,i){o+=row+'<b style="flex:1">'+esc(r.n)+'</b>'+B("rtgo",i,L("ابدأ","Start"),"p")+B("rted",i,L("تعديل","Edit"))+B("rtrm",i,rtDel===i?L("أكّد المسح","Confirm"):L("مسح","Delete"))+'</div>'});
return o+B("rted",-1,L("اعمل روتين جديد","New routine"),"big")+'</div>'}
var skip={};Object.keys(SL.cardio||{}).forEach(function(p){SL.cardio[p].forEach(function(t){[].concat(t).forEach(function(id){skip[id]=1})})});
o+='<input id="rtn" maxlength="30" value="'+esc(rtE.n)+'" placeholder="'+L("اسم الروتين","Routine name")+'" style="width:100%;padding:10px;border-radius:12px;border:1px solid var(--l);background:var(--soft);color:var(--t)">';
rtE.ex.forEach(function(x,i){var linked=i>0&&rtE.ex[i-1].ss;o+='<div style="border-top:1px solid var(--l);margin-top:10px;padding-top:6px"><b>'+X[x.id].n+'</b>'+(linked?' <span class="chip or">'+L("سوبر ست مع اللي قبله","Superset with previous")+'</span>':'')+row+L("مجموعات","Sets")+B("rts",i+":-1","−")+x.sets+B("rts",i+":1","+")+L("تكرارات","Reps")+B("rtr",i+":-1","−")+x.reps+B("rtr",i+":1","+")+'</div>'+row+(!linked&&i<rtE.ex.length-1?B("rtss",i,x.ss?L("فك السوبر ست","Unlink superset"):L("سوبر ست مع اللي بعده","Superset with next"),x.ss?"p":""):"")+B("rtx",i,L("شيل","Remove"))+'</div></div>'});
o+=row+'<select id="rts" style="flex:1;min-width:0;padding:10px;border-radius:12px;background:var(--soft);color:var(--t)">'+Object.keys(X).filter(function(id){return!skip[id]&&okEx(id)}).map(function(id){return'<option value="'+id+'">'+X[id].n+' ('+X[id].w+')</option>'}).join("")+'</select>'+B("rtadd",0,L("ضيف","Add"))+'</div>';
o+='<details><summary>'+L("تمرين مش موجود؟ ضيفه","Missing exercise? Add it")+'</summary><input id="mxn" maxlength="40" placeholder="'+L("اسم التمرين","Exercise name")+'" style="width:100%;padding:10px;margin:8px 0;border-radius:12px;border:1px solid var(--l);background:var(--soft);color:var(--t)"><label style="display:block;margin-bottom:8px"><input id="mxk" type="checkbox"> '+L("بيتعمل بأوزان","Uses weights")+'</label>'+B("rtxnew",0,L("ضيف التمرين","Add exercise"))+'</details>';
return o+row+B("rtsave",0,L("احفظ الروتين","Save routine"),"p")+B("rtno",0,L("إلغاء","Cancel"))+'</div></div>'}
function rtSteps(r){var st=[{k:"t",n:"تسخين",sec:300,c:WU.full}],cut=rmFast()||rdLow()?1:0,ex=r.ex.filter(function(x){return X[x.id]&&okEx(x.id)});
function one(x,sets){return{k:"e",id:x.id,slot:"rt",rg:null,lk:"rt"+x.id,gs:D.goals.slice(),sets:sets,reps:x.reps,rest:rmFast()?120:90}}
for(var i=0;i<ex.length;i++){var a=ex[i],b=ex[i+1],n=Math.max(1,a.sets-cut);
if(a.ss&&b){for(var j=1;j<=n;j++){[a,b].forEach(function(x,k){var s=one(x,1);s.ss=rtL("سوبر ست: جولة ","Superset: round ")+j+"/"+n+" ("+(k+1)+"/2)";st.push(s)});st.push({k:"t",n:rtL("راحة السوبر ست","Superset rest"),sec:rmFast()?120:90,c:rtL("ارتاح قبل الجولة الجاية.","Rest before the next round.")})}i++}else st.push(one(a,n))}
if(st.length>1)st.push({k:"t",n:"تهدئة وإطالة",sec:180,c:"تنفس عميق وإطالة خفيفة للعضلات اللي اشتغلت."});
return st}
function rdNow(){return D.rd&&D.rd.d===dk()?D.rd:{}}
function rdLow(){var r=rdNow();return r.s===0||r.f===2}
function rdCard(){
var L=rtL,r=rdNow(),row=function(k,q,opts){return'<p class="m">'+q+'</p><div style="display:flex;gap:8px;flex-wrap:wrap">'+opts.map(function(t,i){return'<button data-a="rd" data-x="'+k+':'+i+'" class="'+(r[k]===i?"p":"")+'" aria-pressed="'+(r[k]===i)+'">'+t+'</button>'}).join("")+'</div>'};
var o='<div class="c"><h2 style="margin-top:0">🔋 '+L("جاهزيتك النهارده","Today's readiness")+'</h2>'+row("s",L("نمت إزاي؟","How did you sleep?"),[L("وحش","Badly"),L("متوسط","OK"),L("كويس","Well")])+row("f",L("مرهق قد إيه؟","How tired are you?"),[L("قليل","Little"),L("متوسط","Medium"),L("جامد","Very")]);
if(r.s!==undefined&&r.f!==undefined||rdLow())o+='<p><b>'+(rdLow()?L("خد تمرين أخف النهارده: مجموعة أقل وراحة أطول ومن غير فشل عضلي.","Go lighter today: one set less, longer rest, no failure sets."):L("تمام، اتمرن حسب الخطة.","Good to train as planned."))+'</b></p>';
return o+'<p class="m">'+L("لو تعبان من مرض أو عندك سخونية، ريّح النهارده.","If you are ill or have a fever, rest today.")+'</p></div>'}
function build(){
var bl=slots(),st=[{k:"t",n:"تسخين",sec:300,c:WU[effTy]||WU.full}],used=[],S=function(b){return b[0]!=="cardio"&&b[0]!=="core"},few=bl.filter(S).length<=2,dd=dl();
bl.forEach(function(b){var sl=b[0],rg=b[1]||null,id=pick(sl,place,rg,used),nt=pkNT,gs;if(!id)return;used.push(id);
gs=D.goals.filter(function(g){return SG[g].indexOf(sl)>=0});
if(sl==="cardio"){st.push({k:"t",n:X[id].n,sec:cdur(),c:X[id].c,id:id,gs:gs});return}
var hv=hvSlot(sl);
st.push({k:"e",id:id,slot:sl,rg:rg,lk:place+sl+(rg||""),nt:nt,gs:gs,hv:hv,sets:Math.max(1,(hv?3:((has("muscle")||has("fail"))?3:2))+(few?1:0)-(dd?1:0)),reps:X[id].u?20:((D.prog[id+(hv?"H":"")]||{}).r||(hv?6:10)),rest:hv?120:(lite()?45:60)})});
st.push({k:"t",n:"تهدئة وإطالة",sec:180,c:"تنفس عميق وإطالة خفيفة للعضلات اللي اشتغلت."});
st.forEach(function(s){if(s.k==="e"&&X[s.id].t.some(function(a){return D.ret[a]>0})){s.rt=1;if(s.hv)s.sets=Math.max(1,s.sets-1);else if(!X[s.id].u)s.reps=Math.max(6,s.reps-2)}});
var fe=st.filter(function(s){return s.k==="e"});if(fe.length)fe[0].wu=1;
if(has("fail")){var el=fe.filter(function(s){return!s.rt&&!s.hv&&failOK(s.id)&&failRest(s.id)});el.slice(-2).forEach(function(s){s.fl=1})}
if(rmFast()||rdLow())st.forEach(function(s){if(s.k==="e"){s.sets=Math.max(1,s.sets-1);s.rest+=30;delete s.fl}else if(s.id)s.sec=Math.round(s.sec/2)});
var pl=0;st.forEach(function(s){pl+=s.k==="t"?s.sec:s.sets*(45+s.rest)});
return{steps:st,plan:pl,ty:effTy}}
function nutr(){var p=D.p;if(!p||p.age<18||p.risk.some(function(r){return r!=="recent"}))return null;
var bmi=p.w/Math.pow(p.h/100,2),L=has("loss")&&bmi>=18.5,G=has("muscle")||has("strength")||has("fail"),f,pr,mode;
if(L&&G){f=.9;pr=2;mode="تخسيس مع بناء: عجز بسيط"}else if(L){f=.8;pr=1.6;mode="عجز معتدل"}else if(G){f=has("muscle")?1.1:1.05;pr=1.8;mode="فائض بسيط للبناء"}else{f=1;pr=1.4;mode="تثبيت للتحمل"}
var bmr=10*p.w+6.25*p.h-5*p.age+(p.sex==="m"?5:-161),tdee=bmr*parseFloat(p.act),fl=p.sex==="m"?1500:1200,t=f<1?Math.max(fl,tdee*f):tdee*f;
if(f<1)t=Math.max(t,tdee-p.w*11);var ad=bwAdj(L,G,p.w);if(ad){t=t+ad.k;if(f<1)t=Math.min(tdee,Math.max(fl,t,tdee-p.w*11));else t=Math.min(tdee*1.2,t)}
var h2=Math.pow(p.h/100,2),rw=bmi>=30?25*h2+(p.w-25*h2)*.5:p.w,prot=Math.round(Math.min(rw*pr,t*.35/4)),fat=Math.round(t*.27/9),carb=(t-prot*4-fat*9)/4;
if(carb<100){fat=Math.round(t*.22/9);carb=(t-prot*4-fat*9)/4}
if(carb<100){prot=Math.max(Math.round(rw*1.4),Math.round((t-fat*9-400)/4));carb=(t-prot*4-fat*9)/4}
return{kcal:Math.round(t/10)*10,prot:prot,fat:fat,carb:Math.max(0,Math.round(carb)),mode:mode,d:(t-tdee)*7/7700,low:has("loss")&&bmi<18.5,adj:ad,rec:L&&G,water:Math.round(p.w*.033*10)/10}}
function bwAdj(L,G,w){var b=D.bw.filter(function(x){return x.d>=addDays(dk(),-42)});if(b.length<3)return null;var a=b[0],z=b[b.length-1],days=(new Date(z.d+"T12:00:00")-new Date(a.d+"T12:00:00"))/864e5;if(days<14)return null;var wk=(z.kg-a.kg)/days*7,pc=wk/w*100,k=0,m="";
if(L&&!G){if(wk>-.1){k=-100;m="وزنك ثابت تقريبًا من أسبوعين أو أكتر، فقللنا السعرات 100 بس."}else if(pc<-1){k=150;m="وزنك بينزل أسرع من اللازم، فزوّدنا السعرات 150 علشان تحافظ على العضل."}}
else if(L&&G){if(pc<-1){k=150;m="وزنك بينزل أسرع من اللازم، فزوّدنا السعرات 150 علشان تحافظ على العضل."}}
else if(G){if(wk<.05){k=100;m="وزنك ثابت رغم هدف البناء، فزوّدنا السعرات 100 بس."}else if(pc>.5){k=-100;m="وزنك بيزيد أسرع من المناسب للبناء، فقللنا السعرات 100."}}
return k?{k:k,m:m}:null}
function nutExtra(n){var o='<div class="c"><h2>ملاحظات مهمة</h2>';if(n.adj)o+='<p>⚖️ '+n.adj.m+' (التعديل مبني على سجل وزنك، وبيتحسب من الأساس كل مرة فمش بيتراكم).</p>';o+='<p>💧 الماء: حوالي '+n.water+' لتر في اليوم كأساس، وزوّد نص لتر لـ 1 لتر في يوم التمرين أو في الجو الحر.</p>';if(n.rec)o+='<p>🔁 تخسيس مع بناء في نفس الوقت بيمشي أحسن مع المبتدئ أو اللي عنده دهون زيادة. لو بتتمرن بقالك سنين، الأفضل مرحلة تخسيس ثم مرحلة بناء منفصلة.</p>';o+='<p class="m">اختياري: الكرياتين مونوهيدرات (حوالي 3 جم يوميًا) من أكتر المكملات اللي عليها أدلة وأمان لصحة البالغين الأصحاء، بس مش جزء من الخطة، ولازم تسأل دكتورك الأول، وماينفعش مع أي مشكلة في الكلى.</p></div>';return o}
function planLines(){var L=[],q=slots().map(function(b){return b[0]}),s=q.filter(function(x,i){return q.indexOf(x)===i});
L.push("التمارين: "+s.map(function(x){return SN[x]}).join(" + "));
if(has("strength"))L.push("الأساسية (رجل/صدر/ضهر): 3 مجموعات × 6 تكرارات، راحة دقيقتين");
L.push((has("strength")?"باقي التمارين: ":"كل التمارين: ")+((has("muscle")||has("fail"))?3:2)+" مجموعات × 10 تكرارات، راحة "+(lite()?45:60)+" ثانية");
if(has("fail"))L.push("الفشل العضلي: آخر مجموعة في تمرين أو اتنين (عزل/أجهزة) لحد ما متقدرش تكمّل بشكل سليم، وبنتأكد إنك وصلت له");
if(s.indexOf("cardio")>=0)L.push("كارديو "+Math.round(cdur()/60)+" دقيقة في آخر الجلسة");
var n=nutr();if(n)L.push("التغذية: حوالي "+n.kcal+" سعر و"+n.prot+" جم بروتين ("+n.mode+") — إرشادي، يحتاج مراجعة مختص");
return L}
var LD=["g_legpress","g_chest","g_lat","g_row","g_legcurl","g_legext","g_goblet","g_pecdeck","g_shpress","g_dbpress","g_dbrow","g_facepull","g_hipthrust"];
function ldb(id){return LD.indexOf(id)>=0}
function lastW(id){var a=D.w[id];return a&&a.length?a[a.length-1]:null}
function incKg(id){var l=lastW(id),b=l?l.kg:((ses&&ses.kg)||0);return Math.min(5,Math.max(1,Math.round(b*.05*2)/2))}
function sugKg(id){var l=lastW(id);return l?Math.max(0,l.kg+(D.up[id]||0)):0}
function spark(v,col){if(v.length<2)return'<p class="m">سجّل مرتين على الأقل علشان يظهر الرسم.</p>';var mn=Math.min.apply(null,v),mx=Math.max.apply(null,v),r=mx-mn||1,pts=v.map(function(x,i){return Math.round(i*190/(v.length-1)+5)+","+Math.round(45-(x-mn)/r*38)});return'<svg viewBox="0 0 200 50" style="width:100%;height:70px;direction:ltr"><polyline points="'+pts.join(" ")+'" style="fill:none;stroke:'+col+';stroke-width:2.5;stroke-linejoin:round"/>'+pts.map(function(p){var q=p.split(",");return'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3" style="fill:'+col+'"/>'}).join("")+'</svg>'}
function wbox(st){if(!ldb(st.id))return"";var l=lastW(st.id),u=D.up[st.id]||0;return'<div class="wb"><div class="m" style="text-align:center">'+(l?'آخر مرة: '+l.kg+' كجم × '+l.r+(u>0?' — جرّب تزوّد النهارده':u<0?' — جرّب تخفف شوية':''):'أول مرة: ابدأ بوزن خفيف تقدر تعمله '+(st.reps+2)+' مرة بسهولة')+'</div><div class="wr"><button data-a="kg" data-x="-2.5">−</button><input id="kg" type="number" inputmode="decimal" step="0.5" value="'+(ses.kg||"")+'" placeholder="كجم"><button data-a="kg" data-x="2.5">+</button></div></div>'}
function wuRamp(st){if(!(ses.s===1&&st.wu&&(ldb(st.id)||st.hv)))return"";var kg=+ses.kg||0,r=function(f){return Math.max(0,Math.round(kg*f*2)/2)};if(st.hv&&ldb(st.id))return'<p class="m" style="text-align:center">🔥 إحماء تدريجي قبل أول مجموعة تقيلة (مش بيتحسب من المجموعات): '+(kg>0?r(.5)+" كجم × 8، وبعدها "+r(.7)+" كجم × 5، وبعدها "+r(.85)+" كجم × 3":"50% من وزن التمرين × 8، وبعدها 70% × 5، وبعدها 85% × 3")+'. ارتاح حوالي 60 ثانية بينهم.</p>';return'<p class="m" style="text-align:center">🔥 '+(ldb(st.id)?"ابدأ بمجموعة إحماء خفيفة: 8 تكرارات بنص الوزن تقريبًا (مش بتتحسب من المجموعات).":"ابدأ بمجموعة إحماء سهلة: نص التكرارات بمستوى أخف (مش بتتحسب من المجموعات).")+'</p>'}
var orm=null;
var MSK=[["waist","الوسط","Waist"],["chest","الصدر","Chest"],["arm","الدراع","Arm"],["thigh","الفخذ","Thigh"]];
function e1(kg,r){return Math.round((r>1?kg*(1+r/30):kg)*2)/2}
var pgDel=0;
function pgDB(mode,fn,done){var fail=function(){var m=$("pgm");if(m)m.textContent=rtL("المتصفح ما قدرش يحفظ أو يقرأ الصور.","The browser couldn't save or read photos.")};try{var q=indexedDB.open("coach-photos",1);q.onupgradeneeded=function(){q.result.createObjectStore("p",{keyPath:"id"})};q.onerror=fail;q.onsuccess=function(){var db=q.result,tx=db.transaction("p",mode),r=fn(tx.objectStore("p"));tx.oncomplete=function(){done&&done(r.result);db.close()};tx.onerror=tx.onabort=function(){fail();db.close()}}}catch(e){fail()}}
function pgCard(){var L=rtL;return'<div class="c"><h2>'+L("صور التقدم","Progress photos")+'</h2><p class="m">'+L("الصور بتتحفظ على جهازك بس، ومش داخلة في النسخة الاحتياطية.","Photos stay on this device only and are not part of the backup.")+'</p><label class="m">'+L("ضيف صورة","Add a photo")+'</label><input id="pgf" type="file" accept="image/*" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;border:0;opacity:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap"><button class="p big" onclick="document.getElementById(&quot;pgf&quot;).click()">اختار صورة</button><p id="pgm" class="m" role="status"></p><div id="pgl" class="pgl">'+Array((D.pgn||0)+1).join('<figure aria-hidden="true"><span class="ph"></span><figcaption class="m">&nbsp;</figcaption><button disabled>&nbsp;</button></figure>')+'</div></div>'}
function pgDraw(){var box=$("pgl"),f=$("pgf");if(!box||!f)return;
f.onchange=function(){var file=f.files[0];if(!file)return;var u=URL.createObjectURL(file),im=new Image();im.onload=function(){var s=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);pgDB("readwrite",function(st){return st.put({id:Date.now(),d:dk(),img:c.toDataURL("image/jpeg",.8)})},draw)};im.onerror=function(){URL.revokeObjectURL(u);$("pgm").textContent=rtL("الملف ده مش صورة مقروءة.","That file isn't a readable image.")};im.src=u};
pgDB("readonly",function(st){return st.getAll()},function(a){if((D.pgn||0)!==a.length){D.pgn=a.length;save()}box.textContent="";a.forEach(function(p){var d=document.createElement("figure");d.innerHTML='<img width="300" height="400" decoding="async" src="'+p.img+'" alt="'+p.d+'"><figcaption class="m">'+p.d+'</figcaption>';var b=document.createElement("button");b.textContent=pgDel===p.id?rtL("أكّد المسح","Confirm"):rtL("مسح","Delete");b.onclick=function(){if(pgDel!==p.id){pgDel=p.id;draw()}else{pgDel=0;pgDB("readwrite",function(st){return st.delete(p.id)},draw)}};d.appendChild(b);box.appendChild(d)})})}
function msCards(){
var L=rtL,inp=function(id,p){return'<input id="'+id+'" type="number" inputmode="decimal" min="0" step="0.5" placeholder="'+p+'" style="width:100%;min-width:0;padding:10px;border-radius:12px;border:1px solid var(--l);background:var(--soft);color:var(--t)">'},grid='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0">';
var o='<div class="c"><h2>'+L("قياسات الجسم","Body measurements")+' ('+uLs()+')'+ '</h2>'+grid+MSK.map(function(k){return inp("ms_"+k[0],L(k[1],k[2])+" ("+uLs()+")")}).join("")+'</div><button class="p big" data-a="mssave">'+L("سجّل القياسات","Save measurements")+'</button>';
MSK.forEach(function(k){var v=(D.ms||[]).filter(function(x){return x[k[0]]});if(!v.length)return;var f=v[0][k[0]],l=v[v.length-1][k[0]],d=uL(l-f);o+='<p><b>'+L(k[1],k[2])+'</b>: '+uL(l)+' '+uLs()+(v.length>1?' <span class="m">('+L("التغيير ","change ")+'<bdi dir="ltr">'+(d>0?"+":"")+d+'</bdi>)</span>':'')+'</p>'});
o+='</div><div class="c"><h2>'+L("أقصى وزن لتكرار واحد (1RM)","One-rep max (1RM)")+'</h2>'+grid+inp("ormw",L("الوزن","Weight")+" ("+uWs()+")")+inp("ormr",L("التكرارات (1 لـ12)","Reps (1 to 12)"))+'</div><button class="big" data-a="ormc">'+L("احسب","Calculate")+'</button>';
if(orm!==null)o+='<p><b>'+(orm?L("تقديرك: ","Estimate: ")+uW(orm)+" "+uWs():L("اكتب وزن أكبر من صفر وتكرارات من 1 لـ12.","Enter a weight above zero and 1 to 12 reps."))+'</b></p>';
LD.forEach(function(id){var a=(D.w[id]||[]).filter(function(x){return x.kg>0&&x.r>=1&&x.r<=12});if(a.length)o+='<p>'+X[id].n+': <b>'+uW(Math.max.apply(null,a.map(function(x){return e1(x.kg,x.r)})))+" "+uWs()+'</b></p>'});
return o+'<p class="m">'+L("رقم تقديري بمعادلة Epley. ماتجربش أقصى وزن من غير حد يساعدك.","An estimate using the Epley formula. Don't attempt a max lift without a spotter.")+'</p></div>'}
var wipeArm=0;
function tst(m){var e=$("tst");if(!e){e=document.createElement("div");e.id="tst";e.setAttribute("role","status");document.body.appendChild(e)}e.textContent=m;e.className="on";clearTimeout(tst._t);tst._t=setTimeout(function(){e.className=""},2800)}
function impU(){return D.u==="i"}
function uW(v){return impU()?Math.round(v*2.20462*10)/10:Math.round(v*10)/10}
function uWs(){return impU()?"رطل":"كجم"}
function uKg(v){return impU()?Math.round(v/2.20462*10)/10:v}
function uL(v){return impU()?Math.round(v/2.54*10)/10:Math.round(v*10)/10}
function uLs(){return impU()?"بوصة":"سم"}
function uCm(v){return impU()?Math.round(v*2.54*10)/10:v}
function vProg(){
var o='<div class="c"><h2>وزن الجسم</h2><div class="wr"><input id="bwi" type="number" inputmode="decimal" step="0.1" placeholder="وزنك النهارده ('+uWs()+')"><button class="p" data-a="bw">سجّل</button></div>',b=D.bw.slice(-12);
if(b.length){var f=b[0].kg,l=b[b.length-1].kg;o+='<p class="m">الوزن الحالي '+uW(l)+' '+uWs()+(b.length>1?' · التغيير '+(uW(l-f)>0?"+":"")+uW(l-f)+' '+uWs():'')+'</p>'+spark(b.map(function(x){return x.kg}),"var(--a)")}
else o+='<p class="m">سجّل وزنك مرة في الأسبوع في نفس الوقت، والتغذية هتتظبط عليه.</p>';
o+='</div>'+msCards()+pgCard()+'<div class="c"><h2>الأحمال (أجهزة الجيم)</h2>';
var any=0;LD.forEach(function(id){var a=D.w[id];if(!a||!a.length)return;any=1;var f=a[0].kg,l=a[a.length-1].kg;o+='<div style="margin-bottom:8px"><b>'+X[id].n+'</b> <span class="chip or">'+uW(l)+' '+uWs()+' × '+a[a.length-1].r+'</span>'+(a.length>1?'<span class="chip bl">'+(l-f>=0?"+":"")+uW(l-f)+' '+uWs()+' من أول مرة</span>':'')+spark(a.slice(-12).map(function(x){return x.kg}),"var(--o)")+'</div>'});
if(!any)o+='<p class="m">هتظهر هنا بعد ما تسجل الوزن في تمارين الجيم.</p>';
o+='</div><div class="c"><h2>جلسات آخر 8 أسابيع</h2><div class="wk">';
var d=new Date(),off=(d.getDay()+1)%7,cs=[],mx=1;
for(var i=7;i>=0;i--){var s=new Date(d.getFullYear(),d.getMonth(),d.getDate()-off-7*i),e=new Date(s.getFullYear(),s.getMonth(),s.getDate()+7),ks=dk(s),ke=dk(e),n=Object.keys(D.log).filter(function(k){return k>=ks&&k<ke}).length;cs.push(n);if(n>mx)mx=n}
cs.forEach(function(n){o+='<div><i style="height:'+Math.round(n/mx*70)+'px"></i><span>'+n+'</span></div>'});
return o+'</div><p class="m">الأحدث على اليمين، وآخر عمود هو الأسبوع الحالي.</p></div>'}
var dayOv=null,recWarn=0;
var TY={full:{n:"جسم كامل",d:"كل المجموعات الأساسية"},upf:{n:"علوي أمامي",d:"صدر وكتف أمامي وباي وبطن"},upb:{n:"علوي خلفي",d:"ضهر وترابيس وكتف خلفي وتراي"},lof:{n:"سفلي أمامي",d:"فخذ أمامي وداخلي وبطن"},lob:{n:"سفلي خلفي",d:"مؤخرة وفخذ خلفي وسمانة وأسفل الضهر"}};
var TYL={up:{n:"علوي"},lo:{n:"سفلي"},push:{n:"دفع"},pull:{n:"سحب"},leg:{n:"رجل"}};
var TB={full:[["legs"],["push"],["pull"],["glu"],["core"]],upf:[["push","UF"],["push","UF"],["push","UF"],["pull","UF"],["core","UF"]],upb:[["pull","UB"],["pull","UB"],["pull","UB"],["push","UB"],["push","UB"]],lof:[["legs","LF"],["legs","LF"],["legs","LF"],["legs","LF"],["core","LF"]],lob:[["glu","LB"],["glu","LB"],["legs","LB"],["legs","LB"],["pull","LB"],["core","LB"]]},effTy="full";
function cyc(){var n=D.days.length;return n>=5?["upf","upb","lof","lob","full"]:n===4?["upf","upb","lof","lob"]:["full"]}
function dtype(){var c=cyc();return c[D.n%c.length]}
function ysKeys(){var y=D.log[dk(new Date(Date.now()-864e5))];return(y&&y.s)||[]}
function cf(b,ys){return ys.some(function(k){var p=String(k).split(":");return p[0]===b[0]&&(!b[1]||!p[1]||p[1]===b[1])})}
function slots(){var g=slotsG(),t=dtype(),ys=ysKeys(),S=function(b){return b[0]!=="cardio"&&b[0]!=="core"},mk=function(ty){return TB[ty].filter(function(b){return g.indexOf(b[0])>=0})},a=mk(t),ty=t;
if(a.filter(S).length<2&&t!=="full"){a=mk("full");ty="full"}
if(g.indexOf("cardio")>=0)a=a.concat([["cardio"]]);
var f=a.filter(function(b){return!S(b)||!cf(b,ys)});recWarn=0;if(f.some(S))a=f;else if(ys.length)recWarn=1;
effTy=ty;return a}
function wsk(){var d=new Date();return dk(new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+1)%7))}
function dl(){var n=D.lw===wsk()?(D.wkc||0):(D.wkc||0)+1;return n>=5&&n%5===0}
function wkPlan(){var c=cyc(),i=D.n,o=[],d=new Date(),nm=["الأحد","الاتنين","التلات","الأربع","الخميس","الجمعة","السبت"];
for(var k=0;k<7;k++){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+k);if(D.days.indexOf(x.getDay())>=0&&!(k===0&&D.log[dk(x)])){o.push((k?nm[x.getDay()]:"النهارده")+": "+TY[c[i%c.length]].n);i++}}
return o.join(" · ")||"مفيش أيام تمرين محددة"}
function addDays(k,n){var d=new Date(k+"T12:00:00");d.setDate(d.getDate()+n);return dk(d)}
function injCard(){var ks=Object.keys(D.tmp).concat((D.p.inj||[]).filter(function(a){return!D.tmp[a]}));if(!ks.length)return"";
var o='<div class="c"><h2>إصابات وآلام</h2>';
ks.forEach(function(a){var x=D.tmp[a]||{},due=x.u&&x.u<=dk();o+='<div style="margin:8px 0"><b>'+AR[a]+'</b> '+(!x.u?'<span class="chip">إصابة من بياناتك</span>':due?'<span class="chip or">لازم نتأكد منها</span>':'<span class="chip bl">بنتجنبها لحد '+x.u+'</span>')+(x.n>=2?'<p class="warn">الألم مستمر أو متكرر: الأفضل تستشير دكتور أو أخصائي علاج طبيعي.</p>':'')+'<div class="g g2" style="margin-top:6px"><button data-a="ok" data-x="'+a+'">الألم راح ✓</button>'+(due?'<button data-a="still" data-x="'+a+'">لسه موجود</button>':'')+'</div></div>'});
return o+'<p class="m">لما تضغط "الألم راح" التمارين بترجع بشكل تدريجي في جلستين. لو الألم حاد أو متكرر استشر دكتور قبل ما ترجع.</p></div>'}
var armed=0,wl=null;
function wake(on){try{if(on&&navigator.wakeLock){navigator.wakeLock.request("screen").then(function(l){wl=l}).catch(function(){})}else if(wl){wl.release();wl=null}}catch(e){}}
document.addEventListener("visibilitychange",function(){if(!document.hidden&&ses&&ses.ph!=="d")wake(true)});
function bkNudge(){var n=Object.keys(D.log).length;if(n<5)return"";if(D.bk&&(new Date(dk()+"T12:00:00")-new Date(D.bk+"T12:00:00"))/864e5<21)return"";return'<div class="warn">مرّ وقت من آخر نسخة احتياطية. بياناتك على الجهاز بس، فصدّر نسخة دلوقتي. <button data-a="go" data-x="u" style="margin-top:6px">افتح النسخ الاحتياطي</button></div>'}
function bkCard(){return'<div class="c"><h2>نسخة احتياطية</h2><p class="m">بياناتك محفوظة في المتصفح بس، ولو اتمسح هتضيع. صدّر نسخة واحفظها في ملاحظاتك أو ابعتها لنفسك، وبعدين الصقها هنا علشان ترجّعها (أو تنقلها لجهاز تاني).</p><textarea id="bk" rows="5" style="width:100%;direction:ltr;background:var(--bg);border:1px solid var(--l);border-radius:12px;padding:8px;color:var(--t);font-size:.8rem" placeholder="الصق النسخة الاحتياطية هنا"></textarea><div class="g g2" style="margin-top:8px"><button data-a="exp">تصدير ونسخ</button><button id="imp" data-a="imp">استيراد</button></div><p class="m" id="bkm"></p></div>'}
function fsum(){if(!ses||!ses.fres)return null;var t=0,k=0;Object.keys(ses.fres).forEach(function(i){t++;if(ses.fres[i].ok)k++});return t?{t:t,k:k}:null}
function mmss(s){s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
function beep(){try{var a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator();o.connect(a.destination);o.frequency.value=880;o.start();setTimeout(function(){o.stop();a.close()},350);navigator.vibrate&&navigator.vibrate(200)}catch(e){}}
function wk(){var d=new Date(),s=dk(new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+1)%7));return Object.keys(D.log).filter(function(k){return k>=s}).length}
var bs="fu",msel=null,xsel=null,sall=false,lf="all";
E("g_curl","ثني الباي بدمبل","الباي","جيم",[],"واقف ودراعك جنب جسمك، اثني الكوع لحد الكتف من غير ما تتأرجح بجسمك، وانزل ببطء.","st");
E("g_pushdown","دفع التراي بالكابل","التراي","جيم",[],"كوعك ثابت جنب جسمك، ادفع الحبل لتحت لحد ما دراعك يتفرد وارجع ببطء.","st");
E("g_lateral","رفع جانبي بدمبل","الكتف","جيم",["shoulder"],"بدمبل خفيف، ارفع دراعك للجنب لحد مستوى الكتف من غير ما ترفع كتفك لودنك.","st");
E("g_shrug","هز الكتف بدمبل","الترابيس","جيم",[],"امسك دمبل في كل إيد وارفع كتفك لفوق وانزل ببطء من غير ما تلف كتفك.","st");
E("g_calf","رفع السمانة واقف","السمانة","جيم",[],"قف على أطراف صوابعك وارفع كعبك لفوق وانزل ببطء، وامسك في جهاز للتوازن.","st");
E("g_hyper","تمديد الضهر على الكرسي الروماني","أسفل الضهر","جيم",["back"],"انزل بجذعك بتحكم وارفع لحد ما جسمك يبقى خط مستقيم من غير ما تقوّس ضهرك زيادة.","br");
E("g_wrist","ثني الرسغ بدمبل","الساعد","جيم",[],"سنّد ساعدك على البنش وحرّك الرسغ لفوق وتحت بوزن خفيف.","sit");
E("g_adduct","جهاز ضم الفخذين","الفخذ الداخلي","جيم",["knee"],"اجلس وضهرك لاصق، ضم رجليك ببطء وارجع من غير ما ترزع الوزن.","sit");
E("g_chop","قطع الخشب بالكابل","الجانب","جيم",["back"],"لف جذعك من الجنب بالكابل وحافظ على الحوض ثابت وبوزن خفيف.","st");
E("h_dip","ثني التراي على كرسي","التراي","بيت",["shoulder"],"إيديك على حافة كرسي ثابت، انزل بكوعك لورا وادفع لفوق، وركبك مثنية للتسهيل.","pu");
E("h_hcurl","ثني الباي بزجاجة مياه","الباي","بيت",[],"امسك زجاجة في كل إيد، اثني الكوع لفوق وانزل ببطء من غير تأرجح.","st");
E("h_hcalf","رفع السمانة على سلمة","السمانة","بيت",[],"قف على حافة سلمة وامسك الدرابزين، ارفع كعبك وانزل ببطء.","st");
E("h_twist","لف الجذع جلوس","الجانب","بيت",["back"],"اقعد وركبك مثنية وامسك زجاجة، لف جذعك يمين وشمال ببطء وضهرك مفرود.","sit");
E("h_bicycle","كرنش دراجة","الجانب","بيت",[],"نايم على ضهرك، قرّب كوعك من الركبة العكسية بالتبادل وببطء.","br");
E("h_hshrug","هز الكتف بزجاجتين","الترابيس","بيت",[],"امسك زجاجة في كل إيد وارفع كتفك لودنك وانزل ببطء.","st");
E("h_hwrist","ثني الرسغ بزجاجة","الساعد","بيت",[],"سنّد ساعدك على فخدك أو ترابيزة وحرّك الرسغ لفوق وتحت بزجاجة خفيفة.","sit");
E("h_slide","ثني الرجل بالانزلاق","الفخذ الخلفي","بيت",[],"نايم على ضهرك وكعبك على فوطة على أرضية ملساء، ارفع حوضك وسحّب كعبك ناحيتك وفرده ببطء.","br");
E("h_sumo","سكوات واسع","الفخذ الداخلي","بيت",["knee"],"رجليك أوسع من الكتف وصوابعك للخارج شوية، انزل بتحكم والركبة في اتجاه الصوابع.","sq");
SL.pull.g[1].push("g_curl","g_shrug");SL.push.g[1].push("g_lateral","g_pushdown");SL.legs.g[1].push("g_calf","g_adduct");SL.core.g[2].push("g_chop");SL.core.g[1].push("g_hyper");
SL.pull.h[1].push("h_hcurl","h_hshrug");SL.push.h[2].push("h_dip");SL.legs.h[2].push("h_hcalf","h_sumo");SL.glu.h[1].push("h_slide");SL.core.h[2].push("h_twist");SL.core.h[1].push("h_bicycle");
LD.push("g_curl","g_pushdown","g_lateral","g_shrug","g_calf","g_adduct","g_chop");
var FR=["delts","chest","biceps","forearm","abs","obl","quad","adduct","calf"],BK=["traps","delts","triceps","forearm","lats","lowback","glutes","ham","calf"];
var RG={traps:{n:"الترابيس",s:"ترابيس",en:"Trapezius",f:"بترفع الكتف وبتشد لوحي الكتف لورا.",r:"بتشتغل في حركات السحب ورفع الكتف."},
delts:{n:"الكتف",s:"كتف",en:"Deltoids",f:"بترفع الدراع وبتحركها في كل الاتجاهات.",r:"بتشتغل في الدفع لفوق وفي الرفع الجانبي."},
chest:{n:"الصدر",s:"صدر",en:"Pectoralis",f:"بتدفع الدراع لقدام وبتضم الدراعين ناحية منتصف الجسم.",r:"بتشتغل في حركات الدفع زي الضغط."},
biceps:{n:"الباي (الدراع الأمامي)",s:"باي",en:"Biceps",f:"بتثني الكوع وبتلف الساعد لفوق.",r:"بتشتغل في السحب وثني الكوع."},
triceps:{n:"التراي (الدراع الخلفي)",s:"تراي",en:"Triceps",f:"بتفرد الكوع.",r:"بتشتغل في كل حركات الدفع."},
forearm:{n:"الساعد",s:"ساعد",en:"Forearm",f:"بتحرك الرسغ والصوابع وبتقوّي القبضة.",r:"بتمسك الأدوات في أغلب تمارين السحب."},
abs:{n:"عضلات البطن",s:"بطن",en:"Abs",f:"بتثني الجذع وبتثبّت الوسط.",r:"بتحمي الضهر وبتثبّت الجسم في أغلب التمارين."},
obl:{n:"الجانب (الأوبليك)",s:"جانب",en:"Obliques",f:"بتلف الجذع وبتثنيه للجنب.",r:"بتثبّت الجذع في حركات اللف والتوازن."},
lats:{n:"الضهر العريض (اللاتس)",s:"لاتس",en:"Lats",f:"بتسحب الدراع لتحت ولورا ناحية الجسم.",r:"أساسية في حركات السحب لتحت وللجنب."},
lowback:{n:"أسفل الضهر",s:"ضهر سفلي",en:"Lower back",f:"بتفرد العمود الفقري وبتثبّته.",r:"بتحمي الضهر وبتثبّت الجسم في الرفع."},
glutes:{n:"المؤخرة",s:"مؤخرة",en:"Glutes",f:"بتفرد الحوض والفخذ وبتثبّت الحوض.",r:"أساسية في القيام والطلوع وجسر الحوض."},
quad:{n:"الفخذ الأمامي",s:"فخذ",en:"Quadriceps",f:"بتفرد الركبة.",r:"أساسية في السكوات والقعدة والقيام."},
adduct:{n:"الفخذ الداخلي",s:"داخلي",en:"Adductors",f:"بتضم الرجلين ناحية بعض.",r:"بتثبّت الفخذ في السكوات الواسعة والمشي."},
ham:{n:"الفخذ الخلفي",s:"خلفي",en:"Hamstrings",f:"بتثني الركبة وبتساعد في فرد الحوض.",r:"بتشتغل في جسر الحوض وثني الرجل."},
calf:{n:"السمانة",s:"سمانة",en:"Calves",f:"بترفع الكعب وبتساعد في المشي.",r:"بتشتغل في المشي والطلوع."}};
var SY={chest:["delts","triceps"],delts:["triceps","traps"],traps:["delts"],lats:["biceps","traps","forearm"],lowback:["glutes","ham"],biceps:["forearm"],triceps:["chest","delts"],abs:["obl"],obl:["abs"],glutes:["ham","lowback"],quad:["glutes","adduct"],ham:["glutes","calf"],adduct:["quad","glutes"]};
var EM={};"g_legpress quad glutes,ham;g_chest chest delts,triceps;g_lat lats biceps,forearm;g_row lats traps,biceps;h_chair quad glutes;h_squat quad glutes,ham;h_wall chest delts,triceps;h_knee chest triceps,delts;h_row lats biceps,traps;h_bridge glutes ham,lowback;h_bird abs lowback,glutes;h_plank abs obl,delts;g_legcurl ham calf;g_legext quad -;g_goblet quad glutes,adduct;g_pecdeck chest delts;g_shpress delts triceps,traps;g_dbpress chest triceps,delts;g_dbrow lats biceps,traps;g_facepull delts traps;g_hipthrust glutes ham;h_stepup quad glutes,calf;h_lunge quad glutes,ham;h_incl chest triceps,delts;h_pushup chest triceps,delts;h_super lowback glutes,traps;h_ytw delts traps;h_sbridge glutes ham;h_kick glutes ham,lowback;h_dead abs obl;h_crunch abs -;h_side obl abs,delts;g_curl biceps forearm;g_pushdown triceps forearm;g_lateral delts traps;g_shrug traps forearm;g_calf calf -;g_hyper lowback glutes,ham;g_wrist forearm -;g_adduct adduct -;g_chop obl abs;h_dip triceps chest,delts;h_hcurl biceps forearm;h_hcalf calf -;h_twist obl abs;h_bicycle obl abs;h_hshrug traps forearm;h_hwrist forearm -;h_slide ham glutes,calf;h_sumo adduct quad,glutes".split(";").forEach(function(t){t=t.split(" ");EM[t[0]]=[t[1],t[2]&&t[2]!=="-"?t[2].split(","):[]]});
E("g_bbbench","ضغط بار على البنش","الصدر","جيم",["shoulder"],"انزل بالبار لمنتصف صدرك بتحكم وادفع لفوق، وخلّي معاك حد يأمّن عليك.","sit");
E("g_inclinedb","ضغط دمبل على بنش مائل","الصدر","جيم",["shoulder"],"البنش مائل شوية، انزل بالدمبلز لجنب صدرك العلوي وادفع لفوق من غير ما تخبطهم.","sit");
E("g_crossover","تجميع بالكابل (كروس أوفر)","الصدر","جيم",["shoulder"],"كوعك مثني شوية، ضم إيديك قدام صدرك ببطء ورجّع بتحكم.","st");
E("g_inclinebb","ضغط بار على بنش مائل","الصدر","جيم",["shoulder"],"انزل بالبار لأعلى صدرك بتحكم وادفع لفوق، وخلّي معاك حد يأمّن عليك.","sit");
E("g_dbfly","فتح دمبل على البنش","الصدر","جيم",["shoulder"],"بدمبل خفيف وكوعك مثني شوية، افتح دراعيك لمستوى الصدر وضمهم من غير ما تفرد الكوع.","sit");
E("g_inclinedbfly","فتح دمبل على بنش مائل","الصدر","جيم",["shoulder"],"بدمبل خفيف وكوعك مثني، افتح دراعيك لحد مستوى الصدر وضمهم لفوق ببطء.","sit");
E("g_decbb","ضغط بار على بنش منحدر","الصدر","جيم",["shoulder"],"اتأكد إن جسمك مثبت كويس على البنش، انزل بالبار لأسفل الصدر وادفع، وخلّي معاك حد يأمّن عليك.","sit");
E("g_decdb","ضغط دمبل على بنش منحدر","الصدر","جيم",["shoulder"],"اتأكد إن جسمك مثبت على البنش، انزل بالدمبلز لجنب الصدر بتحكم وادفع لفوق.","sit");
E("g_dbshpress","ضغط كتف بدمبل جلوس","الكتف","جيم",["shoulder"],"ضهرك لاصق في المسند، ادفع الدمبلز لفوق من غير ما تقوّس ضهرك وانزل ببطء.","sit");
E("g_smithsh","ضغط كتف بجهاز سميث","الكتف","جيم",["shoulder"],"ادفع البار لفوق قدام وشك مش ورا راسك، وانزل بتحكم لحد مستوى الذقن.","sit");
E("g_dbfront","رفع أمامي بدمبل","الكتف","جيم",["shoulder"],"بدمبل خفيف، ارفع دراعك قدامك لمستوى الكتف من غير ما تتأرجح بجسمك.","st");
E("g_rdfly","فتح خلفي بالكابل العالي","الكتف الخلفي","جيم",["shoulder"],"اسحب الكابلين للجنب وللخلف بكوع مثني شوية، بوزن خفيف، وشد لوحي الكتف.","st");
E("g_upright","سحب بار لتحت الذقن","الكتف","جيم",["shoulder"],"اسحب البار لحد صدرك بكوع عالي، بوزن خفيف، ولو حسيت بضغط في الكتف وقّف.","st");
E("g_bentlat","رفع جانبي بدمبل مع الميلان","الكتف الخلفي","جيم",["shoulder", "back"],"ميّل من الحوض وضهرك مفرود وارفع الدمبلز للجنب بدمبل خفيف.","rw");
E("g_cablelat","رفع جانبي بالكابل بدراع واحدة","الكتف","جيم",["shoulder"],"ارفع دراعك للجنب لمستوى الكتف بالكابل من غير ما ترفع كتفك لودنك.","st");
E("g_dbpush","ضغط كتف بدمبل مع دفعة من الرجلين","الكتف","جيم",["shoulder", "knee"],"اثني ركبتك شوية وادفع بالرجلين وارفع الدمبلز لفوق في حركة واحدة، بوزن خفيف.","st");
E("g_bbpush","ضغط كتف بالبار مع دفعة من الرجلين","الكتف","جيم",["shoulder", "knee", "back"],"اثني ركبتك شوية وادفع بالرجلين وارفع البار لفوق، ومتقوّسش ضهرك.","st");
E("g_cablefront1","رفع أمامي بالكابل بدراع واحدة","الكتف","جيم",["shoulder"],"ارفع دراعك قدامك بالكابل لمستوى الكتف وانزل ببطء من غير تأرجح.","st");
E("g_bbfront","رفع أمامي بالبار","الكتف","جيم",["shoulder"],"ارفع البار قدامك لمستوى الكتف من غير ما تميل لورا.","st");
E("g_seatbbpress","ضغط كتف بالبار جلوس","الكتف","جيم",["shoulder"],"ادفع البار لفوق من قدام راسك من غير ما تقوّس ضهرك، وخلّي معاك حد يأمّن عليك.","sit");
E("g_seatbehind","ضغط كتف بالبار من ورا الرقبة جلوس","الكتف","جيم",["shoulder", "back"],"حركة صعبة على الكتف: حرّك بتحكم وبوزن خفيف جدًا، ولو في أي ألم وقّف.","sit");
E("g_standbbpress","ضغط كتف بالبار واقف","الكتف","جيم",["shoulder", "back"],"شد بطنك وادفع البار لفوق قدام وشك من غير ما تقوّس ضهرك.","st");
E("g_standbehind","ضغط كتف بالبار من ورا الرقبة واقف","الكتف","جيم",["shoulder", "back"],"حركة صعبة على الكتف والضهر: بوزن خفيف جدًا وبتحكم، ولو في أي ألم وقّف.","st");
E("g_altfront","رفع أمامي بدمبل بالتبادل (قبضة محايدة)","الكتف","جيم",["shoulder"],"كف إيدك ناحية بعض، ارفع دمبل ورا التاني بالتبادل لمستوى الكتف.","st");
E("g_lowfront1","رفع أمامي بالكابل المنخفض بدراع واحدة","الكتف","جيم",["shoulder"],"كف إيدك ناحية جسمك، ارفع الكابل قدامك لمستوى الكتف وانزل ببطء.","st");
E("g_twofront","رفع أمامي بدمبل بالإيدين الاتنين","الكتف","جيم",["shoulder"],"امسك دمبل واحد بإيدين الاتنين وارفعه قدامك لمستوى الكتف بتحكم.","st");
E("g_bbcurl","ثني الباي بالبار","الباي","جيم",[],"كوعك ثابت جنب جسمك، اثني البار لحد الكتف وانزل ببطء من غير تأرجح.","st");
E("g_ropecurl","ثني الباي بحبل الكابل","الباي","جيم",[],"كوعك ثابت جنب جسمك واسحب الحبل لفوق وانزل ببطء.","st");
E("g_ezcurl","ثني الباي بالبار المتعرج","الباي","جيم",[],"كوعك ثابت جنب جسمك، اثني البار لفوق وانزل ببطء من غير تأرجح.","st");
E("g_ezpreach","ثني الباي على بنش بريتشر بالبار المتعرج","الباي","جيم",[],"سنّد دراعك على المسند وانزل لحد ما الدراع يتفرد تقريبًا من غير ما ترزع الوزن.","sit");
E("g_hammer","ثني هامر بدمبل","الباي","جيم",[],"كف إيدك ناحية جسمك طول الحركة، اثني لفوق وانزل ببطء من غير تأرجح.","st");
E("g_inclcurl","ثني الباي بدمبل على بنش مائل","الباي","جيم",["shoulder"],"اسند ضهرك على البنش المائل ودراعك متدلي، اثني الكوع لفوق ببطء بدمبل خفيف.","sit");
E("g_conc","ثني تركيز بدمبل","الباي","جيم",[],"سنّد كوعك على فخدك واثني الدمبل لفوق وانزل ببطء.","sit");
E("g_cable1curl","ثني الباي بالكابل المنخفض بدراع واحدة","الباي","جيم",[],"كوعك ثابت جنب جسمك، اسحب المقبض لفوق وانزل ببطء.","st");
E("g_barcable","ثني الباي بالكابل المنخفض بالبار المستقيم","الباي","جيم",[],"كوعك ثابت جنب جسمك، اسحب البار لفوق وانزل ببطء.","st");
E("g_highcurl","ثني الباي بالكابل العالي واقف","الباي","جيم",[],"ارفع كوعك لمستوى الكتف واثني المقبض ناحية راسك ببطء.","st");
E("g_bbwristcurl","ثني الرسغ بالبار جلوس","الساعد","جيم",[],"سنّد ساعدك على فخدك والكف لفوق، وحرّك الرسغ لفوق وتحت بوزن خفيف.","sit");
E("g_bbwristext","فرد الرسغ بالبار جلوس","الساعد","جيم",[],"سنّد ساعدك على فخدك والكف لتحت، وارفع الرسغ لفوق وانزل ببطء بوزن خفيف.","sit");
E("g_revcurl","ثني عكسي بالبار","الساعد","جيم",[],"كف إيدك لتحت، اثني البار لفوق وانزل ببطء من غير تأرجح، بوزن خفيف.","st");
E("g_crunchm","كرنش بالجهاز","البطن","جيم",[],"اثني جذعك لقدام بعضلة البطن مش بدراعك، وارجع ببطء.","sit");
E("g_ropeab","كرنش بحبل الكابل من فوق","البطن","جيم",["back"],"على ركبك، اثني جذعك لتحت بعضلة البطن وارجع ببطء، بوزن خفيف.","sit");
E("h_oblcrunch","كرنش جانبي","الجانب","جيم وبيت",[],"نايم على ضهرك وركبك مثنية، اثني جذعك ناحية الركبة من الجنب وارجع ببطء.","br");
E("h_fullplank","بلانك","البطن","جيم وبيت",["shoulder"],"جسمك خط مستقيم من راسك لكعبك، وشد بطنك وماتحبسش نفسك.","pu",1);
E("g_hangleg","رفع الرجلين من التعلّق","البطن","جيم",["shoulder"],"اتعلّق من البار وارفع رجليك لقدام بتحكم من غير تأرجح.","st");
E("h_revcrunch","كرنش عكسي بالركب المثنية","البطن","جيم وبيت",[],"نايم على ضهرك، ارفع ركبك المثنية ناحية صدرك وانزل ببطء.","br");
E("h_longarm","كرنش بدراعات ممدودة","البطن","جيم وبيت",[],"دراعاتك ممدودة فوق راسك، ارفع كتفك بس عن الأرض وانزل ببطء.","br");
E("h_plankup","بلانك مع القيام (من الكوع لليد)","البطن","جيم وبيت",["shoulder"],"من وضع البلانك ارفع نفسك على إيد ورا التانية بالتبادل وجسمك ثابت.","pu");
E("g_squat","سكوات بالبار","الفخذ","جيم",["knee", "back"],"البار على كتفك وضهرك مفرود، انزل لحد ما فخدك يوازي الأرض وخلّي معاك حد يأمّن عليك.","sq");
E("g_hack","هاك سكوات بالجهاز","الفخذ","جيم",["knee"],"ضهرك لاصق في المسند، انزل بتحكم وماتقفلش الركبة بقوة وانت طالع.","sit");
E("g_lyingcurl","ثني الرجل نايم بالجهاز","الفخذ الخلفي","جيم",[],"اثني الرجلين ناحية المؤخرة ببطء من غير ما ترفع حوضك، وانزل بتحكم.","br");
E("g_seatcurl","ثني الرجل جلوس بالجهاز","الفخذ الخلفي","جيم",[],"اضبط الجهاز واثني رجليك لتحت ببطء وارجع بتحكم.","sit");
E("g_1legext","فرد رجل واحدة بالجهاز","الفخذ الأمامي","جيم",["knee"],"افرد رجل واحدة ببطء ماتقفلش الركبة بقوة وانزل في 3 ثواني.","sit");
E("g_frontsq","سكوات أمامي بالبار","الفخذ","جيم",["knee", "back"],"البار على مقدمة كتفك وكوعك عالي، انزل بتحكم وجذعك مرفوع، وخلّي معاك حد يأمّن عليك.","sq");
E("g_dbsldl","ديد ليفت بساقين شبه مفرودة بدمبل","الفخذ الخلفي","جيم",["back"],"ركبتك مفرودة تقريبًا وضهرك مفرود، ميّل من الحوض ونزّل الدمبلز على رجليك وارجع.","sq");
E("g_bbsldl","ديد ليفت بساقين شبه مفرودة بالبار","الفخذ الخلفي","جيم",["back"],"ركبتك مفرودة تقريبًا وضهرك مفرود، ميّل من الحوض ونزّل البار قريب من رجليك وارجع.","sq");
E("h_flunge","اندفاع للأمام","الفخذ","جيم وبيت",["knee"],"خطوة كبيرة لقدام وانزل بتحكم والركبة مش بتعدي الصوابع، وارجع وبدّل الرجلين.","st");
E("h_kneetuck","قفز بالركب للصدر","كارديو","جيم وبيت",["knee"],"اقفز واجمع ركبك ناحية صدرك وانزل بنعومة على الرجلين.","st");
E("h_burpee","بيربيز","كارديو","جيم وبيت",["shoulder", "knee"],"انزل لوضع الضغط واقفز لفوق في حركة متصلة، ولو تعبت خد راحة.","st");
E("h_sq15","سكوات بوزن الجسم بنص تكرار إضافي","الفخذ","جيم وبيت",["knee"],"انزل لتحت، اطلع نص الطريق، انزل تاني، وبعدين اطلع كامل.","sq");
E("g_medsq","سكوات بكرة طبية","الفخذ","جيم",["knee"],"امسك الكرة عند صدرك وانزل بتحكم وضهرك مفرود.","sq");
E("g_bulgbb","سكوات بلغاري بالبار","الفخذ","جيم",["knee", "back"],"رجل ورا على بنش والتانية قدام، انزل بتحكم، وخلّي معاك حد يأمّن عليك.","st");
E("h_bulg","سكوات بلغاري بوزن الجسم","الفخذ","جيم وبيت",["knee"],"رجل ورا على كرسي ثابت والتانية قدام، انزل بتحكم والركبة مش بتعدي الصوابع.","st");
E("g_miniband","سكوات بمطاط حول الركب","الفخذ","جيم",["knee"],"المطاط حول ركبك، انزل بتحكم وادفع ركبك للخارج ضد المطاط.","sq");
E("h_jumpsq","سكوات بالقفز","الفخذ","جيم وبيت",["knee"],"انزل سكوات واقفز لفوق وانزل بنعومة على الرجلين.","sq");
E("h_wallsit","جلسة الحيطة","الفخذ","جيم وبيت",["knee"],"ضهرك لاصق في الحيطة وفخدك يوازي الأرض، ثبّت وماتحبسش نفسك.","sq",1);
E("g_meddead","ديد ليفت بكرة طبية","الفخذ الخلفي","جيم",["back"],"ميّل من الحوض وضهرك مفرود وانزل بالكرة قريبة من رجليك وارجع.","sq");
E("h_sldead","ديد ليفت برجل واحدة بوزن الجسم","الفخذ الخلفي","جيم وبيت",["back"],"ميّل من الحوض مع رفع رجل لورا وضهرك مفرود، وارجع وبدّل الرجلين.","sq");
E("g_kbsumo","ديد ليفت سومو بالكيتل بيل","الفخذ","جيم",["back", "knee"],"رجليك أوسع من الكتف، امسك الكيتل بيل بين رجليك وضهرك مفرود، وقف بدفع الرجلين.","sq");
E("g_goodm","جود مورنينج","أسفل الضهر","جيم",["back"],"ميّل من الحوض وضهرك مفرود وركبك مثنية شوية، وارجع بشد المؤخرة، بوزن خفيف.","sq");
E("g_bandbridge","جسر الحوض بالمطاط","المؤخرة","جيم",[],"المطاط حول ركبك، ارفع حوضك وادفع ركبك للخارج وشد المؤخرة.","br");
E("h_duck","مشية البطة","الفخذ","جيم وبيت",["knee"],"انزل في وضع سكوات واتحرك بخطوات جانبية وضهرك مفرود.","sq");
E("h_groiner","جروينرز","البطن","جيم وبيت",["shoulder"],"من وضع الضغط ودّي رجل ناحية إيدك بالتبادل بحركة متحكم فيها.","pu");
E("h_hydrant","رفع الرجل للجنب على اليدين والركب","المؤخرة","جيم وبيت",["knee"],"على اليدين والركب، ارفع رجل لجنب من غير ما تلف حوضك وارجع.","pu");
E("g_smithhip","دفع الحوض بجهاز سميث","المؤخرة","جيم",[],"ضهرك على البنش، ارفع حوضك بالبار وشد المؤخرة من فوق وانزل بتحكم.","br");
E("g_bbhip","دفع الحوض بالبار","المؤخرة","جيم",["back"],"ضهرك على البنش والبار على حوضك بباد، ارفع حوضك وشد المؤخرة، وخلّي معاك حد يساعدك في التجهيز.","br");
E("g_bandabd","إبعاد الفخذين جلوس بالمطاط","المؤخرة","جيم",[],"المطاط حول ركبك، افتح ركبك للخارج ببطء وارجع بتحكم.","sit");
E("g_abdm","جهاز إبعاد الفخذين جلوس","المؤخرة","جيم",[],"اجلس وضهرك لاصق، افتح رجليك للخارج ببطء وارجع من غير ما ترزع الوزن.","sit");
E("g_cableabd","إبعاد الرجل بالكابل واقف","المؤخرة","جيم",[],"امسك في الجهاز للتوازن وارفع رجلك للجنب من غير ما تميل بجسمك.","st");
E("h_frog","ضغط الضفدع على الأرض","المؤخرة","جيم وبيت",[],"نايم على ضهرك وباطن القدمين لبعض والركب مفتوحة، ارفع حوضك وشد المؤخرة.","br");
E("g_smithfrog","ضغط الضفدع بجهاز سميث","المؤخرة","جيم",[],"نايم على ضهرك وباطن القدمين لبعض، ادفع البار بحوضك لفوق وشد المؤخرة.","br");
E("g_clams","محارة بالمطاط","المؤخرة","جيم",[],"نايم على جنبك وركبك مثنية، افتح الركبة العليا ضد المطاط من غير ما يلف حوضك.","br");
E("h_sideleg","رفع الرجل جانبي نايم","المؤخرة","جيم وبيت",[],"نايم على جنبك، ارفع الرجل العليا لفوق ببطء من غير ما يلف حوضك وانزل بتحكم.","br");
E("g_ghr","رفع بجهاز الجلوت هام","الفخذ الخلفي","جيم",["back", "knee"],"اتثبت كويس في الجهاز وانزل بتحكم وارفع بعضلات الفخذ الخلفي والمؤخرة.","br");
E("g_dbstep","طلوع على صندوق بدمبل","الفخذ","جيم",["knee"],"اطلع على صندوق ثابت بقدم وانت ماسك دمبلز وانزل ببطء، وبدّل الرجلين.","st");
E("g_latband","مشي جانبي بمطاط","المؤخرة","جيم",["knee"],"المطاط حول رجليك، اتحرك بخطوات جانبية وركبك مثنية شوية والمطاط مشدود.","st");
E("h_kneeraise","رفع الركبة واقف","كارديو","جيم وبيت",[],"ارفع ركبتك لمستوى الحوض بالتبادل وجسمك مفرود.","st");
E("g_kbswing","أرجحة الكيتل بيل","المؤخرة","جيم",["back"],"ميّل من الحوض وادفع بالحوض لقدام عشان تطلّع الكيتل بيل، مش بدراعك.","sq");
E("g_cablekick","ركلة خلفية بالكابل واقف","المؤخرة","جيم",[],"امسك في الجهاز وارفع رجلك لورا من غير ما تقوّس ضهرك وشد المؤخرة.","st");
E("h_sidehip","رفع الحوض جانبي نايم","الجانب","جيم وبيت",["shoulder"],"نايم على جنبك وكوعك تحت كتفك، ارفع حوضك لفوق وانزل بتحكم.","pu");
E("h_sqreach","سكوات مع لمس الأرض","الفخذ","جيم وبيت",["knee", "back"],"انزل سكوات ومد إيدك لتحت بتحكم وارجع واقف.","sq");
E("g_dbbent","سحب دمبل بالإيدين مع الميلان","الضهر","جيم",["back"],"ميّل من الحوض وضهرك مفرود، اسحب الدمبلز لجنبك وشد لوحي الكتف.","rw");
E("g_closepd","سحب أمامي بقبضة ضيقة","الضهر","جيم",[],"اسحب المقبض لصدرك وكوعك لتحت وشد لوحي الكتف.","sit");
E("g_behindpd","سحب أمامي من ورا الرقبة","الضهر","جيم",["shoulder"],"حركة صعبة على الكتف: بوزن خفيف جدًا وبتحكم، ولو في أي ألم وقّف.","sit");
E("g_revpd","سحب أمامي بقبضة عكسية","الضهر","جيم",[],"كفوفك ناحيتك، اسحب المقبض لصدرك وكوعك لتحت وشد لوحي الكتف.","sit");
E("g_ropepull","سحب أمامي بالحبل","الضهر","جيم",[],"اسحب الحبل لصدرك وافتح إيديك في آخر الحركة وشد لوحي الكتف.","sit");
E("g_bbrow","سحب بار مع الميلان","الضهر","جيم",["back"],"ميّل من الحوض وضهرك مفرود، اسحب البار لبطنك وانزل بتحكم.","rw");
E("g_tbar","سحب تي بار","الضهر","جيم",["back"],"ضهرك مفرود وركبك مثنية شوية، اسحب المقبض لصدرك وشد لوحي الكتف.","rw");
E("g_bbrowsup","سحب بار مع الميلان بقبضة عكسية","الضهر","جيم",["back"],"كفوفك لقدام، ميّل من الحوض وضهرك مفرود واسحب البار لبطنك.","rw");
E("h_pullup","عقلة","الضهر","جيم",["shoulder"],"اتعلّق من البار واسحب نفسك لحد ما دقنك فوق البار وانزل بتحكم.","st");
E("g_behindpu","عقلة من ورا الرقبة","الضهر","جيم",["shoulder"],"حركة صعبة على الكتف، ماتعملهاش غير لو مرتاح تمامًا بتحكم كامل.","st");
E("g_supinepu","عقلة بقبضة عكسية","الضهر","جيم",["shoulder"],"كفوفك ناحيتك، اسحب نفسك لفوق وانزل بتحكم.","st");
E("g_straightarm","سحب بدراعات مفرودة بالكابل","الضهر","جيم",[],"دراعك شبه مفرود، اسحب البار لتحت ناحية فخدك بعضلة الضهر وارجع ببطء.","st");
E("g_dbpullover","بولوفر بدمبل","الضهر","جيم",["shoulder"],"ماسك دمبل واحد بإيدين الاتنين، نزّله ورا راسك بكوع مثني شوية وارجع.","sit");
E("g_bbpullover","بولوفر بالبار","الضهر","جيم",["shoulder"],"انزل بالبار ورا راسك بكوع مثني شوية وارجع بتحكم.","sit");
E("g_deadlift","ديد ليفت بالبار","أسفل الضهر","جيم",["back", "knee"],"البار قريب من رجليك وضهرك مفرود، وقف بدفع الرجلين مش بسحب الضهر، وخلّي مدرب يتأكد من الشكل.","sq");
E("g_sumodl","ديد ليفت سومو بالبار","المؤخرة","جيم",["back", "knee"],"رجليك أوسع من الكتف وضهرك مفرود، وقف بدفع الرجلين وخلّي مدرب يتأكد من الشكل.","sq");
E("g_trapdl","ديد ليفت بالبار السداسي","الفخذ","جيم",["back", "knee"],"قف جوه البار السداسي وضهرك مفرود، وقف بدفع الرجلين وخلّي مدرب يتأكد من الشكل.","sq");
E("g_dbdl","ديد ليفت بدمبل","الفخذ الخلفي","جيم",["back"],"الدمبلز جنب رجليك وضهرك مفرود، وقف بدفع الرجلين والحوض.","sq");
E("g_bbshrug","هز الكتف بالبار","الترابيس","جيم",[],"ارفع كتفك لودنك وانزل ببطء من غير ما تلف كتفك.","st");
E("g_lyingtri","فرد التراي نايم بالبار","التراي","جيم",["shoulder"],"نايم على البنش، نزّل البار ناحية جبهتك بكوع ثابت وافرد ببطء، وخلّي معاك حد يأمّن عليك.","sit");
E("g_ropepd","دفع التراي بحبل الكابل","التراي","جيم",[],"كوعك ثابت جنب جسمك، ادفع الحبل لتحت وافتحه في آخر الحركة وارجع ببطء.","st");
E("g_dbohtri","فرد التراي فوق الراس بدمبل","التراي","جيم",["shoulder"],"امسك دمبل بإيدين الاتنين فوق راسك، نزّله ورا راسك بكوع ثابت وافرد.","sit");
E("g_closebench","ضغط بار على البنش بقبضة ضيقة","التراي","جيم",["shoulder"],"إيديك قريبة من بعض شوية، انزل بالبار لصدرك وكوعك قريب من جسمك وادفع، وخلّي معاك حد يأمّن عليك.","sit");
E("g_tkick","كيك باك للتراي بدمبل","التراي","جيم",[],"ميّل من الحوض وكوعك ثابت جنب جسمك، افرد دراعك لورا بدمبل خفيف.","rw");
E("g_revtri","فرد التراي بالكابل بالبار بقبضة عكسية","التراي","جيم",[],"كفوفك لفوق، كوعك ثابت جنب جسمك، ادفع البار لتحت وارجع ببطء.","st");
E("g_1tri","فرد التراي بالكابل بدراع واحدة","التراي","جيم",[],"كوعك ثابت جنب جسمك، افرد دراعك بالكابل وارجع ببطء.","st");
E("g_1trisup","فرد التراي بالكابل بدراع واحدة بقبضة عكسية","التراي","جيم",[],"كفك لفوق وكوعك ثابت جنب جسمك، افرد دراعك وارجع ببطء.","st");
E("g_lyingdbtri","فرد التراي نايم بدمبل","التراي","جيم",["shoulder"],"نايم على البنش، نزّل الدمبلز جنب راسك بكوع ثابت وافرد ببطء.","sit");
E("g_frenchbb","فرنش بريس بالبار جلوس","التراي","جيم",["shoulder"],"امسك البار فوق راسك ونزّله ورا راسك بكوع ثابت وافرد ببطء.","sit");
E("h_pdip","متوازي (باراليل بار)","التراي","جيم",["shoulder"],"انزل بجسمك بين البارين بتحكم وادفع لفوق، ولو الكتف تعبك وقّف.","st");
E("g_scalf","رفع السمانة جلوس","السمانة","جيم",[],"اضبط الجهاز وارفع كعبك لفوق وانزل ببطء لحد ما تحس بتمدد.","sit");
["g_bbbench", "g_inclinedb", "g_crossover", "g_inclinebb", "g_dbfly", "g_inclinedbfly", "g_decbb", "g_decdb", "g_dbshpress", "g_smithsh", "g_dbfront", "g_rdfly", "g_upright", "g_bentlat", "g_cablelat", "g_dbpush", "g_bbpush", "g_cablefront1", "g_bbfront", "g_seatbbpress", "g_seatbehind", "g_standbbpress", "g_standbehind", "g_altfront", "g_lowfront1", "g_twofront", "g_bbcurl", "g_ropecurl", "g_ezcurl", "g_ezpreach", "g_hammer", "g_inclcurl", "g_conc", "g_cable1curl", "g_barcable", "g_highcurl", "g_bbwristcurl", "g_bbwristext", "g_revcurl", "g_crunchm", "g_ropeab", "h_oblcrunch", "h_fullplank", "g_hangleg", "h_revcrunch", "h_longarm", "h_plankup", "g_squat", "g_hack", "g_lyingcurl", "g_seatcurl", "g_1legext", "g_frontsq", "g_dbsldl", "g_bbsldl", "h_flunge", "h_kneetuck", "h_burpee", "h_sq15", "g_medsq", "g_bulgbb", "h_bulg", "g_miniband", "h_jumpsq", "h_wallsit", "g_meddead", "h_sldead", "g_kbsumo", "g_goodm", "g_bandbridge", "h_duck", "h_groiner", "h_hydrant", "g_smithhip", "g_bbhip", "g_bandabd", "g_abdm", "g_cableabd", "h_frog", "g_smithfrog", "g_clams", "h_sideleg", "g_ghr", "g_dbstep", "g_latband", "h_kneeraise", "g_kbswing", "g_cablekick", "h_sidehip", "h_sqreach", "g_dbbent", "g_closepd", "g_behindpd", "g_revpd", "g_ropepull", "g_bbrow", "g_tbar", "g_bbrowsup", "h_pullup", "g_behindpu", "g_supinepu", "g_straightarm", "g_dbpullover", "g_bbpullover", "g_deadlift", "g_sumodl", "g_trapdl", "g_dbdl", "g_bbshrug", "g_lyingtri", "g_ropepd", "g_dbohtri", "g_closebench", "g_tkick", "g_revtri", "g_1tri", "g_1trisup", "g_lyingdbtri", "g_frenchbb", "h_pdip", "g_scalf"].forEach(function(k){X[k].rv=1});
EM["g_bbbench"]=["chest",["triceps", "delts"]];
EM["g_inclinedb"]=["chest",["delts", "triceps"]];
EM["g_crossover"]=["chest",["delts"]];
EM["g_inclinebb"]=["chest",["delts", "triceps"]];
EM["g_dbfly"]=["chest",["delts"]];
EM["g_inclinedbfly"]=["chest",["delts"]];
EM["g_decbb"]=["chest",["triceps", "delts"]];
EM["g_decdb"]=["chest",["triceps", "delts"]];
EM["g_dbshpress"]=["delts",["triceps", "traps"]];
EM["g_smithsh"]=["delts",["triceps", "traps"]];
EM["g_dbfront"]=["delts",["chest"]];
EM["g_rdfly"]=["delts",["traps"]];
EM["g_upright"]=["delts",["traps", "biceps"]];
EM["g_bentlat"]=["delts",["traps"]];
EM["g_cablelat"]=["delts",["traps"]];
EM["g_dbpush"]=["delts",["triceps", "quad"]];
EM["g_bbpush"]=["delts",["triceps", "quad"]];
EM["g_cablefront1"]=["delts",["chest"]];
EM["g_bbfront"]=["delts",["chest"]];
EM["g_seatbbpress"]=["delts",["triceps", "traps"]];
EM["g_seatbehind"]=["delts",["triceps", "traps"]];
EM["g_standbbpress"]=["delts",["triceps", "abs"]];
EM["g_standbehind"]=["delts",["triceps", "traps"]];
EM["g_altfront"]=["delts",["chest"]];
EM["g_lowfront1"]=["delts",["chest"]];
EM["g_twofront"]=["delts",["chest"]];
EM["g_bbcurl"]=["biceps",["forearm"]];
EM["g_ropecurl"]=["biceps",["forearm"]];
EM["g_ezcurl"]=["biceps",["forearm"]];
EM["g_ezpreach"]=["biceps",["forearm"]];
EM["g_hammer"]=["biceps",["forearm"]];
EM["g_inclcurl"]=["biceps",["forearm"]];
EM["g_conc"]=["biceps",["forearm"]];
EM["g_cable1curl"]=["biceps",["forearm"]];
EM["g_barcable"]=["biceps",["forearm"]];
EM["g_highcurl"]=["biceps",["forearm"]];
EM["g_bbwristcurl"]=["forearm",[]];
EM["g_bbwristext"]=["forearm",[]];
EM["g_revcurl"]=["forearm",["biceps"]];
EM["g_crunchm"]=["abs",["obl"]];
EM["g_ropeab"]=["abs",["obl"]];
EM["h_oblcrunch"]=["obl",["abs"]];
EM["h_fullplank"]=["abs",["obl", "delts"]];
EM["g_hangleg"]=["abs",["obl", "forearm"]];
EM["h_revcrunch"]=["abs",["obl"]];
EM["h_longarm"]=["abs",[]];
EM["h_plankup"]=["abs",["delts", "triceps"]];
EM["g_squat"]=["quad",["glutes", "ham"]];
EM["g_hack"]=["quad",["glutes"]];
EM["g_lyingcurl"]=["ham",["calf"]];
EM["g_seatcurl"]=["ham",["calf"]];
EM["g_1legext"]=["quad",[]];
EM["g_frontsq"]=["quad",["glutes", "abs"]];
EM["g_dbsldl"]=["ham",["glutes", "lowback"]];
EM["g_bbsldl"]=["ham",["glutes", "lowback"]];
EM["h_flunge"]=["quad",["glutes", "ham"]];
EM["h_sq15"]=["quad",["glutes"]];
EM["g_medsq"]=["quad",["glutes"]];
EM["g_bulgbb"]=["quad",["glutes", "ham"]];
EM["h_bulg"]=["quad",["glutes", "ham"]];
EM["g_miniband"]=["quad",["glutes"]];
EM["h_jumpsq"]=["quad",["glutes", "calf"]];
EM["h_wallsit"]=["quad",["glutes"]];
EM["g_meddead"]=["ham",["glutes", "lowback"]];
EM["h_sldead"]=["ham",["glutes", "lowback"]];
EM["g_kbsumo"]=["glutes",["adduct", "quad", "lowback"]];
EM["g_goodm"]=["lowback",["glutes", "ham"]];
EM["g_bandbridge"]=["glutes",["ham"]];
EM["h_duck"]=["quad",["glutes", "adduct"]];
EM["h_groiner"]=["abs",["quad", "glutes", "delts"]];
EM["h_hydrant"]=["glutes",[]];
EM["g_smithhip"]=["glutes",["ham"]];
EM["g_bbhip"]=["glutes",["ham"]];
EM["g_bandabd"]=["glutes",[]];
EM["g_abdm"]=["glutes",[]];
EM["g_cableabd"]=["glutes",[]];
EM["h_frog"]=["glutes",["ham", "adduct"]];
EM["g_smithfrog"]=["glutes",["adduct"]];
EM["g_clams"]=["glutes",[]];
EM["h_sideleg"]=["glutes",[]];
EM["g_ghr"]=["ham",["glutes", "lowback"]];
EM["g_dbstep"]=["quad",["glutes", "calf"]];
EM["g_latband"]=["glutes",[]];

/* ===== تمارين إضافية: عضلات كانت بتمرين واحد أو صفر ===== */
E("h_pushplus","ضغط مع دفع أمامي (بوش أب بلس)","الصدر","جيم وبيت",["shoulder"],"من وضع الضغط، بعد ما تطلع ادفع لوح كتفك لقدام شوية وانت مفرود الدراع، وبعدين ارجع.","pu");
EM["h_pushplus"]=["serr",["chest","abs"]];
E("h_wallslide","سحب لوح الكتف على الحيطة","الضهر","بيت",[],"حط ساعدك على الحيطة وازحّه لفوق وانت بتضم لوح كتفك لورا، من غير ما ترفع كتفك.","rs");
EM["h_wallslide"]=["serr",["traps","cuff"]];
E("h_plankreach","بلانك مع مد الدراع لقدام","البطن","بيت",["shoulder"],"من البلانك، مد دراع واحدة لقدام ببطء من غير ما جسمك يلف، وارجع وبدّل.","pk");
EM["h_plankreach"]=["serr",["abs","obl"]];
E("g_serrpunch","دفع الكتف لقدام بالكابل","الصدر","جيم",["shoulder"],"امسك المقبض في مستوى صدرك وادفع لوح كتفك لقدام من غير ما تلف جسمك.","mp");
EM["g_serrpunch"]=["serr",["chest","abs"]];
E("h_chintuck","شد الذقن للداخل","الرقبة","بيت",["neck"],"وانت واقف، اسحب ذقنك لورا وجوه بعض ببطء كأنك بتعمل دقن مزدوجة، واثبت ثانيتين.","nk");
EM["h_chintuck"]=["neck",["traps"]];
E("h_neckiso","رقبة ثابتة على الحيطة","الرقبة","جيم وبيت",["neck"],"حط جنب راسك على الحيطة واضغط بيه ٥ ثواني من غير ما تتحرك، وكرر على الأربع جهات.","nk");
EM["h_neckiso"]=["neck",["traps"]];
E("h_neckprone","رفع الراس نايم على بطنك","الرقبة","بيت",["neck"],"نايم على بطنك، ارفع راسك لقدام شوية ببطء وارجع، من غير ما تلوي رقبتك لفوق.","nk");
EM["h_neckprone"]=["neck",["traps","rhomb"]];
E("h_legraise","رفع الرجل مستقيمة وانت نايم على ضهرك","البطن","بيت",["back"],"ارفع رجل واحدة مستقيمة لحد ٤٥ درجة ببطء وضهرك لاصق في الأرض.","lp");
EM["h_legraise"]=["hipf",["abs","quad"]];
E("g_cablehipflex","رفع الركبة بالكابل واقف","الفخذ","جيم",["knee"],"اربط الكابل في كاحلك وارفع ركبتك لفوق لحد ٩٠ درجة من غير ما تميل بجسمك.","lg");
EM["g_cablehipflex"]=["hipf",["abs","quad"]];
E("h_tibraise","رفع مقدمة القدم على سلم","الساق","بيت",[],"حط مقدمة رجلك على درجة سلم وارفع كعبك لفوق وبعدين ارجع الكعب لتحت.","cf");
EM["h_tibraise"]=["tib",["calf"]];
E("h_heelwalk","مشي على الكعب","الساق","بيت",[],"امشي على كعبك بس ٢٠ خطوة، ومقدمة رجلك مرفوعة.","wk");
EM["h_heelwalk"]=["tib",["calf"]];
E("g_tibdb","رفع مقدمة القدم بالدمبل جلوس","الساق","جيم",[],"قاعد على كرسي، ارفع مقدمة رجلك لفوق بالدمبل اللي على رجلك وببطء.","cf");
EM["g_tibdb"]=["tib",["calf"]];
E("g_extrotcable","دوران خارجي للكتف بالكابل","الكتف","جيم",["shoulder"],"كوعك ملاصق لجنبك بزاوية ٩٠، لف ساعدك لبره ببطء وارجع.","rs");
EM["g_extrotcable"]=["cuff",["delts"]];
E("g_introtcable","دوران داخلي للكتف بالكابل","الكتف","جيم",["shoulder"],"نفس الوضع بس لف ساعدك لجوه ناحية بطنك ببطء.","rs");
EM["g_introtcable"]=["cuff",["delts"]];
E("h_wraise","رفع الدراعين على شكل W نايم على بطنك","الضهر","بيت",["shoulder"],"نايم على بطنك، ثني كوعك ٩٠ درجة وارفع ساعدك لفوق وضم لوح كتفك.","rs");
EM["h_wraise"]=["cuff",["rhomb","traps"]];
E("g_rowseated","ضم لوحي الكتف بالكابل جلوس","الضهر","جيم",["shoulder"],"اسحب المقبض ناحية بطنك وضم لوحي كتفك لبعض من غير ما تحرك جسمك.","rw");
EM["g_rowseated"]=["rhomb",["lats","biceps"]];
E("h_proneysqueeze","ضم لوحي الكتف بدمبل نايم على بطنك","الضهر","بيت",["shoulder"],"نايم على بطنك بدمبل خفيف، ارفع دراعيك وضم لوحي كتفك لبعض واثبت ثانية.","rs");
EM["h_proneysqueeze"]=["rhomb",["traps","cuff"]];
E("h_ytraise","رفع الدراعين على شكل Y","الضهر","بيت",["shoulder"],"نايم على بطنك، مد دراعيك لقدام على شكل Y وارفعهم لفوق ببطء.","rs");
EM["h_ytraise"]=["rhomb",["traps","delts"]];
E("g_cableadd","ضم الرجل بالكابل واقف","الفخذ","جيم",["hip"],"اربط الكابل في كاحلك واسحب رجلك ناحية الرجل التانية ببطء من غير ما تميل.","lg");
EM["g_cableadd"]=["adduct",["glutes","quad"]];
E("h_bandadd","ضم الفخذين بالمطاط واقف","الفخذ","بيت",[],"اربط المطاط حول رجليك واسحب رجلك ناحية التانية ببطء وارجع.","lg");
EM["h_bandadd"]=["adduct",["glutes"]];
EM["g_kbswing"]=["glutes",["ham", "lowback"]];
EM["g_cablekick"]=["glutes",["ham"]];
EM["h_sidehip"]=["obl",["glutes", "abs"]];
EM["h_sqreach"]=["quad",["glutes", "ham"]];
EM["g_dbbent"]=["lats",["biceps", "traps"]];
EM["g_closepd"]=["lats",["biceps", "forearm"]];
EM["g_behindpd"]=["lats",["traps", "biceps"]];
EM["g_revpd"]=["lats",["biceps", "forearm"]];
EM["g_ropepull"]=["lats",["biceps"]];
EM["g_bbrow"]=["lats",["traps", "biceps", "lowback"]];
EM["g_tbar"]=["lats",["traps", "biceps"]];
EM["g_bbrowsup"]=["lats",["biceps", "traps"]];
EM["h_pullup"]=["lats",["biceps", "forearm"]];
EM["g_behindpu"]=["lats",["traps", "biceps"]];
EM["g_supinepu"]=["lats",["biceps", "forearm"]];
EM["g_straightarm"]=["lats",["triceps"]];
EM["g_dbpullover"]=["lats",["chest", "triceps"]];
EM["g_bbpullover"]=["lats",["chest", "triceps"]];
EM["g_deadlift"]=["lowback",["glutes", "ham", "traps"]];
EM["g_sumodl"]=["glutes",["adduct", "quad", "lowback"]];
EM["g_trapdl"]=["quad",["glutes", "lowback", "traps"]];
EM["g_dbdl"]=["glutes",["ham", "lowback", "forearm"]];
EM["g_bbshrug"]=["traps",["forearm"]];
EM["g_lyingtri"]=["triceps",[]];
EM["g_ropepd"]=["triceps",["forearm"]];
EM["g_dbohtri"]=["triceps",[]];
EM["g_closebench"]=["triceps",["chest", "delts"]];
EM["g_tkick"]=["triceps",[]];
EM["g_revtri"]=["triceps",["forearm"]];
EM["g_1tri"]=["triceps",[]];
EM["g_1trisup"]=["triceps",["forearm"]];
EM["g_lyingdbtri"]=["triceps",[]];
EM["g_frenchbb"]=["triceps",[]];
EM["h_pdip"]=["triceps",["chest", "delts"]];
EM["g_scalf"]=["calf",[]];
SL.core.g[1].push("g_crunchm","g_ropeab","h_revcrunch");
SL.core.g[2].push("h_oblcrunch","h_fullplank");
SL.core.h[1].push("h_revcrunch");
SL.core.h[2].push("h_oblcrunch","h_fullplank");
SL.glu.g[1].push("g_smithhip","g_abdm","g_cablekick");
SL.glu.h[1].push("h_hydrant","h_frog","h_sideleg");
SL.legs.g[0].push("g_lyingcurl","g_seatcurl");
SL.legs.g[1].push("g_hack","g_dbstep","g_scalf");
SL.legs.h[1].push("h_wallsit");
SL.legs.h[2].push("h_flunge");
SL.pull.g[0].push("g_closepd","g_revpd");
SL.pull.g[1].push("g_rdfly","g_ropecurl","g_hammer","g_straightarm");
SL.push.g[1].push("g_inclinedb","g_crossover","g_dbshpress","g_smithsh","g_ropepd");
LD.push("g_inclinedb","g_crossover","g_dbshpress","g_smithsh","g_rdfly","g_ropecurl","g_hammer","g_crunchm","g_ropeab","g_hack","g_lyingcurl","g_seatcurl","g_smithhip","g_abdm","g_dbstep","g_cablekick","g_closepd","g_revpd","g_straightarm","g_ropepd","g_scalf");
function pr(id){return EM[id]?EM[id][0]:null}
function sc(id){return EM[id]?EM[id][1]:[]}
var MX=function(d){return'<path d="'+d+'" transform="matrix(-1 0 0 1 300 0)"/>'};
function SM(s){var a=s.trim().split(/\s+/).map(function(q){return q.split(",").map(Number)}),n=a.length,d="M"+a[0][0]+" "+a[0][1],i,p0,p1,p2,p3,f=function(v){return v.toFixed(1)};for(i=0;i<n;i++){p0=a[(i-1+n)%n];p1=a[i];p2=a[(i+1)%n];p3=a[(i+2)%n];d+="C"+f(p1[0]+(p2[0]-p0[0])/6)+" "+f(p1[1]+(p2[1]-p0[1])/6)+" "+f(p2[0]-(p3[0]-p1[0])/6)+" "+f(p2[1]-(p3[1]-p1[1])/6)+" "+p2[0]+" "+p2[1]}return d+"Z"}
var PA=function(s){return'<path d="'+SM(s)+'"/>'},LR=function(s){return'<path d="'+SM(s)+'"/>'+MX(SM(s))},LN=function(d){return'<path class="ln" d="'+d+'"/>'};
var FOR="62,186 86,182 62,222 46,238 26,238 40,205",FOB="55,178 73,173 64,196 48,226 26,238 14,237 30,205 46,185",DEL="108,100 84,98 73,108 68,132 88,130 98,116";
var PF={delts:LR(DEL),chest:LR("149,99 125,97 108,104 97,115 88,130 105,140 122,149 148,151")+LN("M150 99L150 151"),biceps:LR("92,142 70,143 54,152 52,172 64,184 82,176 92,158"),forearm:LR(FOR),abs:PA("127,150 150,148 173,150 175,200 172,235 150,258 128,235 125,200")+LN("M135 165Q150 161 165 165M132 188Q150 184 168 188M135 208Q150 204 165 208M150 150L150 256"),obl:LR("102,150 124,152 125,200 128,235 115,226 108,200 104,175"),quad:LR("104,248 95,275 92,305 93,335 99,358 110,362 114,374 124,380 132,372 135,345 137,332 126,316 121,290 120,262 124,248"),adduct:LR("122,262 136,266 149,286 147,302 141,320 137,332 126,316 121,290"),calf:LR("98,392 118,393 123,412 122,432 115,450 111,478 108,496 100,495 92,470 90,430 90,408")};
var PB={traps:PA("131,83 150,82 169,83 190,95 178,102 168,128 158,150 150,163 142,150 132,128 122,102 110,95"),delts:LR("115,98 96,95 80,98 72,108 70,127 92,126 106,114"),triceps:LR("70,128 92,127 92,148 78,170 66,182 55,174 50,165 60,145"),forearm:LR(FOB),lats:LR("92,126 106,113 120,103 132,128 142,150 146,162 138,176 131,190 128,205 127,222 112,222 104,230 104,206 100,175 93,150"),lowback:PA("146,162 154,162 162,176 169,190 172,205 173,222 150,226 127,222 128,205 131,190 138,176"),glutes:LR("130,224 118,226 108,238 106,258 112,276 128,285 145,286 148,265 148,230"),ham:LR("98,268 106,280 128,289 140,292 143,306 138,326 133,350 131,370 122,380 115,370 113,358 104,368 98,360 93,338 92,305"),calf:LR("92,396 100,393 110,402 121,399 124,402 124,420 123,440 118,450 110,445 106,435 102,447 94,445 88,425 88,408")};
var LPF={delts:[80,116],chest:[128,126],biceps:[70,164],forearm:[52,214],abs:[150,200],obl:[112,190],quad:[108,320],adduct:[138,298],calf:[105,442]},LPB={traps:[150,112],delts:[84,112],triceps:[70,156],forearm:[44,210],lats:[112,172],lowback:[150,196],glutes:[127,258],ham:[118,326],calf:[106,424]};
var BASE=LR("84,98 72,106 67,130 53,150 50,175 38,200 24,226 14,238 10,262 8,282 20,290 28,266 30,246 48,236 72,212 90,188 92,150 90,132")+LR("112,236 100,250 93,290 92,335 98,360 92,388 90,430 92,470 99,496 94,510 76,516 74,525 90,528 104,522 110,510 111,492 113,475 116,452 123,433 123,412 121,393 132,381 135,350 138,332 147,302 151,285 151,250")+PA("133,66 131,82 112,92 86,98 72,106 68,130 90,134 96,150 104,178 108,200 109,228 125,252 150,262 175,252 191,228 192,200 196,178 204,150 210,134 232,130 228,106 214,98 188,92 169,82 167,66");
var PVB={u:"0 0 300 272",l:"0 205 300 325",a:"0 0 300 530"};
var LL=function(d){return LN(d)+'<path class="ln" d="'+d+'" transform="matrix(-1 0 0 1 300 0)"/>'};
PF.delts+=LL("M101 104Q87 108 80 128");PF.biceps+=LL("M84 146Q70 158 66 178");
PF.quad+=LL("M112 258Q108 304 114 352")+LL("M128 274Q124 312 128 346");PF.calf+=LL("M106 402Q112 440 106 482");PF.forearm+=LL("M72 190Q54 214 36 236");
PF.chest+=LL("M112 146Q130 153 148 150")+LL("M124 99Q137 96 149 101");
PB.traps+=LN("M150 84L150 160");PB.lats+=LL("M120 112Q111 152 118 204");PB.delts+=LL("M104 102Q88 108 76 126");PB.triceps+=LL("M80 132Q66 156 58 176");
PB.ham+=LL("M116 298Q119 336 124 372");PB.calf+=LL("M106 404Q108 430 106 447");PB.glutes+=LL("M120 232Q130 258 138 284");
PF.neck=LR("134,66 140,66 152,86 148,92 142,88 135,76")+LL("M138 68Q144 78 148 88");
PF.serr=LR("96,134 106,140 118,150 122,153 108,158 98,150 92,142")+LL("M100 140L112 150M104 146L116 154");
PF.hipf=LR("124,242 136,246 142,260 136,270 126,266 120,254");
PF.tib=LR("108,398 118,400 120,430 114,470 108,486 104,470 106,430");
PB.neck=PA("134,62 150,60 166,62 167,80 150,86 133,80")+LN("M150 62L150 86");
PB.rhomb=PA("136,100 150,98 164,100 162,126 150,132 138,126")+LN("M150 100L150 130");
PB.cuff=LR("110,100 124,104 130,118 124,134 110,130 102,116")+LL("M108 108Q118 116 124 126");
FR.push("neck","serr","hipf","tib");BK.push("neck","rhomb","cuff");
LPF.neck=[150,80];LPF.serr=[108,148];LPF.hipf=[132,256];LPF.tib=[112,440];LPB.neck=[150,74];LPB.rhomb=[150,114];LPB.cuff=[116,118];
RG.neck={n:"الرقبة",s:"رقبة",en:"Neck",f:"بتثبّت الراس وبتحركها لقدام وللجنب ولورا.",r:"بتثبّت الراس وبتقلل حركته في الرفع والسحب، وبتتدرّب بحذر وبتدريج."};
RG.serr={n:"المنشارية الأمامية (السيراتوس)",s:"سيراتوس",en:"Serratus anterior",f:"بتحرك لوح الكتف لقدام وبتثبّته على القفص الصدري.",r:"بتثبّت لوح الكتف على القفص الصدري في الضغط والرفع فوق الراس."};
RG.hipf={n:"مثنيات الفخذ",s:"حوض",en:"Hip flexors",f:"بترفع الفخذ لقدام وبتثني الحوض.",r:"بتشتغل في رفع الركبة والجري وفي تمارين البطن اللي بترفع الرجل."};
RG.tib={n:"الساق الأمامية (الظنبوبية)",s:"قصبة",en:"Tibialis anterior",f:"بترفع مقدمة القدم وبتتحكم في نزولها.",r:"بتساعد في الجري وفي ثبات الكاحل، وبتقوّي مقدمة الساق."};
RG.rhomb={n:"المعينية (بين لوحي الكتف)",s:"معينية",en:"Rhomboids",f:"بتضم لوحي الكتف ناحية بعض.",r:"بتحافظ على وضع لوح الكتف في السحب وفي الوقفة السليمة."};
RG.cuff={n:"الكفة المدورة (الكتف العميق)",s:"كفة",en:"Rotator cuff",f:"بتثبّت مفصل الكتف وبتلفه لجوه ولبره.",r:"مهمة لثبات الكتف في الضغط والسحب والرفع الجانبي، وبتتدرّب بأوزان خفيفة."};
SY.neck=["traps"];SY.serr=["chest","abs"];SY.hipf=["quad","abs"];SY.tib=["calf"];SY.rhomb=["traps","lats"];SY.cuff=["delts"];
var BXL=[],bxm=false,nDet=false;
E("h_neck","رقبة ثابتة بإيدك","الرقبة","جيم وبيت",[],"اضغط بكف إيدك على جبهتك أو جنب راسك وقاوم من غير ما راسك تتحرك، 10 ثواني، بقوة خفيفة وبتدريج. لو حسيت بألم أو تنميل وقّف واستشر دكتور.","st",1);
E("h_pushp","ضغط بلس (ثبات الكتف)","المنشارية الأمامية","بيت",["shoulder"],"من وضع الضغط على الركب وكوعك مفرود، ادفع الأرض بإيديك وارفع ما بين لوحي الكتف ثانية وارجع بتحكم.","pu");
E("h_twist","لف جانبي بوزن","الجانب","جيم وبيت",["back"],"اقعد وضهرك مفرود وركبك مثنية وزجاجة مياه في إيديك، لف الجذع يمين وشمال ببطء.","sit");
E("h_cuff","دوران خارجي للكتف","الكفة المدورة","جيم وبيت",["shoulder"],"على جنبك وكوعك لاصق في جنبك ومعاك زجاجة خفيفة، ارفع الساعد لفوق ببطء وارجّعه بتحكم، بوزن خفيف جدًا.","br");
E("h_rhomb","ضم لوحي الكتف","المعينية","جيم وبيت",[],"واقف أو قاعد وضهرك مفرود، شد لوحي الكتف ناحية بعض وثبّت ثانيتين من غير ما ترفع كتفك.","st");
E("h_hipf","ركبة عالية في المكان","مثنيات الفخذ","جيم وبيت",["knee"],"واقف بثبات، ارفع ركبة لحد مستوى الحوض وبدّل ببطء.","st");
E("h_toe","رفع مقدمة القدم","الساق الأمامية","جيم وبيت",[],"واقف وضهرك على الحيطة وكعبك قدام شوية، ارفع صوابع رجلك لفوق وانزل ببطء.","st");
E("h_carry","مشي بحمل شنطتين","الساعد","جيم وبيت",["back"],"امسك شنطة تقيلة نسبيًا في كل إيد وامشي بضهر مفرود وكتف مشدود لمدة 20 ثانية.","st",1);
["h_neck","h_cuff","h_twist","h_carry","h_pushp"].forEach(function(k){X[k].rv=1});
EM.h_neck=["neck",["traps"]];EM.h_pushp=["serr",["chest","abs"]];EM.h_twist=["obl",["abs"]];EM.h_cuff=["cuff",["delts"]];EM.h_rhomb=["rhomb",["traps","lats"]];EM.h_hipf=["hipf",["quad","abs"]];EM.h_toe=["tib",["calf"]];EM.h_carry=["forearm",["traps","abs"]];
PF.quad=LR("104,250 98,272 94,304 95,334 101,355 111,358 113,336 113,298 111,262 112,250")+LR("116,250 128,254 130,284 126,322 120,350 113,342 112,300 112,262")+LR("130,318 139,326 140,344 134,362 125,360 120,350 124,336")+LL("M104 264Q100 304 106 346")+LL("M121 264Q122 300 120 338");
PF.adduct=LR("136,262 148,282 146,306 140,326 132,324 127,300 128,276");
PF.hipf=LR("124,247 137,251 146,263 141,270 129,265");
PF.serr=LR("104,138 114,141 118,148 108,149")+LR("102,150 113,152 117,158 105,159")+LR("101,161 111,163 114,170 104,169");
PF.calf=LR("94,396 104,397 106,412 104,436 100,452 94,446 90,424 90,406")+LR("114,398 121,402 123,420 119,442 113,452 110,430 111,408");
PF.tib=LR("106,400 113,402 114,432 110,468 107,488 104,470 104,432")+LL("M108 410Q110 440 107 480");
PB.calf=LR("92,394 104,392 107,404 106,432 104,452 98,462 93,448 89,424 89,405")+LR("108,392 120,396 124,410 123,432 117,452 110,460 106,444 106,414")+LL("M107 396Q107 430 108 458")+LL("M106 464L104 494");
PB.neck=PA("139,60 150,58 161,60 168,76 168,84 150,88 132,84 132,76")+LN("M150 60L150 88");
function body(side,H,w,ro,part){var L=side==="f"?FR:BK,P=side==="f"?PF:PB,LP=side==="f"?LPF:LPB,vb=PVB[part||"a"],
df='<defs><linearGradient id="cm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#66717f"/><stop offset="1" stop-color="#39414c"/></linearGradient><linearGradient id="cp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a6a"/><stop offset="1" stop-color="#d92f14"/></linearGradient><linearGradient id="cs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd772"/><stop offset="1" stop-color="#c58a0c"/></linearGradient><linearGradient id="cb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a525d"/><stop offset="1" stop-color="#2a3038"/></linearGradient><pattern id="fib" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0V5" stroke="#fff" stroke-opacity=".22" stroke-width="1.1"/></pattern></defs>',
o='<svg class="bd" viewBox="'+vb+'" role="group" aria-label="'+(side==="f"?"مجسم أمامي":"مجسم خلفي")+(part==="u"?" علوي":part==="l"?" سفلي":"")+'" style="width:100%;max-width:'+w+'px;height:auto;display:block;margin:0 auto;direction:ltr;border-radius:16px">'+df+'<rect width="300" height="530" fill="url(#gbg)"/><ellipse cx="150" cy="524" rx="80" ry="6" fill="#000" opacity=".45"/><path d="M50 527H250" stroke="#2c3b52" stroke-width="2" stroke-linecap="round"/><g class="nb">'+BASE+PA("128,40 130,58 140,68 150,73 160,68 170,58 172,40 170,26 150,20 130,26")+'<ellipse cx="126" cy="44" rx="3" ry="8"/><ellipse cx="174" cy="44" rx="3" ry="8"/></g><path class="hr" d="'+(side==="f"?SM("127,38 126,18 136,6 150,3 168,8 174,20 173,38 170,32 165,22 148,18 135,20 130,28"):SM("125,30 126,12 138,3 158,3 172,12 175,30 172,52 162,62 150,65 138,62 128,52"))+'"/>';
L.forEach(function(r){o+='<g class="mu'+(H.sel===r?" sel":"")+(H.p[r]?" p":H.s[r]?" s2":"")+'"'+(ro?'':' role="button" tabindex="0" aria-pressed="'+(H.sel===r)+'" data-a="ms" data-x="'+r+'"')+' aria-label="'+RG[r].n+'"><title>'+RG[r].n+'</title>'+P[r]+'</g>';if(H.p[r]||H.s[r])o+='<g class="fib" aria-hidden="true">'+P[r]+'</g>'});
if(H.sel&&P[H.sel]&&L.indexOf(H.sel)>=0)o+='<g class="selv" aria-hidden="true">'+P[H.sel]+'</g>';
if(sall&&!ro)L.forEach(function(r){o+='<text class="bt" x="'+LP[r][0]+'" y="'+LP[r][1]+'">'+RG[r].s+'</text>'});
return o+'</svg>'}
function hl(td){var p={},s={},a;if(xsel){a=pr(xsel);if(a)p[a]=1;sc(xsel).forEach(function(r){s[r]=1})}else if(msel){p[msel]=1;(SY[msel]||[]).forEach(function(r){s[r]=1})}else (bxm?BXL:td).forEach(function(r){p[r]=1});return{p:p,s:s,sel:xsel?pr(xsel):msel}}
function tdR(b){var r={};b.steps.forEach(function(x){if(x.k==="e"){var p=pr(x.id);if(p)r[p]=1}});return Object.keys(r)}
function exFor(r){var P=[],S=[],tp=0,ip=0;Object.keys(X).forEach(function(k){var a=pr(k)===r,b=sc(k).indexOf(r)>=0;if(!a&&!b)return;if(a)tp++;if(X[k].w.indexOf(cpw())<0)return;if(!okEx(k)){if(a)ip++;return}(a?P:S).push(k)});return{P:P,S:S,tp:tp,ip:ip}}
function exBtn(k,t){return'<button class="gb" data-a="xo" data-x="'+k+'"><span><b>'+X[k].n+'</b><br><span class="m">'+t+' · '+X[k].w+(tierOf(k)?' · مستوى '+tierOf(k):'')+'</span></span></button>'}
function panel(){
if(xsel)return exCard(xsel);
if(!msel)return'<div class="c m">اضغط على عضلة في المجسم (أو من الأزرار تحته) علشان تشوف وظيفتها والتمارين المرتبطة بيها.</div>';
var R=RG[msel],F=exFor(msel),o='<div class="c"><h2>'+R.n+' <span class="m">('+R.en+')</span>'+(BXL.indexOf(msel)>=0?' <span class="chip or">🥊 مهمة في الملاكمة</span>':'')+'</h2><p><b>وظيفتها:</b> '+R.f+'</p><p><b>دورها في الحركة:</b> '+R.r+'</p><div class="g g3"><button data-a="pl" data-x="g" class="'+(place==="g"?"on":"")+'">تمارين الجيم</button><button data-a="pl" data-x="h" class="'+(place==="h"?"on":"")+'">تمارين البيت</button><button data-a="pl" data-x="c" class="'+(place==="c"?"on":"")+'">تمارين الكاليستنكس</button></div>';
o+='<h2 style="margin-top:10px">تمارين أساسية للعضلة دي</h2>';
if(F.P.length)o+=F.P.map(function(k){return exBtn(k,"أساسية")}).join("");
else o+='<p class="m">'+(F.tp===0?'المكتبة الحالية مفيهاش تمارين مخصصة للعضلة دي.':F.ip?'التمارين الأساسية ليها متجنَّبة حاليًا بسبب ألم أو إصابة مسجّلة عندك.':'مفيش تمارين أساسية ليها '+cpf()+'، جرّب المكان التاني.')+'</p>';
if(F.S.length)o+='<h2 style="margin-top:10px">تمارين بتشغّلها كعضلة مساعدة</h2>'+F.S.map(function(k){return exBtn(k,"مساعدة (تقريبي)")}).join("");
return o+'</div>'}
function exCard(id){var e=X[id],p=pr(id),H=hl([]);
return'<div class="c"><button data-a="xc" style="margin-bottom:8px">← رجوع</button><h2>'+e.n+'</h2>'+fig(e.p,id)+'<div class="tgs">'+tagHtml(id)+'</div>'+(tagsOf(id).some(function(t){return t[0]==="tn"||t[0]==="lg"})?'<p class="m">تصنيف الأوتار والأربطة إرشادي لنوع الحِمل ومش علاج.</p>':'')+'<p>'+e.c+'</p>'+vid(id)+'<div><span class="chip or">أساسية: '+(p?RG[p].n:'كارديو (مش عضلة محددة)')+'</span>'+sc(id).map(function(r){return'<span class="chip bl">مساعدة (تقريبي): '+RG[r].n+'</span>'}).join("")+'<span class="chip">'+e.w+'</span>'+(tierOf(id)?'<span class="chip bl">مستوى '+tierOf(id)+'</span>':'<span class="chip">مش في الجلسات التلقائية</span>')+(e.rv?'<span class="chip or">إرشادي — يحتاج مراجعة مختص</span>':'')+(e.t.length?'<span class="chip or">حذر: '+e.t.map(function(x){return AR[x]}).join("، ")+'</span>':'')+'</div><div class="g g2" style="margin-top:8px"><div class="m" style="text-align:center">أمامي'+body("f",H,110,1)+'</div><div class="m" style="text-align:center">خلفي'+body("b",H,110,1)+'</div></div><p class="m">الأزرق الغامق = العضلة الأساسية، الأزرق الفاتح المتقطع = مساعدة (تقريبي). العضلة المعروضة لا تعني إن التمرين بيعالج ألم أو إصابة في المنطقة دي.</p></div>'}
var PTS={fu:{s:"f",v:"u",n:"علوي أمامي",l:["neck","delts","chest","serr","biceps","forearm","abs","obl"],x:[]},fl:{s:"f",v:"l",n:"سفلي أمامي",l:["hipf","quad","adduct","calf","tib"],x:["abs","obl","forearm"]},bu:{s:"b",v:"u",n:"علوي خلفي",l:["neck","traps","delts","cuff","rhomb","triceps","forearm","lats","lowback"],x:["glutes"]},bl:{s:"b",v:"l",n:"سفلي خلفي",l:["glutes","ham","calf"],x:["lowback"]}};
function bodyCard(td){var H=hl(td),pt=PTS[bs];
return'<div class="c"><h2>اختار عضلة من المجسم</h2><div class="g g2">'+Object.keys(PTS).map(function(k){return'<button data-a="bv" data-x="'+k+'" class="'+(bs===k?"on":"")+'">'+PTS[k].n+'</button>'}).join("")+'</div><div class="b3"><div class="b3i'+bfl(pt)+'" data-vb="'+AN_VB[(pt.s==="f"?"f":"b")+pt.v]+'" data-sd="'+pt.s+'">'+anBody(pt.s,pt.v,H)+'</div></div><div class="lg"><span class="d1">محددة</span><span class="d2">معروضة</span><span class="d3">غير محددة</span></div><p class="m" style="margin:4px 0 0;font-size:.6rem;opacity:.62;text-align:center">الرسم التشريحي: Humanome · Z-Anatomy · CC BY-SA 4.0</p>'+(!msel&&!xsel&&td.length?'<p class="m" style="margin:6px 0 0">الملوّن: عضلات جلسة النهارده.</p>':'')+'<div style="text-align:center;margin-top:6px">'+pt.l.filter(function(r){return RG[r]}).map(function(r){return'<button class="chip'+(H.sel===r?" ok":"")+'" data-a="ms" data-x="'+r+'" style="border:0;cursor:pointer;padding:6px 12px;margin:3px">'+RG[r].n+'</button>'}).join("")+'</div><div class="g g2" style="margin-top:8px"><button data-a="mr">إعادة ضبط التحديد</button><button data-a="sa" class="'+(sall?"on":"")+'">'+(sall?"إخفاء كل العضلات":"إظهار كل العضلات")+'</button></div><p class="m" style="margin:8px 0 0">المجسم تعليمي تقريبي: مش بيمثل الفروق الفردية ومش بيحدد إصابة أو تشخيص، ومش بديل عن تعليمات الأداء.</p></div>'+panel()}
function todayCard(b,R){var n=b.steps.filter(function(x){return x.k==="e"}).length;return'<div class="c"><h2>ماذا سأتمرن اليوم؟</h2><p class="m">'+TY[dtype()].n+' · '+n+' تمارين · حوالي '+Math.round(b.plan/60)+' دقيقة</p>'+(R.length?'<p class="m">العضلات الأساسية: '+R.map(function(r){return RG[r].n}).join("، ")+'</p>':'')+'<button class="p big go" data-a="start">ابدأ الجلسة</button></div>'}
function kb(){Array.from(document.querySelectorAll("[tabindex][data-a]")).forEach(function(b){b.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();A[b.dataset.a](b.dataset.x)}}})}
var md=null,gmsg="";
function calr(){var c=$("calx");if(c){c.innerHTML=T(vCal0());wire()}else draw()}
function dm(keep){var el=$("md"),old=el.querySelector(".ms"),sy=(keep&&old)?old.scrollTop:0;var fa=document.activeElement,fk=(keep&&fa&&el.contains(fa)&&fa.dataset&&fa.dataset.a)?[fa.dataset.a,fa.dataset.x]:null;
if(!md){el.className="";el.innerHTML="";document.body.style.overflow="";return}
el.className="on";el.innerHTML=emo(T('<div class="mb" data-a="mx"></div><div class="ms'+(keep?' nm':'')+'" role="dialog" aria-modal="true" tabindex="-1">'+(md.t==="ex"?mEx(md.id):md.t==="sw"?mSw():md.t==="wl"?mWl():md.t==="bd"?mBd():md.t==="mu"?mMu():md.t==="lg"?mLg():md.t==="gm"?mGym():mGo())+'</div>'));
var n=el.querySelector(".ms");n.scrollTop=sy;wire();document.body.style.overflow="hidden";if(!keep)try{n.focus({preventScroll:true})}catch(e){}if(fk){var q=el.querySelector('[data-a="'+fk[0]+'"]'+(fk[1]!==undefined?'[data-x="'+fk[1]+'"]':""));if(q)try{q.focus({preventScroll:true})}catch(e){}}}
function mEx(id){var e=X[id],p=pr(id),S=sc(id),H={p:{},s:{},sel:p},o;if(p)H.p[p]=1;S.forEach(function(r){H.s[r]=1});
o='<div class="mh"><h2 style="margin:0">'+e.n+'</h2><button data-a="mx" aria-label="إغلاق">✕</button></div>'+(md.back?'<button data-a="xb" style="margin:8px 0">← رجوع</button>':'')+fig(e.p,id)+'<div class="tgs">'+tagHtml(id)+'</div><p>'+e.c+'</p>'+vid(id)+bdFor(id);
o+='<div class="c"><h2>العضلات المستهدفة</h2><p style="margin:4px 0"><b>الأساسية:</b> '+(p?RG[p].n:'كارديو (مش عضلة محددة)')+'</p><p style="margin:4px 0"><b>المساعدة (تقريبي):</b> '+(S.length?S.map(function(r){return RG[r].n}).join("، "):'مفيش')+'</p>'+(p?'<p class="m" style="margin:4px 0">'+RG[p].f+'</p>':'')+'</div>';
o+='<div><span class="chip or">نمط الحركة: '+pat(id)+'</span>'+(regNames(id).length?'<span class="chip bl">'+regNames(id).join(" / ")+'</span>':'')+'<span class="chip">'+e.w+'</span>'+(tierOf(id)?'<span class="chip bl">مستوى '+tierOf(id)+'</span>':'<span class="chip">مش في الجلسات التلقائية</span>')+(e.rv?'<span class="chip or">إرشادي — يحتاج مراجعة مختص</span>':'')+(e.t.length?'<span class="chip or">حذر: '+e.t.map(function(x){return AR[x]}).join("، ")+'</span>':'')+'</div>';
o+='<div class="g g2" style="margin-top:8px"><div class="m" style="text-align:center">أمامي'+body("f",H,110,1)+'</div><div class="m" style="text-align:center">خلفي'+body("b",H,110,1)+'</div></div><div class="lg"><span class="p1">أساسية</span><span class="s1">مساعدة (تقريبي)</span></div><p class="m">المجسم تعليمي تقريبي. العضلة المعروضة لا تعني إن التمرين بيعالج ألم أو إصابة في المنطقة دي.</p>';
return o+addBtn(id)}
function mGo(){var o='<div class="mh"><h2 style="margin:0">ابدأ التمرين</h2><button data-a="mx" aria-label="إغلاق">✕</button></div><p class="m" style="margin:6px 0 0">اختياراتك الحالية: '+D.goals.map(function(g){return GL[g].n}).join(" + ")+' · '+cpn()+' · '+TY[dtype()].n+' — تقدر تبدأ على طول من الزر اللي تحت.</p>',gm=gmsg;gmsg="";
o+=phCard()+goalsUI(gm);
o+='<h2 class="sec">2) مكان التمرين</h2><div class="g g3"><button data-a="pl" data-x="h" class="'+(place==="h"?"on":"")+'">🏠 البيت (من غير أدوات)</button><button data-a="pl" data-x="g" class="'+(place==="g"?"on":"")+'">🏋️ الجيم</button><button data-a="pl" data-x="c" class="'+(place==="c"?"on":"")+'">🤸 كاليستنكس</button></div>'+(place==="c"?'<p class="m">🤸 تمارين بوزن الجسم بتدرّج من السهل للصعب. من المستوى الثاني هتحتاج بار عقلة وبارين متوازي (أو كرسيين ثابتين)، والمستوى الأول يتعمل من غير أدوات تقريبًا.</p>':'')+'';
var rec=cyc()[D.n%cyc().length];
o+='<h2 class="sec">3) نوع الجلسة</h2><div class="g g2">'+Object.keys(TY).map(function(k){var cur=dtype()===k;return'<button data-a="dt" data-x="'+k+'" class="'+(cur?"on":"dis")+'" aria-pressed="'+cur+'">'+TY[k].n+(cur?" ⭐":" 🔒")+'<br><span class="m">'+TY[k].d+'</span></button>'}).join("")+'</div><p class="m" style="margin:4px 0 0">نظام صارم: نوع الجلسة بيتحدد حسب ترتيب برنامجك ومش بيتغيّر يدويًا. الدفع والسحب والرجل بيتوزعوا جوه التمارين نفسها. تقسيم المناطق تقديري ويحتاج مراجعة مدرب.</p>';
var b=build(),ex=b.steps.filter(function(x){return x.k==="e"||(x.k==="t"&&x.id)});
o+='<h2 class="sec">4) التمارين المطلوبة لكل هدف</h2>'+(b.ty!==dtype()?'<div class="warn">هدفك محتاج تمارين أكتر من النوع ده، فاتحوّلت الجلسة لـ«'+TY[b.ty].n+'».</div>':'');
D.goals.forEach(function(g){var it=ex.filter(function(x){return x.gs.indexOf(g)>=0});
o+='<div class="c"><h2>'+GL[g].i+' '+GL[g].n+'</h2>'+(g==="fail"?'<p class="m" style="margin:0 0 6px">بتتطبق على آخر مجموعة في تمرين أو اتنين بس في الجلسة (تمارين العزل والأجهزة)، ومش بتتكرر لنفس التمرين قبل 48 ساعة. مش بتتطبق على السكوات والتمارين بالثواني ولا على تمرين فيه ألم مسجّل. وقّف لما شكل الحركة يبوظ، مش لحد الألم.</p>':'')+
(it.length?it.map(function(x){var e=X[x.id];return'<button class="gb" data-a="xo" data-x="'+x.id+'"><span><b>'+e.n+'</b>'+(x.gs.length>1?' <span class="chip ok">مشترك</span>':'')+(x.fl?' <span class="chip or">⚡ فشل</span>':'')+'<br><span class="m">'+(x.k==="t"?Math.round(x.sec/60)+' دقيقة':x.sets+' × '+(e.u?"20 ثانية":x.reps))+' · '+pat(x.id)+(pr(x.id)?' · '+RG[pr(x.id)].n:'')+'</span></span></button>'}).join(""):'<p class="m">مفيش تمارين لهدف ده مع النوع والمكان المختارين، جرّب نوع تاني.</p>')+'</div>'});
o+='<p class="m">⏱ حوالي '+Math.round(b.plan/60)+' دقيقة. اضغط على أي تمرين تشوف عضلاته.</p>';
if(recWarn)o+='<div class="warn">اتمرنت نفس العضلات إمبارح. الأفضل راحة أو كارديو خفيف.</div>';
return o+'<div class="sticky"><button class="p big go" data-a="start" style="width:100%">ابدأ الجلسة ◀</button></div>'}
function addBtn(id){return(ses&&ses.steps&&ses.ph&&ses.ph!=="d"&&X[id].w.indexOf(cpw())>=0&&okEx(id)&&!ses.steps.some(function(x){return x.id===id}))?'<button class="p big" data-a="adx" data-x="'+id+'" style="margin-top:8px">➕ أضفه للجلسة الحالية</button>':""}
function mSw(){var st=ses.steps[ses.i],used=ses.steps.map(function(x){return x.id}),pp=cpw(),c=Object.keys(X).filter(function(id){return id!==st.id&&used.indexOf(id)<0&&pr(id)&&X[id].w.indexOf(pp)>=0&&okEx(id)&&!D.pf[id]&&(st.rg?inR(id,st.rg):pat(id)===pat(st.id))});
c.sort(function(a,b){return(pr(b)===pr(st.id))-(pr(a)===pr(st.id))});
var o='<div class="mh"><h2 style="margin:0">بدّل التمرين</h2><button data-a="mx" aria-label="إغلاق">✕</button></div><p class="m">بدائل لنفس المنطقة والمكان ("'+cpn()+'"). التمرين الحالي: <b>'+X[st.id].n+'</b></p>';
c.slice(0,14).forEach(function(id){o+='<button class="gb" data-a="swp" data-x="'+id+'"><span><b>'+X[id].n+'</b><br><span class="m">'+pat(id)+' · '+RG[pr(id)].n+(X[id].rv?' · إرشادي':'')+'</span></span></button>'});
return c.length?o:o+'<p class="m">مفيش بدائل متاحة دلوقتي.</p>'}
function mWl(){return'<div class="mh"><h2 style="margin:0">أهلًا بيك في FITZONE</h2></div><div class="c"><h2>إزاي بيشتغل؟</h2><p>1) اضغط «ابدأ التمرين» واختار هدفك (لحد هدفين) ومكانك (بيت أو جيم).</p><p>2) التطبيق بيبني جلسة مناسبة، وانت بتقيّم كل تمرين (سهل / مناسب / صعب) فبيظبط الجلسة الجاية.</p><p>3) اضغط على أي تمرين تشوف عضلاته الأساسية والمساعدة، وتقدر تبدّله أثناء الجلسة.</p></div><div class="c"><h2>مهم قبل ما تبدأ</h2><p class="m" style="margin:0">التطبيق إرشادي ومش بديل عن الدكتور أو المدرب. وقّف فورًا لو حسيت بألم حاد أو دوخة أو ضيق نفس. وملّي «بياناتي» مرة واحدة قبل أول جلسة.</p></div><button class="p big go" data-a="wlok">فهمت، يلا نبدأ</button>'}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&md){md=null;dm()}});
var ICO={h:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',l:'<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>',n:'<path d="M12 7c-2-2-6-1-6 4 0 5 3 9 6 9s6-4 6-9c0-5-4-6-6-4z"/><path d="M12 7c0-2 1-4 3-4"/>',u:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',p:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>',g:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'};
window.COACH_ADS=window.COACH_ADS||[];window.COACH_CFG=window.COACH_CFG||{adPlaceholder:false};
var nfNew={},nfArm=0;
function nid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
function agoT(ts){var m=Math.floor((Date.now()-ts)/6e4);if(m<1)return"دلوقتي";if(m<60)return"من "+m+" دقيقة";var h=Math.floor(m/60);if(h<24)return"من "+h+" ساعة";return"من "+Math.floor(h/24)+" يوم"}
function notify(t,b,o){o=o||{};D.nt.unshift({id:nid(),t:String(t||"").slice(0,80),b:String(b||"").slice(0,400),ts:Date.now(),r:0,k:o.k||"info"});if(D.nt.length>50)D.nt.length=50;save();tbRender()}
function addGift(g){g=g||{};var o={id:nid(),t:String(g.t||"").slice(0,80),d:String(g.d||"").slice(0,300),i:String(g.i||"🎁").slice(0,4),ts:Date.now(),x:+g.x||0,c:0};D.gf.unshift(o);if(D.gf.length>100)D.gf.length=100;save();if(!g.silent)notify("🎁 هدية جديدة",o.t||"وصلتك هدية");tbRender();return o.id}
window.coachNotify=notify;window.coachGift=addGift;
function nUnread(){return D.nt.filter(function(x){return!x.r}).length}
function gAvail(){var n=Date.now();return D.gf.filter(function(g){return!g.c&&(!g.x||g.x>n)}).length}
var IC={bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
dumb:'<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
pad:'<path d="M7 8h10a5 5 0 0 1 4.5 7.2l-.7 1.5a2 2 0 0 1-3.4.3L16 15H8l-1.4 2a2 2 0 0 1-3.4-.3l-.7-1.5A5 5 0 0 1 7 8z"/><path d="M8.5 12h2M9.5 11v2M15.5 12h.01M14 13.5h.01"/>',
note:'<path d="M9 18V6l10-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
batt:'<rect x="2" y="8" width="16" height="9" rx="2"/><path d="M21 11v3"/><path d="M5.5 11.5v2M8.5 11.5v2"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9z"/><path d="M9 11h6M9 15h4"/>',
medal:'<circle cx="12" cy="15" r="5"/><path d="M9 3l3 6 3-6"/>',
target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/>',
moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
sig:'<path d="M4 18v-3M9 18v-6M14 18v-9M19 18V6"/>',
drop:'<path d="M12 3.5s5 5.6 5 9a5 5 0 0 1-10 0c0-3.4 5-9 5-9z"/>',
check:'<path d="M4.5 12.5l5 5 10-11"/>',
play:'<path d="M8 5.5v13l11-6.5z"/>',
pause:'<path d="M9 5.5v13M15 5.5v13"/>',
arrowL:'<path d="M20 12H4.5M10.5 5.5 4 12l6.5 6.5"/>',
bolt:'<path d="M13 3 6.5 13H11l-1 8 7.5-10.5H13z"/>',
fist:'<path d="M6 11V7.5a1.5 1.5 0 0 1 3 0V7a1.5 1.5 0 0 1 3 0v.5a1.5 1.5 0 0 1 3 0V11"/><path d="M6 11c-1.2 1.6-1.6 3-1.4 4.6.3 2.3 2 3.9 4.4 3.9h3.4c2.6 0 4.6-2 4.6-4.6V10a1.5 1.5 0 0 0-3 0"/>',
body:'<circle cx="12" cy="4.5" r="1.8"/><path d="M12 6.5v6M8 9h8M9.5 20l2.5-4 2.5 4"/>',
chain:'<path d="M10 13.5a3.5 3.5 0 0 1 0-5l2-2a3.5 3.5 0 0 1 5 5l-1 1"/><path d="M14 10.5a3.5 3.5 0 0 1 0 5l-2 2a3.5 3.5 0 0 1-5-5l1-1"/>',
repeat:'<path d="M4 9.5A4.5 4.5 0 0 1 8.5 5H18l-2.5-2.5M20 14.5A4.5 4.5 0 0 1 15.5 19H6l2.5 2.5"/>',
zzz:'<path d="M4 6h6l-6 6h6M13 13h5l-5 5h5M16 4h4l-4 3.5h4"/>',
globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5S14.4 18.2 12 20.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5z"/>',
flame:'<path d="M12 3.5c3 3.2 5 6 5 9.2A5 5 0 0 1 7 12.7C7 9.5 9 6.7 12 3.5z"/><path d="M12 20.5a2.4 2.4 0 0 0 2.4-2.4c0-1.5-2.4-3.6-2.4-3.6s-2.4 2.1-2.4 3.6A2.4 2.4 0 0 0 12 20.5z"/>',
trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3"/><path d="M12 14v3M9 20h6"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',set:'<path d="M4 6h10"/><path d="M18 6h2"/><circle cx="16" cy="6" r="2"/><path d="M4 12h2"/><path d="M10 12h10"/><circle cx="8" cy="12" r="2"/><path d="M4 18h10"/><path d="M18 18h2"/><circle cx="16" cy="18" r="2"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'};
function ico(k,z){return'<svg viewBox="0 0 24 24" width="'+(z||22)+'" height="'+(z||22)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'}
var EMSVG={};
function emo(html){if(!html)return html;return String(html).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{23E9}-\u{23FA}\u{25A0}-\u{25FF}\u{2713}\u{2714}]\uFE0F?/gu,function(c){var k=c.replace(/\uFE0F/,""),v=EMSVG[k];return v?'<svg class="eic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px;margin-inline-end:4px">'+v+'</svg>':c})}
EMSVG["\u{1F3CB}"]=IC.dumb;EMSVG["\u{1F3AE}"]=IC.pad;EMSVG["\u{1F3B5}"]=IC.note;EMSVG["\u{1F381}"]=IC.gift;
EMSVG["\u{1F50B}"]=IC.batt;EMSVG["\u{1F4C5}"]=IC.cal;EMSVG["\u{1F4CB}"]=IC.clip;EMSVG["\u{1F3C5}"]=IC.medal;
EMSVG["\u{1F3AF}"]=IC.target;EMSVG["\u{1F319}"]=IC.moon;EMSVG["\u{23F1}"]=IC.clock;EMSVG["\u{1F4F6}"]=IC.sig;
EMSVG["\u{1F4A7}"]=IC.drop;EMSVG["\u{1F3C6}"]=IC.trophy;EMSVG["\u{26A1}"]=IC.bolt;EMSVG["\u{1F525}"]=IC.flame;EMSVG["\u2713"]=IC.check;EMSVG["\u2714"]=IC.check;EMSVG["\u2190"]=IC.arrowL;EMSVG["\u25B6"]=IC.play;EMSVG["\u23F8"]=IC.pause;EMSVG["\u{1F94A}"]=IC.fist;EMSVG["\u{1F9CD}"]=IC.body;EMSVG["\u{1F9F5}"]=IC.chain;EMSVG["\u{1F517}"]=IC.chain;EMSVG["\u{1F501}"]=IC.repeat;EMSVG["\u{1F4A4}"]=IC.zzz;EMSVG["\u{1F310}"]=IC.globe;
function tbRender(){var e=$("tb");if(!e||!D)return;var wd=wkData(),st=strk(),nu=nUnread(),ga=gAvail(),
h='<div class="tbi"><button class="tstk" data-a="go" data-x="c" aria-label="السلسلة — '+st+' أيام"><svg class="lgi" viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M12 3.6 20.2 10v9.6a1.2 1.2 0 0 1-1.2 1.2H5a1.2 1.2 0 0 1-1.2-1.2V10L12 3.6Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><rect x="7" y="12.3" width="2.6" height="5.3" rx="1" fill="currentColor"/><rect x="14.4" y="12.3" width="2.6" height="5.3" rx="1" fill="currentColor"/><rect x="9.2" y="14.1" width="5.6" height="1.8" rx=".9" fill="currentColor"/></svg><b>'+st+'</b><span class="tdots" aria-hidden="true">'+wd.map(function(x){return'<i class="'+(x.done?"d ":"")+(x.td?"t":"")+'"></i>'}).join("")+'</span></button><button class="ib" data-a="nf" aria-label="الإشعارات">'+ico("bell")+(nu?'<i class="bdg">'+(nu>9?"9+":nu)+'</i>':"")+'</button><button class="ib" data-a="gf" aria-label="الهدايا">'+ico("gift")+(ga?'<i class="bdg">'+(ga>9?"9+":ga)+'</i>':"")+'</button><button class="ib" data-a="go" data-x="u" aria-label="الإعدادات">'+ico("set")+'</button></div>';
e.innerHTML=emo(T(h));Array.from(e.querySelectorAll("[data-a]")).forEach(function(b){b.onclick=function(){A[b.dataset.a](b.dataset.x)}})}
function vNot(){var L=D.nt,o='<button data-a="hm" style="margin-bottom:8px">← رجوع</button><h1>🔔 الإشعارات</h1>';
if(!L.length)return o+'<div class="c"><p class="m">مفيش إشعارات دلوقتي. هنا هتظهر رسائل التطبيق والتنبيهات المهمة.</p></div>';
o+='<button data-a="nfx" style="margin-bottom:8px">'+(Date.now()-nfArm<4000?"اضغط تاني للتأكيد":"مسح الكل")+'</button>';
L.forEach(function(x){o+='<div class="c"'+(nfNew[x.id]?' style="border-color:var(--a)"':'')+'><b>'+esc(x.t)+'</b>'+(nfNew[x.id]?' <span class="chip or">جديد</span>':'')+(x.b?'<p style="margin:4px 0">'+esc(x.b)+'</p>':'')+'<span class="m">'+agoT(x.ts)+'</span></div>'});return o}
function vGf(){var L=D.gf,n=Date.now(),o='<button data-a="hm" style="margin-bottom:8px">← رجوع</button><h1>🎁 هداياك</h1>';
if(!L.length)return o+'<div class="c"><p class="m">لسه مفيش هدايا. أي هدية هتوصلك هتظهر هنا.</p></div>';
L.forEach(function(g){var ex=!g.c&&g.x&&g.x<=n;o+='<div class="c"><div style="display:flex;gap:10px;align-items:center"><span style="font-size:1.8rem">'+esc(g.i)+'</span><div style="flex:1"><b>'+esc(g.t||"هدية")+'</b>'+(g.d?'<p class="m" style="margin:2px 0">'+esc(g.d)+'</p>':'')+'<span class="m">'+agoT(g.ts)+(g.x&&!g.c?' · ينتهي '+new Date(g.x).toLocaleDateString(LANG==="en"?"en":"ar-EG"):'')+'</span></div></div><div style="margin-top:8px">'+(g.c?'<span class="chip ok">✓ تم الاستلام</span>':ex?'<span class="chip">انتهت</span>':'<button class="p" data-a="gfc" data-x="'+esc(g.id)+'">استلام</button>')+'</div></div>'});return o}
function adSlot(){if(!ses||(ses.ph!=="r"&&ses.ph!=="f"))return"";var C=window.COACH_CFG||{},L=window.COACH_ADS||[],a=L.length?L[((ses.rn||1)-1+(D.n||0))%L.length]:null,h=a&&+a.h>=50?Math.min(280,+a.h):100,inner;
if(a&&a.iframe&&/^https:\/\//i.test(a.iframe))inner='<iframe src="'+esc(a.iframe)+'" title="إعلان" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" style="height:'+h+'px"></iframe>';
else if(a&&a.html)inner=String(a.html);
else if(a&&a.img&&/^(https:\/\/|data:image\/)/i.test(a.img)){var im='<img width="320" height="'+h+'" decoding="async" src="'+esc(a.img)+'" alt="'+esc(a.alt||"إعلان")+'" loading="lazy">';inner=a.href&&/^https:\/\//i.test(a.href)?'<a href="'+esc(a.href)+'" target="_blank" rel="noopener noreferrer sponsored">'+im+'</a>':im}
else if(C.adPlaceholder!==false)inner='<span class="adp">مساحة إعلانية (320×100)</span>';else return"";
return'<div class="ads" style="height:'+h+'px" role="complementary" aria-label="إعلان" style="min-height:'+h+'px"><span class="adl">إعلان</span>'+inner+'</div>'}
function navL(){Array.from($("nav").children).forEach(function(b,i){var sp=b.querySelector("span");if(sp&&TABS[i])sp.textContent=T(TABS[i][1])})}
var TABS=[["h","الرئيسية"],["l","التمارين"],["p","البرامج"],["n","التغذية"],["g","التقدم"],["u","بياناتي"]];
window.navGo=function(v){var n=$("nav");if(!n)return;for(var i=0;i<n.children.length;i++){if(n.children[i].dataset.v===v){n.children[i].click();return}}};
TABS.forEach(function(t){var b=document.createElement("button");b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+ICO[t[0]]+'</svg><span>'+t[1]+'</span>';b.dataset.v=t[0];b.onclick=function(){view=t[0]==="h"&&ses&&ses.ph!=="d"?"s":t[0];document.body.classList.remove("drw");draw()};$("nav").appendChild(b)});
(function(){var nv=$("nav");var bn=document.createElement("div");bn.className="drbn";bn.innerHTML="<b>مفيش جيم؟</b><span>اتمرن في أي مكان، في أي وقت</span>";nv.appendChild(bn);var sp=document.createElement("div");sp.className="drsp";nv.appendChild(sp);var st=document.createElement("button");st.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-1.6-2-3.4-2.3 1a7 7 0 0 0-1.7-1L14.5 3h-4l-.4 2.5a7 7 0 0 0-1.7 1l-2.3-1-2 3.4 2 1.6a7 7 0 0 0 0 2l-2 1.6 2 3.4 2.3-1a7 7 0 0 0 1.7 1l.4 2.5h4l.4-2.5a7 7 0 0 0 1.7-1l2.3 1 2-3.4-2-1.6a7 7 0 0 0 .1-1z"/></svg><span>الإعدادات</span>';st.dataset.v="u";st.onclick=function(){view="u";document.body.classList.remove("drw");draw()};nv.appendChild(st);var lo=document.createElement("button");lo.className="drbt2";lo.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3"/><path d="M10 17l5-5-5-5"/><path d="M15 12H4"/></svg><span>تسجيل الخروج</span>';lo.onclick=function(){document.body.classList.remove('drw');A.lo()};nv.appendChild(lo)})();
var BNAV=[["l","التمارين",0],["m3d","الخريطة",1],["n","التغذية",2],["g","التقدم",3],["u","بياناتي",4]];
(function(){var bar=document.createElement("div");bar.id="bnav";
BNAV.forEach(function(t){
var b=document.createElement("button");b.dataset.v=t[0];b.dataset.l=t[1];
b.setAttribute("aria-label",t[0]==="m3d"?"الخريطة العضلية":t[1]);
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(t[2]===1?IC.body:ICO[t[0]])+'</svg><span>'+t[1]+'</span>';
b.onclick=function(){view=(t[0]==="m3d")?"m3d":t[0];document.body.classList.remove("drw");draw()};
bar.appendChild(b)});
document.body.appendChild(bar);window.__bnav=bar;
setTimeout(function(){document.documentElement.style.setProperty("--bnavH",Math.round(bar.getBoundingClientRect().height)+"px")},0)})();
var lastV=null;
function applyTheme(){var t=(D&&D.th)||"d",r=document.documentElement;if(t==="a")r.removeAttribute("data-theme");else r.setAttribute("data-theme",t==="l"?"light":"dark");var mt=document.querySelector("meta[name=theme-color]");if(mt){var dk2=t==="d"||(t==="a"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);mt.setAttribute("content",dk2?"#1c1f23":"#e9ebed")}}
function draw(){if(view!=="m3d"&&window.__m3d){try{window.__m3d.destroy()}catch(e){}window.__m3d=null}(D.myx||[]).forEach(myReg);applyTheme();muUI();gpSync();applyLang();navL();tbRender();
var sy=window.pageYOffset||0,ch=lastV!==view,fa=document.activeElement,fk=(fa&&fa.dataset&&fa.dataset.a&&fa.dataset.x!==undefined)?[fa.dataset.a,fa.dataset.x]:null;lastV=view;
Array.from($("nav").children).forEach(function(b){b.classList.toggle("on",b.dataset.v===(view==="s"?"h":view==="mn"?"n":view==="m3d"?"l":view))});
if(window.__bnav){var cv=(view==="s"||view==="h")?"l":(view==="mn")?"n":view;Array.prototype.forEach.call(window.__bnav.children,function(b){b.classList.toggle("on",b.dataset.v===cv);var sp=b.querySelector("span");if(sp)sp.textContent=T(b.dataset.l)})}
var ph="";if(view==="s"&&ses)ph=(ses.ph==="w"||ses.ph==="tm")?"w":(ses.ph==="r"||ses.ph==="f")?"r":"";
document.body.setAttribute("data-ph",ph);document.body.classList.add("hm");
$("app").className=ch?"an":"";
$("app").innerHTML=emo(T((saveErr?'<div class="warn">⚠ مقدرناش نحفظ بياناتك على الجهاز (المساحة ممتلئة أو التخزين مقفول). صدّر نسخة احتياطية من «بياناتي» دلوقتي.</div>':"")+{h:vHome,s:vSes,c:vCal,l:vLib,p:vPrograms,n:vNut,g:vProgress,mn:vMenu,u:vMe,nf:vNot,gf:vGf,ar:vArena,on:vOnb,m3d:vMap3d}[view]()));wire();
window.scrollTo(0,ch?0:sy);
if(fk&&!ch){var n=document.querySelector('#app [data-a="'+fk[0]+'"][data-x="'+fk[1]+'"]');if(n)try{n.focus({preventScroll:true})}catch(e){}}sesSave()}
function wire(){kb();rcBind();pgDraw();rmBind();Array.from(document.querySelectorAll("[data-a]")).forEach(function(b){b.onclick=function(){A[b.dataset.a](b.dataset.x)}});var k=$("kg");if(k)k.oninput=function(){ses.kg=parseFloat(k.value)||0};var q=$("fr");if(q)q.oninput=function(){ses.fr=parseInt(q.value)||0};var ls=$("ls");if(ls)ls.oninput=function(){lq=ls.value;$("ll").innerHTML=T(libList());wire()};var sn=$("sn");if(sn)sn.oninput=function(){ses.note=sn.value};mbind();b3fx();if(view==="m3d")m3dBoot();var m3g=$("m3dgo");if(m3g)m3g.onclick=m3dGo;var m3x=$("m3dx");if(m3x)m3x.onclick=function(){m3dPick(null);if(window.__m3d)window.__m3d.clear()}}
function blocked(){var p=D.p;return!p||p.age<18||p.risk.some(function(r){return r!=="ed"})}
function ndn(){if(!D.days||!D.days.length)return"";var t=new Date().getDay(),i,x;for(i=1;i<=7;i++){x=(t+i)%7;if(D.days.indexOf(x)>=0){var f=DAYS.filter(function(d){return d[0]===x})[0];return f?f[1]:""}}return""}
function wkData(){var d=new Date(),s0=new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+1)%7),o=[],i,x,k;for(i=0;i<7;i++){x=new Date(s0.getFullYear(),s0.getMonth(),s0.getDate()+i);k=dk(x);o.push({dow:x.getDay(),done:!!D.log[k],plan:D.days.indexOf(x.getDay())>=0,td:k===dk(),past:k<dk()})}return o}
function strk(){var n=0,d=new Date(),i,x,k;for(i=0;i<400;i++){x=new Date(d.getFullYear(),d.getMonth(),d.getDate()-i);k=dk(x);if(D.log[k])n++;else if(D.days.indexOf(x.getDay())>=0&&i>0)break}return n}
var DLT={6:"س",0:"ح",1:"ن",2:"ث",3:"ر",4:"خ",5:"ج"};
function barSvg(wd){var n=Math.min(6,Math.max(1,D.days.length||1)),dn=wd.filter(function(x){return x.done}).length,nt=wd.some(function(x){return x.td&&x.plan&&!x.done}),
P=[["#ff5b3d",20,96],["#5b9cff",17,88],["#f5c33b",14,80],["#3dcf8e",11,70],["#f2efe9",8,58],["#8a9199",6,46]],g="",x=222,i;
for(i=0;i<n;i++){var p=P[i],w=p[1],h=p[2],y=60-h/2,fl=i<dn,nx=i===dn&&nt;
[x,340-x-w].forEach(function(rx){g+=fl?'<rect x="'+rx+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+p[0]+'" stroke="rgba(0,0,0,.3)" stroke-width="1"/><rect x="'+(rx+2)+'" y="'+(y+4)+'" width="'+Math.max(2,w/4)+'" height="'+(h-8)+'" rx="1.5" fill="#fff" opacity=".3"/>':'<rect x="'+rx+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="none" stroke="'+(nx?"var(--t)":"var(--l2)")+'" stroke-width="'+(nx?2:1.5)+'"'+(nx?"":' stroke-dasharray="4 3"')+'/>'});x+=w+3}
return'<svg class="brbl" viewBox="0 0 340 120" role="img" aria-label="'+dn+' / '+n+'"><defs><pattern id="knl" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="4" fill="#9aa1a9"/><rect width="2" height="4" fill="#767e87"/></pattern></defs><rect x="6" y="56" width="328" height="8" rx="4" fill="url(#knl)"/><rect x="212" y="52" width="10" height="16" rx="2" fill="#6e757d"/><rect x="118" y="52" width="10" height="16" rx="2" fill="#6e757d"/>'+g+'<rect x="'+x+'" y="48" width="7" height="24" rx="2" fill="#6e757d"/><rect x="'+(333-x)+'" y="48" width="7" height="24" rx="2" fill="#6e757d"/></svg>'}
function vHome(){
var h=new Date().getHours(),gr=h<12?"صباح الخير":h<17?"أهلًا بيك":"مساء الخير",
top='<div class="m">'+gr+(D.nm?" يا "+esc(D.nm):"")+'</div>',
hl='<h1 class="hl">جاهز تبني قوتك؟</h1>';
if(!D.p)return top+hl
+'<div class="c"><h2 style="margin-top:0">ابدأ إعدادك</h2><p>4 أسئلة قصيرة (السن، الطول، الوزن، وأيام التمرين) — مرة واحدة بس. بعدها التطبيق يبني أول جلسة ويكتب خطة التغذية على مقاسك.</p><button class="p big" data-a="go" data-x="on">ابدأ الإعداد</button></div>'
+'<div class="c" style="opacity:.5"><h2 style="margin-top:0">تمرين اليوم</h2><p class="m">هيتحدد بعد الإعداد على حسب هدفك وأيامك.</p></div>'
+'<div class="c" style="opacity:.5"><h2 style="margin-top:0">تقدم الأسبوع</h2><p class="m">0 من 0 جلسة — بيبدأ يتحسب من أول جلسة.</p></div>'
+'<div class="c" style="opacity:.5"><h2 style="margin-top:0">سجل الحالة</h2><p class="m">بتسجّل نومك وإجهادك بعد كل جلسة، والتطبيق يظبط الجلسة الجاية عليه.</p></div>';
if(blocked())return top+'<h1>الجلسات</h1><div class="warn">بياناتك بتقول إن الأفضل تستشير دكتور قبل ما تبدأ أي تمرين. التطبيق بيقلل المخاطر بس مش بيشخّص ومش بديل عن الدكتور. راجع بياناتك، ولو الدكتور قال إن التمرين آمن ارجع علّم الأسئلة من جديد.</div><button class="p big" data-a="nv" data-x="u" style="width:100%;margin-top:10px">عدّل بياناتي</button>';
var wd=wkData(),pn=D.days.length||1,dn=wd.filter(function(x){return x.done}).length,pct=Math.min(100,Math.round(dn/pn*100)),done=D.log[dk()],pd=D.days.indexOf(new Date().getDay())>=0,run=ses&&ses.ph!=="d",
b=build(),tr=tdR(b),n=b.steps.filter(function(x){return x.k==="e"}).length;
var o=top+'<div class="top">'+hl+'</div>';
o+='<div class="tw"><svg class="bg" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90" fill="none" stroke="var(--work)" stroke-width="16" opacity=".9"/><circle cx="100" cy="100" r="68" fill="none" stroke="var(--l2)" stroke-width="2"/><circle cx="100" cy="100" r="48" fill="none" stroke="var(--l)" stroke-width="2"/><circle cx="100" cy="100" r="16" fill="var(--bg)" stroke="var(--l2)" stroke-width="3"/></svg><div class="twc"><div>'+
(done?'<span class="chip ok">✓ اتمرنت النهارده</span>':pd?'<span class="chip">📅 يوم تمرين</span>':'<span class="chip">📅 أقرب يوم: '+ndn()+'</span>')+'</div><h2>'+TY[b.ty].n+'</h2><div class="m">'+D.goals.map(function(g){return GL[g].i+" "+GL[g].n}).join(" · ")+'</div><div class="m">⏱ '+Math.round(b.plan/60)+' دقيقة · 📶 مبتدئ · '+n+' تمارين</div>'+(tr.length?'<div class="m">العضلات: '+tr.map(function(r){return RG[r].n}).join("، ")+'</div>':'')+
'<div class="twb"><button class="st" data-a="'+(run?"rs":"og")+'">'+(run?"كمّل الجلسة":"ابدأ التمرين")+' ◀</button>'+(run?'':'<button class="qk" data-a="start">⚡ بدء سريع</button>')+'</div></div></div>';
if(!done&&!pd)o+='<p class="m">النهارده مش يوم تمرين في جدولك. أقرب يوم ليك '+ndn()+' — أو ابدأ دلوقتي لو حابب.</p>';
o+=injCard()+(dl()?'<div class="warn" style="border-color:var(--gold);background:var(--soft)">🌿 <b>أسبوع تخفيف:</b> مجموعات أقل ونفس الأوزان علشان الجسم يتعافى. ماتزوّدش الحمل الأسبوع ده.</div>':'')+(recWarn?'<div class="warn">اتمرنت نفس العضلات إمبارح. الأفضل راحة أو كارديو خفيف.</div>':'');
if(inj().length)o+='<p class="m">بنتجنب التمارين اللي بتضغط على: '+inj().map(function(x){return AR[x]}).join("، ")+'</p>';
o+='<div class="c wkc"><div class="wp"><div><h2>التقدم الأسبوعي</h2><div class="m"><bdi dir="ltr">'+dn+' / '+D.days.length+'</bdi> تمارين مكتملة</div></div><b class="pct">'+pct+'%</b></div>'+barSvg(wd)+'<div class="wd">'+
wd.map(function(x){return'<div class="'+(x.done?"d ":"")+(x.td?"t ":"")+(x.plan&&!x.done&&!x.past?"pl":"")+'"><i>'+(x.done?"✓":"")+'</i><b style="font-weight:600">'+DLT[x.dow]+'</b></div>'}).join("")+'</div></div>';
o+=rdCard()+rtCard();if(rmOn()||rmSoon())o+=rmCard();
return o+bkNudge()+gpHome()+bdHome()+lgHome()+muHome()+wtCard()+'<p class="m">خطة الأسبوع: '+wkPlan()+'</p>'}
function vCal(){return'<div id="calx">'+vCal0()+'</div>'+vProg()}
function vCal0(){
var y=cm.getFullYear(),m=cm.getMonth(),off=(new Date(y,m,1).getDay()+1)%7,dim=new Date(y,m+1,0).getDate(),td=dk(),pre=y+"-"+String(m+1).padStart(2,"0");
var o='<h2 style="margin:16px 0 6px;font-size:1.2rem">السجلات والتقويم</h2><div class="c"><div class="calh"><button data-a="cm" data-x="-1">›</button><b>'+MN[m]+' '+y+'</b><button data-a="cm" data-x="1">‹</button></div><div class="cg">';
"س ح ن ث ر خ ج".split(" ").forEach(function(d){o+='<div class="dh">'+d+'</div>'});
for(var i=0;i<off;i++)o+='<span></span>';
for(i=1;i<=dim;i++){var d=new Date(y,m,i),k=dk(d),lg=D.log[k],pl=D.days.indexOf(d.getDay())>=0,c,ic;
if(lg){c="done";ic="✓"}else if(pl){c=k<td?"miss":"plan";ic=k<td?"·":"•"}else{c="rest";ic="💤"}
o+='<button class="cd '+c+(k===td?" td":"")+'" data-a="sd" data-x="'+k+'"><span>'+i+'</span><i>'+ic+'</i></button>'}
var ks=Object.keys(D.log).filter(function(k){return k.indexOf(pre)===0}),mins=0;ks.forEach(function(k){mins+=D.log[k].m||0});
o+='</div><div class="lg"><span class="a">اتمرنت</span><span class="c">يوم تمرين جاي</span><span class="b">راحة</span></div></div>';
o+='<div class="c"><h2>الشهر ده</h2><div class="g g3" style="text-align:center"><div class="m">جلسات<br><b style="font-size:1.4rem;color:var(--o)">'+ks.length+'</b></div><div class="m">دقايق تمرين<br><b style="font-size:1.4rem;color:var(--a)">'+mins+'</b></div><div class="m">أيام راحة أسبوعيًا<br><b style="font-size:1.4rem;color:var(--a)">'+(7-D.days.length)+'</b></div></div></div>';
if(sel){var l=D.log[sel],sd=new Date(sel+"T12:00:00"),pl2=D.days.indexOf(sd.getDay())>=0;
o+='<div class="c"><h2>'+sel+'</h2>'+(l?'<p>✓ اتمرنت'+(l.ss&&l.ss.length>1?' <b>'+l.ss.length+'</b> جلسات':'')+' · '+(l.m||0)+' دقيقة · الأهداف: '+(l.g||[]).map(function(g){return GL[g]?GL[g].n:g}).join("، ")+'</p>'+(l.ss&&l.ss.length?l.ss.map(function(z,i){var zn=(z.ty&&(TY[z.ty]||TYL[z.ty]))?(TY[z.ty]||TYL[z.ty]).n:"جلسة";return '<p class="m">'+(l.ss.length>1?"جلسة "+(i+1)+": ":"")+zn+" · "+(z.m||0)+' دقيقة'+(z.f?" · ⚡ فشل "+z.f.k+"/"+z.f.t:"")+(z.nt?'<br>📝 '+esc(z.nt):"")+'</p>'}).join(""):(l.nt?'<p class="m">📝 '+esc(l.nt)+'</p>':'')):pl2?'<p>يوم تمرين في جدولك'+(sel<td?" ومااتسجلش فيه تمرين.":".")+'</p>':'<p>😴 يوم راحة في جدولك.</p>')+'</div>'}
return o}
var lq="";
var TGB=["neck","serr","cuff","rhomb","obl","forearm","hipf","tib","traps"],
TGX={bx:/ضغط عادي|ضغط مائل|ضغط بلس|مع دفعة|عقلة|أرجحة|قطع الخشب|لف|كرنش جانبي|كرنش دراجة|سحب بار مع|سحب دمبل|بيربيز|ركبة|قفز|مشي بحمل|هز الكتف|السمانة|ثني الرسغ|فرد الرسغ|بكرة طبية/,
tn:/السمانة|مقدمة القدم|الرسغ|ثني عكسي|مشي بحمل|رقبة ثابتة|بلانك|جلسة الحيطة|دوران خارجي|سحب كابل ناحية|ديد ليفت برجل|ثني الرجل بالانزلاق|الجلوت/,
lg:/برجل واحدة|رجل واحدة|بلغاري|طلوع|اندفاع|محارة|مطاط|رفع الرجل للجنب|ركلة خلفية|دوران خارجي|ضغط بلس|ضم لوحي|فتح خلفي|سحب كابل ناحية|رفع الدراعين على شكل|مقدمة القدم|رقبة ثابتة|إبعاد|مشي جانبي|ديد ليفت برجل/};
function tagsOf(k){var e=X[k],p=pr(k),n=e.n,r=[];
if(TGB.indexOf(p)>=0||TGX.bx.test(n))r.push(["bx","🥊 عضلات ملاكمة"]);
if(TGX.tn.test(n))r.push(["tn","🧵 تقوية أوتار"]);
if(TGX.lg.test(n))r.push(["lg","🔗 تقوية أربطة"]);
if(p==="abs"||p==="obl"||p==="lowback")r.push(["co","🎯 كور"]);
if(!p)r.push(["cd","❤️ كارديو"]);
return r}
var MU={list:[],cur:-1,err:0,bad:{},msg:""},AU=new Audio(),MIME={mp3:"audio/mpeg",m4a:"audio/mp4",aac:"audio/aac",wav:"audio/wav",ogg:"audio/ogg",opus:"audio/ogg",flac:"audio/flac",weba:"audio/webm"};AU.preload="auto";
function muR(){if(md&&md.t==="mu")dm(true);muUI()}
function muDB(cb){if(!window.indexedDB){cb(null);return}var r;try{r=indexedDB.open("coach-music",1)}catch(e){cb(null);return}r.onupgradeneeded=function(){r.result.createObjectStore("s",{keyPath:"id"})};r.onsuccess=function(){cb(r.result)};r.onerror=function(){cb(null)}}
function muLoad(cb){muDB(function(db){if(!db){cb&&cb();return}db.transaction("s").objectStore("s").getAll().onsuccess=function(e){MU.list.forEach(function(x){URL.revokeObjectURL(x.url)});MU.list=e.target.result.sort(function(a,b){return a.id-b.id}).map(function(q){return{id:q.id,name:q.name,size:q.size,url:URL.createObjectURL(q.blob)}});cb&&cb()}})}
function muAdd(files){var fs=Array.from(files||[]).filter(function(f){return/^audio\//.test(f.type)||/\.(mp3|m4a|aac|wav|ogg|opus|flac|weba)$/i.test(f.name)});if(!fs.length){MU.msg="مفيش ملفات صوت في اللي اخترته.";muR();return}
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
  muDB(function(db){if(!db){MU.msg="التخزين مش متاح في المتصفح ده (ممكن يكون وضع التصفح الخاص).";muR();return}var t=db.transaction("s","readwrite"),o=t.objectStore("s"),b=Date.now();
    fs.forEach(function(f,i){var ex=(f.name.split(".").pop()||"").toLowerCase(),ty=/^audio\//.test(f.type)?f.type:(MIME[ex]||"audio/mpeg");o.put({id:b+i,name:f.name.replace(/\.[^.]+$/,""),size:f.size,blob:new Blob([f],{type:ty})})});
    t.oncomplete=function(){MU.msg="";muLoad(function(){draw();muR()})};t.onerror=function(){MU.msg="مقدرناش نحفظ الأغاني (المساحة ممتلئة؟).";muR()}})}
function muDel(id){muDB(function(db){if(!db)return;var t=db.transaction("s","readwrite");t.objectStore("s").delete(id);t.oncomplete=function(){var was=MU.cur>=0&&MU.list[MU.cur]&&MU.list[MU.cur].id===id;muLoad(function(){if(was)muStop();draw();muR()})}})}
function muPlay(i){var n=MU.list.length;if(!n)return;MU.cur=(i+n)%n;AU.src=MU.list[MU.cur].url;AU.volume=D.mu.vol;var p=AU.play();if(p&&p.catch)p.catch(function(){muUI()});muUI();
  if("mediaSession"in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:MU.list[MU.cur].name,artist:"Coach"});navigator.mediaSession.setActionHandler("nexttrack",function(){muNext(1)});navigator.mediaSession.setActionHandler("previoustrack",function(){muNext(-1)});navigator.mediaSession.setActionHandler("play",function(){AU.play()});navigator.mediaSession.setActionHandler("pause",function(){AU.pause()})}catch(e){}}}
function muNext(d){var n=MU.list.length;if(!n)return;if(D.mu.shuf&&n>1){var j;do{j=Math.floor(Math.random()*n)}while(j===MU.cur);muPlay(j)}else muPlay(MU.cur+(d||1))}
function muStop(){AU.pause();AU.removeAttribute("src");MU.cur=-1;MU.err=0;muUI()}
function muAuto(){if(!D.mu.auto||!MU.list.length||(MU.cur>=0&&!AU.paused))return;muPlay(D.mu.shuf?Math.floor(Math.random()*MU.list.length):0)}
AU.onended=function(){MU.err=0;muNext(1)};
var FD=0;function muFade(){clearInterval(FD);var t0=Date.now(),ms=2200;AU.volume=0;FD=setInterval(function(){var k=Math.min(1,(Date.now()-t0)/ms),tg=VC.vol!=null?Math.min(D.mu.vol,.25):D.mu.vol;AU.volume=Math.max(0,Math.min(1,tg*k*k*(3-2*k)));if(k>=1){clearInterval(FD);FD=0}},50)}
AU.addEventListener("loadstart",function(){if(!AU.paused)AU.volume=0});AU.addEventListener("play",muFade);AU.addEventListener("pause",function(){clearInterval(FD);FD=0});
var VZ={ctx:null,an:null,data:null,ok:0,fail:0,sm:[],hist:[],ht:0,mt:0,msg:"",mi:0,T:0},VM={w:["💪 كمّل، لسه فيك طاقة","🔥 آخر تكرار هو اللي بيفرق","⚡ ركّز على الأداء","🏆 كل مجموعة بتقرّبك لهدفك"],r:["😮‍💨 خد نفسك وجهّز للمجموعة الجاية","🎯 ركّز على التمرين الجاي","💧 اشرب مية لو محتاج"]};
function vzHas(){return MU.list.length>0||MU.cur>=0}
function vzShow(){return D.mu.viz!==0&&vzHas()}
function vzPre(){return vzShow()?'<div class="rw rwv"><canvas id="vz" class="vz" aria-hidden="true"></canvas>':'<div class="rw">'}
function vzBar(){if(!vzHas())return"";return'<div class="vzb">'+(D.mu.viz===0?"":'<canvas id="vzh" width="240" height="40" aria-hidden="true"></canvas><span id="vzm" class="m"></span><span id="vzs" class="m"></span>')+(D.mu.viz===0?"":'<button data-a="vzf" class="vzt">'+(D.mu.fx===0?"✨ تأثيرات":"🌙 هادئ")+'</button>')+'<button data-a="mvz" class="vzt" aria-label="مخطط الموسيقى">'+(D.mu.viz===0?"📊 إظهار مخطط الموسيقى":"✕")+'</button></div>'}
function vzCtx(){if(VZ.ctx||VZ.fail)return VZ.ctx;try{var C=window.AudioContext||window.webkitAudioContext;if(!C){VZ.fail=1;return null}VZ.ctx=new C()}catch(e){VZ.fail=1}return VZ.ctx}
function vzTry(){if(VZ.ok||VZ.fail||D.mu.viz===0||AU.paused||!VZ.ctx)return;var c=VZ.ctx;if(c.state==="suspended"){c.resume&&c.resume();return}if(c.state!=="running")return;
try{var src=c.createMediaElementSource(AU),an=c.createAnalyser();an.fftSize=512;an.smoothingTimeConstant=.35;src.connect(an);an.connect(c.destination);VZ.an=an;VZ.data=new Uint8Array(an.frequencyBinCount);VZ.ok=1}catch(e){VZ.fail=1}}
["pointerdown","touchend","keydown"].forEach(function(ev){document.addEventListener(ev,function(){if(D.mu.viz===0||!vzHas())return;vzCtx();if(VZ.ctx&&VZ.ctx.state==="suspended"&&VZ.ctx.resume)VZ.ctx.resume()},{passive:true})});
document.addEventListener("visibilitychange",function(){if(!document.hidden&&VZ.ctx&&VZ.ok&&VZ.ctx.state==="suspended"&&VZ.ctx.resume)VZ.ctx.resume()});
function vzDraw(cv,t){var g=cv.getContext&&cv.getContext("2d");if(!g)return;var S=264,dpr=window.devicePixelRatio||1,rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
if(cv.width!==Math.round(S*dpr)){cv.width=Math.round(S*dpr);cv.height=Math.round(S*dpr)}
g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,S,S);
var w=ses&&(ses.ph==="w"||ses.ph==="tm"),col=(getComputedStyle(document.body).getPropertyValue(w?"--work":"--rest")||"").trim()||(w?"#d9480f":"#1d63d8");
vzTry();var pl=!!(VZ.ok&&!AU.paused&&MU.cur>=0&&VZ.ctx&&VZ.ctx.state==="running"),bass=0,lv=0,K=32,v=[],k,j,fx=pl&&!rm&&D.mu.fx!==0;
if(pl){VZ.an.getByteFrequencyData(VZ.data);for(k=0;k<K;k++){var lo=Math.floor(Math.pow(k/K,2)*120)+1,hi=Math.max(lo+1,Math.floor(Math.pow((k+1)/K,2)*120)+1),a=0;for(j=lo;j<hi;j++)a+=VZ.data[j];v[k]=a/(hi-lo)/255;lv+=v[k]}
lv/=K;bass=(VZ.data[0]+VZ.data[1]+VZ.data[2]+VZ.data[3])/1020}
var bh=VZ.bh||(VZ.bh=[]),av=0;if(fx){bh.push(bass);if(bh.length>45)bh.shift()}else{bh.length=0;VZ.bs=0}bh.forEach(function(q){av+=q});av=bh.length?av/bh.length:0;VZ.bs=(VZ.bs||0)*.55+bass*.45;
var beat=fx&&bass>.1&&bass>av*1.12+.03&&t-(VZ.bt||0)>340;
if(beat){VZ.bt=t;VZ.pulse=1;(VZ.rip=VZ.rip||[]).push(t);if(VZ.rip.length>3)VZ.rip.shift()}
VZ.pulse=(VZ.pulse||0)*.86;var pu=VZ.pulse;
for(k=0;k<K;k++){var tg=pl?v[k]:.05;VZ.sm[k]=Math.max(tg,(VZ.sm[k]||0)*.86)}
var N=64,r0=100,c=S/2,i,x,m,ang,L,cc;g.lineCap="round";
if(fx&&VZ.rip){VZ.rip.forEach(function(ts,n){var age=t-ts;if(age>700)return;g.globalAlpha=(1-age/700)*.55;g.lineWidth=2.5;g.strokeStyle="hsl("+((t/18+n*70)%360)+",95%,62%)";g.shadowBlur=0;g.beginPath();g.arc(c,c,r0-6+age/700*40,0,Math.PI*2);g.stroke()})}
g.lineWidth=3.5;
for(i=0;i<N;i++){m=i<K?i:N-1-i;x=VZ.sm[m];ang=-Math.PI/2+(i+.5)/N*2*Math.PI;L=(3+Math.pow(Math.min(1,x*1.15),.9)*30)*(1+pu*.3);
cc=fx?"hsl("+((i/N*300+t/22)%360)+",95%,"+Math.round(55+pu*12)+"%)":col;g.strokeStyle=cc;g.shadowColor=cc;g.shadowBlur=pl?6+bass*14:0;g.globalAlpha=pl?.4+Math.min(1,x)*.6:.3;
g.beginPath();g.moveTo(c+Math.cos(ang)*r0,c+Math.sin(ang)*r0);g.lineTo(c+Math.cos(ang)*(r0+L),c+Math.sin(ang)*(r0+L));g.stroke()}
g.globalAlpha=1;g.shadowBlur=0;
var rw=cv.parentNode,rg=$("rg");
if(fx){var hh=(t/18)%360,rc="hsl("+hh+",95%,"+Math.round(56+pu*10)+"%)";if(rg)rg.style.stroke=rc;if(rw&&rw.style){rw.style.transform="scale("+(1+pu*.06+VZ.bs*.04).toFixed(3)+")";rw.style.filter="drop-shadow(0 0 "+Math.round(4+pu*10)+"px "+rc+")"}VZ.st=1}
else if(VZ.st){if(rg)rg.style.stroke="";if(rw&&rw.style){rw.style.transform="";rw.style.filter=""}VZ.st=0}
if(t-VZ.ht>400){VZ.ht=t;VZ.hist.push(pl?Math.min(1,lv*2.2):0);if(VZ.hist.length>30)VZ.hist.shift()}
var hc=$("vzh"),hg=hc&&hc.getContext&&hc.getContext("2d");if(hg){hg.clearRect(0,0,240,40);VZ.hist.forEach(function(q,n){var h=Math.max(3,q*38);hg.fillStyle=fx?"hsl("+((n*12+t/30)%360)+",90%,58%)":col;hg.globalAlpha=.45+q*.55;hg.fillRect(n*8+1,40-h,5,h)});hg.globalAlpha=1}
if(t-VZ.mt>9000||!VZ.msg){VZ.mt=t;var A2=w?VM.w:VM.r;VZ.msg=A2[VZ.mi++%A2.length]}
var vm=$("vzm");if(vm){var tx=T(VZ.msg);if(vm.textContent!==tx)vm.textContent=tx}
var vs=$("vzs");if(vs){var sx="";if(!AU.paused&&MU.cur>=0&&!pl)sx=VZ.fail?"⚠ المتصفح ده مش بيدعم تحليل الإيقاع":"⏳ المس الشاشة مرة علشان يبدأ تحليل الإيقاع";sx=T(sx);if(vs.textContent!==sx)vs.textContent=sx}}
function vzLoop(t){requestAnimationFrame(vzLoop);if(document.hidden||t-VZ.T<33)return;VZ.T=t;var cv=$("vz");if(cv)vzDraw(cv,t)}
requestAnimationFrame(vzLoop);
var VC={on:0,bm:0,b:null,rec:null,cnt:0,pend:0,key:"",seen:{},said:{},lc:0,sp:0,sq:0,sid:0,vol:null,err:"",note:"",hl:"",live:0,lph:"",pr:"",un:0},
NW={"واحد":1,"وحد":1,"احد":1,"احدي":1,"واحده":1,"وحده":1,"اتنين":2,"اثنين":2,"اثنان":2,"اتنان":2,"تنين":2,"تلاته":3,"ثلاثه":3,"تلات":3,"ثلاث":3,"اربعه":4,"اربع":4,"خمسه":5,"خمس":5,"سته":6,"ست":6,"سبعه":7,"سبع":7,"تمانيه":8,"ثمانيه":8,"تمنيه":8,"تمان":8,"ثمان":8,"ثماني":8,"تسعه":9,"تسع":9,"عشره":10,"عشر":10,"حداشر":11,"احداشر":11,"حداشير":11,"اتناشر":12,"اثناشر":12,"اطناشر":12,"تلتاشر":13,"تلاتاشر":13,"تلطاشر":13,"اربعتاشر":14,"اربعطاشر":14,"خمستاشر":15,"خمسطاشر":15,"ستاشر":16,"سطاشر":16,"سبعتاشر":17,"سبعطاشر":17,"تمنتاشر":18,"تمانتاشر":18,"ثمانتاشر":18,"تسعتاشر":19,"تسعطاشر":19,"عشرين":20,"عشرون":20,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20},
PH={ar:{start:["يلا! ابدأ التمرين!","ابدأ التمرين بقوة!","يلا يا بطل، ابدأ التمرين!","جاهز؟ يلا ابدأ التمرين!"],mid:["استمر","كمّل كده","أنت بتعمل كويس"],last:["آخر تكرارين، ركّز","قربت، شد حيلك"],done:["أحسنت","ممتاز","شغل عالي، أحسنت"],rest:["استرح","استرح شوية"],rest2:["أحسنت، استرح"],idle:["يلا كمّل","ما تقفش، كمّل"],fail:["كمّل لحد ما متقدرش"],test:["تمام، هتسمعني من دلوقتي"]},
en:{start:["Let's go! Start the exercise!","Start the exercise, full power!"],mid:["Keep going","Nice pace"],last:["Final reps, focus","Almost there"],done:["Great job","Well done"],rest:["Rest","Take a rest"],rest2:["Great job, rest now"],idle:["Come on, keep going"],fail:["Keep going until you can't"],test:["Okay, you will hear me from now on"]}};
function vcI(){if(!D.vc)D.vc={voice:1,auto:1,v2:1};else if(!D.vc.v2){D.vc.voice=1;D.vc.v2=1}}
function VP(k){return(PH[LANG==="en"?"en":"ar"][k])}
function vcPk(a){return a[Math.floor(Math.random()*a.length)]}
function vcTok(tr){return String(tr).replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[\u06F0-\u06F9]/g,function(c){return c.charCodeAt(0)-1776}).toLowerCase().replace(/[^\u0621-\u064Aa-z0-9\s]/g," ").trim().split(/\s+/).filter(Boolean)}
function vcNum(t){return/^\d{1,2}$/.test(t)?+t:(NW[t]||0)}
function vcSR(){return window.SpeechRecognition||window.webkitSpeechRecognition}
function vcMode(){vcI();return D.vc.mode==="b"||!vcSR()?"b":"s"}
function vcVoice(){try{var p=LANG==="en"?"en":"ar",vs=speechSynthesis.getVoices?speechSynthesis.getVoices():[],m=vs.filter(function(x){return x.lang&&x.lang.toLowerCase().replace("_","-").indexOf(p)===0});return m.filter(function(x){return/eg/i.test(x.lang)})[0]||m[0]||null}catch(e){return null}}
function vcNoAr(){try{if(LANG==="en"||!window.speechSynthesis||!speechSynthesis.getVoices)return false;var vs=speechSynthesis.getVoices();return vs.length>0&&!vs.some(function(x){return x.lang&&x.lang.toLowerCase().indexOf("ar")===0})}catch(e){return false}}
function vcDuck(on){if(on){if(AU&&!AU.paused&&VC.vol==null){VC.vol=1;if(!FD)AU.volume=Math.min(AU.volume,.25)}}else if(VC.vol!=null){VC.vol=null;if(!FD)AU.volume=D.mu.vol}}
function vcSay(t,force,o){o=o||{};vcI();if(!force&&!D.vc.voice)return;if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
var go=function(){try{var u=new SpeechSynthesisUtterance(t),vv=vcVoice(),id=++VC.sid;u.lang=vv?vv.lang:(LANG==="en"?"en-US":"ar-SA");if(vv)u.voice=vv;u.rate=o.r||1.05;u.pitch=o.p||1;u.volume=1;VC.sp=1;vcDuck(1);
var fin=function(){if(id!==VC.sid||!VC.sp)return;VC.sp=0;VC.sq=Date.now()+500;vcDuck(0)};u.onend=fin;u.onerror=fin;setTimeout(fin,6000);if(speechSynthesis.resume)speechSynthesis.resume();speechSynthesis.speak(u)}catch(e){VC.sp=0;vcDuck(0)}};
try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();setTimeout(go,90)}else go()}catch(e){}}
function vcShow(st){var isF=st.fl&&ses.s===st.sets,n=$("vcn");if(n)n.innerHTML='<bdi dir="ltr">'+VC.cnt+(isF?"":" / "+st.reps)+'</bdi>';if(isF){ses.fr=VC.cnt;var fi=$("fr");if(fi)fi.value=VC.cnt||""}}
function vcKey(){if(!ses||ses.ph!=="w")return 0;var st=ses.steps[ses.i],k=ses.i+":"+ses.s+":"+(st&&st.id);if(VC.key===k)return 0;VC.key=k;VC.cnt=0;VC.pend=0;VC.said={};VC.lc=Date.now();VC.seen={};if(VC.on&&VC.rec){try{VC.rec.abort()}catch(e){}}if(st&&st.id)vcSay(vcPk(VP("start")),0,{r:1.12,p:1.3});return 1}
function vcCount(st){VC.cnt++;VC.lc=Date.now();var isF=st.fl&&ses.s===st.sets,R=st.reps,key=VC.key,sd=VC.said,say=function(id,a){if(sd[id])return;sd[id]=1;vcSay(vcPk(a))};vcShow(st);try{navigator.vibrate&&navigator.vibrate(25)}catch(e){}
if(isF){if(VC.cnt>=R-1)say("f",VP("fail"));return}
if(R>=6&&VC.cnt===Math.ceil(R/2))say("m",VP("mid"));if(R>=6&&VC.cnt===R-2)say("l",VP("last"));
if(VC.cnt>=R){say("d",VP("done"));VC.pr=key;if(!sd.fin){sd.fin=1;if(!D.vc||D.vc.auto!==0)setTimeout(function(){if(ses&&ses.ph==="w"&&VC.key===key)A.ds()},D.vc&&D.vc.voice?1700:900)}}}
function vcRes(e){if(!ses||ses.ph!=="w")return;var st=ses.steps[ses.i];if(!st||!st.id||!X[st.id]||X[st.id].u)return;vcKey();
var ls=e.results[e.results.length-1];if(ls&&ls[0]){VC.hl=T("🎧 سمعت: ")+ls[0].transcript;var h=$("vcH");if(h)h.textContent=VC.hl}
for(var i=e.resultIndex;i<e.results.length;i++){var tk=vcTok(e.results[i][0].transcript),c=VC.seen[i]||0,j;for(j=c;j<tk.length;j++){var n=vcNum(tk[j]);if(!n)continue;if(n===VC.cnt+1){VC.pend=0;vcCount(st)}else if(VC.pend&&n===VC.pend+1){VC.cnt=VC.pend;VC.pend=0;vcCount(st)}else if(n===VC.cnt+2)VC.pend=n}VC.seen[i]=tk.length}}
function vcBurst(){if(VC.sp||Date.now()<VC.sq||!ses||ses.ph!=="w")return;var st=ses.steps[ses.i];if(!st||!st.id||!X[st.id]||X[st.id].u)return;vcKey();VC.hl=T("🎙 نبرة صوت رقم ")+(VC.cnt+1);var h=$("vcH");if(h)h.textContent=VC.hl;vcCount(st)}
var VCS=[{c:.62,m:3.2},{c:.5,m:2.6},{c:.4,m:2.1}];
function vcPitch(t){var N=t.length,M=N>>1,x=new Float32Array(M),i,k,m=0,r0=0;for(i=0;i<M;i++){x[i]=t[i*2]-128;m+=x[i]}m/=M;for(i=0;i<M;i++){x[i]-=m;r0+=x[i]*x[i]}if(r0<M*3)return 0;
var l0=60,l1=Math.min(M-2,330),best=0,dip=0,cs=[];for(k=l0;k<=l1;k++){var r=0,e1=0,e2=0;for(i=0;i<M-k;i++){r+=x[i]*x[i+k];e1+=x[i]*x[i];e2+=x[i+k]*x[i+k]}var c=r/Math.sqrt(e1*e2+1e-9);if(!dip){if(c<0)dip=1}else if(c>best)best=c}return best}
function vcBurstTick(){var b=VC.b;if(!b)return;var now=Date.now();b.an.getByteFrequencyData(b.f);b.an.getByteTimeDomainData(b.t);vcI();var sn=VCS[D.vc.sens==null?1:D.vc.sens]||VCS[1],sr=(b.ac&&b.ac.sampleRate)||48000,bh=sr/b.an.fftSize,N=b.f.length,i,lo=Math.max(1,Math.round(300/bh)),hi=Math.min(N-1,Math.round(3400/bh)),h0=Math.min(N-1,Math.round(4500/bh)),h1=Math.min(N-1,Math.round(10000/bh)),es=0,eh=0,n1=0,n2=0;
for(i=lo;i<=hi;i++){es+=b.f[i];n1++}for(i=h0;i<=h1;i++){eh+=b.f[i];n2++}es=n1?es/n1/255:0;eh=n2?eh/n2/255:0;
var mu=!AU.paused&&MU.cur>=0,thr=Math.max(.1,b.fl*sn.m)*(mu?1.8:1),c=es>thr?vcPitch(b.t):0,v=es>thr&&c>=sn.c&&eh<es*.85;
if(!v)b.fl=Math.max(.02,es<b.fl?es:b.fl+(es-b.fl)*.01);
var lb=$("vcl");if(lb)lb.style.width=Math.round(Math.min(1,es/(thr*2))*100)+"%";var vi=$("vcV");if(vi)vi.textContent=v?T("🗣 صوت بشري"):"—";
if(v){b.miss=0;b.vf++;if(!b.hi)b.hi=now;if(!b.fired&&b.vf>=3&&now-b.hi>=90&&now-b.lt>450&&now-b.t0>800){b.fired=1;b.lt=now;vcBurst()}}else if(++b.miss>=4){b.hi=0;b.vf=0;b.fired=0;b.miss=0}}
function vcUpd(){var e=$("vcs");if(e)e.textContent=T(vcStat())}
function vcBurstStart(){var C=window.AudioContext||window.webkitAudioContext;if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)||!C){VC.err="nomic";VC.on=0;vcUpd();return}
VC.on=1;VC.bm=1;VC.live=0;navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}}).then(function(stm){if(!VC.on||!VC.bm){stm.getTracks().forEach(function(t){t.stop()});return}
var ac=new C(),src=ac.createMediaStreamSource(stm),an=ac.createAnalyser();an.fftSize=2048;an.smoothingTimeConstant=.2;src.connect(an);VC.b={ac:ac,stm:stm,an:an,f:new Uint8Array(an.frequencyBinCount),t:new Uint8Array(an.fftSize),fl:.03,hi:0,lt:0,fired:0,vf:0,miss:0,t0:Date.now(),tm:setInterval(vcBurstTick,40)};if(ac.state==="suspended"&&ac.resume)ac.resume();VC.live=1;vcUpd()}).catch(function(){VC.on=0;VC.bm=0;VC.err="not-allowed";draw()})}
function vcStartS(){vcI();if(!D.vc.ok){var okc=false;try{okc=window.confirm(T("التعرّف على الكلام بيبعت صوتك لخدمة المتصفح (جوجل في كروم) علشان يتحوّل لنص. موافق؟ لو لأ هنشغّل وضع النبرات اللي بيشتغل على جهازك من غير ما يبعت أي صوت."))}catch(e){}if(!okc){D.vc.mode="b";save();vcBurstStart();return}D.vc.ok=1;save()}
try{var SR=vcSR(),r=new SR();r.lang=LANG==="en"?"en-US":"ar-EG";r.continuous=true;r.interimResults=true;r.maxAlternatives=1;r.onstart=function(){VC.seen={};VC.live=1;vcUpd()};r.onresult=vcRes;
r.onerror=function(e){var c=e.error||"";if(c==="no-speech"||c==="aborted")return;VC.err=c;if(c==="not-allowed"||c==="service-not-allowed"||c==="audio-capture"){vcStop();draw();return}
if(c==="network"||c==="language-not-supported"){vcStop();VC.err="";VC.note="التعرّف على الكلام مش متاح دلوقتي (إنترنت أو لغة)، فاتحوّلنا لوضع النبرات.";vcBurstStart();draw()}};
r.onend=function(){VC.live=0;if(VC.on&&VC.rec===r)setTimeout(function(){if(VC.on&&VC.rec===r){try{r.start()}catch(x){}}},350)};
VC.rec=r;VC.on=1;VC.live=0;VC.seen={};r.start()}catch(e){VC.on=0;VC.rec=null;VC.err="start"}}
function vcStart(){VC.err="";VC.note="";VC.hl="";if(vcMode()==="b")vcBurstStart();else vcStartS()}
function vcStop(){VC.on=0;VC.live=0;var r=VC.rec;VC.rec=null;if(r){try{r.onend=null;r.onerror=null;r.stop()}catch(e){}}var b=VC.b;VC.b=null;VC.bm=0;if(b){clearInterval(b.tm);try{b.stm.getTracks().forEach(function(t){t.stop()})}catch(e){}try{b.ac.close()}catch(e){}}}
function vcStat(){vcI();var m=vcMode(),o=[];if(window.isSecureContext===false)o.push("⚠ الميكروفون بيشتغل بس على رابط https (أو localhost). افتح التطبيق من رابط آمن.");
if(VC.err==="not-allowed"||VC.err==="service-not-allowed"||VC.err==="audio-capture"||VC.err==="nomic")o.push("الميكروفون مقفول أو مش متاح. اسمح بيه من إعدادات المتصفح وجرّب تاني.");
if(VC.note)o.push(VC.note);
if(VC.bm)o.push(VC.live?"🟢 وضع النبرات شغّال: بيعدّ بس صوت الإنسان (مش التصفيق أو الحديد أو الضجيج). كل رقم تقوله بصوت واضح = تكرار، من غير إنترنت. الموسيقى العالية بتلخبط، فخلّيها واطية أو استخدم سماعات.":"⏳ بيشغّل الميكروفون... وافق على الإذن لو ظهر.");
else if(VC.on)o.push(VC.live?"🟢 الميكروفون شغّال: قول واحد، اتنين، تلاتة... مع كل تكرار. الأحسن موسيقى واطية أو سماعات.":"⏳ بيشغّل الميكروفون... وافق على الإذن لو ظهر.");
else o.push(m==="b"?"اضغط 🎤 وعدّ بصوتك: كل رقم = تكرار (من غير إنترنت).":"اضغط 🎤 وعدّ بصوتك مع كل تكرار. (بيحتاج إنترنت، والصوت بيتعالج عن طريق خدمة المتصفح.)");
if(!vcSR())o.push("متصفحك مش بيدعم التعرّف على الكلام، فبنستخدم وضع النبرات.");
if(D.vc.voice&&vcNoAr())o.push("⚠ جهازك مفيهوش صوت عربي للتعليق الصوتي. نزّل صوت عربي من إعدادات النطق (Text-to-speech).");return o.join(" ")}
var vcOpen=0;
function vcCard(st,isF){var e=X[st.id];if(!e||e.u)return"";vcI();vcKey();var c=D.vc,m=vcMode(),sv=VC.on||VC.err||VC.note,stt='<p class="m" id="vcs" style="margin:6px 0 0">'+vcStat()+'</p>';
return'<div class="vcc"><div class="vcr"><div class="vcq"><span class="m">عدّاد التكرارات</span><b id="vcn"><bdi dir="ltr">'+VC.cnt+(isF?"":" / "+st.reps)+'</bdi></b></div><div class="vcb"><button data-a="vcp" data-x="-1" aria-label="−">−</button><button data-a="vcp" data-x="1" aria-label="+">+</button><button class="mic'+(VC.on?" on":"")+'" data-a="vcm" aria-label="'+(VC.on?"إيقاف العدّ":"العدّ بالصوت")+'">'+ico("mic",22)+'</button></div></div>'
+(VC.bm?'<div class="bar" style="margin-top:8px"><i id="vcl" style="width:0"></i></div><span id="vcV" class="m">—</span>':"")
+(VC.on?'<p class="m" id="vcH" style="margin:6px 0 0;min-height:1.4em">'+esc(VC.hl||"")+'</p>':"")+(sv?stt:"")
+'<button class="lnk" data-a="vco">'+(vcOpen?"إخفاء إعدادات الصوت":"إعدادات الصوت")+'</button>'
+(vcOpen?'<div class="vcp"><button data-a="vcv"'+(c.voice?' class="on"':"")+'>🔊 التعليق '+(c.voice?"شغّال":"مقفول")+'</button><button data-a="vca"'+(c.auto!==0?' class="on"':"")+'>⏭ إنهاء تلقائي</button><button data-a="vct">▶ جرّب الصوت</button>'+(VC.bm?'<button data-a="vcse">الحساسية: '+["صارمة","عادية","عالية"][c.sens==null?1:c.sens]+'</button>':"")+'<button data-a="vcmo" style="grid-column:1/-1">'+(m==="b"?"الوضع: عدّ النبرات (من غير إنترنت) · اضغط للتبديل لعدّ الكلام":"الوضع: عدّ الكلام (أرقام) · اضغط للتبديل لعدّ النبرات")+'</button></div>'+(sv?"":stt):"")+'</div>'}
document.addEventListener("pointerdown",function(){if(VC.un||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;VC.un=1;try{var u=new SpeechSynthesisUtterance(" ");u.volume=0;speechSynthesis.speak(u)}catch(e){}},{passive:true});
setInterval(function(){var ph=ses?ses.ph:"";if(VC.on&&(!ses||ph==="d"||ph==="x"))vcStop();if(ses&&ph==="w"){vcKey();var st=ses.steps[ses.i];if(VC.on&&D.vc&&D.vc.voice&&st&&st.id&&X[st.id]&&!X[st.id].u&&Date.now()-VC.lc>14000){VC.lc=Date.now();vcSay(vcPk(VP("idle")))}}
if(VC.lph!==ph){if(ph==="r"&&D.vc&&D.vc.voice&&VC.key)vcSay(vcPk(VP(VC.pr===VC.key?"rest2":"rest")),0,{r:.95});VC.lph=ph}},250);
AU.onerror=function(){var q=MU.list[MU.cur];if(q)MU.bad[q.id]=1;if(++MU.err<MU.list.length)muNext(1);else{AU.removeAttribute("src");MU.cur=-1;MU.err=0;muR()}};
AU.onplaying=function(){var q=MU.list[MU.cur];if(q)delete MU.bad[q.id];MU.err=0};AU.onplay=AU.onpause=function(){muUI()};
function muCtl(){return'<button data-a="mpv" data-x="-1" aria-label="السابق">⏮</button><button data-a="mpp" class="p" aria-label="تشغيل / إيقاف">'+(MU.cur>=0&&!AU.paused?"⏸":"▶")+'</button><button data-a="mpv" data-x="1" aria-label="التالي">⏭</button><button data-a="mst" aria-label="إيقاف">⏹</button><span class="mpn">🎵 '+esc(MU.cur>=0&&MU.list[MU.cur]?MU.list[MU.cur].name:"موسيقى")+'</span>'}
function muUI(){var mp=$("mp");if(!mp){mp=document.createElement("div");mp.id="mp";mp.onclick=function(e){var b=e.target.closest&&e.target.closest("[data-a]");if(b&&A[b.dataset.a])A[b.dataset.a](b.dataset.x)};document.body.appendChild(mp)}
  var inS=!!(ses&&ses.ph!=="d"),on=MU.cur>=0||(inS&&(MU.list.length||D.mu.links.length));if(inS&&ses.ph==="x"&&!AU.paused)AU.pause();document.body.classList.toggle("mpv",on);mp.hidden=!on;
  var h=MU.list.length?muCtl():'<button data-a="mpl2">🎵 افتح قايمتك</button>',np=$("mnp");if(on)mp.innerHTML=LANG==="en"?T(h):h;
  if(np){var h2=MU.cur>=0?muCtl():"";np.innerHTML=LANG==="en"?T(h2):h2;np.hidden=!h2}}
function muHome(){var n=MU.list.length,m=D.mu;return'<div class="c"><div class="mh"><h2 style="margin:0">🎵 موسيقى التمرين</h2><button data-a="muo">إدارة</button></div><p class="m" style="margin:6px 0 0">'+(n?n+" أغنية · "+(m.auto?"بتشتغل تلقائيًا مع بداية الجلسة":"التشغيل التلقائي مقفول"):"ضيف أغانيك المفضلة وهتشتغل مع بداية كل جلسة.")+'</p></div>'}
function mMu(){var m=D.mu,tot=0,o='<div class="mh"><h2 style="margin:0">🎵 موسيقى التمرين</h2><button data-a="mx" aria-label="إغلاق">✕</button></div><div id="mnp" class="c" style="display:flex;gap:6px;align-items:center" hidden></div><div class="c"><p class="m">ضيف أغاني من ملفات موبايلك أو جهازك. بتتحفظ على الجهاز ده بس (مش في النسخة الاحتياطية) وبتشتغل من غير نت. استخدم ملفات تملكها.</p><button class="p big" data-a="mfp">➕ ضيف أغاني</button>'+(MU.msg?'<div class="warn">'+MU.msg+'</div>':'');
  MU.list.forEach(function(q,i){tot+=q.size||0;o+='<div class="chr"><b>'+esc(q.name)+'</b><div class="m">'+(q.size/1048576).toFixed(1)+' MB</div>'+(MU.bad[q.id]?'<div class="warn">⚠ الملف ده مش مدعوم على جهازك (جرّب mp3 أو m4a).</div>':'')+'<div class="g g2"><button data-a="mpl" data-x="'+i+'">▶</button><button data-a="mdl" data-x="'+q.id+'">مسح</button></div></div>'});
  if(!MU.list.length)o+='<p class="m">مفيش أغاني لسه.</p>';else o+='<p class="m">المساحة المستخدمة: '+(tot/1048576).toFixed(1)+' MB</p>';
  o+='<div class="g g2" style="margin-top:8px"><button data-a="mau" class="'+(m.auto?"on":"")+'">تشغيل تلقائي: '+(m.auto?"شغّال":"قافل")+'</button><button data-a="msh" class="'+(m.shuf?"on":"")+'">ترتيب عشوائي: '+(m.shuf?"شغّال":"قافل")+'</button></div><div class="g g2" style="margin-top:8px"><button data-a="mvl" data-x="-1">🔉</button><button data-a="mvl" data-x="1">🔊</button></div><p class="m">الصوت: '+Math.round(m.vol*100)+'%</p></div>';
  o+='<div class="c"><h2>روابط قوايمك (يوتيوب، سبوتيفاي…)</h2><p class="m">الروابط بتتفتح في تطبيقها أو تبويب جديد، ومبتتحكمش فيها من التطبيق.</p><input id="mlu" type="url" dir="ltr" placeholder="لصق الرابط هنا" style="width:100%;margin:4px 0"><input id="mln" placeholder="اسم القايمة (اختياري)" style="width:100%;margin:4px 0"><button data-a="mlk">ضيف رابط</button><p class="m" id="mlm"></p>';
  m.links.forEach(function(l,i){o+='<div class="chr"><b>'+esc(l.n||l.u)+'</b><div class="g g2"><a class="vl" href="'+esc(l.u)+'" target="_blank" rel="noopener">افتح</a><button data-a="mlx" data-x="'+i+'">مسح</button></div></div>'});
  return o+'</div>'}
/* league */
var LGE=["💪","🔥","⚡","🦁","🐯","🚀","🏃","🎯"],LGP=null;
function wkS(k){var d=new Date(k+"T12:00:00");return dk(new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+1)%7))}
function lgCalc(){var wk=wkS(dk()),tot=0,wp=0,ws=0,bw=0,cw=0;
  Object.keys(D.log).forEach(function(k){var l=D.log[k],n=0;Object.keys(l.x||{}).forEach(function(i){n+=+l.x[i]||0});var q=Math.min(150,50+2*Math.min(n,50));tot+=q;if(wkS(k)===wk){wp+=q;ws++}});
  Object.keys(D.bd).forEach(function(k){var ch=k.indexOf("ch:")===0,v=ch?100:30;tot+=v;if(wkS(D.bd[k])===wk){if(ch)cw+=v;else bw+=v}});
  wp+=Math.min(150,bw)+Math.min(200,cw);if(D.days.length&&ws>=D.days.length)wp+=20;return{wk:wk,p:wp,t:tot,s:ws}}
function lgCard(){var c=lgCalc(),m=D.lg.me;return{v:1,id:m.id,n:m.n,e:m.e,l:D.lg.code||"",w:c.wk,p:c.p,t:c.t,s:c.s,st:strk(),b:Object.keys(D.bd).length,ts:Date.now()}}
function lgEnc(c){return btoa(unescape(encodeURIComponent(JSON.stringify(c)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function lgDec(t){try{t=String(t).trim();var i=t.indexOf("lg=");if(i>=0)t=t.slice(i+3);t=t.replace(/[^A-Za-z0-9_\-]/g,"").replace(/-/g,"+").replace(/_/g,"/");while(t.length%4)t+="=";var c=JSON.parse(decodeURIComponent(escape(atob(t))));
  if(!c||c.v!==1||typeof c.id!=="string"||typeof c.n!=="string"||!c.id)return null;c.id=c.id.slice(0,12);c.n=c.n.slice(0,20);c.e=LGE.indexOf(c.e)>=0?c.e:"💪";["p","t","s","st","b"].forEach(function(k){c[k]=Math.max(0,Math.min(99999,+c[k]||0))});if(c.p>1600)return null;c.w=String(c.w||"").slice(0,10);c.l=String(c.l||"").slice(0,20);c.ts=+c.ts||0;return c}catch(e){return null}}
function lgAdd(c){var L=D.lg;if(!c)return"الكود مش صالح.";if(c.id===L.me.id)return"ده كودك أنت.";if(L.code&&c.l!==L.code)return"الكود ده من دوري تاني.";if(!L.code&&c.l&&!Object.keys(L.mem).length)L.code=c.l;else if(!L.code&&c.l)return"الكود ده من دوري تاني.";var o=L.mem[c.id];if(o&&o.ts>c.ts)return"عندك نسخة أحدث من نتيجته.";L.mem[c.id]=c;save();return"اتضاف: "+c.n}
function lgRows(){var wk=wkS(dk()),me=lgCalc(),L=D.lg,r=[{me:1,n:L.me.n||"أنت",e:L.me.e,p:me.p,t:me.t,s:me.s,st:strk(),b:Object.keys(D.bd).length,cur:1}];
  Object.keys(L.mem).forEach(function(k){var c=L.mem[k],cur=c.w===wk;r.push({id:k,n:c.n,e:c.e,p:cur?c.p:0,t:c.t,s:cur?c.s:0,st:c.st,b:c.b,cur:cur,ts:c.ts})});
  r.sort(function(a,b){return b.p-a.p||b.t-a.t});return r}

var GPEND=null,GB=null,GBT=0,GST="",GBASE="",GMIX=0;
function gClean(u){u=String(u||"").trim();return/^https?:\/\/[^\s"'<>]{3,120}$/.test(u)?u.replace(/\/+$/,""):""}
function gymHash(){var m=/^#gym=(.+)$/.exec(location.hash);if(!m)return;try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
  try{var t=m[1].replace(/-/g,"+").replace(/_/g,"/");while(t.length%4)t+="=";var c=JSON.parse(decodeURIComponent(escape(atob(t))));
    if(c&&c.v===1&&typeof c.c==="string"&&typeof c.k==="string"&&c.c.length<=40&&c.k.length<=80){GPEND={c:c.c,k:c.k,g:String(c.g||"").slice(0,40),n:String(c.n||"").slice(0,30),u1:gClean(c.u1),u2:gClean(c.u2)};md={t:"gm"};dm()}}catch(e){}}
function gFetch(path,opt){var g=D.gym,urls=[g.u1,g.u2].filter(Boolean),i=0,sec=location.protocol==="https:";opt=opt||{};
  function nx(){if(i>=urls.length)return Promise.reject(new Error("none"));var u=urls[i++];
    if(sec&&/^http:/.test(u)&&!/^http:\/\/(localhost|127\.0\.0\.1)/.test(u)){GMIX=1;return nx()}
    var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ac)ac.abort()},i<urls.length?2500:7000);
    return fetch(u+path,{method:opt.method||"GET",headers:{"Content-Type":"application/json","Authorization":"Bearer "+g.tok},body:opt.body,signal:ac?ac.signal:undefined}).then(function(r){clearTimeout(tm);if(!r.ok)throw new Error("http");GBASE=u;return r.json()}).catch(function(){clearTimeout(tm);return nx()})}
  return nx()}
function gymSync(quiet){var g=D.gym;if(!g||!g.on)return Promise.resolve();var c=lgCard();GST="sync";GMIX=0;if(!quiet&&md)dm(true);
  return gFetch("/api/v1/score",{method:"POST",body:JSON.stringify({v:1,w:c.w,n:c.n,e:c.e,p:c.p,t:c.t,s:c.s,st:c.st,b:c.b})}).then(function(){return gFetch("/api/v1/board?w="+encodeURIComponent(c.w))}).then(function(r){GB=r.rows||[];GBT=Date.now();GST="ok";if(md&&(md.t==="lg"||md.t==="gm"))dm(true)}).catch(function(){GST="err";if(md&&(md.t==="lg"||md.t==="gm"))dm(true)})}
function gymAuto(){if(D.gym&&D.gym.on)setTimeout(function(){gymSync(true)},800)}
function gStat(){if(GST==="sync")return"جاري الاتصال…";if(GST==="err")return(GMIX?"المتصفح بيمنع الاتصال بعنوان http من صفحة https. ":"")+"مقدرتش أوصل للسيرفر. اتأكد إنك على واي فاي الجيم أو عندك إنترنت.";
  if(GBASE)return(GBASE===D.gym.u1?"📶 متصل بشبكة الجيم":"🌐 متصل عن بعد")+(GBT?" · آخر تحديث "+new Date(GBT).toLocaleTimeString("ar-EG",{hour:"2-digit",minute:"2-digit"}):"");return"لسه ما اتصلتش."}
function gHmac(k,m){if(!(window.crypto&&crypto.subtle))return Promise.resolve(null);var e=new TextEncoder();return crypto.subtle.importKey("raw",e.encode(k),{name:"HMAC",hash:"SHA-256"},false,["sign"]).then(function(key){return crypto.subtle.sign("HMAC",key,e.encode(m))}).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return("0"+x.toString(16)).slice(-2)}).join("").slice(0,10)}).catch(function(){return null})}
function gPayload(){var g=D.gym,w=Math.floor(Date.now()/30000);return gHmac(g.tok,g.id+":"+w).then(function(m){return m?"COACH1:"+g.id+":"+w+":"+m:"COACH1:"+g.id})}
function gQr(){var el=$("gqr");if(!el||!D.gym)return;gPayload().then(function(t){var e2=$("gqr");if(!e2)return;var q=qrcode(0,"M");q.addData(t);q.make();e2.innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true});e2.setAttribute("data-p",t);var tt=$("gqt");if(tt)tt.textContent=t.split(":").length>3?"الكود بيتجدد كل 30 ثانية، فسكرين شوت قديم مش هيشتغل.":"كود ثابت (المتصفح مش بيدعم التشفير هنا). افتح التطبيق على HTTPS علشان الكود يتجدد."})}
setInterval(function(){if(md&&md.t==="gm"&&D.gym&&D.gym.on&&!GPEND)gQr()},5000);
window.addEventListener("hashchange",gymHash);
function gymHomeLine(){var g=D.gym;if(!g||!g.on)return"";return'<div class="g g3" style="margin-top:8px"><button class="p" data-a="gmo">🏋️ بطاقة الجيم (QR)</button><button data-a="ar">🎮 الأرينا</button><button data-a="gms">تحديث الترتيب</button></div>'}
function lgHome(){return lgHome0().replace(/<\/div>$/,gymHomeLine()+"</div>")}
function gymBoardCard(){var g=D.gym;if(!g||!g.on)return"";if(!GB&&GST!=="sync"&&GST!=="err")setTimeout(function(){gymSync(true)},50);
  var md3=["🥇","🥈","🥉"],o='<div class="c"><div class="mh"><h2 style="margin:0">🏋️ ترتيب '+esc(g.gn||"الجيم")+'</h2><button data-a="gms">تحديث</button></div><p class="m">'+gStat()+'</p>';
  (GB||[]).slice(0,20).forEach(function(x,i){o+='<div class="chr"'+(x.me?' style="border-color:var(--a)"':'')+'><div class="mh"><b>'+(md3[i]||(i+1)+".")+' '+esc(x.e)+' '+esc(x.n||"عضو")+'</b><b>'+(+x.p||0)+' نقطة'+(x.a?' · أرينا '+x.a:'')+'</b></div><div class="m">جلسات: '+(+x.s||0)+' · ستريك: '+(+x.st||0)+' · شارات: '+(+x.b||0)+'</div></div>'});
  return o+(GB&&!GB.length?'<p class="m">لسه محدش شارك نتيجة الأسبوع ده.</p>':'')+'</div>'}
var ARN={ping:0,base:"",room:"",st:null,list:null,board:null,tab:"g",off:0,err:"",net:0,v:0,hs:0,pt:0,iv:0,sel:{type:"reps",ex:"ضغط",tg:20,teams:0},busy:0};
function aUrls(){var g=D.gym||{},a=[];[GBASE,g.u1,g.u2].forEach(function(u){if(u&&a.indexOf(u)<0)a.push(u)});return a}
function aReq(path,opt){opt=opt||{};var urls=aUrls(),i=0,g=D.gym,sec=location.protocol==="https:";
function nx(){if(i>=urls.length)return Promise.reject(new Error("none"));var u=urls[i++];if(sec&&/^http:/.test(u)&&!/^http:\/\/(localhost|127\.0\.0\.1)/.test(u)){GMIX=1;return nx()}
var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ac)ac.abort()},3000),t0=Date.now();
return fetch(u+path,{method:opt.method||"GET",headers:{"Content-Type":"application/json","Authorization":"Bearer "+g.tok},body:opt.body,signal:ac?ac.signal:undefined}).then(function(r){clearTimeout(tm);return r.json().catch(function(){return{}}).then(function(j){var t1=Date.now();GBASE=u;ARN.base=u;ARN.ping=t1-t0;ARN.net=1;if(j&&j.now)ARN.off=j.now-(t0+t1)/2;return{s:r.status,j:j||{}}})}).catch(function(){clearTimeout(tm);return nx()})}
return nx()}
function aClock(){return Date.now()+ARN.off}
function aMe(){var m=(D.lg&&D.lg.me)||{};return{n:m.n||"عضو",e:m.e||"💪"}}
function aErr(code){return{host:"بس المضيف يقدر يبدأ اللعبة.",started:"اللعبة بدأت بالفعل.",full:"الغرفة مليانة.",hosting:"عندك غرفة مفتوحة بالفعل.",gone:"الغرفة اتقفلت.",slow:"استنى ثانية وجرّب تاني.",notin:"إنت مش في الغرفة دي."}[code]||"حصلت مشكلة، جرّب تاني."}
function aSet(r){if(r.s===200&&r.j&&r.j.id){var o=ARN.st;ARN.st=r.j;ARN.room=r.j.id;ARN.err="";return o}ARN.err=aErr(r.j&&r.j.error);if(r.s===404){ARN.room="";ARN.st=null}return null}
function aTick(){if(view!=="ar"||!D.gym||!D.gym.on)return;
if(ARN.room){aReq("/api/v1/arena/"+ARN.room).then(function(r){if(r.s===404){ARN.room="";ARN.st=null;ARN.err="الغرفة اتقفلت.";draw();return}var o=ARN.st;ARN.st=r.j;var me0=r.j.players.filter(function(p){return p.me})[0];if(r.j.status==="live"&&r.j.type==="reps"&&me0&&!me0.done&&ARN.v>me0.v)aPost(ARN.v>=r.j.target);aPaint(o)}).catch(function(){ARN.net=0;draw()})}
else if(ARN.tab==="g")aReq("/api/v1/arena/list").then(function(r){var s=JSON.stringify(r.j.games);var ch=s!==JSON.stringify(ARN.list);ARN.list=r.j.games||[];if(ch||!ARN.net)draw()}).catch(function(){if(ARN.net){ARN.net=0;draw()}});
else aReq("/api/v1/arena/board?w="+encodeURIComponent(lgCard().w)).then(function(r){var ch=JSON.stringify(r.j.rows)!==JSON.stringify(ARN.board);ARN.board=r.j.rows||[];if(ch)draw()}).catch(function(){if(ARN.net){ARN.net=0;draw()}})}
function aPaint(o){var s=ARN.st;if(!s)return;if(!o||o.status!==s.status||o.players.length!==s.players.length||o.id!==s.id){draw();return}
var l=$("arl");if(l)l.innerHTML=arRank(s)}
function aTimer(){if(view!=="ar"||!ARN.st)return;var s=ARN.st,t=aClock(),c=$("arcd");
if(c&&s.status==="countdown"){var r=Math.ceil((s.startAt-t)/1000);c.textContent=r>0?r:"انطلق!"}
if(s.status==="live"&&s.type==="hold"){var v=$("arv");if(v)v.textContent=ARN.hs?((t-ARN.hs)/1000).toFixed(1):(ARN.v||0)+".0"}}
setInterval(aTimer,200);ARN.iv=setInterval(aTick,1000);
function aPost(done){if(ARN.pt&&!done)return;var go=function(){ARN.pt=0;if(!ARN.room)return;aReq("/api/v1/arena/"+ARN.room+"/progress",{method:"POST",body:JSON.stringify({v:ARN.v,done:done?1:0})}).then(function(r){if(r.s===200&&r.j.id){var o=ARN.st;ARN.st=r.j;aPaint(o)}}).catch(function(){})};if(done)go();else ARN.pt=setTimeout(go,150)}
function arCd(s){var r=Math.ceil((s.startAt-aClock())/1000);return r>0?r:"انطلق!"}
function arTeamCls(p){return p.team?"tmB":"tmA"}
function arRank(s){var P=s.players.slice();if(s.status!=="ended")P.sort(function(a,b){return b.v-a.v});var mx=s.type==="reps"?s.target:Math.max(5,P.reduce(function(m,p){return Math.max(m,p.v)},0)),o="";
if(s.teams&&s.status!=="lobby"){var t=[0,0];P.forEach(function(p){t[p.team]+=p.v});o+='<div class="art"><span class="tmA">الفريق الأحمر <b>'+t[0]+'</b></span><span class="tmB">الفريق الأزرق <b>'+t[1]+'</b></span></div>'}
P.forEach(function(p){o+='<div class="arr'+(p.me?" me":"")+'"><span class="arn">'+esc(p.e)+" "+esc(p.n)+'</span><div class="bar"><i class="'+(s.teams?arTeamCls(p):"")+'" style="width:'+Math.min(100,Math.round(p.v/Math.max(1,mx)*100))+'%"></i></div><b dir="ltr">'+p.v+(s.type==="hold"?"s":"")+'</b></div>'});return o}
function arPlayers(s){return'<div class="arpl">'+s.players.map(function(p){return'<span class="chip'+(s.teams?(p.team?" bl":" or"):"")+'">'+esc(p.e)+" "+esc(p.n)+(p.me?" (أنت)":"")+'</span>'}).join("")+'</div>'}
function arNet(){var g=D.gym,lan=ARN.base&&ARN.base===g.u1,s;if(!ARN.net)s='<span class="chip or">مفيش اتصال</span> <button data-a="arr">جرّب تاني</button>';else s='<span class="chip ok">'+(lan?"نقطة اتصال الجيم":"عن بُعد")+'</span> <span class="m"><bdi dir="ltr">'+ARN.ping+'ms</bdi></span>';
return'<div class="c arN"><div><b>'+esc(g.gn||"الجيم")+'</b><div class="m">'+(ARN.net?(lan?"متصل بنفس شبكة الجيم: أسرع وأدق للعب الجماعي.":"الاتصال عن بُعد ممكن يبقى أبطأ. اتصل بواي فاي الجيم للعب الأسرع."):"اتصل بنقطة اتصال (واي فاي) الجيم وجرّب تاني.")+'</div></div><div class="arns">'+s+'</div></div>'}
function arGames(){var S=ARN.sel,ex=S.type==="reps"?["ضغط","سكوات","كرنش بطن","عقلة"]:["بلانك","جلسة الحيطة","تعلّق على العقلة"];if(ex.indexOf(S.ex)<0)S.ex=ex[0];
var o='<div class="c"><h2>ابدأ لعبة</h2><div class="g g2"><button data-a="ark" data-x="reps" class="'+(S.type==="reps"?"on":"")+'">سباق تكرارات</button><button data-a="ark" data-x="hold" class="'+(S.type==="hold"?"on":"")+'">تحدي ثبات</button></div><div class="arC">'+ex.map(function(e){return'<button data-a="arx" data-x="'+e+'" class="'+(S.ex===e?"on":"")+'">'+e+'</button>'}).join("")+'</div>';
if(S.type==="reps")o+='<p class="m" style="margin:4px 0">عدد التكرارات</p><div class="g g4">'+[10,20,30,50].map(function(n){return'<button data-a="arn" data-x="'+n+'" class="'+(S.tg===n?"on":"")+'"><bdi dir="ltr">'+n+'</bdi></button>'}).join("")+'</div>';
o+='<p class="m" style="margin:10px 0 4px">طريقة اللعب</p><div class="g g2"><button data-a="aro" data-x="0" class="'+(!S.teams?"on":"")+'">فردي</button><button data-a="aro" data-x="1" class="'+(S.teams?"on":"")+'">فريقين</button></div><button class="p big" style="margin-top:12px" data-a="arc"'+(ARN.net?"":" disabled")+'>افتح الغرفة</button></div>';
o+='<div class="nsh"><h2>غرف مفتوحة</h2><button class="lnk" data-a="arr">تحديث</button></div>';var L=ARN.list;
if(!L)o+='<p class="m">بنجيب الغرف…</p>';else if(!L.length)o+='<p class="m">مفيش غرف مفتوحة دلوقتي. افتح أنت غرفة وادعي الأعضاء.</p>';
else L.forEach(function(g){o+='<div class="c arG"><div><b>'+esc(g.title)+(g.type==="reps"?" × "+g.target:"")+'</b><div class="m">'+(g.type==="reps"?"سباق تكرارات":"تحدي ثبات")+(g.teams?" · فريقين":"")+' · <bdi dir="ltr">'+g.n+'</bdi> لاعبين · '+(g.status==="lobby"?"مفتوحة":"بدأت")+'</div></div>'+(g.status==="lobby"?'<button class="p" data-a="arj" data-x="'+g.id+'">انضم</button>':'<span class="chip">بدأت</span>')+'</div>'});return o}
function arBoard(){var B=ARN.board,o='<div class="c"><h2>ترتيب الأرينا هذا الأسبوع</h2>';if(!B)return o+'<p class="m">بنجيب الترتيب…</p></div>';if(!B.length)return o+'<p class="m">لسه محدش لعب الأسبوع ده. أول لعبة تفتح الترتيب!</p></div>';
var md=["🥇","🥈","🥉"];B.forEach(function(x,i){o+='<div class="chr"'+(x.me?' style="border-color:var(--gold)"':"")+'><div class="mh"><b>'+(md[i]||(i+1)+".")+" "+esc(x.e)+" "+esc(x.n)+'</b><b>'+(+x.p||0)+' نقطة</b></div><div class="m">ألعاب: <bdi dir="ltr">'+(+x.g||0)+'</bdi> · انتصارات: <bdi dir="ltr">'+(+x.w||0)+'</bdi></div></div>'});return o+'</div>'}
function arLive(s){var me=s.players.filter(function(p){return p.me})[0]||{v:0,done:0},o="";
if(me.done)o+='<div class="arbig"><span class="m">خلّصت!</span><b dir="ltr">'+me.v+(s.type==="reps"?" / "+s.target:"s")+'</b><span class="m">استنى باقي اللاعبين…</span></div>';
else if(s.type==="reps")o+='<div class="arbig"><b id="arv" dir="ltr">'+ARN.v+' / '+s.target+'</b></div><button class="p big arTap" data-a="arp"><bdi dir="ltr">+1</bdi></button><div class="g g2" style="margin-top:8px"><button data-a="arm"><bdi dir="ltr">−1</bdi> (تصحيح)</button><button data-a="arx2">خلّصت</button></div>';
else o+='<div class="arbig"><b id="arv" dir="ltr">'+(ARN.hs?((aClock()-ARN.hs)/1000).toFixed(1):"0.0")+'</b><span class="m">ثانية</span></div><button class="p big arTap" data-a="arh">'+(ARN.hs?"نزلت":"ثبّت")+'</button>';
return o+'<h2 style="margin-top:14px">الترتيب اللحظي</h2><div id="arl">'+arRank(s)+'</div>'}
function arEnd(s){var o='<h2>النتيجة</h2>';if(s.teams&&s.tot)o+='<div class="art"><span class="tmA">الفريق الأحمر <b>'+s.tot[0]+'</b></span><span class="tmB">الفريق الأزرق <b>'+s.tot[1]+'</b></span></div><p class="m">'+(s.win<0?"تعادل!":"فاز الفريق "+(s.win===0?"الأحمر":"الأزرق"))+'</p>';
var md=["🥇","🥈","🥉"];o+=s.players.map(function(p,i){return'<div class="arr arE'+(p.me?" me":"")+'"><span class="arn">'+(s.teams?"":(md[i]||(i+1)+"."))+" "+esc(p.e)+" "+esc(p.n)+'</span><b dir="ltr">'+p.v+(s.type==="hold"?"s":"")+'</b><b class="arpt">+'+p.pts+' نقطة</b></div>'}).join("");return o+'<button class="p big" style="margin-top:12px" data-a="arl">رجوع للأرينا</button>'}
function arRoom(){var s=ARN.st,o='<div class="c arR"><div class="arh"><div><span class="m">'+(s.type==="reps"?"سباق تكرارات":"تحدي ثبات")+(s.teams?" · فريقين":" · فردي")+'</span><h2 style="margin:2px 0">'+esc(s.title)+(s.type==="reps"?" × "+s.target:"")+'</h2></div><div class="arcode"><span class="m">كود الغرفة</span><b dir="ltr">'+s.id+'</b></div></div>';
if(s.status==="lobby")o+=arPlayers(s)+(s.host?'<button class="p big" style="margin-top:12px" data-a="ars">ابدأ اللعبة</button><p class="m">بعد الضغط بيبدأ عدّ تنازلي 5 ثواني لكل اللاعبين في نفس اللحظة.</p>':'<p class="m">في انتظار المضيف يبدأ اللعبة…</p>')+'<button class="lnk" data-a="arl">خروج من الغرفة</button>';
else if(s.status==="countdown")o+='<div class="arcd"><span class="m">استعد</span><b id="arcd">'+arCd(s)+'</b></div>'+arPlayers(s);
else if(s.status==="live")o+=arLive(s);else o+=arEnd(s);return o+'</div>'}
function vArena(){var g=D.gym,o='<button data-a="hm" style="margin-bottom:8px">← رجوع</button><h1>الأرينا</h1>';
if(!g||!g.on)return o+'<div class="c"><h2>الأرينا محتاجة سيرفر الجيم</h2><p class="m">الأرينا وجيم مود بيشتغلوا لما الجيم يظبط سيرفره ويبعتلك لينك التفعيل. لو إنت عضو في جيم، اطلب منه اللينك أو الـQR.</p></div>';
o+=arNet();if(ARN.err)o+='<div class="warn">'+esc(ARN.err)+'</div>';if(ARN.room&&ARN.st)return o+arRoom();
o+='<div class="g g2 arT"><button data-a="art" data-x="g" class="'+(ARN.tab==="g"?"on":"")+'">الألعاب</button><button data-a="art" data-x="b" class="'+(ARN.tab==="b"?"on":"")+'">ترتيب الأرينا</button></div>';return o+(ARN.tab==="g"?arGames():arBoard())}

function mGym(){var g=D.gym,o='<div class="mh"><h2 style="margin:0">🏋️ الجيم</h2><button data-a="mx" aria-label="إغلاق">✕</button></div>';
  if(GPEND)return o+'<div class="c"><h2>ربط بـ '+esc(GPEND.g||"الجيم")+'</h2><p>الجيم عايز يسجلك كعضو'+(GPEND.n?' باسم <b>'+esc(GPEND.n)+'</b>':'')+'.</p><p class="m">اللي هيتشارك مع الجيم: اسمك المختصر ونقاطك الأسبوعية وعدد جلساتك وشاراتك. <b>مش هيشوف</b> بياناتك الصحية ولا وزنك ولا تمارينك. تقدر تفك الربط في أي وقت.</p><div class="g g2"><button class="p" data-a="gmc">تأكيد الربط</button><button data-a="gmn">إلغاء</button></div></div>';
  if(g&&g.on){setTimeout(gQr,30);return o+'<div class="c" style="text-align:center"><h2>'+esc(g.gn||"الجيم")+(g.mn?' · '+esc(g.mn):'')+'</h2><div class="gqr" id="gqr" role="img" aria-label="كود QR بتاع عضويتك"></div><p>كود العضوية: <b dir="ltr">'+esc(g.id)+'</b></p><p class="m" id="gqt"></p></div><div class="c"><h2>الاتصال</h2><p class="m">'+gStat()+'</p><div class="g g2"><button class="p" data-a="gms">تحديث</button><button data-a="gmx">فك الربط</button></div></div><p class="m">متشاركش سكرين شوت للكود. والنقاط بتتبعت من جهازك ومبتتحققش منها.</p>'}
  return o+'<div class="c"><h2>اربط حسابك بالجيم</h2><p class="m">الأسهل: اطلب من الجيم لينك أو QR التفعيل وافتحه بكاميرا الموبايل. أو ادخل البيانات يدويًا:</p><label class="m">كود العضوية</label><input id="gc" dir="ltr" maxlength="40" style="width:100%"><label class="m">المفتاح السري</label><input id="gk" dir="ltr" maxlength="80" style="width:100%"><label class="m">عنوان سيرفر الجيم (واي فاي)</label><input id="gu1" dir="ltr" placeholder="http://192.168.1.10:8787" style="width:100%"><label class="m">عنوان السيرفر على الإنترنت</label><input id="gu2" dir="ltr" placeholder="https://gym.example.com" style="width:100%"><button class="p big" data-a="gmj">اربط</button><p class="m" id="gms2"></p></div>'}
function lgHome0(){var r=lgRows(),i=0;r.forEach(function(x,k){if(x.me)i=k});
  return'<div class="c"><div class="mh"><h2 style="margin:0">🏆 المنافسة</h2><button data-a="lgo">افتح</button></div><p class="m" style="margin:6px 0 0">'+(r.length>1?"ترتيبك "+(i+1)+" من "+r.length+" · "+r[i].p+" نقطة الأسبوع ده":"اعمل دوري مع أصحابك وتنافسوا على النقط كل أسبوع.")+'</p></div>'}
function mLg(){var L=D.lg,r=lgRows(),md3=["🥇","🥈","🥉"],o='<div class="mh"><h2 style="margin:0">🏆 المنافسة</h2><button data-a="mx" aria-label="إغلاق">✕</button></div>';
  if(LGP)o+='<div class="c" style="border-color:var(--a)"><h2>اتلقيت نتيجة جديدة</h2><p>'+LGP.e+' <b>'+esc(LGP.n)+'</b> · '+LGP.p+' نقطة الأسبوع ده</p><div class="g g2"><button class="p" data-a="lpa">ضيفه للدوري</button><button data-a="lpx">تجاهل</button></div></div>';
  o+='<div class="c"><h2>ملفك</h2><input id="lgn" maxlength="20" placeholder="اسمك في الدوري" value="'+esc(L.me.n)+'" style="width:100%;margin:4px 0"><div>'+LGE.map(function(e,i){return'<button data-a="lge" data-x="'+i+'" class="'+(L.me.e===e?"on":"")+'" style="padding:6px 10px;margin:2px">'+e+'</button>'}).join("")+'</div><input id="lgc" maxlength="20" dir="ltr" placeholder="كود الدوري (اتفقوا عليه مع أصحابك)" value="'+esc(L.code)+'" style="width:100%;margin:6px 0"><button data-a="lgsv">حفظ</button></div>';
  o+=gymBoardCard();o+='<div class="c"><h2>ترتيب الأسبوع ده</h2>'+r.map(function(x,i){return'<div class="chr"'+(x.me?' style="border-color:var(--a)"':'')+'><div class="mh"><b>'+(md3[i]||(i+1)+".")+' '+x.e+' '+esc(x.n)+'</b><b>'+x.p+' نقطة</b></div><div class="m">جلسات الأسبوع: '+x.s+' · ستريك: '+x.st+' · شارات: '+x.b+' · إجمالي: '+x.t+' نقطة</div>'+(!x.me&&!x.cur?'<div class="m">لسه ماشاركش نتيجة الأسبوع ده.</div>':'')+(x.me?'':'<button data-a="lgd" data-x="'+x.id+'">إزالة</button>')+'</div>'}).join("")+'</div>';
  o+='<div class="c"><h2>شارك نتيجتك</h2><p class="m">ابعت اللينك لأصحابك على واتساب. لما يفتحوه هيضيفوا نتيجتك عندهم، وانت تضيف نتيجتهم بنفس الطريقة.</p><div class="g g2"><button class="p" data-a="lsh">مشاركة</button><button data-a="lwa">واتساب</button></div><p class="m" id="lgm"></p><textarea id="lgi" rows="3" dir="ltr" placeholder="الصق كود صاحبك أو اللينك هنا" style="width:100%"></textarea><button data-a="lgi2">ضيف نتيجة</button></div>';
  return o+'<p class="m">النقاط: 50 للجلسة + نقطتين لكل مجموعة (حد أقصى 150 في اليوم) + 30 لكل شارة (حد أقصى 150 في الأسبوع) + 100 لكل تحدي (حد أقصى 200) + 20 لأسبوع كامل. الحد اليومي بيمنع الإفراط في التمرين. النتايج بتتبادل بالكود ومبتتحققش منها، فالمنافسة قايمة على الأمانة بين الأصحاب.</p>'}
function lgSay(t){var m=$("lgm");if(m)m.textContent=T(t)}
function lgText(){var c=lgCard();return T("🏆 دوري FITZONE — ")+c.n+": "+c.p+" "+T("نقطة الأسبوع ده. افتح اللينك وضيف نتيجتي:")+"\n"+location.href.split("#")[0]+"#lg="+lgEnc(c)}
function lgHash(){if(!/^#lg=/.test(location.hash))return;var c=lgDec(location.hash);try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}if(c){LGP=c;md={t:"lg"};dm()}}
var TIER=["🥉","🥈","🥇"],TGL={bx:"🥊 عضلات ملاكمة",tn:"🧵 تقوية أوتار",lg:"🔗 تقوية أربطة",co:"🎯 كور",cd:"❤️ كارديو"};
var BF=[{id:"ses",g:1,ic:"🏁",n:"الالتزام",d:"عدد الجلسات اللي كمّلتها",th:[1,12,36],u:"جلسة مكتملة",v:function(S){return S.ses}},
{id:"pw",g:1,ic:"🗓️",n:"الأسابيع الكاملة",d:"أسابيع كمّلت فيها كل أيام خطتك",th:[1,4,12],u:"أسبوع كامل",v:function(S){return S.pw}},
{id:"min",g:1,ic:"⏱️",n:"وقت التمرين الكلي",d:"مجموع الدقايق اللي اتمرنتها",th:[150,600,1800],u:"دقيقة تمرين",v:function(S){return S.min}},
{id:"rg",g:1,ic:"🧭",n:"المستكشف",d:"عدد العضلات المختلفة اللي اشتغلت عليها",th:[4,8,12],u:"عضلة مختلفة",v:function(S){return S.rg}},
{id:"fl",g:1,ic:"⚡",n:"الفشل المنضبط",d:"مرات وصلت فيها للفشل العضلي بشكل سليم",th:[3,15,40],u:"مجموعة فشل ناجحة",v:function(S){return S.fail}},
{id:"care",g:1,ic:"⚖️",n:"متابعة الجسم",d:"مرات سجّلت فيها وزنك",th:[1,4,12],u:"قياس وزن",v:function(S){return(D.bw||[]).length}},
{id:"tg_bx",g:2,ic:"🥊",n:"عضلات الملاكمة",d:"مجموعات في تمارين موسومة بالوسم ده",th:[20,80,200],u:"مجموعة تمرين",v:function(S){return S.tag.bx||0}},
{id:"tg_tn",g:2,ic:"🧵",n:"حارس الأوتار",d:"مجموعات في تمارين موسومة بالوسم ده",th:[20,80,200],u:"مجموعة تمرين",v:function(S){return S.tag.tn||0}},
{id:"tg_lg",g:2,ic:"🔗",n:"حارس الأربطة",d:"مجموعات في تمارين موسومة بالوسم ده",th:[20,80,200],u:"مجموعة تمرين",v:function(S){return S.tag.lg||0}},
{id:"tg_co",g:2,ic:"🎯",n:"قلب الكور",d:"مجموعات في تمارين موسومة بالوسم ده",th:[20,80,200],u:"مجموعة تمرين",v:function(S){return S.tag.co||0}},
{id:"tg_cd",g:2,ic:"❤️",n:"نبض الكارديو",d:"مجموعات في تمارين موسومة بالوسم ده",th:[10,40,100],u:"مجموعة تمرين",v:function(S){return S.tag.cd||0}}];
var CH=[{id:"wk",ic:"🔥",n:"تحدي الالتزام",d:"كمّل جلسات خطتك في أسبوع واحد",days:7,tg:function(){return Math.max(2,Math.min(D.days.length||3,4))},u:"جلسة مكتملة",v:function(W){return W.ses}},
{id:"bx",ic:"🥊",n:"تحدي الملاكمة",d:"مجموعات من تمارين وسم عضلات الملاكمة",days:14,tg:40,u:"مجموعة تمرين",v:function(W){return W.tag.bx||0}},
{id:"co",ic:"🎯",n:"تحدي الكور",d:"مجموعات من تمارين وسم كور",days:14,tg:30,u:"مجموعة تمرين",v:function(W){return W.tag.co||0}},
{id:"tn",ic:"🧵",n:"تحدي الأوتار",d:"مجموعات من تمارين وسم تقوية أوتار",days:14,tg:25,u:"مجموعة تمرين",v:function(W){return W.tag.tn||0}},
{id:"lg",ic:"🔗",n:"تحدي الأربطة",d:"مجموعات من تمارين وسم تقوية أربطة",days:14,tg:25,u:"مجموعة تمرين",v:function(W){return W.tag.lg||0}},
{id:"rg",ic:"🧭",n:"تحدي التنوّع",d:"اشتغل على عضلات مختلفة",days:14,tg:8,u:"عضلة مختلفة",v:function(W){return W.rg}},
{id:"cd",ic:"❤️",n:"تحدي القلب",d:"مجموعات من تمارين وسم كارديو",days:14,tg:20,u:"مجموعة تمرين",v:function(W){return W.tag.cd||0}},
{id:"fl",ic:"⚡",n:"تحدي الفشل المنضبط",d:"مجموعات فشل بشكل سليم",days:14,tg:3,u:"مجموعة فشل ناجحة",need:function(){return D.un.indexOf("fail")>=0||D.goals.indexOf("fail")>=0},v:function(W){return W.fail}}];
function chOf(id){return CH.filter(function(c){return c.id===id})[0]}
function chT(c){return typeof c.tg==="function"?c.tg():c.tg}
function bdStats(a,z){var key=(a||"")+"|"+(z||""),c=BSC[key];if(c&&c.lv===LV)return c.S;var S={ses:0,min:0,fail:0,tag:{},reg:{},wk:{},pw:0};
Object.keys(D.log).forEach(function(k){if(a&&(k<a||k>z))return;var l=D.log[k],d=new Date(k+"T12:00:00"),w=dk(new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+1)%7));S.ses++;S.min+=l.m||0;if(l.f)S.fail+=l.f.k||0;S.wk[w]=(S.wk[w]||0)+1;
Object.keys(l.x||{}).forEach(function(id){var n=+l.x[id]||0;if(!X[id]||!n)return;tagsOf(id).forEach(function(t){S.tag[t[0]]=(S.tag[t[0]]||0)+n});var p=pr(id);if(p)S.reg[p]=(S.reg[p]||0)+n})});
var np=D.days.length;if(np)Object.keys(S.wk).forEach(function(w){if(S.wk[w]>=np)S.pw++});S.rg=Object.keys(S.reg).length;BSC[key]={lv:LV,S:S};return S}
function evalBd(){if(EVK===LV+dk())return[];var S=bdStats(),nb=[];
BF.forEach(function(f){var v=f.v(S);f.th.forEach(function(t,i){var k=f.id+":"+i;if(v>=t&&!D.bd[k]){D.bd[k]=dk();nb.push({ic:TIER[i]+" "+f.ic,n:f.n})}})});
D.ch.a=D.ch.a.filter(function(a){var c=chOf(a.id);if(!c)return false;var end=addDays(a.s,c.days-1);
if(c.v(bdStats(a.s,end))>=chT(c)){D.ch.dn[a.id]=(D.ch.dn[a.id]||0)+1;D.bd["ch:"+a.id]=D.bd["ch:"+a.id]||dk();nb.push({ic:"🏆 "+c.ic,n:c.n,ch:1});return false}
return dk()<=end});
if(nb.length){D.bn=(D.bn||[]).concat(nb.map(function(x){return x.ic}));save()}EVK=LV+dk();return nb}
function bdBar(v,t){return'<div class="bar"><i style="width:'+Math.min(100,Math.round(v/t*100))+'%"></i></div>'}
function chRow(a){var c=chOf(a.id),end=addDays(a.s,c.days-1),W=bdStats(a.s,end),v=Math.min(c.v(W),chT(c)),left=Math.max(1,Math.round((new Date(end+"T12:00:00")-new Date(dk()+"T12:00:00"))/864e5)+1);
return'<div class="chr"><b>'+c.ic+' '+c.n+'</b><div class="m">'+c.d+' · '+chT(c)+' '+c.u+'</div>'+bdBar(v,chT(c))+'<div class="m"><bdi dir="ltr">'+v+' / '+chT(c)+'</bdi> · '+left+' '+(left===1?"يوم متبقي":"أيام متبقية")+'</div><button data-a="chx" data-x="'+c.id+'">إلغاء التحدي</button></div>'}
function bdHome(){evalBd();var tot=0,got=0,last=[];BF.forEach(function(f){f.th.forEach(function(t,i){tot++;if(D.bd[f.id+":"+i]){got++;last.push([D.bd[f.id+":"+i],TIER[i]+f.ic])}})});
last.sort(function(a,b){return a[0]<b[0]?1:-1});
return'<div class="c"><div class="mh"><h2 style="margin:0">🏅 الشارات والتحديات</h2>'+((D.bn||[]).length?'<span class="chip ok">جديد</span>':'')+'</div><p class="m" style="margin:6px 0">'+got+' / '+tot+' شارة <span class="bdm">'+last.slice(0,6).map(function(x){return x[1]}).join(" ")+'</span></p>'+(D.ch.a.length?D.ch.a.map(chRow).join(""):'<p class="m">ابدأ تحدي من القايمة علشان تحفّز نفسك.</p>')+'<button data-a="bdo" class="big">عرض الكل</button></div>'}
function fRow(f,S){var v=f.v(S),nx=-1,i,o='';for(i=0;i<f.th.length;i++)if(v<f.th[i]){nx=i;break}
return'<div class="c bdc"><div class="mh"><b>'+f.ic+' '+f.n+'</b><span class="bdm">'+f.th.map(function(t,i){return D.bd[f.id+":"+i]?TIER[i]:'<span class="lk">○</span>'}).join(" ")+'</span></div><div class="m">'+f.d+'</div>'+(nx<0?'<div class="m">✓ كل المستويات اتفتحت</div>'+bdBar(1,1):bdBar(v,f.th[nx])+'<div class="m">'+TIER[nx]+' <bdi dir="ltr">'+v+' / '+f.th[nx]+'</bdi> '+f.u+'</div>')+'</div>'}
function mBd(){var S=bdStats(),o='<div class="mh"><h2 style="margin:0">🏅 الشارات والتحديات</h2><button data-a="mx" aria-label="إغلاق">✕</button></div>',act=D.ch.a.map(function(a){return a.id});
o+='<div class="c"><h2>التحديات</h2><p class="m">التحديات اختيارية ومفيش عقوبة لو سبتها أو وقفت بسبب ألم أو تعب. تقدر تشغّل تحديين مع بعض بحد أقصى.</p>';
if(D.ch.a.length)o+='<h2 class="sec">شغّال دلوقتي</h2>'+D.ch.a.map(chRow).join("");
if(D.ch.a.length>=2)o+='<p class="m">وصلت للحد الأقصى: تحديين شغّالين.</p>';
o+='<h2 class="sec">متاحة</h2>'+CH.filter(function(c){return act.indexOf(c.id)<0}).map(function(c){var nd=c.need&&!c.need(),ok=!nd&&D.ch.a.length<2,n=D.ch.dn[c.id]||0;
return'<div class="chr"><b>'+c.ic+' '+c.n+'</b>'+(n?' <span class="chip ok">✔ '+n+' / اتكمّل</span>':'')+'<div class="m">'+c.d+' · '+chT(c)+' '+c.u+' · خلال '+c.days+' أيام</div><button data-a="chs" data-x="'+c.id+'"'+(ok?'':' disabled')+'>ابدأ التحدي</button>'+(nd?'<div class="m">التحدي ده محتاج تفتح هدف الفشل العضلي الأول.</div>':'')+'</div>'}).join("")+'</div>';
o+='<h2 class="sec">الالتزام والتقدم</h2>'+BF.filter(function(f){return f.g===1}).map(function(f){return fRow(f,S)}).join("");
o+='<h2 class="sec">شارات الوسوم</h2>'+BF.filter(function(f){return f.g===2}).map(function(f){return fRow(f,S)}).join("");
return o+'<p class="m">الشارات للتحفيز بس: مفيش أي شارة بتعتمد على وزن تقيل أو تمرين مع ألم، ووسوم الأوتار والأربطة بتوصف نوع الحِمل ومش علاج.</p>'}
function nbHtml(){var nb=(ses&&ses.nb)||[];if(!nb.length)return"";return'<div class="c" style="border-color:var(--a)"><h2>🎉 شارات جديدة</h2>'+nb.map(function(x){return'<div class="bdn">'+x.ic+' <b>'+x.n+'</b>'+(x.ch?' · <span class="chip ok">تحدي اتكمّل</span>':'')+'</div>'}).join("")+'<button data-a="bdo">عرض الكل</button></div>'}
function bdFor(id){var S=bdStats(),o='',seen={};tagsOf(id).forEach(function(t){var f=BF.filter(function(x){return x.id==="tg_"+t[0]})[0];if(!f||seen[f.id])return;seen[f.id]=1;var v=f.v(S),nx=-1,i;for(i=0;i<f.th.length;i++)if(v<f.th[i]){nx=i;break}
o+='<div class="m">'+f.ic+' <b>'+f.n+'</b> · مجموعاتك: <bdi dir="ltr">'+v+(nx>=0?' / '+f.th[nx]:'')+'</bdi></div>'});
if(pr(id))o+='<div class="m">🧭 بيتحسب كمان في شارة المستكشف</div>';
return o?'<div class="c"><h2>🏅 بيتحسب في الشارات</h2>'+o+'<button data-a="bdo">عرض الشارات</button></div>':""}
function tagHtml(k){return tagsOf(k).map(function(t){return'<span class="tg tg-'+t[0]+'">'+t[1]+'</span>'}).join("")}
var LT=[{k:"u",n:"أعلى الجسم",s:[["all","الكل"],["chest","الصدر",["chest"]],["delts","الكتف",["delts"]],["back","الضهر",["lats","rhomb","cuff"]],["tn","الترابيس والرقبة",["traps","neck"]],["biceps","الباي",["biceps"]],["triceps","التراي",["triceps"]],["forearm","الساعد",["forearm"]]]},
{k:"c",n:"الجذع",s:[["all","الكل"],["abs","البطن",["abs"]],["obl","الجانب",["obl"]],["lowback","أسفل الضهر",["lowback"]],["serr","المشرشرة",["serr"]]]},
{k:"l",n:"أسفل الجسم",s:[["all","الكل"],["quad","الفخذ الأمامي",["quad"]],["ham","الفخذ الخلفي",["ham"]],["glutes","المؤخرة",["glutes"]],["adduct","الفخذ الداخلي",["adduct"]],["calf","السمانة",["calf"]],["tib","الساق الأمامية",["tib"]],["hipf","مثنيات الفخذ",["hipf"]]]},
{k:"s",n:"تخصصي",s:[["all","الكل"],["cd","كارديو"],["bx","ملاكمة / MMA"],["tn","أوتار"],["lg","أربطة"],["co","كور"]]}],lt="u",lsb="all",lbd=true;
function inL(k,mk,sk){var p=pr(k),m=LT.filter(function(t){return t.k===mk})[0];
if(mk==="s"){var tg=tagsOf(k).map(function(t){return t[0]});return sk==="all"?tg.length>0:tg.indexOf(sk)>=0}
var un=[];m.s.forEach(function(x){if(x[2])un=un.concat(x[2])});
if(sk==="all")return un.indexOf(p)>=0;var sb=m.s.filter(function(x){return x[0]===sk})[0];return!!sb&&sb[2].indexOf(p)>=0}
var LQN=0;
function libList(){var o="",n=0,q=nrm(lq.trim());Object.keys(X).forEach(function(k){var e=X[k];
if(q){if(nrm(e.n+" "+e.m+" "+(DICT[e.n]||"")+" "+(DICT[e.m]||"")+" "+pat(k)+" "+tagsOf(k).map(function(t){return t[1]}).join(" ")).indexOf(q)<0)return}else if(!inL(k,lt,lsb))return;n++;
o+='<div class="c xc" role="button" tabindex="0" data-a="xo" data-x="'+k+'" aria-label="'+e.n+'">'+fig(e.p,k)+'<b>'+e.n+'</b><div class="tgs">'+tagHtml(k)+'</div><span class="chip">'+e.m+'</span><span class="chip">'+e.w+'</span><span class="chip bl">'+pat(k)+'</span>'+(tierOf(k)?'<span class="chip bl">مستوى '+tierOf(k)+'</span>':'<span class="chip">مش في الجلسات التلقائية</span>')+(e.rv?'<span class="chip or">إرشادي — يحتاج مراجعة مختص</span>':'')+(e.t.length?'<span class="chip or">حذر: '+e.t.map(function(x){return AR[x]}).join("، ")+'</span>':'')+'<p class="m" style="margin:6px 0 0">'+e.c+'</p><span class="m" style="color:var(--a)">اضغط لعرض العضلات المستهدفة ◀</span></div>'});
LQN=n;return n?o:'<div class="c m">مفيش تمرين بالاسم ده. جرّب كلمة تانية أو غيّر التبويب.</div>'}
function vPrograms(){
var b=null;try{b=build()}catch(e){}
var o='<h1>البرامج</h1><p class="m">برنامجك الحالي، والبرامج الجاهزة، وروتيناتك.</p>';
o+='<div class="c"><h2 style="margin-top:0">برنامجك الحالي</h2>'+(b?'<p><b>'+TY[b.ty].n+'</b> — '+TY[b.ty].d+'</p><p class="m">'+D.days.length+' أيام في الأسبوع · الجلسة حوالي '+Math.round(b.plan/60)+' دقيقة · '+(D.goals||[]).map(function(g){return GL[g]?GL[g].n:g}).join(" + ")+'</p>':'<p class="m">لسه محتاج تخلّص الإعداد الأول من «بياناتي».</p>')+'<p class="m">خطة الأسبوع: '+wkPlan()+'</p><div class="g g2"><button class="p" data-a="'+(ses&&ses.ph!=="d"?"rs":"og")+'">'+(ses&&ses.ph!=="d"?"كمّل الجلسة":"ابدأ تمرين النهاردة")+'</button><button data-a="go" data-x="u">تعديل الأيام</button></div></div>';
var PRE=[["جسم كامل — ٣ أيام",[6,1,3],"كل عضلة مرتين لـ٣ في الأسبوع، والأنسب للمبتدئ"],["علوي / سفلي — ٤ أيام",[6,0,2,4],"تقسيم علوي وسفلي بالتبادل"],["تقسيم — ٥ أيام",[6,0,1,3,4],"كل يوم مجموعة عضلات"]];
o+='<div class="c"><h2>برامج جاهزة</h2><p class="m">بتغيّر أيام التمرين بس، والتطبيق بيولّد الجلسات بنفسه على حسب أيامك وهدفك.</p>';
PRE.forEach(function(p){var on=D.days.slice().sort().join()===p[1].slice().sort().join();o+='<div class="rtp"><div><b>'+p[0]+'</b><div class="m">'+p[2]+'</div></div><button data-a="pl" data-x="'+JSON.stringify(p[1])+'" class="'+(on?"p":"")+'">'+(on?"مطبّق":"اختار")+'</button></div>'});
o+='</div>';
return o+rtCard()}
function vProgress(){return'<h1>التقدم</h1><p class="m">الوزن والقياسات وأقصى وزن والصور وسجل الجلسات.</p>'+vProg()+vCal0()+vVol()}
var m3dSel="";
function m3dEntry(){return'<button class="mmap" data-a="m3d"><span class="mi">'+ico("body",30)+'</span><span class="mt"><b>الخريطة العضلية</b><span>مجسم 3D — دوس على أي عضلة وشوف تمارينها</span></span><span class="mc">'+ico("arrowL",20)+'</span></button>'}
function vMap3d(){
return'<div id="m3droot">'
+'<div id="m3dtop"><button data-a="m3dback">← رجوع للتمارين</button></div>'
+'<div id="m3dcard" hidden><button id="m3dx" aria-label="إغلاق">✕</button><h2 id="m3dn"></h2><p id="m3df"></p><button class="p big" id="m3dgo" style="width:100%;margin-top:8px">شوف تمارينه ◀</button></div>'
+'<div id="m3dload"><div><span>بيحمّل المجسم…</span><div class="bar"><i id="m3dbar"></i></div></div></div>'
+'</div>'}
function m3dTab(id){var tab="",sub="";
LT.forEach(function(t){t.s.forEach(function(x){if(!sub&&x[2]&&x[2].indexOf(id)>=0){tab=t.k;sub=x[0]}})});
return tab?{t:tab,s:sub}:null}
function m3dPick(card){
var c=$("m3dcard");if(!c)return;
if(!card){c.hidden=true;m3dSel="";return}
m3dSel=card.id;
var tb=m3dTab(card.id),n=0;
if(tb)n=Object.keys(X).filter(function(k){return inL(k,tb.t,tb.s)}).length;
var nm=RG[card.id]?RG[card.id].n:(card.n||"");
$("m3dn").textContent=nm+(n?' · '+n+' تمرين في المكتبة':'');
$("m3df").textContent=(card.f||"")+(n?'':' مفيش تمارين للعضلة دي في المكتبة لسه.');
var g=$("m3dgo");if(g)g.style.display=n?"":"none";
c.hidden=false}
function m3dGo(){
var id=m3dSel;if(!id)return;
var tb=m3dTab(id);
if(tb){lt=tb.t;lsb=tb.s}
lq="";view="l";draw()}
function m3dBoot(){
var root=$("m3droot");if(!root||window.__m3d)return;
var nav=$("bnav")||$("nav"),tb=$("tb");
if(nav)root.style.setProperty("--m3dnav",Math.min(120,Math.round(nav.getBoundingClientRect().height))+"px");
if(tb)root.style.setProperty("--m3dtb",Math.round(tb.getBoundingClientRect().height)+"px");
var bar=$("m3dbar"),load=$("m3dload");
import("./m3d-app.js").then(function(mod){
return mod.mount({root:root,
onProgress:function(p){if(bar)bar.style.width=Math.max(4,p)+"%"}, 
onReady:function(){if(load){load.classList.add("off");setTimeout(function(){if(load)load.style.display="none"},350)}},
onPick:function(card){m3dPick(card)}})}).then(function(inst){
if(inst&&root.isConnected)window.__m3d=inst;else if(inst)inst.destroy();
}).catch(function(e){
if(load)load.innerHTML='<div style="padding:24px;text-align:center"><b>المجسم مش متاح دلوقتي</b><p class="m">اتأكد من النت وجرّب تاني.</p></div>'})}
function vLib(){
var qq=nrm(lq.trim()),m=LT.filter(function(t){return t.k===lt})[0],ks=Object.keys(X);
var o='<h1>التمارين</h1>'+m3dEntry()+'<input id="ls" class="srch" type="search" placeholder="🔍 ابحث عن تمرين أو عضلة" value="'+esc(lq)+'" aria-label="بحث في التمارين">';
o+='<div class="lt'+(qq?" off":"")+'" role="tablist">'+LT.map(function(t){return'<button role="tab" aria-selected="'+(!qq&&lt===t.k)+'" data-a="lt" data-x="'+t.k+'" class="'+(!qq&&lt===t.k?"on":"")+'">'+t.n+'</button>'}).join("")+'</div>';
o+='<div class="sub'+(qq?" off":"")+'">'+m.s.map(function(x){var c=0;ks.forEach(function(k){if(inL(k,lt,x[0]))c++});return'<button data-a="lsb" data-x="'+x[0]+'" class="'+(!qq&&lsb===x[0]?"on":"")+'">'+x[1]+' ('+c+')</button>'}).join("")+'</div>';
o+='<p class="m">'+(qq?"البحث بيدور في كل التبويبات وبيلغي الفلتر. ":"")+'اضغط على أي تمرين علشان تشوف العضلات الأساسية والمساعدة. التاجز تصنيف إرشادي لنوع الحِمل ومش علاج، ولو عندك ألم أو إصابة استشر دكتور أو أخصائي علاج طبيعي. التمارين المعلّمة "إرشادي" محتاجة مراجعة مدرب.</p>';
var LL=libList();if(qq)o+='<div class="lqinfo" role="status">كل النتائج ('+LQN+')</div>';return o+'<div id="ll">'+LL+'</div>'}
function vOnb(){
function ck(id,txt,on){return'<label class="ck"><input type="checkbox" id="'+id+'"'+(on?" checked":"")+'><span>'+txt+'</span></label>'}
function op(v,t){return'<option value="'+v+'"'+(p.act===v?" selected":"")+'>'+t+'</option>'}
var p=D.p||{sex:"m",age:"",h:"",w:"",act:"1.375",inj:[],risk:[]};
var o='<h1>أهلًا بيك في FITZONE</h1><div class="c"><h2>خطوة واحدة قبل أول تمرينة</h2><p class="m">بنسألك أسئلة قصيرة مرة واحدة بس، علشان الجلسة تطلع مناسبة لجسمك وهدفك.</p></div>';
o+='<div class="c"><h2>١) هدفك دلوقتي</h2><p class="m">اختار هدف واحد. بعد ما تكمّل شهر منه وتلتزم بجلساته، بتتفتح أهداف تانية.</p><div class="g g2">'+[["strength","قوة عضلية","تمارين أساسية ثقيلة وراحة أطول"],["loss","تخسيس","كارديو وعجز سعرات معتدل"]].map(function(g){var on=D.goals.length===1&&D.goals[0]===g[0];return'<button data-a="obg" data-x="'+g[0]+'" class="'+(on?"p":"")+'" aria-pressed="'+on+'"><b>'+g[1]+'</b><br><span class="m">'+g[2]+'</span></button>'}).join("")+'</div></div>';
o+='<div class="c"><h2>٢) بياناتك</h2><div class="g g2"><div><label>النوع</label><select id="sex"><option value="m"'+(p.sex==="m"?" selected":"")+'>ذكر</option><option value="f"'+(p.sex==="f"?" selected":"")+'>أنثى</option></select></div><div><label>السن</label><input id="age" type="number" inputmode="numeric" min="12" max="90" value="'+(p.age||"")+'"></div></div><div class="g g2"><div><label>الطول (سم)</label><input id="h" type="number" inputmode="decimal" value="'+(p.h||"")+'"></div><div><label>الوزن (كجم)</label><input id="w" type="number" inputmode="decimal" value="'+(p.w||"")+'"></div></div><label>نشاطك اليومي</label><select id="act">'+op("1.2","قليل (قاعد أغلب اليوم)")+op("1.375","متوسط")+op("1.55","نشيط")+'</select></div>';
o+='<div class="c"><h2>٣) أيام التمرين في الأسبوع</h2><p class="m">الأيام اللي مش متعلّمة هتبقى أيام راحة.</p><div class="g g2">'+DAYS.map(function(d){return ck("d"+d[0],d[1],D.days.indexOf(d[0])>=0)}).join("")+'</div></div>';
o+='<div class="c"><h2>٤) أسئلة أمان</h2>'+ck("r_heart","عندي ألم أو ضغط في الصدر، أو مرض قلب، أو ضغط/سكر مش منضبط",(p.risk||[]).indexOf("heart")>=0)+ck("r_preg","حامل أو برضّع",(p.risk||[]).indexOf("preg")>=0)+ck("r_recent","عندي إصابة أو عملية حديثة",(p.risk||[]).indexOf("recent")>=0)+ck("r_kid","عندي مرض في الكلى أو سكر أو ضغط/كوليسترول مرتفع أو باخد علاج لده",(p.risk||[]).indexOf("kid")>=0)+ck("r_ed","عندي أو كان عندي اضطراب في الأكل",(p.risk||[]).indexOf("ed")>=0)+'</div>';
o+='<div class="c"><h2>٥) أماكن فيها إصابة أو ألم قديم</h2>'+[["knee","الركبة"],["back","الضهر"],["shoulder","الكتف"],["wrist","الرسغ"],["elbow","الكوع"],["neck","الرقبة"],["hip","الحوض أو الورك"],["ankle","الكاحل"]].map(function(x){return ck("i_"+x[0],x[1],(p.inj||[]).indexOf(x[0])>=0)}).join("")+'</div>';
o+='<button class="p big go" data-a="saveMe" style="width:100%">حفظ وابدأ</button><p class="m">التطبيق إرشادي ومش بديل عن الدكتور.</p>';
return o}
function vMe(){
var p=D.p||{sex:"m",age:"",h:"",w:"",act:"1.375",inj:[],risk:[]};
function ck(id,txt,on){return'<label class="ck"><input type="checkbox" id="'+id+'"'+(on?" checked":"")+'><span>'+txt+'</span></label>'}
function op(v,t){return'<option value="'+v+'"'+(p.act===v?" selected":"")+'>'+t+'</option>'}
var lgn=Object.keys(D.log||{}).length,lvl=lgn<10?"مبتدئ":lgn<40?"متوسط":"متقدم",
gt=(D.goals||[]).map(function(g){return GL[g]?GL[g].n:g}).join(" + ")||"مش محدد",
o='<h1>بياناتي</h1><p class="m">بياناتك وإعدادات التطبيق في مكان واحد.</p>'+(meSaved?'<div class="warn" style="border-color:var(--ok);background:var(--soft)">✓ اتحفظت بياناتك.</div>':'');meSaved=0;
o+='<div class="c"><h2 style="margin-top:0">بياناتك</h2><label>الاسم</label><input id="nm" maxlength="30" autocomplete="name" placeholder="اسمك" value="'+esc(D.nm||"")+'">'
+'<div class="g g2"><div><label>النوع</label><select id="sex"><option value="m"'+(p.sex==="m"?" selected":"")+'>ذكر</option><option value="f"'+(p.sex==="f"?" selected":"")+'>أنثى</option></select></div><div><label>السن</label><input id="age" type="number" inputmode="numeric" min="13" max="90" aria-describedby="e_age" value="'+p.age+'"><p class="err" id="e_age" hidden></p></div></div>'
+'<div class="g g2"><div><label>الطول (سم)</label><input id="h" type="number" inputmode="numeric" aria-describedby="e_h" value="'+p.h+'"><p class="err" id="e_h" hidden></p></div><div><label>الوزن ('+uWs()+')</label><input id="w" type="number" inputmode="decimal" aria-describedby="e_w" value="'+(p.w?uW(p.w):"")+'"><p class="err" id="e_w" hidden></p></div></div>'
+'<label>نشاطك اليومي</label><select id="act">'+op("1.2","قليل (قاعد أغلب اليوم)")+op("1.375","متوسط")+op("1.55","نشيط")+'</select>'
+'<p class="m" style="margin-top:10px">الهدف: <b>'+gt+'</b> · المستوى: <b>'+lvl+'</b> · جلسات مسجلة: <b>'+lgn+'</b></p>'
+'<p class="m">الهدف بيتفتح ويقفل من أول إعداد، والمستوى بيتحسب من عدد الجلسات اللي سجلتها.</p></div>';
o+='<div class="c"><h2>أيام التمرين في الأسبوع</h2><p class="m">الأيام اللي مش متعلّمة هتبقى أيام راحة في التقويم.</p><div class="g g2">'+DAYS.map(function(d){return ck("d"+d[0],d[1],D.days.indexOf(d[0])>=0)}).join("")+'</div><p class="m">3 أيام أو أقل = جسم كامل في كل جلسة (كل عضلة 2-3 مرات في الأسبوع، الأنسب للمبتدئ). 4 أيام أو أكتر = تقسيم علوي/سفلي، وكل عضلة بتتضرب تقريبًا مرة في الأسبوع.</p></div>';
o+='<div class="c"><h2>أسئلة أمان</h2>'+ck("r_heart","عندي ألم أو ضغط في الصدر، أو مرض قلب، أو ضغط/سكر مش منضبط",(p.risk||[]).indexOf("heart")>=0)+ck("r_preg","حامل أو برضّع",(p.risk||[]).indexOf("preg")>=0)+ck("r_recent","عندي إصابة أو عملية حديثة",(p.risk||[]).indexOf("recent")>=0)+ck("r_kid","عندي مرض في الكلى أو سكر أو ضغط/كوليسترول مرتفع أو باخد علاج لده",(p.risk||[]).indexOf("kid")>=0)+ck("r_ed","عندي أو كان عندي اضطراب في الأكل",(p.risk||[]).indexOf("ed")>=0)+'</div>';
o+='<div class="c"><h2>أماكن فيها إصابة أو ألم قديم</h2>'+ck("i_knee","الركبة",(p.inj||[]).indexOf("knee")>=0)+ck("i_back","الضهر",(p.inj||[]).indexOf("back")>=0)+ck("i_shoulder","الكتف",(p.inj||[]).indexOf("shoulder")>=0)+ck("i_wrist","الرسغ",(p.inj||[]).indexOf("wrist")>=0)+ck("i_elbow","الكوع",(p.inj||[]).indexOf("elbow")>=0)+ck("i_neck","الرقبة",(p.inj||[]).indexOf("neck")>=0)+ck("i_hip","الحوض أو الورك",(p.inj||[]).indexOf("hip")>=0)+ck("i_ankle","الكاحل",(p.inj||[]).indexOf("ankle")>=0)+'</div>';
o+='<p class="m" id="meerr" role="status" aria-live="polite"></p><button class="p big" data-a="saveMe" style="width:100%">حفظ بياناتي</button><p class="m">التطبيق إرشادي ومش بديل عن الدكتور.</p>';
o+='<h2 style="margin:20px 2px 8px">الإعدادات</h2>';
o+='<div class="c"><h2 style="margin-top:0">المظهر</h2><div class="g g3"><button data-a="th" data-x="a" class="'+((D.th||"a")==="a"?"on":"")+'">تلقائي</button><button data-a="th" data-x="d" class="'+((D.th||"a")==="d"?"on":"")+'">داكن</button><button data-a="th" data-x="l" class="'+((D.th||"a")==="l"?"on":"")+'">فاتح</button></div></div>';
o+='<div class="c"><h2>اللغة / Language</h2><div class="g g2"><button data-a="lgs" data-x="ar" class="'+(LANG==="ar"?"on":"")+'">العربية</button><button data-a="lgs" data-x="en" class="'+(LANG==="en"?"on":"")+'">English</button></div></div>';
o+='<div class="c"><h2>الوحدات</h2><div class="g g2"><button data-a="un" data-x="m" class="'+(D.u!=="i"?"on":"")+'">كجم / سم</button><button data-a="un" data-x="i" class="'+(D.u==="i"?"on":"")+'">رطل / بوصة</button></div><p class="m">بتغيّر وزن الجسم والقياسات وأقصى وزن في شاشة التقدم. أوزان التمارين في الجلسة بتفضل بالكجم.</p></div>';
o+='<div class="c"><h2>الإشعارات والتذكيرات</h2><label>تذكير بميعاد التمرين</label><div class="wr"><input id="rtm" type="time" value="'+(D.rt||"18:00")+'"><button data-a="ics">تنزيل تذكيرات (.ics)</button></div><p class="m" id="icm">احفظ أيامك الأول، وبعدين نزّل الملف وافتحه علشان تتضاف لتقويم موبايلك بتنبيه قبلها بـ10 دقايق.</p><div style="margin-top:8px"><button data-a="ntf">الإشعارات</button></div></div>';
o+=bkCard();
o+='<div class="c"><h2 style="color:var(--w)">مسح البيانات</h2><p class="m">بيمسح كل حاجة على الجهاز: بياناتك وسجل التمارين والروتينات والأوزان وصور التقدم. مفيش رجوع بعد المسح.</p><button class="big" data-a="wipe" style="width:100%'+(wipeArm?';background:var(--w);color:#fff;border-color:var(--w)':'')+'">'+(wipeArm?"أكّد المسح — كل حاجة هتضيع":"امسح كل البيانات")+'</button></div>';
return o}

var meSaved=0;
var FDB={
chk:{n:"صدور فراخ",k:165,p:31,c:0,f:3.6,u:[150,"صدر متوسط","صدرين","صدور"],m:"مشوي في الفرن أو على الشواية من غير جلد ولا تحمير"},
fish:{n:"سمك (بلطي/دنيس)",k:130,p:26,c:0,f:3,u:[150,"سمكة صغيرة","سمكتين","سمكات"],m:"مشوي أو بالفرن بالليمون من غير قلي"},
beef:{n:"لحمة قليلة الدسم",k:200,p:27,c:0,f:10,u:[100,"قطعة بحجم كف اليد","قطعتين","قطع"],m:"مسلوقة أو مشوية وتتشال الدهون الظاهرة"},
tuna:{n:"تونة (معلبة بالماء)",k:116,p:26,c:0,f:1,u:[80,"علبة صغيرة","علبتين","علب"],m:"معلبة بالماء وتتصفّى كويس"},
egg:{n:"بيض",k:143,p:12.6,c:.7,f:9.5,u:[50,"بيضة","بيضتين","بيضات"],m:"مسلوق أو أومليت بملعقة صغيرة زيت"},
cott:{n:"جبنة قريش",k:98,p:11,c:3.4,f:4.3,u:[100,"طبق صغير","طبقين","أطباق"],m:"سادة"},
wchs:{n:"جبنة بيضاء قليلة الدسم",k:150,p:14,c:3,f:8,u:[60,"مكعب","مكعبين","مكعبات"],m:"قليلة الدسم، وتتنقع في المية لو مالحة"},
yog:{n:"زبادي",k:60,p:3.5,c:5,f:3,u:[150,"علبة","علبتين","علب"],m:"سادة من غير سكر"},
milk:{n:"لبن قليل الدسم",k:50,p:3.4,c:5,f:1.5,u:[200,"كوب","كوبين","أكواب"],m:"سادة من غير سكر"},
ful:{n:"فول مدمس",k:110,p:7.6,c:19,f:.5,u:[150,"طبق صغير","طبقين","أطباق"],m:"مدمس بليمون وملعقة صغيرة زيت زيتون"},
lent:{n:"عدس",k:116,p:9,c:20,f:.4,u:[200,"طبق شوربة","طبقين","أطباق"],m:"مسلوق أو شوربة بالكمون"},
chick:{n:"حمص مسلوق",k:164,p:9,c:27,f:2.6,u:[150,"طبق صغير","طبقين","أطباق"],m:"مسلوق بالكمون والليمون"},
rice:{n:"رز أبيض",k:130,p:2.7,c:28,f:.3,u:[160,"كوب مطبوخ","كوبين","أكواب"],m:"مسلوق من غير سمنة (الكمية بعد الطبخ)"},
pasta:{n:"مكرونة",k:158,p:5.8,c:31,f:.9,u:[160,"كوب مطبوخ","كوبين","أكواب"],m:"مسلوقة بصلصة طماطم خفيفة من غير كريمة (الكمية بعد الطبخ)"},
bulg:{n:"برغل",k:83,p:3,c:19,f:.2,u:[160,"كوب مطبوخ","كوبين","أكواب"],m:"مسلوق من غير سمنة (الكمية بعد الطبخ)"},
bread:{n:"عيش بلدي",k:270,p:9,c:55,f:1.5,u:[90,"رغيف","رغيفين","أرغفة"],m:"رغيف بلدي سن"},
pot:{n:"بطاطس",k:87,p:2,c:20,f:.1,u:[150,"حبة متوسطة","حبتين","حبات"],m:"مسلوقة أو بالفرن من غير قلي"},
sweetp:{n:"بطاطا",k:90,p:2,c:21,f:.1,u:[150,"حبة متوسطة","حبتين","حبات"],m:"مسلوقة أو بالفرن من غير سكر"},
oat:{n:"شوفان (وزن جاف)",k:380,p:13,c:67,f:7,u:[80,"كوب","كوبين","أكواب"],m:"يتسلق مع اللبن أو المية"},
veg:{n:"سلطة خضار",k:20,p:1,c:4,f:.2,u:[200,"طبق سلطة","طبقين","أطباق"],m:"نيّئة بليمون من غير مايونيز"},
cveg:{n:"خضار مطبوخ",k:45,p:2,c:9,f:.5,u:[200,"طبق","طبقين","أطباق"],m:"سوتيه بملعقة صغيرة زيت أو مسلوق"},
fruit:{n:"فاكهة (موز/تفاح)",k:70,p:1,c:17,f:.3,u:[120,"حبة متوسطة","حبتين","حبات"],m:"طازجة"},
dates:{n:"تمر",k:280,p:2,c:75,f:.2,u:[12,"تمرة","تمرتين","تمرات"],m:"من غير إضافات"},
nuts:{n:"مكسرات",k:600,p:20,c:20,f:52,u:[20,"حفنة صغيرة","حفنتين","حفنات"],m:"نيّئة من غير تمليح"},
tahini:{n:"طحينة",k:595,p:17,c:21,f:54,u:[15,"معلقة كبيرة","معلقتين","معالق"],m:"تتخفف بالليمون والمية"},
avo:{n:"أفوكادو",k:160,p:2,c:9,f:15,u:[100,"نص حبة","حبة","حبات"],m:"طازج"},
oil:{n:"زيت زيتون",k:884,p:0,c:0,f:100,u:[5,"معلقة صغيرة","معلقتين","معالق"],m:"للطبخ أو للسلطة"}};
var GRP={pro:["chk","fish","beef","tuna","egg","cott","wchs","yog"],carb:["rice","pasta","bread","pot","bulg","sweetp","oat"],leg:["ful","lent","chick"],fruit:["fruit","dates"],fat:["oil","tahini","nuts","avo"],veg:["veg","cveg"],dairy:["milk","yog"]},
BAS={pro:"p",carb:"c",leg:"k",fruit:"c",fat:"f",veg:"g",dairy:"p"},BLB={p:"نفس البروتين",c:"نفس الكارب",k:"نفس الطاقة",f:"نفس الدهون",g:"نفس الكمية"},
SLF={chk:"ld",fish:"ld",beef:"ld",tuna:"bld",egg:"bsd",cott:"bsd",wchs:"bsd",yog:"bs",ful:"bd",lent:"bld",chick:"blsd",rice:"ld",pasta:"l",bread:"bsd",pot:"ld",bulg:"ld",sweetp:"lsd",oat:"bs",fruit:"bsd",dates:"bs",nuts:"s",milk:"bs",veg:"bld",cveg:"blds",oil:"bld",tahini:"bld",avo:"bsd"},
STP={egg:50,dates:12,oil:5,nuts:5,tahini:5,avo:50,wchs:20,tuna:40},SLC=["b","l","s","d"];
var MTPL={
cut:[["فطار",[["egg",100],["ful",120],["veg",150],["bread",30]]],["غدا",[["chk",150],["rice",100],["veg",200]]],["سناك",[["yog",150],["fruit",100]]],["عشا",[["cott",100],["veg",200],["bread",30]]]],
bulk:[["فطار",[["egg",150],["ful",200],["bread",60],["oil",5]]],["غدا",[["chk",200],["rice",250],["veg",200],["oil",5]]],["سناك",[["yog",200],["fruit",120],["nuts",20]]],["عشا",[["fish",180],["pot",200],["veg",200],["oil",5]]]],
end:[["فطار",[["oat",60],["milk",200],["fruit",120]]],["غدا",[["pasta",250],["chk",150],["veg",200]]],["سناك",[["bread",60],["cott",100],["fruit",100]]],["عشا",[["lent",250],["rice",150],["veg",200],["oil",5]]]]};
var MALT={
cut:[[[["tuna",80],["bread",30],["veg",150]],[["cott",150],["oat",40],["fruit",100]]],[[["fish",170],["bulg",120],["veg",200]],[["beef",120],["pot",150],["veg",200]]],[[["cott",100],["fruit",100]],[["egg",100],["fruit",100]]],[[["egg",150],["veg",200],["bread",30]],[["tuna",100],["veg",200],["sweetp",100]]]],
bulk:[[[["egg",150],["oat",60],["milk",200],["fruit",120],["nuts",10]],[["cott",150],["bread",60],["wchs",60],["veg",150],["oil",5]]],[[["beef",150],["rice",250],["veg",200],["oil",5]],[["chk",200],["pasta",250],["veg",200],["oil",5]]],[[["milk",300],["oat",60],["fruit",120]],[["tuna",80],["bread",60],["veg",100]]],[[["chk",180],["sweetp",250],["veg",200],["oil",5]],[["lent",250],["rice",150],["egg",100],["veg",150],["oil",5]]]],
end:[[[["ful",200],["bread",60],["veg",150]],[["egg",100],["bread",60],["wchs",40],["fruit",100]]],[[["chk",150],["rice",200],["veg",200]],[["fish",170],["bulg",200],["veg",200]]],[[["yog",150],["oat",30],["fruit",100]],[["wchs",50],["bread",60],["veg",100]]],[[["tuna",100],["pot",200],["veg",200]],[["chick",200],["rice",150],["veg",200],["oil",5]]]]};
function nBas(f,a){var g,i,ks=Object.keys(GRP);for(i=0;i<ks.length;i++){g=ks[i];if(GRP[g].indexOf(f)>=0&&GRP[g].indexOf(a)>=0)return BAS[g]}return""}
function alts(f,si){var out=[],seen={};Object.keys(GRP).forEach(function(g){if(GRP[g].indexOf(f)<0)return;GRP[g].forEach(function(a){if(a!==f&&!seen[a]&&(si<0||(SLF[a]||"").indexOf(SLC[si])>=0)){seen[a]=1;out.push({f:a,b:BAS[g]})}})});return out}
function eqG(f,a,g,b){var d=FDB[f],e=FDB[a],r=b==="g"?1:(d[b]||0)/(e[b]||1),st=STP[a]||10;return Math.min(600,Math.max(st,Math.round(g*r/st)*st))}
function qtxt(f,g){var u=FDB[f].u,n=Math.round(g/u[0]*2)/2;if(n<.5)return"";if(n===.5)return"نص "+u[1];if(n===1)return"1 "+u[1];if(n===2)return u[2];return n+" "+(n>=3&&n<=10?u[3]:u[1])}
function mealPlan(n){
var mode=has("loss")?"cut":(has("muscle")||has("strength")||has("fail"))?"bulk":"end",NV=D.nmv||{},SW=D.nsw||{},
T0=MTPL[mode].map(function(m,i){var v=NV[i]||0,al=MALT[mode][i];return v>0&&al[v-1]?[m[0],al[v-1]]:m}),
PR=["chk","fish","beef","tuna","egg","cott","wchs","yog"],CB=["rice","pasta","bread","pot","bulg","sweetp","lent","chick","oat","ful","fruit","dates","milk"],sp=[0,0,0],sk=[0,0,0],kp=1,kc=1,i,M,t,pi=0,l;
function cl(v,a,b){return Math.max(a,Math.min(b,v))}
function rd(f,g){var st=STP[f]||10;return Math.max(st,Math.round(g/st)*st)}
T0.forEach(function(m){m[1].forEach(function(x){var ty=PR.indexOf(x[0])>=0?1:CB.indexOf(x[0])>=0?2:0,d=FDB[x[0]];sp[ty]+=d.p*x[1]/100;sk[ty]+=d.k*x[1]/100})});
for(i=0;i<5;i++){kp=cl((n.prot-sp[0]-sp[2]*kc)/(sp[1]||1),.6,1.6);kc=cl((n.kcal-sk[0]-sk[1]*kp)/(sk[2]||1),.4,2)}
M=T0.map(function(m,si){return{t:m[0],i:si,v:NV[si]||0,nv:1+MALT[mode][si].length,is:m[1].map(function(x){var f=x[0],g=PR.indexOf(f)>=0?rd(f,x[1]*kp):CB.indexOf(f)>=0?rd(f,x[1]*kc):x[1];return{f:f,g:g,g0:g}})}});
function sum(){var s={k:0,p:0,c:0,f:0};M.forEach(function(m){m.k=m.p=m.c=m.f=0;m.is.forEach(function(x){var d=FDB[x.f],r=x.g/100;m.k+=d.k*r;m.p+=d.p*r;m.c+=d.c*r;m.f+=d.f*r});["k","p","c","f"].forEach(function(q){s[q]+=m[q]})});return s}
t=sum();l=M[1].is.filter(function(x){return["chk","fish","beef"].indexOf(x.f)>=0})[0];
var it3=0;while(Math.abs(n.prot-t.p)>n.prot*.08&&it3<16){var pc=[];M.forEach(function(m){m.is.forEach(function(x){if(PR.indexOf(x.f)>=0)pc.push(x)})});if(!pc.length)break;pc.sort(function(a,b){return b.g*FDB[b.f].p-a.g*FDB[a.f].p});var xp=pc[0],stp=STP[xp.f]||10,sp2=Math.max(stp,Math.round(xp.g*.1/stp)*stp);xp.g=Math.max(stp,Math.min(500,xp.g+(n.prot>t.p?sp2:-sp2)));xp.g0=xp.g;t=sum();it3++}
var it2=0;while(Math.abs(n.kcal-t.k)>n.kcal*.05&&it2<40){var cd=[];M.forEach(function(m){m.is.forEach(function(x){if(CB.indexOf(x.f)>=0&&x.f!=="milk"&&(n.kcal>t.k?x.g<420:x.g>40))cd.push(x)})});if(!cd.length)break;cd.sort(function(a,b){return b.g*FDB[b.f].k-a.g*FDB[a.f].k});var x0=cd[0],st0=STP[x0.f]||10,sp0=Math.max(st0,Math.round(x0.g*.1/st0)*st0),up=n.kcal>t.k;x0.g=Math.max(30,Math.min(600,x0.g+(up?sp0:-sp0)));x0.g0=x0.g;t=sum();it2++}
M.forEach(function(m){m.is.forEach(function(x){var a=SW[m.i+":"+x.f],b=a&&FDB[a]?nBas(x.f,a):"";if(a&&b&&(SLF[a]||"").indexOf(SLC[m.i])>=0){x.o=x.f;x.b=b;x.g=eqG(x.f,a,x.g0,b);x.f=a}})});
t=sum();if(rmOn()){var RN=[["السحور","Suhoor"],["الإفطار","Iftar"],["سناك بعد الفطار","Snack after iftar"],["وجبة خفيفة بالليل","Late light meal"]];M.forEach(function(m){if(RN[m.i])m.t=rtL(RN[m.i][0],RN[m.i][1])});M=M.slice(1).concat(M.slice(0,1))}
return{M:M,t:t,mode:mode}}

var nOpen="";
IC.drop='<path d="M12 3s6 6.2 6 10.5a6 6 0 0 1-12 0C6 9.2 12 3 12 3z"/>';
function nLog(){var d=dk();D.nl=D.nl||{};var o=D.nl[d];if(!o)o=D.nl[d]={m:[0,0,0,0],w:0};return o}
function xPlan(f){var g0=FDB[f].u[0]*(f==="egg"?2:1),a=(D.nsw||{})["x:"+f],b=a&&FDB[a]?nBas(f,a):"";if(a&&b)return{f:a,o:f,g0:g0,g:eqG(f,a,g0,b),b:b};return{f:f,g:g0,g0:g0}}
function nItem(kp,si,x,ctx){var key=kp+(x.o||x.f),op=nOpen===ctx+key,d=FDB[x.f],q=qtxt(x.f,x.g);
var h='<div class="ni"><div class="nit"><b>'+d.n+'</b><span class="nq">'+(q?q+" · ":"")+'<bdi dir="ltr">'+x.g+'</bdi> جم</span>'+(x.o?'<span class="nbd">بديل عن '+FDB[x.o].n+'</span>':"")+'</div><button class="nsw noprint'+(op?" on":"")+'" data-a="nsw" data-x="'+ctx+key+'" aria-expanded="'+(op?1:0)+'">بدّل</button></div>';
if(nDet)h+='<div class="m nm">الطريقة: '+d.m+'</div>';
if(op){var base=x.o||x.f,g0=x.g0,r='<div class="nal noprint">';
if(x.o)r+='<button class="nao" data-a="nsr" data-x="'+key+'"><span><b>'+FDB[base].n+'</b><i class="nab">الأصلي</i></span><span class="m">'+(qtxt(base,g0)?qtxt(base,g0)+" · ":"")+g0+' جم</span></button>';
alts(base,si).forEach(function(a){var g2=eqG(base,a.f,g0,a.b);r+='<button class="nao'+(a.f===x.f?" cur":"")+'" data-a="nsa" data-x="'+key+'|'+a.f+'"><span><b>'+FDB[a.f].n+'</b><i class="nab">'+BLB[a.b]+'</i></span><span class="m">'+(qtxt(a.f,g2)?qtxt(a.f,g2)+" · ":"")+g2+' جم</span></button>'});
h+=r+'</div>'}
return h}
function nChips(m,kc){return'<span>بروتين <b>'+Math.round(m.p)+'</b> جم</span><span>كارب <b>'+Math.round(m.c)+'</b></span><span>دهون <b>'+Math.round(m.f)+'</b></span>'+(kc?'<span><b>'+Math.round(m.k)+'</b> كالوري</span>':"")}
function nMeal(m,lg){var dn=lg.m[m.i];return'<div class="nmc'+(dn?" dn":"")+'"><div class="nmh"><div><span class="nmn">'+m.t+'</span><div class="nch">'+nChips(m,1)+'</div></div><button class="nck'+(dn?" on":"")+'" data-a="nmk" data-x="'+m.i+'" aria-pressed="'+(dn?"true":"false")+'" aria-label="تم أكل الوجبة">'+(dn?"✓":"")+'</button></div>'+m.is.map(function(x){return nItem(m.i+":",m.i,x,"n")}).join("")+'<div class="nmf"><button class="lnk" data-a="nmv" data-x="'+m.i+'">🔁 وجبة بديلة ('+(m.v+1)+' من '+m.nv+')</button></div></div>'}
// FAO Food Composition Tables for the Near East, per 100 g: kcal, protein, carbs, fat
var QF=[["عيش بلدي أسمر","Baladi bread, brown",244,8.9,54.8,.6],["عيش بلدي أبيض","Baladi bread, white",271,7.9,57.5,.3],["عيش فينو","Fino bread",293,8.7,62.3,.2],["مناقيش","Manakeesh",349,8.3,55.9,10.2],["فول مدمس (من غير زيت)","Foul medames, no oil",98,8.7,15.6,.5],["حمص حب مسلوق","Chickpeas, boiled",189,12.4,28.1,3.8],["فول نابت مسلوق","Sprouted fava beans, boiled",112,8.9,18.8,.6],["فاصوليا ناشفة مسلوقة (من غير صلصة)","Kidney beans, boiled",154,11.4,26,1],["سوداني محمص (من غير قشر)","Peanuts, roasted, shelled",566,26,22.8,45.7],["سوداني مسلوق (من غير قشر)","Peanuts, boiled, shelled",297,11.8,24.9,18.5]];
function qfList(){var o={};Object.keys(FDB).forEach(function(id){var d=FDB[id];o["d:"+id]={n:d.n,k:d.k,p:d.p,c:d.c,f:d.f}});QF.forEach(function(q,i){o["q:"+i]={n:rtL(q[0],q[1]),k:q[2],p:q[3],c:q[4],f:q[5]}});(D.myf||[]).forEach(function(m,i){o["m:"+i]=m});return o}
var rc={o:false,n:"",w:"",a:[]};
function rcKeep(){var n=$("rcn"),w=$("rcw");if(n)rc.n=n.value;if(w)rc.w=w.value}
function rcCard(all){
var L=rtL,css="min-width:0;width:100%;padding:10px;border-radius:12px;border:1px solid var(--l);background:var(--soft);color:var(--t);margin:4px 0",sum=0;
var o='<details id="rcd" style="margin-top:10px"'+(rc.o?" open":"")+'><summary>'+L("حاسبة وصفة (أكل البيت)","Recipe calculator (home cooking)")+'</summary><p class="m">'+L("ضيف كل مكون ووزنه، ومتنساش الزيت والسمنة. لو المكون مش في القايمة ضيفه من ملصق العبوة. خد بالك إن وزن النيّ غير المطبوخ، فاختار الصنف المطابق.","Add each ingredient and its weight, including oil and ghee. Add missing ingredients from the label. Raw and cooked weights differ, so pick the matching item.")+'</p><select id="rcs" style="'+css+'">'+Object.keys(all).map(function(k){return'<option value="'+k+'">'+esc(all[k].n)+'</option>'}).join("")+'</select><input id="rcg" type="number" min="0" placeholder="'+L("الكمية بالجرام","Grams")+'" style="'+css+'"><button class="big" data-a="rcadd">'+L("ضيف المكون","Add ingredient")+'</button>';
rc.a.forEach(function(x,i){sum+=x.g;o+='<div style="display:flex;gap:8px;align-items:center;margin-top:8px"><span style="flex:1">'+esc(x.n)+' · '+x.g+L(" جم"," g")+'</span><button data-a="rcrm" data-x="'+i+'">'+L("شيل","Remove")+'</button></div>'});
o+='<input id="rcn" maxlength="40" value="'+esc(rc.n)+'" placeholder="'+L("اسم الوصفة","Recipe name")+'" style="'+css+'"><input id="rcw" type="number" min="0" value="'+esc(rc.w)+'" placeholder="'+L("وزن الأكلة بعد الطبخ بالجرام","Cooked weight in grams")+'" style="'+css+'"><p class="m">'+(sum?L("مجموع المكونات: ","Ingredients total: ")+sum+L(" جم. "," g. "):"")+L("وزن الأكلة وهي جاهزة (من غير الحلة) هو اللي بيظبط الحساب.","Weigh the finished dish without the pot; this is what makes the numbers right.")+'</p><button class="p big" data-a="rcsave">'+L("احسب واحفظ الصنف","Calculate and save")+'</button><p id="rcm" class="m" role="status"></p></details>';
return o}
function rcBind(){var d=$("rcd");if(d)d.ontoggle=function(){rc.o=d.open}}
function qfCard(){
var L=rtL,all=qfList(),css="min-width:0;width:100%;padding:10px;border-radius:12px;border:1px solid var(--l);background:var(--soft);color:var(--t);margin:4px 0",inp=function(id,p,t){return'<input id="'+id+'" type="'+(t||"number")+'" min="0" placeholder="'+p+'" style="'+css+'">'};
var o='<div class="c"><h2 style="margin-top:0">⚡ '+L("تسجيل سريع","Quick log")+'</h2><select id="qfs" style="'+css+'">'+Object.keys(all).map(function(k){return'<option value="'+k+'">'+esc(all[k].n)+'</option>'}).join("")+'</select>'+inp("qfg",L("الكمية بالجرام","Grams"))+'<button class="p big" data-a="qfadd">'+L("ضيف لأكل النهارده","Add to today")+'</button>';
(nLog().x||[]).forEach(function(x,i){o+='<div style="display:flex;gap:8px;align-items:center;margin-top:8px"><span style="flex:1">'+esc(x.n)+'<br><span class="m">'+x.g+L(" جم · "," g · ")+Math.round(x.k)+L(" كالوري"," kcal")+'</span></span><button data-a="qfrm" data-x="'+i+'">'+L("شيل","Remove")+'</button></div>'});
o+='<details style="margin-top:10px"><summary>'+L("صنف مش موجود؟ ضيفه من ملصق العبوة","Missing food? Add it from the label")+'</summary><p class="m">'+L("القيم لكل 100 جرام","Values per 100 g")+'</p>'+inp("mfn",L("اسم الصنف","Food name"),"text")+inp("mfk",L("سعرات","Calories"))+inp("mfp",L("بروتين","Protein"))+inp("mfc",L("كارب","Carbs"))+inp("mff",L("دهون","Fat"))+'<button class="big" data-a="qfnew">'+L("احفظ الصنف","Save food")+'</button></details>';
return o+rcCard(all)+'</div>'}
function mealCard(n){var P=mealPlan(n),lg=nLog(),E={k:0,p:0,c:0,f:0},mo=MN[new Date().getMonth()],gs=D.goals.map(function(g){return GL[g].n}).join(" + ");
P.M.forEach(function(m){if(lg.m[m.i]){E.k+=m.k;E.p+=m.p;E.c+=m.c;E.f+=m.f}});
(lg.x||[]).forEach(function(x){E.k+=x.k;E.p+=x.p;E.c+=x.c;E.f+=x.f});
function mb(l,e,t,col){return'<div class="mb"><div class="mbt"><span>'+l+'</span><b><bdi dir="ltr">'+Math.round(e)+' / '+t+'</bdi> جم</b></div><div class="bar"><i style="width:'+Math.min(100,Math.round(e/Math.max(1,t)*100))+'%;background:'+col+'"></i></div></div>'}
var wt=Math.max(6,Math.round((n.water||2.4)*4));
var o='<div class="c nsum"><div class="nsr"><div><span class="m">هدف اليوم · '+mo+'</span><div class="nk"><bdi dir="ltr">'+n.kcal+'</bdi><small>كالوري</small></div></div><div class="nke"><span class="m">اتاكل</span><b><bdi dir="ltr">'+Math.round(E.k)+'</bdi></b></div></div>'+mb("بروتين",E.p,n.prot,"var(--work)")+mb("كربوهيدرات",E.c,n.carb,"var(--gold)")+mb("دهون",E.f,n.fat,"var(--rest)")+
'<div class="nw"><span class="nwl">'+ico("drop",20)+' ماء</span><b><bdi dir="ltr">'+lg.w+' / '+wt+'</bdi> كوب</b><span class="nwb"><button data-a="nwt" data-x="-1" aria-label="−">−</button><button class="p" data-a="nwt" data-x="1" aria-label="+">+</button></span></div></div>';
o+='<div class="nsh"><h2>وجبات النهارده</h2><button class="lnk" data-a="nd" aria-expanded="'+nDet+'">'+(nDet?"إخفاء طريقة التحضير":"طريقة التحضير")+'</button></div><p class="m" style="margin:0 2px 8px">'+(gpAct()?"🔒 هدفك المثبّت لحد "+D.gp.e+": ":"هدفك الحالي: ")+'<b>'+gs+'</b>. علّم الوجبة لما تاكلها، وبدّل أي صنف بنفس القيمة الغذائية.</p>';
o+=P.M.map(function(m){return nMeal(m,lg)}).join("");
o+=D.goals.map(function(g){return TP[g]?'<p style="margin:4px 0">'+TP[g]+'</p>':''}).join("")+'<p class="m">يوم الراحة: سيب البروتين زي ما هو وقلّل الرز والمكرونة والعيش بنحو الربع.</p>';
return o}
function menuBtn(){return'<div class="c"><h2>منيو للطلب</h2><p class="m">حوّل وجباتك لمنيو جاهز للطباعة أو الطلب: كل وجبة قابلة للتخصيص بالبدائل، بالكميات والعدد والطريقة.</p><button class="p big" data-a="go" data-x="mn">افتح المنيو</button></div>'}
function menuHead(){return'<div class="mh"><svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="#ff5b3d" stroke-width="3.6"/><circle cx="12" cy="12" r="3.4" fill="currentColor"/></svg><div><div class="mbn">'+mEsc(D.mb.n||"كوتش فود")+'</div><div class="mtg">أكل على قد هدفك · وجبات قابلة للتخصيص</div></div></div>'}
var MEX=["chk","fish","tuna","egg","rice","pasta","bulg","veg","yog","fruit"];
function mqty(id){var q=D.mo[id]||0;return'<span class="np noprint"><button data-a="nq" data-x="'+id+':-1" aria-label="−">−</button><b>×'+q+'</b><button data-a="nq" data-x="'+id+':1" aria-label="+">+</button></span><b class="onlyprint">×'+q+'</b>'}
function mMeal(m){var q=D.mo["m"+m.i]||0;return'<div class="mcr'+(q?"":" q0")+'"><div class="mch"><div><b class="mcn">'+m.t+'</b><div class="nch">'+nChips(m,0)+'</div></div>'+mqty("m"+m.i)+'</div>'+m.is.map(function(x){return nItem(m.i+":",m.i,x,"m")}).join("")+'<div class="nmf noprint"><button class="lnk" data-a="nmv" data-x="'+m.i+'">🔁 وجبة بديلة ('+(m.v+1)+' من '+m.nv+')</button></div></div>'}
function mExtra(f){var q=D.mo["e"+f]||0,x=xPlan(f);return'<div class="mcr'+(q?"":" q0")+'"><div class="mch"><b class="mcn">'+FDB[f].n+'</b>'+mqty("e"+f)+'</div>'+nItem("x:",-1,x,"m")+'</div>'}
function vMenu(){D.mb=D.mb||{n:"كوتش فود",ph:""};D.mo=D.mo||{};D.mc=D.mc||{};
var n=nutr();if(!n)return'<h1>المنيو</h1><div class="warn">المنيو بالأرقام مش مناسب لحالتك دلوقتي. استشر دكتور أو أخصائي تغذية الأول.</div>';
var P=mealPlan(n),C=D.mc,B=D.mb,gs=D.goals.map(function(g){return GL[g].n}).join(" + ");
function fld(k,l){return'<div><label>'+l+'</label><input data-c="'+k+'" value="'+mEsc(C[k])+'"></div>'}
var o='<button data-a="nv" class="noprint" style="margin-bottom:8px">← رجوع للتغذية</button><h1 class="noprint">المنيو</h1><div class="c noprint"><h2>بيانات المشروع</h2><div class="g g2"><div><label>اسم المشروع</label><input data-b="n" value="'+mEsc(B.n)+'"></div><div><label>واتساب المطعم (بكود الدولة)</label><input data-b="ph" inputmode="tel" placeholder="2010..." value="'+mEsc(B.ph)+'"></div></div><p class="m">اختار عدد كل وجبة بـ + و−، وبدّل أي مكوّن أو الوجبة كلها بدائلها.</p></div>';
o+='<div id="mdoc">'+menuHead()+'<div class="mbd"><p class="m">منيو شهر '+MN[new Date().getMonth()]+' · هدف العميل: <b>'+gs+'</b></p><h2>باقة اليوم</h2>'+P.M.map(mMeal).join("")+'<h2>أصناف منفصلة</h2>'+MEX.map(mExtra).join("");
o+='<h2>بيانات الطلب</h2><div class="g g2">'+fld("nm","الاسم")+fld("ph","الموبايل")+fld("ad","العنوان")+fld("tm","موعد التسليم")+'</div><div style="margin-top:6px">'+fld("al","حساسية أو أكل ممنوع")+fld("nt","ملاحظات")+'</div>';
o+='<p class="m" style="margin-top:8px">القيم الغذائية تقديرية وإرشادية، ولا تغني عن دكتور أو أخصائي تغذية. منتجات غذائية طبيعية فقط، من غير مكملات.</p></div></div>';
o+='<div class="g g3 noprint"><button class="p" data-a="prt">طباعة / PDF</button><button data-a="cp">نسخ الطلب</button><button data-a="wa">واتساب</button></div><p class="m noprint" id="mmsg"></p>';
return o}
function oLine(x){var t=qtxt(x.f,x.g);return"   - "+FDB[x.f].n+": "+(t?t+" ("+x.g+" جم)":x.g+" جم")+(x.o?" (بدل "+FDB[x.o].n+")":"")}
function orderText(){var P=mealPlan(nutr()),B=D.mb,C=D.mc,L=["طلب من "+(B.n||"كوتش فود"),"الاسم: "+(C.nm||""),"الموبايل: "+(C.ph||""),"العنوان: "+(C.ad||""),"موعد التسليم: "+(C.tm||""),"حساسية/ممنوعات: "+(C.al||"لا يوجد"),"ملاحظات: "+(C.nt||""),"----"],c=0;
P.M.forEach(function(m){var q=D.mo["m"+m.i]||0;if(!q)return;c++;L.push("• "+m.t+" ×"+q);m.is.forEach(function(x){L.push(oLine(x))})});
MEX.forEach(function(f){var q=D.mo["e"+f]||0;if(!q)return;c++;var x=xPlan(f);L.push("• "+FDB[x.f].n+" ×"+q);L.push(oLine(x))});
if(!c)L.push("(مفيش أصناف مختارة)");return L.join("\n")}
function mbind(){Array.from(document.querySelectorAll("[data-b],[data-c]")).forEach(function(i){i.oninput=function(){if(i.dataset.b!==undefined){D.mb[i.dataset.b]=i.value;var h=document.querySelector(".mbn");if(h&&i.dataset.b==="n")h.textContent=i.value||"كوتش فود"}else if(i.dataset.c!==undefined)D.mc[i.dataset.c]=i.value;save()}})}
function refCard(){
var M=[["فطار","4 بيضات مسلوقة + رغيف بلدي + طبق فول بزيت زيتون + كوب لبن","650 سعر · 40 جم بروتين"],
["غدا","200 جم صدور فراخ مشوية + كوب رز + سلطة خضرا + زبادي","850 سعر · 60 جم بروتين"],
["عشا","200 جم سمك بلطي مشوي + بطاطس مسلوقة + خضار سوتيه","700 سعر · 45 جم بروتين"],
["سناك","زبادي يوناني + موزة + حفنة مكسرات (30 جم)","400 سعر · 20 جم بروتين"]];
var o='<div class="c"><h2>خطة عامة (تقديري)</h2><p class="m">تقديري حسب وزن 80 كجم وطول 175 سم وراجل بيتمرن 3 مرات في الأسبوع. أول ما تكتب وزنك وطولك وسنك في "بياناتي" الأرقام بتتحسب عليك انت.</p>';
o+='<div class="g g2" style="margin:10px 0"><div><b>2600</b><br><span class="m">سعر حراري</span></div><div><b>145 جم</b><br><span class="m">بروتين</span></div><div><b>78 جم</b><br><span class="m">دهون</span></div><div><b>330 جم</b><br><span class="m">كارب</span></div></div>';
o+='<h2>4 وجبات مصرية كنموذج</h2>';
M.forEach(function(x){o+='<p><b>'+x[0]+':</b> '+x[1]+'<br><span class="m">'+x[2]+'</span></p>'});
o+='<p class="m">المجموع حوالي 2600 سعر و165 جم بروتين. الكميات تتظبط على وزنك.</p></div>';
return o}
function vNut(){
var p=D.p,n=nutr();
if(!n)return'<h1>التغذية</h1>'+refCard()
+(!p?'<div class="c"><p class="m">اكتب وزنك وطولك وسنك، والخطة تتظبط عليك بالأرقام بدل الأرقام العامة دي.</p><button class="p big" onclick="navGo(&quot;u&quot;)">عدّل بياناتك</button></div>':'')
+'<p class="m" style="font-size:12px">إرشادي — مش بديل عن دكتور أو أخصائي تغذية'+(p&&p.age<18?'، والخطة بالأرقام مش مناسبة تحت 18 سنة':'')+'.</p>';
var o='<h1>التغذية</h1>'+(rmOn()?rmCard()+mealCard(n):mealCard(n)+rmCard())+qfCard();
o+='<p class="m">'+(n.d<-0.05?"النزول المتوقع حوالي "+Math.abs(n.d).toFixed(1)+" كجم في الأسبوع. لو بتنزل أسرع من كده ماتقللش الأكل أكتر.":n.d>0.05?"الزيادة المتوقعة حوالي "+n.d.toFixed(2)+" كجم في الأسبوع (عضل وشوية دهون).":"سعراتك قريبة من احتياجك.")+'</p>'+(n.low?'<p class="warn">وزنك أقل من الطبيعي بالنسبة لطولك، فمش هنقترح تنزيل وزن. استشر أخصائي تغذية.</p>':"");
o+=menuBtn()+nutExtra(n)+'<div class="warn"><b>إرشادي — يحتاج مراجعة مختص.</b> الأرقام تقديرية ومش بديل عن دكتور أو أخصائي تغذية. لو حسيت بدوخة أو إرهاق شديد، خلّي دكتور يشوفك.</div>';
return o}

function mEsc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var lbs=null,lvb=null,lsd=null;
function bfl(pt){var r=(lbs!==null&&lbs!==bs&&PTS[lbs]&&PTS[lbs].s!==pt.s)?" fl":"";lbs=bs;return r}
function tw3(sv,a,b){var A0=a.split(" ").map(Number),B0=b.split(" ").map(Number),t0=null;function st(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/650);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;sv.setAttribute("viewBox",A0.map(function(v,i){return(v+(B0[i]-v)*k).toFixed(1)}).join(" "));if(k<1)requestAnimationFrame(st)}requestAnimationFrame(st)}
function b3fx(){var b=document.querySelector(".b3i");if(!b){lvb=null;return}var sv=b.querySelector("svg"),vb=b.dataset.vb,sd=b.dataset.sd;
if(sv&&sv.classList&&sv.classList.contains("anbd")){lvb=vb;lsd=sd;return}if(sv&&lvb&&lvb!==vb&&lsd===sd)tw3(sv,lvb,vb);lvb=vb;lsd=sd;
}
function enter(){var st=ses.steps[ses.i];if(!st){ses.ph="d";wake(false);D.n++;var ra={};ses.steps.forEach(function(s){if(s.rt)X[s.id].t.forEach(function(a){ra[a]=1})});Object.keys(ra).forEach(function(a){if(D.ret[a]>0)D.ret[a]--});var w0=wsk();if(D.lw!==w0){D.lw=w0;D.wkc=(D.wkc||0)+1}var lk=dk(),rec=D.log[lk]||{g:[],m:0,s:[],t:"",f:null,x:{},ss:[]},sess={d:lk,t0:ses.t0,m:Math.max(1,Math.round((Date.now()-ses.t0)/60000)),ty:ses.ty,sl:(ses.sl||[]).slice(),x:JSON.parse(JSON.stringify(ses.cs||{})),f:fsum(),nt:""};rec.ss=rec.ss||[];rec.ss.push(sess);rec.g=D.goals.slice();rec.t=ses.ty;rec.f=sess.f||rec.f||null;rec.m=rec.ss.reduce(function(a,b){return a+(b.m||0)},0);var mx={};rec.ss.forEach(function(z){Object.keys(z.x||{}).forEach(function(i){mx[i]=(mx[i]||0)+(+z.x[i]||0)})});rec.x=mx;rec.s=rec.s||[];(ses.sl||[]).forEach(function(v){if(rec.s.indexOf(v)<0)rec.s.push(v)});D.log[lk]=rec;ses.logRef=sess;save();phChk();ses.nb=evalBd();gymAuto();return}ses.s=1;ses.fr=0;ses.kg=st.id?sugKg(st.id):0;if(st.k==="t"){ses.ph="tm";ses.tot=st.sec*1000;ses.end=Date.now()+ses.tot}else ses.ph="w"}
function rest(ph){var st=ses.steps[ses.i];ses.ph=ph;ses.rn=(ses.rn||0)+1;ses.tot=st.rest*1000;ses.end=Date.now()+ses.tot}
function ring(){return vzPre()+'<svg viewBox="0 0 120 120"><circle class="rb" cx="60" cy="60" r="54"/><circle id="rg" class="rf" cx="60" cy="60" r="54" stroke-dasharray="339.3" stroke-dashoffset="0"/></svg><div class="tm" id="cd">--:--</div></div>'+vzBar()+adSlot()}
function confetti(){var o='<div class="cf">';for(var i=0;i<28;i++)o+='<i style="left:'+Math.round(Math.random()*100)+'%;animation-delay:'+(Math.random()*.9).toFixed(2)+'s;background:'+(i%2?"var(--o)":"var(--a)")+'"></i>';return o+'</div>'}
function vSes(){var h=vSes0();return h+(ses&&ses.ph!=="d"?cbtn():"")}
function vSes0(){
if(!ses){view="h";return vHome()}
var st=ses.steps[ses.i],head='<div class="c"><div class="m">'+(TY[ses.ty]?'<span class="chip bl">'+TY[ses.ty].n+'</span>':'')+(ses.dl?'<span class="chip or">🌿 تخفيف</span>':'')+'الوقت الكلي <b id="el">00:00</b> من حوالي '+mmss(ses.plan)+'</div>'+(st&&st.ss?'<div class="chip or">'+st.ss+'</div>':'')+'<div class="bar"><i style="width:'+Math.round(ses.i/ses.steps.length*100)+'%"></i></div></div>';
if(ses.ph==="d")return confetti()+head+'<div class="c"><h2>خلّصت الجلسة 👏</h2><p>الوقت: <b>'+mmss((Date.now()-ses.t0)/1000)+'</b>. اتسجلت في التقويم ✓ والتمارين الجاية هتتظبط على إجاباتك.</p>'+(fsum()?'<p>⚡ الفشل العضلي: وصلت للفشل في '+fsum().k+' من '+fsum().t+' تمارين.</p>':'')+'</div>'+nbHtml()+'<div class="c"><label class="m">ملاحظات الجلسة (اختياري)</label><textarea id="sn" rows="3" style="width:100%;background:var(--soft);border:1px solid var(--l);border-radius:12px;padding:8px;color:var(--t);margin-bottom:8px">'+esc(ses.note||"")+'</textarea><button class="p big go" data-a="end">رجوع</button></div>';
if(ses.ph==="x")return'<div class="warn"><b>وقّف الجلسة فورًا.</b><br>الأعراض اللي اخترتها ممكن تكون خطيرة. اقعد وارتاح، وكلّم حد جنبك، واطلب مساعدة طبية أو اتصل بالإسعاف (123 في مصر) لو الأعراض مكملة.</div><button class="big" data-a="end">إنهاء الجلسة</button>';
var o=head+(ses.msg?'<div class="warn">'+ses.msg+'</div>':"");ses.msg="";
if(ses.ph==="p")return o+'<div class="c"><h2>الألم فين؟</h2><p class="m">الحرقان والتعب في العضلة طبيعي. الألم الحاد أو في المفصل أو التنميل لأ.</p><div class="g g2"><button data-a="pa" data-x="knee">الركبة</button><button data-a="pa" data-x="back">الضهر</button><button data-a="pa" data-x="shoulder">الكتف</button><button data-a="pa" data-x="wrist">الرسغ</button><button data-a="pa" data-x="elbow">الكوع</button><button data-a="pa" data-x="neck">الرقبة</button><button data-a="pa" data-x="hip">الحوض / الورك</button><button data-a="pa" data-x="ankle">الكاحل</button><button data-a="pa" data-x="other">مكان تاني</button><button class="w" data-a="pa" data-x="sharp" style="grid-column:1/-1">ألم حاد أو تنميل أو في المفصل</button></div><button class="big" data-a="back">ده تعب عادي، كمّل</button></div>';
var W='<div class="ban w">🔥 وقت التمرين</div>',R='<div class="ban r">😮‍💨 وقت الراحة</div>';
if(ses.ph==="tm")return o+W+'<div class="c"><h2>'+st.n+'</h2><p class="m">'+st.c+'</p>'+ring()+'<button class="p big" data-a="nx">خلّصت</button></div>'+red();
var e=X[st.id],u=e.u?" ثانية":" تكرار";
if(ses.ph==="w"){var dots="",isF=st.fl&&ses.s===st.sets;for(var i=1;i<=st.sets;i++)dots+='<b class="dot'+(i<ses.s?" f":i===ses.s?" c":"")+'"></b>';
return o+W+'<div class="c"><span class="chip">تمرين '+ses.steps.slice(0,ses.i+1).filter(function(x){return x.k==="e"}).length+' من '+ses.steps.filter(function(x){return x.k==="e"}).length+'</span>'+(st.hv?'<span class="chip or">قوة</span>':'')+(isF?'<span class="chip ok">⚡ مجموعة الفشل</span>':'')+(st.rt?'<span class="chip bl">عودة تدريجية</span>':'')+'<span class="chip bl">'+pat(st.id)+'</span><h2>'+e.n+'</h2>'+fig(e.p,st.id)+'<p class="m">'+e.c+'</p>'+vid(st.id)+'<div class="dots">'+dots+'</div>'+(isF?'<div class="reps" style="font-size:1.7rem">لحد الفشل العضلي</div>':'<div class="reps">'+st.reps+u+'</div>')+'<p class="m" style="text-align:center">مجموعة '+ses.s+' من '+st.sets+(isF?' · كمّل لحد ما متقدرش تعمل تكرار سليم تاني (مش لحد الألم)':(st.hv?' · اختار وزن تقدر تعمل بيه '+st.reps+' تكرار وتسيب 2 في الاحتياطي':''))+'</p>'+wbox(st)+wuRamp(st)+vcCard(st,isF)+(isF?'<div class="wb"><div class="m" style="text-align:center">اكتب عدد التكرارات اللي عملتها لحد الفشل (وزن يخليك توصل للفشل حوالي '+st.reps+' تكرار)</div><div class="wr"><button data-a="fr" data-x="-1">−</button><input id="fr" type="number" inputmode="numeric" value="'+(ses.fr||"")+'" placeholder="تكرارات"><button data-a="fr" data-x="1">+</button></div><div class="qr">'+(function(){var a=[],i;for(i=Math.max(1,st.reps-3);i<=st.reps+4;i++)a.push('<button data-a="frq" data-x="'+i+'">'+i+'</button>');return a.join("")})()+'</div></div>':'')+'<button class="p big" data-a="ds">خلّصت المجموعة</button><button class="big" data-a="xo" data-x="'+st.id+'">العضلات المستهدفة</button><button class="big" data-a="sw">🔄 بدّل التمرين</button><button class="big" data-a="pain">حسيت بألم</button><button class="big" data-a="sk">تخطي التمرين</button></div>'+red()}
if(ses.ph==="r")return o+R+'<div class="c"><h2>خُد نفسك</h2>'+ring()+'<p class="m" style="text-align:center">جاهز للمجموعة '+(ses.s+1)+' من '+st.sets+'</p><button class="big" data-a="go2">كمّل دلوقتي</button></div>'+red();
var fb=ses.fb[ses.i];
return o+R+'<div class="c"><h2>كان التمرين إزاي؟</h2>'+ring()+(fb?'<p>اتسجل ✔ '+({e:"سهل: هنزوّد المرة الجاية بعد ما يتكرر.",o:"مناسب: هنفضل زي ما هو.",h:"صعب: هنخففه المرة الجاية."})[fb]+'</p><button class="p big" data-a="nx">التمرين اللي بعده</button>':'<div class="g g3"><button data-a="fb" data-x="e">سهل<br><span class="m">كان فاضل 4+ تكرارات</span></button><button data-a="fb" data-x="o">مناسب<br><span class="m">فاضل 2-3 تكرارات</span></button><button data-a="fb" data-x="h">صعب<br><span class="m">فاضل 0-1 تكرار</span></button></div><button class="big" data-a="pain">حسيت بألم</button>')+'</div>'+red()}
function red(){return'<button data-a="red" style="width:100%;margin-top:6px;border-color:var(--w);color:var(--w)">عندي أعراض خطر (صدر/دوخة/ضيق نفس)</button>'}
function myReg(m){if(!/^u_\d+$/.test(m.id))return;E(m.id,String(m.n).replace(/[<>&"']/g,"").slice(0,40),rtL("تمريني","My exercise"),rtL("بتاعي","Mine"),[],rtL("تمرين من إضافتك.","An exercise you added."),"sit");if(m.kg&&LD.indexOf(m.id)<0)LD.push(m.id)}
(D.myx||[]).forEach(myReg);
var A={
m3d:function(){view="m3d";draw()},
m3dback:function(){view="l";draw()},
lo:function(){document.body.classList.remove('drw');tst("الحسابات هتتضاف قريب")},
un:function(x){if(x!=="m"&&x!=="i")return;D.u=x;save();draw()},
ntf:function(){view="nf";draw()},
pl:function(x){var d;try{d=JSON.parse(x)}catch(e){return}if(!d||!d.length)return;D.days=d;save();tst("تم تطبيق البرنامج");draw()},
wipe:function(){if(!wipeArm){wipeArm=1;draw();return}wipeArm=0;try{localStorage.removeItem(K)}catch(e){}try{localStorage.removeItem(K+":bad")}catch(e){}try{indexedDB.deleteDatabase("coach-photos")}catch(e){}location.reload()},
drw:function(){document.body.classList.toggle('drw')},
cl:function(){document.body.classList.remove('drw')},
rcadd:function(){rcKeep();var f=qfList()[$("rcs").value],g=parseFloat($("rcg").value);if(!f||!(g>0&&g<=20000))return;rc.a.push({n:f.n,g:g,k:f.k,p:f.p,c:f.c,f:f.f});rc.o=true;draw()},
rcrm:function(i){rcKeep();rc.a.splice(+i,1);draw()},
rcsave:function(){rcKeep();var n=rc.n.trim().slice(0,40),w=parseFloat(rc.w),sum=0;rc.a.forEach(function(x){sum+=x.g});if(!n||!rc.a.length||!(w>0&&w>=sum*.3&&w<=sum*5)){$("rcm").textContent=rtL("محتاج مكونات واسم ووزن منطقي للأكلة بعد الطبخ.","Add ingredients, a name and a realistic cooked weight.");return}var per=function(k){var t=0;rc.a.forEach(function(x){t+=x[k]*x.g});return Math.round(t/w*10)/10};(D.myf=D.myf||[]).push({n:n,k:per("k"),p:per("p"),c:per("c"),f:per("f")});rc={o:false,n:"",w:"",a:[]};save();draw()},
rtxnew:function(){rtName();var n=$("mxn").value.replace(/[<>&"']/g,"").trim().slice(0,40);if(!n)return;var m={id:"u_"+Date.now(),n:n,kg:$("mxk").checked};(D.myx=D.myx||[]).push(m);myReg(m);rtE.ex.push({id:m.id,sets:3,reps:10});save();draw()},
rd:function(v){var p=v.split(":");if(!D.rd||D.rd.d!==dk())D.rd={d:dk()};D.rd[p[0]]=+p[1];save();draw()},
qfadd:function(){var f=qfList()[$("qfs").value],g=parseFloat($("qfg").value);if(!f||!(g>0&&g<=3000))return;var l=nLog(),r=g/100;(l.x=l.x||[]).push({n:f.n,g:g,k:f.k*r,p:f.p*r,c:f.c*r,f:f.f*r});save();draw()},
qfrm:function(i){nLog().x.splice(+i,1);save();draw()},
qfnew:function(){var v=function(i){var x=parseFloat($(i).value);return x>=0?x:0},n=$("mfn").value.trim().slice(0,40),m={n:n,k:v("mfk"),p:v("mfp"),c:v("mfc"),f:v("mff")};if(!n||!(m.k>0&&m.k<=900)||m.p+m.c+m.f>100)return;(D.myf=D.myf||[]).push(m);save();draw()},
mssave:function(){var r={d:dk()},any=0;MSK.forEach(function(k){var v=uCm(parseFloat($("ms_"+k[0]).value));if(v>0&&v<300){r[k[0]]=v;any=1}});if(!any)return;D.ms=D.ms||[];var l=D.ms[D.ms.length-1];if(l&&l.d===r.d)Object.assign(l,r);else D.ms.push(r);save();draw()},
ormc:function(){var w=uKg(parseFloat($("ormw").value)),r=parseInt($("ormr").value);orm=(w>0&&r>=1&&r<=12)?e1(w,r):0;draw()},
rted:function(i){i=+i;var r=(D.rts||[])[i];rtE=r?{i:i,n:r.n,ex:JSON.parse(JSON.stringify(r.ex))}:{i:-1,n:"",ex:[]};draw()},
rtno:function(){rtE=null;draw()},
rtadd:function(){rtName();rtE.ex.push({id:$("rts").value,sets:3,reps:10});draw()},
rtx:function(i){rtName();i=+i;if(i>0)delete rtE.ex[i-1].ss;rtE.ex.splice(i,1);draw()},
rtss:function(i){rtName();var x=rtE.ex[+i];x.ss=!x.ss;if(x.ss)delete rtE.ex[+i+1].ss;draw()},
rts:function(v){rtName();var p=v.split(":"),x=rtE.ex[+p[0]];x.sets=Math.max(1,Math.min(10,x.sets+(+p[1])));draw()},
rtr:function(v){rtName();var p=v.split(":"),x=rtE.ex[+p[0]];x.reps=Math.max(1,Math.min(50,x.reps+(+p[1])));draw()},
rtsave:function(){rtName();if(!rtE.ex.length)return;D.rts=D.rts||[];var r={n:rtE.n.trim()||rtL("روتين ","Routine ")+(D.rts.length+1),ex:rtE.ex};if(rtE.i<0)D.rts.push(r);else D.rts[rtE.i]=r;rtE=null;save();draw()},
rtrm:function(i){i=+i;if(rtDel!==i){rtDel=i}else{D.rts.splice(i,1);rtDel=-1;save()}draw()},
rtgo:function(i){if(!D.p||blocked())return;var st=rtSteps(D.rts[+i]);if(st.length<2)return;wake(true);muAuto();md=null;dm();var pl=0;st.forEach(function(s){pl+=s.k==="t"?s.sec:s.sets*(45+s.rest)});ses={dl:false,ty:TY.full?"full":Object.keys(TY)[0],sl:[],steps:st,plan:pl,i:0,s:1,ph:null,t0:Date.now(),end:0,tot:0,fb:{},cs:{},msg:""};enter();view="s";draw()},
rmm:function(v){D.rm=D.rm||{t:"post"};D.rm.mode=v;delete D.rm.on;save();draw()},rmt:function(x){D.rm=D.rm||{};D.rm.t=x;save();draw()},
rmg:function(){var fail=function(){var m=$("rmgm");if(m)m.textContent=rtL("ماقدرناش نحدد موقعك. اختار المدينة من القايمة.","Couldn't get your location. Pick a city from the list.")};if(!navigator.geolocation)return fail();navigator.geolocation.getCurrentPosition(function(p){D.rm=D.rm||{t:"post"};D.rm.geo=[Math.round(p.coords.latitude*100)/100,Math.round(p.coords.longitude*100)/100];save();draw()},fail,{timeout:10000})},
ar:function(){view="ar";ARN.err="";if(!ARN.room)ARN.st=null;draw();aTick()},
arr:function(){ARN.err="";ARN.net=0;draw();aTick()},
art:function(x){ARN.tab=x;draw();aTick()},
ark:function(x){ARN.sel.type=x;draw()},arx:function(x){ARN.sel.ex=x;draw()},arn:function(x){ARN.sel.tg=+x;draw()},aro:function(x){ARN.sel.teams=+x;draw()},
arc:function(){if(ARN.busy)return;ARN.busy=1;var S=ARN.sel,m=aMe();aReq("/api/v1/arena/new",{method:"POST",body:JSON.stringify({type:S.type,title:S.ex,target:S.tg,teams:S.teams,w:lgCard().w,n:m.n,e:m.e})}).then(function(r){ARN.busy=0;if(r.s===200&&r.j.id){ARN.v=0;ARN.hs=0;ARN.room=r.j.id;return aReq("/api/v1/arena/"+r.j.id).then(function(q){ARN.st=q.j;ARN.err="";draw()})}ARN.err=aErr(r.j.error);draw()}).catch(function(){ARN.busy=0;ARN.net=0;draw()})},
arj:function(x){var m=aMe();aReq("/api/v1/arena/"+x+"/join",{method:"POST",body:JSON.stringify({n:m.n,e:m.e})}).then(function(r){ARN.v=0;ARN.hs=0;aSet(r);draw()}).catch(function(){ARN.net=0;draw()})},
arl:function(){var id=ARN.room;ARN.room="";ARN.st=null;ARN.v=0;ARN.hs=0;draw();if(id)aReq("/api/v1/arena/"+id+"/leave",{method:"POST"}).catch(function(){})},
ars:function(){aReq("/api/v1/arena/"+ARN.room+"/start",{method:"POST"}).then(function(r){aSet(r);draw()}).catch(function(){})},
arp:function(){var s=ARN.st;if(!s||s.status!=="live"||aClock()<s.startAt)return;ARN.v=Math.min(s.target,ARN.v+1);var e=$("arv");if(e)e.textContent=ARN.v+" / "+s.target;try{navigator.vibrate&&navigator.vibrate(15)}catch(x){}aPost(ARN.v>=s.target)},
arm:function(){var s=ARN.st;if(!s||s.status!=="live")return;ARN.v=Math.max(0,ARN.v-1);var e=$("arv");if(e)e.textContent=ARN.v+" / "+s.target},
arx2:function(){var s=ARN.st;if(s&&s.status==="live")aPost(true)},
arh:function(){var s=ARN.st;if(!s||s.status!=="live"||aClock()<s.startAt)return;if(!ARN.hs){ARN.hs=aClock();draw();ARN.hi=setInterval(function(){if(!ARN.hs){clearInterval(ARN.hi);return}ARN.v=Math.floor((aClock()-ARN.hs)/1000);aPost(false)},1000)}else{ARN.v=Math.floor((aClock()-ARN.hs)/1000);ARN.hs=0;clearInterval(ARN.hi);aPost(true);draw()}},
nsw:function(x){nOpen=nOpen===x?"":x;draw()},
nsa:function(x){var p=x.split("|");D.nsw=D.nsw||{};D.nsw[p[0]]=p[1];nOpen="";save();draw()},
nsr:function(x){if(D.nsw)delete D.nsw[x];nOpen="";save();draw()},
nmv:function(x){var i=+x;D.nmv=D.nmv||{};D.nmv[i]=((D.nmv[i]||0)+1)%3;D.nsw=D.nsw||{};Object.keys(D.nsw).forEach(function(k){if(k.indexOf(i+":")===0)delete D.nsw[k]});nOpen="";save();draw()},
nmk:function(x){var l=nLog();l.m[+x]=l.m[+x]?0:1;save();draw()},
nwt:function(x){var l=nLog();l.w=Math.max(0,l.w+(+x));save();draw()},
vco:function(){vcOpen=!vcOpen;draw()},
th:function(x){D.th=x;save();applyTheme();draw()},
hm:function(){view=ses&&ses.ph!=="d"?"s":"h";draw()},
nf:function(){nfNew={};D.nt.forEach(function(x){if(!x.r){nfNew[x.id]=1;x.r=1}});save();view="nf";draw()},
nfx:function(){if(Date.now()-nfArm<4000){nfArm=0;D.nt=[];nfNew={};save();draw()}else{nfArm=Date.now();draw();setTimeout(function(){if(view==="nf"&&Date.now()-nfArm>=3900)draw()},4100)}},
gf:function(){view="gf";draw()},
gfc:function(id){var g=D.gf.filter(function(x){return x.id===id})[0];if(!g||g.c||(g.x&&g.x<=Date.now()))return;g.c=Date.now();save();try{if(typeof window.COACH_ON_GIFT==="function")window.COACH_ON_GIFT(g)}catch(e){}draw()},
lgs:function(x){if(x&&x!==LANG)A.lg()},
vzf:function(){D.mu.fx=D.mu.fx===0?1:0;save();draw()},
vcm:function(){vcI();if(VC.on)vcStop();else vcStart();draw()},
vcv:function(){vcI();D.vc.voice=D.vc.voice?0:1;save();if(D.vc.voice)vcSay(vcPk(VP("test")),1);draw()},
vca:function(){vcI();D.vc.auto=D.vc.auto===0?1:0;save();draw()},
vcse:function(){vcI();D.vc.sens=((D.vc.sens==null?1:D.vc.sens)+1)%3;save();draw()},
vct:function(){vcSay(vcPk(VP("test")),1)},
vcmo:function(){vcI();var was=VC.on;if(was)vcStop();D.vc.mode=vcMode()==="b"?"s":"b";save();if(was)vcStart();draw()},
vcp:function(x){if(!ses||ses.ph!=="w")return;vcKey();VC.cnt=Math.max(0,VC.cnt+(+x));VC.lc=Date.now();vcShow(ses.steps[ses.i])},
mvz:function(){D.mu.viz=D.mu.viz===0?1:0;save();draw()},
muo:function(){md={t:"mu"};dm();muUI()},mst:function(){muStop()},
lgo:function(){md={t:"lg"};dm()},
gmo:function(){md={t:"gm"};dm()},
gms:function(){gymSync(false)},
gmc:function(){var p=GPEND;if(!p)return;D.gym={on:1,id:p.c,tok:p.k,gn:p.g,mn:p.n,u1:p.u1,u2:p.u2};if(p.n&&!D.lg.me.n)D.lg.me.n=p.n.slice(0,20);GPEND=null;GB=null;GST="";save();gymSync(true);dm(true);draw()},
gmn:function(){GPEND=null;md=null;dm()},
gmx:function(){if(D.gym&&D.gym.on){try{gFetch("/api/v1/me",{method:"DELETE"}).catch(function(){})}catch(e){}}D.gym=null;GB=null;GST="";GBASE="";save();dm(true);draw()},
gmj:function(){var v=function(i){var e=$(i);return e?e.value.trim():""},c=v("gc"),k=v("gk"),u1=gClean(v("gu1")),u2=gClean(v("gu2"));if(!c||!k||c.length>40||k.length>80||!(u1||u2)){var m=$("gms2");if(m)m.textContent="اكتب الكود والمفتاح وعنوان سيرفر واحد على الأقل.";return}D.gym={on:1,id:c,tok:k,gn:"",mn:"",u1:u1,u2:u2};GB=null;GST="";save();gymSync(true);dm(true);draw()},lpx:function(){LGP=null;dm(true)},lpa:function(){var m=lgAdd(LGP);LGP=null;dm(true);lgSay(m);draw()},
lge:function(i){D.lg.me.e=LGE[+i];save();dm(true)},lgsv:function(){D.lg.me.n=$("lgn").value.trim().slice(0,20);D.lg.code=$("lgc").value.trim().slice(0,20);save();dm(true);lgSay("اتحفظ.");draw()},
lgd:function(id){delete D.lg.mem[id];save();dm(true);draw()},
lgi2:function(){lgSay(lgAdd(lgDec($("lgi").value)));$("lgi").value="";var m=$("lgm").textContent;dm(true);lgSay(m);draw()},
lsh:function(){if(!D.lg.me.n){lgSay("اكتب اسمك واضغط حفظ الأول.");return}var t=lgText();if(navigator.share){navigator.share({text:t}).catch(function(){})}else{var ta=$("lgi");ta.value=t;ta.select();try{document.execCommand("copy")}catch(e){}lgSay("اتنسخ اللينك. الصقه في أي شات.")}},
lwa:function(){if(!D.lg.me.n){lgSay("اكتب اسمك واضغط حفظ الأول.");return}window.open("https://wa.me/?text="+encodeURIComponent(lgText()),"_blank")},
mfp:function(){var i=document.createElement("input");i.type="file";i.accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.opus,.flac";i.multiple=true;i.style.display="none";document.body.appendChild(i);i.onchange=function(){muAdd(i.files);setTimeout(function(){i.remove()},60000)};i.click()},
mpl:function(i){muPlay(+i)},mdl:function(id){muDel(+id)},
mpp:function(){if(MU.cur<0)muPlay(0);else if(AU.paused)AU.play();else AU.pause()},mpv:function(d){muNext(+d)},
mpl2:function(){var l=D.mu.links[0];if(l)window.open(l.u,"_blank")},
mau:function(){D.mu.auto=D.mu.auto?0:1;save();muR();draw()},msh:function(){D.mu.shuf=D.mu.shuf?0:1;save();muR()},
mvl:function(d){D.mu.vol=Math.max(0,Math.min(1,Math.round((D.mu.vol+d*.1)*10)/10));AU.volume=D.mu.vol;save();muR()},
mlk:function(){var u=$("mlu").value.trim(),n=$("mln").value.trim();if(u&&!/^https?:\/\//i.test(u))u="https://"+u;if(!/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(u)){$("mlm").textContent=T("الرابط مش صالح.");return}D.mu.links.push({u:u,n:n});save();muR()},
mlx:function(i){D.mu.links.splice(+i,1);save();muR()},
mn:function(){view="mn";draw()},
nv:function(){view="n";draw()},
nq:function(x){var a=x.split(":"),id=a[0];D.mo=D.mo||{};D.mo[id]=Math.max(0,(D.mo[id]||0)+(+a[1]));save();draw()},
prt:function(){try{window.print()}catch(e){}},
cp:function(){var t=document.createElement("textarea");t.value=orderText();document.body.appendChild(t);t.select();var ok=0;try{ok=document.execCommand("copy")}catch(e){}t.remove();var m=$("mmsg");if(m)m.textContent=ok?"اتنسخ الطلب. الصقه في أي شات.":"مقدرتش أنسخ تلقائي، استخدم زر واتساب أو الطباعة."},
wa:function(){var p=((D.mb||{}).ph||"").replace(/\D/g,"");try{window.open("https://wa.me/"+p+"?text="+encodeURIComponent(orderText()),"_blank")}catch(e){}},
gop:function(){md={t:"go"};dm()},
gd:function(x){gpd=+x;dm(1)},
gl:function(){D.gh=D.gh||[];if(D.gp)D.gh.push(D.gp);D.gp={g:D.goals.slice(),d:gpd,s:dk(),e:addDays(dk(),gpd-1)};save();dm(1);draw()},
ge:function(){if(gpEnd&&Date.now()-gpEnd<4000){gpEnd=0;D.gp.e=addDays(dk(),-1);save();dm(1);draw()}else{gpEnd=Date.now();gmsg="اضغط «إنهاء مبكر» تاني خلال 4 ثواني للتأكيد.";dm(1)}},
bx:function(){bxm=!bxm;if(bxm){msel=null;xsel=null}draw()},
nd:function(){nDet=!nDet;draw()},
lg:function(){LANG=LANG==="en"?"ar":"en";D.lang=LANG;save();if(LANG==="en"&&!window.EN_DICT){loadEn(function(){draw();if(md)dm(true)});return}draw();if(md)dm(true)},
cx:function(){if(ses.cxw&&Date.now()-ses.cxw<4000){wake(false);muStop();ses=null;dayOv=null;sesSave();view="h";draw();return}ses.cxw=Date.now();draw();setTimeout(function(){if(ses&&ses.cxw&&Date.now()-ses.cxw>=3900){ses.cxw=0;if(view==="s")draw()}},4000)},
lf:function(v){lf=v;draw()},
lt:function(v){lt=v;lsb="all";lq="";draw()},
lsb:function(v){lsb=v;lq="";draw()},
lb:function(){lbd=!lbd;draw()},
bv:function(v){bs=v;draw()},
ms:function(r){msel=msel===r?null:r;xsel=null;if(msel){var pt=PTS[bs];if(pt.l.indexOf(msel)<0&&pt.x.indexOf(msel)<0)bs=Object.keys(PTS).filter(function(k){return PTS[k].l.indexOf(msel)>=0})[0]||bs}draw();var g=document.querySelector('.bd [data-x="'+r+'"]');if(g)g.focus()},
xo:function(id){md={t:"ex",id:id,back:(md&&md.t==="go")?{t:"go"}:null};dm()},
sw:function(){md={t:"sw"};dm()},
swp:function(id){var st=ses.steps[ses.i];st.id=id;st.reps=X[id].u?20:((D.prog[id+(st.hv?"H":"")]||{}).r)||(st.hv?6:10);st.fl=0;setFl(st);ses.kg=sugKg(id);ses.s=1;ses.ph="w";ses.fr=0;ses.msg="اتبدّل التمرين.";md=null;dm();draw()},
adx:function(id){var i=ses.i+1;ses.steps.splice(i,0,{k:"e",id:id,slot:"x",rg:null,lk:"x"+id,nt:1,gs:[],hv:false,sets:2,reps:X[id].u?20:((D.prog[id]||{}).r||10),rest:60});ses.msg="اتضاف «"+X[id].n+"» بعد التمرين الحالي.";md=null;dm();draw()},
frq:function(v){ses.fr=+v;draw()},
wlok:function(){D.seen=1;save();md=null;dm()},
ics:function(){var t=($("rtm")&&$("rtm").value)||D.rt||"18:00",hh=t.slice(0,2),mm=t.slice(3,5),map=["SU","MO","TU","WE","TH","FR","SA"],now=new Date(),pd=function(n){return String(n).padStart(2,"0")},st=now.toISOString().replace(/[-:]/g,"").slice(0,15)+"Z",L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Coach//AR//","CALSCALE:GREGORIAN"];D.rt=t;save();
D.days.forEach(function(d){var x=new Date(now.getFullYear(),now.getMonth(),now.getDate());while(x.getDay()!==d)x.setDate(x.getDate()+1);L.push("BEGIN:VEVENT","UID:coach-"+d+"@local","DTSTAMP:"+st,"DTSTART:"+x.getFullYear()+pd(x.getMonth()+1)+pd(x.getDate())+"T"+hh+mm+"00","DURATION:PT45M","RRULE:FREQ=WEEKLY;BYDAY="+map[d],"SUMMARY:تمرين FITZONE","BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:وقت التمرين","TRIGGER:-PT10M","END:VALARM","END:VEVENT")});
L.push("END:VCALENDAR");var b=new Blob([T(L.join("\r\n"))],{type:"text/calendar;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="coach-reminders.ics";document.body.appendChild(a);a.click();a.remove();var m=$("icm");if(m)m.textContent=T("اتنزل الملف: افتحه علشان تضيف التذكيرات لتقويم موبايلك.")},
xb:function(){md=md&&md.back?md.back:null;dm()},
mx:function(){md=null;dm()},
og:function(){md={t:"go"};dm()},
bdo:function(){D.bn=[];evalBd();save();md={t:"bd"};dm()},
chs:function(id){var c=chOf(id);if(!c||D.ch.a.length>=2||D.ch.a.some(function(a){return a.id===id}))return;D.ch.a.push({id:id,s:dk()});save();dm(true);draw()},
chx:function(id){D.ch.a=D.ch.a.filter(function(a){return a.id!==id});save();if(md)dm(true);draw()},
rs:function(){view="s";draw()},
fr:function(x){var f=$("fr"),v=f?(parseInt(f.value)||0):(ses.fr||0);ses.fr=Math.max(0,v+(+x));draw()},
xc:function(){xsel=null;draw()},
mr:function(){msel=null;xsel=null;draw()},
sa:function(){sall=!sall;draw()},
sk:function(){ses.msg="تم تخطي التمرين.";ses.i++;enter();draw()},
go:function(v){view=v;draw()},
pl:function(v){place=v;D.pl=v;save();if(md&&md.t==="go")dm(1);else draw()},
kg:function(x){var k=$("kg"),v=k?parseFloat(k.value)||0:(ses.kg||0);ses.kg=Math.max(0,Math.round((v+(+x))*2)/2);draw()},
bw:function(){var v=uKg(parseFloat($("bwi").value));if(!(v>25&&v<400)){$("bwi").style.borderColor="var(--w)";return}var t=dk(),a=D.bw.filter(function(x){return x.d!==t});a.push({d:t,kg:v});D.bw=a;if(D.p)D.p.w=v;save();draw()},
obg:function(g){if(g!=="strength"&&g!=="loss")return;D.goals=[g];D.ph=null;save();draw()},
tg:function(g){var P=D.ph,lk=gLock(g),fin=!P||P.done,rf=function(){if(md&&md.t==="go")dm(1);else draw()};
if(lk){gmsg=lk;rf();return}
if(P&&!P.done&&g===P.g){gmsg="ده هدف مرحلتك الحالية، وهيتقفل بعد ما تخلّص الشهر.";rf();return}
if(fin){if(g==="fail"){D.ph={g:"muscle",s:dk()};D.goals=["muscle","fail"]}else{D.ph={g:g,s:dk()};D.goals=[g]}}
else{D.goals=has(g)?[P.g]:[P.g,g]}
save();rf()},
prs:function(){var P=D.ph,rf=function(){if(md&&md.t==="go")dm(1);else draw()};if(!P)return;if(Date.now()-prArm<4000){prArm=0;D.ph=null;D.goals=[P.g];save();rf()}else{prArm=Date.now();gmsg="اضغط على إعادة تحديد الهدف تاني للتأكيد. الشهر هيبدأ من الأول.";rf();setTimeout(function(){if(prArm&&Date.now()-prArm>=3900)rf()},4100)}},
cm:function(x){cm=new Date(cm.getFullYear(),cm.getMonth()+(+x),1);calr()},
sd:function(k){sel=k;calr()},
start:function(){wake(true);muAuto();var b=build();md=null;dm();ses={dl:dl(),ty:b.ty,sl:b.steps.filter(function(x){return x.k==="e"}).map(function(x){return x.slot+":"+(x.rg||"")}),steps:b.steps,plan:b.plan,i:0,s:1,ph:null,t0:Date.now(),end:0,tot:0,fb:{},cs:{},msg:""};enter();view="s";draw()},
ds:function(){var st=ses.steps[ses.i],k=$("kg"),inc=function(){ses.cs=ses.cs||{};ses.cs[st.id]=(ses.cs[st.id]||0)+1};if(k)ses.kg=parseFloat(k.value)||ses.kg||0;
if(st.fl&&ses.s===st.sets){var fi=$("fr"),r=fi?(parseInt(fi.value)||0):(ses.fr||0);
if(r<1){ses.msg="اكتب عدد التكرارات اللي عملتها لحد الفشل الأول.";draw();return}
inc();var F=ses.fres=ses.fres||{},f=F[ses.i]=F[ses.i]||{n:0};f.n++;f.r=r;f.ok=r<=st.reps+3;
if(!f.ok&&f.n<2){ses.msg="⚡ ده مش فشل: عملت "+r+" تكرار وكان لسه في طاقة. "+(ldb(st.id)?"زوّد الوزن شوية":"خلّيها أصعب (أبطأ أو مدى أكبر)")+" وأعد المجموعة دي لحد ما متقدرش تكمّل.";if(ldb(st.id))ses.kg=Math.max(0,(ses.kg||0)+incKg(st.id));ses.fr=0;draw();return}
if(!f.ok){D.up[st.id]=ldb(st.id)?incKg(st.id):0;if(!ldb(st.id)){var pk=D.prog[st.id]||(D.prog[st.id]={r:st.reps,e:0});pk.r=Math.min(15,pk.r+2)}save();ses.msg="ماوصلناش للفشل الفعلي المرة دي، هنزوّد الصعوبة المرة الجاية."}
else ses.msg="✓ وصلت للفشل العضلي ("+r+" تكرار). "+(r<3?"الوزن كان تقيل أوي، خفّفه المرة الجاية.":"ممتاز، وقّف هنا.");
(D.fd=D.fd||{})[st.id]=dk();save();ses.fr=0}else inc();
if(st.ss){if(ldb(st.id)&&ses.kg>0){(D.w[st.id]=D.w[st.id]||[]).push({d:dk(),kg:ses.kg,r:st.reps});save()}ses.i++;enter();draw();return}
rest(ses.s<st.sets?"r":"f");draw()},
go2:function(){ses.s++;ses.ph="w";draw()},
nx:function(){ses.i++;enter();draw()},
back:function(){ses.ph="w";draw()},
pain:function(){ses.ph="p";draw()},
red:function(){ses.ph="x";draw()},
end:function(){if(ses&&ses.note){if(ses.logRef)ses.logRef.nt=ses.note;var d0=D.log[dk()];if(d0)d0.nt=ses.note;save()}wake(false);muStop();ses=null;dayOv=null;sesSave();view="h";draw()},
exp:function(){var t=$("bk"),ok=0;armed=0;D.bk=dk();save();$("imp").textContent=T("استيراد");t.value=JSON.stringify(D);t.focus();t.select();try{ok=document.execCommand("copy")}catch(e){}$("bkm").textContent=T(ok?"اتنسخت. الصقها في مكان آمن.":"جاهزة. انسخ النص اللي في الخانة واحفظه (اضغط مطولًا واختار نسخ).")},
imp:function(){var v=$("bk").value.trim(),m=$("bkm"),b=$("imp"),x;if(!v){m.textContent=T("الصق النسخة الأول.");return}
try{x=JSON.parse(v);if(!x||typeof x!=="object"||!x.prog||!x.log)throw 1}catch(e){m.textContent=T("النص ده مش نسخة صالحة.");armed=0;b.textContent=T("استيراد");return}
if(!armed){armed=1;b.textContent=T("اضغط تاني للتأكيد");m.textContent=T("هيستبدل كل بياناتك الحالية.");return}
x.n=+x.n||0;x.goals=(x.goals||[]).filter(function(g){return GL[g]});x.goals=goalFix(x.goals);x.days=(x.days||[6,1,3]).filter(function(d){return d>=0&&d<=6});
x.lad=x.lad||{};x.pain=x.pain||{};x.w=x.w||{};x.bw=x.bw||[];x.up=x.up||{};x.tmp=x.tmp||{};x.pe=x.pe||[];x.ret=x.ret||{};x.pf=x.pf||{};x.bd=x.bd||{};x.ch=x.ch||{a:[],dn:{}};x.bn=x.bn||[];x.mu=x.mu||{auto:1,vol:.8,shuf:0,links:[]};x.lg=x.lg||{me:{id:Math.random().toString(36).slice(2,8),n:"",e:"💪"},code:"",mem:{}};x.lg.mem=x.lg.mem||{};x.mu.links=x.mu.links||[];x.nt=x.nt||[];x.gf=x.gf||[];if(x.p){x.p.inj=x.p.inj||[];x.p.risk=x.p.risk||[]}
D=x;armed=0;save();view="h";draw()},
dt:function(v){if(v!==dtype())gmsg="نوع الجلسة بيتحدد حسب برنامجك ومش بيتغيّر يدويًا.";if(md&&md.t==="go")dm(1);else draw()},
ok:function(a){delete D.tmp[a];Object.keys(D.pf).forEach(function(k){if(X[k]&&X[k].t.indexOf(a)>=0)delete D.pf[k]});D.p.inj=(D.p.inj||[]).filter(function(x){return x!==a});D.ret[a]=2;save();draw()},
still:function(a){var x=D.tmp[a];if(x){x.u=addDays(dk(),14);x.n=(x.n||1)+1;save()}draw()},
fb:function(a){var st=ses.steps[ses.i],pk=st.id+(st.hv?"H":""),pr=D.prog[pk]||(D.prog[pk]={r:st.reps,e:0}),stp=st.hv?1:2,mx=st.hv?8:15,rs=st.hv?6:10,mn=st.hv?4:6;
if(ses.dl||D.pf[st.id]){if(!ses.dl)ses.msg="بسبب ألم سابق في التمرين ده، مش هنزوّد الحمل تلقائيًا لحد ما تراجع حالتك.";ses.fb[ses.i]=a;draw();return}D.up[st.id]=0;if(a==="e"){pr.e++;if(pr.e>=2){pr.e=0;if(pr.r<mx)pr.r+=stp;else if(ldb(st.id)){D.up[st.id]=incKg(st.id);pr.r=rs}else{var key=st.lk;if((D.lad[key]||0)<st.nt-1){D.lad[key]=(D.lad[key]||0)+1;pr.r=rs}}}}
else if(a==="h"){pr.e=0;if(ldb(st.id)&&pr.r<=mn)D.up[st.id]=-incKg(st.id);if(!ldb(st.id)&&pr.r<=mn&&(D.lad[st.lk]||0)>0){D.lad[st.lk]--;ses.msg="هنرجّعك لنسخة أسهل المرة الجاية."}pr.r=Math.max(mn,pr.r-stp)}else pr.e=0;
ses.fb[ses.i]=a;if(ldb(st.id)&&ses.kg>0)(D.w[st.id]=D.w[st.id]||[]).push({d:dk(),kg:ses.kg,r:st.reps,fb:a});save();draw()},
pa:function(a){var st=ses.steps[ses.i];D.pe.push({d:dk(),a:a});D.up[st.id]=0;D.pf[st.id]=1;var rc=D.pe.filter(function(e){return e.a===a&&e.d>=addDays(dk(),-30)}).length;if(a==="sharp"){ses.msg="وقّفنا التمرين ده. الألم الحاد أو التنميل أو ألم المفصل علامة إنك تستشير دكتور قبل ما تكمل تمارين بالمكان ده.";save();ses.i++;enter();draw();return}
if(a!=="other"&&(D.p.inj||[]).indexOf(a)<0)D.tmp[a]={u:addDays(dk(),rc>=2?14:7),n:rc};
var alt=null;((SL[st.slot]||{})[place]||[]).forEach(function(T){T.forEach(function(id){if(!alt&&id!==st.id&&okEx(id)&&inR(id,st.rg))alt=id})});
var w=(rc>=2||a==="other")?" الألم ده اتكرر أو مكانه غير محدد، فالأفضل تستشير دكتور قبل ما تكمل تمرين.":(a!=="other"?" هنتجنب التمارين اللي بتضغط على المكان ده أسبوع وبعدها هنسألك إن كان الألم راح.":"");
save();
if(alt){st.id=alt;st.fl=0;ses.kg=sugKg(alt);st.reps=((D.prog[alt+(st.hv?"H":"")]||{}).r)||(st.hv?6:10);ses.s=1;ses.ph="w";ses.msg="بدّلنا التمرين ببديل أبعد عن مكان الألم."+w}
else{ses.msg="مفيش بديل مناسب لمكان الألم، هنتخطى التمرين."+w;ses.i++;enter()}
draw()},
nv:function(x){view=x;draw()},
saveMe:function(){
var g=function(i){return $(i)},age=+g("age").value,h=+g("h").value,w=uKg(+g("w").value),nmI=g("nm"),unI=g("un");
if(nmI)D.nm=String(nmI.value||"").trim().slice(0,30);
if(unI&&unI.value)D.u=unI.value;
var errs=[];if(!(age>=13))errs.push(["age","السن لازم ١٣ سنة أو أكتر"]);if(!(h>100))errs.push(["h","الطول لازم أكبر من ١٠٠ سم"]);if(!(w>25))errs.push(["w","الوزن لازم أكبر من ٢٥ كجم"]);
if(errs.length){["age","h","w"].forEach(function(i){var e=g(i),m=g("e_"+i);if(e){e.style.borderColor="";e.removeAttribute("aria-invalid")}if(m){m.textContent="";m.hidden=true}});
errs.forEach(function(q){var e=g(q[0]),m=g("e_"+q[0]);if(e){e.style.borderColor="var(--w)";e.setAttribute("aria-invalid","true")}if(m){m.textContent=q[1];m.hidden=false}});
var lv=g("meerr");if(lv)lv.textContent="محتاج تصحّح: "+errs.map(function(q){return q[1]}).join(" — ");
var f0=g(errs[0][0]);if(f0)f0.focus();return}
var risk=[],inj=[],days=[];[["heart","r_heart"],["preg","r_preg"],["recent","r_recent"],["kid","r_kid"],["ed","r_ed"]].forEach(function(r){if(g(r[1]).checked)risk.push(r[0])});
["knee","back","shoulder","wrist","elbow","neck","hip","ankle"].forEach(function(x){if(g("i_"+x).checked)inj.push(x)});
DAYS.forEach(function(d){if(g("d"+d[0]).checked)days.push(d[0])});
D.days=days.length?days:[6,1,3];if(risk.indexOf("ed")>=0)D.goals=D.goals.filter(function(x){return x!=="loss"});if(!D.goals.length)D.goals=["strength"];if(D.ph&&D.ph.g==="loss")D.ph=null;
D.p={sex:g("sex").value,age:age,h:h,w:w,act:g("act").value,risk:risk,inj:inj};save();
if(view==="u"){meSaved=1;draw()}else{view="h";draw()}}
};
setInterval(function(){if(!ses||view!=="s")return;
var el=$("el");if(el)el.textContent=mmss((Date.now()-ses.t0)/1000);
var cd=$("cd");if(!cd||!ses.end)return;var left=(ses.end-Date.now())/1000;cd.textContent=mmss(left);
var rg=$("rg");if(rg&&ses.tot)rg.style.strokeDashoffset=339.3*(1-Math.max(0,left*1000)/ses.tot);
if(left<=0&&!ses.bz){ses.bz=1;beep();if(ses.ph==="r"){ses.s++;ses.ph="w";ses.bz=0;draw()}}
if(left>0)ses.bz=0},250);
/* ===== كاليستنكس ===== */
(function(){var K="كاليستنكس";
E("c_bulg","سكوات بلغاري بوزن الجسم","الفخذ",K,["knee","hip"],"رجلك الخلفية على كرسي أو درجة، انزل بتحكم وركبتك الأمامية ماتعديش صوابعك، وارجع لفوق.","st");
E("c_jumpsq","سكوات بالقفز","الفخذ",K,["knee","hip","ankle"],"انزل سكوات صغير واقفز لفوق بخفة، وانزل على أطراف صوابعك ثم الكعب بتحكم.","sq");
E("c_pistol","بيستول سكوات على كرسي","الفخذ",K,["knee","hip","ankle"],"اقعد على كرسي بقدم واحدة والتانية قدامك، وقوم بتحكم. ابدأ بمساعدة إيدك لو محتاج.","sq");
E("c_diamond","ضغط عادي ضيق (دايموند)","التراي",K,["shoulder","wrist","elbow"],"إيديك قريبين من بعض تحت صدرك على شكل مثلث، وجسمك خط مستقيم، انزل وادفع.","pu");
E("c_decline","ضغط عادي برجلين مرتفعة","الصدر",K,["shoulder","wrist"],"رجليك على كرسي وإيديك على الأرض، جسمك خط مستقيم وانزل وادفع.","pu");
E("c_dipbench","دفع التراي على كرسي","التراي",K,["shoulder","wrist","elbow"],"إيديك على حافة كرسي ثابت ورجليك قدامك، انزل بكوعك لورا لحد 90 درجة وادفع.","tr");
E("c_dip","متوازي (ديبس) على بارين","التراي",K,["shoulder","elbow","wrist"],"اثبت على البارين بدراعات مفرودة، انزل بتحكم لحد ما كوعك يوصل 90 درجة وادفع من غير ما ترفع كتفك لودانك.","tr");
E("c_pike","ضغط كتف بايك (حوضك لفوق)","الكتف",K,["shoulder","wrist","neck"],"ارفع حوضك لفوق وإيديك على الأرض، اثني كوعك وقرّب راسك من الأرض وادفع.","sp");
E("c_archer","ضغط عادي أرتشر (دراع ممدود لجنب)","الصدر",K,["shoulder","wrist","elbow"],"ضغط واسع: انزل ناحية دراع واحد وافرد التاني لجنب، وبدّل الجهتين.","pu");
E("c_invrow","سحب أفقي عكسي تحت بار منخفض","الضهر",K,[],"اتمدد تحت بار منخفض أو ترابيزة ثابتة، اسحب صدرك للبار وجسمك خط مستقيم.","rw");
E("c_negpull","عقلة بالنزول البطيء","الضهر",K,["shoulder","elbow"],"اطلع للبار بنطة خفيفة أو بكرسي وانزل ببطء في 4 ثواني.","pd");
E("c_scap","شد لوح الكتف على العقلة","الضهر",K,["shoulder"],"علّق نفسك بدراعات مفرودة، واسحب لوحي كتفك لتحت ولورا من غير ما تثني كوعك.","pd");
E("c_chin","عقلة بقبضة عكسية","الضهر",K,["shoulder","elbow","wrist"],"اطلع بصدرك لقرب البار وكفك ناحيتك، وانزل بتحكم لحد ما دراعك يتفرد.","pd");
E("c_pullup","عقلة بقبضة عادية","الضهر",K,["shoulder","elbow","wrist"],"اطلع بذقنك فوق البار وكفك بعيد عنك، وانزل بتحكم من غير تأرجح.","pd");
E("c_pullpause","عقلة مع تثبيت فوق","الضهر",K,["shoulder","elbow","wrist"],"اطلع واثبت فوق 3 ثواني وانزل ببطء.","pd");
E("c_hollow","ثبات هولو بودي","البطن",K,["back","neck"],"نايم على ضهرك، ارفع كتفك ورجليك عن الأرض وضهرك لازق في الأرض، وثبّت.","br",1);
E("c_hangknee","رفع الركبتين وأنت معلق على البار","البطن",K,["shoulder","wrist","back"],"علّق نفسك على البار وارفع ركبتيك لصدرك بتحكم من غير تأرجح.","br");
E("c_hangleg","رفع الرجلين وأنت معلق على البار","البطن",K,["shoulder","wrist","back"],"ارفع رجليك مفرودة لحد مستوى حوضك أو أعلى من غير تأرجح.","br");
E("c_lsit","ثبات إل سيت على بارين","البطن",K,["shoulder","wrist"],"اثبت على بارين أو على الأرض وارفع رجليك قدامك مفرودة، وثبّت.","br",1);
E("c_jj","جامبينج جاكس (قفز بفتح الرجلين)","كارديو",K,["ankle","knee"],"اقفز بفتح رجليك ودراعك لفوق وارجع، بإيقاع منتظم.","st");
E("c_burpee","بيربيز","كارديو",K,["wrist","knee","back","ankle","shoulder"],"انزل بإيديك على الأرض، ارجع برجليك، ضغطة اختيارية، وارجع واقفز.","st");
E("c_mtn","جري بالركبة على الأرض (تسلق الجبل)","كارديو",K,["wrist","shoulder"],"إيديك تحت كتفك وبدّل ركبتيك لصدرك بسرعة وبإيقاع ثابت.","pu");
("c_bulg quad glutes,ham;c_jumpsq quad glutes,calf;c_pistol quad glutes,adduct;c_diamond triceps chest,delts;c_decline chest delts,triceps;c_dipbench triceps chest,delts;c_dip triceps chest,delts;c_pike delts triceps,traps;c_archer chest triceps,delts;c_invrow lats traps,biceps;c_negpull lats biceps,forearm;c_scap lats traps;c_chin lats biceps,forearm;c_pullup lats biceps,forearm;c_pullpause lats biceps,forearm;c_hollow abs obl;c_hangknee abs obl,forearm;c_hangleg abs obl,forearm;c_lsit abs delts,triceps").split(";").forEach(function(t){t=t.split(" ");EM[t[0]]=[t[1],t[2]&&t[2]!=="-"?t[2].split(","):[]]});
SL.legs.c=[["h_chair"],["h_squat","h_stepup"],["h_lunge","c_bulg"],["c_jumpsq","c_pistol"]];
SL.push.c=[["h_incl","h_knee"],["h_pushup","c_diamond"],["c_decline","c_dipbench"],["c_dip","c_pike"],["c_archer"]];
SL.pull.c=[["c_invrow","h_row"],["c_negpull","c_scap"],["c_chin","c_pullup"],["c_pullpause"]];
SL.glu.c=[["h_bridge"],["h_sbridge","h_kick"]];
SL.core.c=[["h_dead","h_bird"],["h_plank","h_crunch"],["c_hollow","c_hangknee"],["c_hangleg","c_lsit"]];
SL.cardio.c=[["h_march"],["c_jj","h_stair"],["c_burpee","c_mtn"]];
Object.keys(SL).forEach(function(sl){SL[sl].c.forEach(function(T){T.forEach(function(id){if(X[id]&&X[id].w.indexOf(K)<0)X[id].w+=" و"+K})})})})();
xt();D.goals=goalFix(D.goals);phChk();save();var SVR=sesLoad();if(SVR){ses=SVR;view="s"}
document.body.style.transition="none";if(LANG==="en"&&!window.EN_DICT){document.body.style.visibility="hidden";loadEn(function(){document.body.style.visibility="";draw()})}draw();setTimeout(function(){document.body.style.transition=""},120);if(LANG!=="en")(window.requestIdleCallback||setTimeout)(function(){loadEn()},{timeout:4000});
muLoad(function(){if(!ses)draw();muUI()});lgHash();gymHash();if(!D.seen&&!GPEND){md={t:"wl"};dm()}

/* ===== FITZONE · مجسم تشريحي (صورة) + مناطق ضغط — ١٥ عضلة بنفس IDs المخطط القديم ===== */
var ANAT={
f:[["chest",435,345,72,54],["chest",590,345,72,54],
   ["delts",352,300,40,44],["delts",665,300,40,44],
   ["biceps",326,445,36,58],["biceps",693,445,36,58],
   ["forearm",284,570,38,64],["forearm",734,570,38,64],
   ["abs",512,482,66,84,"abs"],
   ["obl",418,500,28,66],["obl",607,500,28,66],
   ["quad",428,860,62,105],["quad",595,860,62,105],
   ["adduct",484,830,26,70],["adduct",540,830,26,70],
   ["calf",414,1122,44,64],["calf",607,1122,44,64]],
b:[["traps",512,285,95,62],
   ["delts",345,300,40,44],["delts",672,300,40,44],
   ["lats",440,470,58,105],["lats",585,470,58,105],
   ["forearm",287,580,38,64],["forearm",734,580,38,64],
   ["lowback",512,570,62,65],
   ["triceps",318,470,34,58],["triceps",702,470,34,58],
   ["glutes",452,715,62,58],["glutes",572,715,62,58],
   ["ham",431,890,60,80],["ham",591,890,60,80],
   ["calf",430,1150,46,68],["calf",590,1150,46,68]]
};
var AN_IDS={};
var AN_ABS='M452 404 C444 448 444 516 460 556 C470 582 498 594 512 594 C526 594 554 582 564 556 C580 516 580 448 572 404 C556 394 468 394 452 404 Z';
var AN_VB={fu:"0 18 400 500",fl:"0 430 400 570",bu:"0 18 400 500",bl:"0 430 400 570"};
var AN_REF=360, AN_TAP=44;                       /* 44px هدف لمس عند عرض 360 */
var AN_VB={fu:"0 18 400 500",fl:"0 430 400 570",bu:"0 18 400 500",bl:"0 430 400 570"};
var AN_REF=360, AN_TAP=44;
var AN_MID={neck:1,abs:1,traps:1,rhomb:1};
function anPick(sd,px,py,vbw){return null;}
function anBody(sd,part,H){
  var vk=(sd==="f"?"f":"b")+(part||"u"),vb=AN_VB[vk]||AN_VB.fu,D=ANSVG[sd],G=AN_GRP[sd],allow=(PTS[vk]&&PTS[vk].l)||null,o="",id,cls,d,r,i;
  o+='<svg class="bd anbd" viewBox="'+vb+'" preserveAspectRatio="xMidYMid slice" data-sd="'+sd+'" role="group" aria-label="'+(sd==="f"?"مجسم أمامي":"مجسم خلفي")+(part==="u"?" علوي":" سفلي")+'" style="width:100%;height:auto;display:block;margin:0 auto;direction:ltr;background:var(--bg);border:0;border-radius:16px">';
  o+='<path class="anout" d="'+D.o+'" fill="#ffffff" stroke="#ccd6e4" stroke-width="1" stroke-linejoin="round"/>';
  o+='<path class="anout" d="'+D.o+'" transform="matrix(-1 0 0 1 400.3 0)" fill="#ffffff" stroke="#ccd6e4" stroke-width="1" stroke-linejoin="round"/>';
  var PT=["head","hands","feet"];
  for(i=0;i<PT.length;i++){if(D.r[PT[i]]){o+='<path class="anpt" d="'+D.r[PT[i]]+'"/><path class="anpt" d="'+D.r[PT[i]]+'" transform="matrix(-1 0 0 1 400.3 0)"/>';}}
  for(id in G){
    if(!sall&&allow&&allow.indexOf(id)<0)continue;
    d="";for(i=0;i<G[id].length;i++){r=G[id][i];if(D.r[r])d+=D.r[r];}
    if(!d)continue;
    cls="anmu"+(H.sel===id?" sel":(sall?" all":""));
    o+='<g class="'+cls+'" role="button" tabindex="0" aria-pressed="'+(H.sel===id)+'" data-a="ms" data-x="'+id+'" aria-label="'+RG[id].n+'"><title>'+RG[id].n+'</title>';
    o+='<path d="'+d+'"/><path d="'+d+'" transform="matrix(-1 0 0 1 400.3 0)"/></g>';
  }
  if(sall)o+='<g class="anlbls"></g>';
  return o+'</svg>';
}

var _anWire=wire;
wire=function(){
  _anWire.apply(null,arguments);
  var s=document.querySelector('svg.anbd');
  if(s&&!s.__anb){
    s.__anb=1;
    var LB=s.querySelector('.anlbls');
    if(LB){var PL=[];Array.prototype.forEach.call(s.querySelectorAll('g.anmu'),function(g){var b;try{b=(g.querySelector('path')||g).getBBox()}catch(e){return}var cx=Math.max(28,Math.min(372,b.x+b.width/2)),cy=b.y+b.height/2+5,base=cy,guard=0;function hit(y){for(var i=0;i<PL.length;i++){if(Math.abs(PL[i].x-cx)<46&&Math.abs(PL[i].y-y)<17)return true}return false}while(hit(cy)&&guard<12){guard++;var k=Math.ceil(guard/2)*17;cy=base+(guard%2?k:-k);}if(cy<b.y+4)cy=b.y+4;if(cy>b.y+b.height+8)cy=b.y+b.height+8;PL.push({x:cx,y:cy});var t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('class','anlbl');t.setAttribute('x',cx.toFixed(1));t.setAttribute('y',cy.toFixed(1));t.textContent=RG[g.getAttribute('data-x')].s;LB.appendChild(t);});}
    s.addEventListener('click',function(e){
      var r=s.getBoundingClientRect(),vb=s.viewBox.baseVal;
      if(!r.width)return;
      var t=e.target,g=t&&t.closest?t.closest('g[data-x]'):null;
      if(g){e.preventDefault();e.stopPropagation();A.ms(g.getAttribute('data-x'));}
    },true);
  }
};

})();

var ANSVG={"f":{"o":"M243.9 86.2c.5 0 .8 .4 1.3 .4 1.8 0 3-1.7 5-.4 2.4 1.5 2.9 6.3 2.3 8.8-.3 1.4-1.2 2.7-1.7 4.1-1.6 4.5-3 14.7-7.8 17.1-1.7 .8-3.4 .4-5.2 .5-.3 .1-.6 .4-1 .4-.8 2.2-1.1 4.5-1.7 6.7-1.2 4.3-2.8 7.5-3.1 12-.2 3.9-.6 14.8 .7 18 3.5 8.5 17.4 13.7 25.1 17.1 5.2 2.4 10.4 4.5 15.5 6.9 2.9 1.4 5.6 3.1 8.5 4.2 2.7 1 5.6 1.5 8.4 2.3 4.7 1.5 9.1 3.5 13.6 5.4 2.2 .8 4.6 1.2 6.7 2.1 7.2 3 12.7 8.8 16.3 15.6 4.5 8.3 6.8 17.5 8.4 26.8 .7 3.8 1.6 8 1.5 12-.4 13.4-3.9 25.7-1.9 39.3 1.1 7.3 3.1 14.4 4.1 21.7 1.8 13.2 2.5 27 6.1 40 1.7 6.3 4.6 12.2 6.8 18.3 1.4 4.1 2.1 8.2 3.1 12.3 1.5 6.4 2.9 11.4 3.7 18 .9 7.8 1.9 17.2 1.4 25-.4 6.6-1.1 13.2-1.7 19.7-.3 3.1-.8 6.2-.8 9.3 0 9.4 1.6 18.8 3.1 28 1 6.1 3 12 4.2 18 1 5.1 1.3 9.8 4 14.4 2.2 3.8 5.7 6.8 8.4 10.3 .9 1.2 1.5 2.6 2.3 4 1 1.8 2.4 3.4 3.3 5.2 .8 1.6 1.4 3.3 2.2 4.8 1.5 3 3.8 5.7 4.7 9 .5 2 .3 4 .4 6 .1 2.1 1.9 8.5 1.6 9.7-.2 .7-.9 1.1-1.2 1.7-.8 .3-1.4 .9-2.3 1-3.7 .3-6.6-6.2-7.5-9.1-.5-1.5-.6-3.2-1.3-4.6-.8-1.7-2.3-3.1-3.6-4.3-.1 .4-.6 .6-.7 .9-.5 1.3 .1 3.1 .2 4.4 .2 3.3 .3 6.7 .8 10 .5 2.9 1.5 5.8 2.3 8.6 .8 3.2 1.4 6.5 2.2 9.7 .8 3.4 3.9 11 1.6 14-.5 .6-1.2 .7-1.7 1.2-1-.1-1.5 .3-2.6-.2-1.3-.6-3-2.8-3.7-4-1.1-1.7-1.5-3.9-2.4-5.8-1.3-3-3.1-5.7-4.3-8.8-.6-1.7-1.4-5.5-2.5-6.7-.3-.4-.9-.4-1.2-.7-.2 .4-.8 .4-1 .8-.7 1.2 .5 5.5 .7 7 .3 2.8 0 5.5 .2 8.2 .3 3.4 2.4 10.4 .3 13.3-.8 1.2-1.6 1.2-2.8 1.7-.7-.2-1.3-.1-2-.5-1.2-.6-1.7-1.7-2.4-2.7-2-3.2-1.7-6.3-2.3-9.8-.2-1.3-3.3-14.7-3.5-15-.1-.1-.4 0-.5-.2-.6 2.4-.7 4.7-.9 7.2-.2 1.8-.7 3.5-.6 5.3 .1 1.8 .8 3.6 .4 5.4-.4 1.6-1.2 1.9-2.2 2.9-2.1 .1-3.9 .3-5.4-1.6-2.9-3.6-2.5-17.7-3.9-23-.3 .3-.8 .1-1.1 .4-2.7 2.6-3.2 15.3-5 16.8-.6 .5-1.3 .5-2 .9-1.1-.6-1.7-.6-2.5-1.8-1.8-2.8-.6-6.5-.6-9.6 0-1.5-.4-2.9-.3-4.4 .1-1.9 .6-4 1-6 .5-2.4 1.3-4.8 1.3-7.3 0-2.3-.9-4.4-1.3-6.7-.7-4.3-.6-9.2-.3-13.6 .2-3.9 .9-7.7 2-11.4 1.2-3.6 3.1-7 2.9-11-.2-3.4-1.1-6.8-1.8-10.2-.9-4.3-1.8-8.5-2.8-12.8-1.9-8-3.7-16.1-6.1-24-5-16.5-11.1-32.5-15.1-49.3-2.2-9.6-3.5-19.2-4.3-29-.3-3.8-.8-7.6-.9-11.3-.1-4.5 1.4-8.9 1-13.4-.6-6.2-3.4-12.1-4.5-18.2-1.7-10-2.5-20.2-4.3-30.1-.1 .2-.5 .2-.6 .3-.8 1.1-1.5 9.4-1.7 11.4-.9 5.6-1.7 11.3-2.7 17-2.4 13.6-7.6 30.3-6.9 44 .6 9.3 4.3 18 4.9 27.3 .3 3.3 .2 6.7-.4 10-.7 4.2-2.3 8.4-1.7 12.7 .9 7.5 4.1 14.7 5.4 22.2 .8 4.5 .7 9 1.3 13.4 .3 3.3 1.5 6.5 2.2 9.7 .8 3.2 1.3 6.6 1.8 9.9 1.2 7.1 1.5 14.3 2.7 21.4 1.6 10.3 3.8 20.7 4.5 31 1.4 22.1 1 44.4-1.3 66.4-.6 5.3-.7 10.7-1.5 16-1.4 8.7-4 17-5.8 25.6-1.3 6.4-2.3 12.8-3.8 19-1.6 6.7-3.9 13.3-5.4 20-1.2 5.4-1.7 11-2.9 16.4-1.2 5.5-3.2 10.7-3.9 16.3-.7 5.5-.7 11.1-.4 16.7 .2 3.1-.2 6.2 0 9.3 .4 6.5 1.9 12.9 2.9 19.3 .6 3.8 .8 7.6 1.3 11.4 .5 3.4 1.3 6.8 1.7 10.3 .6 4.8 .8 9.5 1.1 14.3 .2 2.4 .5 4.7 .3 7-.3 5.7-.3 11.4-.7 17-.7 10.7-3.2 21.1-5.1 31.6-2.4 12.9-4.6 25.9-7.3 38.8-1.7 7.7-4.6 15.3-5.7 23.2-.7 5.3-1.1 11.1-.3 16.4 .5 3.6 2 7.1 2.1 10.7 .1 1.8-.1 3.9-.7 5.7-.7 2.4-2 3.7-1.3 6.3 2.5 9.5 16.6 13.4 18.8 21 .6 2 0 3.5-.4 5.3-.5 .2-.8 .7-1.2 .9-1 .5-2.3 .3-3.3 .5-.9 .2-1.7 .8-2.6 1-3.6 .8-8.1 1.3-11.8 1.3-3 0-6-.5-9-.5-5.6 0-11.4 .4-17-.6-2.9-.5-9.8-2.5-11.7-4.6-1-1-1.8-3-2.1-4.3-.5-2.1 .1-4.2-.1-6.3-.1-3.4-.9-6.7-.9-10 0-2.3 .5-4.4 .3-6.7-.2-4.4-.7-8.9-.2-13.3 .7-5.8 3.7-11 4.5-16.7 1.5-10.1 0-23.4-.6-33.7-.6-9.1-1.2-18.3-3.1-27.3-2.1-10.5-5.7-20.7-6.8-31.3-1.4-12.7-1-25.7 0-38.4 .3-4.3 .8-9 1.7-13.3 .9-5 2.3-9.8 2-15-.3-6.1-3.9-12.1-5.9-17.7-1.6-4.6-3-9.4-3.5-14.3-.9-8.2-.6-16.4-1.1-24.7-.5-8.1-1.4-16.2-1.9-24.3-.2-3.1 .1-6.2-.1-9.3-.7-11.9-3.1-23.6-4.3-35.4-.8-8.6-.8-17.3-1.4-26-.7-11.7-1.6-23.5-1.6-35.3 0-9-.2-18-.7-27-.1-3.1-.1-6.2-.3-9.3-.1-1.5 .2-3.2-.1-4.7-.2-.5-.5-.9-.6-1.3-.2 .3-.6 .6-.8 1-.5 1.5 0 3.7-.1 5.3-.3 4.2-.5 8.4-.7 12.7-.2 3.1 .1 6.2 0 9.3-.4 5.8-.1 11.6-.4 17.3-.5 10.7-1 21.4-1.6 32-.5 8.7-.5 17.4-1.4 26-1.1 11.8-3.5 23.5-4.3 35.4-.2 3.1 .2 6.2 0 9.3-.5 8.1-1.5 16.2-2 24.3-.5 8.4-.1 16.7-1.1 25-.6 4.9-2 9.8-3.6 14.4-2 5.5-5.4 11.3-5.8 17.3-.3 5.1 1.1 10 2.1 15 .8 4.2 1.3 8.7 1.6 13 1.1 12.8 1.4 25.9 .1 38.7-1.1 10.6-4.7 20.9-6.9 31.3-1.7 7.9-2.3 16-2.7 24-.6 11.3-2.1 22.7-1.3 34 .4 6.8 3.9 12.8 4.8 19.5 .6 5.3-.4 10.6-.2 15.8 .1 1.6 .4 3.1 .3 4.7 0 3.3-.8 6.7-.9 10-.1 1.8 .4 3.6 .1 5.3-.2 1.4-1.1 3.8-2 4.8-.9 1-2.5 1.6-3.7 2.1-9 4.3-18.4 2.7-28 3.3-6 .4-12.3 .6-18.3-.9-.9-.2-1.6-.7-2.5-.9-1.2-.3-2.4 0-3.5-.6-.4-.3-.6-.8-1-1-.3-1.6-.8-3-.3-4.8 1.9-7.7 16.2-11.8 18.9-21.3 .7-2.6-.7-3.9-1.4-6.3-.5-1.6-.7-3.4-.7-5 0-4 1.7-7.8 2.2-11.7 .7-5 .3-10.3-.3-15.3-.9-8.3-4.1-16.2-5.8-24.4-2.7-12.7-4.9-25.5-7.2-38.3-2-10.6-4.5-21.2-5.2-32-.4-5.7-.4-11.3-.7-17-.1-2.3 .2-4.4 .3-6.7 .3-4.8 .5-9.5 1.1-14.3 .5-3.5 1.3-7 1.8-10.5 .5-3.7 .7-7.5 1.2-11.2 1-6.4 2.5-12.8 2.9-19.3 .2-3.1-.1-6.2 0-9.3 .3-5.4 .3-11-.4-16.4-.6-5.5-2.4-10.6-3.7-16-1.3-5.5-1.8-11.1-3-16.6-1.5-6.9-3.8-13.6-5.5-20.4-1.5-6.4-2.5-12.9-3.8-19.3-1.9-8.4-4.4-16.7-5.7-25.2-.9-5.4-1-11-1.6-16.5-.7-7.3-1.5-14.6-1.9-22-.4-5.7 0-11.6 0-17.3 0-4.2-.3-8.5 0-12.7 .2-4.6 .4-9.3 .7-14 .6-10.5 2.9-21.2 4.6-31.6 1-6.8 1.3-13.6 2.4-20.4 .6-3.3 1.1-6.7 1.8-10 .7-3.1 1.9-6.3 2.3-9.5 .6-4.6 .5-9.2 1.3-13.8 1.3-7.5 4.5-14.7 5.5-22.3 .5-4.3-1.1-8.4-1.8-12.6-.5-3-.7-6.1-.5-9.1 .6-9.8 4.5-18.9 5-28.7 .4-7.4-1.1-14.7-2.6-22-1.4-6.8-2.8-13.7-4.1-20.6-1.2-6.2-2-12.5-2.9-18.7-.6-3.7-.8-7.5-1.9-11.2-.1 .3-.3 .3-.5 .5-.8 1.4-.8 5.6-1.1 7.4-1.1 7.4-1.8 14.9-3.1 22.3-1 6.2-3.8 12.1-4.4 18.3-.4 4.2 .9 8.5 .9 12.7 .1 4.1-.6 8.3-.9 12.3-.6 6.1-.9 12.3-2.1 18.4-1.7 9-3.8 18.1-6.5 27-3.4 10.9-7.4 21.7-10.8 32.6-2.3 7.7-4.1 15.6-5.9 23.4-1 4.4-2 8.8-2.9 13.3-.7 3.4-1.7 6.9-1.8 10.3-.2 3.9 1.6 7.1 2.7 10.7 1.2 3.9 2 7.9 2.2 12 .3 4.3 .4 9.1-.4 13.3-.3 2.3-1.2 4.4-1.2 6.7 0 2.5 .7 4.9 1.2 7.3 .4 2.1 1 4.3 1.1 6.4 0 1.5-.4 3.1-.3 4.6 .1 3 1 6.3-.7 9-.8 1.2-1.4 1.2-2.5 1.8-.9-.5-1.5-.4-2.3-1.3-1.1-1.2-.8-3-1-4.5-.4-2.1-2.3-11.2-4-12.3-.2-.1-.6 .1-.7-.1-1.1 3.7-.9 7.3-1.2 11.1-.2 2.2-.8 4.3-1.1 6.5-.3 1.5-.2 3.3-1 4.7-.8 1.2-2.3 2.3-3.7 2.6-1.4 .2-2.1-.4-3.3-.8-2.4-4.5-.5-5-.9-9.7-.3-3.5-.6-7.1-1.5-10.5 0 .2-.3 .1-.5 .2-.2 .3-3.2 13.7-3.5 15-.6 3.8-.6 11.6-5.6 13-.8 .2-1.3-.2-2-.2-1.1-.9-1.8-1-2.3-2.5-1.4-3.4 .4-8.7 .7-12.3 .2-2.7-.1-5.3 .2-8 .2-1.5 1.4-5.8 .8-7-.2-.4-.9-.5-1.1-1-.1 .1-.9 .4-1.1 .7-1.1 1.1-1.8 4.8-2.4 6.3-1.3 3.4-3.3 6.4-4.7 9.7-.8 1.7-1.1 3.7-2.1 5.3-.8 1.2-2.4 3.3-3.7 4-1.1 .5-1.6 .1-2.7 .2-.7-.6-1.3-.6-1.9-1.5-1.8-3.1 .9-10 1.8-13.4 .8-3.3 1.4-6.7 2.3-10 .7-2.8 1.8-5.7 2.2-8.6 .6-3.4 .6-6.9 .9-10.4 0-1.2 .6-2.8 .2-4-.2-.3-.7-.5-.8-.9-1.3 1.3-2.9 2.7-3.7 4.5-.4 1.1-.5 2.3-.8 3.4-.9 3.4-3.3 9.4-7.2 10.1-.9 .2-1.4-.3-2.3-.5-.7-.9-1.5-1.1-1.8-2.2-.7-1.9 .8-4.2 1.1-6 .6-2.9 .1-6.1 .7-9 .4-1.9 1.4-3.7 2.3-5.3 3.4-6 6.1-12.3 10-18 3.5-5 8.2-8.6 10.6-14.4 1.4-3.6 1.5-7.3 2.2-11 1.1-5.1 2.7-10.1 3.7-15.3 1.9-9.9 3.6-20.3 3.6-30.4 0-3.2-.5-6.5-.9-9.6-.7-6.5-1.2-12.9-1.6-19.4-.5-7.8 .5-17.2 1.4-25 .7-6.4 2.1-11.5 3.6-17.6 1-4.2 1.6-8.4 3.1-12.5 2.2-6.2 5.1-12.2 6.9-18.5 3.5-12.9 4.2-26.5 6-39.7 1-7.6 3.1-15 4.2-22.7 1.5-10.5-.2-21.1-1.3-31.6-.2-2.4-.6-4.9-.6-7.4 0-3.8 .8-7.8 1.4-11.6 1.7-9.5 4-18.9 8.7-27.4 3.7-6.5 9-12 16-15 2.1-.9 4.5-1.3 6.7-2.1 4.6-1.9 9-3.9 13.7-5.4 2.7-.8 5.6-1.3 8.3-2.3 2.9-1.1 5.6-2.8 8.3-4.1 5.2-2.4 10.5-4.6 15.7-7 7.7-3.3 22.1-8.9 25.2-17.4 1.3-3.3 .8-14.1 .6-18-.3-4.3-1.9-7.3-3-11.3-.6-2.4-1-4.8-1.8-7.1-.4 0-.6-.3-1-.4-1.8-.1-3.4 .3-5.2-.5-4.7-2.4-6-12.2-7.6-16.7-.6-1.6-1.6-3.1-1.9-4.7-.5-2.3 0-6.8 2-8.4 2.1-1.6 3.3 .1 5.4 .2 .4 0 .8-.4 1.2-.4-.7-4.4-2.3-8.9-2.4-13.4-.1-4.9 1.2-9.9 2.7-14.6 3.7-12.2 12.8-20.7 24.1-26 4.9-2.2 10.3-4.2 15.7-4.5 12.6-.7 27.2 4.2 36.4 13.1 8.3 8.1 13.5 20 13.4 31.7 0 4.6-1.6 9.2-2.4 13.7z","r":{"upper-chest":"M184 204.8c-3.5 1.7-7.1 2.3-10.8 3.3-4.7 1.2-9.4 2.5-14 4-4 1.3-7.8 3.3-11.7 4.9-7.4 3.2-14.8 6.2-22 9.6-4.2 2-8.7 3.8-12.7 6.2-1.3 .8-2.1 2.2-3.3 3-.9 .7-2.3 1-3.3 1.7-2 1.4-5.7 6.5-7.6 7-.5 .1-1-.1-1.4 0-.7-3.8 .1-5.6 .7-9.3 .2-1.1 .1-2.3 .5-3.4 1.2-2.8 5.5-6.3 7.7-8.3 4.9-4.4 9.7-8.8 15.3-12.3 4.8-3 10-5.2 15.1-7.6 2.3-1 4.7-2.1 6.8-3.4 1.5-.9 3.3-3.2 4.9-3.5 1.7-.5 10 2.1 12.6 2.3 8.6 .8 17.9-2.9 23.2 5.8z","mid-chest":"M184.2 205.1c4.6 3.4 6.6 8.1 8.6 13.4 .7 1.7 1.6 3.5 1.8 5.3 .2 1.8-.6 3.6-.4 5.4 .3 2.5 2.4 4.4 2.7 7 .4 2.7-1.3 5-1.4 7.6 0 2.6 1.5 5.1 1.7 7.7 .2 2-.3 4-.2 6 .2 1.8 .7 3.5 .7 5.3 .1 3.5-.9 6.7-1.5 10-.4 2.7-.4 5.5-1.3 8-.5 1.6-1.4 2.9-2.4 4.2-1.6 2-3.7 2.9-5.6 4.5-1.1 1-2 2.3-3.1 3.3-3.4 3.5-7.6 6.8-12 9-2.4 1.2-11.2 3.5-12.4 5-.2 .4-.2 1-.4 1.4 1.6 2.1 3.9 3.6 5.8 5.6-4.1 4.7-10.3 7.7-16.3 8.8-8.5-6.6-15-19.8-20.3-29.1-.4-.8-1.4-1.8-1.7-2.6-.7-1.9-.7-4.6-1-6.6-.7-4.6-1.5-9.3-2.7-13.7-.5-2.1-1.1-4.2-2.1-6.1-.5-1-1.5-1.9-1.8-3-.5-1.8 .5-3.6 .2-5.3-.8-4-5.4-6.7-6.9-10.4-1.3-3.2 .4-4.8-.2-7-.3-1.3-2.2-1.8-2.5-3 0-.1 .4-.2 .3-.4 5.1-4.9 13.6-7.8 20-10.8 6-2.7 12-5.1 18-7.7 3.8-1.6 7.5-3.5 11.4-4.8 8.2-2.8 16.9-4.1 25-7z","front-deltoid":"M147.5 196.1c-.1 .2 .1 .5 0 .7-.8 2.8-20.8 11.3-24.3 13.3-7.4 4.2-14.5 10.3-20.4 16.4-1.6 1.6-2.9 4.2-4.6 5.6-1.3 1-2.9 1.4-4 2.6-2.1 2.3-5.7 14.6-5.9 17.8-.1 1 .4 2.3 .2 3.2-.6 3-3.8 6.3-5.8 8.5-2.2-6.6-.8-14.8-.5-21.7 .9-17.2 3.3-35.3 19.3-45 1.3-.8 2.9-2.1 4.3-2.7 1.1-.4 2.3-.2 3.4-.6 1.8-.7 3.1-2.3 5-2.9 4.5-1.6 10.4-.6 15 .1 6.9 .9 12.8-.8 18.3 4.7z","side-deltoid":"M105.8 194.8c-3.9 2.7-8.3 4.9-11.6 8.3-9 9.3-11.1 23.8-11.8 36.1-.4 6.3-.8 12.7-.7 19 0 2.1 .8 4.6 .7 6.6-.2 2.5-1.8 4.5-3.2 6.4-1.7-2-2.8-4.2-4.4-6.3-.4-.5-1.2-1.2-1.5-1.7-.7-1.4-.9-3.2-1.4-4.7-3.3-9.9-5.4-20.2-3.2-30.7 1.4-6.5 4.3-12.3 7.8-18 5.9-9.7 16.8-21.9 29.3-15z","rear-deltoid":"M73.1 263.2c1 1 5.9 7.2 6.1 8.3 .5 2.7-1.8 5.6-3.4 7.3-.5-.4-1.8-1-2.1-1.6-1.6-2.7-1.3-11-.6-14z","upper-trapezius":"M174.8 159.8c.1 .2 .5 .2 .6 .4 1.1 1.6 .4 7.6-.4 9.3-.6 1.2-1.7 2.1-2.5 3.2-2.2 3.3-3.7 7-6.3 10-1.3 1.6-3 2.7-4.4 4.1-1.1 1.2-1.5 2-3 2.5-3.3 1.1-9.8-1.8-12.6-3.5 .1-.1 .1-.4 .2-.6 .9-1.6 9-5.7 11-7 4.1-2.8 8.6-5.9 11.8-9.7 2.2-2.6 3.7-5.8 5.6-8.7z","latissimus-dorsi":"M109.5 258.8c.1 .2 .4 0 .5 0 .7 .4 3.6 5.1 5.1 6.4 .8 .6 1.5 .6 2.1 1.4 1.7 2.6 .3 9.5 .1 12.6-.1 3.1 .6 6.2 .5 9.3 0 2-.8 3.7-1 5.7-.5 3.5 .1 9.1 .7 12.6 .4 2.2 1.4 4.2 1.7 6.3 .3 2.3-.1 4.5 .3 6.7 1.2 7 3.9 9.7 1.7 17.2-3.4-5.3-4.5-11.8-6.3-17.8-1.6-5.7-2.8-11.4-4.4-17-.5-1.7-1.4-3.3-1.8-5-.4-1.8-.2-3.6-.6-5.4-.4-1.6-1.3-3-1.7-4.6-.7-3.4 .3-7.3 .6-10.7 .3-3.1-.1-14 .8-16 .4-.8 1.1-1.1 1.7-1.7z","teres-major":"M112 251.8c.1 .1 1.2 .3 1.3 .4 .5 .2 4.9 5.9 5.2 6.6 .3 .8 .5 1.8 .4 2.7-.2 1.4-1.5 3.2-2.1 4.6-2.9-1.7-4-3.6-5.9-6.3-.3-.3-1-.9-1.1-1.3-.4-2.2 1.3-4.9 2.2-6.7z","biceps-long-head":"M97.5 249.4c1.1 5.9-1.1 11.7-2.5 17.4-1.7 7-3.4 14-4.9 21-2.3 10.1-4 20.2-6.3 30.3-1 4.6-2.7 9.1-3.6 13.7-.3 1.5 0 3.3-.4 4.7-.2 .7-.9 1.6-1.2 2.3-1 2.7-1.4 5.8-1.8 8.6-.2 2.2-.7 5 1 6.7 .4 .3 1.8 .7 2 1 .6 1 0 2.4-.1 3.4 0 0-.5 1.3-.5 1.3-.3 .2-5.7-.9-6.5-1-1-3.5-1.2-7-1.7-10.6-1.2-7.9-2.5-16-2.6-24-.1-6.9 1-13.9 1.8-20.7 .4-3 0-6.4 .7-9.3 .9-3.4 3.1-6.6 4.2-10 .5-1.7 .3-3.8 .9-5.4 .5-1.2 1.8-2.3 2.4-3.6 .4-1.3 .3-2.9 .8-4 .3-.6 1.3-1.3 1.6-2 .9-1.4 .9-3.3 1.7-4.7 .9-1.8 2.9-3.3 4-5.1 .7-1.1 1.2-2.6 1.9-3.6 .5-.6 1.2-.7 1.8-1.2 1.6-1.4 2.6-3.9 4.5-4.8 1.1-.4 1.7-.2 2.8-.4z","biceps-short-head":"M104.2 246.3c.2 .5 1 .3 1.3 .8 .5 .7 .1 3.1 .2 4.1 .4 3 1.9 6.6 2.1 9.3 .1 1-.3 2.3-.4 3.3-.1 2.9 .1 5.8-.1 8.7-.2 3.3-.8 6.7-.9 10-.1 1.8 .2 3.6 0 5.3-.2 1-.7 2-.9 3-1.1 4.9-1.9 9.8-2.8 14.7-.6 3.2-.4 6.9-1.5 10-.6 1.9-1.9 3.5-2.7 5.3-.8 2-1 4.1-1.8 6-.6 1.4-1.7 2.7-2.5 4-1.9 2.9-3.3 6-5.7 8.6-.2-.1-.4 .2-.7 .1-.7-.1-1.6-1.1-2.2-1.3-2-.8-3.9-1.1-5.8-2 .1-6.6 3-12.9 4.3-19.4 3.4-16.8 6.9-33.6 11-50.3 1-4.2 2.4-8.4 2.8-12.7 .1-1.4-.4-3.3-.1-4.6 .8-2.9 4.1-3 6.4-2.9z","brachialis":"M70.5 295.8c.6 9.5-2.3 19.1-2.1 28.7 .2 8.2 1.6 16.5 2.8 24.7 .1 .9 1.4 9.9 1.4 10-.1 .2-.4 .3-.4 .5-.7 .3-.8 .9-1.7 1-.8 .1-1.8-.5-2.7-.6-.4 0-.9 .4-1.3 .1-2.1-1.4-2.7-12.3-3.2-15-.2-1-.6-1.8-.7-2.7 0-.8 .4-1.8 .5-2.7 .3-2.2 .4-4.4 .6-6.6 .9-9.6 1.9-19.3 4.2-28.7 .7-2.9 1.8-5.8 2.6-8.7zM96.8 327.7c1.2 9.4-2.7 17.5-5.8 26.1-.4 1.2-.6 3-1.1 4-.2 .4-1.1 1-1.4 1.3-2.6 2.9-1.6 3.5-5.7 5-1.6-1-3.7-1.8-3.6-4.2 0-.6 .6-1.4 .7-2.1 .1-.7-.1-2 .1-2.6 .4-1.1 2.7-4.1 3.4-5.4 1.4-2.5 2.9-5 4-7.6 .3-.8 .4-1.9 .8-2.5 .5-.9 1.6-1.6 2.2-2.5 1.2-1.7 4.6-9 5.9-9.7 .2-.1 .4 .3 .5 .2z","coracobrachialis":"M105.6 247.2c2.4 .2 6.8 1.3 6.4 4.6-.1 1-1.3 2.4-1.6 3.4-1 3 .2 2.7-2.6 5-1.4-4.2-2.4-8.6-2.2-13z","triceps-long-head":"M106.4 287.8c1.4 2.9 2.7 6.4 2.3 9.7-.2 1.5-1 3.1-1.3 4.7-1.2 6.9-1.7 13.5-4.8 20-.5-2.1-1.4-4.5-1.4-6.7 0-5 1.9-11.7 2.9-16.7 .7-3.7 1.1-7.4 2.3-11z","triceps-lateral-head":"M73.8 277.3c.4 .3 1.8 1.1 2 1.5 1.4 2.9-3.6 12.6-4.9 15.4-.3-1.6-.6-3.1-.5-4.7 0-1.6 1.5-12 2.9-12.3 .2-.1 .4 .2 .5 .1z","triceps-medial-head":"M101.2 315.8c.4 2.2 1.2 4.5 1.2 6.7 0 3.3-1.2 6.8-1.7 10-.7 5.6-1.1 11.1-2.4 16.7-.6 2.1-2.3 9-4.2 10-.8 .4-1.2 0-1.9 .1-.6-.3-2-.8-2.3-1.5-.5-1.2 2.6-7.8 3.1-9.3 1.4-3.9 3.2-7.9 3.8-12 .6-3.6-.2-6.1-.1-9.3 .2-4 2.6-8 4.5-11.4z","brachioradialis":"M62.3 343.2c0 .2 .4 .1 .5 .3 1.2 1.5 1.4 10.1 2 12.6 .4 1.4 1.4 2.7 1.7 4.1 .2 1-.1 2.3 .1 3.3 .3 2.7 1 5.3 1.2 8 .2 2.2 0 4.5 .2 6.7 .1 .7 .5 1.9 .5 2.6-.1 1.5-.9 3.2-1.2 4.7-1.3 8-3.1 14.5-5.3 22.3-.6 2.4-.9 5.1-1.7 7.4-.6 1.8-1.8 3.5-2.6 5.3-1.3 2.8-2.5 5.7-3.5 8.7-2.2 6.4-1.5 13.8-4.4 19.9-2.4-.6-4.3-1.2-6.4-2.3-1.2-9.2-.5-18.7 0-28 .6-12.4 .8-25.1 3.5-37.3 1-4.6 2.6-8.9 4.1-13.3 2.8-8.6 5.4-18 11.3-25z","wrist-flexors":"M93.8 368.5c.8 .7 1.4 .7 2 1.6 1.2 1.9 1 16.2 1.2 19.4 .9 16.3-5.9 36.3-11.1 51.7-2.2 6.8-4.1 13.6-8.1 19.7-.5 .1-.8 .6-1.3 .7-.9 .2-1.8-.7-2.7-.4-2.2 .7-3.5 4.7-4.6 6.5-.2-.2-.5 .4-.7 .3-.9-.2-.1-2.6-1.3-2.9-.5-.1-.7 .7-1 1-3 2.6-4.3 .7-7.4 1.2-.8 .1-1.2 .6-2 .8-1.6 3-2.9 6.7-3.7 10.1-.5 1.9-.3 4.9-1.5 6.6-.2 .4-.8 .6-1.1 1-.2-.2-.5-.2-.7-.3-1.3-1-2.1-3.4-2.4-5-.6-2.9 .3-5.8 .7-8.7 .7-5.7 1.2-11.5 1.9-17.3 .2-1.7-.3-3.8-.1-5.3 .2-1.4 1.1-2.9 1.4-4.4 .6-3.1 .7-6.2 1.3-9.3 1.2-6.4 4.1-14.8 7.7-20.3 1-1.6 2.4-2.9 3.5-4.3 4-5.3 7.9-10.6 11-16.4 1.8-3.3 8.4-18.6 10.8-20 1.2-.7 2.4-.3 3.7-1.3 1.3-1.2 1.5-3.5 3.1-4.4 .5-.2 1-.1 1.4-.3z","pronators":"M81.8 368.5c2.9 1.8 3.1 2.1 4.1 5.3-4.5 6.3-7.2 13.6-10.9 20.4-3.9 7.1-8.7 14.2-14.2 20.3 .6-7.4 3.9-14.7 5.5-22 .6-3 .5-8.8 2.1-11.3 .5-.8 1.4-1.1 2-1.7 2.8-2.5 6.4-8.3 9.1-10.1 .8-.5 1.6-.6 2.3-.9z","upper-abs":"M194.8 303.1c.3 .6 .7 1 .9 1.7 .5 1.7 .3 3.7 .3 5.4 .3 5.8 .2 11.5 0 17.3 0 2.4 .4 5-.1 7.3-.2 .7-.5 1.2-.7 1.8-.5 .2-.8 .7-1.3 .9-2.5 1.1-6 .4-8.7 1-4 .7-8.2 1.9-12 3.2-3.1 1-5.6 3.1-8.4 4.8-2.6 1.6-5.5 2.9-8.3 4.2-3.2-6-2.3-13.3-1.8-19.9 7.2-3.6 15.1-3.8 14.1-13.9-.4-.5-.5-1-1-1.5-.8-.7-1.8-.8-2.6-1.3-.7-.5-5.7-4.7-6-5.3-.2-.4 0-.9-.2-1.3 2.1-1.6 4.4-3 7.2-3.4 3.2-.6 6.7-.4 10-.6 2.9-.2 5.7-1 8.6-1.2 1.4-.1 2.7 .2 4 .2 1.5 0 3.2-.5 4.7-.1 .5 .2 .9 .5 1.3 .7zM194.8 344.9c.5 1 .9 1.7 1.1 2.9 .5 2.8-.1 5.9-.2 8.7-.1 3.8 .7 9.1-.1 12.7-.3 .9-.7 1.4-1.1 2.3-4.2 1.7-8.5 .4-13 2.4-7.3 3.3-13.4 9.8-21.3 11.4-3.2-8-5.3-20.1-3.3-28.5 1.8-.6 3.9-1.2 5.6-2.2 3.3-2 6.1-4.7 9.6-6.4 3.8-1.9 7.6-2.7 11.7-3.5 4.6-.9 6.8-2.4 11 .2zM194.5 379.3c.2 .7 .6 1.2 .7 1.9 .4 1.9 .5 22.2 0 23.8-.3 .8-.7 1.3-1 2.1-.5 .1-.9 .5-1.4 .7-1.4 .6-3.1 .3-4.6 .3-3.3 .1-6.8 .1-10 .6-5.2 .7-9.7 3.1-15.4 3.6-2.9-5.7-4.3-15.5-3.1-21.8 1.8 0 4 .2 5.8-.5 1.8-.7 2.8-2.2 4.3-3.1 1.3-.9 2.7-1.3 4-2.1 5.4-3.1 13.1-9.9 19.7-6.3 .4 .2 .6 .6 1 .8z","lower-abs":"M194.4 414.5c2.2 6.3 1.4 16.7 1.7 23.7 .4 10.6 1.1 21.3 1.6 32 .3 5.8 1.5 12.6-.2 18.1-.5 .2-.8 .6-1.3 .8-3.9 1.6-10 .9-13.7-.8-1.1-.5-2.1-1.3-3.2-1.8-1.4-.6-2.3-.8-3.5-1.8-2.3-2.1-4.2-7.9-5.5-10.9-6.4-14.4-14.8-40.6-8.5-56 6.5-.5 12.5-3.4 19-4.2 2.1-.3 4.3 0 6.4 0 1.8 .1 4.2-.5 6 .1 .4 .2 .7 .6 1.2 .8z","obliques":"M126.7 291.2c4.4 6.7 7.9 14 12.5 20.6 2 2.9 4.3 5.9 6.6 8.5 .7 .8 1.8 1.4 2.4 2.2 .5 .8 .7 1.8 1.1 2.7 1.3 2.4 3.1 4 5.3 5.6-.2 5.2-.8 10.3 .2 15.4 .3 1.6 1.3 3.1 1.6 4.6 .1 .3-.1 .5-.1 .7-.2 1.7 .6 3.1 .6 4.7 0 1.3-.6 2.6-.7 4-.3 4.2 .2 9.1 .8 13.3 .4 3.1 1.3 6.2 2.2 9.3 .2 .8 .8 1.8 .8 2.7 .1 .7-.5 1.6-.5 2.3-.1 1 .3 1.8 .2 2.7 0 .6-.4 1.4-.5 2-.2 2.1 .1 4.6 .3 6.7 .4 3.3 .9 6.8 1.9 10 .2 .8 1 2 1.1 2.9 .1 .9-.5 1.8-.6 2.7-.1 .8 .2 2 0 2.7-.1 .6-.7 1.4-.9 2-.7 1.9-1 4-1.2 6-.8 8.1 .6 16.7 2.2 24.7 2.3 10.7 6.7 21.3 11.7 31 .9 1.7 2.4 3.1 3.1 4.5 .4 .8 .5 2 .8 2.8 .7 1.7 1.8 3.3 2.5 5 .1 .3 .4 1 .4 1.3 0 .5-.3 .9-.3 1.4-.3 .1-.5 .5-.9 .6-1.5 .6-3.2 .1-4.8 .5-1.2 .3-2.2 1.1-3.3 1.1-2.8-.1-8.9-6.7-10.8-8.6-1.9-1.8-3.9-3.5-5.6-5.6-2.6-3.2-4.6-6.8-7.3-10-2.4-2.8-4.8-5.6-7.3-8.2-.8-.7-1.7-1.4-2.4-2.2-.9-1.1-1.4-2.5-2.3-3.7-.7-.9-1.8-1.7-2.4-2.6-.9-1.5-2.7-6-3-7.7-.2-1.3 .3-2.6-.1-4-.5-2-1.9-3.6-2.8-5.5-2-4-1.5-8.2-.6-12.5 1.7-7.8 6.5-14.3 6.4-22.6-.2-11.8-5.2-22.7-7.4-34-1-5.6-1.4-11.1-2.3-16.7-.7-4.4-1.3-8.9-1.7-13.3-.2-1.3-.6-2.8-.5-4 .2-2.3 1.3-4.3 1.1-6.7-.4-4.6-3-9.9-1.9-14.7 .5-2.3 2.3-3.8 2.4-6.3 .4-6.3-3.8-14.4 3.5-18.3 .1-.1 .4 .1 .5 0z","serratus-anterior":"M118.8 261.8c5.4 7.3 6.4 19.8 7.6 28.7-1.1 1.3-3 2.8-3.9 4.3-2.1 4.1 .7 10.8 .2 15.4-.2 1.9-1.6 2.9-2.2 4.6-.7 2.2-.1 5.1-.1 7.4-1.3-3.1-.7-6.1-1.3-9.4-.3-1.8-1-3.5-1.4-5.3-.9-3.7-1.1-8.2-1-12 0-2.6 1.1-5 1.1-7.7 0-2.2-.6-4.4-.5-6.6 0-3.6 .7-7.2 .6-10.7 0-1.6-.9-3.2-.8-4.7 .1-1.4 1.1-2.8 1.7-4z","sternocleidomastoid":"M174.4 141.8c.8 .4 1.6 .5 2.4 1 .7 .4 8.8 7.2 9 7.6 .4 .8 .4 3.6 .7 4.8 1.6 7 3.5 13.9 5.1 21 1.2 5.2 2.9 11 2 16.3-2.8 .7-5.3 .4-8.1 .7-1.7 .1-3.2 .8-4.9 1-1.7 .1-7.4-.3-8.8-1.2-.4-.3-.5-.9-.9-1.2-.2-4.8 1.8-5.8 2.8-10.3 .7-2.7 1.3-5.8 1.3-8.7 0-.8-.3-1.8-.2-2.6 .1-1.4 .8-2.7 1-4 .3-2.4-.5-4.4-.6-6.7-.1-1.9 .5-4 .4-6-.2-4-1.4-7.7-1.2-11.7z","deep-neck":"M185.9 150.5c4.1 .2 8.6 1.3 12.3 2.9-.3 6.1-.4 12.3-.4 18.4 0 5.2 .7 10.2 0 15.3-.2 2.1 .5 6.3-.3 8-.2 .5-.8 .7-1 1.2-.8-1-2.3-2.3-2.7-3.6-.2-1 .2-2.2 .2-3.2-.1-2.6-.7-5.4-1.2-8-1.1-5.7-2.4-11.4-3.9-17-1.2-4.6-2.8-9.2-3-14zM174.4 170.5c.1 .2 .4 .2 .5 .3 1.5 3-2.2 14.1-3.7 17-4.6-1.6-6.1 .7-10.7 1.1 .3-.4 .4-1 .7-1.4 1.6-2.2 4.3-3.8 6-6 2.6-3.6 4.2-7.8 7.2-11z","tensor-fasciae-latae":"M127.8 449.1c.6 .4 1.5 .4 2 .9 1 .8 3 5.9 3.2 7.2 .3 1.7-.1 3.5 0 5.3 .3 3.1 1.2 6.2 1.5 9.3 .9 7.6 2.3 15.1 1.8 22.7-.2 3-1.2 5.7-1.6 8.7-.2 1 0 2.3-.3 3.3-.4 1.4-1.5 2.9-2 4.3-3.2 9-6.2 17.4-11.5 25.4-3.2-5.7-2.6-8.6-3.7-14.6-1.2-6.5-3.2-12.8-3.4-19.4-.2-9.3 4.2-24.9 7-33.8 1.6-4.9 3.6-9.6 4.8-14.6 .3-1 .5-4 1.5-4.6 .2-.2 .6 .1 .7-.1z","iliopsoas":"M138 464.2c5 4.2 9.6 9.7 13.5 15 1.3 1.8 2.3 3.8 3.7 5.4 4.4 5.4 10.4 10.9 16.4 14.2-.1 1.3 .2 3.6-.3 4.7-.5 1-4 3.9-5.1 5.4-4.2 5.9-7 12.9-11.4 18.6-.1-.1-.4 .1-.5 0-1.5-.9-5-15.4-5.6-18-2-7.4-3.7-14.9-5.7-22.3-2.1-7.5-4.9-15.3-5-23z","sartorius":"M138.4 521.5c.3 .1 .5-.1 .8-.1 2.6 .6 7.3 5.4 8.6 7.7 .7 1.1 1.2 3 2.4 3.8 1.4 1 3.8 .4 4.5 .9 .2 .2 .2 .6 .5 .7 1.7 3.9 2.7 7.9 3.9 12 2 7.1 4 14.3 6.2 21.3 3 9.6 7 18.7 9.7 28.4 1.9 6.8 2.6 13.8 4.3 20.6 .6 2.2 1.7 4.2 2.2 6.4 .7 3.4 .6 7.1 1.1 10.6 .9 6.6 1.3 13.1 2.1 19.7 .4 3.3 1.1 6.6 1.4 10 .6 5.3 1 10.7 1.9 16 .7 3.9 .6 7.4 .7 11.3 .1 8.3-.2 16.5-1 24.7-.4 3.4 .2 10.3-3.9 11.6-.7 .2-1.3 .1-2 .2-.2-.4-.7-.5-1-.8-.5-.8-1.2-3.1-1.2-4 .1-1.1 1-2.5 1.2-3.7 .5-3.2 .2-6.7 .2-10 0-4.3-.5-8.3-1-12.6-.8-7.9-1.6-15.6-3.3-23.4-1.1-5.1-1.9-10.3-3.1-15.3-.6-2.4-1.5-4.6-2.2-7-1.6-6-2.9-12-4.3-18-2.7-11-4.7-22.3-8.2-33-1.1-3.1-2.2-6.3-3.6-9.3-.6-1.4-1.6-2.7-2.1-4-.5-1.4-.5-3.2-.8-4.7-.9-3.4-1.9-6.8-2.9-10.2-2.5-8.9-4.7-17.8-7-26.8-1.8-7.5-4.1-15.2-4.1-23z","rectus-femoris":"M134.3 506.8c0 .1 .8 .9 .9 .9 1.5 2.6 1.2 6.6 1.9 9.5 .4 1.3 1.1 2.6 1.3 4 .3 1.9 .1 4 .3 6 .6 4.2 1.7 8.5 2.7 12.6 2.2 9.4 4.5 18.7 7.1 28 1.3 4.6 4.7 13.6 4.7 18-.1 2.4-.8 4.9-.8 7.4-.2 5.1 .4 10.2 .2 15.3-.1 2.7-.5 5.3-.6 8-.3 9.3 .1 18.7 0 28-.1 3.6-.4 7.1-.3 10.7 .4 13.4 2 26.8 2.7 40.3 .2 5.3 .9 11.4-.6 16.4-4.6-1.3-5.4-4.1-10.1-1.1-1.9-4.2-2.3-8.7-3.1-13.3-1.8-9.7-3.1-19.8-5.6-29.3-2.4-8.8-4.5-17.6-7-26.4-1-3.5-2.4-6.8-3.5-10.3-2-7.1-3.5-14.7-4.8-22-1.5-8.2-2.1-16.4-2.8-24.7-.3-3-1-6.2-1-9.3-.2-6.8 2.1-13.8 2.9-20.5 .7-5 1.3-9.9 1.9-14.8 .1-1.3-.2-2.9 .2-4 .1-.6 .9-1.5 1.3-2 1.6-2.7 3.3-5.5 4.6-8.3 3-6.2 4.3-13.1 7.5-19.1z","vastus-lateralis":"M115.8 575.5c1.1 6.4 1.2 12.9 1.7 19.3 .5 5.8 1.5 11.7 2.7 17.4 1.3 6.3 2.5 12.9 4.3 19.1 1.1 3.8 2.6 7.4 3.7 11.1 2.5 9.2 5.1 18.5 7.3 27.8 1.2 5.1 1.9 10.4 3 15.6 1.4 6.9 2.1 13.9 3.6 20.7 .4 1.6 1.3 3.1 1.6 4.7 .2 1.4-.2 3.2-.2 4.6 .1 5.5 1.4 9.3-1.3 14.4-1.7 .1-3.8 .5-5.4-.8-1-.8-1.7-3.1-2.3-4.2-1.3-2.5-2.8-5-4-7.5-1.2-2.6-1.7-5.7-2.5-8.5-1.4-4.8-2.8-9.6-4.1-14.4-2.9-10.7-6-21.8-8-32.6-.4-2.2-.5-4.5-.8-6.7-.8-4.2-2-8.3-2.6-12.6-.6-4-.6-8-.9-12.1-.3-4-.8-8-1-12-.3-6.9 .4-13.8 1-20.6 .6-7.8 1.2-15.4 4.2-22.7z","vastus-medialis":"M153.1 586.8c.1 .2 .5 .2 .6 .4 4 3.8 9.5 29.1 11.1 35.6 4.5 19 10 37.8 13.4 56.9 .9 5.5 1.3 11 1.8 16.5 .6 5.1 2.3 20.3 .3 24.6-.9 2.1-1.9 1.7-3.5 3.2-1.3 1.3-2.1 3.1-3.3 4.5-2.7 3.2-6.4 5.6-10 7.3-1.1-.7-2.6-1.5-3.3-2.6-.5-1-.5-2.3-.9-3.4-.7-2.5-2-4.8-2.7-7.3-.7-2.4-.8-4.9-1.4-7.3-.3-1.1-1.1-2.3-1.1-3.4-.1-.9 .5-2.3 .5-3.3 .3-3.5 0-7.2-.1-10.7-.5-14-2.2-27.9-2.8-42-.1-4.1 .3-8.2 .3-12.3 .1-11.4-.1-22.7 .6-34 .4-7.6-1-15.2 .5-22.7z","main-adductors":"M171 503.8c6.2 1.5 12.3 4.9 18 7.7 .2 .5 .7 .8 .8 1.3 .4 1.1-.1 2.3 .3 3.4 1.1 3.2 3.6 3.1 3.5 8 0 3.3-2.9 9.9-3.7 13.6-2.2 9.5-3.8 19.1-5 28.7-1.5 11.2-2.3 22.4-2.9 33.7-.3 7.2 .5 14.7-.8 21.8-3.3-8.1-3.9-17.1-6.1-25.5-2.5-9.3-6.3-18.2-9.4-27.3-1.7-5.2-2.9-10.5-4.5-15.7-1.6-5.3-2.8-10.8-4.7-16-.5-1.3-1.5-2.7-1.9-4-.3-1.1-.4-4.2-.1-5.3 .3-1.2 1.7-2.5 2.3-3.6 4.2-7.2 7.9-15.2 14.2-20.8z","gracilis":"M193.4 526.2c.1 .2 .4 .1 .5 .3 1.6 2.5-.8 15.3-1.1 18.7-.8 7.5 0 15.1 .2 22.6 .4 12.6 1.4 25.1 1.5 37.7 .1 13.5-.7 27.8-1.3 41.3-.2 2.9-.1 5.8-.3 8.7-.3 4.7-1.1 9.3-1.7 14-.5 4.7-.6 9.4-2.4 13.9-1.7-7.2-1.9-14.6-2.9-21.9-.4-3.1-1.1-6.2-1.4-9.3-.3-3.8-.4-7.6-.8-11.4-.8-6-2.1-12.1-2.2-18.3-.1-3.1 .4-6.2 .4-9.3 .3-12.3 .7-24.5 1.9-36.7 1.5-16 3.8-35.4 9.6-50.3zM175.2 769.3c-.1 1.3 .2 3.2-.3 4.5-.5 1.5-1.9 2.9-2.7 4.4-2.2 4.6-3.8 9.6-6 14.3-.1-.5-.5-1-.5-1.7-.5-5.2 5.6-18.2 9.5-21.5z","calf-medial-head":"M175.1 774.5c1.5 3.9 1.4 7.9 2.1 12 3.4 18.7 6.3 39-1 57.2-1.4-7.5-2-14.9-4.6-22.2-1.3-3.5-3-6.8-4.2-10.3-.9-2.5-1.3-5.1-1.9-7.7-.2-.9-1-2.3-1-3.2 0-.5 1.3-6.7 1.5-7.5 .8-2.6 6.6-16.6 8.2-17.9 .2-.2 .7-.2 .9-.4z","soleus":"M164.5 800.3c1.2 3.6 1.7 7.3 2.9 10.9 1.2 3.6 3 7 4.3 10.6 2 5.6 2.8 10.9 3.6 16.7 .2 1.7 .8 3.5 .9 5.2 .1 4.5-1.9 9.2-2.8 13.5-1.9 9-2.8 18-6.4 26.6-2.2-6.6-1.5-13.7-2.3-20.6-.5-4.1-1.9-7.6-2.5-11.4-.5-3.7-.2-7.6-.2-11.3-.1-6-.3-12-.3-18 0-4.3-.4-17.4 1.4-20.7 .4-.7 1-1 1.4-1.5z","deep-calf":"M162.4 854.2c3.1 6.4 2.5 14 2.9 21 .2 3.1 1.3 6.1 1.5 9.2 .4 4.3-.3 9-.2 13.4 .1 3.8 1.5 20.3 .2 22.7 0 .2-.3 .2-.4 .3-2.5-9.2-3.7-19.2-4-29-.2-4.2 .1-8.4 0-12.6-.2-5.3-.2-10.6-.2-15.9 0-3.1-.2-6.1 .2-9.1z","tibialis-anterior":"M138.4 762.5c1.9 1 6.3 3.5 7.4 5.4 2 3.1 2.3 16.9 3.3 21.6 1.6 7.2 3.5 15.4 4 22.7 .3 3.7-.1 7.6-.1 11.3 0 8.7 0 17.3-.4 26-.3 8.3-.9 16.7-.6 25 .4 8.2 .2 16.5 .8 24.7 .1 2 1.4 8.8 .1 10.3-.3 .3-.8 .4-1.1 .8-.4-.1-.9 0-1.3-.1-1.7-.5-3.5-3.1-4-4.7-.6-1.8-.4-4.1-.8-6-1.5-8.2-3.2-16.4-4.4-24.7-1.2-7.8-3-15.5-4.4-23.3-.7-3.9-.9-8-1.4-11.9-.3-2.8-1-5.4-1.4-8.1-.5-3.9-.4-8-.5-12-.1-6.6-.2-13.1-.1-19.7 .1-12.5 .1-25.6 4.9-37.3z","toe-extensors":"M134.2 831.8c1.4 6.2 1.6 12.5 2.6 18.7 .6 4 1.7 8 2.5 12 1.5 8.4 2.6 16.9 4.1 25.3 .4 2.4 3.6 16.1 2.9 17.4-.5 .9-1.5 .9-2.3 1.3-1.3-.2-2.4 .2-3.3-1-.6-.7-2.2-14.7-2.4-16.7-1.4-10.3-3.1-20.6-4.2-31-.9-8.4-2.1-17.6 .1-26z","fibularis":"M131.2 769.6c.8 .2 2.3 .1 3 .8 1.9 1.9-.2 12.1-.3 15.1-.6 10-.6 20-.4 30 .1 5.2 .9 10.8 .5 16-.1 1.6-.5 3.1-.6 4.7-1.4 17.4 2.5 34.7 4.8 51.9 .6 4.7 1.3 9.4 1.9 14.1 .1 1 .6 2.3 .6 3.3-.1 .6-1.4 5.1-1.8 5.3-.1 .1-.4-.1-.5 0-3.9-10.1-5.3-23.5-7.2-34.3-1.7-9.8-3.1-19.5-4.5-29.3-1.2-8.7-2.4-17.3-2.7-26-.1-4.9 .5-9.8 .7-14.7 .2-9.2 1.3-18.7 3.3-27.7 .4-1.7 1-7.2 1.8-8.3 .4-.4 1-.5 1.4-.9z","iliotibial-band":"M123.5 444.7c1.2 1 3.5 2.2 3.7 4.1 0 .3-3 9.7-3.3 10.7-4.3 12.4-8.1 25-9.8 38-1.1 8.4 1.7 16.2 3.1 24.3 .4 2.5 .3 5 .8 7.4 .7 3.2 2.8 6.1 2.8 9.3 0 2.9-.9 5.8-1.2 8.7-.7 6.9-1.8 13.7-2.9 20.6-.3 2.4-.3 5-.9 7.4-.9 4-2.5 7.8-3.1 12-1.5 10.4-2.6 21.4-2.1 32 .3 6.6 1.2 13.3 1.4 20-1.5-7.1-1.2-14.2-1.6-21.4-1-14.4-.7-28.6 1.3-43 1.4-10.7 3.8-21.4 4.5-32.3 .3-4.6 .3-9.4-.3-14-.5-3.4-1.4-6.6-1.8-10-.9-8.2-1.1-16.5-1.7-24.7-.9-12 1.2-25.2 4.9-36.6 .7-2.3 3.3-10.5 4.9-11.8 .3-.3 .9-.3 1.3-.7zM112.7 645.2c1.6 5.8 2.1 11.4 3.2 17.3 2.4 11.7 5.6 23.4 8.7 35-5.3-11.3-7.5-23.4-9.6-35.7-1-5.5-2-11-2.3-16.6zM130.4 717.8c1.4 2.1 5.9 9.6 6.4 11.7 .1 .5-.2 1.4-.1 2 .1 1.8 .6 3.7 1.2 5.3 .5 1.3 1.4 2.3 1.9 3.5 .6 1.3 .8 2.6 1.4 3.9 .5 1.1 1.5 2.1 1.9 3.3 .5 1.6 .4 3.7 .6 5.3 .3 2.8 2.5 11.7 2.2 13.7 0 .4-.4 .7-.4 1-3.1-2.4-8.1-5.5-10-8.7-3.5-5.8-3.1-18.7-3.6-25.6-.4-5.1-.9-10.3-1.5-15.4z","hands":"M68 509.8c.2 2 .4 4.1 .8 6 .6 2.4 1.6 4.7 2.3 7 1.2 3.9 1.9 7.9 2.2 12 .2 3.8 .2 7.6-.2 11.4-.8 6.4-1.7 7.9-.4 14.6 .8 3.9 2.4 17.3 .3 20.4-.8 1.1-1.4 1.1-2.5 1.7-.6-.3-1.2-.2-1.8-.7-3-2.9-1.4-10.5-4.5-13.7-.3-.2-.8-.2-1-.5-.3 .4-.8 .5-1 .8-1.2 1.8-.8 4.7-.9 6.7-.3 3.9-.8 13.7-5.8 14.4-1 .2-1.6-.2-2.5-.4-.5-.6-1.1-.9-1.5-1.7-1.6-3.6 1.2-8.5-1.3-11.9-.3-.4-.8-.4-1-.7-1.7 2.6-2.5 5.5-3.1 8.6-.8 4.1-.6 11-5.3 13-.7 .3-1.3 .1-2 .2-1.1-.8-1.8-.8-2.6-2.2-1.9-3.3 0-8.8 .3-12.3 .2-2 .9-11.3 .5-12.7-.1-.3-.4-.6-.5-1-.4 .3-.9 .1-1.3 .3-1.2 .8-1.7 3.2-2.2 4.4-1.6 3.6-7.1 16.8-10.2 18.3-1.2 .7-1.8 .4-3.1 .4-.5-.6-1.1-.7-1.5-1.4-2.1-3.2 .4-8.7 1.2-12 1.9-7.8 4.5-15.9 5.3-24 .1-1.6 .9-6.7 0-8-.3-.4-.9-.4-1.2-.8-.7 .6-1.4 .9-2 1.7-2.5 3.4-3 13.7-9 13.8-.8 0-1.3-.5-2-.6-.6-.9-1.2-1.2-1.5-2.4-.2-.6 1.7-14.9 2.1-16 1.1-3.2 3.2-6 4.7-9 2.2-4.4 4.5-8.9 7.4-12.9 2-2.8 4.5-5.2 6.6-8 1.1-1.4 3.1-5.9 4.4-6.6 1-.5 2.7-.3 4-.5 10.1-1.1 20.8-.7 29.8 4.3z","feet":"M170.2 922.4c1.3 3 1.4 6.2 2.2 9.4 1 4.1 2.8 7.9 3.5 12 .9 5.2 .2 10.5 .1 15.7 0 3.1 .3 6.2 0 9.3-.3 4.1 0 11.9-1.8 15.3-2.3 4.1-8.7 5.6-13 6.3-5.3 .9-10.7 .5-16 .6-8.2 .1-15.3 .6-23.4-1.5-1-.2-2.3-.4-3.3-.9-.7-.4-1-.9-1.7-1.4-.3-1.2-.7-1.9-.6-3.2 .6-7.5 15-13 18.3-21.5 1.6-4-1.3-7.8-1.4-12-.1-4.5 1.7-8.9 2.2-13.3 .5-5-.5-9.8 .3-14.7 5.2-1.7 14-2.4 19.6-2.3 2.4 0 4.9 .5 7.3 .6 1.1 0 2.3-.3 3.3-.1 1.6 .3 3 1 4.4 1.7z","knees":"M149.2 729.8c2.9-.3 5.3 .9 8 2 1.4 .6 5.9 3 6.7 4.4 .3 .6 .4 1.9 .5 2.6 .7 6.3-4.2 10.1-9.6 12.4-1.5 .6-3 1-4.6 .7-4.1-.8-10.5-7.3-10.4-11.6 .1-1 .8-2.2 1.2-3.1 1.7-3.9 3.6-6.9 8.2-7.4z","head":"M200.2 28.5c.6 10.3 .1 20.9 .1 31.3 0 19.6 0 39.1 0 58.7 0 7.8 0 15.6 0 23.3 0 2.6 .7 6.2-.3 8.7-.3 1-.9 1.5-1.5 2.3-3.1-.5-6.4-1.5-9.7-2.1-.7-.1-2-.1-2.6-.3-3.2-1.2-6.1-5.2-8.8-7.2-.9-.6-2.2-1-2.9-1.6-.3-.2-.4-.7-.7-1-1.3-2.1-3.7-4.2-4.8-6.1-.7-1.2-.9-2.7-1.4-4-1.4-4.1-2.4-8.4-4.1-12.3-.5-.3-.8-.8-1.3-1-2.2-1.1-4.4-.6-6.4-2.5-3.7-3.5-4.4-9.6-5.9-14.2-.7-2.4-2-4.7-2.1-7.3-.1-2.3 .7-3.9 1.7-5.9 .6-.3 .9-.8 1.7-1.1 1-.4 2.3 0 3.3-.5 .4-.1 .6-.6 1-.8 .1-3.2-.8-6.1-1.2-9.4-.4-3.8 0-7.6 .8-11.3 3.5-17 14.4-28.5 30.7-34 4.8-1.7 9.4-3 14.4-1.7z"}},"b":{"o":"M243.9 86.2c.5 0 .8 .4 1.3 .4 1.8 0 3-1.7 5-.4 2.4 1.5 2.9 6.3 2.3 8.8-.3 1.4-1.2 2.7-1.7 4.1-1.6 4.5-3 14.7-7.8 17.1-1.7 .8-3.4 .4-5.2 .5-.3 .1-.6 .4-1 .4-.8 2.2-1.1 4.5-1.7 6.7-1.2 4.3-2.8 7.5-3.1 12-.2 3.9-.6 14.8 .7 18 3.5 8.5 17.4 13.7 25.1 17.1 5.2 2.4 10.4 4.5 15.5 6.9 2.9 1.4 5.6 3.1 8.5 4.2 2.7 1 5.6 1.5 8.4 2.3 4.7 1.5 9.1 3.5 13.6 5.4 2.2 .8 4.6 1.2 6.7 2.1 7.2 3 12.7 8.8 16.3 15.6 4.5 8.3 6.8 17.5 8.4 26.8 .7 3.8 1.6 8 1.5 12-.4 13.4-3.9 25.7-1.9 39.3 1.1 7.3 3.1 14.4 4.1 21.7 1.8 13.2 2.5 27 6.1 40 1.7 6.3 4.6 12.2 6.8 18.3 1.4 4.1 2.1 8.2 3.1 12.3 1.5 6.4 2.9 11.4 3.7 18 .9 7.8 1.9 17.2 1.4 25-.4 6.6-1.1 13.2-1.7 19.7-.3 3.1-.8 6.2-.8 9.3 0 9.4 1.6 18.8 3.1 28 1 6.1 3 12 4.2 18 1 5.1 1.3 9.8 4 14.4 2.2 3.8 5.7 6.8 8.4 10.3 .9 1.2 1.5 2.6 2.3 4 1 1.8 2.4 3.4 3.3 5.2 .8 1.6 1.4 3.3 2.2 4.8 1.5 3 3.8 5.7 4.7 9 .5 2 .3 4 .4 6 .1 2.1 1.9 8.5 1.6 9.7-.2 .7-.9 1.1-1.2 1.7-.8 .3-1.4 .9-2.3 1-3.9 .3-7-7-7.9-10.1-.2-1.1-.3-2.3-.7-3.3-.8-1.9-2.4-3.3-3.8-4.6-.1 .4-.6 .6-.7 .9-.5 1.3 .1 3.1 .2 4.4 .2 3.3 .3 6.7 .8 10 .5 2.9 1.5 5.8 2.3 8.6 .8 3.2 1.4 6.5 2.2 9.7 .8 3.4 3.9 11 1.6 14-.5 .6-1.2 .7-1.7 1.2-1-.1-1.5 .3-2.6-.2-1.3-.6-3-2.8-3.7-4-1.1-1.7-1.5-3.9-2.4-5.8-1.3-3-3.1-5.7-4.3-8.8-.6-1.7-1.4-5.5-2.5-6.7-.3-.4-.9-.4-1.2-.7-.2 .4-.8 .4-1 .8-.7 1.2 .5 5.5 .7 7 .3 2.8 0 5.5 .2 8.2 .3 3.4 2.4 10.4 .3 13.3-.8 1.2-1.6 1.2-2.8 1.7-.7-.2-1.3-.1-2-.5-1.2-.6-1.7-1.7-2.4-2.7-2-3.2-1.7-6.3-2.3-9.8-.2-1.3-3.3-14.7-3.5-15-.1-.1-.4 0-.5-.2-.6 2.4-.7 4.7-.9 7.2-.2 1.8-.7 3.5-.6 5.3 .1 1.8 .8 3.6 .4 5.4-.4 1.6-1.2 1.9-2.2 2.9-2.1 .1-3.9 .3-5.4-1.6-2.9-3.6-2.5-17.7-3.9-23-.3 .3-.8 .1-1.1 .4-2.7 2.6-3.2 15.3-5 16.8-.6 .5-1.3 .5-2 .9-1.1-.6-1.7-.6-2.5-1.8-1.8-2.8-.6-6.5-.6-9.6 0-1.5-.4-2.9-.3-4.4 .1-1.9 .6-4 1-6 .5-2.4 1.3-4.8 1.3-7.3 0-2.3-.9-4.4-1.3-6.7-.7-4.3-.6-9.2-.3-13.6 .2-3.9 .9-7.7 2-11.4 1.2-3.6 3.1-7 2.9-11-.2-3.4-1.1-6.8-1.8-10.2-.9-4.3-1.8-8.5-2.8-12.8-1.9-8-3.7-16.1-6.1-24-5-16.5-11.1-32.5-15.1-49.3-2.2-9.6-3.5-19.2-4.3-29-.3-3.8-.8-7.6-.9-11.3-.1-4.5 1.4-8.9 1-13.4-.6-6.2-3.4-12.1-4.5-18.2-1.7-10-2.5-20.2-4.3-30.1-.1 .2-.5 .2-.6 .3-.8 1.1-1.5 9.4-1.7 11.4-.9 5.6-1.7 11.3-2.7 17-2.4 13.6-7.6 30.3-6.9 44 .6 9.3 4.3 18 4.9 27.3 .3 3.3 .2 6.7-.4 10-.7 4.2-2.3 8.4-1.7 12.7 .9 7.5 4.1 14.7 5.4 22.2 .8 4.5 .7 9 1.3 13.4 .3 3.3 1.5 6.5 2.2 9.7 .8 3.2 1.3 6.6 1.8 9.9 1.2 7.1 1.5 14.3 2.7 21.4 1.6 10.3 3.8 20.7 4.5 31 1.4 22.1 1 44.4-1.3 66.4-.6 5.3-.7 10.7-1.5 16-1.4 8.7-4 17-5.8 25.6-1.3 6.4-2.3 12.8-3.8 19-1.6 6.7-3.9 13.3-5.4 20-1.2 5.4-1.7 11-2.9 16.4-1.2 5.5-3.2 10.7-3.9 16.3-.7 5.5-.7 11.1-.4 16.7 .2 3.1-.2 6.2 0 9.3 .4 6.5 1.9 12.9 2.9 19.3 .6 3.8 .8 7.6 1.3 11.4 .5 3.4 1.3 6.8 1.7 10.3 .6 4.8 .8 9.5 1.1 14.3 .2 2.4 .5 4.7 .3 7-.3 5.7-.3 11.4-.7 17-.7 10.7-3.2 21.1-5.1 31.6-2.4 12.9-4.6 25.9-7.3 38.8-1.7 7.7-4.6 15.3-5.7 23.2-.7 5.3-1.1 11.1-.3 16.4 .5 3.6 2 7.1 2.1 10.7 .1 1.8-.1 3.9-.7 5.7-.7 2.4-2 3.7-1.3 6.3 2.5 9.5 16.6 13.4 18.8 21 .6 2 0 3.5-.4 5.3-.5 .2-.8 .7-1.2 .9-1 .5-2.3 .3-3.3 .5-.9 .2-1.7 .8-2.6 1-3.6 .8-8.1 1.3-11.8 1.3-3 0-6-.5-9-.5-5.6 0-11.4 .4-17-.6-2.9-.5-9.8-2.5-11.7-4.6-1-1-1.8-3-2.1-4.3-.5-2.1 .1-4.2-.1-6.3-.1-3.4-.9-6.7-.9-10 0-2.3 .5-4.4 .3-6.7-.2-4.4-.7-8.9-.2-13.3 .7-5.8 3.7-11 4.5-16.7 1.5-10.1 0-23.4-.6-33.7-.6-9.1-1.2-18.3-3.1-27.3-2.1-10.5-5.7-20.7-6.8-31.3-1.4-12.7-1-25.7 0-38.4 .3-4.3 .8-9 1.7-13.3 .9-5 2.3-9.8 2-15-.3-6.1-3.9-12.1-5.9-17.7-1.6-4.6-3-9.4-3.5-14.3-.9-8.2-.6-16.4-1.1-24.7-.5-8.1-1.4-16.2-1.9-24.3-.2-3.1 .1-6.2-.1-9.3-.6-10.6-2.7-20.9-3.9-31.4-1.1-10-1.1-20-1.8-30-.6-10.6-1.1-21.3-1.6-32-.3-7-.2-14-.6-21-.2-2.7 .1-6.7-.5-9.3-.2-.5-.5-.9-.6-1.3-.2 .3-.6 .6-.8 1-.7 1.9-.4 7.1-.5 9.3-.2 4-.5 8-.7 12-.1 3.1 .2 6.2 0 9.3-.5 10.7-1 21.4-1.6 32-.5 8.7-.5 17.4-1.4 26-1.1 11.8-3.5 23.5-4.3 35.4-.2 3.1 .2 6.2 0 9.3-.5 8.1-1.5 16.2-2 24.3-.5 8.4-.1 16.7-1.1 25-.6 4.9-2 9.8-3.6 14.4-2 5.5-5.4 11.3-5.8 17.3-.3 5.1 1.1 10 2.1 15 .8 4.2 1.3 8.7 1.6 13 1.1 12.8 1.4 25.9 .1 38.7-1.1 10.4-4.5 20.5-6.8 30.6-1.5 7.2-2.4 14.7-2.8 22-.8 12.2-2.2 25.2-1.3 37.4 .5 6.6 4 12.3 4.8 18.8 .5 4.4 .1 8.8-.2 13.2-.1 2.4 .4 4.8 .3 7.3 0 3.3-.8 6.7-.9 10-.1 2.1 .4 4 0 6-.3 1.2-1.1 3.2-1.9 4.1-2.2 2.5-8.4 4.1-11.7 4.7-5.6 1.1-11.6 .7-17.3 .7-3 0-6 .5-9 .5-3.8 0-8.3-.5-12-1.4-.9-.2-1.6-.7-2.5-.9-1.2-.3-2.4 0-3.5-.6-.4-.3-.6-.8-1-1-.3-1.6-.8-3-.3-4.8 1.9-7.7 16.2-11.8 18.9-21.3 .7-2.6-.7-3.9-1.4-6.3-.5-1.6-.7-3.4-.7-5 0-4 1.7-7.8 2.2-11.7 .7-5 .3-10.3-.3-15.3-.9-8.3-4.1-16.2-5.8-24.4-2.7-12.7-4.9-25.5-7.2-38.3-2-10.6-4.5-21.2-5.2-32-.4-5.7-.4-11.3-.7-17-.1-2.3 .2-4.4 .3-6.7 .3-4.8 .5-9.5 1.1-14.3 .5-3.5 1.3-7 1.8-10.5 .5-3.7 .7-7.5 1.2-11.2 1-6.4 2.5-12.8 2.9-19.3 .2-3.1-.1-6.2 0-9.3 .3-5.4 .3-11-.4-16.4-.6-5.5-2.4-10.6-3.7-16-1.3-5.5-1.8-11.1-3-16.6-1.5-6.9-3.8-13.6-5.5-20.4-1.5-6.4-2.5-12.9-3.8-19.3-1.9-8.4-4.4-16.7-5.7-25.2-.9-5.4-1-11-1.6-16.5-.7-7.3-1.5-14.6-1.9-22-.4-5.7 0-11.6 0-17.3 0-4.2-.3-8.5 0-12.7 .2-4.6 .4-9.3 .7-14 .6-10.5 2.9-21.2 4.6-31.6 1-6.8 1.3-13.6 2.4-20.4 .6-3.3 1.1-6.7 1.8-10 .7-3.1 1.9-6.3 2.3-9.5 .6-4.6 .5-9.2 1.3-13.8 1.3-7.5 4.5-14.7 5.5-22.3 .5-4.3-1.1-8.4-1.8-12.6-.5-3-.7-6.1-.5-9.1 .6-9.8 4.5-18.9 5-28.7 .4-7.4-1.1-14.7-2.6-22-1.4-6.8-2.8-13.7-4.1-20.6-1.2-6.2-2-12.5-2.9-18.7-.6-3.7-.8-7.5-1.9-11.2-.1 .3-.3 .3-.5 .5-.8 1.4-.8 5.6-1.1 7.4-1.1 7.4-1.8 14.9-3.1 22.3-1 6.2-3.8 12.1-4.4 18.3-.4 4.2 .9 8.5 .9 12.7 .1 4.1-.6 8.3-.9 12.3-.6 6.1-.9 12.3-2.1 18.4-1.7 9-3.8 18.1-6.5 27-3.4 10.9-7.4 21.7-10.8 32.6-2.3 7.7-4.1 15.6-5.9 23.4-1 4.4-2 8.8-2.9 13.3-.7 3.4-1.7 6.9-1.8 10.3-.2 3.9 1.6 7.1 2.7 10.7 1.2 3.9 2 7.9 2.2 12 .3 4.3 .4 9.1-.4 13.3-.3 2.3-1.2 4.4-1.2 6.7 0 2.5 .7 4.9 1.2 7.3 .4 2.1 1 4.3 1.1 6.4 0 1.5-.4 3.1-.3 4.6 .1 3 1 6.3-.7 9-.8 1.2-1.4 1.2-2.5 1.8-.9-.5-1.5-.4-2.3-1.3-1.1-1.2-.8-3-1-4.5-.4-2.1-2.3-11.2-4-12.3-.2-.1-.6 .1-.7-.1-1.1 3.7-.9 7.3-1.2 11.1-.2 2.2-.8 4.3-1.1 6.5-.3 1.5-.2 3.3-1 4.7-.8 1.2-2.3 2.3-3.7 2.6-1.4 .2-2.1-.4-3.3-.8-2.4-4.5-.5-5-.9-9.7-.3-3.5-.6-7.1-1.5-10.5 0 .2-.3 .1-.5 .2-.2 .3-3.2 13.7-3.5 15-.6 3.8-.6 11.6-5.6 13-.8 .2-1.3-.2-2-.2-1.1-.9-1.8-1-2.3-2.5-1.4-3.4 .4-8.7 .7-12.3 .2-2.7-.1-5.3 .2-8 .2-1.5 1.4-5.8 .8-7-.2-.4-.9-.5-1.1-1-.1 .1-.9 .4-1.1 .7-1.1 1.1-1.8 4.8-2.4 6.3-1.3 3.4-3.3 6.4-4.7 9.7-.8 1.7-1.1 3.7-2.1 5.3-.8 1.2-2.4 3.3-3.7 4-1.1 .5-1.6 .1-2.7 .2-.7-.6-1.3-.6-1.9-1.5-1.8-3.1 .9-10 1.8-13.4 .8-3.3 1.4-6.7 2.3-10 .7-2.8 1.8-5.7 2.2-8.6 .6-3.4 .6-6.9 .9-10.4 0-1.2 .6-2.8 .2-4-.2-.3-.7-.5-.8-.9-1.3 1.3-2.9 2.7-3.7 4.5-.4 1.1-.5 2.3-.8 3.4-.9 3.4-3.3 9.4-7.2 10.1-.9 .2-1.4-.3-2.3-.5-.7-.9-1.5-1.1-1.8-2.2-.7-1.9 .8-4.2 1.1-6 .6-2.9 .1-6.1 .7-9 .4-1.9 1.4-3.7 2.3-5.3 3.4-6 6.1-12.3 10-18 3.5-5 8.2-8.6 10.6-14.4 1.4-3.6 1.5-7.3 2.2-11 1.1-5.1 2.7-10.1 3.7-15.3 1.9-9.9 3.6-20.3 3.6-30.4 0-3.2-.5-6.5-.9-9.6-.7-6.5-1.2-12.9-1.6-19.4-.5-7.8 .5-17.2 1.4-25 .7-6.4 2.1-11.5 3.6-17.6 1-4.2 1.6-8.4 3.1-12.5 2.2-6.2 5.1-12.2 6.9-18.5 3.5-12.9 4.2-26.5 6-39.7 1-7.6 3.1-15 4.2-22.7 1.5-10.5-.2-21.1-1.3-31.6-.2-2.4-.6-4.9-.6-7.4 0-3.8 .8-7.8 1.4-11.6 1.7-9.5 4-18.9 8.7-27.4 3.7-6.5 9-12 16-15 2.1-.9 4.5-1.3 6.7-2.1 4.6-1.9 9-3.9 13.7-5.4 2.7-.8 5.6-1.3 8.3-2.3 2.9-1.1 5.6-2.8 8.3-4.1 5.2-2.4 10.5-4.6 15.7-7 7.7-3.3 22.1-8.9 25.2-17.4 1.3-3.3 .8-14.1 .6-18-.3-4.3-1.9-7.3-3-11.3-.6-2.4-1-4.8-1.8-7.1-.4 0-.6-.3-1-.4-1.8-.1-3.4 .3-5.2-.5-4.7-2.4-6-12.2-7.6-16.7-.6-1.6-1.6-3.1-1.9-4.7-.5-2.3 0-6.8 2-8.4 2.1-1.6 3.3 .1 5.4 .2 .4 0 .8-.4 1.2-.4-.7-4.4-2.3-8.9-2.4-13.4-.1-4.9 1.2-9.9 2.7-14.6 3.7-12.2 12.8-20.7 24.1-26 4.9-2.2 10.3-4.2 15.7-4.5 12.6-.7 27.2 4.2 36.4 13.1 8.3 8.1 13.5 20 13.4 31.7 0 4.6-1.6 9.2-2.4 13.7z","r":{"side-deltoid":"M103 196.5c-.4 .8 .2 1.1-.5 1.9-.6 .7-4.2 1.8-5.3 2.4-6.3 3.4-11.9 8.1-15.7 14.1-4.9 7.8-6.8 17.6-7.9 26.6-.6 4.6-.5 9.1-1.8 13.5-.1-.2-.4 0-.6-.2-1.8-1.4-2.7-9-3-11.3-1.8-15.1 4-29.8 13.6-41.3 4.2-4.9 9.6-9.2 16.4-9.2 1.1 0 2.7 0 3.6 .8 1 .9 .7 1.7 1.2 2.7z","rear-deltoid":"M137.5 221.4c-5.2 2.6-10.7 4.8-15.1 8.8-1.1 .9-1.8 2.4-2.9 3.3-1.2 1-2.8 1.3-4 2.7-.8 .9-1.2 2.1-2 2.9-.7 .8-1.9 1.3-2.7 2-1.7 1.7-3.2 3.7-4.8 5.4-2.2 2.3-4.7 4.2-7 6.3-.9 .8-1.6 2-2.5 2.6-.9 .6-2.2 .9-3.2 1.4-3.6 1.9-7.2 4.4-10.5 6.7-3.5 2.4-6.2 5.7-9.3 8.4-1.3-4.1-.9-7.9-1.3-12.1-.1-1.2-.6-2.7-.5-4 .1-1.8 1-3.7 1.2-5.6 2-20.4 3.8-37.3 23.1-48.7 1.2-.7 5.5-3.4 6.8-3.3 .9 .1 1.9 1 2.7 1.3 1.4 .5 2.9 .6 4.3 .8 2.7 .2 5.4 0 8 .5 2.1 .4 4.1 1.3 6 2 9.1 3.5 13.6 8.6 13.7 18.6z","upper-trapezius":"M187.2 112.5c.4 1.5 .8 3 1.6 4.3 1.1 1.6 2.7 2.6 3.7 4.2 1.2 2.1 1.4 4.3 2.2 6.5 .4 1.2 1.2 2.2 1.6 3.3 2.3 7 .2 18.6-.2 26-.1 1.8 .3 3.6 0 5.4-.7 4.3-2 8.9-4.3 12.6-14.7 3.1-29.2 10.5-44.6 10 7.4-4.7 16.2-9.4 21.9-16.3 3.1-3.6 5.3-8.3 6.4-12.9 .3-1.3 .3-2.8 .6-4.1 .9-3 2.5-5.8 3.2-9 .6-2.3 .4-4.4 .7-6.7 .2-1.3 .7-2.6 .8-4 .5-6-.6-12.1-1.5-18 2.8-1.4 4.8-1.7 7.9-1.3z","middle-trapezius":"M191.5 175.5c-.7 2.2-1.5 5.8-3.3 7.4-1 .9-2.4 1-3.4 1.7-.7 .6-.7 1.1-1.2 1.6 .1 1.5-.1 3.1 .3 4.6 .4 1.4 1.2 2.6 1.5 4 .6 2.6-.4 4.9-.4 7.4 .1 1.7 .7 3.6 .9 5.3-5.5-.5-11.1-2.4-16.7-3.2-3.4-.4-6.7-.4-10-.7-5.9-.7-11.8-1.7-17.7-2-1.8 0-3.6 .5-5.3 .4-1.3-.1-3.3-.8-4.4-1.5-1.3-.9-5.2-5.6-5.6-7-.2-.8 .1-1.3 .1-2 3.6-4.1 10.7-4.4 15.9-5.5 8.3-1.6 16.9-1.9 25.2-4.2 3.4-.9 21.7-7.2 23.7-6.6 .2 0 .3 .3 .4 .3z","lower-trapezius":"M192.8 336c-.9-.8-2.6-1.9-3.3-2.8-.8-1.2-1.1-3.3-1.9-4.7-2.3-4.3-5-8.4-7.4-12.6-2.8-4.9-5.1-10.1-7.6-15.1-4.4-8.7-8.7-17.4-13.4-26-.8-1.4-2.3-2.7-3-4.1-.5-.9-.3-2.1-.7-3-.4-.9-1.3-1.5-1.7-2.4-.4-.9-.4-2.1-.8-3.1-1-2.8-2.5-5.3-3.6-8-2.9-7.2-5.6-14.8-7.6-22.2-.4-1.7-1.1-3.8-1-5.5 .1-1.7 1.1-3.1 1.5-4.7 .3-1.4 .3-7.1 .1-8.6-.6-4.1-4-7.4-5.6-11 7.3-1.4 15 .6 22.4 1.4 4.9 .5 9.7 .6 14.6 1.5 3 .5 10.1 1.6 12.4 3 2.4 1.6 3.6 4.4 5 6.7 1.5 2.6 3.5 4.9 4.5 7.7 1.7 4.8 .8 10.3 1.5 15.2 .4 3.2 0 6.3 .1 9.5 .1 2 .6 3.9 .5 6-.1 2.7-1.1 5.3-1.1 8 .1 1.5 .6 3.1 .7 4.6 0 2.3-.4 4.5-.1 6.7 .2 2 1.1 4 1.1 6 0 2-.9 3.7-1 5.7-.1 1.8 .4 3.5 .5 5.3 0 3.8-1 7.6-1.2 11.3-.1 1.4 .2 2.7 .1 4-.1 1.6-.7 3.1-.8 4.7 0 1.3 .3 2.7 .1 4-.2 2.1-1.3 3.9-1.5 6-.3 2 .2 4 .1 6-.1 3.2-.8 7.5-1.9 10.5z","latissimus-dorsi":"M112.6 257.8c1.5 1.2 3.1 2.7 4.7 3.7 4.3 2.6 10 3.9 14.9 4.7 1.3 .2 2.7 0 4 .3 .6 .2 1.3 .7 2 1 1.5 .6 3.3 .8 5 1.2 3 .6 6.2 1.4 9.3 1.7 1.2 .2 2.8-.1 3.8 .4 2.2 1.2 12.6 22.6 14.4 26.4 4.3 8.6 8.7 17 13.5 25.3 1.3 2.3 5.3 7.9 5.2 10.3 0 1.1-1.3 2.6-1.6 3.7-1.6 4.1-2.6 8.5-3.9 12.7-4.1 13.7-8.2 27.5-12.3 41.3-2.8 9.3-5.6 18.6-8.4 27.9-.7 2.3-1.5 4.5-1.9 6.8-.1 .6 .1 2.2-.2 2.6-.6 1-1.8 1.1-2.6 1.6-.7-.2-1.3 0-2-.3-1.6-.7-5.8-6.1-6.3-7.7-.3-.8-.1-1.7-.2-2.6-.2-2-.6-4-.9-6-1.3-8.6-2.5-16.1-5.9-24.3-2-5-4.5-10.1-7.3-14.7-.6-.9-1.8-1.8-2.2-2.6-.4-.8-.5-1.9-.7-2.7-.6-1.5-1.3-3-2.1-4.3-.6-1.2-1.7-2.3-2.2-3.4-.7-1.4-.8-3.1-1.3-4.6-1.2-3.2-3.2-5.9-4.4-9-1-2.6-1.3-5.6-2.2-8.2-3.5-11.3-6.9-22.6-9.6-34.2-.6-2.6-1.9-5.1-2.5-7.6-1.2-6 1.3-12.7 1.8-18.7 .5-6.7-.5-14.5 2.1-20.7z","infraspinatus":"M137.5 221.6c1.1 1.3 2.6 2.8 3.2 4.6 .7 1.8 .6 4 1.2 6 1.8 6.6 4.2 13.2 6.6 19.6 1.7 4.5 4.6 8.9 5 13.5-3.2-.7-8.7-3.2-11.3-5.1-.8-.6-1.3-1.4-1.9-2-1.4-1.4-3-2.6-4.3-4-3.3-3.7-6.1-8.1-9.2-12-2.3-3-5.1-5.9-7-9 4.3-5.8 11.2-8.9 17.7-11.6z","teres-minor":"M119.2 233.6c.1 .2 .4 0 .6 .1 2 .9 13.1 16.7 15.4 19.5 1.5 1.8 5.5 4.4 6.3 6.3 .1 .2-.1 .4 0 .6-.4-.2-.9 0-1.3-.2-2.5-.8-4.1-3.5-6.1-5.1-1-.8-2.4-1.4-3.4-2.3-1.5-1.4-2.5-3.3-4.1-4.7-1-.8-2.3-1-3.3-1.6-1.1-.7-1.7-2-2.8-2.7-1-.6-2.4-.6-3.3-1.2-.8-.5-1.6-1.8-2.4-2.4-.3-.3-.7-.4-.9-.7 0-.2 .2-.5 .1-.7 1.4-2.3 2.8-3.6 5.2-4.9z","teres-major":"M115.1 248.8c2.1 1.2 4.6 2.3 6.4 4 1.5 1.6 2.4 3.3 4.3 4.7 1.5 1.2 3.2 2.4 5 3.3 .8 .4 2 .6 2.7 1.2 .8 .6 2.2 2.8 2.2 3.8 0 .2-.2 .4-.2 .6-5.3-.1-20.7-3.6-22.7-9.2-1-2.7 .9-6.3 2.3-8.4z","erector-spinae":"M189.5 333.2c1.1 .8 2.7 1.7 3.3 2.9 .7 1.2 .6 3.3 1 4.6 1.6 5.1 4.5 10.2 5.3 15.5 .6 4.4-.2 8.9-.3 13.3 0 2 .5 4 .6 6 .1 2.6 .2 5.4 .2 8-.1 1.6-.5 3.1-.5 4.7 0 1.8 .4 3.5 .5 5.3 .2 2.9 .1 5.8 .1 8.7-.1 3.3-1.3 6.7-1.1 10 .1 2.7 1.5 5.1 1.5 8 0 1.8-.7 3.5-.8 5.3-.1 2.9 .9 5.8 .7 8.7-.2 1.8-.9 3.5-1.2 5.3-.7 4.9-.3 10.4 0 15.3 .4 5.8 1.4 12.4-.3 18-1.3 4.5-3.8 8.7-5.7 12.9-.7 1.7-1 4.8-2.6 5.8-.4 .2-1 .2-1.4 .4-3.1-4-7.2-8.7-8.5-13.7-.9-3.3-.7-7-1.2-10.4-.3-1.9-1.4-5.5-1.3-7.3 .3-2.8 2.5-2.7 1.6-7.3-1.7-8.3-11.6-20.4-18.3-25.4 .5-6.6 3.2-13.3 5.2-19.6 3.6-12.3 7.3-24.5 11-36.7 2.3-7.8 4.6-15.6 7-23.3 1.5-5.1 2.5-10.5 5.2-15z","triceps-long-head":"M114.2 239.3c.8 .8 2.6 1.8 2.9 2.9 .2 .8-1.7 5.7-2.1 6.6-.3 .6-.9 1.1-1.1 1.7-1 2.3-.6 4.4-1.1 6.7-.2 .9-.9 1.7-1.2 2.6-.5 1.8-.4 3.9-.5 5.7-.2 4.7-.3 9.4-.7 14-.4 4-1.5 8-1.8 12-.1 2 .4 4.1 .1 6-.2 1.5-.9 3-1.2 4.5-.7 4-1 7.9-1.8 11.8-.9 4.4-2.3 8.6-3.5 13-1 3.4-1.4 7.3-2.7 10.6-.6 1.3-1.6 2.7-2.3 3.9-1.8 3.3-3.1 6.7-5.4 9.7-.2 0-.4 .3-.6 .3-1.1 .1-2.6-1.3-3.7-1.6-3.5-.7-2.5 .7-6.4-1.5-.1-.5-.7-.9-.8-1.4-.2-.6 .3-1.9 .4-2.6 .2-2 0-4 .4-6 .3-2.1 1.1-4 1.5-6 1.1-4.7 1.7-9.6 2.4-14.4 .7-4.3 1.7-10.3 1.7-14.6-.1-2.3-.9-4.4-.7-6.7 .2-2.6 1-5.2 1.6-7.7 2.1-9.3 5.6-18.1 8.2-27.2 .4-1.1 .7-2.3 .8-3.4 0-.8-.4-2.1-.2-2.7 .7-1.9 6.3-5.7 7.9-7.3 1.7-1.6 7.2-8.8 9.2-9 .2-.1 .4 .2 .7 .1z","triceps-lateral-head":"M96.2 255.6c.1 .7 .4 1.2 .4 1.9 .2 3.8-4.5 15.6-5.8 19.7-1.4 4.1-2.4 8.4-3.4 12.6-.6 2.6-1.5 5.4-1.5 8 .1 2.3 .8 4.4 .7 6.7-.4 6.5-1.6 12.9-2.7 19.3-.5 2.8-.6 5.6-1.3 8.4-.3 1.8-1.1 3.5-1.4 5.3-.7 3.6-.2 6.1-1.4 9.8-3 .6-4.4 .6-7.3-.1-1.8-3.2-1.8-6-2.7-9.5-.5-2.3-1.8-4.6-2.2-6.9-.2-1.5 .2-3.1 .1-4.6-.2-3.4-1.2-6.7-1.3-10-.1-7.2 2.4-14.3 3.1-21.4 .7-6.4 1.9-12.6 3.3-18.9 .3-1.1 .3-2.7 .8-3.7 .4-.7 1.4-1.4 1.9-2 5.3-5.8 13.4-11.5 20.7-14.6z","triceps-medial-head":"M99.5 337.8c.2 4.1-1.6 17.6-4.7 20.2-.7 .6-1.3 .4-2 .8-.7-.8-1.2-.7-1.7-2-.4-1.1-.1-4.2 .3-5.3 .4-1 1.6-1.9 2.1-2.8 2.1-3.6 3.5-7.6 6-10.9z","wrist-flexors":"M94.5 373.4c.5 .6 1.1 .6 1.6 1.4 1 1.7 .8 12.1 .9 14.7 .9 17.6-6.8 38-12 54.7-1.1 3.4-6 17.4-8.2 19.4-.8 .8-1.4 .7-2.3 1.1-1.4-.5-3.2-.7-4-2.2-1-2 1.2-16.7 1.5-20 .7-7 .3-14 .8-21 .6-8.8 2.3-17.7 4.3-26.3 .6-2.4 .6-5.1 1.5-7.4 .4-1.1 5.5-10.5 5.9-10.8 .4-.3 1-.3 1.3-.6 .3 .4 .8 .5 1 .9 1.2 1.7 .4 4.3 1.9 5.9 .3 .3 .8 .2 1.1 .5 .6-.6 1-.4 1.6-1.2 1.7-2.4-.3-6.6 1.8-8.6 .3-.4 1-.2 1.3-.5z","wrist-extensors":"M61.8 352.4c.3 .9 .8 1.4 .8 2.4 .1 1.8-1 3.7-1.4 5.4-1.3 4.6-2.4 9.8-1.7 14.5 .2-.1 .5 .1 .7 0 1.3-.5 1.7-2.1 3.3-2.4 1.1-.3 2.3 .7 3.3 .2 1.5-.7 1.6-2.9 2.7-4 .5-.6 1.1-.7 1.7-1.2 .3 .2 .8 .1 1.1 .2 1.6 .6 2.7 3.1 3.5 4.5 2.8 5 2.5 6.5 2.5 11.8 0 1.4 .4 2.7 .3 4-.2 3.3-1.4 6.7-2.1 9.9-1.8 7.9-3.3 16.3-3.8 24.5-.3 5.8-.1 11.8-.4 17.6-.3 5.4-1 10.7-1.6 16-.2 2-.1 4.1-.5 6-.4 2.1-1.2 4-1.6 6-.6 3-1.2 6-1.6 9-.3 2-.3 4.1-.9 6-.6 1.8-1.8 3.3-2.5 5-.7 2-.8 4.2-1.9 6-1.8 2.7-5.6 3.8-8.5 2.5-1.3-.5-1.8-1.9-2.9-2.5-1.4-.7-4.9-1-6.5-.4-1 .4-1.5 1.2-2.3 1.8 0-.3-.3-.5-.3-.7-.3-2.1 2.1-10.3 3.9-11.3 1-.7 2.3-.3 3.4-.9 .8-.4 .9-1 1.6-1.5 .3-.9 .6-1.6 .8-2.6 .4-2.3-.4-14.7-1.2-16.7-.6-1.7-2.2-2.7-2.8-4.3-.6-1.5 0-3.2-.6-4.7-.5-1.6-2.1-2.5-2.7-4-1.1-3.1 0-17.2 .1-21.3 .1-8.7 .9-17.4 1.7-26 1-10.2 2-20.3 5.2-30 .9-2.9 1.8-6 3.1-8.7 .9-1.9 5.5-9.9 7.6-10.3 .2-.1 .4 .3 .5 .2z","obliques":"M133.5 371.2c2.8 2.5 4.2 5.9 5.9 9.3 3 5.9 5.8 11.9 7.4 18.3 1 3.9 1.4 8 2 12 .5 3.4 1.2 6.7 1.2 10-.2 .1-.3 .3-.5 .4-1.1 .4-2.8-.2-4-.2-4.2-.1-8.1 1.2-11.7 3.5-1.8 1.2-2.9 3.2-4.6 4.4-.4 .2-1 .2-1.4 .5-.1-.5-.6-.8-.7-1.2-.7-2.2 4.9-14.5 5.5-18.4 1.4-8.2-1.4-16.4-3-24.3-.5-2.3-1.6-5.3-1-7.7 .6-2.3 3.4-4.8 4.9-6.6z","serratus-anterior":"M123.1 246.2c6.5 2.5 9.6 8.9 10.1 15.5-2.8-1.1-10.6-5.1-11.4-8.4 0-.3 1.2-6.3 1.3-7.1z","sternocleidomastoid":"M168.8 113.9c.5 .2 1.5-.2 2 .3 .4 .4 .6 2 .9 2.6 .9 2.3 2.3 4.4 3.3 6.7 1.3 2.8 2.2 5.8 3.3 8.7 .5 1.2 1.4 2.6 1.7 4 .9 4.2-1.9 11.3-3.8 15-3.2-8-3.8-17.1-6-25.4-.4-1.5-3.1-10.8-2.1-11.6 .2-.2 .6-.1 .7-.3z","deep-neck":"M179.2 113.7c1.3 6.9 3 15.2 .6 21.8-1.7-3.7-2.9-7.6-4.5-11.3-1.4-3.3-3.2-6.3-4.4-9.7 .3-.1 .4-.4 .6-.6 2-1.3 5.5-.5 7.7-.2z","gluteus-maximus":"M161.8 440.3c.4 .7 1 1.1 1.3 1.9 1.3 3.5-.8 5.4 2.4 9.2 2.6 3 6.5 5.3 9.9 7.4 .6 .5 1.9 .7 2.4 1.4 1.4 1.9 1.6 14.1 2.3 17.3 1 4.4 4.1 8 6.7 11.7 .6 .9 1.7 1.9 2 2.9 1.4 4.2-.3 8.9 .6 13.1 .4 .1 .7 .5 1.1 .6 1.4 .4 2.6-.6 4 .3 2.8 1.9 2.9 8.5 3.2 11.4 .3 2.5 1.1 4.8 .7 7.3-.3 2.2-4.3 11.8-5.4 13.4-.9 1.1-2.2 1.9-3.2 2.9-.7 .9-1.1 2.1-2 2.8-1 .9-2.6 1.3-3.7 2.3-.8 .6-1.5 1.9-2.3 2.4-1 .7-2.5 .9-3.6 1.4-4.3 2-8.6 4.2-12.7 6.4-1.1 .5-2.1 1.7-3.2 2.1-.8 .3-1.9 .2-2.8 .5-2.6 .7-5.3 2.3-7.6 3.8-4.2 2.9-8.2 6.7-10.4 11.4-1.2 2.5-1.9 5.2-3.1 7.6-.2-.3-.9-.3-1.1-.6-.3-.4-.3-1.5-.4-2-.4-3.5-.6-6.7-1.7-10-.9-2.9-2.2-5.7-3-8.6-3-10.4-4.7-21.1-5.6-31.8-.4-4.5-.7-9.5-1.7-14-1.7-7-6.5-16.5-6-23.6 .1-1.4 .4-3.5 1.1-4.7 .6-1.1 1.8-1.9 2.5-2.8 1.6-2.3 2.9-4.8 4.3-7.2 2.3-3.6 4.9-6.9 7.4-10.3 2.2-3.1 4.2-6.5 6.8-9.4 4-4.2 8.5-7.8 13.2-11.3 .7-.5 6.7-5.3 6.9-5.3 .3-.1 .5 .2 .7 .1z","gluteus-medius":"M161.2 440c-7.1 6.2-15.2 10.9-21.3 18.2-2.1 2.5-3.8 5.3-5.7 8-2.2 3.1-4.6 6.1-6.7 9.3-2.3 3.5-4.1 7.3-7 10.3-.1-.2-.4-.1-.6-.3-.9-1.1-1.2-9.5-1.1-11.2 .6-8.6 3.6-23.4 7.2-31.1 1.5-3.1 3.6-6.2 5.9-8.7 1-1.1 2.2-2.8 3.6-3.5 1.2-.6 3.3-.5 4.7-.7 2.2-.3 4.7-.8 7-.6 6.1 .7 11.7 4.8 14 10.3z","vastus-lateralis":"M137.8 581.6c.1 .2 .5 .1 .6 .2 .7 .6 .8 1.9 .9 2.7 .6 3.9-1.6 8.2-2.3 12-.7 3.5-.7 7.1-.9 10.7-.5 8-.6 16-1.2 24-.5 6.9-1.5 13.7-1.4 20.6 .2 10.2 2.8 25.2-1.3 34.3-1.5-4-3-8.3-3.6-12.6-.4-2.9-.4-5.8-.7-8.7-.5-5.1-1.1-10.2-1.2-15.3-.2-10.7 1.5-20.9 3.7-31.3 1.1-5.4 2.1-10.8 3.6-16 .6-2 1.2-4 1.4-6 .3-2.6-.4-13 1.7-14.4 .2-.1 .6 0 .7-.2z","main-adductors":"M187.8 543.9c4.2 9 6.9 36.6 5.2 46.6-.3 1.6-.9 3-1.5 4.5-2.6-5.7-2.6-12.6-3.8-18.8-.3-1.6-.6-3.2-1.2-4.7-.2-.6-.8-1.4-1-2-.3-1.2-.1-2.7-.3-4-.8-5.6-2.2-11.4-3.4-16.9 1.9-2.1 3.5-3.4 6-4.7z","gracilis":"M192.7 538.5c0 .3 .3 .4 .4 .7 .8 2.3-.7 8-.8 10.6-.2 3.4-.1 6.7-.4 10-1.2-4.1-1.6-8.5-2.7-12.6-.2-.9-1.2-2.6-1.1-3.4 .1-1.9 3.2-4.1 4.6-5.3zM193.1 591.2c.5 4.1 1.1 8.4 1.2 12.6 .2 9.1-1 18.3-1.3 27.4 0 2.6 .4 5.3 .4 8 0 5.4-.1 11.2-.5 16.6-.3 4.5-1.1 8.9-1.6 13.4-.5 4.2-.7 8.4-1.1 12.6-.3 2.7-1 5.3-1.1 8 0 2.3 .3 4.5 .3 6.7-.1 6.2-.8 12.5-1 18.7-.2 3.5-.1 7.2-.6 10.6-.6 4.5-2 8.9-2.8 13.4-1 5.1-.5 10.8-2.8 15.5-.3-.3-.8-.5-1-.9-1.6-2.7 1.1-10 1.8-13 .9-4.1 1.5-9.8 1.4-14-.1-1-.7-2.4-.7-3.3 .1-.6 .7-1.4 .9-2 .5-1.7 .5-3.5 .6-5.2 .1-5.2-.3-10.3-.3-15.5-.1-3.3 .4-6.6 .4-10 .1-2.2-.3-4.4-.2-6.6 0-4.6 .6-9.4 1-14 .9-9.1 2.5-18.3 4-27.4 .7-4.4 1.7-8.8 2-13.3 .4-7 .2-14.3-.2-21.3-.3-4-1.3-8.7-.5-12.7 .3-1.5 1.1-3 1.7-4.3z","biceps-femoris":"M162.4 558.8c.6 1.2 1.7 2.8 1.9 4 .2 1.8-.8 4.2-.9 6-.5 7.5-.4 15.2-.4 22.7 0 9.3 .1 18.7-.4 28-.3 5.8-1 11.5-1.2 17.3-.2 6.4 .7 13-.2 19.4-1.1 7.8-3.3 15.5-4.4 23.3-1.2 9.2-2.6 26.2-9.3 33-1.4 1.5-2.8 1.9-4.7 2.5-.4-.2-.9-.2-1.3-.4-1.4-.7-2.3-2.2-3.7-3.1-1.6-.9-3.6-1.5-5.3-2.3-.7-4.6-.1-9.1-.2-13.7 0-2.8-.5-5.9 0-8.7 .2-1.3 .9-2.5 1.2-3.9 .6-2.8 .7-5.9 .8-8.7 .3-9.9-1.1-19.8-.6-29.7 .4-6.4 1.2-12.6 1.5-19 .5-8.7 .5-17.4 1.4-26 .4-4.5 2.4-8.8 2.7-13.3 .1-1.4-.6-2.8-.5-4 0-1.1 .6-2.4 1-3.4 .9-2.8 1.9-5.7 3.7-8.2 3.7-5.3 12.5-11.8 18.9-11.8z","semitendinosus":"M177.5 562.3c1.3 1.8 3 4.9 3.2 7.2 .2 1.4-.4 3.2-.3 4.7 .3 7.5 .8 15.1 .9 22.6 .2 9.4 .5 18.7-.1 28-.6 10.4-2 20.7-2.4 31-.4 10.2-.4 20.5-.7 30.7-.1 2.7 .2 5.3 .2 8 .2 5.6 .1 11.1 .4 16.7 .1 1.7 1.1 8.8 .6 10-.6 1.3-3 2.2-4.1 2.8-.1-.2-.5 0-.6-.2-.5-.4-4.8-19-5.4-21.3-2.8-10.3-4.4-20.7-5.9-31.3-.7-4.9-1.8-9.9-2.1-14.7-.2-3.5 .4-7.1 .4-10.7 .1-2.9-.3-5.7-.2-8.6 .2-9.4 1.4-18.7 1.6-28 .2-10.3 0-20.5 .3-30.7 .2-5.2-.2-10.2 1.1-15.3 4.4-1.3 8.6-1.9 13.1-.9z","semimembranosus":"M183.2 723.4c-1.1-.5-3-.8-3.6-1.9-.5-.8-.7-7.3-.8-8.7-.5-8.1-.7-16.4-.8-24.6 0-16 .7-32.1 1.8-48 .7-10.2 1.9-20.2 1.9-30.4 0-9.5-.4-19.1-.7-28.6-.1-2.3-1.5-9.6-.3-11.4 .1-.1 .4 0 .5-.2 1.1 0 3.6-.5 4.5 .2 1.4 1 2.1 7 2.4 8.7 .6 3.7 1 7.5 1.7 11.2 .4 2 1.3 4.1 1.5 6.1 .4 2.6 0 5.4 .2 8 .7 9.6 1.4 19.8 .2 29.4-1.7 14-4.7 27.8-5.8 42-.3 3.1-.8 6.2-.8 9.3 0 2 .3 4 .3 6-.1 3.6-.6 7.1-.5 10.7 0 4.5 1.2 16.2-.2 20-.3 .5-.3 1.6-.8 2-.2 .1-.6 0-.7 .2zM161.1 656.8c2.7 11.8 3.2 24.1 5.7 36 2.1 10.4 6.3 20.9 7.5 31.4-.8 .1-1.3 .5-2.1 .6-6.6 .5-10.9-10-12.9-15-1.5-4-2.2-8.1-3.2-12.3-.3-1.1-.9-2.3-1-3.3-.4-3.1 .7-6.4 1.1-9.4 1.3-9.3 2.6-18.8 4.9-28z","calf-medial-head":"M161.2 870c-5.5-2.8-4.4-5.3-7-10.1-.4-.6-1.4-1.5-1.7-2.1-.7-1.8-.9-15.9-.7-18.6 .2-6.2 1-12.4 1.4-18.5 .5-9.4 1-18.8 1.1-28.2 .2-10.5-.5-20.9-.3-31.3 .1-3.2 .5-6.3 .6-9.4 .1-3.1-.1-6.2 .2-9.2 .8-.1 1.2-.5 2-.6 .9 0 1.8 .5 2.7 .5 1.5-.1 2.8-.9 4.3-.7 3.7 .4 9.2 6.4 10.4 9.7 1.1 3.1 .2 6.7 .5 10 .1 2.1 .9 4 1.2 6 .1 1.5-.1 3.1-.1 4.7 .1 3.1 .5 6.2 .7 9.3 .6 6.7 2.6 13.3 3.4 20 1.7 13.5 .3 26.4-2.3 39.7-1.4 7.5-3.6 14.5-7 21.3-.6 1-.9 2.4-1.6 3.3-1.9 2.3-5.2 3.7-7.8 4.2z","calf-lateral-head":"M148.5 738.1c1.8 1.1 5.1 2.7 6 4.7 .9 2.1-.5 18.4-.5 22 0 13.8 .4 27.6 0 41.4-.4 10.6-1.6 21.2-2.2 31.8-.2 4.5 .1 9 .3 13.5 .1 1.7 .8 4.3 .4 6-.3 .9-1.4 2-2 2.7-3.4 4.5-5.4 4.8-10.7 3.5-1.5-3.1-2.6-6.5-4.2-9.5-1.5-2.7-3.9-5.1-5.1-7.9-.9-2.1-1.1-4.6-1.7-6.8-1.1-3.6-2.6-7.1-3.4-10.7-1-4.7-.9-9.8-.9-14.6-.1-15.9 3-30.8 5.6-46.4 1.7-9.4 .6-23.6 9.4-29.6 3.3-2.4 5.6-1.9 9-.1z","soleus":"M130.5 846.5c3.3 5.1 5.4 8.3 7.8 14 .5 1 1.2 2.1 1.5 3.2 .4 1.3 .4 2.7 .7 4.1 1.3 4.9 3.2 9.8 4.6 14.7 .6 2.1 4 14.6 2.7 15.9-.1 .1-.5 0-.6 .2-.4-.1-.7 .5-1 .4-1.8-.6-5.7-10.2-6.5-12.2-3.9-9.2-5.7-19.2-7.3-29-.6-3.8-1.5-7.5-1.9-11.3z","deep-calf":"M146.7 904.5c1.1 .8 2.4 1.4 3.1 2.7 1.1 1.7 4 15.4 2.8 16.6-.4 .4-1.1 0-1.4 .3-1-.1-2.6 .1-3.4-.7-.7-.9-1.4-17-1.1-18.9z","fibularis":"M125.5 829.2c1.8 5.4 3.8 11 4.9 16.6 1.9 11 3.5 21.9 6.4 32.7 1.5 5.2 3.5 10.2 6 15 .7 1.6 2.5 3.9 3 5.4 .9 2.7 .5 7.1 .6 9.9 .2 4.9 1.3 9.7 1.1 14.5-3 .5-5.1 .3-8-.7-.1-.2-.4-.2-.5-.4-.4-.8-.2-2.5-.3-3.4-.6-4.4-1.4-8.9-2.1-13.3-1.9-10.3-3.9-20.7-5.8-31-1.6-8.9-2.8-17.7-3.9-26.7-.7-6.2-1.9-12.3-1.4-18.6z","iliotibial-band":"M134.8 430.8c-.1 .2 .1 .4 0 .6-.5 1.3-2.7 2.8-3.6 3.9-1.8 2.1-3.4 4.5-4.7 6.9-3.9 7.7-7.3 23.9-7.7 32.6-.1 2.9 .2 5.9 .7 8.7 .1 .8 .6 1.9 .6 2.7-.1 2.5-1.4 4-1.1 7.3 .8 7.7 4.7 14.8 6.1 22.3 1.2 6.6 1.3 13.4 2 20 .5 4 1.2 8.1 2 12 .8 4 2.1 9.5 3.2 13.4 1.2 3.7 2.9 7.2 3.8 11 .5 2.2 .5 4.4 .8 6.6 .1 .8 .5 2 .4 2.7-.1 1-1.1 2.7-1.4 4-.7 4.2 0 8.5-.8 12.7-.7 3.3-1.9 6.6-2.7 10-2.9 12.9-5.5 25.7-5.7 39-.1 6.2 .7 12.4 1.3 18.6 .3 2.9 .2 5.8 .8 8.7 .7 4.1 2.8 8.1 3.5 12 .5 2.9 0 6.4 0 9.3 0 3.1-.3 6.3-.3 9.4 .1 1.1 .7 2.9 .5 4-.3 1.7-1.7 2.8-2.6 4-.3-.3-.9-.5-1.1-.7-1.2-1.3-4.3-12.1-5.1-14.7-1.6-4.7-3.4-9.4-4.7-14.3-2.2-8-3.6-16.2-5-24.3-3.9-22.9-6-46.5-4.1-69.7 .8-9.9 2.4-19.8 4-29.7 .9-6.2 2.1-12.3 2.4-18.6 .3-8-1.4-15.5-2.5-23.4-1-8-1.4-15.9-1.6-24-.6-17 3.2-33.8 10.1-49.3 1.7-3.9 5.5-13.8 10.5-14.2 .9-.1 1.3 .4 2 .5z","achilles-tendon":"M152.5 857.8c3.5 4.3 3 9.1 8.3 12.2 3.8-.5 4.8-1.7 7.8-3.8 .1 .2 .4 .4 .4 .6 .8 2.3-2.1 16.3-2.4 19.7-.9 7.4-1.6 14.9-2.2 22.3-.2 2.2-.6 14-1.1 15-.1 .2-.4 .3-.5 .5-3.8 .6-6.4 .6-9.9-.8-.2-4-.6-8.1-1.6-12-.4-1.6-1.3-3.1-1.6-4.7-.4-1.7 .2-3.5-.4-5.3-.3-1.2-1.1-2.2-1.4-3.3-.2-1.2 .1-2.8-.1-4-.5-3.6-1.5-7.2-2.4-10.7-1.8-6.4-4.7-12.8-5.5-19.3 8.3 .6 7.6-.7 12.6-6.4z","hands":"M34.1 506.8c2.8 .2 5.3 1.2 8.1 1.8 7.8 1.5 17.4 2.7 25.3 2.6 2.8 8 5.5 16.4 5.8 25 .1 3.5 .2 7.1-.3 10.6-.4 2.7-1.2 5.3-1.2 8 0 2.3 .6 4.5 1 6.7 .8 3.6 2.2 16.7 .2 19.7-.8 1.1-1.4 1.1-2.5 1.7-.6-.3-1.2-.2-1.8-.7-3-2.9-1.4-10.5-4.5-13.7-.1-.1-1-.5-1-.5-.3 .4-.8 .5-1 .8-1.2 1.8-.8 4.7-.9 6.7-.3 3.9-.8 13.7-5.8 14.4-1 .2-1.6-.2-2.5-.4-.5-.6-1.1-.9-1.5-1.7-1.6-3.6 1.2-8.5-1.3-11.9-.3-.4-.8-.4-1-.7-1.7 2.6-2.5 5.5-3.1 8.6-.8 4.1-.6 11-5.3 13-.7 .3-1.3 .1-2 .2-1.1-.8-1.8-.8-2.6-2.2-1.9-3.3 0-8.8 .3-12.3 .2-2 .9-11.3 .5-12.7-.1-.3-.4-.6-.5-1-.4 .3-.9 .1-1.3 .3-1.2 .8-1.7 3.2-2.2 4.4-1.6 3.6-7.1 16.8-10.2 18.3-1.2 .7-1.8 .4-3.1 .4-.5-.6-1.1-.7-1.5-1.4-2.1-3.2 .4-8.7 1.2-12 1.9-7.8 4.5-15.9 5.3-24 .1-1.6 .9-6.7 0-8-.3-.4-.9-.4-1.2-.8-.7 .6-1.4 .9-2 1.7-2.5 3.4-3 13.7-9 13.8-.8 0-1.3-.5-2-.6-.4-.6-1-.9-1.3-1.7-1-2.2 .9-8 1.1-10.7 .4-6.2 2.1-8.3 4.8-13.7 2.4-4.6 4.7-9.3 7.7-13.6 2-2.9 4.6-5.4 6.7-8.2 1.6-2 2.9-4.2 4.6-6.2z","feet":"M170.5 924.6c1 2.6 1.4 5.2 2.1 7.9 1 3.8 2.6 7.4 3.3 11.3 .9 5.2 .2 10.5 .1 15.7 0 3.4 .3 6.6 0 10-.4 4.2 .1 11-1.8 14.6-2.3 4.1-8.7 5.6-13 6.3-5.3 .9-10.7 .5-16 .6-8.2 .1-15.3 .6-23.4-1.5-1-.2-2.3-.4-3.3-.9-.7-.4-1-.9-1.7-1.4-.3-1.2-.7-1.9-.6-3.2 .6-7.5 15-13 18.3-21.5 1.6-4-1.3-7.8-1.4-12-.1-4.5 1.7-8.9 2.2-13.3 .5-4.7-.4-9.4 .3-14 1.1-.3 2.4-.9 3.6-.7 1.5 .2 3 1.1 4.6 1.2 1.4 .1 2.7-.4 4-.3 .6 0 1.4 .6 2 .7 1.2 .2 2.2-.4 3.3-.3 1.7 .2 3.1 .9 5.4 .9 1.5 0 3.2-.6 4.6-.5 .9 0 1.8 .5 2.7 .6 1.6 .2 3.2 0 4.7-.2z","head":"M200.2 28.5c.4 6.8 .1 13.8 .1 20.7 0 11.7 0 23.5 0 35.3 0 5.8 0 11.6 0 17.3 0 2.1 .5 4.7-.1 6.7-.3 .8-.7 1.2-1 1.9-3.8 1.3-5.2 .5-8.7 1.1-1.1 .2-2.2 .9-3.3 1-1.1 .1-2.3-.4-3.4-.3-1.6 .2-3.1 1.3-4.6 1.5-1.2 .2-2.8-.4-4-.4-1.7 .1-3.1 .7-4.7 .8-.8 0-4-1-4.3-.8-1.4 .8-1.2 3.2-1.4 4.5-2.6-.7-6.2-.8-8.5-2.6-4.1-3.3-4.9-10-6.4-14.7-.7-2.4-2-4.7-2.1-7.3-.1-2.3 .7-3.9 1.7-5.9 .6-.3 .9-.8 1.7-1.1 1-.4 2.3 0 3.3-.5 .4-.1 .6-.6 1-.8 .1-3.2-.8-6.1-1.2-9.4-.4-3.8 0-7.6 .8-11.3 3.5-17 14.4-28.5 30.7-34 4.8-1.7 9.4-3 14.4-1.7z","rhomboid":"M153 212 L188 219 L193 257 L163 272 L152 243 Z"}}};
var AN_GRP={"f":{"traps":["upper-trapezius"],"neck":["sternocleidomastoid","deep-neck"],"delts":["front-deltoid","side-deltoid","rear-deltoid"],"chest":["upper-chest","mid-chest"],"serr":["serratus-anterior"],"biceps":["biceps-long-head","biceps-short-head","brachialis"],"forearm":["brachioradialis","wrist-flexors","pronators"],"abs":["upper-abs","lower-abs"],"obl":["obliques"],"hipf":["iliopsoas","tensor-fasciae-latae"],"quad":["rectus-femoris","vastus-lateralis","vastus-medialis","sartorius"],"adduct":["main-adductors","gracilis"],"calf":["calf-medial-head","soleus","deep-calf","fibularis"],"tib":["tibialis-anterior","toe-extensors"]},"b":{"neck":["sternocleidomastoid","deep-neck"],"traps":["upper-trapezius","middle-trapezius","lower-trapezius"],"delts":["side-deltoid","rear-deltoid"],"cuff":["infraspinatus","teres-minor"],"rhomb":["rhomboid"],"triceps":["triceps-long-head","triceps-lateral-head","triceps-medial-head"],"forearm":["wrist-flexors","wrist-extensors"],"lats":["latissimus-dorsi","teres-major"],"lowback":["erector-spinae"],"glutes":["gluteus-maximus","gluteus-medius"],"ham":["biceps-femoris","semitendinosus","semimembranosus"],"calf":["calf-medial-head","calf-lateral-head","soleus","deep-calf","fibularis","achilles-tendon"]}};

