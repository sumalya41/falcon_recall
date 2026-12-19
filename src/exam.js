// What MBZUAI lists for the screening exam, matched to the cards. t: whole topics, ids: single cards.
const EXAM=[
['Math',[
 ['calc','Calculus',{t:['calc']}],['trig','Trigonometry',{t:['trig']}],['la','Linear algebra',{t:['la','eig']}],['prob','Probability',{t:['prob']}],['stat','Statistics',{t:['stat']}]]],
['Programming',[
 ['algo','Algorithms','f-bins f-llsearch f-merges f-quick f-inser f-bfs f-rec2 f-rec4 f-sumn f-geos g-pairs g-bubble g-bsearch g-scale g-gcd g-llsearch q-topk q-dup q-hops q-stable'],
 ['flow','Control flow','g-halve g-range g-while g-forwhile g-gcd q-forelse q-offby q-infinite'],
 ['ds','Data structures','f-heaps f-hash f-treeh f-llsearch g-rpn g-queue g-stack g-bstheight g-heapidx g-treenodes g-graph g-count g-llsearch q-undo q-dll q-bst q-topk'],
 ['logic','Logic','f-demorg f-contra g-bits g-binary g-and q-contra q-converse'],
 ['oop','Object-oriented programming','g-oopstate g-override q-classattr q-poly q-super q-oopterm'],
 ['py','Python','g-slice g-floor g-comp g-count g-range q-alias q-default q-grid q-rebind q-tuple q-lambda q-stable'],
 ['rec','Recursion','f-rec1 f-rec2 f-rec3 f-rec4 g-digits g-recur g-fibcalls q-nobase']]],
['Machine learning',[
 ['cls','Classification','f-sigm f-bce f-softm f-prec f-rec f-f1 f-gini f-ent f-svm f-nb g-metrics g-gini g-split g-boundary g-odds g-baseline g-svm g-knn g-nb g-ce q-linlog'],
 ['conv','Convolution','f-convout f-convpar g-conv g-convpar g-patch g-flat q-whyconv'],
 ['dim','Dimensionality reduction','f-pcavar f-svdpca g-pca q-scree q-tsne'],
 ['gd','Gradient descent','f-gdrule f-grad f-bcegrad f-mom g-rate g-gdk g-lrlimit g-descent g-gd2 g-loggrad g-mom g-steps q-wrt q-lrhigh q-sgd'],
 ['nn','Neural networks','f-dense f-relu f-softm f-sig g-mlp g-neuron g-flat q-vanish q-linact q-uat q-zeroinit'],
 ['opt','Optimization','f-convex f-hess f-lagr f-newton f-mom g-classify g-lagr g-fence g-maxprofit g-mom q-flat q-convexsum q-lrhigh'],
 ['reg','Regression','f-ols f-ridge f-slope f-r2 f-l1l2 g-r2 g-ridge1 g-line g-mse q-linlog'],
 ['thy','Theory','f-bv f-vc g-bv g-vc g-kfold q-over q-under q-leak q-uat q-moredata'],
 ['uns','Unsupervised learning','f-kmobj f-pcavar g-kmeans1 g-centroid g-pca q-supun q-kinit q-tsne']]]
];
// the kinds of question in MBZUAI's six published samples
const SAMPLE='q-linlog f-gdrule q-wrt g-trig g-trigsolve g-same g-second g-llsearch f-llsearch g-forwhile q-infinite q-offby';
const COURSES=[
['Mathematics for Machine Learning: Linear Algebra','Imperial College London','https://www.coursera.org/learn/linear-algebra-machine-learning','Modules 2, 3 and 5: vectors, determinants and inverses, eigenvalues and PageRank','9 hours'],
['An Intuitive Introduction to Probability','University of Zurich','https://www.coursera.org/learn/introductiontoprobability','Modules 2 and 4: Bayes’ rule, expected value, variance, the binomial','13 hours'],
['Python Data Structures','University of Michigan','https://www.coursera.org/learn/python-data','Chapters 8 and 9: lists and dictionaries','6 hours'],
['Getting Started with Python','University of Michigan','https://www.coursera.org/learn/python','Chapter 5: loops','3 hours']];
const CHECKS=[
['book','Book the exam from your invitation email','It should arrive within 10 days of applying. Check the last day you can take it, because one study guide quotes a limit of 10 days from applying.'],
['lap','Get a Windows 10 or 11 laptop, or a Mac with macOS 11 or newer','Phones, tablets, Chromebooks and Linux do not work.'],
['demo','Install the exam software, then run its check and the demo exam','Do this at least two days before.'],
['id','Find a photo ID with your name in English',''],
['kit','Lay out blank paper, a pen and a calculator',''],
['early','Plan to be ready 30 minutes before the start','You get one attempt, even if the connection drops.']];
if(typeof module!=='undefined')module.exports={EXAM,SAMPLE,COURSES,CHECKS};
