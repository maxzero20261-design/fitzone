/* loader: the app itself is split across p1..p4.js (GitHub web upload rejects one big file).
   Indirect eval runs the joined text in global scope, exactly like the original inline <script>. */
(function(){var P=["p1.js","p2.js","p3.js","p4.js"],o="",i,x;for(i=0;i<P.length;i++){x=new XMLHttpRequest();x.open("GET",P[i],false);x.send();o+=x.responseText}(0,eval)(o)})();
