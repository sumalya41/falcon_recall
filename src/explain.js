// Explains Python code in plain words: one sentence per line, and the meaning of every function used.
// [pattern, label, meaning]. A pattern that names a function is ignored when the question defines that name itself.
const FUNS=[
[/\blen\(/,'len(x)','Counts the items in x. `len([4, 7, 9])` is 3.'],
[/\bsum\(/,'sum(x)','Adds all values of x. `sum([2, 3, 5])` is 10.'],
[/\bmax\(/,'max(a, b) or max(x)','Gives the largest value. `max(3, 8)` is 8.'],
[/\bmin\(/,'min(a, b) or min(x)','Gives the smallest value. `min(3, 8)` is 3.'],
[/\babs\(/,'abs(v)','Gives the distance from 0, so it drops a minus sign. `abs(-4)` is 4.'],
[/\brange\([^,()]*\)/,'range(n)','Gives 0, 1, 2 … up to n − 1. `range(3)` gives 0, 1, 2.'],
[/\brange\([^,()]+,[^,()]+\)/,'range(a, b)','Gives a, a + 1 … and stops before b. `range(2, 5)` gives 2, 3, 4.'],
[/\brange\([^,()]+,[^,()]+,[^,()]+\)/,'range(a, b, step)','Goes from a in jumps of step and stops before b. `range(1, 9, 3)` gives 1, 4, 7.'],
[/\benumerate\(/,'enumerate(x)','Gives each item together with its position, starting at 0. For `["a", "b"]` it gives (0, "a") and (1, "b").'],
[/\bzip\(/,'zip(a, b)','Walks through two lists side by side and gives pairs. `zip([1, 2], [5, 6])` gives (1, 5) and (2, 6).'],
[/\bsorted\([^\n]*key=/,'sorted(x, key=f)','Makes a new list, ordered by f(item) instead of by the item itself.'],
[/\bsorted\((?![^\n]*key=)/,'sorted(x)','Makes a new list in rising order. x itself does not change.'],
[/\.sort\(/,'x.sort()','Sorts the list x itself. It gives back `None`, not the list.'],
[/\blambda\b/,'lambda v: …','A small function without a name. `lambda v: v + 1` takes v and gives v + 1.'],
[/\bset\(\)/,'set()','Makes an empty set. A set keeps each value only once and finds it very fast.'],
[/\bset\([^)]/,'set(x)','Makes a set from x, so each value is kept only once. `set([2, 2, 5])` is {2, 5}.'],
[/\blist\(/,'list(x)','Turns x into a list, so you can see all items.'],
[/\bint\(/,'int(s)','Turns text such as "34" into the whole number 34.'],
[/\bstr\(/,'str(n)','Turns a number into text.'],
[/\bround\(/,'round(v, k)','Rounds v to k decimal places.'],
[/\ball\(/,'all(…)','True only if every test is true. One False is enough to make it False.'],
[/\bany\(/,'any(…)','True if at least one test is true.'],
[/\bisinstance\(/,'isinstance(x, C)','Asks: is x an object of class C, or of a child of C?'],
[/\btype\(/,'type(x)','Gives the exact class that x was made from.'],
[/\.append\(/,'x.append(v)','Puts v at the end of x as one item. `[1, 2]` with append(5) becomes `[1, 2, 5]`.'],
[/\.extend\(/,'x.extend(y)','Adds every item of y to the end of x, one by one.'],
[/\.remove\(/,'x.remove(v)','Takes the first v out of the list. Everything after it moves one place left.'],
[/\.pop\(0\)/,'x.pop(0)','Takes out the first item. All other items then move one place left.'],
[/\.pop\(\)/,'x.pop()','Takes out the last item and gives it back.'],
[/\.popleft\(/,'q.popleft()','Takes out the first item, at the left end.'],
[/\.appendleft\(/,'q.appendleft(v)','Puts v at the front, at the left end.'],
[/\bdeque\b/,'deque','A row of items that is fast at both ends. The name is short for double-ended queue.'],
[/\.index\(/,'x.index(v)','Gives the position of v in x, counted from 0.'],
[/\.get\(/,'d.get(key, other)','Looks up key in the dictionary. If the key is missing it gives `other` and raises no error.'],
[/\.values\(/,'d.values()','Gives all values of the dictionary, without the keys.'],
[/\.items\(/,'d.items()','Gives all pairs of key and value.'],
[/\.split\(/,'s.split(",")','Cuts text at every comma and gives a list of pieces. The pieces are still text.'],
[/\.add\(/,'s.add(v)','Puts v into the set. Nothing happens if it is already there.'],
[/heapify\(/,'heapq.heapify(h)','Rearranges the list h into a heap, so that its smallest item is at h[0].'],
[/heappush\(/,'heapq.heappush(h, v)','Adds v to the heap and keeps the smallest item at the front. Takes O(log n).'],
[/heappop\(/,'heapq.heappop(h)','Takes out the smallest item and gives it back. Takes O(log n).'],
[/\bend=/,'print(v, end=" ")','Prints a space after v instead of starting a new line.'],
[/\bsuper\(\)/,'super()','Calls the version of a method that the parent class wrote.'],
[/__init__/,'__init__','Runs by itself whenever a new object is made. It sets up the object.'],
[/\bself\b/,'self','The object that the method is working on.'],
[/__add__/,'__add__','Python runs this method when two objects are joined with +.'],
[/__str__/,'__str__','Python runs this method when an object is printed. It must give back text.'],
[/\bf"/,'f"{v} …"','Text with values put in. Everything inside { } is replaced by its value.'],
[/\[::-1\]/,'s[::-1]','The same text or list, backwards.'],
[/\[::-2\]/,'x[::-2]','Starts at the last item and takes every second one, going backwards.'],
[/\w\[:\]/,'a[:]','A copy of the list a. Lists inside it are shared, not copied.'],
[/\w\[-\w+:/,'x[-i:-j]','From the i-th item from the end, up to but not including the j-th from the end.'],
[/[\w\]]\[[^\]:\n]*[^\]:\n-][^\]:\n]*:\]/,'x[k:]','Everything from position k to the end. `x[1:]` leaves out the first item.'],
[/\]?\[:[^\]:\n]+\]/,'x[:k]','The first k items.'],
[/[\w\]]\[\d+:-?\d+(:-?\d+)?\]/,'x[a:b] or x[a:b:step]','Items from position a up to, but not including, b. The step says how far to jump.'],
[/\w\[(?!-)[^\]:,"]+\]/,'x[i]','The item at position i. Counting starts at 0, so x[0] is the first one.'],
[/\w\["/,'d["key"]','The value stored under that key. An error follows if the key does not exist.'],
[/(?<!["\w])%(?!["\w])|\w % /,'a % b','The remainder after dividing. 17 % 5 is 2, and a % b == 0 means b divides a exactly.'],
[/\/\//,'a // b','Divides and rounds down to a whole number. 17 // 5 is 3.'],
[/[^\/]\/[^\/]/,'a / b','Normal division. The result always has a decimal point: 6 / 2 is 3.0.'],
[/\*\*/,'a ** b','a to the power b. 2 ** 3 is 8.'],
[/\* *\d+\]|\] \*/,'[v] * n','Repeats the list n times. `[0] * 3` is `[0, 0, 0]`. It copies references, not new inner lists.'],
[/\bif [^\n]* in \w/,'v in x','True if v is somewhere in x.'],
[/ is None\b/,'x is None','Asks whether x has no value yet.'],
[/ is b\b/,'a is b','Asks whether both names point to the very same object.'],
[/==/,'a == b','Asks whether two values are equal. A single = stores a value instead.'],
[/!=/,'a != b','True if the two values are different.'],
[/<=/,'a <= b','True if a is smaller than b or equal to it.'],
[/>=/,'a >= b','True if a is larger than b or equal to it.'],
[/\bdef (?!__)/,'def f(x):','Gives a name to a block of code. x is the input. The block runs only when f is called.'],
[/\bclass \w+:/,'class C:','A plan for objects. It lists their values and methods. `C()` makes a new object.'],
[/\bclass \w+\(/,'class B(A):','B is a child of A. It takes over all methods of A and can replace them.'],
[/^(?!import|from)(?!.*\b(np|math|heapq|random)\.).*\b(?!self\b)[A-Za-z]\w*\.[a-z]\w*(?![\w(])/m,'a.name','The value `name` of the object a. If a has none of its own, Python uses the one of its class.'],
[/ \+= /,'x += v','Short for x = x + v.'],
[/ -= /,'x -= v','Short for x = x − v.'],
[/ \*= /,'x *= v','Short for x = x · v.'],
[/ \/\/= /,'x //= v','Short for x = x // v: divide and round down.'],
[/\d and \d/,'a and b, with numbers','Stops at the first value that counts as false and gives back this value. If there is none, it gives back the last one.'],
[/\d or \d/,'a or b, with numbers','Stops at the first value that counts as true and gives back this value. If there is none, it gives back the last one.'],
[/\band\b(?! \d)/,'a and b','True only if both sides are true.'],
[/\bor\b(?! \d)/,'a or b','True if at least one side is true.'],
[/\bnot\b(?! in)/,'not a','Turns True into False and False into True. `not x` is also true for an empty list.'],
[/\bcontinue\b/,'continue','Skips the rest of this pass and goes on with the next value.'],
[/\bbreak\b/,'break','Leaves the loop at once. Only the innermost loop is ended.'],
[/\breturn\b/,'return','Ends the function and hands back a value.'],
[/\bsolve\(/,'np.linalg.solve(A, b)','Finds the x for which A·x = b.'],
[/linalg\.inv|(?<![\w.])inv\(/,'np.linalg.inv(A)','The inverse matrix of A.'],
[/\beigvals/,'np.linalg.eigvals(A)','The eigenvalues of A. `eigvalsh` is the version for symmetric matrices.'],
[/\beigh\(/,'np.linalg.eigh(A)','Eigenvalues and eigenvectors of a symmetric matrix.'],
[/\bmatrix_rank/,'np.linalg.matrix_rank(A)','How many rows or columns are independent.'],
[/linalg\.det|= det\b|(?<![\w.])det\(/,'np.linalg.det(A)','The determinant of A.'],
[/linalg\.norm/,'np.linalg.norm(v)','The length of the vector v.'],
[/np\.array\(/,'np.array(…)','Makes a NumPy vector or matrix from lists.'],
[/np\.diag\(/,'np.diag(…)','Makes a diagonal matrix from a list, or reads the diagonal of a matrix.'],
[/np\.eye\(/,'np.eye(n)','The n × n identity matrix.'],
[/np\.allclose\(/,'np.allclose(A, B)','True if all entries agree apart from tiny rounding errors.'],
[/\w @ \w/,'A @ B','Matrix multiplication.'],
[/\.T\b/,'A.T','The transpose: rows become columns.'],
[/\bcomb\(/,'comb(n, k)','The number of ways to choose k items from n.'],
[/\bfactorial\(/,'factorial(n)','n! = 1 · 2 · … · n.'],
[/\bexp\(/,'exp(x)','e to the power x.'],
[/\blog\(/,'log(x)','The natural logarithm, ln x.'],
[/\blog2\(/,'log2(x)','The logarithm to base 2: how often x can be halved.'],
[/\bsqrt\(/,'sqrt(x)','The square root of x.'],
[/\bradians\(/,'radians(d)','Turns degrees into radians, which sin and cos need.'],
[/\bceil\(/,'ceil(x)','Rounds up to the next whole number.'],
[/NormalDist/,'NormalDist(m, s)','A normal distribution with mean m and standard deviation s. Its `cdf(x)` is the chance of a value up to x.'],
[/\brandom\.seed|default_rng/,'random.seed(k)','Fixes the random numbers, so every run gives the same result.'],
[/= \{/,'{key: value}','A dictionary. It stores a value for each key, such as a price for each item.'],
[/= .+ if .+ else|return .+ if .+ else/,'a if test else b','Gives a if the test is true, and b if not.'],
[/set\([^\n]*\) & /,'A & B, for sets','The values that are in both sets.'],
[/set\([^\n]*\) \| /,'A | B, for sets','The values that are in at least one of the sets.'],
[/set\([^\n]*\) - /,'A - B, for sets','The values that are in A but not in B.'],
[/set\([^\n]*\) \^ /,'A ^ B, for sets','The values that are in exactly one of the sets.'],
[/\d & \d/,'a & b, for numbers','Compares the binary digits. A place becomes 1 if both have a 1 there.'],
[/\d \| \d/,'a | b, for numbers','Compares the binary digits. A place becomes 1 if at least one has a 1 there.'],
[/\d \^ \d/,'a ^ b, for numbers','Compares the binary digits. A place becomes 1 if exactly one has a 1 there.'],
[/(?<![\w.])(sin|cos|tan)\(|math\.(sin|cos|tan)\(|np\.(sin|cos|tan)\(/,'sin(x), cos(x), tan(x)','The trigonometric functions. The angle x must be in radians.'],
[/\basin\(|\barcsin\(/,'asin(v)','The angle whose sine is v, in radians.'],
[/\batan2\(/,'atan2(y, x)','The angle of the point (x, y), in radians.'],
[/\bisclose\(/,'isclose(a, b)','True if two decimal numbers are equal apart from a tiny rounding error.'],
[/\btrace\(/,'np.trace(A)','Adds the numbers on the diagonal of A.'],
[/\bprod\(/,'prod(x)','Multiplies all values of x.'],
[/\broots\(/,'np.roots([a, b, c])','The zeros of the polynomial with these coefficients.'],
[/\bmatrix_power\(/,'np.linalg.matrix_power(A, k)','Multiplies A with itself, k times in all.'],
[/\bsvd\(/,'np.linalg.svd(X)','The singular value decomposition of X.'],
[/\bcov\(/,'np.cov(X)','The covariance matrix of the data.'],
[/\bones\(/,'np.ones(n)','A vector or matrix filled with 1.'],
[/\bfull\(/,'np.full(shape, v)','A vector or matrix filled with the value v.'],
[/\bfill_diagonal\(/,'np.fill_diagonal(A, v)','Writes v into every place on the diagonal of A.'],
[/\bcolumn_stack\(/,'np.column_stack([a, b])','Puts vectors side by side as the columns of a matrix.'],
[/\.tolist\(/,'A.tolist()','Turns a NumPy array into a normal list.'],
[/\.mean\(|\bmean\(/,'mean(x)','The average: the sum divided by the number of values.'],
[/\bpvariance\(/,'pvariance(x)','The variance with division by n.'],
[/(?<!p)\bvariance\(/,'variance(x)','The sample variance, with division by n − 1.'],
[/\brandint\(/,'random.randint(a, b)','A random whole number from a to b, both included.'],
[/\bsample\(/,'random.sample(x, k)','Picks k different items of x at random.'],
[/\.normal\(/,'rng.normal(size=n)','Random numbers from the standard normal distribution.'],
[/\bproduct\(/,'product(a, b)','All combinations of one item from a and one from b.'],
[/\bsign\(/,'np.sign(v)','Gives 1, 0 or −1, depending on the sign of v.'],
[/\bprint\(/,'print(v)','Shows v on the screen. Several values are shown with a space between them.']
];
// Words in a question that need a definition.
const TERMS=[
[/binary search(?! tree)/i,'Binary search','Look at the middle of a sorted list and throw away the half that cannot hold the value.'],
[/binary search tree|search tree/i,'Binary search tree','A tree where everything smaller goes to the left of a node and everything larger to the right.'],
[/\bpreorder|\binorder|\bin-order|\bpostorder|traversal/i,'Traversal','A fixed order for visiting all nodes. Pre, in and post say when the root is visited: before, between or after its two parts.'],
[/\bstack\b/i,'Stack','A pile. You add and remove only at the top, so the last one in is the first one out.'],
[/\bpush\b/i,'push and pop','Push puts a value on top of the stack. Pop takes the top value off.'],
[/\bqueue\b/i,'Queue','A waiting line. You add at the back and remove at the front.'],
[/\bheap\b/i,'Heap','A tree that always keeps its smallest (or largest) item at the top.'],
[/postfix/i,'Postfix','The operator comes after its two numbers: `3 4 +` means 3 + 4.'],
[/linked list/i,'Linked list','A chain of nodes. Each node knows only the next one, so you must walk from the start.'],
[/O\(/,'O(…)','How the number of steps grows when the input grows. Constants and smaller terms are ignored.'],
[/perfect binary tree/i,'Perfect binary tree','Every node has two children until the last level, which is full.'],
[/levels?\b.*tree|tree.*levels?\b/i,'Level','All nodes at the same distance from the root.'],
[/selection sort/i,'Selection sort','Find the smallest remaining item and swap it into the next place.'],
[/bubble sort/i,'Bubble sort','Compare neighbors from left to right and swap them if they are in the wrong order.'],
[/breadth-first|\bBFS\b/i,'Breadth-first search (BFS)','Visit everything one step away, then two steps away, and so on.'],
[/depth-first|\bDFS\b/i,'Depth-first search (DFS)','Follow one path as far as it goes, then come back and try the next.'],
[/\bmemo\b/i,'Memo','A notebook for results. A value found there does not have to be worked out again.'],
[/binary number|in binary/i,'Binary number','A number written with 0 and 1. The places are worth 1, 2, 4, 8 and so on.'],
[/recursion|RecursionError/i,'Recursion','A function that calls itself on a smaller problem.'],
[/polymorphism/i,'Polymorphism','The same call does something different for each class.'],
[/encapsulation/i,'Encapsulation','Data is kept inside an object and changed only through its methods.'],
[/inheritance/i,'Inheritance','A child class takes over the methods of its parent.'],
[/composition/i,'Composition','An object contains other objects.'],
[/\bstability\b/i,'Stable sort','Items that compare as equal keep the order they had before.'],
[/contrapositive/i,'Contrapositive','"If not q, then not p." It is always equal to "if p then q".'],
[/\bdeque\b/i,'Deque','A row of items that is fast at both ends.'],
[/\btuple\b/i,'Tuple','Like a list, but it cannot be changed after it is made.'],
[/dynamic programming/i,'Dynamic programming','Solve each smaller problem once, store it, and build the answer from the stored results.'],
[/topological/i,'Topological sort','An order in which everything comes after the things it depends on.'],
[/two pointers/i,'Two pointers','Two positions that move toward each other through a sorted list.'],
[/merge sort/i,'Merge sort','Split the list in halves, sort each half, then merge them.'],
[/\barray\b/i,'Array','Items stored side by side. Item number i can be read at once.'],
[/\bgraph\b/i,'Graph','Points (nodes) and the lines (edges) that join them.'],
[/\bdictionary\b/i,'Dictionary','Stores a value for each key and finds it in about one step.'],
[/\ba set\b|(?:^|\. )set(?= \.|$)/i,'Set','Keeps each value once and tells you in about one step whether a value is in it.'],
[/balanced search tree/i,'Balanced search tree','A search tree that stays flat. It keeps its values sorted, and each action takes about log n steps.'],
[/dijkstra/i,'Dijkstra’s algorithm','Finds the cheapest route when steps have different costs. It always goes on from the cheapest place reached so far.'],
[/abstraction/i,'Abstraction','Says what something can do and leaves out how it is done.'],
[/overloading/i,'Overloading','One name or symbol with several meanings, depending on what it is used with.'],
[/IndexError/,'IndexError','You asked for a position that does not exist in the list.'],
[/KeyError/,'KeyError','You asked for a key that is not in the dictionary.'],
[/TypeError/,'TypeError','The action does not work with this kind of value, or a call has the wrong number of inputs.'],
[/ValueError/,'ValueError','The kind of value is right, but the value itself cannot be used.'],
[/NameError/,'NameError','The name was never given a value.'],
[/AttributeError/,'AttributeError','The object has no method or value with this name.'],
[/ZeroDivisionError/,'ZeroDivisionError','You divided by 0.'],
[/running time/i,'Running time','The number of steps as a function of the input size n.']
];
const explain=(()=>{
const t=s=>'`'+s+'`',num=s=>/^-?\d+(\.\d+)?$/.test(s);
// split at top-level commas
const parts=s=>{const o=[];let d=0,q='',c='';for(const ch of s){if(q){c+=ch;if(ch===q)q='';continue}if(ch==='"'||ch==="'"){q=ch;c+=ch;continue}if('([{'.includes(ch))d++;if(')]}'.includes(ch))d--;if(ch===','&&!d){o.push(c.trim());c=''}else c+=ch}if(c.trim())o.push(c.trim());return o};
// functions of an expression, the innermost first
const calls=s=>{const st=[],o=[];for(let i=0;i<s.length;i++){if(s[i]==='"'){i=s.indexOf('"',i+1);if(i<0)break}else if(s[i]==='('){const m=/([A-Za-z_][\w.]*)$/.exec(s.slice(0,i));st.push(m&&!['in','and','or','not','if','else','for','lambda','return'].includes(m[1])?m[1]:'')}else if(s[i]===')'){const n=st.pop();if(n)o.push(n)}}return o};
const joinA=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const cond=(c,K)=>{let m;
 if((m=/^not (\w+)$/.exec(c)))return`${t(m[1])} is empty`;
 if((m=/^(\w+)$/.exec(c)))return K.num.has(c)?`${t(c)} is not 0`:`${t(c)} still has items`;
 if((m=/^(\(?[\w ]+(?: \+ \w+\))?) % 2 == 0$/.exec(c)))return`${t(m[1])} is even`;
 if((m=/^(\w+) % (\w+) == 0$/.exec(c)))return`${t(m[1])} can be divided by ${t(m[2])} with nothing left over`;
 if((m=/^(\w+) == ""$/.exec(c)))return`the text ${t(m[1])} is empty`;
 if((m=/^len\((\w+)\) == (\d+)$/.exec(c)))return`${t(m[1])} has ${m[2]==='1'?'only 1 item':m[2]+' items'}`;
 if((m=/^(.+) in (\w+)$/.exec(c)))return`${t(m[1])} is ${m[2]==='b'?'found':'already'} in ${t(m[2])}`;
 if((m=/^(\w+) is None$/.exec(c)))return`no value was given for ${t(m[1])}`;
 if((m=/^([^=<>!]+) (==|!=|<=|>=|<|>) ([^=<>!]+)$/.exec(c))&&!/ and | or /.test(c))return`${t(m[1])} ${({'==':'is equal to','!=':'is different from','<':'is smaller than','>':'is larger than','<=':'is at most','>=':'is at least'})[m[2]]} ${t(m[3])}`;
 if((m=/^(.+) and (.+)$/.exec(c)))return`both ${cond(m[1],K)} and ${cond(m[2],K)}`;
 if((m=/^(.+) or (.+)$/.exec(c)))return`${cond(m[1],K)} or ${cond(m[2],K)}`;
 return`${t(c)} is true`};
const inside=e=>{const c=[...new Set(calls(e))];return c.length>1?` Read it from the inside out: ${c.map(t).join(', then ')}.`:''};
// plain words for the longer expressions
const ord=n=>['','first','second','third','fourth','fifth','sixth','seventh','eighth'][n]||n+'th';
const SAY=[
[/^sum\((\w+)\.values\(\)\)$/,m=>`all values of the dictionary ${t(m[1])}, added together`],
[/^len\((\w+)\)$/,m=>`how many items ${t(m[1])} has`],
[/^(\w+)\[-(\d+):-(\d+)\]$/,m=>`part of ${t(m[1])}: from the ${ord(+m[2])} item from the end, stopping before the ${m[3]==='1'?'last item':ord(+m[3])+' item from the end'}`],
[/^len\(set\((\w+)\) ([&|^-]) set\((\w+)\)\)$/,m=>`how many different values are ${({'&':'in both lists','|':'in at least one of the lists','-':`in ${t(m[1])} but not in ${t(m[3])}`,'^':'in exactly one of the two lists'})[m[2]]}`],
[/^sum\((\w+) \* (\w+) for \1, \2 in enumerate\((\w+)\)\)$/,m=>`a sum: each value ${t(m[2])} times its position ${t(m[1])}, added up`],
[/^sorted\((\w+), key=lambda v: abs\(v - (\d+)\)\)$/,m=>`the items of ${t(m[1])}, ordered by how far they are from ${m[2]}`],
[/^int\((\w+) \+ (\w+)\) \+ (\d+)$/,m=>`a number: first ${t(m[1]+' + '+m[2])} is worked out, then ${t('int')} turns it into a number, then ${m[3]} is added`],
[/^int\(parts\[(\d)\]\) \+ int\(parts\[(\d)\]\)$/,m=>`the ${ord(+m[1]+1)} and the ${ord(+m[2]+1)} piece, each turned into a number, with + between them`],
[/^parts\[(\d)\] \+ parts\[(\d)\]$/,m=>`the ${ord(+m[1]+1)} and the ${ord(+m[2]+1)} piece, with + between them`],
[/^(\w+)\[::-1\]\[:(\d+)\]$/,m=>`the word backwards, cut down to its first ${m[2]} letters`],
[/^(\w+)\[::-1\]\[(\d+):\]$/,m=>`the word backwards, without its first ${m[2]} letters`],
[/^all\(v > (\d+) for v in (\w+)\)$/,m=>`whether every value in ${t(m[2])} is above ${m[1]}`],
[/^any\(v > (\d+) for v in (\w+)\)$/,m=>`whether at least one value in ${t(m[2])} is above ${m[1]}`],
[/^days\[\(days\.index\("(\w+)"\) \+ (\d+)\) % 7\]$/,m=>`a day: the position of ${m[1]} plus ${m[2]}, then the remainder after dividing by 7, used as a position in the list`],
[/^sum\(row\[(\d)\] for row in grid\)$/,m=>`a sum: the item at position ${m[1]} of every row, added up`],
[/^sum\(grid\[(\d)\]\)$/,m=>`a sum: all items of the row at position ${m[1]}, added up`],
[/^sum\(grid\[i\]\[i\] for i in range\(3\)\)$/,()=>'a sum: row 0 position 0, row 1 position 1 and row 2 position 2'],
[/^sum\(x\.area\(\) for x in \[(.+)\]\)$/,()=>'a sum: it makes the three shapes, asks each one for its area, and adds the answers'],
[/^sum\(i \* i for i in range\((\d+)\) if i % (\d+) (==|!=) 0\)$/,m=>`a sum: for each i from 0 to ${m[1]-1} that ${m[3]==='=='?(m[2]==='2'?'is even':'can be divided by '+m[2]):(m[2]==='2'?'is odd':'cannot be divided by '+m[2])}, take i · i and add it`],
[/^\(lo \+ hi\) \/\/ 2$/,()=>`the position in the middle between ${t('lo')} and ${t('hi')}, rounded down`],
[/^len\((\w+)\) - 1$/,m=>`the last position in ${t(m[1])}`],
[/^max\(v, run \+ v\)$/,()=>`the better choice: start again at ${t('v')}, or add ${t('v')} to the old run`],
[/^a\[lo\] \+ a\[hi\]$/,()=>'the left value plus the right value'],
[/^(\w+) \/\/ 2$/,m=>`half of ${t(m[1])}, rounded down`],
[/^max\(x\[0\], rest\)$/,()=>'the larger of the first item and the result for the rest'],
[/^min\(x\[0\], rest\)$/,()=>'the smaller of the first item and the result for the rest'],
[/^x\[0\] - rest$/,()=>'the first item minus the result for the rest'],
[/^f\(s\[1:\]\) \+ s\[0\]$/,()=>'the result for the text without its first letter, and then that first letter'],
[/^s\[0\] \+ f\(s\[2:\]\)$/,()=>'the first letter, and then the result for the text without its first two letters'],
[/^f\(s\[2:\]\) \+ s\[0\]$/,()=>'the result for the text without its first two letters, and then the first letter'],
[/^n % (\d+) \+ f\(n \/\/ \1\)$/,m=>`the last ${m[1]==='2'?'binary ':''}digit of ${t('n')}, plus the result for ${t('n')} without that digit`],
[/^1 \+ f\(n \/\/ 10\)$/,()=>`1, plus the result for ${t('n')} without its last digit`],
[/^1 \+ f\(n \/\/ 2\)$/,()=>`1, plus the result for half of ${t('n')}`],
[/^1 \+ f\(n - (\d)\)$/,m=>`1, plus the result for ${t('n - '+m[1])}`],
[/^paths\(r - 1, c\) \+ paths\(r, c - 1\)$/,()=>'the number of routes from one row up, plus the number from one column to the left'],
[/^n \+ f\(n - 1\)$/,()=>`${t('n')}, plus the result for ${t('n - 1')}`],
[/^n \* (f|fact)\(n - 1\)$/,()=>`${t('n')} times the result for ${t('n - 1')}`],
[/^sum\((\w+)\) \/ len\(\1\)$/,m=>`the mean: the sum of ${t(m[1])} divided by the number of items`],
[/^total \/ len\(x\)$/,()=>`${t('total')} divided by the number of items`],
[/^Money\((\d+)\) \+ Money\((\d+)\)$/,m=>`the result of adding two ${t('Money')} objects that hold ${m[1]} and ${m[2]}`],
[/^isinstance\((\w+), (\w+)\)$/,m=>`whether ${t(m[1])} counts as ${/^[AEIOU]/.test(m[2])?'an':'a'} ${t(m[2])}`],
[/^type\((\w+)\) == (\w+)$/,m=>`whether the exact class of ${t(m[1])} is ${t(m[2])}`],
[/^a == b$/,()=>'whether both lists have the same contents'],[/^a is b$/,()=>'whether both names point to one and the same list'],
[/^0\.1 \+ 0\.2 == 0\.3$/,()=>'whether the sum on the left is equal to 0.3'],
[/^h\[0\]$/,()=>'the item at the front of the heap'],
[/^list\(q\)$/,()=>`all items of ${t('q')}, from left to right`],
[/^d\["(\w+)"\]$/,m=>`the value stored under the key "${m[1]}"`],
[/^(\w+)\[(\d)\]$/,m=>`the item at position ${m[2]} of ${t(m[1])}, also called the ${ord(+m[2]+1)} item`],
[/^\[f\(\) for f in fs\]$/,()=>'a list: every function in `fs` is called, and the results are collected'],
[/^p or q and r$/,()=>'the value of `p or q and r`, where `and` is worked out before `or`'],
[/^\(p or q\) and not r$/,()=>'the value of `(p or q) and not r`, where the bracket comes first'],
[/^"(\w+)" \+ (\d+)$/,m=>`the text "${m[1]}" with the number ${m[2]} added to it`],
[/^int\("([\d.]+)"\)$/,m=>`the text "${m[1]}" turned into a whole number`],
[/^self\.(\w+) \*\* 2$/,m=>`${t('self.'+m[1])} times itself`],
[/^self\.w \* self\.h$/,()=>'width times height'],
[/^self\.n \* (\d+)$/,m=>`the stored number ${t('n')} times ${m[1]}`],[/^self\.n \+ (\d+)$/,m=>`the stored number ${t('n')} plus ${m[1]}`],
[/^f"\{self\.v\} (\w+)"$/,m=>`text: the stored value, a space and "${m[1]}"`],
[/^Money\(self\.v \+ other\.v - (\d+)\)$/,m=>`a new ${t('Money')} object: both values added, minus ${m[1]}`],
[/^([A-Z]\w*)\.(\w+)$/,m=>`the value ${t(m[2])} that is stored on the class ${t(m[1])}`],
[/^([A-Z]\w*)\((.*)\)\.(\w+)\(\)$/,m=>`the result of ${t(m[3]+'()')}, called on a new ${t(m[1])} object${m[2]?` made with ${m[2]}`:''}`],
[/^([A-Z]\w*)\(\)\.(\w+)$/,m=>`the value ${t(m[2])} of a new ${t(m[1])} object`],
[/^([a-z]\w*)\.(\w+)$/,m=>`the value ${t(m[2])} of the object ${t(m[1])}`]];
const say=(e,K)=>{for(const[r,f]of SAY){const m=r.exec(e);if(m)return f(m)}const m=/^(\w+)\((.*)\)$/.exec(e);return m&&K.fns.has(m[1])&&!/^[^(]*\)/.test(m[2])?`the result of calling ${t(m[1])} with ${t(m[2])}`:''};
const value=(e,K)=>{let m;if(num(e))return`the number ${e}`;if(/^(True|False|None)$/.test(e))return e;if(/^"[^"]*"$/.test(e))return e==='""'?'an empty text':`the text ${t(e)}`;if(e==='[]')return'an empty list';if(e==='{}')return'an empty dictionary';if(e==='set()')return'an empty set';if(/^\[[^\]]*\bfor\b/.test(e))return'a list built by a loop';if(/^\[\[[^\]]*\] *\*/.test(e))return'a list that repeats the same inner list';if(/^\[\[/.test(e))return'a list of lists';if(/^\[/.test(e))return'a list';if(/^\{/.test(e))return'a dictionary, which stores a value for each key';if(/^\([^()]*,[^()]*\)$/.test(e))return'a tuple, a list that cannot be changed';if((m=/^([A-Z]\w*)\(.*\)$/.exec(e))&&K.cls.has(m[1]))return`a new ${t(m[1])} object`;return''};
const line=(l,K)=>{let m;
 if(/# fix this line/.test(l)){const c=l.replace(/\s+#.*$/,'');return'The marked line. '+(/^n \+ 1$/.test(c)?`Works out ${t(c)} but stores it nowhere, so nothing changes.`:line(c,K))}
 if(/^#/.test(l))return'A note for the reader. Python ignores it.';
 l=l.replace(/\s+#.*$/,'');
 if((m=/^class (\w+)(?:\((\w+)\))?:( pass)?$/.exec(l)))return m[2]?`Defines ${t(m[1])} as a child of ${t(m[2])}. It takes over every method of ${t(m[2])} that it does not write itself.`:`Defines a class, the plan for making ${t(m[1])} objects.`;
 if((m=/^def (\w+)\((.*?)\):(?: (.+))?$/.exec(l))){const a=parts(m[2]),r=a.filter(x=>x!=='self'),q=r.filter(x=>x.includes('=')),n=r.map(x=>x.split('=')[0]),rest=m[3]?' When it is called: '+line(m[3],{...K,fn:m[1]}).replace(/^./,c=>c.toLowerCase()):'';let s;
  if(m[1]==='__init__')s=`Runs by itself when a new object is made.${n.length?` It receives ${joinA(n.map(t))}.`:''}`;else if(m[1]==='__add__')s='Runs when two of these objects are joined with +. `self` is the left one and `other` the right one.';else if(m[1]==='__str__')s='Runs when the object is printed.';
  else s=`Defines the ${a[0]==='self'?'method':'function'} ${t(m[1])}${n.length?`, which receives ${joinA(n.map(t))}`:''}. Nothing runs until it is called.`;
  return s+(q.length?` If no value is given, ${joinA(q.map(x=>{const[y,z]=x.split('=');return`${t(y)} is ${t(z)}`}))}.`:'')+rest}
 if((m=/^for _ in range\((.+)\):$/.exec(l)))return`Repeats the indented lines ${m[1]} times. The name ${t('_')} says that the counter is not used.`;
 if((m=/^for (\w+) in range\((.+)\):$/.exec(l))){const a=parts(m[2]),v=t(m[1]);if(a.every(num)){const[x,y,z]=a.length===1?[0,+a[0],1]:[+a[0],+a[1],+(a[2]||1)],o=[];for(let i=x;z>0?i<y:i>y;i+=z)o.push(i);return`Repeats with ${v} = ${o.length>5?o.slice(0,3).join(', ')+' … '+o[o.length-1]:o.join(', ')}. The stop value ${y} is left out.`}return a.length===1?`Repeats with ${v} = 0, 1, 2 … up to ${a[0]} − 1. That is ${a[0]} times.`:`Repeats with ${v} going from ${t(a[0])} up to, but not including, ${t(a[1])}.`}
 if((m=/^for (\w+) in (.+):$/.exec(l)))return/^"/.test(m[2])?`Takes the letters of the text one by one. Each one is called ${t(m[1])}.`:(/\[1:\]$/.test(m[2])?`Goes through ${t(m[2])}, every item except the first, one by one. Each one is called ${t(m[1])}.`:`Goes through ${/^\[/.test(m[2])?'the list':t(m[2])} one item at a time. Each one is called ${t(m[1])}.`);
 if((m=/^while (.+):$/.exec(l)))return`Repeats the indented lines as long as ${cond(m[1],K)}. The test comes before every pass.`;
 if((m=/^if (.+?): (.+)$/.exec(l)))return`If ${cond(m[1],K)}: ${line(m[2],K).replace(/^./,c=>c.toLowerCase())}`;
 if((m=/^if (.+):$/.exec(l)))return`The indented part runs only if ${cond(m[1],K)}.`;
 if((m=/^elif (.+):$/.exec(l)))return`Only checked if the tests above were false. Runs if ${cond(m[1],K)}.`;
 if(l==='else:')return K.prev==='for'||K.prev==='while'?'Belongs to the loop. Runs only if the loop ended without `break`.':K.prev==='except'?'Runs only if there was no error.':'Runs if the test above was false.';
 if(l==='try:')return'Tries the indented lines and watches for errors.';
 if((m=/^except (\w+):$/.exec(l)))return m[1]==='ZeroDivisionError'?'Runs only if a division by 0 happened.':`Runs only if a ${m[1]} happened.`;
 if(l==='finally:')return'Runs at the end in every case, with or without an error.';
 if(l==='continue')return'Skips the rest of this pass and takes the next value.';
 if(l==='break')return'Leaves the loop at once.';
 if(l==='return')return'Ends this call and gives nothing back.';
 if((m=/^return (.+)$/.exec(l))){const e=m[1],self=K.fn&&new RegExp('(?<![.\\w])'+K.fn+'\\(').test(e),c=/^(.+) if (.+) else (.+)$/.exec(e);if(c)return`Gives back ${t(c[1])} if ${cond(c[2],K)}. Otherwise it gives back ${t(c[3])}${self?', which calls the function again with smaller values':''}.`;return/^(0|1|""|-1|True|False|None|\d+|"[^"]*")$/.test(e)?`Ends the function and gives back ${value(e,K)||t(e)}.`:self?`The function calls itself with a smaller input and waits for the result. It gives back ${say(e,K)||t(e)}.`:/super\(\)/.test(e)?`Runs the parent version first, then gives back ${t(e)}.`:`Ends the function and gives back ${say(e,K)||t(e)}.${say(e,K)?'':inside(e)}`}
 if((m=/^import (\w+)$/.exec(l)))return`Loads the tool box ${t(m[1])}.`;
 if((m=/^from (\w+) import (.+)$/.exec(l)))return`Loads ${t(m[2])} from the tool box ${t(m[1])}.`;
 if((m=/^print\((.+), end="([^"]*)"\)$/.exec(l)))return`Prints ${t(m[1])} and then a space, so everything stays on one line.`;
 if((m=/^print\((.*)\)$/.exec(l))){const a=parts(m[1]);return`Prints ${/^"[^"]*"$/.test(m[1])?`the text ${t(m[1])}`:a.length>1?`${['','','two','three'][a.length]} results: ${a.map(x=>say(x,K)||t(x)).join('; and ')}`:say(m[1],K)||t(m[1])}.${a.length>1||say(m[1],K)?'':inside(m[1])}`}
 if((m=/^(\w+)\[(.+?)\], \1\[(.+?)\] = \1\[\3\], \1\[\2\]$/.exec(l)))return`Swaps the items at positions ${t(m[2])} and ${t(m[3])}.`;
 if((m=/^self\.(\w+), self\.(\w+) = (\w+), (\w+)$/.exec(l)))return`Stores both values on the object as ${t(m[1])} and ${t(m[2])}.`;
 if((m=/^([\w, ]+?) = (.+)$/.exec(l))&&m[1].includes(',')){const a=m[1].split(/, */),b=parts(m[2]);if(a.length===b.length){if(b.every(e=>num(e)||value(e,K)))return`Start: ${joinA(a.map((x,i)=>`${t(x)} is ${num(b[i])?b[i]:value(b[i],K)}`))}.`;if(a.some(x=>b.some(e=>new RegExp('\\b'+x+'\\b').test(e))))return`Works out the whole right side with the old values. Then ${joinA(a.map((x,i)=>`${t(x)} becomes ${t(b[i])}`))}.`;return`Start: ${joinA(a.map((x,i)=>`${t(x)} is ${num(b[i])?b[i]:value(b[i],K)||say(b[i],K)||t(b[i])}`))}.`}}
 if((m=/^((?:\w+ = )+)([^=].*)$/.exec(l))&&(m[1].match(/=/g)||[]).length>1){const a=m[1].split(' = ').filter(Boolean);return`Sets ${joinA(a.map(t))} ${a.length>2?'all':'both'} to ${num(m[2])?m[2]:say(m[2],K)||t(m[2])}.`}
 if((m=/^(.+?) (\+|-|\*|\/\/)= (.+)$/.exec(l))){const[,x,o,v]=m,cl=/^([A-Z]\w*)\./.exec(x);if(cl)return`Adds ${v} to the counter that all ${t(cl[1])} objects share.`;if(/^self\./.test(x)&&K.shared.has(x.slice(5)))return`Reads ${t(x)}, adds ${v}, and stores the result on this one object.`;if(o==='+'&&K.txt.has(x))return`Puts ${t(v)} at the end of the text ${t(x)}.`;if(o==='+'&&K.lst.has(x))return`Adds the items of ${t(v)} to the end of the list ${t(x)}.`;return({'+':`Adds ${num(v)?v:t(v)} to ${t(x)}.`,'-':`Takes ${num(v)?v:t(v)} away from ${t(x)}.`,'*':`Multiplies ${t(x)} by ${num(v)?v:t(v)}.`,'//':`Divides ${t(x)} by ${num(v)?v:t(v)} and rounds down.`})[o]}
 if((m=/^self\.(\w+) = (.+)$/.exec(l)))return`Stores ${num(m[2])?m[2]:t(m[2])} on the object, under the name ${t(m[1])}.`;
 if((m=/^([A-Z]\w*)\.(\w+) = (.+)$/.exec(l)))return`Changes ${t(m[2])} for the whole class. Objects without their own value now see ${m[3]}.`;
 if((m=/^(\w+)\.(\w+) = (.+)$/.exec(l)))return`Gives the object ${t(m[1])} its own ${t(m[2])}, ${m[3]}.`;
 if((m=/^(\w+)(\[.+\]) = (.+)$/.exec(l))){const c=/^(.+) if (.+) else (.+)$/.exec(m[3]);if(/\.get\(/.test(m[3]))return`Looks up the old value, or takes the fallback if the key is missing, adds, and stores the result under ${t(m[1]+m[2])}.`;return c?`Stores ${t(c[1])} under ${t(m[1]+m[2])} if ${cond(c[2],K)}. Otherwise it works out and stores ${t(c[3])}.`:`Stores ${t(m[3])} at ${t(m[1]+m[2])}.`}
 if((m=/^(\w+) = (.+)$/.exec(l))){const[,x,e]=m;if(K.cbody)return`A value that belongs to the class. All its objects share it.`;const v=value(e,K);if((v&&!/^\[.*\bfor\b/.test(e)))return/^a new/.test(v)?`Makes ${v} and calls it ${t(x)}.`:`${t(x)} is ${v}.`;if(/^\w+$/.test(e))return K.lst.has(e)||K.obj.has(e)?`${t(x)} becomes a second name for the same object as ${t(e)}. Nothing is copied.`:`${t(x)} takes the value of ${t(e)}.`;if(/^\w+\[:\]$/.test(e))return`${t(x)} becomes a copy of the outer list. The inner lists are shared.`;let z;if((z=/^\[(.+?) for (\w+) in (.+?)(?: for (\w+) in (.+?))?(?: if (.+))?\]$/.exec(e)))return`Builds a list: for each ${t(z[2])} in ${t(z[3])}${z[4]?` and each ${t(z[4])} in ${t(z[5])}`:''}${z[6]?`, if ${cond(z[6],K)}`:''}, it adds ${t(z[1])}.`;if((z=/^max\((\w+), (.+)\)$/.exec(e))&&z[1]===x)return`Keeps the larger of the old ${t(x)} and ${t(z[2])}.`;if((z=/^min\((\w+), (.+)\)$/.exec(e))&&z[1]===x)return`Keeps the smaller of the old ${t(x)} and ${t(z[2])}.`;if((z=/^(\w+)\.pop\((0?)\)$/.exec(e)))return`Takes the ${z[2]?'first':'last'} entry out of ${t(z[1])} and calls it ${t(x)}.`;if(/\.sort\(\)$/.test(e))return`Sorts the list, then stores in ${t(x)} whatever ${t('sort')} gives back.`;if(/^\[lambda: i for i in/.test(e))return`Builds a list of small functions. Each one gives back ${t('i')} when it is called later.`;if((z=/^(\w+)\((.*)\)$/.exec(e))&&K.fns.has(z[1]))return`${K.fn===z[1]?'The function calls itself':'Calls '+t(z[1])} with ${t(z[2])}${/\[1:\]$/.test(z[2])?', everything except the first item,':''} and stores the result in ${t(x)}.`;if((z=/^deque\((.+)\)$/.exec(e)))return`${t(x)} is a deque, a row of items: ${z[1].slice(1,-1)}. The left end is the front.`;if((z=/^"(.*)"\.split\("(.)"\)$/.exec(e)))return`Cuts the text at every comma. ${t(x)} is the list of pieces.`;if(/^sorted\(\w+\)$/.test(e))return`Makes a sorted list and stores it in ${t(x)}.`;if((z=/^max\((\w+)\)$/.exec(e)))return`Looks through all of ${t(z[1])} for the largest value and stores it in ${t(x)}.`;if((z=/^(\w+)\["(.+)"\]$/.exec(e)))return`Looks up the key "${z[2]}" in the dictionary ${t(z[1])} and stores its value in ${t(x)}.`;const w=say(e,K);return w?`${t(x)} becomes ${w}.`:`Works out ${t(e)} and stores it in ${t(x)}.${inside(e)}`}
 if((m=/^work\((.*)\)$/.exec(l)))return'Stands for some work that always takes the same time.';
 if(/^compare\(/.test(l))return'One comparison of two users. We count how often this line runs.';
 if((m=/^(.+)\.(\w+)\((.*)\)$/.exec(l))){const[,x,f,a]=m;if(K.fns.has(f))return`Calls the method ${t(f)} on ${t(x)}${a?` with ${t(a)}`:''}.`;const z={append:`Puts ${t(a)} at the end of ${t(x)} as one item.`,extend:`Adds every item of ${t(a)} to the end of ${t(x)}.`,pop:a==='0'?`Takes out the first item of ${t(x)}.`:`Takes out the last item of ${t(x)}.`,popleft:`Takes out the first item of ${t(x)}.`,appendleft:`Puts ${t(a)} at the front of ${t(x)}.`,remove:`Takes the first ${t(a)} out of ${t(x)}. Later items move one place left.`,add:`Puts ${t(a)} into the set ${t(x)}.`,heapify:`Turns the list ${t(a)} into a heap, with the smallest item first.`,heappop:`Takes the smallest item out of the heap ${t(a)}.`,heappush:`Puts ${t(parts(a)[1]||'')} into the heap ${t(parts(a)[0]||'')}.`}[f];if(z)return z}
 {const w=say(l,K);if(w&&!/^\w+\((.*)\)$/.test(l)||/^sum\(/.test(l))return w.replace(/^./,c=>c.toUpperCase())+'.'}
 if((m=/^(\w+)\((.*)\)$/.exec(l)))return K.fn===m[1]?`The function calls itself with ${t(m[2])}, a smaller input, and waits for it to finish.`:`Calls ${t(m[1])} with ${t(m[2])}.`;
 return''};
// code -> [[line, meaning]]
const lines=code=>{const raw=code.split('\n'),L=[];for(let i=0;i<raw.length;i++){let l=raw[i];if(!l.trim())continue;const bal=s=>{let d=0;for(const c of s.replace(/"[^"]*"/g,''))d+='([{'.includes(c)?1:')]}'.includes(c)?-1:0;return d};while(bal(l)>0&&i+1<raw.length)l+=' '+raw[++i].trim();L.push(l)}
 const all=L.join('\n'),grab=r=>new Set([...all.matchAll(r)].map(m=>m[1])),K0={cls:grab(/class (\w+)/g),fns:grab(/def (\w+)/g),txt:grab(/(?:^|\n|, )\s*(\w+) = "/g),lst:grab(/(?:^|\n)\s*(\w+) = \[/g),obj:grab(/(?:^|\n)\s*(\w+) = [A-Z]\w*\(/g),num:new Set(['b']),shared:new Set()};
 {const m=/(\w+), (\w+) = \[[^\]]*\], "/.exec(all);if(m){K0.lst.add(m[1]);K0.txt.add(m[2])}}
 const o=[],st=[];L.forEach((l,i)=>{const ind=/^ */.exec(l)[0].length,s=l.trim();while(st.length&&st[st.length-1].ind>=ind)st.pop();const top=st[st.length-1],fn=[...st].reverse().find(x=>x.k==='def');let prev='';for(let j=i-1;j>=0;j--){const a=/^ */.exec(L[j])[0].length;if(a===ind){prev=(/^\w+/.exec(L[j].trim())||[''])[0];break}if(a<ind)break}
  const cb=top?.k==='class';if(cb&&/^(\w+) = /.test(s))K0.shared.add(/^\w+/.exec(s)[0]);
  o.push([l,line(s,{...K0,fn:fn?.n,prev,cbody:cb})]);
  const w=/^(class|def) (\w+)/.exec(s);if(/:$/.test(s.replace(/\s+#.*$/,'')))st.push({ind,k:w?w[1]:(/^\w+/.exec(s)||[''])[0],n:w?w[2]:''})});return o};
// the functions and symbols that appear, without names the code defines itself
const funs=code=>{const own=new Set([...code.matchAll(/def (\w+)/g)].map(m=>m[1])),c=code.replace(/#.*$/gm,'').replace(/\["[^"\n]*"\]|f?"[^"\n]*"/g,m=>/^[[f]/.test(m)?m:'""');return FUNS.filter(([r,n])=>r.test(c)&&!own.has((/^[\w.]*?(\w+)\(/.exec(n)||[])[1])).map(x=>[x[1],x[2]])};
return{lines,funs,terms:s=>TERMS.filter(x=>x[0].test(s)).map(x=>[x[1],x[2]])}})();
if(typeof module!=='undefined')module.exports={explain,FUNS,TERMS};
