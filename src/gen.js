// Question generators. Each makes a new version of the question from a seed, so numbers change at every review.
function rng(seed){let a=Math.imul((seed>>>0)^0x9E3779B9,0x85EBCA6B)>>>0;a=Math.imul(a^a>>>13,0xC2B2AE35)>>>0;const f=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const r={f,i:(a,b)=>a+Math.floor(f()*(b-a+1)),p:a=>a[Math.floor(f()*a.length)],nz:(a,b)=>{let x;do x=r.i(a,b);while(!x);return x},sh:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},s:()=>f()<.5?-1:1};return r}
const N=(x,d=3)=>{const s=String(+(+x).toFixed(d));return s==='-0'?'0':(Math.abs(x)>=10000?(+s).toLocaleString('en-US'):s)};
const V=a=>'('+a.map(x=>N(x)).join(', ')+')';
const M=m=>'$\\begin{pmatrix}'+m.map(r=>r.map(x=>N(x)).join('&')).join('\\\\')+'\\end{pmatrix}$';
const sg=x=>x<0?' − '+N(-x):' + '+N(x);
const co=(x,v)=>(x===1?'':x===-1?'−':N(x))+v;           // coefficient: 1x -> x
const tm=(x,v)=>(x<0?' − ':' + ')+(Math.abs(x)===1?'':N(Math.abs(x)))+v;
const dt=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const L=a=>'['+a.join(', ')+']';
const C=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const T3=[[1,2,2,3],[2,3,6,7],[1,4,8,9],[4,4,7,9],[2,6,9,11],[6,6,7,11]];
// Helpers for worked solutions. fx is the formula (or a rule in words), st the steps as 'what is done::TeX'.
const TX=String.raw,tp=x=>x<0?`(${N(x)})`:N(x),tp4=x=>x<0?`(${N(x,4)})`:N(x,4),tsg=x=>(x<0?'-':'+')+N(Math.abs(x)),teq=(x,d=3)=>(Math.abs(x-+x.toFixed(d))<1e-9?'=':'\\approx ')+N(x,d);
const tdot=(a,b)=>a.map((x,i)=>tp(x)+'\\cdot '+tp(b[i])).join('+'),tsq=a=>a.map(x=>tp(x)+'^2').join('+');
const G=[];
const g=(t,id,title,fn)=>G.push([t,id,title,fn]);
// a: answer, d: wrong answers, f: formatter for numbers, s: solution
// ---------- vectors
g('la','g-cos','Document search',r=>{let t,a,u,b;do{t=r.p(T3);a=r.sh(t.slice(0,3));u=r.p(T3);b=r.sh(u.slice(0,3))}while(V(a)===V(b));const k=dt(a,b),c=k/(t[3]*u[3]);return{q:`Two documents have word vectors ${V(a)} and ${V(b)}. What is their cosine similarity?`,a:c,d:[k/(t[3]+u[3]),k/(t[3]**2+u[3]**2),Math.sqrt(c)],f:x=>N(x,2),s:`The dot product is ${k}. The lengths are ${t[3]} and ${u[3]}. So cos = ${k}/${t[3]*u[3]} ≈ ${N(c,2)}.`,
 fx:TX`\cos\theta=\frac{a\cdot b}{|a|\,|b|}`,
 st:[TX`Dot product::a\cdot b=${tdot(a,b)}=${k}`,
  TX`Length of the first vector::|a|=\sqrt{${tsq(a)}}=${t[3]}`,
  TX`Length of the second vector::|b|=\sqrt{${tsq(b)}}=${u[3]}`,
  TX`Divide::\cos\theta=\frac{${k}}{${t[3]}\cdot ${u[3]}}${teq(c,2)}`]}});
g('la','g-dist','Nearest customer',r=>{const t=r.p([[3,4,0,5],[6,8,0,10],[2,3,6,7],[1,2,2,3],[4,4,7,9],[2,6,9,11]]),d=r.sh(t.slice(0,3)),a=[r.i(0,6),r.i(0,6),r.i(0,6)],b=a.map((x,i)=>x+d[i]);return{q:`A nearest-neighbor model compares customers ${V(a)} and ${V(b)}. What is the Euclidean distance between them?`,a:t[3],d:[d[0]+d[1]+d[2],t[3]**2,Math.max(...d)],s:`The difference is ${V(d)}. The squares add to ${t[3]**2}, and the root is ${t[3]}. Adding the differences without squaring gives the Manhattan distance.`,
 fx:TX`|b-a|=\sqrt{\sum_i(b_i-a_i)^2}`,
 st:[TX`Subtract::b-a=${V(d)}`,
  TX`Square and add::${tsq(d)}=${t[3]**2}`,
  TX`Take the root::\sqrt{${t[3]**2}}=${t[3]}`]}});
g('la','g-sproj','Force along a ramp',r=>{const t=r.p(T3.slice(0,4)),s=r.sh(t.slice(0,3)),v=[r.i(0,7),r.i(0,7),r.i(1,7)],k=dt(v,s);return{q:`A force ${V(v)} acts on a box that can only slide along ${V(s)}. What is the force component along the ramp?`,a:k/t[3],d:[k,k/t[3]**2,Math.hypot(...v)],f:x=>N(x,2),s:`Scalar projection = v·s/|s| = ${k}/${t[3]} ≈ ${N(k/t[3],2)}. Do not forget to divide by the length of s.`,
 fx:TX`\text{component}=\frac{v\cdot s}{|s|}`,
 st:[TX`Dot product::v\cdot s=${tdot(v,s)}=${k}`,
  TX`Length of the ramp direction::|s|=\sqrt{${tsq(s)}}=${t[3]}`,
  TX`Divide::\frac{${k}}{${t[3]}}${teq(k/t[3],2)}`]}});
const proj=r=>{const s=r.p([[3,4],[4,3],[1,2],[2,1],[1,1],[1,3]]),k=r.i(1,4),m=r.nz(-3,3),v=[k*s[0]-m*s[1],k*s[1]+m*s[0]];return{s,k,m,v,n:dt(s,s)}};
g('la','g-vproj','Wind along the runway',r=>{const{s,k,m,v,n}=proj(r);return{q:`The wind is ${V(v)} and the runway runs along ${V(s)}. Which vector is the wind along the runway?`,a:V([k*s[0],k*s[1]]),d:[V([-m*s[1],m*s[0]]),V([k*n*s[0],k*n*s[1]]),V([(k+1)*s[0],(k+1)*s[1]]),V([k*s[1],k*s[0]]),V([(k+2)*s[0],(k+2)*s[1]])],s:`v·s = ${k*n} and s·s = ${n}, so the projection is ${k} × ${V(s)} = ${V([k*s[0],k*s[1]])}. The rest, ${V([-m*s[1],m*s[0]])}, blows across the runway.`,
 fx:TX`\text{proj}=\frac{v\cdot s}{s\cdot s}\,s`,
 st:[TX`Wind times runway::v\cdot s=${tdot(v,s)}=${k*n}`,
  TX`Runway times itself::s\cdot s=${tsq(s)}=${n}`,
  TX`Scale factor::\frac{${k*n}}{${n}}=${k}`,
  TX`Scale the runway vector::${k}\cdot ${V(s)}=${V([k*s[0],k*s[1]])}`]}});
g('la','g-linedist','Distance to a road',r=>{const{s,k,m,v,n}=proj(r),a=Math.abs(m)*Math.sqrt(n);return{q:`A straight road passes through the origin along ${V(s)}. How far is a house at ${V(v)} from the road?`,a,d:[k*Math.sqrt(n),Math.hypot(...v),Math.abs(m)*n],f:x=>N(x,2),s:`The projection on the road is ${V([k*s[0],k*s[1]])}. The perpendicular part is ${V([-m*s[1],m*s[0]])}, with length ${N(a,2)}.`,
 fx:TX`\text{distance}=\left|v-\frac{v\cdot s}{s\cdot s}\,s\right|`,
 st:[TX`Scale factor::\frac{v\cdot s}{s\cdot s}=\frac{${tdot(v,s)}}{${tsq(s)}}=\frac{${k*n}}{${n}}=${k}`,
  TX`Closest point on the road::${k}\cdot ${V(s)}=${V([k*s[0],k*s[1]])}`,
  TX`Perpendicular part::${V(v)}-${V([k*s[0],k*s[1]])}=${V([-m*s[1],m*s[0]])}`,
  TX`Its length::\sqrt{${tsq([-m*s[1],m*s[0]])}}${teq(a,2)}`]}});
g('la','g-orthcoord','Rotated map grid',r=>{const[p,q]=r.p([[1,2],[2,1],[1,3],[3,4],[1,1]]),a=r.nz(-4,4),b=r.nz(-4,4),v=[a*p-b*q,a*q+b*p],n=p*p+q*q;return{q:`A map uses the perpendicular axes ${V([p,q])} and ${V([-q,p])}. What are the coordinates of ${V(v)} on these axes?`,a:V([a,b]),d:[V([b,a]),V([a*n,b*n]),V([a,-b]),V([-a,b]),V([a+1,b]),V([a,b+1])],s:`The axes are orthogonal, so divide each dot product by ${n}: ${a*n}/${n} = ${a} and ${b*n}/${n} = ${b}.`,
 fx:TX`c_i=\frac{v\cdot b_i}{b_i\cdot b_i}`,
 st:[TX`Both axes have the same squared length::b_i\cdot b_i=${p}^2+${q}^2=${n}`,
  TX`First coordinate::\frac{${tdot(v,[p,q])}}{${n}}=\frac{${N(a*n)}}{${n}}=${N(a)}`,
  TX`Second coordinate::\frac{${tdot(v,[-q,p])}}{${n}}=\frac{${N(b*n)}}{${n}}=${N(b)}`]}});
g('la','g-basis','Mixing two blends',r=>{let B;do B=[[r.i(1,4),r.i(1,4)],[r.i(1,4),r.i(1,4)]];while(B[0][0]*B[1][1]===B[0][1]*B[1][0]);const x=r.i(1,6),y=r.i(1,6),w=[x*B[0][0]+y*B[1][0],x*B[0][1]+y*B[1][1]];return{q:`One unit of blend 1 has ${B[0][0]} g protein and ${B[0][1]} g fat. One unit of blend 2 has ${B[1][0]} g and ${B[1][1]} g. How many units of blends 1 and 2 give ${w[0]} g protein and ${w[1]} g fat?`,a:V([x,y]),d:[V([y,x]),V([x+1,y]),V([x,y+1]),V([x+1,y+1]),V([x+2,y])],s:`This is a change of basis. Substituting options is fastest: ${x}${V(B[0])} + ${y}${V(B[1])} = ${V(w)}.`,
 fx:TX`x\,b_1+y\,b_2=v\;\Rightarrow\;x=\frac{\det(v,b_2)}{\det(b_1,b_2)},\;\;y=\frac{\det(b_1,v)}{\det(b_1,b_2)}`,
 st:[TX`Protein and fat equations::${B[0][0]}x+${B[1][0]}y=${w[0]},\quad ${B[0][1]}x+${B[1][1]}y=${w[1]}`,
  TX`Determinant::${B[0][0]}\cdot ${B[1][1]}-${B[1][0]}\cdot ${B[0][1]}=${N(B[0][0]*B[1][1]-B[1][0]*B[0][1])}`,
  TX`Blend 1::x=\frac{${w[0]}\cdot ${B[1][1]}-${B[1][0]}\cdot ${w[1]}}{${N(B[0][0]*B[1][1]-B[1][0]*B[0][1])}}=${x}`,
  TX`Blend 2::y=\frac{${B[0][0]}\cdot ${w[1]}-${B[0][1]}\cdot ${w[0]}}{${N(B[0][0]*B[1][1]-B[1][0]*B[0][1])}}=${y}`]}});
g('la','g-depk','A redundant sensor',r=>{const a=[1,r.i(0,3),r.i(1,5)],b=[0,1,r.i(1,5)],p=r.i(1,3),q=r.nz(-2,3),c=a.map((x,i)=>p*x+q*b[i]);return{q:`Three sensors have weight vectors ${V(a)}, ${V(b)} and (${c[0]}, ${c[1]}, k). For which k does the third add no new information?`,a:c[2],d:[c[2]+1,c[2]-1,a[2]+b[2],p+q],s:`It must be a combination of the first two. The first two entries force ${p} of the first and ${q} of the second. So k = ${p}·${a[2]}${sg(q*b[2])} = ${c[2]}.`,
 fx:TX`s_3=x\,s_1+y\,s_2`,
 st:[TX`First entries::x\cdot 1+y\cdot 0=${c[0]}\;\Rightarrow\;x=${p}`,
  TX`Second entries::${p}\cdot ${a[1]}+y\cdot 1=${N(c[1])}\;\Rightarrow\;y=${N(q)}`,
  TX`Third entries::k=${p}\cdot ${a[2]}+${tp(q)}\cdot ${b[2]}=${N(c[2])}`]}});
g('la','g-area','Scaling an image',r=>{let a,b,c,d,D;do{a=r.i(1,6);b=r.i(-3,4);c=r.i(-3,4);d=r.i(1,6);D=a*d-b*c}while(Math.abs(D)<2||!b||!c);const A=r.i(1,5);return{q:`A shape of area ${A} cm² is transformed by the matrix ${M([[a,b],[c,d]])}. What is its new area in cm²?`,a:Math.abs(D)*A,d:[Math.abs(a*d+b*c)*A,(a+d)*A,Math.abs(D)+A],s:`Area scales by |det| = |${a}·${d} − (${b})(${c})| = ${Math.abs(D)}. Then ${Math.abs(D)} × ${A} = ${Math.abs(D)*A}.`,
 fx:TX`\text{new area}=|ad-bc|\cdot\text{old area}`,
 st:[TX`Determinant::${a}\cdot ${d}-${tp(b)}\cdot ${tp(c)}=${N(D)}`,
  TX`Drop the sign::|${N(D)}|=${Math.abs(D)}`,
  TX`Scale the area::${Math.abs(D)}\cdot ${A}=${Math.abs(D)*A}`]}});
g('la','g-det3','Volume of a box',r=>{const m=[0,1,2].map(()=>[r.i(-2,3),r.i(-2,3),r.i(0,4)]),c=(a,b,c,d)=>a*d-b*c,x=c(m[1][1],m[1][2],m[2][1],m[2][2]),y=c(m[1][0],m[1][2],m[2][0],m[2][2]),z=c(m[1][0],m[1][1],m[2][0],m[2][1]),D=m[0][0]*x-m[0][1]*y+m[0][2]*z;return{q:`What is the determinant of ${M(m)}?`,a:D,d:[m[0][0]*x+m[0][1]*y+m[0][2]*z,-D,m[0][0]*m[1][1]*m[2][2],D+2],s:`Expand along the top row: ${m[0][0]}(${x}) − (${m[0][1]})(${y}) + ${m[0][2]}(${z}) = ${D}. The middle term takes a minus sign.`,
 fx:TX`\det\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix}=a(ei-fh)-b(di-fg)+c(dh-eg)`,
 st:[TX`First bracket::ei-fh=${tp(m[1][1])}\cdot ${tp(m[2][2])}-${tp(m[1][2])}\cdot ${tp(m[2][1])}=${N(x)}`,
  TX`Second bracket::di-fg=${tp(m[1][0])}\cdot ${tp(m[2][2])}-${tp(m[1][2])}\cdot ${tp(m[2][0])}=${N(y)}`,
  TX`Third bracket::dh-eg=${tp(m[1][0])}\cdot ${tp(m[2][1])}-${tp(m[1][1])}\cdot ${tp(m[2][0])}=${N(z)}`,
  TX`Combine::${tp(m[0][0])}\cdot ${tp(x)}-${tp(m[0][1])}\cdot ${tp(y)}+${tp(m[0][2])}\cdot ${tp(z)}=${N(D)}`]}});
g('la','g-solve','Ticket prices',r=>{let a,b,c,d;do{a=r.i(1,5);b=r.i(1,5);c=r.i(1,5);d=r.i(1,5)}while(a*d===b*c);const x=r.i(4,15),y=r.i(2,9);return{q:`${a} adult and ${b} child tickets cost $${a*x+b*y}. ${c} adult and ${d} child tickets cost $${c*x+d*y}. What does one adult ticket cost, in dollars?`,a:x,d:[y,x+1,x-1,x+y],s:`Solve the 2×2 system. Adult = (${d}·${a*x+b*y} − ${b}·${c*x+d*y})/(${a}·${d} − ${b}·${c}) = ${x}. A child ticket is $${y}.`,
 fx:TX`ax+by=e,\;cx+dy=f\;\Rightarrow\;x=\frac{de-bf}{ad-bc}`,
 st:[TX`Let x be the adult price and y the child price::${a}x+${b}y=${a*x+b*y},\quad ${c}x+${d}y=${c*x+d*y}`,
  TX`Determinant::${a}\cdot ${d}-${b}\cdot ${c}=${N(a*d-b*c)}`,
  TX`Adult price::x=\frac{${d}\cdot ${a*x+b*y}-${b}\cdot ${c*x+d*y}}{${N(a*d-b*c)}}=\frac{${N(d*(a*x+b*y)-b*(c*x+d*y))}}{${N(a*d-b*c)}}=${x}`,
  TX`Check with the first equation::${a}\cdot ${x}+${b}\cdot ${y}=${a*x+b*y}`]}});
g('la','g-shape','Cost of a matrix product',r=>{const[m,n,p]=r.sh([2,3,4,5,6,8,10]);return{q:`You multiply a ${m}×${n} matrix by a ${n}×${p} matrix in the standard way. How many scalar multiplications does it take?`,a:m*n*p,d:[m*p,m*n+n*p,m*n*n*p],s:`The result is ${m}×${p}, and each of its ${m*p} entries needs ${n} multiplications. That makes ${m*n*p}.`,
 fx:TX`(m\times n)(n\times p)\;\text{needs}\;m\cdot n\cdot p\;\text{multiplications}`,
 st:[TX`Size of the result::${m}\times ${p}=${m*p}\text{ entries}`,
  TX`Each entry is a dot product of length::n=${n}`,
  TX`Multiply::${m}\cdot ${n}\cdot ${p}=${m*n*p}`]}});
g('la','g-compose','Order of operations',r=>{const k=r.i(2,4),x=r.i(1,5),y=r.i(1,5);return{q:`A graphics program first multiplies x by ${k}, then rotates by 90° counterclockwise. Where does ${V([x,y])} go?`,a:V([-y,k*x]),d:[V([-k*y,x]),V([k*x,-y]),V([y,k*x]),V([-y,x]),V([y,-k*x])],s:`Stretching gives ${V([k*x,y])}. The rotation sends (x, y) to (−y, x), giving ${V([-y,k*x])}. Doing the rotation first would give ${V([-k*y,x])}.`,
 fx:TX`\text{result}=R\,(S\,v),\quad S=\begin{pmatrix}${k}&0\\0&1\end{pmatrix},\;R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}`,
 st:[TX`Stretch first::S\,v=(${k}\cdot ${x},\;${y})=${V([k*x,y])}`,
  TX`Then rotate, which sends (x, y) to (−y, x)::R\,${V([k*x,y])}=${V([-y,k*x])}`]}});
g('la','g-perp','Right-angle joint',r=>{const a=r.nz(-4,4),b=r.i(1,5),c=r.i(1,4),k=r.nz(-5,5),d=-(c*k),A=[c,a,b],t=[k,0,0];t[1]=r.nz(-4,4);let rem=d-a*t[1];if(rem%b){t[1]=b*r.s();rem=d-a*t[1]}if(rem%b)return G.find(x=>x[1]==='g-perp')[3](r);const z=rem/b;return{q:`Two beams point along ${V(A)} and (${t[0]}, ${t[1]}, k). Which k makes them meet at a right angle?`,a:z,d:[-z,z+1,z-1,z+2],s:`The dot product must be 0: ${c*t[0]}${sg(a*t[1])} + ${b}k = 0, so k = ${N(z)}.`,
 fx:TX`u\perp v\;\Leftrightarrow\;u\cdot v=0`,
 st:[TX`Write the dot product::${tp(c)}\cdot ${tp(t[0])}+${tp(a)}\cdot ${tp(t[1])}+${b}k=0`,
  TX`Add the known part::${N(c*t[0]+a*t[1])}+${b}k=0`,
  TX`Solve::k=\frac{${N(-(c*t[0]+a*t[1]))}}{${b}}=${N(z)}`]}});
g('la','g-norm1','Three ways to measure size',r=>{const[a,b]=r.sh(r.p([[3,4],[6,8],[5,12],[8,15]])),v=[a*r.s(),b*r.s()],w=r.p(['L1','L∞']),n=Math.hypot(a,b);return{q:`A weight vector is ${V(v)}. What is its ${w} norm?`,a:w==='L1'?a+b:Math.max(a,b),d:[n,w==='L1'?Math.max(a,b):a+b,Math.abs(v[0]+v[1]),a*a+b*b],s:`L1 adds absolute values (${a+b}). L2 is the usual length (${n}). L∞ is the largest absolute value (${Math.max(a,b)}).`,
 fx:TX`${w==='L1'?'|v|_1=|v_1|+|v_2|':'|v|_\\infty=\\max(|v_1|,|v_2|)'}`,
 st:[TX`Absolute values::|v_1|=${Math.abs(v[0])},\quad|v_2|=${Math.abs(v[1])}`,
  ...(w==='L1'?[TX`Add them::${Math.abs(v[0])}+${Math.abs(v[1])}=${a+b}`]:[]),
  ...(w!=='L1'?[TX`Take the larger::\max(${Math.abs(v[0])},${Math.abs(v[1])})=${Math.max(a,b)}`]:[])]}});
g('la','g-nullity','Hidden freedom',r=>{const n=r.i(5,9),k=r.i(2,4),m=r.p([3,4,6].filter(x=>x>=k&&x!==n));return{q:`A ${m}×${n} matrix has rank ${k}. How many independent solutions does Ax = 0 have?`,a:n-k,d:[Math.abs(m-k),k,n-m,n],s:`Rank + nullity = number of columns, so the nullity is ${n} − ${k} = ${n-k}. The number of rows does not matter.`,
 fx:TX`\text{nullity}=n-\text{rank}`,
 st:[TX`Count the columns::n=${n}`,
  TX`Subtract the rank::${n}-${k}=${n-k}`]}});
g('la','g-linmap','Map from two clicks',r=>{const a=[r.i(-3,4),r.i(-3,4)],b=[r.i(-3,4),r.nz(-3,4)],x=r.nz(-3,4),y=r.nz(-3,4),o=[x*a[0]+y*b[0],x*a[1]+y*b[1]],w=[y*a[0]+x*b[0],y*a[1]+x*b[1]];return{q:`A linear map sends (1, 0) to ${V(a)} and (0, 1) to ${V(b)}. Where does it send ${V([x,y])}?`,a:V(o),d:[V(w),V([o[0]+1,o[1]]),V([o[1],o[0]]),V([x*a[0]+y*a[1],x*b[0]+y*b[1]]),V([o[0],o[1]-1]),V([o[0]-1,o[1]+1])],s:`Linear maps preserve combinations: ${N(x)}${V(a)} + (${N(y)})${V(b)} = ${V(o)}. The two images are the columns of the matrix.`,
 fx:TX`T(x,y)=x\,T(1,0)+y\,T(0,1)`,
 st:[TX`Scale the first image::${tp(x)}\cdot ${V(a)}=${V([x*a[0],x*a[1]])}`,
  TX`Scale the second image::${tp(y)}\cdot ${V(b)}=${V([y*b[0],y*b[1]])}`,
  TX`Add::${V([x*a[0],x*a[1]])}+${V([y*b[0],y*b[1]])}=${V(o)}`]}});
g('la','g-reflect','Mirror on a slant',r=>{const{s,k,m,v}=proj(r),p=[k*s[0],k*s[1]],o=[2*p[0]-v[0],2*p[1]-v[1]];return{q:`A mirror lies along ${V(s)} through the origin. Where does the point ${V(v)} appear after reflection?`,a:V(o),d:[V([-v[0],-v[1]]),V(p),V([v[1],v[0]]),V([-o[0],-o[1]]),V([o[0]+1,o[1]])],s:`The projection on the mirror is ${V(p)}. Reflection keeps it and flips the rest: 2 × ${V(p)} − ${V(v)} = ${V(o)}.`,
 fx:TX`v'=2\,\frac{v\cdot s}{s\cdot s}\,s-v`,
 st:[TX`Scale factor::\frac{v\cdot s}{s\cdot s}=\frac{${tdot(v,s)}}{${tsq(s)}}=\frac{${N(dt(v,s))}}{${dt(s,s)}}=${k}`,
  TX`Point on the mirror::${k}\cdot ${V(s)}=${V(p)}`,
  TX`Double it and subtract the point::2\cdot ${V(p)}-${V(v)}=${V(o)}`]}});
// ---------- eigen
const eig2=r=>{for(;;){const x=r.i(-2,6),y=r.i(-2,6);if(x===y)continue;const a=r.i(-1,6),d=x+y-a,bc=a*d-x*y;if(!bc||Math.abs(d)>8)continue;const b=r.p([1,2,3].filter(k=>bc%k===0)),c=bc/b;if(Math.abs(c)>9)continue;return{x:Math.max(x,y),y:Math.min(x,y),A:[[a,b],[c,d]]}}};
g('eig','g-eigs','System modes',r=>{const{x,y,A}=eig2(r),t=x+y,D=x*y,P=(a,b)=>`${N(Math.max(a,b))} and ${N(Math.min(a,b))}`;return{q:`What are the eigenvalues of ${M(A)}?`,a:P(x,y),d:[P(-x,-y),P(A[0][0],A[1][1]),P(x+1,y-1),P(x+1,y),P(t,D),P(x,y-1)],s:`Trace = ${N(t)} and det = ${N(D)}. So λ²${tm(-t,'λ')}${sg(D)} = 0, giving ${P(x,y)}. Check that they add to ${N(t)} and multiply to ${N(D)}.`.replace('λ²− 0λ','λ²').replace(/ [+−] 0λ/,''),
 fx:TX`\lambda^2-(\operatorname{tr}A)\,\lambda+\det A=0`,
 st:[TX`Trace::${tp(A[0][0])}+${tp(A[1][1])}=${N(t)}`,
  TX`Determinant::${tp(A[0][0])}\cdot ${tp(A[1][1])}-${tp(A[0][1])}\cdot ${tp(A[1][0])}=${N(D)}`,
  TX`Equation::\lambda^2${t?tsg(-t)+'\\lambda':''}${D?tsg(D):''}=0`,
  TX`Two numbers with that sum and product::${N(x)}+${tp(y)}=${N(t)},\quad ${N(x)}\cdot ${tp(y)}=${N(D)}`,
  TX`Eigenvalues::\lambda=${N(x)}\;\text{ and }\;\lambda=${N(y)}`]}});
g('eig','g-eigvec','Spot the eigenvector',r=>{let p,q,x,y,A;do{p=r.i(-1,2);q=r.nz(-2,2);x=r.i(-2,5);y=r.i(-2,5);const c=[[1,p],[q,p*q+1]],i=[[p*q+1,-p],[-q,1]];A=[0,1].map(a=>[0,1].map(b=>c[a][0]*x*i[0][b]+c[a][1]*y*i[1][b]))}while(x===y);const v=[1,q],is=w=>{const z=[dt(A[0],w),dt(A[1],w)];return z[0]*w[1]===z[1]*w[0]},ds=r.sh([[1,0],[0,1],[1,1],[1,-1],[2,1],[1,2],[1,3],[3,1],[2,-1],[1,-2],[3,2]]).filter(w=>!is(w)).slice(0,4).map(V);return{q:`Which vector keeps its direction under ${M(A)}?`,a:V(v),d:ds,s:`Multiply and compare: the matrix sends ${V(v)} to ${V([x,x*q])}, which is ${N(x)} times ${V(v)}. So λ = ${N(x)}. The other options turn.`,
 fx:TX`A\,v=\lambda\,v`,
 st:[TX`Multiply the first row by ${V(v)}::${tdot(A[0],v)}=${N(x)}`,
  TX`Multiply the second row::${tdot(A[1],v)}=${N(x*q)}`,
  TX`Compare with the original::${V([x,x*q])}=${N(x)}\cdot ${V(v)}\;\Rightarrow\;\lambda=${N(x)}`,
  TX`Do the same with the other options. None of them comes out as a multiple of itself.`]}});
g('eig','g-eigop','Transformed eigenvalues',r=>{const x=r.i(2,5),y=-r.i(1,3),k=r.i(2,4),m=r.p(['p','s','i']),P=(a,b)=>`${N(a)} and ${N(b)}`;const o={p:[`A${k===2?'²':k===3?'³':'⁴'}`,P(x**k,y**k),`Powers of A raise each eigenvalue to the same power.`],s:[`A + ${k}I`,P(x+k,y+k),`Adding kI shifts every eigenvalue by k.`],i:['A⁻¹',P(1/x,1/y),`The inverse has the reciprocals.`]}[m];return{q:`A has eigenvalues ${x} and ${N(y)}. What are the eigenvalues of ${o[0]}?`,a:o[1],d:[P(x*k,y*k),P(x**k,y**k),P(x+k,y+k),P(1/x,1/y),P(-x,-y)].filter(z=>z!==o[1]),s:o[2]+` That gives ${o[1]}. The eigenvectors do not change.`,
 fx:TX`${({p:'\\lambda(A^n)=\\lambda(A)^n',s:'\\lambda(A+kI)=\\lambda(A)+k',i:'\\lambda(A^{-1})=\\frac{1}{\\lambda(A)}'})[m]}`,
 st:[TX`First eigenvalue::${m==='p'?x+'^'+k+'='+N(x**k):m==='s'?x+'+'+k+'='+N(x+k):'\\frac{1}{'+x+'}'+teq(1/x)}`,
  TX`Second eigenvalue::${m==='p'?tp(y)+'^'+k+'='+N(y**k):m==='s'?N(y)+'+'+k+'='+N(y+k):'\\frac{1}{'+N(y)+'}'+teq(1/y)}`]}});
g('eig','g-detpow','Volume after repeats',r=>{const x=r.i(2,4),y=r.nz(-3,3),k=r.i(2,3),D=(x*y)**k;return{q:`A 2×2 matrix has eigenvalues ${x} and ${N(y)}. What is det(A${k===2?'²':'³'})?`,a:D,d:[-D,x*y,(x+y)**k,k*x*y,x*y+k],s:`det A = ${x} × ${N(y)} = ${N(x*y)}. Then det(Aⁿ) = (det A)ⁿ = ${N(D)}.`,
 fx:TX`\det A=\lambda_1\lambda_2,\quad\det(A^n)=(\det A)^n`,
 st:[TX`Determinant of A::${x}\cdot ${tp(y)}=${N(x*y)}`,
  TX`Raise it to the power::${tp(x*y)}^${k}=${N(D)}`]}});
g('eig','g-tripow','Entry of a matrix power',r=>{const a=r.i(1,2),d=r.i(a+1,4),b=r.i(1,3),n=r.i(3,4),e=b*(d**n-a**n)/(d-a);return{q:`A = ${M([[a,b],[0,d]])}. What is the top-right entry of A${n===3?'³':'⁴'}?`,a:e,d:[b**n,n*b,d**n,a**n+b,e+b],s:`For a 2×2 upper triangular matrix it is b(dⁿ − aⁿ)/(d − a) = ${b}(${d**n} − ${a**n})/${d-a} = ${e}. You can also multiply step by step.`,
 fx:TX`\begin{pmatrix}a&b\\0&d\end{pmatrix}^n\text{ has top-right entry }\;b\,\frac{d^n-a^n}{d-a}`,
 st:[TX`Powers of the diagonal::${d}^${n}=${d**n},\quad ${a}^${n}=${a**n}`,
  TX`Put them in::${b}\cdot\frac{${d**n}-${a**n}}{${d}-${a}}=${b}\cdot ${N((d**n-a**n)/(d-a))}`,
  TX`Result::${N(e)}`]}});
g('eig','g-steady','Bike sharing',r=>{const[p,q]=r.p([[5,10],[10,20],[10,5],[20,30],[10,30],[30,10],[4,6],[15,5],[20,5]]),n=r.i(2,9)*(p+q)*(p+q>30?10:20),a=n*q/(p+q);return{q:`Each day ${p}% of the bikes at station X move to Y, and ${q}% of those at Y move to X. There are ${n} bikes. How many are at X in the long run?`,a,d:[n*p/(p+q),n/2===a?n/3:n/2,n*(100-p)/100,n*q/100],f:x=>N(Math.round(x)),s:`At steady state the flows match: ${p}x = ${q}y. So X holds ${q}/(${p} + ${q}) of the bikes, which is ${N(a)}.`,
 fx:TX`x=N\cdot\frac{q}{p+q}`,
 st:[TX`Flows out of X and back must match::${p}\%\cdot x=${q}\%\cdot y`,
  TX`Share of X::\frac{${q}}{${p}+${q}}${teq(q/(p+q))}`,
  TX`Multiply by all bikes::${N(n)}\cdot\frac{${q}}{${p+q}}=${N(Math.round(a))}`]}});
g('eig','g-mixrate','How fast it settles',r=>{const p=r.i(1,4)/10,q=r.i(1,4)/10+.05*(r.i(0,1)),l=1-p-q;return{q:`Users leave app X for Y with probability ${N(p)} a month and return with probability ${N(q)}. By what factor does the distance from the steady state shrink each month?`,a:l,d:[1-p,1-q,p+q,p*q],s:`The transition matrix has eigenvalues 1 and 1 − p − q = ${N(l)}. The second one controls how fast the system settles.`,
 fx:TX`\lambda_1=1,\quad\lambda_2=1-p-q`,
 st:[TX`Trace of the transition matrix::(1-p)+(1-q)=${N(2-p-q)}`,
  TX`One eigenvalue is always 1, so subtract it::${N(2-p-q)}-1=${N(l)}`,
  TX`The distance from the steady state is multiplied by this number each month.`]}});
g('eig','g-prdamp','PageRank with damping',r=>{const n=r.p([4,5,8,10]),d=r.p([.8,.85,.9]),a=r.i(1,4)/10,b=r.i(1,3)/10,k=r.i(2,4),sh=a/k+b,x=(1-d)/n+d*sh;return{q:`There are ${n} pages and d = ${d}. Your page is linked by P (rank ${a}, ${k} outgoing links) and Q (rank ${b}, 1 outgoing link). What is its next rank?`,a:x,d:[sh,d*sh,(1-d)+d*sh,(1-d)/n+d*(a+b)],s:`Link share = ${a}/${k} + ${b} = ${N(sh)}. Next rank = (1 − ${d})/${n} + ${d} × ${N(sh)} ≈ ${N(x)}.`,
 fx:TX`r=\frac{1-d}{n}+d\sum_j\frac{r_j}{k_j}`,
 st:[TX`Rank arriving through links::\frac{${a}}{${k}}+\frac{${b}}{1}${teq(sh,5)}`,
  TX`Random jump part::\frac{1-${d}}{${n}}${teq((1-d)/n,5)}`,
  TX`Add both::${N((1-d)/n,5)}+${d}\cdot ${N(sh,5)}${teq(x)}`]}});
g('eig','g-pr3','Ranking three pages',r=>{const[A,B,D]=r.sh(['News','Shop','Blog']),o=r.p([0,1,2]),z=[[`${A} links to ${B} and ${D}. ${B} links to ${D}. ${D} links to ${A}`,[.4,.2,.4],`${B} gets half of ${A}. ${A} gets all of ${D}.`],[`${A} links to ${B} and ${D}. ${B} links to ${A}. ${D} links to ${A} and ${B}`,[4/9,3/9,2/9],`${D} gets half of ${A}, and ${B} gets half of ${A} plus half of ${D}.`],[`${A} links to ${B}. ${B} links to ${D}. ${D} links to ${A} and ${B}`,[.2,.4,.4],`${D} gets all of ${B}, and ${A} gets half of ${D}.`]][o],w=r.i(0,2),n=[A,B,D][w];return{q:`${z[0]}. Without damping, what is the PageRank of ${n}?`,a:z[1][w],d:[.2,.4,4/9,3/9,2/9,.25,.5].filter(x=>Math.abs(x-z[1][w])>.02),s:`Solve r = Lr with the ranks adding to 1. ${z[2]} The ranks are ${A} ${N(z[1][0])}, ${B} ${N(z[1][1])} and ${D} ${N(z[1][2])}.`,
 fx:TX`r=L\,r,\quad\sum_i r_i=1`,
 st:[...(o===0?[TX`Write what each page receives::\text{${A}}=\text{${D}},\quad\text{${B}}=\tfrac12\text{${A}}`]:[]),
  ...(o===1?[TX`Write what each page receives::\text{${D}}=\tfrac12\text{${A}},\quad\text{${B}}=\tfrac12\text{${A}}+\tfrac12\text{${D}}=\tfrac34\text{${A}}`]:[]),
  ...(o===2?[TX`Write what each page receives::\text{${D}}=\text{${B}},\quad\text{${A}}=\tfrac12\text{${D}}`]:[]),
  TX`Ratio of ${A} : ${B} : ${D}::${['2:1:2','4:3:2','1:2:2'][o]}`,
  TX`Divide by the sum so the ranks add to 1::\text{${n}}=\frac{${[[2,1,2],[4,3,2],[1,2,2]][o][w]}}{${[5,9,5][o]}}${teq(z[1][w])}`]}});
g('eig','g-third','Missing eigenvalue',r=>{const a=r.i(1,6),b=r.i(-3,5),c=r.nz(-4,6),m=r.p([0,1])&&a*b;return {...(m?{q:`A 3×3 matrix has determinant ${N(a*b*c)} and two of its eigenvalues are ${a} and ${N(b)}. What is the third?`,a:c,d:[-c,a*b*c-a-b,a+b,c+1],s:`The eigenvalues multiply to the determinant: ${N(a*b*c)} / (${a} × ${N(b)}) = ${N(c)}.`}:{q:`A 3×3 matrix has trace ${N(a+b+c)} and two of its eigenvalues are ${a} and ${N(b)}. What is the third?`,a:c,d:[-c,a+b,a+b+2*c,c+1],s:`The eigenvalues add to the trace: ${N(a+b+c)} − ${a} − (${N(b)}) = ${N(c)}.`}),
 fx:TX`${m?'\\lambda_1\\lambda_2\\lambda_3=\\det A':'\\lambda_1+\\lambda_2+\\lambda_3=\\operatorname{tr}A'}`,
 st:[...(m?[TX`Product of the two known eigenvalues::${a}\cdot ${tp(b)}=${N(a*b)}`]:[]),
  ...(m?[TX`Divide the determinant by it::\lambda_3=\frac{${N(a*b*c)}}{${N(a*b)}}=${N(c)}`]:[]),
  ...(!m?[TX`Sum of the two known eigenvalues::${a}+${tp(b)}=${N(a+b)}`]:[]),
  ...(!m?[TX`Subtract it from the trace::\lambda_3=${N(a+b+c)}-${tp(a+b)}=${N(c)}`]:[])]}});
g('eig','g-growth','Long-run growth',r=>{let o;do o=eig2(r);while(o.x<2||Math.abs(o.y)>=o.x||o.A[1][0]<1||o.A[0][0]<0||o.A[1][1]<0);const{x,y,A}=o;return{q:`Two species follow the yearly update ${M(A)}. By what factor does the population eventually grow each year?`,a:x,d:[x+y,x*y,y,x+1],s:`The eigenvalues are ${N(x)} and ${N(y)}. The largest one dominates in the long run.`,
 fx:TX`\lambda^2-(\operatorname{tr}A)\,\lambda+\det A=0,\quad\text{growth}=\lambda_{\max}`,
 st:[TX`Trace::${A[0][0]}+${A[1][1]}=${N(x+y)}`,
  TX`Determinant::${A[0][0]}\cdot ${A[1][1]}-${A[0][1]}\cdot ${A[1][0]}=${N(x*y)}`,
  TX`Solve::\lambda=${N(x)}\;\text{ or }\;\lambda=${N(y)}`,
  TX`After many years the part with the largest eigenvalue outgrows the other::\lambda_{\max}=${N(x)}`]}});
// ---------- calculus
g('calc','g-rate','Server load',r=>{const a=r.i(1,5),b=r.nz(-6,6),c=r.i(5,30),t=r.i(1,5);return{q:`Server load follows Q(t) = ${co(a,'t²')}${tm(b,'t')} + ${c}. How fast is it changing at t = ${t}?`,a:2*a*t+b,d:[a*t*t+b*t+c,2*a*t,a*t+b,2*a*t+b+c],s:`Q′(t) = ${2*a}t${sg(b)}. At t = ${t} that is ${N(2*a*t+b)}. The value of Q itself is the load, not the rate.`,
 fx:TX`\frac{d}{dt}\left(at^2+bt+c\right)=2at+b`,
 st:[TX`Differentiate::Q'(t)=${2*a}t${tsg(b)}`,
  TX`Put in t = ${t}::${2*a}\cdot ${t}${tsg(b)}=${N(2*a*t+b)}`]}});
g('calc','g-maxprofit','Best price',r=>{const a=r.i(1,4),x=r.i(3,15),b=2*a*x,c=r.i(10,90);return{q:`Profit at price x is P(x) = ${co(-a,'x²')} + ${b}x − ${c}. Which price gives the highest profit?`,a:x,d:[2*x,a*x*x-c,b,x+a],s:`P′(x) = −${2*a}x + ${b} = 0 gives x = ${x}. P″ is negative, so it is a maximum of ${N(a*x*x-c)}.`,
 fx:TX`P'(x)=0,\quad P''(x)<0`,
 st:[TX`Differentiate::P'(x)=-${2*a}x+${b}`,
  TX`Set it to zero::x=\frac{${b}}{${2*a}}=${x}`,
  TX`Check that it is a maximum::P''(x)=-${2*a}<0`]}});
g('calc','g-neuron','Backpropagation through a neuron',r=>{const w=r.i(1,4),x=r.i(2,5),b=r.i(-3,3),e=r.nz(-4,4),z=w*x+b,y=z-e;return{q:`A neuron predicts ŷ = wx + b with w = ${w}, x = ${x}, b = ${N(b)}. The target is y = ${N(y)} and the loss is (ŷ − y)². What is ∂L/∂w?`,a:2*e*x,d:[2*e,e*x,e*e*x,-2*e*x],s:`ŷ = ${z}, so ∂L/∂ŷ = 2(${z} − (${N(y)})) = ${N(2*e)}. Multiply by x = ${x} to get ${N(2*e*x)}.`,
 fx:TX`\frac{\partial L}{\partial w}=\frac{\partial L}{\partial\hat y}\cdot\frac{\partial\hat y}{\partial w}=2(\hat y-y)\cdot x`,
 st:[TX`Prediction::\hat y=${w}\cdot ${x}${tsg(b)}=${N(z)}`,
  TX`Error::\hat y-y=${N(z)}-${tp(y)}=${N(e)}`,
  TX`First factor::2\cdot ${tp(e)}=${N(2*e)}`,
  TX`Multiply by x::${tp(2*e)}\cdot ${x}=${N(2*e*x)}`]}});
g('calc','g-gdk','Several training steps',r=>{const[a,e]=r.p([[1,.1],[2,.1],[1,.2],[2,.2],[1,.25],[3,.1]]),k=r.i(2,3),w=r.p([5,10,20]),m=1-2*a*e,v=w*m**k;return{q:`You minimize f(w) = ${co(a,'w²')} from w = ${w} with learning rate ${e}. What is w after ${k} steps?`,a:v,d:[w*m,w*(1-a*e)**k,w-k*2*a*e*w,0],s:`The gradient is ${2*a}w, so each step multiplies w by 1 − ${e} × ${2*a} = ${N(m)}. After ${k} steps w = ${w} × ${N(m)}${k===2?'²':'³'} = ${N(v)}.`,
 fx:TX`w\leftarrow w-\eta\,f'(w)`,
 st:[TX`Gradient::f'(w)=${2*a}w`,
  TX`One step::w\leftarrow w-${e}\cdot ${2*a}w=${N(m)}\,w`,
  TX`After ${k} steps::${w}\cdot ${tp(m)}^${k}=${N(v)}`]}});
g('calc','g-lrlimit','Learning rate limit',r=>{const a=r.p([1,2,4,5,8,10]);return{q:`You run gradient descent on f(w) = ${co(a,'w²')}. Above which learning rate does it diverge?`,a:1/a,d:[1/(2*a),2/a,a,4/a],s:`Each step multiplies w by 1 − ${2*a}η. Convergence needs this to stay between −1 and 1, so η < ${N(1/a)}. At half of that it reaches the minimum in one step.`,
 fx:TX`w\leftarrow(1-2a\eta)\,w,\quad\text{converges if }|1-2a\eta|<1`,
 st:[TX`Gradient::f'(w)=${2*a}w`,
  TX`Factor per step::1-${2*a}\eta`,
  TX`The factor must stay above −1::1-${2*a}\eta>-1`,
  TX`Solve::\eta<\frac{2}{${2*a}}=${N(1/a)}`]}});
g('calc','g-integral','Total traffic',r=>{const a=2*r.i(1,4),b=r.i(1,6),T=r.i(2,5);return{q:`Visits arrive at a rate of ${a}t + ${b} thousand per hour. How many thousand arrive in the first ${T} hours?`,a:a*T*T/2+b*T,d:[a*T+b,a*T*T+b*T,(a*T+b)*T,a*T*T/2],s:`The integral from 0 to ${T} is ${a/2}t² + ${b}t = ${a*T*T/2} + ${b*T} = ${a*T*T/2+b*T}.`,
 fx:TX`\int_0^T(at+b)\,dt=\frac a2T^2+bT`,
 st:[TX`Antiderivative::${a/2}t^2+${b}t`,
  TX`Put in T = ${T}::${a/2}\cdot ${T}^2+${b}\cdot ${T}=${N(a*T*T/2)}+${b*T}`,
  TX`Add::${N(a*T*T/2+b*T)}`]}});
g('calc','g-fence','Fence by a river',r=>{const P=r.i(2,12)*20;return{q:`You have ${P} m of fence for three sides of a rectangle. A river forms the fourth side. What is the largest area in m²?`,a:P*P/8,d:[P*P/16,P*P/4,Math.round(P*P/9)],s:`The area is x(${P} − 2x). The derivative ${P} − 4x = 0 gives x = ${P/4} and the long side ${P/2}, so the area is ${N(P*P/8)}. Fencing all four sides would give ${N(P*P/16)}.`,
 fx:TX`A(x)=x\,(L-2x),\quad A'(x)=L-4x=0`,
 st:[TX`Let x be each short side. The long side is then::${P}-2x`,
  TX`Differentiate the area and set it to zero::${P}-4x=0\;\Rightarrow\;x=${N(P/4)}`,
  TX`Long side::${P}-2\cdot ${N(P/4)}=${N(P/2)}`,
  TX`Area::${N(P/4)}\cdot ${N(P/2)}=${N(P*P/8)}`]}});
const quad=r=>({a:r.i(1,3),b:r.nz(-4,5),c:r.i(1,3)});const qs=(a,b,c)=>`${co(a,'x²')}${tm(b,'xy')}${tm(c,'y²')}`;
g('calc','g-descent','Which way to step',r=>{const{a,b,c}=quad(r),x=r.nz(-2,3),y=r.nz(-2,3),p=2*a*x+b*y,q=b*x+2*c*y;if(!p&&!q)return G.find(z=>z[1]==='g-descent')[3](r);return{q:`The loss is ${qs(a,b,c)} and you are at ${V([x,y])}. In which direction does gradient descent move?`,a:V([-p,-q]),d:[V([p,q]),V([-2*a*x,-2*c*y]),V([-q,-p]),V([p,-q]),V([-p-1,-q]),V([-p,-q+1])],s:`The gradient is (${2*a}x${tm(b,'y')}, ${co(b,'x')} + ${2*c}y) = ${V([p,q])}. Descent moves the opposite way.`,
 fx:TX`\text{direction}=-\nabla f=-\left(\frac{\partial f}{\partial x},\frac{\partial f}{\partial y}\right)`,
 st:[TX`Derivative in x::${2*a}x${tsg(b)}y=${2*a}\cdot ${tp(x)}+${tp(b)}\cdot ${tp(y)}=${N(p)}`,
  TX`Derivative in y::${N(b)}x+${2*c}y=${tp(b)}\cdot ${tp(x)}+${2*c}\cdot ${tp(y)}=${N(q)}`,
  TX`Reverse the sign::-${V([p,q])}=${V([-p,-q])}`]}});
g('calc','g-classify','Name the stationary point',r=>{const a=r.nz(-3,3),c=r.nz(-3,3);let b;do b=r.nz(-7,7);while(b*b===4*a*c);const D=4*a*c-b*b,A=D<0?'Saddle point':a>0?'Minimum':'Maximum';return{q:`What kind of point is (0, 0) for f(x, y) = ${qs(a,b,c)}?`,a:A,d:['Saddle point','Minimum','Maximum','The test is inconclusive'].filter(x=>x!==A),s:`The Hessian is ${M([[2*a,b],[b,2*c]])} with determinant ${N(D)}. ${D<0?'A negative determinant means eigenvalues of opposite sign, a saddle.':`The determinant is positive and the top-left entry is ${a>0?'positive, so both eigenvalues are positive':'negative, so both eigenvalues are negative'}.`}`,
 fx:TX`D=f_{xx}f_{yy}-f_{xy}^2`,
 st:[TX`Second derivatives::f_{xx}=${N(2*a)},\quad f_{yy}=${N(2*c)},\quad f_{xy}=${N(b)}`,
  TX`Determinant::D=${tp(2*a)}\cdot ${tp(2*c)}-${tp(b)}^2=${N(D)}`,
  ...(D<0?[TX`D is negative, so the surface rises one way and falls the other: a saddle point.`]:[]),
  ...(D>0?[TX`D is positive and the sign of f_xx decides::f_{xx}=${N(2*a)}${a>0?'>0\;\\Rightarrow\;\\text{minimum}':'<0\;\\Rightarrow\;\\text{maximum}'}`]:[])]}});
g('calc','g-limit','Early growth',r=>{const a=r.i(2,7),b=r.i(2,5),s=r.p([0,1]);return{q:`What is the limit of ${s?`sin(${a}x)/(${b}x)`:`(e^(${a}x) − 1)/(${b}x)`} as x approaches 0?`,a:a/b,d:[b/a===a/b?2:b/a,0,a,a*b],f:x=>N(x,2),s:`Near 0, ${s?`sin(${a}x) ≈ ${a}x`:`e^(${a}x) ≈ 1 + ${a}x`}. So the ratio tends to ${a}/${b} = ${N(a/b,2)}.`,
 fx:TX`${s?'\\sin u\\approx u\;\\text{ near }u=0':'e^u\\approx1+u\;\\text{ near }u=0'}`,
 st:[TX`Replace the top::${s?'\\sin('+a+'x)\\approx '+a+'x':'e^{'+a+'x}-1\\approx '+a+'x'}`,
  TX`Divide and cancel x::\frac{${a}x}{${b}x}=\frac{${a}}{${b}}${teq(a/b,2)}`]}});
g('calc','g-dir','Slope in a direction',r=>{const a=r.i(1,3),x=r.i(1,3),y=r.i(1,4),[p,q]=r.p([[3,4],[4,3]]),gx=2*a*x*y,gy=a*x*x,v=(gx*p+gy*q)/5;return{q:`A hill has height f(x, y) = ${co(a,'x²y')}. You stand at ${V([x,y])} and walk in direction ${V([p,q])}. What is the slope?`,a:v,d:[gx*p+gy*q,gx+gy,Math.hypot(gx,gy),(gx*q+gy*p)/5],f:z=>N(z,2),s:`∇f = ${V([gx,gy])}. The unit direction is (${p}/5, ${q}/5). The dot product is ${N(v,2)}. Normalize the direction first.`,
 fx:TX`\text{slope}=\nabla f\cdot\frac{u}{|u|}`,
 st:[TX`Gradient::\nabla f=(${2*a}xy,\;${a>1?a:''}x^2)=${V([gx,gy])}`,
  TX`Length of the direction::|u|=\sqrt{${p}^2+${q}^2}=5`,
  TX`Dot product::${gx}\cdot\frac{${p}}{5}+${gy}\cdot\frac{${q}}{5}=\frac{${gx*p+gy*q}}{5}=${N(v,2)}`]}});
g('calc','g-lagr','Budget limit',r=>{const a=r.i(1,4),b=r.i(1,4),k=r.i(1,4),c=2*a*b*k;return{q:`Output is xy, and the budget is ${co(a,'x')} + ${co(b,'y')} = ${c}. What is the highest output?`,a:c*c/(4*a*b),d:[c*c/4===c*c/(4*a*b)?c*c/2:c*c/4,c*c/(2*a*b),c*c/(a*b),c],s:`At the optimum the budget splits equally: ${co(a,'x')} = ${co(b,'y')} = ${c/2}. So x = ${N(c/2/a)} and y = ${N(c/2/b)}, and the output is ${N(c*c/(4*a*b))}.`,
 fx:TX`\nabla f=\lambda\nabla g:\quad y=a\lambda,\;\;x=b\lambda\;\;\Rightarrow\;\;ax=by`,
 st:[TX`Both parts of the budget are equal::${a>1?a:''}x=${b>1?b:''}y=\frac{${c}}{2}=${N(c/2)}`,
  TX`Solve for x and y::x=\frac{${N(c/2)}}{${a}}=${N(c/2/a)},\quad y=\frac{${N(c/2)}}{${b}}=${N(c/2/b)}`,
  TX`Output::${N(c/2/a)}\cdot ${N(c/2/b)}=${N(c*c/(4*a*b))}`]}});
g('calc','g-related','Spreading oil',r=>{const R0=r.i(2,9),v=r.i(1,4);return{q:`A circular oil patch has radius ${R0} m, growing at ${v} m per hour. How fast is its area growing, in m² per hour?`,a:`${2*R0*v}π`,d:[`${R0*v}π`,`${R0*R0}π`,`${2*v}π`,`${R0*R0*v}π`,`${4*R0*v}π`,`${2*R0*v+2}π`],s:`A = πr², so dA/dt = 2πr · dr/dt = 2π × ${R0} × ${v} = ${2*R0*v}π.`,
 fx:TX`A=\pi r^2\;\Rightarrow\;\frac{dA}{dt}=2\pi r\,\frac{dr}{dt}`,
 st:[TX`Known values::r=${R0},\quad\frac{dr}{dt}=${v}`,
  TX`Put them in::2\pi\cdot ${R0}\cdot ${v}=${2*R0*v}\pi`]}});
g('calc','g-gd2','One step in two dimensions',r=>{const a=r.i(1,3),b=r.i(1,4),x=r.nz(-4,5),y=r.nz(-3,4),e=r.p([.1,.2]);return{q:`The loss is ${co(a,'w²')} + ${co(b,'b²')}. You are at (w, b) = ${V([x,y])} with learning rate ${e}. Where are you after one step?`,a:V([x*(1-2*a*e),y*(1-2*b*e)]),d:[V([x*(1+2*a*e),y*(1+2*b*e)]),V([x*(1-a*e),y*(1-b*e)]),V([x-2*a*x,y-2*b*y]),V([x-e,y-e])],s:`The gradient is ${V([2*a*x,2*b*y])}. Subtract ${e} times it from ${V([x,y])}.`,
 fx:TX`(w,b)\leftarrow(w,b)-\eta\,\nabla L`,
 st:[TX`Gradient::\nabla L=(${2*a}w,\;${2*b}b)=${V([2*a*x,2*b*y])}`,
  TX`Times the learning rate::${e}\cdot ${V([2*a*x,2*b*y])}=${V([2*a*x*e,2*b*y*e])}`,
  TX`Subtract::${V([x,y])}-${V([2*a*x*e,2*b*y*e])}=${V([x*(1-2*a*e),y*(1-2*b*e)])}`]}});
g('calc','g-loggrad','Logistic gradient',r=>{const p=r.i(1,9)/10,y=r.i(0,1),x=r.i(2,6);return{q:`A logistic model outputs p = ${p} for an example with x = ${x} and true label y = ${y}. What is the gradient of the loss with respect to w?`,a:(p-y)*x,d:[(y-p)*x,p-y,p*(1-p)*x,p*x],s:`For cross-entropy with a sigmoid, the gradient is (p − y)x = (${p} − ${y}) × ${x} = ${N((p-y)*x)}.`,
 fx:TX`\frac{\partial L}{\partial w}=(p-y)\,x`,
 st:[TX`Error::p-y=${p}-${y}=${N(p-y)}`,
  TX`Multiply by x::${tp(p-y)}\cdot ${x}=${N((p-y)*x)}`]}});
g('calc','g-lnchain','Chain rule inside a log',r=>{const a=r.i(1,4),b=r.i(1,6),x=r.i(1,3),u=a*x*x+b;return{q:`What is the derivative of ln(${co(a,'x²')} + ${b}) at x = ${x}?`,a:2*a*x/u,d:[1/u,2*a*x,x/u],s:`Inside over outside: 2·${a}·x / (${co(a,'x²')} + ${b}) = ${2*a*x}/${u} ≈ ${N(2*a*x/u)}.`,
 fx:TX`\frac{d}{dx}\ln g(x)=\frac{g'(x)}{g(x)}`,
 st:[TX`Inside at x = ${x}::g=${a}\cdot ${x}^2+${b}=${u}`,
  TX`Its derivative::g'=${2*a}x=${2*a}\cdot ${x}=${2*a*x}`,
  TX`Divide::\frac{${2*a*x}}{${u}}${teq(2*a*x/u)}`]}});
g('calc','g-peak','When interest peaks',r=>{const k=r.p([.1,.2,.25,.5,2,4]);return{q:`Interest in a post follows f(t) = t·e^(−${k}t), with t in hours. When does it peak?`,a:1/k,d:[k,2/k,1/(2*k)],s:`f′(t) = e^(−${k}t)(1 − ${k}t) = 0 gives t = 1/${k} = ${N(1/k)}.`,
 fx:TX`f(t)=t\,e^{-kt}\;\Rightarrow\;f'(t)=e^{-kt}(1-kt)`,
 st:[TX`Product rule::f'(t)=e^{-${k}t}-${k}t\,e^{-${k}t}`,
  TX`The exponential is never zero, so::1-${k}t=0`,
  TX`Solve::t=\frac{1}{${k}}=${N(1/k)}`]}});
g('calc','g-approx','Root without a calculator',r=>{const n=r.i(4,12),d=r.nz(-3,3),v=n+d/(2*n);return{q:`Using a linear approximation near ${n*n}, what is √${n*n+d}?`,a:v,d:[n+d/n,n-d/(2*n),n+d/2],s:`√(a + h) ≈ √a + h/(2√a) = ${n}${sg(d)}/${2*n} ≈ ${N(v)}.`,
 fx:TX`\sqrt{a+h}\approx\sqrt a+\frac{h}{2\sqrt a}`,
 st:[TX`Nearest square::a=${n*n},\quad h=${N(d)},\quad\sqrt a=${n}`,
  TX`Correction::\frac{${N(d)}}{2\cdot ${n}}${teq(d/(2*n))}`,
  TX`Add::${n}${tsg(d/(2*n))}${teq(v)}`]}});
g('trig','g-trig','Three angles at once',r=>{const A=[['0',0],['π/6',.5],['π/2',1]],B=[['0',1],['π/3',.5],['π/2',0],['π',-1]],T=[['0',0],['π/4',1],['3π/4',-1]],a=r.p(A),b=r.p(B),t=r.p(T);let m,D;do{m=[0,1,2].map(()=>[r.nz(-4,6),r.nz(-4,4),r.nz(-3,3)]);D=m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0])}while(!D);const S=(x,y,z)=>`(${x}, ${y}, ${z})`,w=[];for(const x of A)for(const y of B)for(const z of T)w.push(S(x[0],y[0],z[0]));const R0=S(a[0],b[0],t[0]);return{q:`Which angles (α, β, γ) satisfy all three equations?\n`+m.map(k=>`${co(k[0],'sin α')}${tm(k[1],'cos β')}${tm(k[2],'tan γ')} = ${N(k[0]*a[1]+k[1]*b[1]+k[2]*t[1])}`).join('\n'),a:R0,d:r.sh(w.filter(x=>x!==R0)).slice(0,3),s:`Substitute each option instead of solving. Here sin α = ${N(a[1])}, cos β = ${N(b[1])} and tan γ = ${N(t[1])} fit all three. One failed equation is enough to drop an option.`,
 fx:TX`\sin\tfrac\pi6=\cos\tfrac\pi3=\tfrac12,\quad\sin\tfrac\pi2=1,\quad\cos\pi=-1,\quad\tan\tfrac\pi4=1`,
 st:[TX`Values for the right option::\sin\alpha=${N(a[1])},\quad\cos\beta=${N(b[1])},\quad\tan\gamma=${N(t[1])}`,
  TX`First equation::${tp(m[0][0])}\cdot ${tp(a[1])}+${tp(m[0][1])}\cdot ${tp(b[1])}+${tp(m[0][2])}\cdot ${tp(t[1])}=${N(m[0][0]*a[1]+m[0][1]*b[1]+m[0][2]*t[1])}`,
  TX`Second equation::${tp(m[1][0])}\cdot ${tp(a[1])}+${tp(m[1][1])}\cdot ${tp(b[1])}+${tp(m[1][2])}\cdot ${tp(t[1])}=${N(m[1][0]*a[1]+m[1][1]*b[1]+m[1][2]*t[1])}`,
  TX`Third equation::${tp(m[2][0])}\cdot ${tp(a[1])}+${tp(m[2][1])}\cdot ${tp(b[1])}+${tp(m[2][2])}\cdot ${tp(t[1])}=${N(m[2][0]*a[1]+m[2][1]*b[1]+m[2][2]*t[1])}`]}});
g('trig','g-trigsolve','Solve for the angle',r=>{const F=r.p(['sin','cos']),v=r.p(['1','-1','3','-3']),b=r.i(1,9),A={sin1:[30,150],'sin-1':[210,330],sin3:[60,120],'sin-3':[240,300],cos1:[60,300],'cos-1':[120,240],cos3:[30,330],'cos-3':[150,210]},W=x=>`x = ${x[0]}° or ${x[1]}°`,sol=A[F+v],root=v.endsWith('3'),neg=v[0]==='-',rhs=root?(neg?'−√3':'√3'):N(b+ +v),val=(neg?'-':'')+(root?TX`\frac{\sqrt3}{2}`:TX`\frac12`),ref=F==='sin'?(root?60:30):(root?30:60),q4=F==='sin'?(neg?[180+ref,360-ref]:[ref,180-ref]):(neg?[180-ref,180+ref]:[ref,360-ref]);return{q:`Which angles between 0° and 360° solve 2 ${F} x${root?'':` + ${b}`} = ${rhs}?`,a:W(sol),d:r.sh(Object.entries(A).filter(([k])=>k!==F+v)).sort((x,y)=>(y[0]===F+(neg?v.slice(1):'-'+v))-(x[0]===F+(neg?v.slice(1):'-'+v))).slice(0,3).map(x=>W(x[1])),s:`${F} x = ${neg?'−':''}${root?'√3/2':'1/2'}. The reference angle is ${ref}°, and ${F} is ${neg?'negative':'positive'} in quadrants ${F==='sin'?(neg?'3 and 4':'1 and 2'):(neg?'2 and 3':'1 and 4')}.`,
 fx:F==='sin'?TX`\sin x=\sin(180^\circ-x)`:TX`\cos x=\cos(360^\circ-x)`,
 st:[TX`Isolate the ${F==='sin'?'sine':'cosine'}::${'\\'+F} x=${val}`,
  TX`Reference angle, ignoring the sign::${ref}^\circ`,
  TX`${F==='sin'?'Sine':'Cosine'} is ${neg?'negative':'positive'} in quadrants ${F==='sin'?(neg?'3 and 4':'1 and 2'):(neg?'2 and 3':'1 and 4')}::x=${q4[0]}^\circ\;\text{ or }\;x=${q4[1]}^\circ`]}});
g('calc','g-between','Area between curves',r=>{const a=r.i(1,6);return{q:`What is the area enclosed between y = ${co(a,'x')} and y = x²?`,a:a**3/6,d:[a**3/3,a**3/2,a*a/6===a**3/6?1:a*a/6],f:x=>N(x,2),s:`The curves meet at 0 and ${a}. The integral of ${co(a,'x')} − x² is ${a**3}/2 − ${a**3}/3 = ${a**3}/6 ≈ ${N(a**3/6,2)}.`,
 fx:TX`\text{area}=\int_0^{a}(ax-x^2)\,dx=\frac{a^3}{2}-\frac{a^3}{3}=\frac{a^3}{6}`,
 st:[TX`Where they meet::x^2=${a>1?a:''}x\;\Rightarrow\;x=0\;\text{ or }\;x=${a}`,
  TX`Integrate top minus bottom::\left[\frac{${a>1?a:''}x^2}{2}-\frac{x^3}{3}\right]_0^{${a}}=\frac{${a**3}}{2}-\frac{${a**3}}{3}`,
  TX`Subtract::\frac{${a**3}}{6}${teq(a**3/6,2)}`]}});
g('calc','g-newton','One Newton step',r=>{const n=r.p([2,3,5,7,10,12]),x=r.i(2,4);return{q:`You solve x² − ${n} = 0 with Newton's method from x = ${x}. What is the next value?`,a:(x+n/x)/2,d:[x-(x*x-n),x+(x*x-n)/(2*x),x-(x*x-n)/x],s:`x − f/f′ = ${x} − (${x*x-n})/${2*x} ≈ ${N((x+n/x)/2)}.`,
 fx:TX`x_{\text{new}}=x-\frac{f(x)}{f'(x)}`,
 st:[TX`Function value::f(${x})=${x}^2-${n}=${N(x*x-n)}`,
  TX`Derivative::f'(${x})=2\cdot ${x}=${2*x}`,
  TX`Step::${x}-\frac{${N(x*x-n)}}{${2*x}}${teq((x+n/x)/2)}`]}});
// ---------- trigonometry
const TRI=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]],tri=r=>{const[a,b,c]=r.p(TRI);return r.i(0,1)?[a,b,c]:[b,a,c]};
g('trig','g-quad','Sign from the quadrant',r=>{const[a,b,c]=tri(r),m=r.i(0,1),[G1,W1,q]=m?['sin','cos',2]:['cos','sin',4];return{q:`${G1} θ = ${a}/${c}, and θ lies in quadrant ${q}. What is ${W1} θ?`,a:`−${b}/${c}`,d:[`${b}/${c}`,`−${a}/${c}`,`−${c-a}/${c}`,`−${b}/${a}`],s:`${W1} θ = ±√(1 − (${a}/${c})²) = ±${b}/${c}. In quadrant ${q}, ${m?'cosine':'sine'} is negative.`,
 fx:TX`\sin^2\theta+\cos^2\theta=1`,
 st:[TX`Put the number in::${'\\'+W1}^2\theta=1-\frac{${a*a}}{${c*c}}=\frac{${b*b}}{${c*c}}`,
  TX`Take the root::\pm\frac{${b}}{${c}}`,
  TX`In quadrant ${q}, ${m?'cosine':'sine'} is negative::-\frac{${b}}{${c}}`]}});
g('trig','g-double','Twice the angle',r=>{const[a,b,c]=tri(r),m=r.i(0,1),x=m?2*a*b:b*b-a*a,F=(n,e)=>`${n<0?'−':''}${Math.abs(n)}/${e}`,A=F(x,c*c);return{q:`θ is an acute angle with sin θ = ${a}/${c}. What is ${m?'sin':'cos'} 2θ?`,a:A,d:(m?[F(2*a,c),F(a*b,c*c),F(b*b-a*a,c*c),F(a*a,c*c)]:[F(-x,c*c),F(2*b,c),F(2*a*b,c*c),F(b*b,c*c)]).filter(y=>y!==A),s:`cos θ = ${b}/${c}. ${m?`2 × ${a}/${c} × ${b}/${c}`:`(${b}/${c})² − (${a}/${c})²`} = ${A}. Doubling the angle does not double the value.`,
 fx:m?TX`\sin2\theta=2\sin\theta\cos\theta`:TX`\cos2\theta=\cos^2\theta-\sin^2\theta`,
 st:[TX`Find the cosine, positive for an acute angle::\cos\theta=\sqrt{1-\frac{${a*a}}{${c*c}}}=\frac{${b}}{${c}}`,
  m?TX`Multiply::2\cdot\frac{${a}}{${c}}\cdot\frac{${b}}{${c}}=\frac{${x}}{${c*c}}`:TX`Subtract the squares::\frac{${b*b}}{${c*c}}-\frac{${a*a}}{${c*c}}=\frac{${x}}{${c*c}}`]}});
g('trig','g-anglesum','Split the angle',r=>{const P='(√6 + √2)/4',Q='(√6 − √2)/4',R='(√2 − √6)/4',[f,t,x,y,A]=r.p([['sin',75,45,30,P],['cos',75,45,30,Q],['sin',105,60,45,P],['cos',105,60,45,R]]),v={30:[TX`\frac12`,TX`\frac{\sqrt3}{2}`],45:[TX`\frac{\sqrt2}{2}`,TX`\frac{\sqrt2}{2}`],60:[TX`\frac{\sqrt3}{2}`,TX`\frac12`]},S=f==='sin';return{q:`What is the exact value of ${f} ${t}°?`,a:A,d:[P,Q,R,'(√3 + √2)/4'].filter(z=>z!==A),s:`Split ${t}° into ${x}° and ${y}°, then use the ${S?'sine':'cosine'} sum formula: ${A} ≈ ${N({[P]:.9659,[Q]:.2588,[R]:-.2588}[A])}.`,
 fx:S?TX`\sin(a+b)=\sin a\cos b+\cos a\sin b`:TX`\cos(a+b)=\cos a\cos b-\sin a\sin b`,
 st:[TX`Split the angle::${t}^\circ=${x}^\circ+${y}^\circ`,
  S?TX`Put the values in::${v[x][0]}\cdot${v[y][1]}+${v[x][1]}\cdot${v[y][0]}`:TX`Put the values in::${v[x][1]}\cdot${v[y][1]}-${v[x][0]}\cdot${v[y][0]}`,
  TX`Combine::${A===P?TX`\frac{\sqrt6+\sqrt2}{4}`:A===Q?TX`\frac{\sqrt6-\sqrt2}{4}`:TX`\frac{\sqrt2-\sqrt6}{4}`}`]}});
g('trig','g-wave','Daily temperature wave',r=>{const A=r.i(2,9),D=r.nz(-5,20),k=r.i(2,6),m=r.i(0,1),per={2:'π',3:'2π/3',4:'π/2',5:'2π/5',6:'π/3'},ptx={2:TX`\pi`,3:TX`\frac{2\pi}{3}`,4:TX`\frac{\pi}{2}`,5:TX`\frac{2\pi}{5}`,6:TX`\frac{\pi}{3}`};return{q:`A temperature follows T(x) = ${A} sin(${k}x)${sg(D)}. What is ${m?'its highest value':'its period'}?`,a:m?A+D:per[k],d:m?[A,A*k+D,D-A,A-D]:['2π',`${2*k}π`,per[k===2?4:2],`${A}π`,'1'].filter(z=>z!==per[k]),s:m?`The sine is at most 1, so the highest value is ${A}${sg(D)} = ${N(A+D)}. The ${k} only changes the speed.`:`One full wave needs ${k}x to grow by 2π, so x grows by 2π/${k}${k%2?'':` = ${per[k]}`}. ${A} and ${N(D)} do not matter.`,
 fx:m?TX`\max\big(A\sin(kx)+D\big)=A+D`:TX`\text{period}=\frac{2\pi}{k}`,
 st:m?[TX`The sine stays between::-1\;\text{ and }\;1`,TX`Use its largest value::${A}\cdot 1${tsg(D)}=${N(A+D)}`]:[TX`Read off the number in front of x::k=${k}`,TX`Divide::\frac{2\pi}{${k}}${k%2?'':`=${ptx[k]}`}`]}});
g('trig','g-ladder','Ladder against a wall',r=>{const L0=r.i(2,10),t=r.p([30,45,60]),m=r.i(0,1),S={30:.5,45:Math.SQRT1_2,60:Math.sqrt(3)/2},sn=S[t],cs=S[90-t],v=m?sn:cs,xt={30:[TX`\frac12`,TX`\frac{\sqrt3}{2}`],45:[TX`\frac{\sqrt2}{2}`,TX`\frac{\sqrt2}{2}`],60:[TX`\frac{\sqrt3}{2}`,TX`\frac12`]}[t];return{q:`A ladder ${L0} m long makes an angle of ${t}° with the ground. ${m?'How high up the wall does it reach':'How far from the wall is its foot'}, in meters?`,a:L0*v,d:[L0*(m?cs:sn),L0*sn/cs,L0/v,L0/2,L0*.9],f:x=>N(x,2),s:`The ${m?'height is opposite':'ground distance is next to'} the angle, so use ${m?'sine':'cosine'}: ${L0} × ${m?'sin':'cos'} ${t}° ≈ ${N(L0*v,2)} m.`,
 fx:m?TX`\sin\theta=\frac{\text{opposite}}{\text{hypotenuse}}`:TX`\cos\theta=\frac{\text{adjacent}}{\text{hypotenuse}}`,
 st:[TX`Value for ${t}°::${m?'\\sin':'\\cos'} ${t}^\circ=${m?xt[0]:xt[1]}`,
  TX`Multiply by the length::${L0}\cdot ${m?xt[0]:xt[1]}${teq(L0*v,2)}`]}});
// ---------- probability
const pc=x=>N(x*100,1)+'%';
g('prob','g-bayes','Factory camera',r=>{const p=r.p([.01,.02,.05,.1]),s=r.p([.9,.95,.98]),f=r.p([.02,.05,.1]),t=s*p+f*(1-p),a=s*p/t;return{q:`${pc(p)} of parts are defective. A camera flags ${pc(s)} of defective parts and ${pc(f)} of good ones. A part is flagged. What is the chance it is defective?`,a,d:[s,s*p,1-f,f*(1-p)/t],s:`True flags: ${N(s*p,4)}. False flags: ${N(f*(1-p),4)}. So ${N(s*p,4)}/${N(t,4)} ≈ ${N(a)}. Rare defects make false alarms matter.`,
 fx:TX`P(D\mid F)=\frac{P(F\mid D)\,P(D)}{P(F\mid D)\,P(D)+P(F\mid D^c)\,P(D^c)}`,
 st:[TX`Defective and flagged::${s}\cdot ${p}=${N(s*p,5)}`,
  TX`Good but flagged::${f}\cdot ${N(1-p)}=${N(f*(1-p),5)}`,
  TX`All flagged::${N(s*p,5)}+${N(f*(1-p),5)}=${N(t,5)}`,
  TX`Divide::\frac{${N(s*p,5)}}{${N(t,5)}}${teq(a)}`]}});
g('prob','g-atleast','At least one failure',r=>{const n=r.i(3,6),p=r.p([.1,.2,.3,.05]),a=1-(1-p)**n;return{q:`Each of ${n} servers fails independently with probability ${p}. What is the chance that at least one fails?`,a,d:[n*p,(1-p)**n,p**n,n*p*(1-p)**(n-1)].filter(x=>x<1),s:`P(none fail) = ${N(1-p)}^${n} ≈ ${N((1-p)**n)}. The complement is ${N(a)}. Adding the probabilities counts overlaps twice.`,
 fx:TX`P(\text{at least one})=1-(1-p)^n`,
 st:[TX`One server survives::1-${p}=${N(1-p)}`,
  TX`All ${n} survive::${N(1-p)}^${n}${teq((1-p)**n)}`,
  TX`Complement::1-${N((1-p)**n)}${teq(a)}`]}});
g('prob','g-same','Two draws from a bag',r=>{const a=r.i(3,8),b=r.i(2,7),n=a+b,x=(a*(a-1)+b*(b-1))/(n*(n-1));return{q:`A bag holds ${a} red and ${b} blue balls. You draw two without putting the first back. What is the chance that both have the same color?`,a:x,d:[(a*a+b*b)/(n*n),a*(a-1)/(n*(n-1)),1-x],s:`Both red: (${a}/${n})(${a-1}/${n-1}). Both blue: (${b}/${n})(${b-1}/${n-1}). Together ≈ ${N(x)}.`,
 fx:TX`P(\text{same})=\frac an\cdot\frac{a-1}{n-1}+\frac bn\cdot\frac{b-1}{n-1}`,
 st:[TX`Both red::\frac{${a}}{${n}}\cdot\frac{${a-1}}{${n-1}}=\frac{${a*(a-1)}}{${n*(n-1)}}`,
  TX`Both blue::\frac{${b}}{${n}}\cdot\frac{${b-1}}{${n-1}}=\frac{${b*(b-1)}}{${n*(n-1)}}`,
  TX`Add::\frac{${a*(a-1)+b*(b-1)}}{${n*(n-1)}}${teq(x)}`]}});
g('prob','g-second','Second draw',r=>{const a=r.i(2,9),b=r.i(2,9);return{q:`A box holds ${a} good and ${b} faulty chips. Two are drawn without replacement. What is the chance that the second is faulty?`,a:b/(a+b),d:[(b-1)/(a+b-1),b/(a+b-1),b*(b-1)/((a+b)*(a+b-1)),a/(a+b)],s:`Without knowing the first draw, the second behaves exactly like it: ${b}/${a+b} ≈ ${N(b/(a+b))}. This is symmetry.`,
 fx:TX`P(F_2)=P(F_1)\,P(F_2\mid F_1)+P(G_1)\,P(F_2\mid G_1)`,
 st:[TX`First faulty, then faulty::\frac{${b}}{${a+b}}\cdot\frac{${b-1}}{${a+b-1}}=\frac{${b*(b-1)}}{${(a+b)*(a+b-1)}}`,
  TX`First good, then faulty::\frac{${a}}{${a+b}}\cdot\frac{${b}}{${a+b-1}}=\frac{${a*b}}{${(a+b)*(a+b-1)}}`,
  TX`Add::\frac{${b*(b-1)+a*b}}{${(a+b)*(a+b-1)}}=\frac{${b}}{${a+b}}${teq(b/(a+b))}`]}});
g('prob','g-panel','Picking a panel',r=>{const e=r.i(4,7),d=r.i(2,5),n=e+d,x=1-C(e,3)/C(n,3);return{q:`Three people are chosen at random from ${e} engineers and ${d} designers. What is the chance of at least one designer?`,a:x,d:[1-x,d/n,1-(e/n)**3],s:`P(no designer) = (${e}·${e-1}·${e-2})/(${n}·${n-1}·${n-2}) ≈ ${N(1-x)}. The complement is ${N(x)}.`,
 fx:TX`P(\text{at least one})=1-\frac{\binom{e}{3}}{\binom{n}{3}}`,
 st:[TX`Panels with engineers only::\binom{${e}}{3}=${C(e,3)}`,
  TX`All panels::\binom{${n}}{3}=${C(n,3)}`,
  TX`No designer::\frac{${C(e,3)}}{${C(n,3)}}${teq(1-x)}`,
  TX`Complement::1-${N(1-x)}${teq(x)}`]}});
g('prob','g-binom','Exactly k successes',r=>{const n=r.i(4,6),k=r.i(2,3),p=r.p([.5,.6,.3,.2]),x=p**k*(1-p)**(n-k);return{q:`${n} independent classifiers are each right with probability ${p}. What is the chance that exactly ${k} are right?`,a:C(n,k)*x,d:[x,p**k,C(n,k)*p**k>1?.9:C(n,k)*p**k,k/n],s:`C(${n}, ${k}) × ${p}^${k} × ${N(1-p)}^${n-k} = ${C(n,k)} × ${N(x,5)} ≈ ${N(C(n,k)*x)}.`,
 fx:TX`P(X=k)=\binom nk p^k(1-p)^{n-k}`,
 st:[TX`Arrangements::\binom{${n}}{${k}}=${C(n,k)}`,
  TX`One arrangement::${p}^${k}\cdot ${N(1-p)}^${n-k}${teq(x,5)}`,
  TX`Multiply::${C(n,k)}\cdot ${N(x,5)}${teq(C(n,k)*x)}`]}});
g('prob','g-source','Which factory?',r=>{const a=r.p([.6,.7,.8,.5]),x=r.p([.01,.02,.03]),y=r.p([.04,.05,.06]),t=a*x+(1-a)*y,z=(1-a)*y/t;return{q:`Factory X makes ${pc(a)} of phones, with ${pc(x)} faulty. Factory Y makes the rest, with ${pc(y)} faulty. A phone is faulty. What is the chance it came from Y?`,a:z,d:[1-z,1-a,y,t],s:`X contributes ${N(a*x,4)} and Y contributes ${N((1-a)*y,4)}. So ${N((1-a)*y,4)}/${N(t,4)} ≈ ${N(z)}.`,
 fx:TX`P(Y\mid\text{faulty})=\frac{P(\text{faulty}\mid Y)\,P(Y)}{P(\text{faulty})}`,
 st:[TX`Faulty from X::${a}\cdot ${x}=${N(a*x,5)}`,
  TX`Faulty from Y::${N(1-a)}\cdot ${y}=${N((1-a)*y,5)}`,
  TX`All faulty::${N(a*x,5)}+${N((1-a)*y,5)}=${N(t,5)}`,
  TX`Divide::\frac{${N((1-a)*y,5)}}{${N(t,5)}}${teq(z)}`]}});
g('prob','g-ev','Is the campaign worth it?',r=>{const w=r.i(5,20)*10,l=r.i(1,5)*10,p=r.i(2,7)/10;return{q:`An ad earns $${w} with probability ${p} and loses $${l} otherwise. What is the expected result in dollars?`,a:p*w-(1-p)*l,d:[p*w,p*w+(1-p)*l,w-l,p*(w-l)],s:`${p} × ${w} − ${N(1-p)} × ${l} = ${N(p*w)} − ${N((1-p)*l)} = ${N(p*w-(1-p)*l)}.`,
 fx:TX`E=p\cdot W-(1-p)\cdot L`,
 st:[TX`Expected gain::${p}\cdot ${w}=${N(p*w)}`,
  TX`Expected loss::${N(1-p)}\cdot ${l}=${N((1-p)*l)}`,
  TX`Subtract::${N(p*w)}-${N((1-p)*l)}=${N(p*w-(1-p)*l)}`]}});
g('prob','g-varcomb','Combined noise',r=>{const a=r.i(2,4),b=r.i(1,3),x=r.i(2,9),y=r.i(2,9);return{q:`X and Y are independent, with variances ${x} and ${y}. What is Var(${a}X − ${co(b,'Y')})?`,a:a*a*x+b*b*y,d:[a*x-b*y,a*x+b*y,a*a*x-b*b*y,(a*a+b*b)*(x+y)],s:`${a}² × ${x} + ${b}² × ${y} = ${a*a*x+b*b*y}. Variances add even when the variables are subtracted.`,
 fx:TX`\operatorname{Var}(aX-bY)=a^2\operatorname{Var}(X)+b^2\operatorname{Var}(Y)`,
 st:[TX`X part::${a}^2\cdot ${x}=${a*a*x}`,
  TX`Y part::${b}^2\cdot ${y}=${b*b*y}`,
  TX`Add, because the minus sign is squared::${a*a*x}+${b*b*y}=${a*a*x+b*b*y}`]}});
g('prob','g-varcov','Correlated noise',r=>{const x=r.i(4,12),y=r.i(4,12),c=r.nz(-3,3),s=r.p([1,-1]);return{q:`Var(X) = ${x}, Var(Y) = ${y} and Cov(X, Y) = ${N(c)}. What is Var(X ${s>0?'+':'−'} Y)?`,a:x+y+2*s*c,d:[x+y,x+y+s*c,x+y-2*s*c,x-y],s:`Var(X ± Y) = Var X + Var Y ± 2Cov = ${x} + ${y} ${s>0?'+':'−'} 2(${N(c)}) = ${x+y+2*s*c}.`,
 fx:TX`\operatorname{Var}(X\pm Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)\pm2\operatorname{Cov}(X,Y)`,
 st:[TX`Add the variances::${x}+${y}=${x+y}`,
  TX`Covariance part::2\cdot ${tp(c)}=${N(2*c)}`,
  TX`${s>0?'Add':'Subtract'} it::${x+y}${s>0?'+':'-'}${tp(2*c)}=${N(x+y+2*s*c)}`]}});
g('prob','g-geom','First success',r=>{const p=r.p([.1,.2,.25,.5,.4]),k=r.i(2,4),m=r.i(0,1);return {...(m?{q:`Each sales call succeeds with probability ${p}. How many calls are needed on average to get the first success?`,a:1/p,d:[(1-p)/p,1/(1-p),p*10,2/p],f:x=>N(x,2),s:`A geometric distribution has mean 1/p = ${N(1/p)}.`}:{q:`Each sales call succeeds with probability ${p}. What is the chance that the first success comes on call ${k}?`,a:(1-p)**(k-1)*p,d:[(1-p)**k*p,p**k,k*p>1?.95:k*p,(1-p)**(k-1)],s:`${k-1} failure${k>2?'s':''}, then a success: ${N(1-p)}^${k-1} × ${p} ≈ ${N((1-p)**(k-1)*p)}.`}),
 fx:TX`${m?'E[X]=\\frac1p':'P(X=k)=(1-p)^{k-1}\\,p'}`,
 st:[...(m?[TX`Put in p = ${p}::\frac{1}{${p}}${teq(1/p,2)}`]:[]),
  ...(!m?[TX`First ${k-1} call${k>2?'s':''} fail::${N(1-p)}^{${k-1}}${teq((1-p)**(k-1))}`]:[]),
  ...(!m?[TX`Then one success::${N((1-p)**(k-1))}\cdot ${p}${teq((1-p)**(k-1)*p)}`]:[])]}});
g('prob','g-pois','Crash reports',r=>{const l=r.i(1,4),e=Math.exp(-l),m=r.i(0,2);const z=[[`no crash`,e,`P(0) = e^(−${l})`],[`more than one crash`,1-e*(1+l),`1 − P(0) − P(1) = 1 − e^(−${l})(1 + ${l})`],[`exactly 2 crashes`,l*l/2*e,`${l}²e^(−${l})/2`]][m];return{q:`An app averages ${l} crash${l>1?'es':''} a day (Poisson). What is the chance of ${z[0]} tomorrow? Use e^(−${l}) ≈ ${N(e,5)}.`,a:z[1],d:[e,1-e,l*e,l*l*e,1-e*(1+l),l*l/2*e].filter(x=>Math.abs(x-z[1])>.004&&x<1),s:`${z[2]} ≈ ${N(z[1])}.`,
 fx:TX`P(X=k)=\frac{\lambda^k e^{-\lambda}}{k!}`,
 st:[TX`Mean per day::\lambda=${l},\quad e^{-${l}}\approx ${N(e,5)}`,
  ...(m===0?[TX`k = 0::\frac{${l}^0}{0!}\cdot ${N(e,5)}${teq(e)}`]:[]),
  ...(m===1?[TX`P(0)::${N(e,5)}`]:[]),
  ...(m===1?[TX`P(1)::${l}\cdot ${N(e,5)}${teq(l*e,5)}`]:[]),
  ...(m===1?[TX`Complement::1-${N(e,5)}-${N(l*e,5)}${teq(1-e*(1+l))}`]:[]),
  ...(m===2?[TX`k = 2::\frac{${l}^2}{2!}\cdot ${N(e,5)}=${N(l*l/2)}\cdot ${N(e,5)}${teq(l*l/2*e)}`]:[])]}});
g('prob','g-union','Either one',r=>{const a=r.i(2,7)/10,b=r.i(2,7)/10,m=r.i(0,1),i=m?a*b:r.i(1,Math.round(Math.min(a,b)*10)-1)/10;const u=a+b-i;if(u>1)return G.find(z=>z[1]==='g-union')[3](r);return{q:`${pc(a)} of users like feature A and ${pc(b)} like feature B${m?', independently':`, and ${pc(i)} like both`}. What share likes at least one?`,a:u,d:[a+b,a*b,i===u?0:i,Math.max(a,b),1-u].filter(x=>x<=1),s:`${a} + ${b} − ${N(i)} = ${N(u)}.${m?` The overlap is ${a} × ${b} because they are independent.`:''}`,
 fx:TX`P(A\cup B)=P(A)+P(B)-P(A\cap B)`,
 st:[...(m?[TX`Overlap, because they are independent::${a}\cdot ${b}=${N(i)}`]:[]),
  ...(!m?[TX`Overlap, given::P(A\cap B)=${N(i)}`]:[]),
  TX`Put it together::${a}+${b}-${N(i)}=${N(u)}`]}});
g('prob','g-table','Reading a table',r=>{const a=r.i(10,40),b=r.i(10,40),c=r.i(10,40),d=r.i(10,40);return{q:`Of ${a+b} buyers, ${a} came from ads. Of ${c+d} non-buyers, ${c} came from ads. A visitor came from an ad. What is the chance that they bought?`,a:a/(a+c),d:[a/(a+b),a/(a+b+c+d),(a+c)/(a+b+c+d),(a+b)/(a+b+c+d)],s:`Look only at ad visitors: ${a} + ${c} = ${a+c}. Of these, ${a} bought, so ${N(a/(a+c))}. Dividing by the ${a+b} buyers answers the reverse question.`,
 fx:TX`P(\text{buy}\mid\text{ad})=\frac{\text{buyers from ads}}{\text{all visitors from ads}}`,
 st:[TX`Buyers from ads::${a}`,
  TX`All visitors from ads::${a}+${c}=${a+c}`,
  TX`Divide::\frac{${a}}{${a+c}}${teq(a/(a+c))}`]}});
g('prob','g-dice','Two dice',r=>{const s=r.i(4,10),n=6-Math.abs(7-s);return{q:`Two fair dice are rolled. What is the chance that the sum is ${s}?`,a:`${n}/36`,d:[n+1,n-1,n+2,n-2].filter(x=>x>0).map(x=>`${x}/36`).concat('1/11'),s:`${n} of the 36 equally likely pairs add to ${s}.`,
 fx:TX`P=\frac{\text{favorable pairs}}{36}`,
 st:[TX`The first die can run from ${Math.max(1,s-6)} to ${Math.min(6,s-1)}, and the second is then fixed::${Array.from({length:n},(_,i)=>`(${Math.max(1,s-6)+i},${s-Math.max(1,s-6)-i})`).join('\;')}`,
  TX`Count them::${n}\text{ pairs}`,
  TX`Divide::\frac{${n}}{36}${teq(n/36)}`]}});
g('prob','g-code','Counting passwords',r=>{const n=r.i(5,9),k=r.i(3,4),P=C(n,k)*(k===3?6:24),m=r.i(0,2),z=[[`a code of ${k} symbols, with repeats allowed`,n**k,`Each place has ${n} choices: ${n}^${k}`],[`a code of ${k} different symbols, where order matters`,P,`${n} × ${n-1} × … for ${k} places`],[`a set of ${k} different symbols, where order does not matter`,C(n,k),`${P} ordered choices, divided by ${k}! = ${k===3?6:24}`]][m];return{q:`You have ${n} symbols. How many ways are there to choose ${z[0]}?`,a:z[1],d:[n**k,P,C(n,k),n*k,k**n].filter(x=>x!==z[1]),s:`${z[2]} = ${z[1]}.`,
 fx:TX`${['n^k','n(n-1)\\cdots(n-k+1)','\\binom nk=\\frac{n(n-1)\\cdots(n-k+1)}{k!}'][m]}`,
 st:[...(m===0?[TX`Every place has the same choices::${n}^${k}=${N(n**k)}`]:[]),
  ...(m>0?[TX`One choice fewer at each place::${Array.from({length:k},(_,i)=>n-i).join('\\cdot ')}=${N(P)}`]:[]),
  ...(m===2?[TX`Each set was counted once per order::\frac{${N(P)}}{${k}!}=\frac{${N(P)}}{${k===3?6:24}}=${C(n,k)}`]:[])]}});
g('prob','g-collide','Hash collisions',r=>{const n=r.p([10,20,30,50]),m=r.p([100,200,500,1000]);return{q:`${n} keys are hashed at random into ${m} buckets. How many colliding pairs do you expect?`,a:C(n,2)/m,d:[n/m,n*n/m,C(n,2)/(2*m)],s:`There are ${C(n,2)} pairs, and each collides with probability 1/${m}. Linearity of expectation gives ${N(C(n,2)/m)}.`,
 fx:TX`E=\binom n2\cdot\frac1m`,
 st:[TX`Number of pairs::\binom{${n}}{2}=\frac{${n}\cdot ${n-1}}{2}=${C(n,2)}`,
  TX`Chance that one pair collides::\frac{1}{${m}}`,
  TX`Multiply::\frac{${C(n,2)}}{${m}}=${N(C(n,2)/m)}`]}});
g('prob','g-wait','Waiting for a bus',r=>{const b=r.p([10,20,30,40]),a=r.i(1,4)*b/10,c=a+r.i(1,5)*b/10;return{q:`Your wait is uniform between 0 and ${b} minutes. What is the chance that it lasts between ${a} and ${c} minutes?`,a:(c-a)/b,d:[c/b,a/b,1/b,1-(c-a)/b],s:`Length of the interval over the total length: ${c-a}/${b} = ${N((c-a)/b)}.`,
 fx:TX`P(a<X<c)=\frac{c-a}{\text{total length}}`,
 st:[TX`Length of the interval::${c}-${a}=${c-a}`,
  TX`Divide by the total::\frac{${c-a}}{${b}}=${N((c-a)/b)}`]}});
g('prob','g-life','Battery life',r=>{const m=r.p([2,4,5,10]),t=m*r.p([.5,1,2]),x=t/m,e=Math.exp(-x);return{q:`A battery's life is exponential with mean ${m} years. What is the chance that it lasts more than ${t} years?`,a:e,d:[1-e,e/m,Math.exp(-m*t)<.001?Math.exp(-2*x-.3):Math.exp(-m*t),x/2],s:`P(X > t) = e^(−t/mean) = e^(−${N(x)}) ≈ ${N(e)}. The rate is 1/${m}.`,
 fx:TX`P(X>t)=e^{-t/\mu}`,
 st:[TX`Exponent::\frac{t}{\mu}=\frac{${t}}{${m}}=${N(x)}`,
  TX`Exponential::e^{-${N(x)}}${teq(e)}`]}});
g('prob','g-ex2','Second moment',r=>{const m=r.nz(-5,6),v=r.i(1,9);return{q:`X has mean ${N(m)} and variance ${v}. What is E[X²]?`,a:v+m*m,d:[m*m,v-m*m,v*v+m,v+m],s:`Var = E[X²] − mean², so E[X²] = ${v} + ${m*m} = ${v+m*m}.`,
 fx:TX`E[X^2]=\operatorname{Var}(X)+E[X]^2`,
 st:[TX`Square the mean::${tp(m)}^2=${m*m}`,
  TX`Add the variance::${v}+${m*m}=${v+m*m}`]}});
g('prob','g-system','Chain or backup',r=>{const a=r.i(6,9)/10,b=r.i(6,9)/10,m=r.i(0,1);return{q:m?`A service works if either of two independent systems works (probabilities ${a} and ${b}). What is the chance that it works?`:`A service needs two independent systems (they work with probabilities ${a} and ${b}). What is the chance that it fails?`,a:m?a+b-a*b:1-a*b,d:[a*b,(1-a)*(1-b),m?1-a*b:a+b-a*b,(a+b)/2],s:m?`It fails only if both fail: ${N(1-a)} × ${N(1-b)} = ${N((1-a)*(1-b))}. So it works with probability ${N(a+b-a*b)}.`:`Both work with probability ${N(a*b)}. The complement is ${N(1-a*b)}.`,
 fx:TX`${m?'P(\\text{works})=1-(1-a)(1-b)':'P(\\text{fails})=1-a\\,b'}`,
 st:[...(m?[TX`Both fail::${N(1-a)}\cdot ${N(1-b)}=${N((1-a)*(1-b))}`]:[]),
  ...(m?[TX`Complement::1-${N((1-a)*(1-b))}=${N(a+b-a*b)}`]:[]),
  ...(!m?[TX`Both work::${a}\cdot ${b}=${N(a*b)}`]:[]),
  ...(!m?[TX`Complement::1-${N(a*b)}=${N(1-a*b)}`]:[])]}});
// ---------- statistics
g('stat','g-z','Comparing two exams',r=>{const s=r.p([4,5,8,10]),z=r.i(1,5)/2,m=r.i(50,70);return{q:`An exam has mean ${m} and standard deviation ${s}. You score ${N(m+z*s)}. What is your z-score?`,a:z,d:[z*s,z*s/(s*s),-z,z+1],s:`(${N(m+z*s)} − ${m})/${s} = ${N(z)}.`,
 fx:TX`z=\frac{x-\mu}{\sigma}`,
 st:[TX`Distance from the mean::${N(m+z*s)}-${m}=${N(z*s)}`,
  TX`Divide by σ::\frac{${N(z*s)}}{${s}}=${N(z)}`]}});
g('stat','g-ci','Confidence interval',r=>{const n=r.p([25,64,100,400]),s=r.p([10,20,5]),m=r.i(40,90),e=1.96*s/Math.sqrt(n),P=x=>`${N(m-x,2)} to ${N(m+x,2)}`;return{q:`${n} users spend a mean of ${m} minutes, with σ = ${s}. What is the 95% confidence interval for the mean?`,a:P(e),d:[P(1.96*s),P(s/Math.sqrt(n)),P(1.96*s/n),P(2*e)],s:`Standard error = ${s}/√${n} = ${N(s/Math.sqrt(n))}. The margin is 1.96 times that, ${N(e,2)}.`,
 fx:TX`\bar x\pm1.96\,\frac{\sigma}{\sqrt n}`,
 st:[TX`Standard error::\frac{${s}}{\sqrt{${n}}}=\frac{${s}}{${Math.sqrt(n)}}${teq(s/Math.sqrt(n))}`,
  TX`Margin::1.96\cdot ${N(s/Math.sqrt(n))}${teq(e,2)}`,
  TX`Interval::${m}-${N(e,2)}=${N(m-e,2)},\quad ${m}+${N(e,2)}=${N(m+e,2)}`]}});
g('stat','g-size','How many users to survey?',r=>{const s=r.i(2,8)*5,e=r.i(2,5),x=(1.96*s/e)**2;return{q:`You want a 95% interval with a margin of ${e}, and σ = ${s}. What is the smallest sample size?`,a:Math.ceil(x),d:[Math.floor(x),Math.ceil(1.96*s/e),Math.ceil((s/e)**2)],s:`n = (1.96 × ${s}/${e})² ≈ ${N(x,2)}. Always round up, to ${Math.ceil(x)}.`,
 fx:TX`n=\left(\frac{1.96\,\sigma}{E}\right)^2`,
 st:[TX`Inside the bracket::\frac{1.96\cdot ${s}}{${e}}${teq(1.96*s/e)}`,
  TX`Square::${N(1.96*s/e)}^2\approx ${N(x,2)}`,
  TX`Round up::n=${Math.ceil(x)}`]}});
g('stat','g-shrink','Shrinking the error',r=>{const n=r.p([25,50,64,100,150]),k=r.i(2,5);return{q:`A survey of ${n} people has some standard error. What sample size makes it ${k} times smaller?`,a:n*k*k,d:[n*k,n*k*k*k,n*(k+1)],s:`The standard error falls with √n. Making it ${k} times smaller needs ${k}² = ${k*k} times the data, ${n*k*k}.`,
 fx:TX`SE=\frac{\sigma}{\sqrt n}`,
 st:[TX`To divide the error by ${k}, √n must grow by ${k}::\sqrt{n_{\text{new}}}=${k}\sqrt{${n}}`,
  TX`Square both sides::n_{\text{new}}=${k}^2\cdot ${n}=${n*k*k}`]}});
g('stat','g-var','Sample variance',r=>{const m=r.i(5,20),a=r.i(1,4),b=r.i(1,5),x=r.sh([m-a,m+a,m-b,m+b]),S=2*(a*a+b*b);return{q:`Response times are ${x.join(', ')} seconds. What is the unbiased sample variance?`,a:S/3,d:[S/4,Math.sqrt(S/3),S],f:z=>N(z,2),s:`The mean is ${m}. The squared deviations add to ${S}. Divide by n − 1 = 3 to get ${N(S/3,2)}.`,
 fx:TX`s^2=\frac{1}{n-1}\sum(x_i-\bar x)^2`,
 st:[TX`Mean::\bar x=\frac{${x.join('+')}}{4}=${m}`,
  TX`Squared deviations::${x.map(q=>tp(q-m)+'^2').join('+')}=${S}`,
  TX`Divide by n − 1 = 3::\frac{${S}}{3}${teq(S/3,2)}`]}});
g('stat','g-corr','Correlation',r=>{const a=r.i(2,6),b=r.i(2,6),p=r.nz(-9,9)/10,c=p*a*b;return{q:`Study time and score have covariance ${N(c)} and standard deviations ${a} and ${b}. What is the correlation?`,a:p,d:[c/(a*a*b*b),-p,c/a,c/(a+b)],s:`${N(c)}/(${a} × ${b}) = ${N(p)}. The result must lie between −1 and 1.`,
 fx:TX`\rho=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\,\sigma_Y}`,
 st:[TX`Product of the standard deviations::${a}\cdot ${b}=${a*b}`,
  TX`Divide::\frac{${N(c)}}{${a*b}}=${N(p)}`]}});
g('stat','g-wmean','Combining two classes',r=>{const[a,b]=r.p([[10,30],[20,30],[40,10],[20,80],[15,45]]),x=r.i(50,70),y=x+r.i(2,5)*5;return{q:`${a} students average ${x} and another ${b} average ${y}. What is the average of all of them?`,a:(a*x+b*y)/(a+b),d:[(x+y)/2,(b*x+a*y)/(a+b),y-1],f:z=>N(z,2),s:`Weight by class size: (${a} × ${x} + ${b} × ${y})/${a+b} = ${N((a*x+b*y)/(a+b),2)}.`,
 fx:TX`\bar x=\frac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}`,
 st:[TX`Total points::${a}\cdot ${x}+${b}\cdot ${y}=${a*x+b*y}`,
  TX`Total students::${a}+${b}=${a+b}`,
  TX`Divide::\frac{${a*x+b*y}}{${a+b}}${teq((a*x+b*y)/(a+b),2)}`]}});
g('stat','g-units','Changing units',r=>{const m=r.i(10,30),s=r.i(2,6),a=r.p([2,3,1.8]),b=r.p([32,10,5]),P=(x,y)=>`${N(x)} and ${N(y)}`;return{q:`Temperatures have mean ${m} and standard deviation ${s}. Each value is converted by y = ${a}x + ${b}. What are the new mean and standard deviation?`,a:P(a*m+b,a*s),d:[P(a*m+b,a*s+b),P(a*m,a*s),P(a*m+b,s),P(a*m+b,a*a*s)],s:`The mean becomes ${a} × ${m} + ${b} = ${N(a*m+b)}. Shifts do not change spread, so the standard deviation is ${a} × ${s} = ${N(a*s)}.`,
 fx:TX`\bar y=a\,\bar x+b,\quad\sigma_y=|a|\,\sigma_x`,
 st:[TX`New mean::${a}\cdot ${m}+${b}=${N(a*m+b)}`,
  TX`New standard deviation::${a}\cdot ${s}=${N(a*s)}`]}});
g('stat','g-outlier','One bad reading',r=>{const n=r.p([5,10,20]),m=r.i(10,30),e=r.i(2,9)*n;return{q:`The mean of ${n} readings is ${m}. One reading was recorded ${e} too high. What is the correct mean?`,a:m-e/n,d:[m-e,m+e/n,m],s:`The total drops by ${e}, so the mean drops by ${e}/${n} = ${e/n}, to ${N(m-e/n)}.`,
 fx:TX`\bar x_{\text{new}}=\bar x-\frac{\text{error}}{n}`,
 st:[TX`Effect on the mean::\frac{${e}}{${n}}=${N(e/n)}`,
  TX`Subtract::${m}-${N(e/n)}=${N(m-e/n)}`]}});
g('stat','g-mle','Best-fitting parameter',r=>{const m=r.i(0,2),n=r.p([10,20,50]),k=r.i(2,9)*n/10,x=r.sh([1,2,3,4,5,6]).slice(0,4),t=x.reduce((a,b)=>a+b);return {...(m===0?{q:`A coin shows ${k} heads in ${n} tosses. What is the maximum likelihood estimate of P(heads)?`,a:k/n,d:[.5===k/n?.45:.5,(k+1)/(n+2),1-k/n===k/n?.6:1-k/n],s:`For a Bernoulli model the estimate is successes over trials: ${k}/${n} = ${N(k/n)}.`}:m===1?{q:`Waiting times ${x.join(', ')} come from an exponential distribution. What is the maximum likelihood estimate of its rate λ?`,a:4/t,d:[t/4,1/t,t/3],s:`λ̂ = 1/mean = 4/${t} ≈ ${N(4/t)}.`}:{q:`Daily counts ${x.join(', ')} follow a Poisson distribution. What is the maximum likelihood estimate of λ?`,a:t/4,d:[4/t,t,t/3],s:`For a Poisson model it is the sample mean: ${t}/4 = ${N(t/4)}.`}),
 fx:TX`${['\\hat p=\\frac{\\text{successes}}{n}','\\hat\\lambda=\\frac{1}{\\bar x}','\\hat\\lambda=\\bar x'][m]}`,
 st:[...(m===0?[TX`The log-likelihood is::${k}\ln p+${n-k}\ln(1-p)`]:[]),
  ...(m===0?[TX`Set its derivative to zero::\frac{${k}}{p}=\frac{${n-k}}{1-p}`]:[]),
  ...(m===0?[TX`Solve::\hat p=\frac{${k}}{${n}}=${N(k/n)}`]:[]),
  ...(m>0?[TX`Mean of the data::\bar x=\frac{${x.join('+')}}{4}=\frac{${t}}{4}=${N(t/4)}`]:[]),
  ...(m===1?[TX`Take the reciprocal::\hat\lambda=\frac{4}{${t}}${teq(4/t)}`]:[]),
  ...(m===2?[TX`That is the estimate::\hat\lambda=${N(t/4)}`]:[])]}});
g('stat','g-emp','Share above a limit',r=>{const m=r.i(50,150),s=r.i(5,15),k=r.i(1,2),u=r.i(0,1);return{q:`Scores are normal with mean ${m} and standard deviation ${s}. About what share lies ${u?'above':'below'} ${u?m+k*s:m-k*s}?`,a:k===1?'16%':'2.5%',d:['16%','2.5%','5%','32%','34%'].filter(x=>x!==(k===1?'16%':'2.5%')),s:`That limit is ${k} standard deviation${k>1?'s':''} from the mean. About ${k===1?68:95}% lies within, so ${k===1?32:5}% lies outside, split over two sides.`,
 fx:TX`P(|X-\mu|<\sigma)\approx68\%,\quad P(|X-\mu|<2\sigma)\approx95\%`,
 st:[TX`Distance in standard deviations::\frac{${u?m+k*s:m-k*s}-${m}}{${s}}=${u?k:-k}`,
  TX`Share outside on both sides::100\%-${k===1?68:95}\%=${k===1?32:5}\%`,
  TX`Half of it lies on one side::\frac{${k===1?32:5}\%}{2}=${k===1?16:2.5}\%`]}});
g('stat','g-ztest','Is the change real?',r=>{const n=r.p([25,64,100]),s=r.p([10,20]),m=r.i(50,80),d=r.i(1,6),z=d/(s/Math.sqrt(n));return{q:`The old mean is ${m} with σ = ${s}. A sample of ${n} has mean ${m+d}. What is the z statistic?`,a:z,d:[d/s,d/(s/n),d*Math.sqrt(n)/(s*s)],f:x=>N(x,2),s:`Standard error = ${s}/√${n} = ${N(s/Math.sqrt(n))}. So z = ${d}/${N(s/Math.sqrt(n))} = ${N(z,2)}. ${z>1.96?'That is above 1.96, so it is significant at 5%.':'That is below 1.96, so it is not significant at 5%.'}`,
 fx:TX`z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}`,
 st:[TX`Standard error::\frac{${s}}{\sqrt{${n}}}${teq(s/Math.sqrt(n))}`,
  TX`Difference::${m+d}-${m}=${d}`,
  TX`Divide::z=\frac{${d}}{${N(s/Math.sqrt(n))}}${teq(z,2)}`]}});
g('stat','g-prop','Poll error',r=>{const p=r.p([.5,.2,.8,.1,.9]),n=r.p([100,400,900]);return{q:`In a poll of ${n} people, ${pc(p)} say yes. What is the standard error of this share?`,a:Math.sqrt(p*(1-p)/n),d:[p*(1-p)/n,Math.sqrt(p*(1-p))/n,Math.sqrt(p/n)],f:x=>N(x,4),s:`√(p(1 − p)/n) = √(${N(p*(1-p))}/${n}) = ${N(Math.sqrt(p*(1-p)/n),4)}.`,
 fx:TX`SE=\sqrt{\frac{p(1-p)}{n}}`,
 st:[TX`Top::${p}\cdot ${N(1-p)}=${N(p*(1-p))}`,
  TX`Divide by n::\frac{${N(p*(1-p))}}{${n}}${teq(p*(1-p)/n,7)}`,
  TX`Root::\sqrt{${N(p*(1-p)/n,7)}}${teq(Math.sqrt(p*(1-p)/n),4)}`]}});
// ---------- programming
const B='```';
g('prog','g-digits','Recursion on digits',r=>{const n=r.i(1000,99999),m=r.i(0,1),D=String(n).split('').map(Number),s=D.reduce((a,b)=>a+b),a=m?D.length:s;return{q:`What does f(${n}) return?\n${B}\ndef f(n):\n    if n == 0:\n        return 0\n    return ${m?'1':'n % 10'} + f(n // 10)\n${B}`,a,d:[m?s:D.length,D[D.length-1],a+1,a-1,n],s:m?`It adds 1 for each digit, so it counts digits: ${a}.`:`It adds the digits: ${D.join(' + ')} = ${a}.`,
 fx:TX`rule: n % 10 is the last digit of n, and n // 10 removes it. The recursion stops at 0.`,
 st:[TX`Digits removed, last one first::${D.slice().reverse().join(',\;')}`,
  ...(!m?[TX`Each call adds its digit::${D.slice().reverse().join('+')}=${a}`]:[]),
  ...(m?[TX`Each call adds 1::${D.map(()=>1).join('+')}=${a}`]:[])]}});
g('prog','g-halve','Halving loop',r=>{const x=r.i(10,400),k=Math.floor(Math.log2(x)+1e-9);return{q:`How many times does this loop run when x = ${x}?\n${B}\nwhile x > 1:\n    x //= 2\n${B}`,a:k,d:[k+1,k-1,x>>1,x-1],s:`Each pass halves x, so it runs ⌊log₂ ${x}⌋ = ${k} times.`,
 fx:TX`\text{runs}=\lfloor\log_2x\rfloor`,
 st:[TX`Follow x::${Array.from({length:k+1},(_,i)=>x>>i).join('\\to ')}`,
  TX`Count the arrows::${k}`,
  TX`Check with powers of 2::2^${k}=${2**k}\le ${x}<${2**(k+1)}=2^{${k+1}}`]}});
g('prog','g-pairs','Comparing users',r=>{const n=r.i(5,20),m=r.i(0,1);return{q:`How many times does compare run for n = ${n}?\n${B}\nfor i in range(n):\n    for j in range(${m?'i + 1, n':'n'}):\n        compare(i, j)\n${B}`,a:m?n*(n-1)/2:n*n,d:[m?n*n:n*(n-1)/2,n*(n+1)/2,2*n,n*(n-1)],s:m?`Each pair once: n(n − 1)/2 = ${n*(n-1)/2}. The growth is still O(n²).`:`The inner loop always runs n times, so n² = ${n*n}.`,
 fx:TX`${m?'\\sum_{i=0}^{n-1}(n-1-i)=\\frac{n(n-1)}{2}':'n\\cdot n=n^2'}`,
 st:[...(m?[TX`The inner loop runs fewer times each round::${n-1}+${n-2}+\dots+1+0`]:[]),
  ...(m?[TX`Add them up::\frac{${n}\cdot ${n-1}}{2}=${n*(n-1)/2}`]:[]),
  ...(!m?[TX`The inner loop runs ${n} times for each of ${n} outer rounds::${n}\cdot ${n}=${n*n}`]:[])]}});
g('prog','g-range','Range with a step',r=>{const a=r.i(1,6),s=r.i(2,4),b=a+s*r.i(2,5)+r.i(0,s-1),l=[];for(let i=a;i<b;i+=s)l.push(i);const t=l.reduce((x,y)=>x+y);const nx=l[l.length-1]+s;return{q:`What is \`sum(range(${a}, ${b}, ${s}))\`?`,a:t,d:[t+nx,t-l[l.length-1],t+b,t-a],s:`The values are ${l.join(', ')}. The stop value ${b} is never included. The sum is ${t}.`,
 fx:TX`rule: range(a, b, s) starts at a, adds s each time and stops before b.`,
 st:[TX`Values::${l.join(',\;')}`,
  TX`The next value would be ${nx}, which is not below ${b}, so it is left out.`,
  TX`Add::${l.join('+')}=${t}`]}});
g('prog','g-slice','Slicing a list',r=>{const x=[10,20,30,40,50,60,70,80].slice(0,r.i(6,8)),a=r.i(0,2),b=r.i(a+3,x.length),s=r.i(1,3),n=r.i(0,2);const f=(p,q,k)=>x.filter((_,i)=>i>=p&&i<q&&(i-p)%k===0),rv=x.slice().reverse();if(!n){const o=rv.filter((_,i)=>i%2===0);return{q:`What is \`${L(x)}[::-2]\`?`,a:L(o),d:[L(rv.filter((_,i)=>i%2)),L(o.slice().reverse()),L(x.filter((_,i)=>i%2===0).slice(0,2)),L(rv)],s:`It starts at the last item and moves two places left each time.`,
 fx:TX`rule: x[a:b:s] starts at index a, steps by s and stops before index b. Counting starts at 0.`,
 st:[...(!n?[TX`Start at the last index, ${x.length-1}, because the step is negative.`]:[]),
  ...(!n?[TX`Indices taken::${x.map((_,i)=>x.length-1-i).filter((_,i)=>i%2===0).join(',\;')}`]:[]),
  ...(!n?[TX`Items at those indices::${x.slice().reverse().filter((_,i)=>i%2===0).join(',\;')}`]:[]),
  ...(n?[TX`Indices taken::${x.map((_,i)=>i).filter(i=>i>=a&&i<b&&(i-a)%s===0).join(',\;')}`]:[]),
  ...(n?[TX`Items at those indices::${f(a,b,s).join(',\;')}`]:[])]}}return{q:`What is \`${L(x)}[${a}:${b}${s>1?':'+s:''}]\`?`,a:L(f(a,b,s)),d:[L(f(a,b+1,s)),L(f(a+1,b,s)),L(f(a,b-1,s)),L(f(a+1,b+1,s)),L(f(Math.max(0,a-1),b,s)),L(f(a,b,s+1)),L(x.slice(a,a+2)),L(x.slice(a,b+1)),L(x.slice(b-1))],s:`It starts at index ${a}${s>1?`, steps by ${s}`:''} and stops before index ${b}. Indices start at 0.`,
 fx:TX`rule: x[a:b:s] starts at index a, steps by s and stops before index b. Counting starts at 0.`,
 st:[...(!n?[TX`Start at the last index, ${x.length-1}, because the step is negative.`]:[]),
  ...(!n?[TX`Indices taken::${x.map((_,i)=>x.length-1-i).filter((_,i)=>i%2===0).join(',\;')}`]:[]),
  ...(!n?[TX`Items at those indices::${x.slice().reverse().filter((_,i)=>i%2===0).join(',\;')}`]:[]),
  ...(n?[TX`Indices taken::${x.map((_,i)=>i).filter(i=>i>=a&&i<b&&(i-a)%s===0).join(',\;')}`]:[]),
  ...(n?[TX`Items at those indices::${f(a,b,s).join(',\;')}`]:[])]}});
g('prog','g-rpn','Calculator stack',r=>{const[a,b,c]=[r.i(2,9),r.i(2,9),r.i(2,6)],m=r.i(0,2),z=[[`${a} ${b} + ${c} *`,(a+b)*c,`(${a} + ${b}) × ${c}`],[`${a} ${b} ${c} * +`,a+b*c,`${a} + (${b} × ${c})`],[`${a} ${b} * ${c} -`,a*b-c,`(${a} × ${b}) − ${c}`]][m];return{q:`A stack evaluates the postfix expression \`${z[0]}\`. What is the result?`,a:z[1],d:[(a+b)*c,a+b*c,a*b-c,a+b+c,a*(b-c),a*b+c].filter(x=>x!==z[1]),s:`Each operator takes the top two values: ${z[2]} = ${z[1]}.`,
 fx:TX`rule: Numbers go on the stack. An operator takes the top two off and puts the result back.`,
 st:[...(m===0?[TX`Push ${a} and ${b}, then + gives::${a}+${b}=${a+b}`]:[]),
  ...(m===0?[TX`Push ${c}, then * gives::${a+b}\cdot ${c}=${(a+b)*c}`]:[]),
  ...(m===1?[TX`Push ${a}, ${b} and ${c}, then * takes the top two::${b}\cdot ${c}=${b*c}`]:[]),
  ...(m===1?[TX`Then + gives::${a}+${b*c}=${a+b*c}`]:[]),
  ...(m===2?[TX`Push ${a} and ${b}, then * gives::${a}\cdot ${b}=${a*b}`]:[]),
  ...(m===2?[TX`Push ${c}, then − gives::${a*b}-${c}=${a*b-c}`]:[])]}});
g('prog','g-bubble','One bubble sort pass',r=>{let x;do x=r.sh([1,2,3,4,5,6,7,8,9]).slice(0,5);while(x[4]===Math.max(...x)||x.filter((v,i)=>i&&v<x[i-1]).length<2);const p=y=>{y=y.slice();for(let i=0;i<y.length-1;i++)if(y[i]>y[i+1])[y[i],y[i+1]]=[y[i+1],y[i]];return y},o=p(x),se=x.slice(),i=se.indexOf(Math.min(...se));[se[0],se[i]]=[se[i],se[0]];return{q:`What does ${L(x)} become after one full left-to-right pass of bubble sort?`,a:L(o),d:[L(x.slice().sort((a,b)=>a-b)),L(p(o)),L(se),L(x.slice().reverse()),L([o[1],o[0],...o.slice(2)])],s:`Swap neighbors that are out of order, from left to right. The largest value, ${Math.max(...x)}, ends in its final place: ${L(o)}.`,
 fx:TX`rule: Compare each pair of neighbors from left to right and swap them if the left one is larger.`,
 st:[...(()=>{const y=x.slice(),q=[];for(let i=0;i<y.length-1;i++){const w=y[i]>y[i+1];const c=`${y[i]} and ${y[i+1]}: ${w?'swap':'keep'}`;if(w)[y[i],y[i+1]]=[y[i+1],y[i]];q.push(`${c}, giving ${L(y)}`)}return q})()]}});
g('prog','g-bsearch','Binary search limit',r=>{const n=r.p([100,500,1000,5000,10000,100000,1000000,50]),k=Math.floor(Math.log2(n))+1;return{q:`You have ${N(n)} sorted IDs in an array. At most how many elements does binary search check?`,a:k,d:[k+3,k-3,n/2,Math.round(Math.sqrt(n))],s:`2^${k-1} = ${N(2**(k-1))} ≤ ${N(n)} < ${N(2**k)} = 2^${k}, so ${k} checks are enough.`,
 fx:TX`\text{checks}=\lfloor\log_2n\rfloor+1`,
 st:[TX`Each check halves what is left, so find the powers of 2 around n::2^{${k-1}}=${N(2**(k-1))}\le ${N(n)}<${N(2**k)}=2^{${k}}`,
  TX`So the logarithm rounds down to::\lfloor\log_2${N(n)}\rfloor=${k-1}`,
  TX`Add the final check::${k-1}+1=${k}`]}});
g('prog','g-recur','Trace a recursion',r=>{const a=r.i(1,2),b=r.i(1,3),n=r.i(4,5),v=[r.i(0,1),1];for(let i=2;i<=n;i++)v[i]=a*v[i-1]+b*v[i-2];return{q:`What does f(${n}) return?\n${B}\ndef f(n):\n    if n == 0: return ${v[0]}\n    if n == 1: return 1\n    return ${a>1?a+' * ':''}f(n - 1) + ${b>1?b+' * ':''}f(n - 2)\n${B}`,a:v[n],d:[v[n-1],v[n]+b,v[n]-a,v[n]+v[n-1]],s:`Build up from the base cases: ${v.map((x,i)=>`f(${i}) = ${x}`).join(', ')}.`,
 fx:TX`f(n)=${a>1?a:''}f(n-1)+${b>1?b:''}f(n-2)`,
 st:[TX`Base cases::f(0)=${v[0]},\quad f(1)=1`,
  ...v.slice(2).map((z,i)=>TX`::f(${i+2})=${a}\cdot ${v[i+1]}+${b}\cdot ${v[i]}=${z}`)]}});
g('prog','g-floor','Division with negatives',r=>{const b=r.i(2,5),a=-(r.i(1,4)*b+r.i(1,b-1)),m=r.i(0,1),q=Math.floor(a/b),p=a-q*b;return{q:`In Python, what is \`${a} ${m?'//':'%'} ${b}\`?`,a:m?q:p,d:m?[q+1,-q,a/b]:[p-b,-p,0],s:`Floor division rounds down, so ${a} // ${b} = ${q}. The remainder is ${a} − (${q} × ${b}) = ${p}, never negative for a positive divisor.`,
 fx:TX`a=q\cdot b+r,\quad q=\left\lfloor\frac ab\right\rfloor,\quad0\le r<b`,
 st:[TX`Exact division::\frac{${a}}{${b}}${teq(a/b)}`,
  TX`Round down, away from zero here::q=${q}`,
  TX`Remainder::r=${a}-(${q})\cdot ${b}=${p}`]}});
g('prog','g-queue','Round-robin scheduler',r=>{const x=r.sh([1,2,3,4,5]).slice(0,4),k=r.i(1,3),R=(k)=>L([...x.slice(k),...x.slice(0,k)]);return{q:`A queue holds jobs ${L(x)}, front first. The front job moves to the back, ${k} time${k>1?'s':''}. What is the queue now?`,a:R(k),d:[0,1,2,3].filter(i=>i!==k).map(R).concat(L(x.slice().reverse())),s:`Each move takes one job from the front: after ${k}, the queue is ${R(k)}.`,
 fx:TX`rule: First in, first out. A move takes the front job and puts it at the back.`,
 st:[...Array.from({length:k},(_,i)=>`After move ${i+1}: ${R(i+1)}`)]}});
g('prog','g-stack','Push and pop',r=>{const x=r.sh([1,2,3,4,5,6,7,8,9]).slice(0,5),o=[`push ${x[0]}`,`push ${x[1]}`,'pop',`push ${x[2]}`,`push ${x[3]}`,'pop',...(r.i(0,1)?['pop']:[`push ${x[4]}`])],s=[];o.forEach(y=>y==='pop'?s.pop():s.push(+y.slice(5)));return{q:`A stack starts empty: ${o.join(', ')}. What is on top now?`,a:s[s.length-1],d:x,s:`The stack from bottom to top is ${L(s)}, so the top is ${s[s.length-1]}.`,
 fx:TX`rule: Last in, first out. A pop removes the newest item.`,
 st:[...(()=>{const q=[],z=[];for(const y of o){y==='pop'?q.pop():q.push(+y.slice(5));z.push(`${y}: ${L(q)}`)}return z})()]}});
g('prog','g-fibcalls','Cost of plain recursion',r=>{const n=r.i(4,7),c=[1,1];for(let i=2;i<=n;i++)c[i]=1+c[i-1]+c[i-2];return{q:`Counting the first call, how many calls does fib(${n}) make?\n${B}\ndef fib(n):\n    return n if n < 2 else fib(n-1) + fib(n-2)\n${B}`,a:c[n],d:[n,2**n,c[n-1],c[n]-1],s:`Calls: C(n) = 1 + C(n − 1) + C(n − 2), so ${c.join(', ')}. Storing results cuts this to O(n).`,
 fx:TX`C(n)=1+C(n-1)+C(n-2),\quad C(0)=C(1)=1`,
 st:[...c.slice(2).map((z,i)=>TX`::C(${i+2})=1+${c[i+1]}+${c[i]}=${z}`)]}});
g('prog','g-bstheight','Height of a search tree',r=>{const x=r.sh([2,5,8,11,14,17,20]).slice(0,6);let t=null;const ins=(t,v)=>t?(v<t.v?{...t,l:ins(t.l,v)}:{...t,r:ins(t.r,v)}):{v},h=t=>t?1+Math.max(h(t.l),h(t.r)):0;x.forEach(v=>t=ins(t,v));const k=h(t);return{q:`The values ${x.join(', ')} are inserted in this order into an empty binary search tree. How many levels does it have?`,a:k,d:[k+1,k-1,k+2,k-2].filter(z=>z>0&&z<8),s:`Smaller values go left, larger go right. The longest path from the root, ${x[0]}, has ${k} nodes.`,
 fx:TX`rule: Go left if the value is smaller than the node and right if it is larger, until a free place is found.`,
 st:[...(()=>{const q=[],w=(t,d)=>{if(!t)return;(q[d]=q[d]||[]).push(t.v);w(t.l,d+1);w(t.r,d+1)};w(t,0);return q.map((z,i)=>`Level ${i+1}: ${z.join(', ')}`)})(),
  TX`Count the levels::${k}`]}});
g('prog','g-heapidx','Heap in an array',r=>{const i=r.i(2,12),m=r.i(0,1);return {...(m?{q:`A binary heap is stored in an array that starts at index 0. What is the index of the left child of the node at index ${i}?`,a:2*i+1,d:[2*i,2*i+2,i+1],s:`Children of i are at 2i + 1 and 2i + 2, so the left one is at ${2*i+1}.`}:{q:`A binary heap is stored in an array that starts at index 0. What is the index of the parent of the node at index ${i}?`,a:(i-1)>>1,d:[(i>>1)===((i-1)>>1)?((i-1)>>1)+1:i>>1,i-1,((i-1)>>1)+2],s:`The parent of i is at ⌊(i − 1)/2⌋ = ${(i-1)>>1}.`}),
 fx:TX`\text{left}=2i+1,\quad\text{right}=2i+2,\quad\text{parent}=\left\lfloor\frac{i-1}{2}\right\rfloor`,
 st:[...(m?[TX`Put in i = ${i}::2\cdot ${i}+1=${2*i+1}`]:[]),
  ...(!m?[TX`Put in i = ${i}::\left\lfloor\frac{${i}-1}{2}\right\rfloor=\left\lfloor ${N((i-1)/2)}\right\rfloor=${(i-1)>>1}`]:[])]}});
g('prog','g-treenodes','Full binary tree',r=>{const h=r.i(3,8);return{q:`A perfect binary tree has ${h} levels. How many nodes does it have?`,a:2**h-1,d:[2**h,2**(h-1),2**(h-1)-1,h*h],s:`1 + 2 + 4 + … + 2^${h-1} = 2^${h} − 1 = ${2**h-1}.`,
 fx:TX`1+2+4+\dots+2^{h-1}=2^h-1`,
 st:[TX`Nodes on each level::${Array.from({length:h},(_,i)=>2**i).join('+')}`,
  TX`Formula::2^${h}-1=${2**h}-1=${2**h-1}`]}});
g('prog','g-scale','How running time grows',r=>{const m=r.p([[2,'O(n²)'],[3,'O(n³)'],[1,'O(n)']]),t=r.i(1,5),k=r.i(2,5);return{q:`An ${m[1]} algorithm takes ${t} s on your data. About how long does it take on ${k} times as much data?`,a:`${t*k**m[0]} s`,d:[t*k,t*k*k,t*k**3,t*k+1,t+k,t*k*k*k*k].filter(x=>x!==t*k**m[0]).map(x=>`${x} s`),s:`The time grows by ${k}${m[0]>1?`^${m[0]}`:''} = ${k**m[0]}, so about ${t*k**m[0]} s.`,
 fx:TX`T(kn)=k^p\,T(n)\;\text{ for an }O(n^p)\text{ algorithm}`,
 st:[TX`Growth factor::${k}^${m[0]}=${k**m[0]}`,
  TX`New time::${t}\cdot ${k**m[0]}=${t*k**m[0]}\text{ s}`]}});
g('prog','g-graph','Everyone connected',r=>{const n=r.i(5,15);return{q:`In a network every pair of ${n} computers has a direct cable. How many cables are there?`,a:n*(n-1)/2,d:[n*(n-1),n*n,n-1,n*(n+1)/2],s:`Each pair counts once: ${n} × ${n-1}/2 = ${n*(n-1)/2}.`,
 fx:TX`\binom n2=\frac{n(n-1)}{2}`,
 st:[TX`Each computer connects to::${n}-1=${n-1}\text{ others}`,
  TX`That counts every cable twice, so halve it::\frac{${n}\cdot ${n-1}}{2}=${n*(n-1)/2}`]}});
g('prog','g-bits','Bitwise logic',r=>{const a=r.i(5,15),b=r.i(3,14)^(0),o=r.p(['&','|','^']),f={'&':a&b,'|':a|b,'^':a^b},bn=x=>x.toString(2).padStart(4,'0');return{q:`In Python, what is \`${a} ${o} ${b}\`?`,a:f[o],d:[a&b,a|b,a^b,a+b,Math.abs(a-b)].filter(x=>x!==f[o]),s:`In binary: ${bn(a)} ${o} ${bn(b)} = ${bn(f[o])}, which is ${f[o]}. ${{'&':'& keeps bits set in both.','|':'| keeps bits set in either.','^':'^ keeps bits that differ.'}[o]}`,
 fx:TX`rule: ${({'&':'& gives 1 only where both bits are 1.','|':'| gives 1 where at least one bit is 1.','^':'^ gives 1 where the bits differ.'})[o]}`,
 st:[TX`First number in binary::${a}=${bn(a)}_2`,
  TX`Second number in binary::${b}=${bn(b)}_2`,
  TX`Combine bit by bit::${bn(f[o])}_2=${f[o]}`]}});
g('prog','g-binary','Reading binary',r=>{const n=r.i(9,60);return{q:`What is the binary number ${n.toString(2)} in decimal?`,a:n,d:[n+1,n-1,n*2,parseInt(n.toString(2).split('').reverse().join(''),2)===n?n+2:parseInt(n.toString(2).split('').reverse().join(''),2)],s:`Add the powers of 2: ${n.toString(2).split('').map((c,i,a)=>c==='1'?2**(a.length-1-i):0).filter(x=>x).join(' + ')} = ${n}.`,
 fx:TX`\sum_i b_i\,2^i`,
 st:[TX`Place values of the 1s::${n.toString(2).split('').map((c,i,a)=>c==='1'?'2^{'+(a.length-1-i)+'}':0).filter(x=>x).join('+')}`,
  TX`Add::${n.toString(2).split('').map((c,i,a)=>c==='1'?2**(a.length-1-i):0).filter(x=>x).join('+')}=${n}`]}});
g('prog','g-comp','List comprehension',r=>{const n=r.i(6,10),k=r.i(2,3),m=r.i(0,1),l=[];for(let i=0;i<n;i++)if((i%k===0)===!!m)l.push(i*i);const t=l.reduce((a,b)=>a+b),o=[];for(let i=0;i<=n;i++)if((i%k===0)===!!m)o.push(i*i);const u=[];for(let i=0;i<n;i++)if((i%k===0)!==!!m)u.push(i*i);return{q:`What is this value?\n${B}\nsum(i * i for i in range(${n}) if i % ${k} ${m?'==':'!='} 0)\n${B}`,a:t,d:[u.reduce((a,b)=>a+b,0),o.reduce((a,b)=>a+b)===t?t+n:o.reduce((a,b)=>a+b),l.reduce((a,b)=>a+Math.sqrt(b),0)],s:`The values kept are ${l.join(' + ')} = ${t}. range(${n}) stops at ${n-1}.`,
 fx:TX`rule: The condition is tested for each i in range(${n}), and i * i is added only when it is true.`,
 st:[TX`Values of i that pass::${l.map(Math.sqrt).join(',\;')}`,
  TX`Their squares::${l.join('+')}=${t}`]}});
g('prog','g-forwhile','Same loop, written with while',r=>{const a=r.i(0,5),k=r.i(1,4),n=r.i(3,5),b=a+k*n+(k>1?r.i(0,1):0),w=(s,c,body)=>`${B}\ni = ${s}\nwhile i ${c}:\n${body.map(x=>'    '+x).join('\n')}\n${B}`,up=`i += ${k}`,out=[];for(let i=a;i<b;i+=k)out.push(i);const on=(b-a)%k===0;return{q:`Which while loop prints the same values as this for loop?\n${B}\nfor i in range(${a}, ${b}${k>1?`, ${k}`:''}):\n    print(i)\n${B}`,a:w(a,`< ${b}`,['print(i)',up]),d:r.sh([on?w(a,`<= ${b}`,['print(i)',up]):w(a+k,`< ${b}`,['print(i)',up]),w(a,`< ${b}`,[up,'print(i)']),w(a,`< ${b}`,['print(i)'])]),s:`Start at ${a}, continue while i < ${b}, and add ${k} after the print. The values are ${out.join(', ')}.`,
 fx:'rule: `range(start, stop, step)` becomes three parts: set i to start, loop while i < stop, and add step at the end of the body.',
 st:[`Set the start before the loop: \`i = ${a}\`.`,`The stop value ${b} is never included, so the test is \`i < ${b}\`.`,`Print first, then add the step: \`${up}\`. Adding first would skip ${a}, and leaving it out would loop forever.`,TX`Values printed::${out.join(',\\;')}`]}});
g('prog','g-oopstate','Two objects',r=>{const x=r.i(1,9),y=r.i(1,9),p=r.i(2,9),q=r.i(2,9),al=r.i(0,1),A=al?x+p+q:x+p;return{q:`What is printed?\n${B}\nclass Account:\n    def __init__(self, start):\n        self.total = start\n    def add(self, k):\n        self.total += k\n\na = Account(${x})\nb = ${al?'a':`Account(${y})`}\na.add(${p})\nb.add(${q})\nprint(a.total)\n${B}`,a:A,d:[x+p+q,x+p,al?x:y+q,x,x+q],s:al?`b is another name for the same object, so both calls change it: ${x} + ${p} + ${q} = ${A}.`:`a and b are separate objects. Only a.add(${p}) changes a: ${x} + ${p} = ${A}.`,
 fx:'rule: Calling a class makes a new object with its own attributes. Plain assignment only gives the same object a second name.',
 st:[TX`Start of a::\text{total}=${x}`,al?'`b = a` makes no new object, so a and b are the same account.':`\`b = Account(${y})\` is a separate object with its own total.`,TX`a.add(${p})::${x}+${p}=${x+p}`,al?TX`b.add(${q}) changes the same object::${x+p}+${q}=${A}`:`b.add(${q}) changes only b, so a.total stays ${A}.`]}});
g('prog','g-override','Child class changes a method',r=>{const n=r.i(2,9),k=r.i(2,5),c=r.i(1,9),m=r.i(0,1),A=m?n*k+c:n+c;return{q:`What is printed?\n${B}\nclass Plan:\n    def __init__(self, n):\n        self.n = n\n    def cost(self):\n        return self.n * ${k}\n\nclass Extra(Plan):\n    def cost(self):\n        return ${m?'super().cost()':'self.n'} + ${c}\n\nprint(Extra(${n}).cost())\n${B}`,a:A,d:[n*k,n*k+c,n+c,(n+c)*k,c],s:`Extra has no __init__, so it uses the one from Plan and n = ${n}. ${m?`super().cost() gives ${n*k}, plus ${c} is ${A}.`:`Its own cost replaces the parent version: ${n} + ${c} = ${A}.`}`,
 fx:'rule: Python looks for a method in the child class first, then in the parent. `super()` calls the parent version.',
 st:[`\`Extra(${n})\` runs \`Plan.__init__\`, because Extra does not define its own.`,TX`The attribute is set::n=${n}`,...(m?[TX`super().cost() runs the parent version::${n}\cdot ${k}=${n*k}`,TX`Add ${c}::${n*k}+${c}=${A}`]:['The child defines `cost`, so the parent version never runs.',TX`Child version::${n}+${c}=${A}`])]}});
g('prog','g-llsearch','Walking a linked list',r=>{const n=r.p([50,64,100,128,256,500,1000]),m=r.i(0,1),k=r.i(5,Math.floor(n/2)-3),lg=Math.ceil(Math.log2(n)),A=m?n:k;return{q:m?`A sorted singly linked list has ${N(n)} nodes. In the worst case, how many nodes does a search visit?`:`A singly linked list has ${N(n)} nodes. You search from the head for a value stored in node number ${k}, counting the head as 1. How many nodes do you visit?`,a:A,d:m?[lg,n/2,n-1,1]:[1,n,k-1,k+1,lg],s:m?`A linked list has no index, so you cannot jump to the middle even when it is sorted. The worst case visits all ${N(n)} nodes, which is O(n).`:`Each node only points to the next one, so you pass nodes 1 to ${k}.`,
 fx:TX`\text{linked list search}=O(n)`,
 st:['Only the head can be reached directly. Every other node is found through the one before it.',m?TX`Binary search would need about this many checks, but it needs an index to jump::\log_2 ${n}${teq(Math.log2(n),1)}`:TX`Nodes passed::1,2,\dots,${k}`,m?TX`Worst case, the value is last or missing::${n}`:TX`Count::${k}`]}});
g('prog','g-gcd','Euclid in a loop',r=>{const k=r.i(2,9),[a,b]=r.p([[3,2],[5,3],[7,4],[5,2],[8,3],[7,5]]);return{q:`What does this print?\n${B}\na, b = ${a*k}, ${b*k}\nwhile b:\n    a, b = b, a % b\nprint(a)\n${B}`,a:k,d:[0,1,b*k,a*k,k*2],s:`This is Euclid's algorithm. The greatest common divisor of ${a*k} and ${b*k} is ${k}.`,
 fx:TX`\gcd(a,b)=\gcd(b,\;a\bmod b)`,
 st:[...(()=>{let p=a*k,w=b*k;const q=[];while(w){const z=p%w;q.push(TX`::${p}\bmod ${w}=${z}`);[p,w]=[w,z]}q.push(TX`The remainder is 0, so a holds the answer::a=${p}`);return q})()]}});
g('prog','g-count','Counting with a dictionary',r=>{const w=r.sh('aaabbccd'.split('')).slice(0,7),c={};w.forEach(x=>c[x]=(c[x]||0)+1);const k=r.p(Object.keys(c)),m=r.i(0,1);return{q:`What does this print?\n${B}\nd = {}\nfor x in "${w.join('')}":\n    d[x] = d.get(x, 0) + 1\nprint(${m?'len(d)':`d["${k}"]`})\n${B}`,a:m?Object.keys(c).length:c[k],d:[m?c[k]:Object.keys(c).length,7,8,(m?Object.keys(c).length:c[k])+1,0],s:`The counts are ${Object.entries(c).map(([a,b])=>`${a}: ${b}`).join(', ')}.`,
 fx:TX`rule: d.get(x, 0) returns the count so far, or 0 for a new letter. Then 1 is added.`,
 st:[...Object.entries(c).map(([u,z])=>`Letter ${u} appears ${z} time${z>1?'s':''}`),
  ...(m?[TX`Number of different letters::${Object.keys(c).length}`]:[]),
  ...(!m?[TX`Count asked for, letter ${k}::${c[k]}`]:[])]}});
g('prog','g-while','Doubling savings',r=>{const a=r.i(1,5)*10,b=r.p([2,3]),t=a*b**r.i(2,4)-r.i(1,9);let x=a,n=0;while(x<t){x*=b;n++}return{q:`What does this print?\n${B}\nx, n = ${a}, 0\nwhile x < ${t}:\n    x *= ${b}\n    n += 1\nprint(n)\n${B}`,a:n,d:[n-1,n+1,n+2],s:`x goes ${Array.from({length:n+1},(_,i)=>a*b**i).join(' → ')}. The loop stops once x is at least ${t}, after ${n} steps.`,
 fx:TX`x_n=x_0\cdot ${b}^n\;\text{ until }\;x_n\ge ${t}`,
 st:[TX`Follow x::${Array.from({length:n+1},(_,i)=>a*b**i).join('\\to ')}`,
  TX`The last value is the first one that reaches the limit::${a*b**n}\ge ${t}`,
  TX`Count the steps::n=${n}`]}});
g('prog','g-and','Short-circuit logic',r=>{const a=r.p([0,r.i(1,5)]),b=r.i(6,9),o=r.p(['and','or']),v=o==='and'?(a?b:a):(a||b);return{q:`In Python, what is \`${a} ${o} ${b}\`?`,a:String(v),d:['True','False',String(v===a?b:a),String(a+b)],s:`\`${o}\` returns one of its operands. ${o==='and'?'It gives the first if that is falsy, otherwise the second.':'It gives the first if that is truthy, otherwise the second.'} 0 is falsy.`,
 fx:TX`rule: ${o==='and'?'a and b returns a if a is falsy, otherwise b.':'a or b returns a if a is truthy, otherwise b.'}`,
 st:[TX`The first value is ${a}, which is ${a?'truthy':'falsy'}.`,
  TX`So the result is the ${v===a?'first':'second'} value, ${v}.`]}});
// ---------- machine learning
g('ml','g-conv','Size after a convolution',r=>{let n,k,p,s;do{n=r.p([28,32,64,128,224]);k=r.p([3,5,7]);p=r.i(0,3);s=r.i(1,2)}while(p>k>>1);const o=Math.floor((n-k+2*p)/s)+1;return{q:`A ${n}×${n} image passes through ${k}×${k} filters with stride ${s} and padding ${p}. What is the output width?`,a:o,d:[o-1,Math.floor((n-k+p)/s)+1===o?o+1:Math.floor((n-k+p)/s)+1,Math.floor(n/s)===o?o+2:Math.floor(n/s),n-k],s:`⌊(${n} − ${k} + ${2*p})/${s}⌋ + 1 = ${o}.`,
 fx:TX`\left\lfloor\frac{n-k+2p}{s}\right\rfloor+1`,
 st:[TX`Top of the fraction::${n}-${k}+2\cdot ${p}=${n-k+2*p}`,
  TX`Divide by the stride and round down::\left\lfloor\frac{${n-k+2*p}}{${s}}\right\rfloor=${o-1}`,
  TX`Add 1::${o-1}+1=${o}`]}});
g('ml','g-convpar','Counting filter weights',r=>{const k=r.p([3,5]),a=r.p([3,8,16]),b=r.p([16,32,64]);return{q:`A convolution layer takes ${a} channels and applies ${b} filters of size ${k}×${k}, with biases. How many parameters does it have?`,a:(k*k*a+1)*b,d:[k*k*a*b,(k*k+1)*b,k*k*a+b],s:`(${k} × ${k} × ${a} + 1) × ${b} = ${N((k*k*a+1)*b)}. The image size does not matter.`,
 fx:TX`(k^2\,c_{in}+1)\,c_{out}`,
 st:[TX`Weights in one filter::${k}^2\cdot ${a}=${k*k*a}`,
  TX`Add its bias::${k*k*a}+1=${k*k*a+1}`,
  TX`Times the filters::${k*k*a+1}\cdot ${b}=${N((k*k*a+1)*b)}`]}});
g('ml','g-mlp','Size of a dense network',r=>{const a=r.p([10,20,100,784]),b=r.p([16,32,64]),c=r.p([2,5,10]);return{q:`How many parameters does a dense ${a} → ${b} → ${c} network have, with biases?`,a:(a+1)*b+(b+1)*c,d:[a*b+b*c,(a+1)*b,a*b*c,(a+1)*b+b*c],s:`(${a} + 1) × ${b} + (${b} + 1) × ${c} = ${N((a+1)*b)} + ${N((b+1)*c)} = ${N((a+1)*b+(b+1)*c)}.`,
 fx:TX`\text{layer}=(n_{in}+1)\cdot n_{out}`,
 st:[TX`First layer::(${a}+1)\cdot ${b}=${N((a+1)*b)}`,
  TX`Second layer::(${b}+1)\cdot ${c}=${N((b+1)*c)}`,
  TX`Add::${N((a+1)*b)}+${N((b+1)*c)}=${N((a+1)*b+(b+1)*c)}`]}});
g('ml','g-metrics','Judging a fraud detector',r=>{const t=r.i(2,9)*10,f=r.i(1,6)*5,m=r.i(1,6)*5,n=r.i(10,30)*10,P=t/(t+f),Q0=t/(t+m),F1=2*P*Q0/(P+Q0),A=(t+n)/(t+f+m+n),w=r.i(0,3),z=[['precision',P,`TP/(TP + FP) = ${t}/${t+f}`],['recall',Q0,`TP/(TP + FN) = ${t}/${t+m}`],['F1 score',F1,`2PR/(P + R) with P = ${N(P)} and R = ${N(Q0)}`],['accuracy',A,`(TP + TN)/all = ${t+n}/${t+f+m+n}`]][w];return{q:`A fraud detector has TP = ${t}, FP = ${f}, FN = ${m} and TN = ${n}. What is its ${z[0]}?`,a:z[1],d:[P,Q0,F1,A,n/(n+f)].filter(x=>Math.abs(x-z[1])>.003),s:`${z[2]} ≈ ${N(z[1])}.`,
 fx:TX`${['P=\\frac{TP}{TP+FP}','R=\\frac{TP}{TP+FN}','F_1=\\frac{2PR}{P+R}','\\text{accuracy}=\\frac{TP+TN}{TP+FP+FN+TN}'][w]}`,
 st:[...(w===0||w===2?[TX`Precision::\frac{${t}}{${t}+${f}}=\frac{${t}}{${t+f}}${teq(P)}`]:[]),
  ...(w===1||w===2?[TX`Recall::\frac{${t}}{${t}+${m}}=\frac{${t}}{${t+m}}${teq(Q0)}`]:[]),
  ...(w===2?[TX`Combine::\frac{2\cdot ${N(P)}\cdot ${N(Q0)}}{${N(P)}+${N(Q0)}}${teq(F1)}`]:[]),
  ...(w===3?[TX`Right decisions::${t}+${n}=${t+n}`]:[]),
  ...(w===3?[TX`All decisions::${t}+${f}+${m}+${n}=${t+f+m+n}`]:[]),
  ...(w===3?[TX`Divide::\frac{${t+n}}{${t+f+m+n}}${teq(A)}`]:[])]}});
g('ml','g-pca','How many components?',r=>{const l=r.p([[5,3,1.5,.5],[6,2,1,1],[4,3,2,1],[7,2,.6,.4],[4.5,4,1,.5]]),m=r.i(0,1),k=r.i(1,2),t=10,q=r.p([.8,.9,.95]);let c=0,i=0;while(c<q*t-1e-9)c+=l[i++];return {...(m?{q:`PCA gives eigenvalues ${l.join(', ')}. How many components keep at least ${pc(q)} of the variance?`,a:i,d:[1,2,3,4].filter(x=>x!==i),s:`The total is 10. Running totals are ${l.map((_,j)=>pc(l.slice(0,j+1).reduce((a,b)=>a+b)/t)).join(', ')}.`}:{q:`PCA gives eigenvalues ${l.join(', ')}. What share of the variance do the first ${k===1?'component':'two components'} keep?`.replace('do the first component keep','does the first component keep'),a:pc(l.slice(0,k).reduce((a,b)=>a+b)/t),d:[pc(l[1]/t),pc(1-l.slice(0,k).reduce((a,b)=>a+b)/t),pc(k/4),pc((l[0]+l[1]+l[2])/t),pc(l[0]/t),pc((l[0]+1.2)/t)],s:`Divide by the total, 10: ${pc(l.slice(0,k).reduce((a,b)=>a+b)/t)}.`}),
 fx:TX`\text{share}=\frac{\lambda_1+\dots+\lambda_k}{\sum_j\lambda_j}`,
 st:[TX`Total variance::${l.join('+')}=10`,
  ...(m?[TX`Add components until the share reaches ${N(q*100)}%::${l.slice(0,i).map((_,j)=>TX`\frac{${N(l.slice(0,j+1).reduce((a,b)=>a+b))}}{10}=${N(l.slice(0,j+1).reduce((a,b)=>a+b)*10)}\%`).join(',\;')}`]:[]),
  ...(m?[TX`Components needed::${i}`]:[]),
  ...(!m?[TX`Sum of the first ${k}::${N(l.slice(0,k).reduce((a,b)=>a+b))}`]:[]),
  ...(!m?[TX`Divide::\frac{${N(l.slice(0,k).reduce((a,b)=>a+b))}}{10}=${N(l.slice(0,k).reduce((a,b)=>a+b)*10)}\%`]:[])]}});
g('ml','g-gini','Impurity of a node',r=>{const a=r.i(1,9),b=10-a,p=a/10,m=r.i(0,1),H=-(p*Math.log2(p)+(1-p)*Math.log2(1-p)),Gi=1-p*p-(1-p)**2;return{q:`A tree node holds ${a} spam and ${b} normal messages. What is its ${m?'Gini impurity':'entropy in bits'}?`,a:m?Gi:H,d:[m?H:Gi,1-Gi,Math.min(p,1-p),p*(1-p)],s:m?`1 − (${N(p)}² + ${N(1-p)}²) = ${N(Gi)}.`:`−${N(p)} log₂ ${N(p)} − ${N(1-p)} log₂ ${N(1-p)} ≈ ${N(H)}.`,
 fx:TX`${m?'G=1-\\sum_kp_k^2':'H=-\\sum_kp_k\\log_2p_k'}`,
 st:[TX`Shares::p_1=${N(p)},\quad p_2=${N(1-p)}`,
  ...(m?[TX`Squares::${N(p)}^2+${N(1-p)}^2=${N(p*p+(1-p)**2)}`]:[]),
  ...(m?[TX`Subtract from 1::1-${N(p*p+(1-p)**2)}=${N(Gi)}`]:[]),
  ...(!m?[TX`First term::-${N(p)}\log_2${N(p)}${teq(-p*Math.log2(p))}`]:[]),
  ...(!m?[TX`Second term::-${N(1-p)}\log_2${N(1-p)}${teq(-(1-p)*Math.log2(1-p))}`]:[]),
  ...(!m?[TX`Add::${teq(H).replace('=','').replace('\\approx ','')}`]:[])]}});
g('ml','g-split','Is the split useful?',r=>{const p=r.p([.6,.7,.8,.9]),c=1-p*p-(1-p)**2;return{q:`A node is half class 1 and half class 2. A split makes two equal children, one with ${pc(p)} class 1 and the other with ${pc(1-p)}. How much does the Gini impurity fall?`,a:.5-c,d:[c,.5,p-.5,1-c],s:`The parent has 0.5. Each child has ${N(c)}. The fall is ${N(.5-c)}.`,
 fx:TX`\Delta G=G_{\text{parent}}-\sum_j\frac{n_j}{n}G_j,\quad G=1-\sum_kp_k^2`,
 st:[TX`Parent::1-(0.5^2+0.5^2)=0.5`,
  TX`Each child::1-(${N(p)}^2+${N(1-p)}^2)=${N(c)}`,
  TX`Weighted average of two equal children::\tfrac12\cdot ${N(c)}+\tfrac12\cdot ${N(c)}=${N(c)}`,
  TX`Fall::0.5-${N(c)}=${N(.5-c)}`]}});
g('ml','g-r2','House price model',r=>{const t=r.p([50,100,200,400]),e=t*r.i(1,9)/10;return{q:`The total sum of squares is ${t} and the residual sum of squares is ${N(e)}. What is R²?`,a:1-e/t,d:[e/t===1-e/t?.25:e/t,Math.sqrt(1-e/t),(t-e)/(t+e)],s:`1 − ${N(e)}/${t} = ${N(1-e/t)}.`,
 fx:TX`R^2=1-\frac{SS_{res}}{SS_{tot}}`,
 st:[TX`Unexplained share::\frac{${N(e)}}{${t}}=${N(e/t)}`,
  TX`Subtract from 1::1-${N(e/t)}=${N(1-e/t)}`]}});
g('ml','g-ce','Confident and wrong',r=>{const p=r.i(1,9)/10,y=r.i(0,1),v=-Math.log(y?p:1-p);return{q:`A model predicts p = ${p} for the positive class. The true label is ${y}. What is the cross-entropy loss (natural log)?`,a:v,d:[-Math.log(y?1-p:p),(p-y)**2,Math.abs(p-y)],s:`The loss is −ln of the probability given to the true class: −ln ${N(y?p:1-p)} ≈ ${N(v)}.`,
 fx:TX`L=-[\,y\ln p+(1-y)\ln(1-p)\,]`,
 st:[TX`Put in y = ${y}, so only one term is left::L=${y?'-\\ln p':'-\\ln(1-p)'}`,
  TX`Probability of the true class::${N(y?p:1-p)}`,
  TX`Logarithm::-\ln ${N(y?p:1-p)}${teq(v)}`]}});
g('ml','g-mom','Momentum step',r=>{const b=r.p([.9,.5,.8]),v=r.i(1,5),q=r.i(1,6),e=.1,w=r.i(4,10),u=b*v+q;return{q:`With v ← βv + gradient and w ← w − ηv, take β = ${b}, v = ${v}, gradient = ${q}, η = ${e} and w = ${w}. What is the new w?`,a:w-e*u,d:[w-e*q,w+e*u,w-u,w-e*(v+q)],s:`v = ${b} × ${v} + ${q} = ${N(u)}, so w = ${w} − ${N(e*u)} = ${N(w-e*u)}. Plain gradient descent would give ${N(w-e*q)}.`,
 fx:TX`v\leftarrow\beta v+\nabla L,\quad w\leftarrow w-\eta\,v`,
 st:[TX`New velocity::${b}\cdot ${v}+${q}=${N(u)}`,
  TX`Step size::${e}\cdot ${N(u)}=${N(e*u)}`,
  TX`New weight::${w}-${N(e*u)}=${N(w-e*u)}`]}});
g('ml','g-kmeans1','One k-means step',r=>{const a=r.i(1,4),x=[a,a+1,a+r.i(3,4),a+8,a+9+r.i(0,2)],c=[a,a+9],A=x.filter(v=>Math.abs(v-c[0])<Math.abs(v-c[1])),E=x.filter(v=>!A.includes(v)),m=l=>l.reduce((p,q)=>p+q)/l.length,P=(p,q)=>`${N(p,2)} and ${N(q,2)}`;return{q:`Points ${x.join(', ')} are clustered with centers ${c[0]} and ${c[1]}. Where do the centers move after one k-means step?`,a:P(m(A),m(E)),d:[P(c[0],c[1]),P(m(x.slice(0,2)),m(x.slice(2))),P(m(A)+1,m(E)),P((A[0]+A[A.length-1])/2,(E[0]+E[E.length-1])/2),P(m(A),m(E)+1)],s:`Each point joins its nearest center: ${L(A)} and ${L(E)}. Then take the averages.`,
 fx:TX`\mu_k=\frac{1}{|C_k|}\sum_{x\in C_k}x`,
 st:[TX`Closest to ${c[0]}::${A.join(',\;')}`,
  TX`Closest to ${c[1]}::${E.join(',\;')}`,
  TX`First mean::\frac{${A.join('+')}}{${A.length}}${teq(m(A),2)}`,
  TX`Second mean::\frac{${E.join('+')}}{${E.length}}${teq(m(E),2)}`]}});
g('ml','g-centroid','Moving a cluster center',r=>{const c=[r.i(2,6),r.i(2,6)],d=[r.nz(-2,2),r.nz(-2,2)],e=[r.i(-1,2),r.i(-2,1)],p=[[c[0]+d[0],c[1]+d[1]],[c[0]+e[0],c[1]+e[1]],[c[0]-d[0]-e[0],c[1]-d[1]-e[1]]];return{q:`A k-means cluster holds ${p.map(V).join(', ')}. Where does its center move?`,a:V(c),d:[V([3*c[0],3*c[1]]),V([c[0]+1,c[1]]),V([c[0],c[1]+1]),V([c[1],c[0]]),V([c[0]-1,c[1]+1])],s:`Average each coordinate: ${3*c[0]}/3 and ${3*c[1]}/3.`,
 fx:TX`\mu=\frac1n\sum_ix_i`,
 st:[TX`First coordinates::\frac{${p.map(z=>tp(z[0])).join('+')}}{3}=\frac{${3*c[0]}}{3}=${c[0]}`,
  TX`Second coordinates::\frac{${p.map(z=>tp(z[1])).join('+')}}{3}=\frac{${3*c[1]}}{3}=${c[1]}`]}});
g('ml','g-ridge1','Ridge with one feature',r=>{const x=r.i(2,10),l=r.i(1,10),w=r.i(1,6),s=w*(x+l);return{q:`There is one feature and no intercept. Σxy = ${s} and Σx² = ${x}. What is the ridge weight with λ = ${l}?`,a:w,d:[s/x,s/l,s/(x+l)+l,s/(x+2*l)],f:z=>N(z,2),s:`w = Σxy/(Σx² + λ) = ${s}/${x+l} = ${w}. Without the penalty it would be ${N(s/x,2)}.`,
 fx:TX`w=\frac{\sum xy}{\sum x^2+\lambda}`,
 st:[TX`Denominator::${x}+${l}=${x+l}`,
  TX`Divide::\frac{${s}}{${x+l}}=${w}`]}});
g('ml','g-line','Fit and predict',r=>{const b=r.i(1,4),c=r.i(0,5),e=r.p([0,1,-1]),y=[b+c+e,2*b+c-2*e,3*b+c+e],x=r.i(4,7);return{q:`You fit a least squares line to (1, ${y[0]}), (2, ${y[1]}) and (3, ${y[2]}). What does it predict at x = ${x}?`,a:b*x+c,d:[y[2]+(x-3)*(y[2]-y[1]),b*x,b*x+c+b,b*x+c-1],s:`x̄ = 2 and ȳ = ${2*b+c}. The slope is (${y[2]} − ${y[0]})/2 = ${b} and the intercept is ${c}. At x = ${x} it gives ${b*x+c}.`,
 fx:TX`m=\frac{\sum(x-\bar x)(y-\bar y)}{\sum(x-\bar x)^2},\quad c=\bar y-m\,\bar x`,
 st:[TX`Means::\bar x=2,\quad\bar y=\frac{${y.map(tp).join('+')}}{3}=${2*b+c}`,
  TX`Top of the slope::(-1)\cdot ${tp(y[0]-2*b-c)}+0\cdot ${tp(y[1]-2*b-c)}+1\cdot ${tp(y[2]-2*b-c)}=${2*b}`,
  TX`Bottom of the slope::(-1)^2+0^2+1^2=2`,
  TX`Slope and intercept::m=\frac{${2*b}}{2}=${b},\quad c=${2*b+c}-${b}\cdot 2=${c}`,
  TX`Predict::${b}\cdot ${x}+${c}=${b*x+c}`]}});
g('ml','g-boundary','Decision boundary',r=>{const w=r.p([.5,.2,.25,2]),h=r.i(2,12),b=w*h;return{q:`A model predicts passing with p = σ(${w}h − ${N(b)}), where h is hours studied. From how many hours does it predict a pass (p ≥ 0.5)?`,a:h,d:[b,w,h/2,2*h],s:`σ(z) = 0.5 at z = 0, so ${w}h = ${N(b)} and h = ${h}.`,
 fx:TX`\sigma(z)=0.5\;\Leftrightarrow\;z=0`,
 st:[TX`Set the score to zero::${w}h-${N(b)}=0`,
  TX`Solve::h=\frac{${N(b)}}{${w}}=${h}`]}});
g('ml','g-odds','Softmax ratio',r=>{const d=r.i(1,3),b=r.i(-2,3),e=Math.exp(d);return{q:`Two classes have scores ${b+d} and ${b}. With softmax over just these two, what is the probability of the first? Use e^${d} ≈ ${N(e,2)}.`,a:e/(1+e),d:[1/(1+e),b+b+d>0?(b+d)/(2*b+d):.62,d/(d+1)],s:`Only the difference counts: e^${d}/(1 + e^${d}) ≈ ${N(e/(1+e))}. With two classes, softmax is a sigmoid of the difference.`,
 fx:TX`p_1=\frac{e^{z_1}}{e^{z_1}+e^{z_2}}=\frac{e^{z_1-z_2}}{e^{z_1-z_2}+1}`,
 st:[TX`Difference of the scores::${b+d}-${tp(b)}=${d}`,
  TX`Exponential::e^{${d}}\approx ${N(e,2)}`,
  TX`Divide::\frac{${N(e,2)}}{${N(e,2)}+1}${teq(e/(1+e))}`]}});
g('ml','g-baseline','Suspicious accuracy',r=>{const p=r.i(1,8);return{q:`${p}% of payments are fraud. A model labels every payment as legitimate. What are its accuracy and its recall for fraud?`,a:`${100-p}% and 0%`,d:[`${100-p}% and ${100-p}%`,`${p}% and 100%`,'50% and 0%'],s:`It is right on every legitimate payment and misses every fraud. With rare classes, look at recall and precision.`,
 fx:TX`\text{accuracy}=\frac{TP+TN}{\text{all}},\quad R=\frac{TP}{TP+FN}`,
 st:[TX`Out of 100 payments::${p}\text{ fraud},\quad ${100-p}\text{ legitimate}`,
  TX`All are called legitimate::TP=0,\;TN=${100-p},\;FN=${p}`,
  TX`Accuracy::\frac{0+${100-p}}{100}=${100-p}\%`,
  TX`Recall::\frac{0}{0+${p}}=0\%`]}});
g('ml','g-svm','Margin width',r=>{const t=r.p([[3,4,5],[6,8,10],[1,0,1],[.6,.8,1],[5,12,13],[0,4,4]]);return{q:`A linear SVM has weight vector ${V([t[0],t[1]])}. How wide is its margin?`,a:2/t[2],d:[1/t[2],2*t[2],t[2]],s:`Width = 2/|w| = 2/${t[2]} = ${N(2/t[2])}.`,
 fx:TX`\text{width}=\frac{2}{|w|}`,
 st:[TX`Length of w::|w|=\sqrt{${t[0]}^2+${t[1]}^2}=${t[2]}`,
  TX`Divide::\frac{2}{${t[2]}}${teq(2/t[2])}`]}});
g('ml','g-patch','Filter by hand',r=>{const a=[[r.i(0,9),r.i(0,9)],[r.i(0,9),r.i(0,9)]],k=r.p([[[1,0],[0,-1]],[[1,-1],[1,-1]],[[1,1],[-1,-1]],[[0,1],[-1,0]]]),v=a[0][0]*k[0][0]+a[0][1]*k[0][1]+a[1][0]*k[1][0]+a[1][1]*k[1][1],t=a.flat().reduce((x,y)=>x+y);return{q:`An image patch is ${M(a)} and the CNN filter is ${M(k)}. What is the output for this patch?`,a:v,d:[-v,t,v+2,v-3],s:`Multiply matching entries and add: ${N(v)}. This is not a matrix product.`,
 fx:TX`\text{output}=\sum_{i,j}\text{patch}_{ij}\cdot\text{filter}_{ij}`,
 st:[TX`Multiply matching entries::${a[0][0]}\cdot ${tp(k[0][0])}+${a[0][1]}\cdot ${tp(k[0][1])}+${a[1][0]}\cdot ${tp(k[1][0])}+${a[1][1]}\cdot ${tp(k[1][1])}`,
  TX`Add::${[a[0][0]*k[0][0],a[0][1]*k[0][1],a[1][0]*k[1][0],a[1][1]*k[1][1]].map(tp).join('+')}=${N(v)}`]}});
g('ml','g-flat','From images to a vector',r=>{const n=r.p([16,32,64]),c=r.p([8,16,32]),k=r.i(1,2),m=n/2**k;return{q:`A ${n}×${n} feature map with ${c} channels goes through ${k===1?'one':'two'} 2×2 max pooling layer${k>1?'s':''} with stride 2, and is then flattened. How long is the vector?`,a:m*m*c,d:[m*c,n*n*c/2**k===m*m*c?m*c*3:n*n*c/2**k,n*n*c,m*m],s:`Each pooling halves the width: ${m}×${m}×${c} = ${N(m*m*c)}. Pooling keeps the channels.`,
 fx:TX`\text{length}=\text{width}\cdot\text{height}\cdot\text{channels}`,
 st:[TX`Width after pooling::${Array.from({length:k+1},(_,i)=>n/2**i).join('\\to ')}`,
  TX`Multiply::${m}\cdot ${m}\cdot ${c}=${N(m*m*c)}`]}});
g('ml','g-vc','Points a model can always separate',r=>{const d=r.i(2,12);return{q:`A linear classifier with a bias term works on ${d} features. What is its VC dimension?`,a:d+1,d:[d,d-1,2*d,2**Math.min(d,9),d+2],s:`It is d + 1 = ${d+1}. Some set of ${d+1} points can be split in every possible way, and no set of ${d+2} points can.`,
 fx:TX`\text{VC}(\text{linear in }d\text{ dimensions})=d+1`,
 st:[TX`Number of features::d=${d}`,TX`One more for the bias::${d}+1=${d+1}`,'A higher VC dimension means a more flexible model, which needs more data to generalize.']}});
g('ml','g-kfold','Training on folds',r=>{const k=r.p([4,5,8,10]),u=r.i(5,40)*10,n=k*u,m=r.i(0,1),c=r.i(3,6);return{q:m?`You compare ${c} settings of a model with ${k}-fold cross-validation. How many times is a model trained?`:`You run ${k}-fold cross-validation on ${N(n)} examples. How many examples does each run train on?`,a:m?c*k:n-u,d:m?[c,k,c+k,c*(k-1)]:[u,n,n/2,(n-u)/(k-1)],s:m?`Each setting is trained once per fold: ${c} × ${k} = ${c*k}.`:`One fold of ${N(u)} is held out, so ${N(n)} − ${N(u)} = ${N(n-u)} remain.`,
 fx:m?TX`\text{runs}=\text{settings}\times k`:TX`n_{\text{train}}=n\left(1-\tfrac1k\right)`,
 st:m?[`Every setting gets ${k} runs, one for each held-out fold.`,TX`Multiply::${c}\cdot ${k}=${c*k}`]:[TX`Size of one fold::\frac{${n}}{${k}}=${u}`,TX`Train on the rest::${n}-${u}=${n-u}`]}});
g('ml','g-steps','Counting updates',r=>{const b=r.p([32,50,64,100]),n=r.i(5,40)*100+r.p([0,50]),e=r.i(2,10),k=Math.ceil(n/b);return{q:`You train on ${n} examples with batch size ${b} for ${e} epochs. How many weight updates is that, counting the last partial batch?`,a:k*e,d:[n*e,k,Math.floor(n/b)*e===k*e?k*(e-1):Math.floor(n/b)*e,b*e],s:`Each epoch has ⌈${n}/${b}⌉ = ${k} batches. Times ${e} epochs, that is ${k*e}.`,
 fx:TX`\text{updates}=\left\lceil\frac{n}{\text{batch}}\right\rceil\cdot\text{epochs}`,
 st:[TX`Batches per epoch::\left\lceil\frac{${n}}{${b}}\right\rceil=\lceil ${N(n/b)}\rceil=${k}`,
  TX`Times epochs::${k}\cdot ${e}=${k*e}`]}});
g('ml','g-bv','Where the error comes from',r=>{const b=r.i(1,5)/10,v=r.i(1,9)/100,n=r.i(1,9)/100;return{q:`A model has bias ${b}, variance ${v} and noise variance ${n}. What is its expected squared error?`,a:b*b+v+n,d:[b+v+n,b*b+v,b*b+v*v+n],s:`bias² + variance + noise = ${N(b*b)} + ${v} + ${n} = ${N(b*b+v+n)}.`,
 fx:TX`\text{error}=\text{bias}^2+\text{variance}+\text{noise}`,
 st:[TX`Square the bias::${b}^2=${N(b*b)}`,
  TX`Add::${N(b*b)}+${v}+${n}=${N(b*b+v+n)}`]}});
g('ml','g-mse','Model error',r=>{const y=[r.i(2,9),r.i(2,9),r.i(2,9)],e=[r.nz(-3,3),r.nz(-3,3),r.i(0,3)],p=y.map((v,i)=>v+e[i]),s=e.reduce((a,b)=>a+b*b,0);return{q:`The true values are ${y.join(', ')} and the predictions are ${p.join(', ')}. What is the mean squared error?`,a:s/3,d:[s,e.reduce((a,b)=>a+Math.abs(b),0)/3,Math.sqrt(s/3),s/2],f:x=>N(x,2),s:`The errors are ${e.map(x=>N(x)).join(', ')}. The squares add to ${s}. Divide by 3 to get ${N(s/3,2)}.`,
 fx:TX`MSE=\frac1n\sum(\hat y_i-y_i)^2`,
 st:[TX`Errors::${e.map(q=>N(q)).join(',\;')}`,
  TX`Square and add::${tsq(e)}=${s}`,
  TX`Divide::\frac{${s}}{3}${teq(s/3,2)}`]}});
g('ml','g-knn','Vote of the neighbors',r=>{const q=r.i(8,14),o=r.sh([1,2,3,4,5]),lb=r.sh(['cat','cat','dog','dog','dog']),near=o.map((d,i)=>[q+d*(i%2?1:-1),lb[i],d]),k=3,v=near.slice().sort((a,b)=>a[2]-b[2]).slice(0,k),c=v.filter(x=>x[1]==='cat').length>=2?'cat':'dog',pts=near.slice().sort((a,b)=>a[0]-b[0]);return{q:`A 3-nearest-neighbors model has points ${pts.map(x=>`${x[0]} (${x[1]})`).join(', ')}. What does it predict for ${q}?`,a:`${c}, with ${v.filter(x=>x[1]===c).length} of 3 votes`,d:['cat, with 2 of 3 votes','dog, with 2 of 3 votes','cat, with 3 of 3 votes','dog, with 3 of 3 votes','It is a tie'].filter(x=>x!==`${c}, with ${v.filter(x=>x[1]===c).length} of 3 votes`),s:`The three nearest points are ${v.map(x=>`${x[0]} (${x[1]})`).join(', ')}. The majority is ${c}.`,
 fx:TX`rule: Find the 3 closest points and take the majority label.`,
 st:[TX`Distances to ${q}::${near.slice().sort((a,b)=>a[2]-b[2]).map(z=>TX`|${z[0]}-${q}|=${z[2]}`).join(',\;')}`,
  TX`Closest three::${v.map(z=>TX`${z[0]}\text{ (${z[1]})}`).join(',\;')}`,
  TX`Votes::\text{cat }${v.filter(z=>z[1]==='cat').length},\quad\text{dog }${v.filter(z=>z[1]==='dog').length}`]}});
g('ml','g-nb','Naive Bayes by hand',r=>{const p=r.i(2,6)/10,a=r.i(4,9)/10,b=r.i(4,9)/10,c=r.i(1,4)/10,d=r.i(1,4)/10,x=p*a*b,y=(1-p)*c*d;return{q:`${pc(p)} of mail is spam. "Free" appears in ${pc(a)} of spam and ${pc(c)} of normal mail. "Win" appears in ${pc(b)} and ${pc(d)}. With naive Bayes, how likely is a message with both words to be spam?`,a:x/(x+y),d:[x,a*b,a*b/(a*b+c*d),y/(x+y)],s:`Spam score: ${p} × ${a} × ${b} = ${N(x,4)}. Normal score: ${N(1-p)} × ${c} × ${d} = ${N(y,4)}. So ${N(x,4)}/${N(x+y,4)} ≈ ${N(x/(x+y))}.`,
 fx:TX`P(y\mid x)=\frac{P(y)\prod_iP(x_i\mid y)}{\sum_{y'}P(y')\prod_iP(x_i\mid y')}`,
 st:[TX`Spam score::${p}\cdot ${a}\cdot ${b}=${N(x,5)}`,
  TX`Normal score::${N(1-p)}\cdot ${c}\cdot ${d}=${N(y,5)}`,
  TX`Divide by the sum::\frac{${N(x,5)}}{${N(x,5)}+${N(y,5)}}${teq(x/(x+y))}`]}});
// ---------- build a playable question: four unique options, shuffled
function make(id,seed){const e=G.find(x=>x[1]===id),r=rng(seed),o=e[3](r),num=typeof o.a==='number',f=num?(o.f||(x=>N(x))):x=>x,A=f(o.a),S=[A];
 for(const x of r.sh(o.d)){if(S.length>3)break;if(num&&!isFinite(x))continue;const y=f(x);if(!S.includes(y))S.push(y)}
 if(num){const int=Number.isInteger(o.a),st=int?Math.max(1,Math.round(Math.abs(o.a)*.12)):Math.abs(o.a)*.2||.1;for(const k of [1,-1,2,-2,3,-3,4,5]){if(S.length>3)break;const x=o.a+k*st;if(o.a>=0&&x<0||o.a>0&&o.a<1&&x>=1)continue;const y=f(x);if(!S.includes(y))S.push(y)}}
 const opts=r.sh(S);return{q:o.q,opts,ans:opts.indexOf(A),s:o.s,fx:o.fx,st:o.st,tb:o.tb}}
if(typeof module!=='undefined')module.exports={G,make,rng};
