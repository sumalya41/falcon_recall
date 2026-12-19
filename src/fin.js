// Quant finance pack: the same seven topics applied to markets, research and trading.
const FD='fin',ff=(...a)=>F.push([...a,FD]),fq=(...a)=>Q.push([...a,FD]),fg=(t,id,title,fn)=>G.push([t,id,title,fn,FD]);
// ---------- formulas
ff('la','xf-pret','Expected return of a portfolio with weights w',R`w^T\mu`,'A dot product of weights and expected returns.',[R`\mu^T\Sigma w`,R`\frac{w^T\mu}{w^Tw}`,R`|w|\,|\mu|`]);
ff('la','xf-pvar','Variance of a portfolio with weights w',R`w^T\Sigma w`,'Σ is the covariance matrix. Take the square root for volatility.',[R`w^T\Sigma`,R`\sum_i w_i\sigma_i^2`,R`w^T\Sigma^{-1}w`]);
ff('la','xf-hedge','Minimum-variance hedge ratio of Y using X',R`\frac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)}`,'The projection of Y on X, and the same number as beta.',[R`\frac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(Y)}`,R`\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}`,R`\frac{\sigma_X}{\sigma_Y}`]);
ff('la','xf-gmv','Weights of the minimum-variance portfolio',R`\frac{\Sigma^{-1}\mathbf 1}{\mathbf 1^T\Sigma^{-1}\mathbf 1}`,'The denominator makes the weights add to 1. Expected returns are not needed.',[R`\frac{\Sigma\mathbf 1}{\mathbf 1^T\Sigma\mathbf 1}`,R`\Sigma^{-1}\mu`,R`\frac{\mathbf 1^T\Sigma^{-1}\mathbf 1}{\Sigma^{-1}\mathbf 1}`]);
ff('eig','xf-equi','Largest eigenvalue of a correlation matrix: n assets, all pairs with correlation ρ ≥ 0',R`1+(n-1)\rho`,'This is the market mode. The other n − 1 eigenvalues are 1 − ρ.',[R`1-\rho`,R`n\rho`,R`1+\frac{\rho}{n}`]);
ff('eig','xf-shrink','Shrunk covariance matrix (intensity δ, average variance m)',R`(1-\delta)\Sigma+\delta mI`,'Pulls extreme eigenvalues toward the middle, so the inverse is stable.',[R`\Sigma-\delta mI`,R`(1-\delta)\Sigma^{-1}+\delta mI`,R`\delta\Sigma+(1-\delta)\Sigma^T`]);
ff('eig','xf-regd','Expected time in a regime that ends with probability p each day',R`1/p`,'Geometric. A sticky regime has an eigenvalue close to 1.',[R`1-p`,R`p/(1-p)`,R`1/(1-p)`]);
ff('calc','xf-logr','Log return',R`\ln\frac{P_t}{P_{t-1}}`,'Log returns add over time. Simple returns add across assets.',[R`\frac{\ln P_t}{\ln P_{t-1}}`,R`\ln(P_t-P_{t-1})`,R`\frac{P_t-P_{t-1}}{P_t}`]);
ff('calc','xf-dur','Bond price change for a yield change Δy (modified duration D, convexity C)',R`\frac{\Delta P}{P}\approx-D\,\Delta y+\tfrac12C\,\Delta y^2`,'A second-order Taylor expansion.',[R`\frac{\Delta P}{P}\approx D\,\Delta y+\tfrac12C\,\Delta y^2`,R`\frac{\Delta P}{P}\approx-D\,\Delta y-\tfrac12C\,\Delta y^2`,R`\frac{\Delta P}{P}\approx-\frac{D}{\Delta y}`]);
ff('calc','xf-dg','Option price change from delta and gamma',R`\Delta\,dS+\tfrac12\Gamma\,dS^2`,'Add θ·dt and vega·dσ for a fuller P&L split.',[R`\Delta\,dS+\Gamma\,dS^2`,R`\Delta\,dS+\tfrac12\Gamma\,dS`,R`\tfrac12\Delta\,dS^2+\Gamma\,dS`]);
ff('calc','xf-kelly','Kelly fraction: win b per 1 staked with probability p, lose the stake with probability q',R`p-\frac{q}{b}`,'Edge divided by odds. It maximizes expected log growth.',[R`p-q`,R`\frac{p}{q}-b`,R`pb-q`]);
ff('calc','xf-mv','Optimal mean–variance weights with risk aversion γ',R`\frac1\gamma\Sigma^{-1}\mu`,'Set the gradient of w·μ − (γ/2)wᵀΣw to zero.',[R`\gamma\,\Sigma\mu`,R`\frac1\gamma\Sigma\mu`,R`\frac{\mu}{\gamma}`]);
ff('calc','xf-drag','Long-run growth rate of a price with drift μ and volatility σ',R`\mu-\tfrac12\sigma^2`,'Volatility drag. It is why −50% then +50% loses money.',[R`\mu-\sigma`,R`\mu+\tfrac12\sigma^2`,R`\frac{\mu}{\sigma}`]);
ff('calc','xf-ito',"Itô's lemma for f(S) when dS = a dt + b dW",R`df=\left(af'+\tfrac12b^2f''\right)dt+bf'\,dW`,'The extra second-derivative term appears because (dW)² = dt.',[R`df=af'\,dt+bf'\,dW`,R`df=\left(af'-\tfrac12b^2f''\right)dt+bf'\,dW`,R`df=\left(af'+\tfrac12bf''\right)dt+b^2f'\,dW`]);
ff('calc','xf-bs','Black–Scholes price of a call (no dividends)',R`S\,N(d_1)-Ke^{-rT}N(d_2)`,'N(d₁) is the delta. N(d₂) is the risk-neutral chance of finishing in the money.',[R`S\,N(d_2)-Ke^{-rT}N(d_1)`,R`S\,N(d_1)-K\,N(d_2)`,R`Ke^{-rT}N(-d_2)-S\,N(-d_1)`]);
ff('calc','xf-d1','d₁ in Black–Scholes',R`\frac{\ln(S/K)+(r+\frac12\sigma^2)T}{\sigma\sqrt T}`,'Then d₂ = d₁ − σ√T.',[R`\frac{\ln(S/K)+(r-\frac12\sigma^2)T}{\sigma\sqrt T}`,R`\frac{\ln(K/S)+(r+\frac12\sigma^2)T}{\sigma\sqrt T}`,R`\frac{\ln(S/K)+(r+\frac12\sigma^2)T}{\sigma T}`]);
ff('prob','xf-parity','Put–call parity (European, no dividends)',R`C-P=S-Ke^{-rT}`,'Holds whatever the model. A violation is an arbitrage.',[R`C+P=S-Ke^{-rT}`,R`C-P=Ke^{-rT}-S`,R`C-P=S-K`]);
ff('prob','xf-rnp','Risk-neutral up probability (up factor u, down factor d, growth factor R)',R`\frac{R-d}{u-d}`,'It makes the stock earn the risk-free rate. The real probability does not matter.',[R`\frac{u-R}{u-d}`,R`\frac{R-d}{u}`,R`\frac{u-d}{R-d}`]);
ff('prob','xf-be','Win rate needed to break even (average win W, average loss L)',R`\frac{L}{W+L}`,'With a cost c per trade it becomes (L + c)/(W + L).',[R`\frac{W}{W+L}`,R`\frac{L}{W}`,R`\frac{W-L}{W+L}`]);
ff('prob','xf-ruin','Fair game: chance of gaining b before losing a',R`\frac{a}{a+b}`,'A fair game is a martingale, so the expected change is 0.',[R`\frac{b}{a+b}`,R`\frac12`,R`\frac{a}{b}`]);
ff('stat','xf-sharpe','Annual Sharpe ratio from daily excess returns (mean m, standard deviation s)',R`\frac{m}{s}\sqrt{252}`,'The mean grows with time, risk only with its square root.',[R`\frac{m}{s}\cdot252`,R`\frac{m}{s\sqrt{252}}`,R`\frac{m\sqrt{252}}{s^2}`]);
ff('stat','xf-tsr','t-statistic of an annual Sharpe ratio SR over Y years',R`SR\,\sqrt Y`,'A Sharpe of 1 needs about 4 years to reach t = 2.',[R`SR\cdot Y`,R`\frac{SR}{\sqrt Y}`,R`\sqrt{SR\cdot Y}`]);
ff('stat','xf-var','Normal 95% value at risk (mean μ, volatility σ, as a positive loss)',R`1.645\,\sigma-\mu`,'One-sided, so 1.645 and not 1.96. Use 2.326 for 99%.',[R`1.96\,\sigma-\mu`,R`1.645\,\sigma+\mu`,R`0.95\,\sigma-\mu`]);
ff('stat','xf-es','Expected shortfall at 95% (loss X)',R`E[X\mid X\ge\mathrm{VaR}_{95\%}]`,'The average loss in the worst 5% of cases. Never below VaR.',[R`E[X\mid X\le\mathrm{VaR}_{95\%}]`,R`0.05\cdot\mathrm{VaR}_{95\%}`,R`\max X`]);
ff('stat','xf-capm','Alpha of a strategy under the CAPM',R`r-\left[r_f+\beta(r_m-r_f)\right]`,'Return beyond what its market exposure explains.',[R`r-\beta\,r_m`,R`r_f+\beta(r_m-r_f)`,R`r-r_m`]);
ff('stat','xf-flam','Fundamental law of active management',R`IR\approx IC\,\sqrt{BR}`,'IC is the skill per bet, BR the number of independent bets a year.',[R`IR\approx IC\cdot BR`,R`IR\approx\frac{IC}{\sqrt{BR}}`,R`IR\approx\sqrt{IC\cdot BR}`]);
ff('stat','xf-half','Half-life of a mean-reverting AR(1) spread with coefficient φ (0 < φ < 1)',R`-\frac{\ln2}{\ln\phi}`,'Closer to 1 means slower reversion.',[R`\frac{\phi}{2}`,R`-\ln2\cdot\ln\phi`,R`\frac{1}{1-\phi}`]);
ff('stat','xf-ewma','EWMA variance update',R`\sigma_t^2=\lambda\sigma_{t-1}^2+(1-\lambda)r_{t-1}^2`,'RiskMetrics used λ = 0.94 for daily data.',[R`\sigma_t^2=(1-\lambda)\sigma_{t-1}^2+\lambda r_{t-1}^2`,R`\sigma_t^2=\lambda\sigma_{t-1}^2+r_{t-1}^2`,R`\sigma_t=\lambda\sigma_{t-1}+(1-\lambda)r_{t-1}`]);
ff('stat','xf-div','Variance of an equal-weight portfolio: n assets, variance σ² each, pairwise correlation ρ',R`\sigma^2\left(\frac1n+\frac{n-1}{n}\rho\right)`,'It tends to ρσ². That part cannot be diversified away.',[R`\frac{\sigma^2}{n}+\rho`,R`\sigma^2\rho^n`,R`\sigma^2\left(\frac1n-\frac{n-1}{n}\rho\right)`]);
ff('ml','xf-bag','Variance of an average of M models (variance σ² each, correlation ρ)',R`\rho\sigma^2+\frac{1-\rho}{M}\sigma^2`,'Adding models helps only until the correlated part is left.',[R`\frac{\sigma^2}{M}`,R`\rho\sigma^2M`,R`(1-\rho)\sigma^2+\frac{\rho}{M}\sigma^2`]);
ff('ml','xf-pin','Pinball loss for a quantile forecast f at level τ, when y is above f',R`\tau\,(y-f)`,'When y is below f it is (1 − τ)(f − y). Used to train and score VaR models.',[R`(1-\tau)(y-f)`,R`(y-f)^2`,R`|y-f|`]);
ff('ml','xf-spear','Rank information coefficient without ties (d = rank differences, n assets)',R`1-\frac{6\sum d^2}{n(n^2-1)}`,"Spearman's correlation between predicted and realized ranks.",[R`1-\frac{\sum d^2}{n}`,R`\frac{6\sum d^2}{n(n^2-1)}`,R`1-\frac{6\sum d}{n^2-1}`]);
ff('ml','xf-maxn','Rough size of the best t-statistic among N useless independent signals',R`\sqrt{2\ln N}`,'So a best t of 3 out of 100 tries is not impressive.',[R`\ln N`,R`\sqrt N`,R`1.96`]);
// ---------- fixed questions
fq('la','xq-rank','Too many stocks','You estimate a covariance matrix for 500 stocks from 250 daily returns. What is wrong with it?','It is singular, so it cannot be inverted',['Its diagonal is negative','It is not symmetric','Nothing, 250 days are enough'],'After removing the mean, the rank is at most 249. Use shrinkage, a factor model or more data before optimizing.');
fq('la','xq-hedgeleft','What a hedge leaves','You hedge a stock with the index using the regression beta. What is true of the leftover return in that sample?','It is uncorrelated with the index',['It is zero','It is always positive','It has the same variance as the stock'],'The residual of a projection is orthogonal to what you projected on.');
fq('eig','xq-pc1','The first component','You run PCA on daily returns of 100 large stocks. What does the first component usually look like?','All weights have the same sign, like the market',['One stock has all the weight','Half the weights are exactly zero','Its weights add to zero'],'Stocks tend to move together, so the largest common direction is the market. Later components often look like sectors.');
fq('eig','xq-small','Dangerous directions','A mean–variance optimizer puts huge opposite bets on two similar stocks. Which eigenvalues of the covariance matrix cause this?','The smallest ones, which are badly estimated',['The largest one','Those equal to 1','Negative ones'],'The inverse multiplies by 1/λ. A tiny λ that is mostly noise looks like a nearly riskless trade.');
fq('calc','xq-jensen','Why options like volatility','Two stocks have the same expected price at expiry. One is more volatile. Why is its call worth more?','The payoff is convex, so spread raises its average',['The payoff is linear in price','Volatile stocks always rise','The strike falls with volatility'],"Losses are capped at zero while gains are not. This is Jensen's inequality.");
fq('calc','xq-gammaexp','Gamma near expiry','Where is the gamma of an option largest just before expiry?','At the money',['Deep in the money','Deep out of the money','It is the same everywhere'],'Near the strike, delta jumps from about 0 to 1 over a small price move.');
fq('calc','xq-realimp','Buying volatility','You buy an option and keep it delta hedged. When do you make money, roughly?','When realized volatility exceeds the implied volatility you paid',['When the stock rises','When the stock falls','When implied volatility exceeds realized'],'Gamma gains depend on realized moves. The time decay you pay reflects implied volatility.');
fq('calc','xq-halfk','Half Kelly','Why do many traders bet half the Kelly fraction?','It keeps about three quarters of the growth with half the volatility',['It doubles the growth','It removes all drawdowns','Kelly needs a fair game'],'Growth is a parabola in bet size, so halving the bet costs only a quarter of the growth. It also protects against an overestimated edge.');
fq('prob','xq-martdbl','Doubling after losses','A trader doubles the position after every loss in a fair game. What is the real effect?','Many small wins and a rare, huge loss, with zero expected profit',['A guaranteed profit','A positive expected profit','A lower chance of ruin'],'No betting system changes the expectation of a fair game. It only reshapes the distribution.');
fq('prob','xq-stop','Adding a stop-loss','A price follows a fair random walk with no costs. What does a stop-loss do to your expected profit?','Nothing, it stays zero',['It raises it','It lowers it','It doubles it'],'Stopping a martingale with a bounded rule keeps its expectation. A stop changes the shape of outcomes. It helps only if the price is not a fair walk.');
fq('prob','xq-winrate','Nine wins out of ten','A strategy that sells far out-of-the-money options wins 95% of months. What should you check first?','The size of the rare losses',['Whether the win rate can reach 99%','The number of trades','The color of the equity curve'],'A 95% win rate with an average loss above 19 times the average win loses money. The risk sits in the tail.');
fq('prob','xq-rnreal','Two probabilities','A stock is likely to rise. Does this raise the no-arbitrage price of a call in the binomial model, given today\'s price?','No, the price uses risk-neutral probabilities',['Yes, in proportion to the real probability','Yes, but only for puts','Only if rates are zero'],'You can replicate the payoff with stock and cash, so the real probability drops out.');
fq('stat','xq-spur','Two trending prices','You regress one stock price on another, unrelated one and get R² = 0.85. What is the most likely reason?','Both series are non-stationary, so the fit is spurious',['The stocks are secretly linked','The sample is too large','Returns are normal'],'Independent random walks often show a high R². Use returns, or test for cointegration.');
fq('stat','xq-coint','Pairs trading','Which property supports a pairs trade that bets on a spread closing?','Cointegration, a stationary spread',['High correlation of returns alone','Equal prices','Equal volatility'],'Returns can be highly correlated while prices drift apart for good. Cointegration says that the spread itself reverts.');
fq('stat','xq-fat','The once-in-a-century day','Your normal VaR model calls a loss a 1-in-100-year event, yet you see such losses every few years. Why?','Returns have fat tails',['The mean is too high','The sample is independent','VaR always overstates risk'],'Normal tails fall off far too fast for market returns. Use historical, Student-t or extreme value methods.');
fq('stat','xq-crisis','Diversification in a crash','Your portfolio looked well diversified but fell as one in a crisis. What happened?','Correlations rose sharply',['Volatility fell to zero','Weights became negative','The mean return became positive'],'Average correlations hide tail dependence. Stress tests should use crisis correlations.');
fq('stat','xq-smooth','A very smooth fund','A fund of rarely traded assets reports a Sharpe ratio of 3 with strongly autocorrelated returns. What should you suspect?','Stale prices understate its volatility',['Its returns are too volatile','Its true Sharpe is even higher','It trades too often'],'Smoothed marks shrink measured volatility. Scaling by √12 is wrong when returns are autocorrelated.');
fq('stat','xq-bounce','Negative autocorrelation','One-second trade prices show strong negative autocorrelation. What is the usual cause?','Trades bounce between bid and ask',['A real mean-reversion profit','A slow trend','Missing dividends'],'The bounce cannot be captured by paying the spread. Use mid prices to study signals.');
fq('prog','xq-shift','Look-ahead in one line','`sig` is computed from today\'s close. Why is this backtest wrong?\n```\npnl = df["sig"] * df["ret"]   # ret: yesterday\'s close to today\'s close\n```','It earns a return that happened before the signal was known',['It double counts costs','It should divide, not multiply','Nothing is wrong'],'Use `df["sig"].shift(1) * df["ret"]`, so that yesterday\'s signal earns today\'s return.');
fq('prog','xq-float','Adding ticks','What does Python print?\n```\nprint(0.1 + 0.2 == 0.3)\n```','False',['True','0.3','An error'],'Binary floats cannot store 0.1 exactly. Trading systems store prices as whole ticks.');
fq('prog','xq-nan','Missing prices','What is printed?\n```\nx = float("nan")\nprint(x == x)\n```','False',['True','nan','An error'],'NaN is not equal to itself. Use `math.isnan` or `isna()`, or missing prices slip through your filters.');
fq('prog','xq-bf','Currency loop','You want to find an arbitrage loop among 50 currencies. Which approach works?','Take −log of the rates and look for a negative cycle with Bellman–Ford',['Sort the rates and binary search','Run Dijkstra on the raw rates','Use depth-first search for the longest path'],'Products of rates become sums of logs. A loop that multiplies to more than 1 is a negative cycle.');
fq('prog','xq-book','Order book design','An order book needs fast add, cancel and best price. Which design fits best?','A sorted map of price levels, plus a dictionary from order ID to order',['One unsorted list','A single stack','A heap alone'],'The map finds the best price, and the dictionary makes cancels fast. A plain heap cannot remove an order in the middle quickly.');
fq('prog','xq-surv','Today\'s index members','You backtest 2010 to 2025 using the stocks in the index today. What is the problem?','Survivorship bias: failed companies are missing',['The sample is too short','Prices are too low','There is no problem'],'Use the members as they were on each date, including delisted stocks with their final returns.');
fq('ml','xq-kfold','Shuffled folds','You score a return forecast with randomly shuffled k-fold cross-validation and the result looks excellent. Why distrust it?','Training data includes days after and next to the test days',['k-fold never works','The folds are too large','Shuffling lowers the score'],'Neighboring days share information. Use walk-forward splits.');
fq('ml','xq-purge','Overlapping labels','Your label is the return over the next 10 days. What must you do at the edge between training and test data?','Drop training samples whose 10-day window reaches into the test period',['Nothing, labels are separate','Average the labels','Drop the whole test set'],'This is purging. An extra gap after the test set, an embargo, handles slow-fading effects.');
fq('ml','xq-pit','Restated earnings','You train on company earnings from a database that shows today\'s corrected figures. What goes wrong?','The model sees numbers that were not known at the time',['The figures are too small','Earnings cannot be used in models','Nothing, corrected data is better'],'Use point-in-time data with the original release dates.');
fq('ml','xq-best','Best of 500','You test 500 signals and the best has a Sharpe ratio of 2 in the backtest. What is the fair reading?','Much of it may be luck, because you picked the best of many',['It will earn a Sharpe of 2 live','The other 499 prove it is real','Sharpe ratios cannot be compared'],'Report how many signals you tried, correct for it and keep an untouched final test period.');
fq('ml','xq-acc','52% accuracy','A model predicts direction with 52% accuracy. Is it profitable?','It depends on the size of wins and losses, and on costs',['Yes, anything above 50% is','No, it needs 60%','Yes, if it trades often'],'Expected profit is p·W − (1 − p)·L − cost. A small edge disappears quickly behind the spread.');
fq('ml','xq-scaler','Scaling a signal','You standardize a signal using its mean over the full history. What is the fix?','Use only data up to each date, such as a rolling window',['Use the median of the full history','Skip scaling altogether','Standardize the test set separately using its own future'],'A full-history mean contains the future.');
// ---------- generators: linear algebra
const P2=x=>N(x,2)+'%',US=x=>(x<0?'−':'')+'$'+N(Math.abs(x),2);
const DM=[[3,1,-1,-3],[1,3,-3,-1],[2,0,0,-2],[1,1,-1,-1],[1,-1,1,-1],[2,-2,1,-1],[4,-1,-1,-2],[-1,3,-1,-1]];
fg('la','x-pret','Portfolio return',r=>{const w=r.p([[.5,.3,.2],[.6,.3,.1],[.4,.4,.2],[.2,.3,.5]]),m=[r.i(-6,12),r.i(-6,12),r.i(1,15)],a=dt(w,m);return{q:`A portfolio holds ${w.map(x=>N(x*100)+'%').join(', ')} in three stocks. They return ${m.map(x=>N(x)+'%').join(', ')}. What does the portfolio return?`,a,d:[(m[0]+m[1]+m[2])/3,m[0]+m[1]+m[2],dt([w[2],w[1],w[0]],m),a+1,a-1.5,a+2.5],f:P2,s:`It is a dot product: ${w.map((x,i)=>`${x} × ${N(m[i])}`).join(' + ')} = ${N(a,2)}%.`,
 fx:TX`r_p=w^Tr=\sum_iw_ir_i`,
 st:[TX`Weight times return::${w.map((z,i)=>z+'\\cdot '+tp(m[i])).join('+')}`,
  TX`Products::${w.map((z,i)=>tp(z*m[i])).join('+')}`,
  TX`Add::${N(a,2)}\%`]}});
fg('la','x-pnl','Profit of a long-short book',r=>{const q=[r.i(1,9)*100,-r.i(1,9)*100,r.i(1,5)*100],c=[r.nz(-4,4)/2,r.nz(-4,4)/2,r.nz(-4,4)/2],a=dt(q,c);return{q:`You are long ${q[0]} shares of A, short ${-q[1]} of B and long ${q[2]} of C. Prices change by ${c.map(x=>(x>0?'+':'−')+'$'+N(Math.abs(x),2)).join(', ')}. What is your profit or loss?`,a,d:[dt(q.map(Math.abs),c),-a,(q[0]+q[1]+q[2])*(c[0]+c[1]+c[2])/3,a+q[2]],f:US,s:`Positions · price changes = ${q.map((x,i)=>`(${N(x)})(${N(c[i])})`).join(' + ')} = ${US(a)}. A short position has a negative sign.`,
 fx:TX`\text{P\&L}=\sum_iq_i\,\Delta P_i`,
 st:[TX`Position times price change::${tdot(q,c)}`,
  TX`Products::${q.map((z,i)=>tp(z*c[i])).join('+')}`,
  TX`Add::${N(a,2)}\text{ dollars}`]}});
fg('la','x-corr','Correlation as an angle',r=>{let a,b,c;do{a=r.p(DM);b=r.p(DM);c=dt(a,b)/Math.sqrt(dt(a,a)*dt(b,b))}while(a===b||Math.abs(c)<.05);const k=dt(a,b);return{q:`Two stocks have returns, after removing the mean, of ${V(a)} and ${V(b)} percent over four days. What is their correlation?`,a:c,d:[-c,c*c,k/4,k/dt(a,a)],f:x=>N(x,2),s:`Correlation is the cosine between mean-free return vectors: ${N(k)}/√(${dt(a,a)} × ${dt(b,b)}) ≈ ${N(c,2)}.`,
 fx:TX`\rho=\frac{a\cdot b}{|a|\,|b|}\;\text{ for returns with the mean removed}`,
 st:[TX`Dot product::${tdot(a,b)}=${N(k)}`,
  TX`Squared lengths::|a|^2=${tsq(a)}=${dt(a,a)},\quad|b|^2=${tsq(b)}=${dt(b,b)}`,
  TX`Divide::\frac{${N(k)}}{\sqrt{${dt(a,a)}\cdot ${dt(b,b)}}}${teq(c,2)}`]}});
fg('la','x-hedge','Hedging with the index',r=>{let a,b,k;do{a=r.p(DM);b=r.p(DM);k=dt(a,b)}while(a===b||k<=0);const h=k/dt(a,a),n=r.i(2,9)*10;return{q:`After removing the mean, the index returned ${V(a)} percent and your stock ${V(b)} percent over four days. You hold $${n}k of the stock. How much of the index should you short to minimize variance, in $ thousand?`,a:h*n,d:[k/dt(b,b)*n,n,k/Math.sqrt(dt(a,a)*dt(b,b))*n,h*n/2],f:x=>N(x,1),s:`Hedge ratio = (index · stock)/(index · index) = ${k}/${dt(a,a)} = ${N(h)}. Times $${n}k gives $${N(h*n,1)}k. This is a projection.`,
 fx:TX`h=\frac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)}=\frac{x\cdot y}{x\cdot x}`,
 st:[TX`Index times stock::${tdot(a,b)}=${k}`,
  TX`Index times itself::${tsq(a)}=${dt(a,a)}`,
  TX`Hedge ratio::h=\frac{${k}}{${dt(a,a)}}${teq(h,4)}`,
  TX`Times the position::${N(h,4)}\cdot ${n}\approx ${N(h*n,1)}`]}});
fg('la','x-beta0','Making a book beta neutral',r=>{const L=r.i(1,9)*10,b=r.p([.8,1.2,1.5,.6,1.4]),S0=r.i(1,5)*10,c=r.p([.5,1,1.1]),a=L*b-S0*c;if(a<=0)return G.find(x=>x[1]==='x-beta0')[3](r);return{q:`You are long $${L}M of stocks with beta ${b} and short $${S0}M of stocks with beta ${c}. How much of the index must you short to have zero beta, in $ million?`,a,d:[L-S0===a?L:L-S0,L*b+S0*c,L*b,a/b],f:x=>N(x,1),s:`Dollar beta = ${L} × ${b} − ${S0} × ${c} = ${N(a,1)}. Short that amount of the index, which has beta 1.`,
 fx:TX`\sum_iV_i\beta_i=0`,
 st:[TX`Beta of the long side::${L}\cdot ${b}=${N(L*b)}`,
  TX`Beta of the short side::${S0}\cdot ${c}=${N(S0*c)}`,
  TX`Index short needed::${N(L*b)}-${N(S0*c)}=${N(a,1)}`]}});
fg('la','x-repl','Replicating an option',r=>{const S0=r.p([100,50,80,200]),u=S0*(1+r.i(1,3)/10),d=S0*(1-r.i(1,3)/10),K=S0,c=u-K,a=c/(u-d);return{q:`A stock at $${S0} will be worth $${N(u)} or $${N(d)} next month. Rates are zero. How many shares replicate one call with strike $${K}?`,a,d:[1-a===a?.75:1-a,c/S0,1,c/u],s:`Solve for shares and cash so both states match: (${N(c)} − 0)/(${N(u)} − ${N(d)}) ≈ ${N(a)}. This is the option's delta.`,
 fx:TX`\Delta=\frac{C_u-C_d}{S_u-S_d}`,
 st:[TX`Option value in the up state::C_u=${N(u)}-${K}=${N(c)}`,
  TX`Option value in the down state::C_d=\max(${N(d)}-${K},0)=0`,
  TX`Divide::\Delta=\frac{${N(c)}-0}{${N(u)}-${N(d)}}=\frac{${N(c)}}{${N(u-d)}}${teq(a)}`]}});
fg('la','x-law1p','Law of one price',r=>{const p=r.i(1,3),q=r.i(1,3),A=[r.i(1,5),r.i(0,4),r.i(1,5)],B=[r.i(0,4),r.i(1,5),r.i(1,5)],a=r.i(4,12),b=r.i(4,12),C3=A.map((x,i)=>p*x+q*B[i]);if(A[0]*B[1]===A[1]*B[0])return G.find(x=>x[1]==='x-law1p')[3](r);return{q:`In three possible states, asset A pays ${V(A)} and costs $${a}. Asset B pays ${V(B)} and costs $${b}. What is the arbitrage-free price of asset C, which pays ${V(C3)}?`,a:p*a+q*b,d:[a+b===p*a+q*b?a+b+2:a+b,q*a+p*b===p*a+q*b?p*a+q*b+3:q*a+p*b,Math.round((C3[0]+C3[1]+C3[2])/3)],f:US,s:`C pays the same as ${p} of A plus ${q} of B, so it must cost ${p} × ${a} + ${q} × ${b} = ${p*a+q*b}.`,
 fx:TX`C=p\,A+q\,B\;\Rightarrow\;\text{price}(C)=p\cdot\text{price}(A)+q\cdot\text{price}(B)`,
 st:[TX`State 1::${A[0]}p+${B[0]}q=${C3[0]}`,
  TX`State 2::${A[1]}p+${B[1]}q=${C3[1]}`,
  TX`Solve::p=${p},\quad q=${q}`,
  TX`Check state 3::${A[2]}\cdot ${p}+${B[2]}\cdot ${q}=${C3[2]}`,
  TX`Price::${p}\cdot ${a}+${q}\cdot ${b}=${p*a+q*b}`]}});
fg('la','x-pvar','Risk of two assets',r=>{const[s,t]=r.p([[10,20],[20,30],[10,30],[20,40],[15,25]]),c=r.p([0,.5,-.5,.2]),w=r.p([.5,.6,.4]),v=(w*s)**2+((1-w)*t)**2+2*w*(1-w)*c*s*t,a=Math.sqrt(v);return{q:`You hold ${N(w*100)}% in an asset with ${s}% volatility and the rest in one with ${t}%. Their correlation is ${N(c)}. What is the portfolio's volatility?`,a,d:[w*s+(1-w)*t,Math.sqrt((w*s)**2+((1-w)*t)**2+(c?0:4*w*(1-w)*s*t*.25)),Math.sqrt(w*s*s+(1-w)*t*t)],f:P2,s:`Variance = (${N(w*s)})² + (${N((1-w)*t)})² + 2(${N(c)})(${N(w*s)})(${N((1-w)*t)}) = ${N(v,2)}. The root is ${N(a,2)}%. It is below the weighted average of ${N(w*s+(1-w)*t)}%.`,
 fx:TX`\sigma_p^2=(w_1\sigma_1)^2+(w_2\sigma_2)^2+2\rho\,(w_1\sigma_1)(w_2\sigma_2)`,
 st:[TX`Weighted risks::w_1\sigma_1=${N(w*s)},\quad w_2\sigma_2=${N((1-w)*t)}`,
  TX`Squares::${N(w*s)}^2+${N((1-w)*t)}^2=${N((w*s)**2+((1-w)*t)**2,2)}`,
  TX`Correlation part::2\cdot ${tp(c)}\cdot ${N(w*s)}\cdot ${N((1-w)*t)}=${N(2*w*(1-w)*c*s*t,2)}`,
  TX`Root of the sum::\sqrt{${N(v,2)}}${teq(a,2)}\%`]}});
fg('la','x-gross','Gross and net exposure',r=>{const l=[r.i(2,9)*5,r.i(2,9)*5],h=[r.i(1,8)*5,r.i(1,6)*5],g0=l[0]+l[1]+h[0]+h[1],n=l[0]+l[1]-h[0]-h[1],m=r.i(0,1);return{q:`A fund is long ${l[0]}% and ${l[1]}%, and short ${h[0]}% and ${h[1]}% of its capital. What is its ${m?'gross':'net'} exposure?`,a:m?g0:n,d:[m?n:g0,l[0]+l[1],h[0]+h[1],g0/2],f:x=>N(x)+'%',s:`Gross adds absolute values (the L1 norm): ${g0}%. Net adds signed values: ${N(n)}%.`,
 fx:TX`${m?'\\text{gross}=\\sum_i|w_i|':'\\text{net}=\\sum_iw_i'}`,
 st:[TX`Long side::${l[0]}+${l[1]}=${l[0]+l[1]}`,
  TX`Short side::${h[0]}+${h[1]}=${h[0]+h[1]}`,
  TX`${m?'Add':'Subtract'} them::${l[0]+l[1]}${m?'+':'-'}${h[0]+h[1]}=${N(m?g0:n)}\%`]}});
fg('la','x-turn','Cost of rebalancing',r=>{const a=[40,35,25],d=r.sh([r.i(1,3)*5,-5]),n=[a[0]+d[0],a[1]+d[1],25-d[0]-d[1]],b=r.p([5,10,20]),A=r.p([1,10,100]),t=a.reduce((s,x,i)=>s+Math.abs(n[i]-x),0),c=t/100*b/1e4*A*1e6;return{q:`A $${A}M portfolio moves from weights ${a.join('%, ')}% to ${n.join('%, ')}%. Every dollar bought or sold costs ${b} basis points. What does the rebalance cost?`,a:c,d:[c/2,c*10,b/1e4*A*1e6],f:x=>'$'+Number(x.toFixed(0)).toLocaleString('en-US'),s:`The absolute weight changes add to ${t}%. So ${t}% of $${A}M, times ${b/1e4}, is $${c.toLocaleString('en-US')}.`,
 fx:TX`\text{cost}=\sum_i|\Delta w_i|\cdot V\cdot c`,
 st:[TX`Absolute weight changes::${a.map((z,i)=>'|'+n[i]+'-'+z+'|').join('+')}=${t}\%`,
  TX`Amount traded::${N(t/100)}\cdot ${N(A*1e6)}=${N(t/100*A*1e6)}`,
  TX`Times the cost rate::${N(t/100*A*1e6)}\cdot ${N(b/1e4,5)}=${N(c)}`]}});
// ---------- eigenvalues
fg('eig','x-pc2','How much one factor explains',r=>{const c=r.i(1,9)/10;return{q:`Two stocks have equal variance and correlation ${c}. What share of total variance does the first principal component explain?`,a:(1+c)/2,d:[c,1-c===(1+c)/2?.5:1-c,c*c,(1-c)/2],f:x=>N(x*100,1)+'%',s:`The correlation matrix has eigenvalues 1 + ${c} and 1 − ${c}. So the share is ${N(1+c)}/2 = ${N((1+c)*50)}%.`,
 fx:TX`\lambda_1=1+\rho,\quad\lambda_2=1-\rho,\quad\text{share}=\frac{\lambda_1}{\lambda_1+\lambda_2}`,
 st:[TX`Eigenvalues::\lambda_1=${N(1+c)},\quad\lambda_2=${N(1-c)}`,
  TX`Their sum::${N(1+c)}+${N(1-c)}=2`,
  TX`Divide::\frac{${N(1+c)}}{2}=${N((1+c)*50,1)}\%`]}});
fg('eig','x-mode','The market mode',r=>{const n=r.p([5,10,20,50,100]),c=r.p([.2,.3,.4,.5]);return{q:`${n} stocks all have pairwise correlation ${c}. What is the largest eigenvalue of their correlation matrix?`,a:1+(n-1)*c,d:[n*c,1-c,n,1+c],s:`1 + (n − 1)ρ = 1 + ${n-1} × ${c} = ${N(1+(n-1)*c)}. Its eigenvector holds every stock equally.`,
 fx:TX`\lambda_{\max}=1+(n-1)\rho`,
 st:[TX`Other stocks::${n}-1=${n-1}`,
  TX`Times the correlation::${n-1}\cdot ${c}=${N((n-1)*c)}`,
  TX`Add 1::${N(1+(n-1)*c)}`]}});
fg('eig','x-regime','Bull and bear regimes',r=>{const[p,q]=r.p([[2,8],[5,10],[10,20],[5,20],[10,40],[4,16],[10,15]]),m=r.i(0,2),a=q/(p+q),z=[[`In the long run, what share of days is the market in the bull regime?`,a,[p/(p+q),1-p/100,q/100],`Balance the flows: share of bull = ${q}/(${p} + ${q}) = ${N(a)}.`],[`It is in the bull regime today. What is the chance that it is in the bull regime two days from now?`,(1-p/100)**2+p*q/1e4,[(1-p/100)**2,1-2*p/100,a],`Stay twice, or leave and return: ${N(1-p/100)}² + ${p/100} × ${q/100} = ${N((1-p/100)**2+p*q/1e4,4)}.`],[`How many days does a bull regime last on average?`,100/p,[100/q,p,(100-p)/p],`The length is geometric, so the mean is 1/${p/100} = ${N(100/p)} days.`]][m];return{q:`Each day a bull market turns into a bear market with probability ${p}%, and a bear market turns back with probability ${q}%. ${z[0]}`,a:z[1],d:z[2],f:m===1?x=>N(x,4):undefined,s:z[3],
 fx:TX`${['\\pi_{\\text{bull}}=\\frac{q}{p+q}','P_2=(1-p)^2+p\\,q','E[\\text{length}]=\\frac1p'][m]}`,
 st:[...(m===0?[TX`Balance the flows::${p}\%\cdot\text{bull}=${q}\%\cdot\text{bear}`]:[]),
  ...(m===0?[TX`Share::\frac{${q}}{${p}+${q}}${teq(a)}`]:[]),
  ...(m===1?[TX`Stay in bull twice::${N(1-p/100)}^2=${N((1-p/100)**2,4)}`]:[]),
  ...(m===1?[TX`Leave and come back::${p/100}\cdot ${q/100}=${N(p*q/1e4,4)}`]:[]),
  ...(m===1?[TX`Add::${N((1-p/100)**2,4)}+${N(p*q/1e4,4)}=${N((1-p/100)**2+p*q/1e4,4)}`]:[]),
  ...(m===2?[TX`Put in p = ${p/100}::\frac{1}{${p/100}}=${N(100/p)}`]:[])]}});
fg('eig','x-psd','Impossible correlations',r=>{const[a,b]=r.p([[.6,.8],[.8,.8],[.6,.6],[.8,.6]]),k=a*b-Math.sqrt((1-a*a)*(1-b*b));return{q:`Stock A has correlation ${a} with B and ${b} with C. What is the lowest possible correlation between B and C?`,a:k,d:[-1,a*b,a+b-1,.5],f:x=>N(x,2),s:`A correlation matrix cannot have a negative eigenvalue. That gives ab − √((1 − a²)(1 − b²)) = ${N(a*b)} − ${N(a*b-k)} = ${N(k,2)}. Below that, some portfolio would have negative variance.`,
 fx:TX`\rho_{BC}\ge ab-\sqrt{(1-a^2)(1-b^2)}`,
 st:[TX`Product::${a}\cdot ${b}=${N(a*b)}`,
  TX`Under the root::(1-${a}^2)(1-${b}^2)=${N(1-a*a)}\cdot ${N(1-b*b)}=${N((1-a*a)*(1-b*b),4)}`,
  TX`Root::${N(a*b-k)}`,
  TX`Subtract::${N(a*b)}-${N(a*b-k)}=${N(k,2)}`]}});
fg('eig','x-evol','Risk along an eigenvector',r=>{const l=r.p([16,25,36,49]),b=r.i(2,Math.floor(l/2)-1),a=l-b,m=r.i(0,1),v=m?l:a-b;return{q:`A covariance matrix of daily returns (in %²) is ${M([[a,b],[b,a]])}. What is the variance of the portfolio with weights ${m?'(1, 1)/√2':'(1, −1)/√2'}?`,a:v,d:[a,m?a-b:l,2*a,b],s:`That portfolio is an eigenvector, so its variance is the eigenvalue: ${a} ${m?'+':'−'} ${b} = ${v}. ${m?'Holding both adds their common risk.':'Going long one and short the other cancels the common risk.'}`,
 fx:TX`\operatorname{Var}=w^T\Sigma w,\quad\Sigma w=\lambda w\;\Rightarrow\;\operatorname{Var}=\lambda\;\text{ for }|w|=1`,
 st:[TX`Multiply Σ by ${m?'(1, 1)':'(1, −1)'}::(${a}${m?'+':'-'}${b},\;${b}${m?'+':'-'}${a})=${V(m?[l,l]:[a-b,b-a])}`,
  TX`That is a multiple of the same vector::\lambda=${a}${m?'+':'-'}${b}=${v}`,
  TX`The weights have length 1, so the variance is the eigenvalue::${v}`]}});
fg('eig','x-shrink','Shrinking a noisy matrix',r=>{const m=r.p([1,2,4]),d=r.p([.1,.2,.25,.5]),s=r.p([.02,.04,.1])*m,b=r.i(3,9)*m,x=r.i(0,1),l=x?s:b,a=(1-d)*l+d*m;return{q:`A covariance matrix has an eigenvalue of ${N(l)}. You shrink it toward ${m}·I with intensity ${d}. What does this eigenvalue become?`,a,d:[(1-d)*l,l+d*m,d*l+(1-d)*m===a?a*1.5:d*l+(1-d)*m],s:`(1 − ${d}) × ${N(l)} + ${d} × ${m} = ${N(a)}. Small eigenvalues rise and large ones fall, which steadies the inverse.`,
 fx:TX`\lambda_{\text{new}}=(1-\delta)\lambda+\delta m`,
 st:[TX`Keep part of the old value::${N(1-d)}\cdot ${N(l)}=${N((1-d)*l)}`,
  TX`Add part of the target::${d}\cdot ${m}=${N(d*m)}`,
  TX`Sum::${N((1-d)*l)}+${N(d*m)}=${N(a)}`]}});
fg('eig','x-decay','A spread closing',r=>{const f=r.p([.5,.8,.9,.7]),x=r.i(2,9)*2,k=r.i(2,4);return{q:`A spread follows x(t) = ${f}·x(t − 1) + noise. It is ${x} today. What do you expect in ${k} days?`,a:x*f**k,d:[x*(1-k*(1-f))>0?x*(1-k*(1-f)):0,x*f,x*(1-f)**k,x],s:`The expected spread shrinks by the factor ${f} every day: ${x} × ${f}^${k} = ${N(x*f**k)}.`,
 fx:TX`E[x_{t+k}]=\phi^k\,x_t`,
 st:[TX`Shrink factor over ${k} days::${f}^${k}=${N(f**k,4)}`,
  TX`Multiply::${x}\cdot ${N(f**k,4)}${teq(x*f**k)}`]}});
fg('eig','x-fac','Keeping factors',r=>{const n=r.p([10,20,50]),s=r.p([[.4,.1,.05],[.3,.1,.08],[.5,.06,.04]]),k=r.i(1,3),l=s.map(x=>x*n),a=s.slice(0,k).reduce((x,y)=>x+y);return{q:`PCA on the correlation matrix of ${n} stocks gives top eigenvalues ${l.map(x=>N(x)).join(', ')}. What share of variance do the first ${k>1?k+' factors':'factor'} explain?`.replace('do the first factor','does the first factor'),a,d:[1-a,l.slice(0,k).reduce((x,y)=>x+y)/l.reduce((x,y)=>x+y),k/n,k/3].filter(x=>x<1),f:x=>N(x*100,1)+'%',s:`The eigenvalues of a correlation matrix add to the number of stocks, ${n}. So ${N(a*n)}/${n} = ${N(a*100,1)}%. Dividing by only the listed eigenvalues is a common slip.`,
 fx:TX`\text{share}=\frac{\lambda_1+\dots+\lambda_k}{n},\quad\sum_i\lambda_i=n\text{ for a correlation matrix}`,
 st:[TX`Sum of the first ${k}::${l.slice(0,k).map(z=>N(z)).join('+')}=${N(a*n)}`,
  TX`Divide by the number of stocks::\frac{${N(a*n)}}{${n}}=${N(a*100,1)}\%`]}});
// ---------- calculus and optimization
fg('calc','x-logr','Log return',r=>{const a=r.p([50,80,100,200]),c=r.nz(-30,30),b=a*(1+c/100),v=Math.log(b/a)*100;return{q:`A stock moves from $${a} to $${N(b)}. What is its log return?`,a:v,d:[c,(b-a)/b*100,-v],f:P2,s:`ln(${N(b)}/${a}) ≈ ${N(v,2)}%. The simple return is ${N(c)}%. The log return is always the smaller of the two.`,
 fx:TX`r=\ln\frac{P_1}{P_0}`,
 st:[TX`Price ratio::\frac{${N(b)}}{${a}}=${N(b/a,4)}`,
  TX`Logarithm::\ln ${N(b/a,4)}${teq(v/100,4)}`,
  TX`As a percentage::${N(v,2)}\%`]}});
fg('calc','x-updown','Down and back up',r=>{const x=r.i(1,6)*10,m=r.i(0,1);return {...(m?{q:`A fund loses ${x}%. What gain does it need to get back to where it started?`,a:x/(100-x)*100,d:[x,x/(100+x)*100,2*x],f:P2,s:`It needs 1/(1 − ${x/100}) − 1 = ${N(x/(100-x)*100,2)}%. The gain is earned on a smaller base.`}:{q:`A fund gains ${x}% one year and loses ${x}% the next. What is its total return?`,a:-x*x/100,d:[0,x*x/100,-x/2],f:P2,s:`(1 + ${x/100})(1 − ${x/100}) − 1 = −${N(x*x/1e4,4)}, so ${N(-x*x/100,2)}%. This is volatility drag.`}),
 fx:TX`${m?'(1-x)(1+g)=1\;\\Rightarrow\;g=\\frac{1}{1-x}-1':'(1+x)(1-x)-1=-x^2'}`,
 st:[...(m?[TX`What is left::1-${x/100}=${N(1-x/100)}`]:[]),
  ...(m?[TX`Growth needed::\frac{1}{${N(1-x/100)}}${teq(1/(1-x/100),4)}`]:[]),
  ...(m?[TX`Subtract 1::${N(x/(100-x)*100,2)}\%`]:[]),
  ...(!m?[TX`After the gain::1+${x/100}=${N(1+x/100)}`]:[]),
  ...(!m?[TX`After the loss::${N(1+x/100)}\cdot ${N(1-x/100)}=${N(1-x*x/1e4,4)}`]:[]),
  ...(!m?[TX`Subtract 1::${N(-x*x/100,2)}\%`]:[])]}});
fg('calc','x-dur','Rates move',r=>{const D=r.i(2,15),b=r.p([10,25,50,100]),s=r.s(),P=r.p([1,5,10]),a=-D*b*s/1e4*P*1e6;return{q:`You own $${P}M of bonds with modified duration ${D}. Yields ${s>0?'rise':'fall'} by ${b} basis points. Using duration only, what is your approximate profit or loss?`,a,d:[-a,a*10,a/D,a/10],f:x=>(x<0?'−':'')+'$'+Number(Math.abs(x).toFixed(0)).toLocaleString('en-US'),s:`−D × Δy × value = −${D} × ${s>0?'':'−'}${b/1e4} × $${P}M = ${a<0?'−':''}$${Math.abs(a).toLocaleString('en-US',{maximumFractionDigits:0})}. Prices and yields move in opposite directions.`,
 fx:TX`\Delta P\approx-D\cdot\Delta y\cdot P`,
 st:[TX`Yield change::\Delta y=${N(b*s/1e4,4)}`,
  TX`Percentage price change::-${D}\cdot ${tp4(b*s/1e4)}=${N(-D*b*s/1e4,4)}`,
  TX`Times the position::${N(-D*b*s/1e4,4)}\cdot ${N(P*1e6)}=${N(a,0)}`]}});
fg('calc','x-conv','Duration and convexity',r=>{const D=r.i(4,12),C0=r.i(4,15)*10,b=r.p([1,2]),s=r.s(),a=-D*b*s+.5*C0*b*b/100;return{q:`A bond has modified duration ${D} and convexity ${C0}. Yields ${s>0?'rise':'fall'} by ${b} percentage point${b>1?'s':''}. What is the approximate price change?`,a,d:[-D*b*s,-D*b*s+C0*b*b/100,-D*b*s-.5*C0*b*b/100,-a],f:P2,s:`−${D} × ${s*b<0?'(−'+b+')':b}% + ½ × ${C0} × (${b/100})² = ${N(-D*b*s)}% + ${N(.5*C0*b*b/100,2)}% = ${N(a,2)}%. Convexity always helps the holder.`,
 fx:TX`\frac{\Delta P}{P}\approx-D\,\Delta y+\tfrac12C\,\Delta y^2`,
 st:[TX`Duration part::-${D}\cdot ${tp(b*s/100)}=${N(-D*b*s/100,4)}`,
  TX`Convexity part::\tfrac12\cdot ${C0}\cdot ${N(b/100)}^2=${N(.5*C0*b*b/1e4,4)}`,
  TX`Add::${N(-D*b*s/100,4)}+${N(.5*C0*b*b/1e4,4)}=${N(a/100,4)}=${N(a,2)}\%`]}});
fg('calc','x-dg','Option price after a move',r=>{const D=r.i(2,8)/10,g0=r.i(1,6)/100,x=r.nz(-5,5),c=r.i(4,12),a=c+D*x+.5*g0*x*x;return{q:`A call costs $${c}, with delta ${D} and gamma ${g0}. The stock ${x>0?'rises':'falls'} by $${Math.abs(x)}. What is the option worth now, by the delta–gamma approximation?`,a,d:[c+D*x,c+D*x+g0*x*x,c+x,c+D*x-.5*g0*x*x],f:US,s:`${c} + ${D}(${N(x)}) + ½(${g0})(${x*x}) = ${US(a)}. The gamma term is positive for moves in either direction.`,
 fx:TX`V\approx V_0+\Delta\,dS+\tfrac12\Gamma\,dS^2`,
 st:[TX`Delta part::${D}\cdot ${tp(x)}=${N(D*x)}`,
  TX`Gamma part::\tfrac12\cdot ${g0}\cdot ${tp(x)}^2=${N(.5*g0*x*x)}`,
  TX`Add to the old price::${c}+${tp(D*x)}+${N(.5*g0*x*x)}${teq(a,2)}`]}});
fg('calc','x-gth','Gamma against theta',r=>{const x=r.i(2,6),g0=r.p([.02,.04,.05,.1]),t=.5*g0*x*x;return{q:`You hold a delta-hedged option with gamma ${g0}. It loses $${N(t)} a day from time decay. How large a daily move in the stock breaks even?`,a:x,d:[x*x,Math.sqrt(t/g0),t/g0===x?x+3:t/g0],f:US,s:`Set ½ × ${g0} × dS² = ${N(t)}. Then dS² = ${N(2*t/g0)}, so dS = $${x}. Larger moves make money.`,
 fx:TX`\tfrac12\Gamma\,dS^2=|\theta|\;\Rightarrow\;dS=\sqrt{\frac{2|\theta|}{\Gamma}}`,
 st:[TX`Double the decay::2\cdot ${N(t)}=${N(2*t)}`,
  TX`Divide by gamma::\frac{${N(2*t)}}{${g0}}=${N(2*t/g0)}`,
  TX`Root::\sqrt{${N(2*t/g0)}}=${x}`]}});
fg('calc','x-pnlx','Explaining option P&L',r=>{const D=r.nz(-5,5)*10,g0=r.i(1,6),x=r.nz(-3,3),v=r.i(5,20)*2,dv=r.nz(-2,2),t=-r.i(5,30),a=D*x+.5*g0*x*x+v*dv+t;return{q:`An options book has delta ${N(D)}, gamma ${g0}, vega ${v} per vol point and theta ${N(t)} per day, in dollars. In one day the stock moves by ${N(x)} and implied volatility by ${N(dv)} point${Math.abs(dv)>1?'s':''}. What is the estimated profit or loss?`,a,d:[a-.5*g0*x*x,a+.5*g0*x*x,a-2*t,D*x+v*dv],f:US,s:`Delta ${N(D*x)}, gamma ${N(.5*g0*x*x)}, vega ${N(v*dv)} and theta ${N(t)} add to ${US(a)}.`,
 fx:TX`\text{P\&L}\approx\Delta\,dS+\tfrac12\Gamma\,dS^2+\nu\,d\sigma+\theta\,dt`,
 st:[TX`Delta::${tp(D)}\cdot ${tp(x)}=${N(D*x)}`,
  TX`Gamma::\tfrac12\cdot ${g0}\cdot ${tp(x)}^2=${N(.5*g0*x*x)}`,
  TX`Vega::${v}\cdot ${tp(dv)}=${N(v*dv)}`,
  TX`Theta for one day::${N(t)}`,
  TX`Add::${[D*x,.5*g0*x*x,v*dv,t].map(tp).join('+')}=${N(a)}`]}});
fg('calc','x-kelly','How much to bet',r=>{let p,b;do{p=r.i(4,8)/10;b=r.p([1,1.5,2,3])}while(p*b-(1-p)<.05);const a=p-(1-p)/b;return{q:`A trade wins ${b} times the amount risked with probability ${p}, and loses the amount risked otherwise. What fraction of capital maximizes long-run growth?`,a,d:[p*b-(1-p)===a?a/2:p*b-(1-p),p,2*p-1===a?a*1.5:2*p-1,a/2],f:x=>N(x*100,1)+'%',s:`Kelly: p − q/b = ${p} − ${N(1-p)}/${b} = ${N(a)}. It comes from setting the derivative of p·ln(1 + bf) + q·ln(1 − f) to zero.`,
 fx:TX`f^*=p-\frac{q}{b}`,
 st:[TX`Chance of losing::q=1-${p}=${N(1-p)}`,
  TX`Divide by the odds::\frac{${N(1-p)}}{${b}}${teq((1-p)/b)}`,
  TX`Subtract::${p}-${N((1-p)/b)}${teq(a)}`,
  TX`As a percentage::${N(a*100,1)}\%`]}});
fg('calc','x-size','Trade size with impact',r=>{const x=r.i(2,12)*10,c=r.p([.01,.02,.05,.1]),a=2*c*x;return{q:`A signal earns ${N(a)} basis points per $1M traded. Market impact costs ${c}·x² in the same units for a trade of $x million. Which size earns the most, in $ million?`,a:x,d:[2*x,x/2,x*1.5],s:`Maximize ${N(a)}x − ${c}x². The derivative ${N(a)} − ${N(2*c)}x = 0 gives x = ${x}. At ${2*x} the impact eats the whole profit.`,
 fx:TX`\max_x\;\alpha x-cx^2\;\Rightarrow\;x^*=\frac{\alpha}{2c}`,
 st:[TX`Derivative::${N(a)}-2\cdot ${c}\,x=${N(a)}-${N(2*c)}x`,
  TX`Set it to zero::x=\frac{${N(a)}}{${N(2*c)}}=${x}`]}});
fg('calc','x-mvw','Mean–variance weight',r=>{const g0=r.p([2,4,5,10]),s=r.p([10,20,25]),w=r.p([.25,.5,.75,1,1.25]),m=w*g0*(s/100)**2*100;return{q:`An asset has expected excess return ${N(m)}% and volatility ${s}%. With risk aversion ${g0}, which weight maximizes w·μ − (γ/2)·w²·σ²?`,a:w,d:[w*2,w/2,m/s,1/g0],f:x=>N(x*100,1)+'%',s:`w = μ/(γσ²) = ${N(m/100,5)}/(${g0} × ${N((s/100)**2,4)}) = ${N(w*100)}%.`,
 fx:TX`\mu-\gamma w\sigma^2=0\;\Rightarrow\;w^*=\frac{\mu}{\gamma\sigma^2}`,
 st:[TX`Variance::\sigma^2=${s/100}^2=${N((s/100)**2,4)}`,
  TX`Times risk aversion::${g0}\cdot ${N((s/100)**2,4)}=${N(g0*(s/100)**2,4)}`,
  TX`Divide::\frac{${N(m/100,5)}}{${N(g0*(s/100)**2,4)}}=${N(w)}=${N(w*100,1)}\%`]}});
fg('calc','x-mvar','Safest mix of two assets',r=>{const[s,t]=r.p([[10,20],[20,10],[10,30],[20,30],[20,40]]),c=r.p([0,.2,-.2,.25]),k=c*s*t,a=(t*t-k)/(s*s+t*t-2*k);return{q:`Asset 1 has volatility ${s}% and asset 2 has ${t}%, with correlation ${N(c)}. What weight in asset 1 minimizes risk?`,a,d:[1-a,t/(s+t)===a?.5:t/(s+t),(t*t)/(s*s+t*t)===a?a*.8:(t*t)/(s*s+t*t)],f:x=>N(x*100,1)+'%',s:`w = (σ₂² − cov)/(σ₁² + σ₂² − 2cov) = (${t*t} − ${N(k)})/(${s*s+t*t} − ${N(2*k)}) ≈ ${N(a*100,1)}%.`,
 fx:TX`w_1=\frac{\sigma_2^2-\operatorname{Cov}}{\sigma_1^2+\sigma_2^2-2\operatorname{Cov}}`,
 st:[TX`Covariance::${tp(c)}\cdot ${s}\cdot ${t}=${N(k)}`,
  TX`Top::${t*t}-${tp(k)}=${N(t*t-k)}`,
  TX`Bottom::${s*s}+${t*t}-2\cdot ${tp(k)}=${N(s*s+t*t-2*k)}`,
  TX`Divide::\frac{${N(t*t-k)}}{${N(s*s+t*t-2*k)}}${teq(a)}`]}});
fg('calc','x-rp','Equal risk from each side',r=>{const[s,t]=r.p([[5,15],[5,20],[10,15],[8,12],[6,18],[10,30]]),a=t/(s+t);return{q:`Bonds have volatility ${s}% and stocks ${t}%. In a risk parity mix of the two, what is the weight of bonds?`,a,d:[1-a,.5,t*t/(s*s+t*t)],f:x=>N(x*100,1)+'%',s:`With two assets, weights are inverse to volatility: ${t}/(${s} + ${t}) = ${N(a*100,1)}%. The correlation does not matter for two assets.`,
 fx:TX`w_1\sigma_1=w_2\sigma_2,\;w_1+w_2=1\;\Rightarrow\;w_1=\frac{\sigma_2}{\sigma_1+\sigma_2}`,
 st:[TX`Equal risk::${s}\,w_1=${t}\,(1-w_1)`,
  TX`Solve::w_1=\frac{${t}}{${s}+${t}}=${N(a*100,1)}\%`]}});
fg('calc','x-pv','Price of a zero-coupon bond',r=>{const n=r.i(2,5),y=r.i(2,10),a=100/(1+y/100)**n;return{q:`A bond pays $100 in ${n} years and nothing before. The yearly yield is ${y}%. What is it worth today?`,a,d:[100/(1+n*y/100),100-n*y,100/(1+y/100)],f:US,s:`100/${N(1+y/100)}^${n} ≈ ${US(a)}.`,
 fx:TX`PV=\frac{F}{(1+y)^n}`,
 st:[TX`Growth over ${n} years::${N(1+y/100)}^${n}${teq((1+y/100)**n,4)}`,
  TX`Divide::\frac{100}{${N((1+y/100)**n,4)}}${teq(a,2)}`]}});
fg('calc','x-drag','Volatility drag',r=>{const m=r.i(5,15),s=r.p([10,20,30,40]),a=m-s*s/200;return{q:`A stock has drift ${m}% a year and volatility ${s}%. What is its approximate long-run growth rate of log price?`,a,d:[m,m-s*s/100,m-s,m+s*s/200],f:P2,s:`μ − σ²/2 = ${m}% − ${N(s*s/200)}% = ${N(a)}%. The median outcome grows more slowly than the mean.`,
 fx:TX`g\approx\mu-\tfrac12\sigma^2`,
 st:[TX`Variance::${s/100}^2=${N((s/100)**2,4)}`,
  TX`Half of it::${N(s*s/2e4,4)}=${N(s*s/200)}\%`,
  TX`Subtract::${m}\%-${N(s*s/200)}\%=${N(a)}\%`]}});
// ---------- probability
fg('prob','x-edge','Profit per trade',r=>{const p=r.i(40,60)/100,W=r.i(10,20)*10,L=r.i(6,12)*10,c=r.p([2,5,10]);const a=p*W-(1-p)*L-c;return{q:`A strategy wins $${W} on ${N(p*100)}% of trades and loses $${L} on the rest. Each trade costs $${c}. What is the expected profit per trade?`,a,d:[a+c,p*W-(1-p)*L+c,W-L-c,p*(W-L)-c],f:US,s:`${p} × ${W} − ${N(1-p)} × ${L} − ${c} = ${US(a)}. Always subtract costs before judging an edge.`,
 fx:TX`E=p\,W-(1-p)\,L-c`,
 st:[TX`Average gain::${p}\cdot ${W}=${N(p*W)}`,
  TX`Average loss::${N(1-p)}\cdot ${L}=${N((1-p)*L)}`,
  TX`Subtract the loss and the cost::${N(p*W)}-${N((1-p)*L)}-${c}=${N(a)}`]}});
fg('prob','x-be','Win rate to break even',r=>{const L=r.i(2,10)*10,W=L*r.p([.5,1.5,2,3,.25]),c=r.p([0,0,5]);return{q:`Winning trades make $${N(W)}, losing trades lose $${L}${c?`, and each trade costs $${c}`:''}. What win rate do you need to break even?`,a:(L+c)/(W+L),d:[W/(W+L),.5,L/W<1?L/W:.9,c?L/(W+L):(L+5)/(W+L+20)],f:x=>N(x*100,1)+'%',s:`Solve pW − (1 − p)L − cost = 0: p = ${L+c}/${N(W+L)} ≈ ${N((L+c)/(W+L)*100,1)}%.`,
 fx:TX`pW-(1-p)L-c=0\;\Rightarrow\;p=\frac{L+c}{W+L}`,
 st:[TX`Top::${L}+${c}=${L+c}`,
  TX`Bottom::${N(W)}+${L}=${N(W+L)}`,
  TX`Divide::\frac{${L+c}}{${N(W+L)}}${teq((L+c)/(W+L))}`]}});
fg('prob','x-streak','Losing streaks',r=>{const p=r.p([.4,.5,.55,.6]),k=r.i(3,6),a=(1-p)**k;return{q:`A strategy wins ${N(p*100)}% of independent trades. What is the chance that the next ${k} trades all lose?`,a,d:[p**k,1-p**k,(1-p)/k,k*(1-p)/10],f:x=>N(x*100,2)+'%',s:`${N(1-p)}^${k} ≈ ${N(a*100,2)}%. Over hundreds of trades such a streak becomes likely, so size for it.`,
 fx:TX`P(k\text{ losses in a row})=(1-p)^k`,
 st:[TX`Chance of one loss::1-${p}=${N(1-p)}`,
  TX`Power::${N(1-p)}^${k}${teq(a,4)}`,
  TX`As a percentage::${N(a*100,2)}\%`]}});
fg('prob','x-ruin','Target or stop',r=>{const a=r.i(1,9)*10,b=r.i(1,9)*10;if(a===b)return G.find(x=>x[1]==='x-ruin')[3](r);return{q:`A price follows a fair random walk. You take profit at +$${b} and stop out at −$${a}. What is the chance that you hit the profit target first?`,a:a/(a+b),d:[b/(a+b),.5,a/b<1?a/b:b/a],f:x=>N(x*100,1)+'%',s:`In a fair game the expected profit is 0: p × ${b} = (1 − p) × ${a}. So p = ${a}/${a+b} ≈ ${N(a/(a+b)*100,1)}%.`,
 fx:TX`p\,b-(1-p)\,a=0\;\Rightarrow\;p=\frac{a}{a+b}`,
 st:[TX`Set expected profit to zero::${b}\,p-${a}\,(1-p)=0`,
  TX`Solve::p=\frac{${a}}{${a}+${b}}${teq(a/(a+b))}`]}});
fg('prob','x-binom','Pricing with a coin flip',r=>{const S0=r.p([100,50,200]),i=r.i(1,4),j=r.i(1,4),u=S0*(1+i/10),d=S0*(1-j/10),q=j/(i+j),c=(u-S0)*q,p=r.p([.6,.7,.8]);return{q:`A stock at $${S0} moves to $${N(u)} with real probability ${p}, or to $${N(d)}. Rates are zero. What is the arbitrage-free price of a call with strike $${S0}?`,a:c,d:[(u-S0)*p,(u-S0)/2===c?c*1.3:(u-S0)/2,u-S0,(u-S0)*(1-q)===c?c*.6:(u-S0)*(1-q)],f:US,s:`The risk-neutral up probability is (${S0} − ${N(d)})/(${N(u)} − ${N(d)}) = ${N(q)}. So ${N(q)} × ${N(u-S0)} ≈ ${US(c)}. The real probability ${p} does not matter.`,
 fx:TX`q=\frac{R-d}{u-d},\quad C=\frac{q\,C_u+(1-q)\,C_d}{R}`,
 st:[TX`Rates are zero, so the stock must be fair on average::q=\frac{${S0}-${N(d)}}{${N(u)}-${N(d)}}${teq(q)}`,
  TX`Payoffs::C_u=${N(u)}-${S0}=${N(u-S0)},\quad C_d=0`,
  TX`Average payoff::${N(q)}\cdot ${N(u-S0)}${teq(c,2)}`]}});
fg('prob','x-parity','Put from a call',r=>{const S0=r.i(8,12)*10,K=r.i(8,12)*10,p=r.i(3,12),pv=r.p([.95,.96,.98,1]),c=p+S0-K*pv;if(c<Math.max(1,S0-K*pv))return G.find(x=>x[1]==='x-parity')[3](r);return{q:`A stock trades at $${S0}. A European call with strike $${K} costs $${N(c,2)}. The present value of $1 at expiry is $${pv}. What should the put with the same strike cost?`,a:p,d:[c,c+S0-K*pv,Math.abs(c-S0+K)===p?p+2:Math.abs(c-S0+K),Math.max(0,K-S0)],f:US,s:`P = C − S + K·(discount) = ${N(c,2)} − ${S0} + ${N(K*pv,2)} = ${US(p)}. No model is needed.`,
 fx:TX`C-P=S-K\cdot D\;\Rightarrow\;P=C-S+K\cdot D`,
 st:[TX`Strike discounted to today::${K}\cdot ${pv}=${N(K*pv,2)}`,
  TX`Put together::${N(c,2)}-${S0}+${N(K*pv,2)}=${N(p,2)}`]}});
fg('prob','x-real','Is the signal real?',r=>{const b=r.p([.01,.05,.1,.2]),w=r.p([.8,.9,.5]),f=.05,t=w*b+f*(1-b),a=w*b/t;return{q:`${pc(b)} of the signals you try are real. A test detects ${pc(w)} of real ones and wrongly passes ${pc(f)} of useless ones. A signal passes. What is the chance that it is real?`,a,d:[w,.95,1-a,w*b],f:x=>N(x*100,1)+'%',s:`Real and passing: ${N(w*b,4)}. Useless and passing: ${N(f*(1-b),4)}. So ${N(a*100,1)}%. A p-value below 5% is weak evidence when most ideas fail.`,
 fx:TX`P(R\mid\text{pass})=\frac{P(\text{pass}\mid R)\,P(R)}{P(\text{pass})}`,
 st:[TX`Real and passing::${w}\cdot ${b}=${N(w*b,4)}`,
  TX`Useless and passing::${f}\cdot ${N(1-b)}=${N(f*(1-b),4)}`,
  TX`All passing::${N(w*b,4)}+${N(f*(1-b),4)}=${N(t,4)}`,
  TX`Divide::\frac{${N(w*b,4)}}{${N(t,4)}}${teq(a)}`]}});
fg('prob','x-adv','Spread for a market maker',r=>{const p=r.p([.1,.2,.25]),L=r.i(2,9),a=p*L/(1-p);return{q:`${N(p*100)}% of the traders who hit your quote are informed, and each costs you ${L} ticks on average. The others pay you the half-spread. What half-spread breaks even, in ticks?`,a,d:[p*L,L,L/(1-p),p*L*2],f:x=>N(x,2),s:`Solve (1 − ${p}) × s = ${p} × ${L}. So s ≈ ${N(a,2)} ticks. More informed flow forces wider spreads.`,
 fx:TX`(1-\pi)\,s=\pi\,L\;\Rightarrow\;s=\frac{\pi L}{1-\pi}`,
 st:[TX`Average loss to informed traders::${p}\cdot ${L}=${N(p*L)}`,
  TX`Share of other traders::1-${p}=${N(1-p)}`,
  TX`Divide::\frac{${N(p*L)}}{${N(1-p)}}${teq(a,2)}`]}});
fg('prob','x-arrive','Order arrivals',r=>{const l=r.i(1,6),s=r.p([10,20,30]),x=l*s/60,e=Math.exp(-x);return{q:`Market orders arrive as a Poisson process at ${l} per minute. What is the chance that none arrives in the next ${s} seconds?`,a:e,d:[1-e,Math.exp(-l),x<1?1-x:x/10],f:x=>N(x*100,1)+'%',s:`The expected count is ${l} × ${s}/60 = ${N(x)}. P(0) = e^(−${N(x)}) ≈ ${N(e*100,1)}%.`,
 fx:TX`P(N=0)=e^{-\lambda t}`,
 st:[TX`Expected orders::${l}\cdot\frac{${s}}{60}${teq(x)}`,
  TX`Exponential::e^{-${N(x)}}${teq(e)}`]}});
fg('prob','x-race','Filled or left behind',r=>{const a=r.i(1,9),b=r.i(1,9);if(a===b)return G.find(x=>x[1]==='x-race')[3](r);return{q:`Your limit order fills at a rate of ${a} per minute. The price moves away at a rate of ${b} per minute, independently. Both waits are exponential. What is the chance that you are filled first?`,a:a/(a+b),d:[b/(a+b),a/b<1?a/b:b/a,1-Math.exp(-a/b)],f:x=>N(x*100,1)+'%',s:`In a race of exponentials, the chance is rate over total rate: ${a}/${a+b} ≈ ${N(a/(a+b)*100,1)}%.`,
 fx:TX`P(\text{filled first})=\frac{\lambda_1}{\lambda_1+\lambda_2}`,
 st:[TX`Total rate::${a}+${b}=${a+b}`,
  TX`Divide::\frac{${a}}{${a+b}}${teq(a/(a+b))}`]}});
fg('prob','x-multi','Lucky backtests',r=>{const n=r.p([10,14,20,30]),m=r.i(0,1);return{q:`You test ${n} useless, independent strategies at the 5% level. ${m?'How many do you expect to look significant?':'What is the chance that at least one looks significant?'}`,a:m?n*.05:1-.95**n,d:m?[n*.95,.05,1]:[.05,.95**n,n*.05<1?n*.05:.05**2],s:m?`Expected false discoveries = ${n} × 0.05 = ${N(n*.05)}.`:`1 − 0.95^${n} ≈ ${N(1-.95**n)}. Finding one "winner" among many tries proves little.`,
 fx:TX`${m?'E=n\\,\\alpha':'P(\\text{at least one})=1-(1-\\alpha)^n'}`,
 st:[...(m?[TX`Multiply::${n}\cdot 0.05=${N(n*.05)}`]:[]),
  ...(!m?[TX`None looks significant::0.95^{${n}}${teq(.95**n)}`]:[]),
  ...(!m?[TX`Complement::1-${N(.95**n)}${teq(1-.95**n)}`]:[])]}});
fg('prob','x-default','Surviving the bond',r=>{const p=r.i(1,6),n=r.p([3,5,10]),a=1-(1-p/100)**n;return{q:`A company has a ${p}% chance of default each year, given survival so far. What is the chance that it defaults within ${n} years?`,a,d:[n*p/100,1-a,(p/100)**2,1-(1-p/100)**(n-1)],f:x=>N(x*100,2)+'%',s:`It survives all ${n} years with probability ${N(1-p/100)}^${n} ≈ ${N((1-a)*100,2)}%. The rest is ${N(a*100,2)}%. Simply multiplying overstates it.`,
 fx:TX`P(\text{default by year }n)=1-(1-p)^n`,
 st:[TX`Survive one year::1-${p/100}=${N(1-p/100)}`,
  TX`Survive ${n} years::${N(1-p/100)}^{${n}}${teq((1-p/100)**n,4)}`,
  TX`Complement::1-${N((1-p/100)**n,4)}${teq(a,4)}`]}});
fg('prob','x-dice','The dice game',r=>{const n=r.p([6,8,10,12,20]),e=(n+1)/2;let s=0;for(let i=1;i<=n;i++)s+=Math.max(i,e);return{q:`You roll a fair ${n}-sided die and are paid the result in dollars. You may reject the first roll and roll once more, keeping the second. What is the game worth?`,a:s/n,d:[e,n*.75===s/n?n*.8:n*.75,e+1===s/n?e+.5:e+1],f:US,s:`A second roll is worth ${N(e)}, so keep the first roll only if it is above that. The average of max(roll, ${N(e)}) is ${N(s/n)}.`,
 fx:TX`V=E[\max(X,\;E[X])]`,
 st:[TX`Value of a second roll::E[X]=\frac{${n}+1}{2}=${N(e)}`,
  TX`Keep the first roll if it is at least::${Math.ceil(e)}`,
  TX`Low rolls, worth ${N(e)} each::${Math.ceil(e)-1}\cdot ${N(e)}=${N((Math.ceil(e)-1)*e)}`,
  TX`High rolls added up::${Math.ceil(e)}+\dots+${n}=${(Math.ceil(e)+n)*(n-Math.ceil(e)+1)/2}`,
  TX`Average::\frac{${N((Math.ceil(e)-1)*e)}+${(Math.ceil(e)+n)*(n-Math.ceil(e)+1)/2}}{${n}}${teq(s/n)}`]}});
// ---------- statistics
fg('stat','x-sharpe','Annual Sharpe ratio',r=>{const m=r.i(2,9)/100,s=r.p([.5,.8,1,1.25]),a=m/s*Math.sqrt(252);return{q:`A strategy earns a daily mean excess return of ${m}% with a daily standard deviation of ${s}%. What is its annual Sharpe ratio? Use 252 trading days.`,a,d:[m/s*252,m/s,m/s*Math.sqrt(12)],f:x=>N(x,2),s:`${m}/${s} × √252 ≈ ${N(m/s)} × 15.87 ≈ ${N(a,2)}.`,
 fx:TX`SR=\frac{m}{s}\sqrt{252}`,
 st:[TX`Daily ratio::\frac{${m}}{${s}}${teq(m/s,4)}`,
  TX`Annual factor::\sqrt{252}\approx15.875`,
  TX`Multiply::${N(m/s,4)}\cdot 15.875${teq(a,2)}`]}});
fg('stat','x-volt','Scaling volatility',r=>{const m=r.i(0,1),d=r.p([.5,1,1.5,2,3]),A=r.p([16,20,24,32,40]);return {...(m?{q:`Daily volatility is ${d}%. With independent returns, what is annual volatility over 252 days?`,a:d*Math.sqrt(252),d:[d*252,d*Math.sqrt(12),d*Math.sqrt(365)],f:P2,s:`Variance grows with time, so volatility grows with its square root: ${d}% × 15.87 ≈ ${N(d*Math.sqrt(252),2)}%.`}:{q:`Implied volatility is ${A}% a year. Roughly what daily move does that imply, over 252 trading days?`,a:A/Math.sqrt(252),d:[A/252,A/12,A/Math.sqrt(12)],f:P2,s:`${A}%/√252 ≈ ${N(A/Math.sqrt(252),2)}%. Traders divide by 16 in their heads.`}),
 fx:TX`${m?'\\sigma_{\\text{year}}=\\sigma_{\\text{day}}\\sqrt{252}':'\\sigma_{\\text{day}}=\\frac{\\sigma_{\\text{year}}}{\\sqrt{252}}'}`,
 st:[TX`Time factor::\sqrt{252}\approx15.875`,
  ...(m?[TX`Multiply::${d}\cdot 15.875${teq(d*Math.sqrt(252),2)}\%`]:[]),
  ...(!m?[TX`Divide::\frac{${A}}{15.875}${teq(A/Math.sqrt(252),2)}\%`]:[])]}});
fg('stat','x-tsr','How long to trust a track record',r=>{const s=r.p([.5,.8,1,1.25,2]),y=r.i(1,9),m=r.i(0,1);return {...(m?{q:`A strategy has a true annual Sharpe ratio of ${s}. About how many years until its t-statistic is expected to reach 2?`,a:(2/s)**2,d:[2/s,4/s===(2/s)**2?6:4/s,2*s],f:x=>N(x,1),s:`t ≈ SR × √years, so years = (2/${s})² = ${N((2/s)**2,1)}.`}:{q:`A strategy shows an annual Sharpe ratio of ${s} over ${y} year${y>1?'s':''}. What is its approximate t-statistic?`,a:s*Math.sqrt(y),d:[s*y,s/Math.sqrt(y),s*y*y,s*Math.sqrt(252*y)],f:x=>N(x,2),s:`t ≈ ${s} × √${y} ≈ ${N(s*Math.sqrt(y),2)}. ${s*Math.sqrt(y)>2?'That is above 2.':'That is not above 2, so luck is still a fair explanation.'}`}),
 fx:TX`${m?'t=SR\\sqrt Y\;\\Rightarrow\;Y=\\left(\\frac{t}{SR}\\right)^2':'t=SR\\,\\sqrt Y'}`,
 st:[...(m?[TX`Divide::\frac{2}{${s}}=${N(2/s)}`]:[]),
  ...(m?[TX`Square::${N(2/s)}^2${teq((2/s)**2,1)}`]:[]),
  ...(!m?[TX`Root of the years::\sqrt{${y}}${teq(Math.sqrt(y))}`]:[]),
  ...(!m?[TX`Multiply::${s}\cdot ${N(Math.sqrt(y))}${teq(s*Math.sqrt(y),2)}`]:[])]}});
fg('stat','x-var','Value at risk',r=>{const V0=r.p([1,5,10,20]),s=r.p([1,1.5,2]),c=r.p([[95,1.645],[99,2.326]]),a=c[1]*s/100*V0*1e3;return{q:`A $${V0}M portfolio has daily volatility ${s}% and zero mean, with normal returns. What is its one-day ${c[0]}% VaR, in $ thousand?`,a,d:[(c[0]===95?1.96:2.576)*s*V0*10,s*V0*10,c[0]/100*s*V0*10],f:x=>N(x,2),s:`One-sided: ${c[1]} × ${s}% × $${V0}M ≈ $${N(a,2)}k. Using ${c[0]===95?1.96:2.576} is the two-sided mistake.`,
 fx:TX`\mathrm{VaR}=z\cdot\sigma\cdot V`,
 st:[TX`One-sided z for ${c[0]}%::z=${c[1]}`,
  TX`Daily risk in money::${s}\%\cdot ${N(V0*1e3)}=${N(s*V0*10)}`,
  TX`Multiply::${c[1]}\cdot ${N(s*V0*10)}${teq(a,2)}`]}});
fg('stat','x-es','Average of the worst days',r=>{const x=[];let v=r.i(8,12);for(let i=0;i<5;i++){x.push(v);v-=r.i(0,2)}const a=x.reduce((p,q)=>p+q)/5;return{q:`Over 100 days, the five worst losses were ${x.map(y=>'$'+y+'k').join(', ')}. What is the historical 95% expected shortfall, in $ thousand?`,a,d:[x[4],x[0],x.reduce((p,q)=>p+q),a/2],f:x=>N(x,1),s:`The worst 5% of 100 days is five days. Their average is ${N(a,1)}. VaR only tells you where the tail starts, about ${x[4]}.`,
 fx:TX`ES=\frac{1}{k}\sum(\text{the }k\text{ worst losses})`,
 st:[TX`Worst 5% of 100 days::0.05\cdot 100=5\text{ days}`,
  TX`Add them::${x.join('+')}=${x.reduce((p,q)=>p+q)}`,
  TX`Divide::\frac{${x.reduce((p,q)=>p+q)}}{5}=${N(a,1)}`]}});
fg('stat','x-divn','Limits of diversification',r=>{const n=r.p([4,10,25,100]),c=r.p([0,.1,.2,.3]),s=r.p([20,30,40]),a=s*Math.sqrt(1/n+(1-1/n)*c);return{q:`You hold ${n} stocks in equal weights. Each has ${s}% volatility, and every pair has correlation ${c}. What is the portfolio's volatility?`,a,d:[s/n,c?s/Math.sqrt(n):s,s*(1/n+(1-1/n)*c)===a?a/2:s*(1/n+(1-1/n)*c),s],f:P2,s:`σ√(1/n + (1 − 1/n)ρ) = ${s} × √${N(1/n+(1-1/n)*c)} ≈ ${N(a,2)}%. ${c?`It can never fall below ${s}√${c} ≈ ${N(s*Math.sqrt(c),1)}%.`:'With zero correlation, risk falls with √n.'}`,
 fx:TX`\sigma_p=\sigma\sqrt{\frac1n+\left(1-\frac1n\right)\rho}`,
 st:[TX`Own risk::\frac{1}{${n}}=${N(1/n)}`,
  TX`Shared risk::(1-${N(1/n)})\cdot ${c}=${N((1-1/n)*c)}`,
  TX`Root of the sum::\sqrt{${N(1/n+(1-1/n)*c,4)}}${teq(Math.sqrt(1/n+(1-1/n)*c),4)}`,
  TX`Multiply::${s}\cdot ${N(Math.sqrt(1/n+(1-1/n)*c),4)}${teq(a,2)}\%`]}});
fg('stat','x-alpha','Skill or market?',r=>{const f=r.i(1,4),m=f+r.i(3,9),b=r.p([.5,.8,1.2,1.5]),al=r.nz(-3,4),R0=f+b*(m-f)+al;return{q:`A fund returned ${N(R0)}% with beta ${b}. The market returned ${m}% and the risk-free rate was ${f}%. What was its alpha?`,a:al,d:[R0-m,R0-b*m,R0-f],f:P2,s:`Expected return = ${f} + ${b} × (${m} − ${f}) = ${N(R0-al)}%. Alpha = ${N(R0)} − ${N(R0-al)} = ${N(al)}%.`,
 fx:TX`\alpha=r-\left[r_f+\beta\,(r_m-r_f)\right]`,
 st:[TX`Market premium::${m}-${f}=${m-f}`,
  TX`Expected return::${f}+${b}\cdot ${m-f}=${N(f+b*(m-f))}`,
  TX`Subtract::${N(R0)}-${N(f+b*(m-f))}=${N(al)}\%`]}});
fg('stat','x-beta','Beta from correlation',r=>{const c=r.i(3,9)/10,s=r.p([20,30,40,50]),m=r.p([10,15,20]),k=r.i(0,1),a=k?c*s/m:s*Math.sqrt(1-c*c);return{q:`A stock has ${s}% volatility, the market has ${m}%, and their correlation is ${c}. What is the stock's ${k?'beta':'volatility after hedging out the market'}?`,a,d:k?[c*m/s,c,s/m]:[s*(1-c),s*c,s*(1-c*c)],f:k?x=>N(x,2):P2,s:k?`β = ρσ/σₘ = ${c} × ${s}/${m} = ${N(a,2)}.`:`The market explains ρ² = ${N(c*c)} of the variance. The rest is ${s} × √${N(1-c*c)} ≈ ${N(a,2)}%.`,
 fx:TX`${k?'\\beta=\\rho\\,\\frac{\\sigma_s}{\\sigma_m}':'\\sigma_{\\text{own}}=\\sigma_s\\sqrt{1-\\rho^2}'}`,
 st:[...(k?[TX`Ratio of volatilities::\frac{${s}}{${m}}${teq(s/m)}`]:[]),
  ...(k?[TX`Multiply::${c}\cdot ${N(s/m)}${teq(a,2)}`]:[]),
  ...(!k?[TX`Unexplained share of variance::1-${c}^2=${N(1-c*c)}`]:[]),
  ...(!k?[TX`Root::\sqrt{${N(1-c*c)}}${teq(Math.sqrt(1-c*c),4)}`]:[]),
  ...(!k?[TX`Multiply::${s}\cdot ${N(Math.sqrt(1-c*c),4)}${teq(a,2)}\%`]:[])]}});
fg('stat','x-flam','Skill times breadth',r=>{const c=r.i(1,6)/100,b=r.p([100,400,900,2500]);return{q:`A signal has an information coefficient of ${c} on ${b} independent bets a year. What information ratio does the fundamental law suggest?`,a:c*Math.sqrt(b),d:[c*b,c/Math.sqrt(b)*100,c*b/100],f:x=>N(x,2),s:`${c} × √${b} = ${N(c*Math.sqrt(b),2)}. A tiny edge over many independent bets beats a big edge used rarely.`,
 fx:TX`IR\approx IC\,\sqrt{BR}`,
 st:[TX`Root of the number of bets::\sqrt{${b}}=${Math.sqrt(b)}`,
  TX`Multiply::${c}\cdot ${Math.sqrt(b)}=${N(c*Math.sqrt(b),2)}`]}});
fg('stat','x-comb','Combining strategies',r=>{const[a,b]=r.p([[.6,.8],[1,1],[1.5,2],[.9,1.2],[1,2]]),k=Math.hypot(a,b);return{q:`Two uncorrelated strategies have Sharpe ratios ${a} and ${b}. What is the best Sharpe ratio you can reach by combining them?`,a:k,d:[a+b,(a+b)/2,Math.max(a,b)],f:x=>N(x,2),s:`Sharpe ratios of uncorrelated strategies add like perpendicular sides: √(${a}² + ${b}²) = ${N(k,2)}.`,
 fx:TX`SR=\sqrt{SR_1^2+SR_2^2}`,
 st:[TX`Squares::${a}^2+${b}^2=${N(a*a+b*b)}`,
  TX`Root::\sqrt{${N(a*a+b*b)}}${teq(k,2)}`]}});
fg('stat','x-half','Half-life of a spread',r=>{const f=r.p([.5,.8,.9,.95,.97]),a=-Math.log(2)/Math.log(f);return{q:`A daily spread follows an AR(1) process with coefficient ${f}. What is its half-life, in days?`,a,d:[1/(1-f)===a?3:1/(1-f),f/2,2*f/(1-f)],f:x=>N(x,1),s:`Solve ${f}^t = 0.5: t = ln 0.5/ln ${f} ≈ ${N(a,1)} days. The half-life suggests how long a trade should last.`,
 fx:TX`\phi^t=\tfrac12\;\Rightarrow\;t=\frac{\ln0.5}{\ln\phi}`,
 st:[TX`Logarithms::\ln0.5\approx-0.69315,\quad\ln ${f}\approx ${N(Math.log(f),5)}`,
  TX`Divide::\frac{-0.69315}{${N(Math.log(f),5)}}${teq(a,1)}`]}});
fg('stat','x-zs','Pairs trade signal',r=>{const m=r.i(-3,5),s=r.p([.5,1,2]),z=r.p([-2.5,-2,-1.5,1.5,2,2.5]),a=r.i(60,120),h=r.p([.5,1,2]),x=m+z*s,b=(a-x)/h;return{q:`A spread is A − ${h}·B, with mean ${N(m)} and standard deviation ${s}. A trades at ${a} and B at ${N(b)}. What is the z-score, and what is the mean-reversion trade?`,a:`${N(z)}: ${z>0?'sell A, buy B':'buy A, sell B'}`,d:[`${N(z)}: ${z>0?'buy A, sell B':'sell A, buy B'}`,`${N(-z)}: ${z>0?'buy A, sell B':'sell A, buy B'}`,`${N(z*s===z?z+1:z*s)}: ${z>0?'sell A, buy B':'buy A, sell B'}`,`${N(z/2)}: ${z>0?'sell A, buy B':'buy A, sell B'}`],s:`The spread is ${a} − ${h} × ${N(b)} = ${N(x)}. z = (${N(x)} − ${N(m)})/${s} = ${N(z)}. ${z>0?'The spread is high, so sell it.':'The spread is low, so buy it.'}`,
 fx:TX`z=\frac{\text{spread}-\mu}{\sigma}`,
 st:[TX`Spread::${a}-${h}\cdot ${N(b)}=${N(x)}`,
  TX`Distance from the mean::${N(x)}-${tp(m)}=${N(x-m)}`,
  TX`Divide::z=\frac{${N(x-m)}}{${s}}=${N(z)}`,
  TX`${z>0?'The spread is above its mean, so sell the spread: sell A and buy B.':'The spread is below its mean, so buy the spread: buy A and sell B.'}`]}});
fg('stat','x-ewma','Updating volatility',r=>{const l=r.p([.9,.94]),s=r.p([1,1.5,2]),x=r.i(3,6),v=l*s*s+(1-l)*x*x;return{q:`Yesterday's volatility estimate was ${s}%, and the return was ${x}%. With an EWMA and λ = ${l}, what is today's volatility estimate?`,a:Math.sqrt(v),d:[v,l*s+(1-l)*x,Math.sqrt((1-l)*s*s+l*x*x)],f:P2,s:`Variance = ${l} × ${s*s} + ${N(1-l)} × ${x*x} = ${N(v)}. The root is ${N(Math.sqrt(v),2)}%. Average variances, not volatilities.`,
 fx:TX`\sigma_t^2=\lambda\,\sigma_{t-1}^2+(1-\lambda)\,r_{t-1}^2`,
 st:[TX`Old variance::${l}\cdot ${s}^2=${N(l*s*s)}`,
  TX`New information::${N(1-l)}\cdot ${x}^2=${N((1-l)*x*x)}`,
  TX`Add::${N(l*s*s)}+${N((1-l)*x*x)}=${N(v)}`,
  TX`Root::\sqrt{${N(v)}}${teq(Math.sqrt(v),2)}\%`]}});
fg('stat','x-costsr','Sharpe after costs',r=>{const g0=r.i(8,20),s=r.p([5,8,10]),t=r.p([20,50,100]),b=r.p([2,5,10]),a=(g0-t*b/100)/s;return{q:`A strategy earns ${g0}% a year before costs, with ${s}% volatility. It trades ${t} times its capital a year at ${b} basis points. What is its Sharpe ratio after costs, with a zero risk-free rate?`,a,d:[g0/s,(g0-b/100)/s,(g0-t*b/10)/s],f:x=>N(x,2),s:`Costs are ${t} × ${b/100}% = ${N(t*b/100)}%. So (${g0} − ${N(t*b/100)})/${s} = ${N(a,2)}.`,
 fx:TX`SR=\frac{\text{return}-\text{turnover}\cdot\text{cost}}{\sigma}`,
 st:[TX`Yearly cost::${t}\cdot ${b/100}\%=${N(t*b/100)}\%`,
  TX`Return after costs::${g0}-${N(t*b/100)}=${N(g0-t*b/100)}\%`,
  TX`Divide::\frac{${N(g0-t*b/100)}}{${s}}${teq(a,2)}`]}});
// ---------- programming
fg('prog','x-best','Best single trade',r=>{const x=[r.i(20,60)];for(let i=0;i<6;i++)x.push(Math.max(5,x[i]+r.nz(-12,14)));let m=1e9,b=0;for(const p of x){m=Math.min(m,p);b=Math.max(b,p-m)}if(!b)return G.find(z=>z[1]==='x-best')[3](r);const w=Math.max(...x)-Math.min(...x),e=x[6]-x[0];let up=0;for(let i=1;i<7;i++)up+=Math.max(0,x[i]-x[i-1]);return{q:`What does this print? It finds the best profit from one buy followed by one sell.\n${B}\nprices = ${L(x)}\nlow, best = prices[0], 0\nfor p in prices:\n    low = min(low, p)\n    best = max(best, p - low)\nprint(best)\n${B}`,a:b,d:[w===b?b+3:w,Math.abs(e)===b?b+5:Math.abs(e),up===b?b+7:up],s:`It tracks the lowest price so far and the best gain from it: ${b}. One pass, so O(n). The highest minus the lowest price is wrong if the high comes first.`,
 fx:TX`rule: Keep the lowest price so far, and compare today's price with it.`,
 st:[...(()=>{let l=1e9,z=0;return x.map(p=>{l=Math.min(l,p);z=Math.max(z,p-l);return`Price ${p}: lowest so far ${l}, gain ${p-l}, best ${z}`})})()]}});
fg('prog','x-dd','Maximum drawdown',r=>{const x=[100];for(let i=0;i<5;i++)x.push(Math.max(40,x[i]+r.p([-30,-20,-10,10,20,30])));let k=0,w=0;for(const v of x){k=Math.max(k,v);w=Math.max(w,(k-v)/k)}if(!w)return G.find(z=>z[1]==='x-dd')[3](r);return{q:`What does this print?\n${B}\nequity = ${L(x)}\npeak = dd = 0\nfor v in equity:\n    peak = max(peak, v)\n    dd = max(dd, (peak - v) / peak)\nprint(round(dd, 3))\n${B}`,a:w,d:[(Math.max(...x)-Math.min(...x))/Math.max(...x)===w?w/2:(Math.max(...x)-Math.min(...x))/Math.max(...x),Math.min(.99,w*1.25),x[5]<100?(100-x[5])/100:.05],s:`It measures each value against the highest peak before it. The worst fall is ${N(w*100,1)}%.`,
 fx:TX`DD_t=\frac{\text{peak}_t-V_t}{\text{peak}_t}`,
 st:[...(()=>{let k=0;return x.map(v=>{k=Math.max(k,v);return TX`Value ${v}, peak ${k}::\frac{${k}-${v}}{${k}}${teq((k-v)/k)}`})})(),
  TX`The largest of these is the answer::${N(w)}`]}});
fg('prog','x-sweep','Walking the order book',r=>{const p=r.i(90,110),q=[r.i(1,4)*100,r.i(1,4)*100,500],n=q[0]+q[1]+r.i(1,3)*100,v=(p*q[0]+(p+1)*q[1]+(p+2)*(n-q[0]-q[1]))/n;return{q:`The asks are ${q[0]} shares at $${p}, ${q[1]} at $${p+1} and ${q[2]} at $${p+2}. You send a market order to buy ${n}. What average price do you pay?`,a:v,d:[p,p+1===v?p+1.5:p+1,p+2],f:x=>'$'+x.toFixed(3),s:`Fill the cheapest levels first: ${q[0]} × ${p} + ${q[1]} × ${p+1} + ${n-q[0]-q[1]} × ${p+2}, divided by ${n}, is $${v.toFixed(3)}. The gap to $${p} is slippage.`,
 fx:TX`\text{average price}=\frac{\sum_ip_i\,q_i}{\sum_iq_i}`,
 st:[TX`Fill at the best ask first::${q[0]}\cdot ${p}=${N(q[0]*p)}`,
  TX`Next level::${q[1]}\cdot ${p+1}=${N(q[1]*(p+1))}`,
  TX`The last ${n-q[0]-q[1]} shares::${n-q[0]-q[1]}\cdot ${p+2}=${N((n-q[0]-q[1])*(p+2))}`,
  TX`Divide the total::\frac{${N(v*n,0)}}{${n}}${teq(v)}`]}});
fg('prog','x-vwap','VWAP',r=>{const p=[r.i(50,60),r.i(50,60),r.i(50,60)],q=[r.i(1,5)*100,r.i(1,5)*100,r.i(1,5)*100],t=q[0]+q[1]+q[2],a=dt(p,q)/t,e=(p[0]+p[1]+p[2])/3;if(Math.abs(a-e)<.02)return G.find(z=>z[1]==='x-vwap')[3](r);return{q:`Trades print at $${p[0]} for ${q[0]} shares, $${p[1]} for ${q[1]} and $${p[2]} for ${q[2]}. What is the VWAP?`,a,d:[e,Math.max(...p),p[2]],f:x=>'$'+x.toFixed(2),s:`Total dollars over total shares: ${dt(p,q)}/${t} ≈ $${a.toFixed(2)}. The plain average ignores size.`,
 fx:TX`\text{VWAP}=\frac{\sum_ip_i\,q_i}{\sum_iq_i}`,
 st:[TX`Dollars traded::${p.map((z,i)=>z+'\\cdot '+q[i]).join('+')}=${N(dt(p,q))}`,
  TX`Shares traded::${q.join('+')}=${t}`,
  TX`Divide::\frac{${N(dt(p,q))}}{${t}}${teq(a,2)}`]}});
fg('prog','x-fifo','First in, first out',r=>{const a=r.i(20,30),b=a+r.nz(-5,8),s=b+r.nz(-4,10),q=[r.i(1,3)*100,r.i(2,4)*100],n=q[0]+100,v=q[0]*(s-a)+100*(s-b);return{q:`You buy ${q[0]} shares at $${a}, then ${q[1]} at $${b}. You sell ${n} at $${s}. What is the realized profit under FIFO?`,a:v,d:[n*(s-a),n*(s-b),n*(s-(a*q[0]+b*q[1])/(q[0]+q[1]))],f:US,s:`A queue releases the oldest lot first: ${q[0]} × (${s} − ${a}) + 100 × (${s} − ${b}) = ${US(v)}.`,
 fx:TX`\text{profit}=\sum_{\text{lots sold}}q\,(P_{\text{sell}}-P_{\text{buy}})`,
 st:[TX`Oldest lot goes first::${q[0]}\cdot (${s}-${a})=${N(q[0]*(s-a))}`,
  TX`The other 100 shares come from the second lot::100\cdot (${s}-${b})=${N(100*(s-b))}`,
  TX`Add::${N(q[0]*(s-a))}+${tp(100*(s-b))}=${N(v)}`]}});
fg('prog','x-ma','Moving average',r=>{const x=Array.from({length:6},()=>r.i(10,30)),k=3,o=[];for(let i=2;i<6;i++)o.push((x[i]+x[i-1]+x[i-2])/3);const t=r.i(0,3);return{q:`What does this print?\n${B}\nx = ${L(x)}\nma = [sum(x[i-2:i+1]) / 3 for i in range(2, len(x))]\nprint(round(ma[${t}], 3))\n${B}`,a:o[t],d:o.filter((_,i)=>i!==t).concat((x[t]+x[t+1])/2),s:`ma[${t}] averages x[${t}], x[${t+1}] and x[${t+2}]: (${x[t]} + ${x[t+1]} + ${x[t+2]})/3 ≈ ${N(o[t])}. The first average needs three prices.`,
 fx:TX`\text{ma}[t]=\frac{x_t+x_{t+1}+x_{t+2}}{3}`,
 st:[TX`Prices in the window::x_{${t}}=${x[t]},\quad x_{${t+1}}=${x[t+1]},\quad x_{${t+2}}=${x[t+2]}`,
  TX`Add::${x[t]}+${x[t+1]}+${x[t+2]}=${x[t]+x[t+1]+x[t+2]}`,
  TX`Divide::\frac{${x[t]+x[t+1]+x[t+2]}}{3}${teq(o[t])}`]}});
fg('prog','x-roll','Speeding up a rolling sum',r=>{const n=r.p([10000,100000,1000000]),w=r.p([50,100,250]);return{q:`You compute a ${w}-day rolling sum over ${N(n)} prices by summing each window from scratch. About how many times fewer additions does a running sum need, adding the new price and subtracting the old one?`,a:w/2,d:[w,w*w/10,Math.round(Math.log2(n)),n/w],s:`From scratch costs about ${w} operations per step. A running sum costs 2. So about ${w/2} times fewer: O(n) instead of O(n·w).`,
 fx:TX`\frac{\text{from scratch}}{\text{running sum}}\approx\frac{n\,w}{2n}=\frac w2`,
 st:[TX`From scratch, per day::${w}\text{ additions}`,
  TX`Running sum, per day::\text{1 addition}+\text{1 subtraction}=2`,
  TX`Divide::\frac{${w}}{2}=${w/2}`]}});
fg('prog','x-tri','Triangular arbitrage',r=>{const a=r.p([.9,.92,.95]),b=r.p([.85,.86,.88]),t=1+r.nz(-8,12)/1000,c=+(t/(a*b)).toFixed(4),v=(a*b*c-1)*1e4;return{q:`1 USD buys ${a} EUR, 1 EUR buys ${b} GBP, and 1 GBP buys ${c} USD. Ignoring costs, what does one trip around the loop earn, in basis points?`,a:v,d:[-v,v+100,v/2,0],f:x=>N(x,0),s:`${a} × ${b} × ${c} ≈ ${N(a*b*c,5)}, so ${N(v,0)} basis points. ${v>0?'A product above 1 is an arbitrage, if costs are smaller.':'A product below 1 loses money. Trading the loop in reverse gains about as much before costs.'}`,
 fx:TX`\text{gain}=r_1\,r_2\,r_3-1`,
 st:[TX`Product of the rates::${a}\cdot ${b}\cdot ${c}\approx ${N(a*b*c,5)}`,
  TX`Subtract 1::${N(a*b*c-1,5)}`,
  TX`In basis points::${N(a*b*c-1,5)}\cdot 10000\approx ${N(v,0)}`]}});
fg('prog','x-ema','Exponential average in a loop',r=>{const a=r.p([.5,.2,.25]),x=[r.i(5,12)*4,r.i(5,12)*4,r.i(5,12)*4];if(x[0]===x[1]&&x[1]===x[2])x[2]+=4;const e=[x[0]];for(let i=1;i<3;i++)e.push(a*x[i]+(1-a)*e[i-1]);return{q:`What does this print?\n${B}\nema = ${x[0]}\nfor p in [${x[1]}, ${x[2]}]:\n    ema = ${a} * p + ${1-a} * ema\nprint(round(ema, 3))\n${B}`,a:e[2],d:[(x[0]+x[1]+x[2])/3,e[1],(1-a)*x[2]+a*e[1]],s:`After the first price: ${N(e[1])}. After the second: ${a} × ${x[2]} + ${1-a} × ${N(e[1])} = ${N(e[2])}.`,
 fx:TX`E_t=\alpha\,p_t+(1-\alpha)\,E_{t-1}`,
 st:[TX`Start::E_0=${x[0]}`,
  TX`After ${x[1]}::${a}\cdot ${x[1]}+${1-a}\cdot ${x[0]}=${N(e[1])}`,
  TX`After ${x[2]}::${a}\cdot ${x[2]}+${1-a}\cdot ${N(e[1])}=${N(e[2])}`]}});
fg('prog','x-lag','Trading yesterday\'s signal',r=>{const s=Array.from({length:5},()=>r.p([-1,0,1])),x=Array.from({length:5},()=>r.nz(-4,4)),t=s.slice(0,4).reduce((a,v,i)=>a+v*x[i+1],0),w=dt(s,x);if(t===w||!s.some(v=>v))return G.find(z=>z[1]==='x-lag')[3](r);return{q:`A signal from each day's close is traded over the next day. What does this print?\n${B}\nsig = ${L(s)}\nret = ${L(x)}   # percent, close to close\nprint(sum(s * r for s, r in zip(sig, ret[1:])))\n${B}`,a:t,d:[w,-t===t?t+3:-t,x.reduce((a,b)=>a+b)],s:`zip pairs each signal with the next day's return and drops the last signal: ${s.slice(0,4).map((v,i)=>`(${N(v)})(${N(x[i+1])})`).join(' + ')} = ${N(t)}. Pairing with the same day would give ${N(w)}, which looks ahead.`,
 fx:TX`\text{P\&L}=\sum_t\text{sig}_t\cdot\text{ret}_{t+1}`,
 st:[TX`Pair each signal with the next day's return::${s.slice(0,4).map((z,i)=>'('+z+','+x[i+1]+')').join(',\;')}`,
  TX`Products::${s.slice(0,4).map((z,i)=>tp(z*x[i+1])).join('+')}`,
  TX`Add::${N(t)}`]}});
// ---------- machine learning
fg('ml','x-prec','Quality of buy signals',r=>{const t=r.i(52,70),n=r.p([100,200]),u=n*r.i(3,6)/10+t,m=r.i(0,1);return{q:`A model gave ${n} buy signals, and ${t*n/100} of those stocks went up. In total, ${t*n/100+u} stocks went up. What is the ${m?'recall':'precision'} of the buy signal?`,a:m?t*n/100/(t*n/100+u):t/100,d:[m?t/100:t*n/100/(t*n/100+u),n/(t*n/100+u),1-t/100],f:x=>N(x*100,1)+'%',s:m?`Recall = ${t*n/100}/${t*n/100+u} ≈ ${N(t*n/(t*n/100+u),1)}%. It matters less here, because you need not catch every winner.`:`Precision = ${t*n/100}/${n} = ${t}%. For a long-only signal this matters more than recall.`,
 fx:TX`${m?'R=\\frac{TP}{TP+FN}':'P=\\frac{TP}{TP+FP}'}`,
 st:[TX`Signals that were right::TP=${t*n/100}`,
  TX`${m?'All stocks that went up':'All buy signals'}::${m?t*n/100+u:n}`,
  TX`Divide::\frac{${t*n/100}}{${m?t*n/100+u:n}}${teq(m?t*n/100/(t*n/100+u):t/100)}`]}});
fg('ml','x-oos','Out-of-sample R²',r=>{const t=r.p([100,200,500]),k=r.p([-5,-2,-1,1,2,3]),e=t*(1-k/100);return{q:`On new data, always predicting the mean gives a squared error of ${t}. Your return model gives ${N(e)}. What is its out-of-sample R²?`,a:k,d:[-k,100-k,e/t*10],f:P2,s:`1 − ${N(e)}/${t} = ${N(k)}%. ${k<0?'A negative value means that the model is worse than predicting the mean.':'For daily returns even 1% can be valuable.'}`,
 fx:TX`R^2_{oos}=1-\frac{SSE_{\text{model}}}{SSE_{\text{mean}}}`,
 st:[TX`Error ratio::\frac{${N(e)}}{${t}}=${N(e/t,4)}`,
  TX`Subtract from 1::1-${N(e/t,4)}=${N(1-e/t,4)}=${N(k)}\%`]}});
fg('ml','x-walk','Walk-forward folds',r=>{const t=r.p([12,24,36]),h=r.p([1,3,6]),n=r.i(4,12),T=t+n*h;return{q:`You have ${T} months of data. The first model trains on ${t} months, and each test covers the next ${h} month${h>1?'s':''}. The window then moves forward by ${h}. How many test periods do you get?`,a:n,d:[n+1,Math.floor(T/h),n-1,Math.floor(T/(t+h))],s:`(${T} − ${t})/${h} = ${n}. Every test comes after its own training data.`,
 fx:TX`\text{folds}=\left\lfloor\frac{T-\text{train}}{\text{test}}\right\rfloor`,
 st:[TX`Months left for testing::${T}-${t}=${T-t}`,
  TX`Divide by the test length::\frac{${T-t}}{${h}}=${n}`]}});
fg('ml','x-ridge','Shrinking a signal',r=>{const x=r.p([50,100,200]),b=r.p([.2,.4,.5,1]),l=x*r.p([.25,1,3]);return{q:`A single standardized signal has an ordinary regression weight of ${b}, with Σx² = ${x}. What weight does ridge give with λ = ${l}?`,a:b*x/(x+l),d:[b*l/(x+l)===b*x/(x+l)?b/4:b*l/(x+l),b-l/1e3,b],s:`Ridge multiplies the weight by Σx²/(Σx² + λ) = ${x}/${x+l}. So ${b} becomes ${N(b*x/(x+l))}.`,
 fx:TX`w_{\text{ridge}}=w_{OLS}\cdot\frac{\sum x^2}{\sum x^2+\lambda}`,
 st:[TX`Shrink factor::\frac{${x}}{${x}+${l}}=\frac{${x}}{${x+l}}${teq(x/(x+l))}`,
  TX`Multiply::${b}\cdot ${N(x/(x+l))}${teq(b*x/(x+l))}`]}});
fg('ml','x-ic','Rank information coefficient',r=>{const p=r.sh([1,2,3,4,5]);const d=p.reduce((s,v,i)=>s+(v-i-1)**2,0),a=1-6*d/120;if(a===1)return G.find(z=>z[1]==='x-ic')[3](r);return{q:`Your model ranks five stocks 1, 2, 3, 4, 5. Their realized return ranks are ${p.join(', ')}. What is the rank information coefficient?`,a,d:[-a===a?.5:-a,1-d/20,6*d/120===a?.7:6*d/120],f:x=>N(x,2),s:`Σd² = ${d}. So 1 − 6 × ${d}/(5 × 24) = ${N(a,2)}. Real equity signals often sit near 0.05, so this example is far more extreme.`,
 fx:TX`IC=1-\frac{6\sum d^2}{n(n^2-1)}`,
 st:[TX`Rank differences::${p.map((z,i)=>z-i-1).join(',\;')}`,
  TX`Square and add::\sum d^2=${d}`,
  TX`Bottom::5\cdot (5^2-1)=120`,
  TX`Put together::1-\frac{6\cdot ${d}}{120}=${N(a,2)}`]}});
fg('ml','x-bag','Averaging models',r=>{const s=r.p([1,4,9]),c=r.p([.2,.3,.5,.6]),m=r.p([5,10,20]);return{q:`You average ${m} models. Each prediction error has variance ${s}, and every pair has correlation ${c}. What is the variance of the averaged error?`,a:c*s+(1-c)*s/m,d:[s/m,c*s,s*(1-c)],s:`ρσ² + (1 − ρ)σ²/M = ${N(c*s)} + ${N((1-c)*s/m)} = ${N(c*s+(1-c)*s/m)}. More models cannot push it below ${N(c*s)}.`,
 fx:TX`\operatorname{Var}=\rho\sigma^2+\frac{1-\rho}{M}\sigma^2`,
 st:[TX`Shared part::${c}\cdot ${s}=${N(c*s)}`,
  TX`Part that averages out::\frac{${N(1-c)}\cdot ${s}}{${m}}=${N((1-c)*s/m)}`,
  TX`Add::${N(c*s)}+${N((1-c)*s/m)}=${N(c*s+(1-c)*s/m)}`]}});
fg('ml','x-thr','When to trade a prediction',r=>{const W=r.i(5,15),Lo=r.i(5,15),c=r.i(1,3),a=(Lo+c)/(W+Lo);return{q:`A model outputs the probability p that a trade wins. A win earns ${W} basis points, a loss costs ${Lo}, and trading costs ${c}. Above which p should you trade?`,a,d:[.5,Lo/(W+Lo),(W+c)/(W+Lo)<1?(W+c)/(W+Lo):.95,(Lo-c)/(W+Lo)],f:x=>N(x*100,1)+'%',s:`Trade when p × ${W} − (1 − p) × ${Lo} > ${c}. That gives p > ${Lo+c}/${W+Lo} ≈ ${N(a*100,1)}%. The best cut-off is rarely 50%.`,
 fx:TX`pW-(1-p)L>c\;\Rightarrow\;p>\frac{L+c}{W+L}`,
 st:[TX`Top::${Lo}+${c}=${Lo+c}`,
  TX`Bottom::${W}+${Lo}=${W+Lo}`,
  TX`Divide::\frac{${Lo+c}}{${W+Lo}}${teq(a)}`]}});
fg('ml','x-maxt','Best of many signals',r=>{const n=r.p([10,50,100,500,1000,10000]);return{q:`You try ${N(n)} useless, independent signals. Roughly how large is the best t-statistic you should expect, using √(2 ln N)?`,a:Math.sqrt(2*Math.log(n)),d:[1.96,Math.log(n),Math.sqrt(Math.log(n))],f:x=>N(x,2),s:`√(2 ln ${N(n)}) ≈ ${N(Math.sqrt(2*Math.log(n)),2)}. This rule runs slightly high, but it shows why a best t above 2 means little after many tries.`,
 fx:TX`t_{\max}\approx\sqrt{2\ln N}`,
 st:[TX`Logarithm::\ln ${N(n)}\approx ${N(Math.log(n))}`,
  TX`Double it::2\cdot ${N(Math.log(n))}\approx ${N(2*Math.log(n))}`,
  TX`Root::\sqrt{${N(2*Math.log(n))}}${teq(Math.sqrt(2*Math.log(n)),2)}`]}});
fg('ml','x-pin','Scoring a VaR forecast',r=>{const t=r.p([.05,.1]),f0=-r.i(2,5),y=r.nz(-9,4),a=y>=f0?t*(y-f0):(1-t)*(f0-y);if(y===f0)return G.find(z=>z[1]==='x-pin')[3](r);return{q:`A model forecasts the ${t*100}% quantile of tomorrow's return as ${N(f0)}%. The return is ${N(y)}%. What is the pinball loss?`,a,d:[y>=f0?(1-t)*(y-f0):t*(f0-y),Math.abs(y-f0),(y-f0)**2],f:x=>N(x,2),s:y>=f0?`The return is above the forecast, so the loss is ${t} × ${N(y-f0)} = ${N(a,2)}.`:`The return broke through the forecast, so the loss is ${N(1-t)} × ${N(f0-y)} = ${N(a,2)}. Breaches cost far more.`,
 fx:TX`L=\begin{cases}\tau\,(y-f)&y\ge f\\(1-\tau)(f-y)&y<f\end{cases}`,
 st:[TX`Compare return and forecast::${N(y)}${y>=f0?'\\ge':'<'} ${N(f0)}`,
  TX`Distance::${y>=f0?N(y)+'-'+tp(f0):N(f0)+'-'+tp(y)}=${N(Math.abs(y-f0))}`,
  TX`Weight it::${N(y>=f0?t:1-t)}\cdot ${N(Math.abs(y-f0))}=${N(a,2)}`]}});
fg('ml','x-logit','Probability of an up day',r=>{const b=r.p([.5,1,2]),s=r.nz(-2,2),a0=r.p([0,.1,-.1]),z=a0+b*s,p=1/(1+Math.exp(-z));return{q:`A logistic model gives the log-odds of an up day as ${N(a0)}${sg(b)} × signal. The signal is ${N(s)}. What is the probability of an up day?`,a:p,d:[1-p,Math.exp(z)<1?Math.exp(z):Math.exp(-z),Math.min(.99,Math.max(.01,.5+z/10))],f:x=>N(x*100,1)+'%',s:`z = ${N(z)}, and σ(z) = 1/(1 + e^(${N(-z)})) ≈ ${N(p*100,1)}%.`,
 fx:TX`p=\sigma(z)=\frac{1}{1+e^{-z}}`,
 st:[TX`Log-odds::z=${N(a0)}+${tp(b)}\cdot ${tp(s)}=${N(z)}`,
  TX`Exponential::e^{${N(-z)}}${teq(Math.exp(-z),4)}`,
  TX`Divide::\frac{1}{1+${N(Math.exp(-z),4)}}${teq(p)}`]}});
fg('ml','x-window','Filters over a price series',r=>{const n=r.p([60,120,250]),k=r.p([5,10,20]),s=r.p([1,5]),a=Math.floor((n-k)/s)+1;return{q:`A 1D convolution with window ${k} and stride ${s} slides over ${n} days of returns, without padding. How many outputs does it give?`,a,d:[n-k===a?a-1:n-k,Math.floor(n/s)===a?a+2:Math.floor(n/s),Math.floor(n/k)],s:`⌊(${n} − ${k})/${s}⌋ + 1 = ${a}. Padding at the start only keeps the filter from seeing the future.`,
 fx:TX`\left\lfloor\frac{n-k}{s}\right\rfloor+1`,
 st:[TX`Top::${n}-${k}=${n-k}`,
  TX`Divide and round down::\left\lfloor\frac{${n-k}}{${s}}\right\rfloor=${a-1}`,
  TX`Add 1::${a-1}+1=${a}`]}});
if(typeof module!=='undefined')module.exports={};
