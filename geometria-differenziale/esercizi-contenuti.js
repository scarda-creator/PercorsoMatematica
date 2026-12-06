/* esercizi-contenuti.js — Geometria Differenziale, la sezione esercizi. 2026-11-29.
 *
 * Gli esercizi dei fogli di Diverio (a.a. 2026/27), ciascuno autonomo. Le definizioni e il
 * modo di ragionare sono quelli del docente: le note «The tangent space, the differential
 * map and the tangent bundle» e «Submanifolds» (in casa in
 * 02-accademico/corsi/geometria-differenziale/01-banca-dati/teoria/). Dove lui segue Lee,
 * vale Lee.
 *
 * Forma di un esercizio (il motore e' ../esercizi-motore.js):
 *   { num, sezione, title, fonte, testo, serve, indizi:[{label, body}], costruzione, figure }
 * Ogni esercizio comincia a inizio riga con `{ num:'...'`: verifica-matematica.py lo legge
 * come la tappa di un nucleo, e il `dove` delle asserzioni e' il suo `num`.
 *
 * Modello sottoposto a Giuseppe il 2026-11-29: f4-02.
 */
/*CONTROLLO
[
 {"tipo": "derivata", "espr": "y**2-x**3+3*x-l", "rispetto": ["x"], "vale": "3-3*x**2", "dove": "f4-02", "appare": "\\big(3-3x^{2}\\ \\ \\ 2y\\big)"},
 {"tipo": "derivata", "espr": "y**2-x**3+3*x-l", "rispetto": ["y"], "vale": "2*y", "dove": "f4-02", "appare": "\\big(3-3x^{2}\\ \\ \\ 2y\\big)"},
 {"tipo": "uguale", "sinistra": "0**2-1**3+3*1-l", "vale": "2-l", "dove": "f4-02", "appare": "f_\\lambda(1,0)=2-\\lambda"},
 {"tipo": "uguale", "sinistra": "0**2-(-1)**3+3*(-1)-l", "vale": "-2-l", "dove": "f4-02", "appare": "f_\\lambda(-1,0)=-2-\\lambda"},
 {"tipo": "uguale", "sinistra": "x**3-3*x+2", "vale": "(x-1)**2*(x+2)", "dove": "f4-02", "appare": "x^{3}-3x+2=(x-1)^{2}(x+2)"},
 {"tipo": "uguale", "sinistra": "x**3-3*x-2", "vale": "(x+1)**2*(x-2)", "dove": "f4-02", "appare": "x^{3}-3x-2=(x+1)^{2}(x-2)"},
 {"tipo": "uguale", "sinistra": "sqrt(1+2)", "vale": "sqrt(3)", "dove": "f4-02", "appare": "pendenze $\\pm\\sqrt3$"},
 {"tipo": "uguale", "sinistra": "(t**3-3*t)**2-((t**2-2)**3-3*(t**2-2)+2)", "vale": "0", "dove": "f4-02", "appare": "\\gamma(t)=\\big(t^{2}-2,\\ t^{3}-3t\\big)"},
 {"tipo": "derivata", "espr": "t**2-2", "rispetto": ["t"], "vale": "2*t", "dove": "f4-02", "appare": "\\gamma'(t)=(2t,\\ 3t^{2}-3)"},
 {"tipo": "derivata", "espr": "t**3-3*t", "rispetto": ["t"], "vale": "3*t**2-3", "dove": "f4-02", "appare": "\\gamma'(t)=(2t,\\ 3t^{2}-3)"},
 {"tipo": "uguale", "sinistra": "sqrt(3)**2-2", "vale": "1", "dove": "f4-02", "appare": "\\gamma(\\sqrt3)=\\gamma(-\\sqrt3)=(1,0)"},
 {"tipo": "uguale", "sinistra": "sqrt(3)**3-3*sqrt(3)", "vale": "0", "dove": "f4-02", "appare": "\\gamma(\\sqrt3)=\\gamma(-\\sqrt3)=(1,0)"},
 {"tipo": "uguale", "sinistra": "3*sqrt(3)**2-3", "vale": "6", "dove": "f4-02", "appare": "$(2\\sqrt3,6)$"},
 {"tipo": "uguale", "sinistra": "3*(-sqrt(3))**2-3", "vale": "6", "dove": "f4-02", "appare": "$(-2\\sqrt3,6)$"},
 {"tipo": "simbolico", "dove": "f4-02", "appare": "y^{2}=x^{3}-3x+\\lambda", "perche": "equazione che definisce le curve dell'esercizio, non un valore calcolato"},
 {"tipo": "simbolico", "dove": "f4-02", "appare": "y^{2}=x^{3}-3x+\\lambda\\}", "perche": "equazione che definisce l'insieme C_lambda, non un valore calcolato"},
 {"tipo": "simbolico", "dove": "f4-02", "appare": "=:g(x,y)", "perche": "definizione della funzione g, non un valore calcolato"},
 {"tipo": "simbolico", "dove": "f4-02", "appare": "g^{-1}(\\lambda)=C_\\lambda", "perche": "identita' fra insiemi per definizione: C_lambda e' {g = lambda}"},
 {"tipo": "uguale", "sinistra": "6/(2*sqrt(3))", "vale": "sqrt(3)", "dove": "f4-02", "appare": "di pendenza $\\pm\\sqrt3$"},
 {"tipo": "uguale", "sinistra": "discriminant(x**3-3*x+l, x)", "vale": "108-27*l**2", "dove": "f4-02", "appare": "\\Delta=108-27\\lambda^{2}"},
 {"tipo": "derivata", "espr": "l-(y**2-x**3+3*x)", "rispetto": ["x"], "vale": "3*x**2-3", "dove": "f4-02", "appare": "d h=\\big(3x^{2}-3\\ \\ \\ -2y\\ \\ \\ 1\\big)"},
 {"tipo": "derivata", "espr": "l-(y**2-x**3+3*x)", "rispetto": ["y"], "vale": "-2*y", "dove": "f4-02", "appare": "d h=\\big(3x^{2}-3\\ \\ \\ -2y\\ \\ \\ 1\\big)"},
 {"tipo": "derivata", "espr": "l-(y**2-x**3+3*x)", "rispetto": ["l"], "vale": "1", "dove": "f4-02", "appare": "\\partial h/\\partial\\lambda=1"},
 {"tipo": "uguale", "sinistra": "0**2-1**3+3*1", "vale": "2", "dove": "f4-02", "appare": "g(1,0)=2"},
 {"tipo": "uguale", "sinistra": "0**2-(-1)**3+3*(-1)", "vale": "-2", "dove": "f4-02", "appare": "g(-1,0)=-2"},
 {"tipo": "uguale", "sinistra": "cos(2*pi*(t+1))", "vale": "cos(2*pi*t)", "ipotesi": {"t": "real"}, "dove": "gd-01-c", "appare": "\\cos 2\\pi(t+1)=\\cos 2\\pi t"},
 {"tipo": "simbolico", "dove": "gd-01-2", "appare": "z^{2}=x^{2}+y^{2}", "perche": "e' l'equazione che DEFINISCE il cono doppio, cioe' l'insieme di cui l'esercizio chiede se sia una varieta'"},
 {"tipo": "uguale", "sinistra": "Abs(u)**2", "vale": "u**2", "ipotesi": {"u": "real"}, "dove": "gd-01-3", "appare": "|u|^{2}=u^{2}"},
 {"tipo": "uguale", "sinistra": "u/(u**2)", "vale": "1/u", "ipotesi": {"u": "nonzero"}, "dove": "gd-01-3", "appare": "\\dfrac{u}{|u|^{2}}"},
 {"tipo": "uguale", "sinistra": "sqrt(x**2)", "vale": "Abs(x)", "ipotesi": {"x": "real"}, "dove": "gd-01-1", "appare": "\\sqrt{x^{2}}=|x|"},
 {"tipo": "simbolico", "dove": "gd-02-1", "appare": "\\mathbb{T}^{2}=S^{1}\\times S^{1}", "perche": "definizione del toro come prodotto, non un conto"},
 {"tipo": "simbolico", "dove": "gd-02-1", "appare": "(\\varphi'\\times\\psi')\\circ(\\varphi\\times\\psi)^{-1}=(\\varphi'\\circ\\varphi^{-1})\\times(\\psi'\\circ\\psi^{-1})", "perche": "identita' fra composizioni di mappe (la transizione del prodotto e' il prodotto delle transizioni), vera per definizione di mappa prodotto"},
 {"tipo": "uguale", "sinistra": "(x**3)**Rational(1,3)", "vale": "x", "ipotesi": {"x": "positive"}, "nota": "l'inversa della carta cubica, controllata sul semiasse positivo", "dove": "gd-02-2", "appare": "\\mathrm{id}\\circ(x^{3})^{-1}=x^{1/3}"},
 {"tipo": "simbolico", "dove": "gd-02-c", "appare": "f\\circ\\chi^{-1}=(f\\circ\\varphi^{-1})\\circ(\\varphi\\circ\\chi^{-1})", "perche": "associativita' della composizione: inserire varphi^{-1} o varphi non cambia la mappa, e' un'identita' fra mappe"},
 {"tipo": "limite", "espr": "diff(x**Rational(1,3),x)", "var": "x", "a": "0", "vale": "oo", "ipotesi": {"x": "positive"}, "dove": "gd-02-2", "appare": "non è liscia nell'origine"},
 {"tipo": "uguale", "dove": "gd-02-3", "appare": "\\Big(\\frac{2u}{u^2+1}\\Big)^2+\\Big(\\frac{u^2-1}{u^2+1}\\Big)^2=1", "sinistra": "simplify((2*u/(u**2+1))**2 + ((u**2-1)/(u**2+1))**2)", "vale": "1"},
 {"tipo": "simbolico", "dove": "gd-02-3", "appare": "\\sigma(x^1,\\dots,x^{n+1})=(x^1,\\dots,x^n)/(1-x^{n+1})", "perche": "definizione della proiezione stereografica (Lee 1-7)"},
 {"tipo": "simbolico", "dove": "gd-02-3", "appare": "\\sigma^{-1}(u)=\\frac{\\big(2u,\\ |u|^2-1\\big)}{|u|^2+1}.", "perche": "formula di Lee 1-7(b); verificata nel caso n=1 dalle due asserzioni accanto"},
 {"tipo": "uguale", "dove": "gd-02-3", "appare": "1-x^{2}=\\dfrac{2}{u^2+1}", "sinistra": "simplify(1 - (u**2-1)/(u**2+1))", "vale": "2/(u**2+1)"},
 {"tipo": "uguale", "dove": "gd-02-3", "appare": "\\sigma(\\sigma^{-1}(u))=\\dfrac{2u}{u^2+1}\\cdot\\dfrac{u^2+1}{2}=u", "sinistra": "simplify((2*u/(u**2+1))/(1-(u**2-1)/(u**2+1)))", "vale": "u"},
 {"tipo": "uguale", "dove": "gd-02-3", "appare": "\\tilde\\sigma\\circ\\sigma^{-1}(u)=\\dfrac{2u/(u^2+1)}{1+(u^2-1)/(u^2+1)}=\\dfrac1u", "sinistra": "simplify((2*u/(u**2+1))/(1+(u**2-1)/(u**2+1)))", "vale": "1/u"},
 {"tipo": "uguale", "dove": "gd-02-3", "appare": "\\tfrac{3/5}{1+4/5}=\\tfrac13", "sinistra": "Rational(3,5)/(1+Rational(4,5))", "vale": "Rational(1,3)"},
 {"tipo": "uguale", "dove": "gd-02-3", "appare": "\\sigma(x)=\\tfrac{4/5}{1-3/5}=2", "sinistra": "Rational(4,5)/(1-Rational(3,5))", "vale": "2"},
 {"tipo": "simbolico", "dove": "gd-02-4", "appare": "e^{i\\theta(z)}=z", "perche": "definizione della funzione angolo"},
 {"tipo": "simbolico", "dove": "gd-03-1", "appare": "F(x,y,z)=\\left(\\sqrt{x^{2}+y^{2}}-R\\right)^{2}+z^{2}=r^{2}.", "perche": "definizione o notazione introdotta, non un conto"},
 {"tipo": "uguale", "sinistra": "3-1", "vale": "2", "dove": "gd-03-1", "appare": "\\dim=3-1=2."},
 {"tipo": "simbolico", "dove": "gd-03-2", "appare": "S=\\{(x,y)\\in\\mathbb{R}^{2}:y^{2}=x^{2}\\}", "perche": "equazione o condizione che definisce un insieme o un problema, non un valore calcolato"},
 {"tipo": "simbolico", "dove": "gd-03-2", "appare": "T=\\{(x,y):y^{3}=x^{3}\\}", "perche": "equazione o condizione che definisce un insieme o un problema, non un valore calcolato"},
 {"tipo": "uguale", "sinistra": "Matrix([diff(y**2-x**2,x),diff(y**2-x**2,y)])", "vale": "Matrix([-2*x,2*y])", "dove": "gd-03-2", "appare": "\\nabla F=(-2x,2y)"},
 {"tipo": "uguale", "sinistra": "Matrix([diff(y**3-x**3,x),diff(y**3-x**3,y)])", "vale": "Matrix([-3*x**2,3*y**2])", "dove": "gd-03-2", "appare": "\\nabla F=(-3x^{2},3y^{2})"},
 {"tipo": "simbolico", "dove": "gd-03-2", "appare": "y^{2}=x^{2}", "perche": "equazione o condizione che definisce un insieme o un problema, non un valore calcolato"},
 {"tipo": "simbolico", "dove": "gd-03-2", "appare": "y^{3}=x^{3}", "perche": "equazione o condizione che definisce un insieme o un problema, non un valore calcolato"},
 {"tipo": "simbolico", "dove": "gd-03-c", "appare": "\\mathbb{R}^{n}=V_0\\oplus W_0", "perche": "definizione o notazione introdotta, non un conto"},
 {"tipo": "simbolico", "dove": "gd-04-c", "appare": "(G\\circ F)^{-1}=F^{-1}\\circ G^{-1}", "perche": "inversa di una composizione: identita di gruppo, non un conto"},
 {"tipo": "limite", "espr": "(1/t)**3*exp(-1/t)", "var": "t", "a": "0", "vale": "0", "ipotesi": {"t": "positive"}, "nota": "con P(s)=s^3: l'esponenziale batte il polinomio", "dove": "gd-05-1", "appare": "\\lim_{t\\to0^{+}}P(1/t)\\,e^{-1/t}=0,"},
 {"tipo": "simbolico", "dove": "gd-05-2", "appare": "\\tilde f(p)=\\sum_\\alpha\\rho_\\alpha(p)\\,f(p)=f(p).", "perche": "passaggio di una dimostrazione svolta in prosa nel testo, non un valore numerico"},
 {"tipo": "simbolico", "dove": "f4-11a", "appare": "S^{2}=F^{-1}(1)", "perche": "equazione o condizione che definisce un insieme o un problema, non un valore calcolato"},
 {"tipo": "simbolico", "dove": "f4-11a", "appare": "|\\gamma(t)|^{2}=1", "perche": "equazione o condizione che definisce un insieme o un problema, non un valore calcolato"},
 {"tipo": "uguale", "sinistra": "expand(Matrix([[1+t*a,t*b],[t*c,1+t*d]]).det()-1-t*(a+d))", "vale": "t**2*(a*d-b*c)", "nota": "il resto e' O(t^2): caso 2x2", "dove": "f4-11b", "appare": "\\det(I+tH)=1+t\\,\\mathrm{tr}(H)+O(t^{2}),"},
 {"tipo": "simbolico", "dove": "f4-11b", "appare": "\\dot\\gamma^{T}\\gamma+\\gamma^{T}\\dot\\gamma=0", "perche": "passaggio di una dimostrazione svolta in prosa nel testo, non un valore numerico"},
 {"tipo": "uguale", "sinistra": "Rational(2,3)**2+Rational(1,3)**2+Rational(2,3)**2", "vale": "1", "dove": "f4-11a", "appare": "\\tfrac49+\\tfrac19+\\tfrac49=1"},
 {"tipo": "uguale", "sinistra": "Matrix([Rational(2,3),Rational(1,3),Rational(2,3)]).dot(Matrix([1,0,-1]))", "vale": "0", "dove": "f4-11a", "appare": "\\langle p,v\\rangle=\\tfrac23-\\tfrac23=0"},
 {"tipo": "uguale", "sinistra": "simplify((Rational(2,3)*cos(t)+sin(t)/sqrt(2))**2+(Rational(1,3)*cos(t))**2+(Rational(2,3)*cos(t)-sin(t)/sqrt(2))**2)", "vale": "1", "ipotesi": {"t": "real"}, "nota": "gamma(t) = p cos t + u sin t con u = (1,0,-1)/sqrt(2)", "dove": "f4-11a", "appare": "|\\gamma(t)|^{2}=\\cos^{2}t+\\sin^{2}t=1"},
 {"tipo": "uguale", "sinistra": "diff(Matrix([Rational(2,3)*cos(t)+sin(t)/sqrt(2), Rational(1,3)*cos(t), Rational(2,3)*cos(t)-sin(t)/sqrt(2)]),t).subs(t,0)", "vale": "Matrix([1,0,-1])/sqrt(2)", "dove": "f4-11a", "appare": "\\gamma'(0)=u"},
 {"tipo": "simbolico", "dove": "f4-11a", "appare": "\\gamma(t)=p\\cos t+u\\sin t", "perche": "definizione del cerchio massimo; che stia sulla sfera e la sua velocita' sono verificati a parte"},
 {"tipo": "simbolico", "dove": "f4-11a", "appare": "d_pF\\circ d_p\\iota=0", "perche": "differenziale di una mappa costante (F o iota), per la regola della catena: un passaggio di dimostrazione"},
 {"tipo": "uguale", "sinistra": "Matrix([[2*Rational(2,3), 2*Rational(1,3), 2*Rational(2,3)]]).rank()", "vale": "1", "nota": "la matrice di v -> 2<p,v> ha rango 1, quindi il nucleo ha dimensione 3-1=2", "dove": "f4-11a", "appare": "ha dimensione $3-1=2$"},
 {"tipo": "uguale", "sinistra": "2-1", "vale": "1", "dove": "gd-06-3", "appare": "2-1=1"},
 {"tipo": "simbolico", "dove": "gd-07-1", "appare": "\\dim S^{1}=1", "perche": "definizione o notazione introdotta, non un conto"},
 {"tipo": "uguale", "sinistra": "1+1", "vale": "2", "dove": "gd-07-1", "appare": "1+1=2"},
 {"tipo": "uguale", "sinistra": "1-2+1", "vale": "0", "dove": "gd-07-2", "appare": "1-2+1=0"},
 {"tipo": "simbolico", "dove": "gd-07-c", "appare": "\\pi^{-1}(p)=T_{M,p}", "perche": "definizione o notazione introdotta, non un conto"},
 {"tipo": "simbolico", "dove": "gd-08b-1", "appare": "|\\alpha|^{2}+|\\beta|^{2}=1,", "perche": "equazione o condizione che definisce un insieme o un problema, non un valore calcolato"},
 {"tipo": "uguale", "sinistra": "8-4", "vale": "4", "dove": "gd-08b-1", "appare": "8-4=4"},
 {"tipo": "simbolico", "dove": "gd-08b-1", "appare": "H^{*}+H=0", "perche": "definizione o notazione introdotta, non un conto"},
 {"tipo": "uguale", "sinistra": "Matrix([diff(x**2+y**2-z**2,x),diff(x**2+y**2-z**2,y),diff(x**2+y**2-z**2,z)])", "vale": "Matrix([2*x,2*y,-2*z])", "dove": "gd-08-2", "appare": "\\nabla F=(2x,2y,-2z)"},
 {"tipo": "uguale", "sinistra": "3-1", "vale": "2", "dove": "gd-08-2", "appare": "3-1=2"},
 {"tipo": "simbolico", "dove": "gd-08-2", "appare": "x^{2}+y^{2}=c+k^{2}", "perche": "equazione o condizione che definisce un insieme o un problema, non un valore calcolato"},
 {"tipo": "simbolico", "dove": "gd-08-c", "appare": "\\{y^{3}=x^{3}\\}", "perche": "equazione o condizione che definisce un insieme o un problema, non un valore calcolato"},
 {"tipo": "uguale", "sinistra": "2*2+1", "vale": "5", "dove": "gd-09-2", "appare": "N=2n+1=5"},
 {"tipo": "derivata", "espr": "x**3-3*x", "rispetto": ["x"], "vale": "3*x**2-3", "dove": "gd-10-1", "appare": "3x^{2}-3"},
 {"tipo": "uguale", "sinistra": "1**3-3*1", "vale": "-2", "dove": "gd-10-1", "appare": "f(1)=-2"},
 {"tipo": "uguale", "sinistra": "1*3*y**2-0*0", "vale": "3*y**2", "ipotesi": {"y": "positive"}, "dove": "gd-10-1", "appare": "3y^{2}"},
 {"tipo": "uguale", "sinistra": "(2**(-j))**2", "vale": "4**(-j)", "ipotesi": {"j": "positive"}, "dove": "gd-10-3", "appare": "4^{-j}"},
 {"tipo": "simbolico", "dove": "gd-10-1", "appare": "(x,y^{1/3})", "perche": "e' l'espressione dell'inversa di H, che si legge invertendo componente per componente: non un valore calcolato ma la mappa stessa, esibita per mostrare che non e' liscia in y=0"},
 {"tipo": "uguale", "sinistra": "K*(L*delta/K)*(C*(delta/K)**2)", "vale": "L*C*delta**3/K**2", "ipotesi": {"K": "positive", "L": "positive", "C": "positive", "delta": "positive"}, "dove": "gd-10-2", "appare": "LC\\delta^{3}/K^{2}"},
 {"tipo": "uguale", "sinistra": "K*(L*delta/K)**2", "vale": "L**2*delta**2/K", "ipotesi": {"K": "positive", "L": "positive", "C": "positive", "delta": "positive"}, "dove": "gd-10-2", "appare": "K\\cdot(L\\delta/K)^{2}=L^{2}\\delta^{2}/K"},
 {"tipo": "uguale", "sinistra": "(L*delta/K)**2*(C*(delta/K)**2)", "vale": "L**2*C*delta**4/K**4", "ipotesi": {"K": "positive", "L": "positive", "C": "positive", "delta": "positive"}, "dove": "gd-10-2", "appare": "L^{2}C\\delta^{4}/K^{4}"},
 {"tipo": "uguale", "sinistra": "K**2*(L**2*C*delta**4/K**4)", "vale": "L**2*C*delta**4/K**2", "ipotesi": {"K": "positive", "L": "positive", "C": "positive", "delta": "positive"}, "dove": "gd-10-2", "appare": "L^{2}C\\delta^{4}/K^{2}"},
 {"tipo": "uguale", "sinistra": "K**m*(L*delta/K)**m*(C*delta**2/K**2)**(n-m)", "vale": "L**m*delta**m*(C*delta**2/K**2)**(n-m)", "ipotesi": {"K": "positive", "L": "positive", "C": "positive", "delta": "positive", "m": "positive", "n": "positive"}, "dove": "gd-10-2", "appare": "=L^{m}\\delta^{m}\\,(C\\delta^{2}/K^{2})^{n-m}"},
 {"tipo": "uguale", "sinistra": "3-2", "vale": "1", "dove": "gd-10-2", "appare": "$n-m=1$"},
 {"tipo": "uguale", "sinistra": "Max(1, 2-1+1)", "vale": "2", "nota": "m=2, n=1", "dove": "gd-10-3", "appare": "k\\ge\\max(1,m-n+1)=2"},
 {"tipo": "uguale", "sinistra": "2*(1/sqrt(2))*(1/sqrt(2))", "vale": "1", "dove": "gd-11-1", "appare": "2\\cdot\\tfrac1{\\sqrt2}\\cdot\\tfrac1{\\sqrt2}=1"},
 {"tipo": "uguale", "sinistra": "(1/sqrt(2))**2-(1/sqrt(2))**2", "vale": "0", "dove": "gd-11-1", "appare": "\\tfrac12-\\tfrac12=0"},
 {"tipo": "uguale", "sinistra": "2*cos(th/2)*sin(th/2)", "vale": "sin(th)", "ipotesi": {"th": "real"}, "dove": "gd-11-2", "appare": "\\sin\\theta"},
 {"tipo": "uguale", "sinistra": "cos(th/2)**2-sin(th/2)**2", "vale": "cos(th)", "ipotesi": {"th": "real"}, "dove": "gd-11-2", "appare": "\\cos\\theta"},
 {"tipo": "uguale", "sinistra": "x*diff(y*diff(f(x,y),y),x)-y*diff(x*diff(f(x,y),x),y)", "vale": "0", "ipotesi": {"x": "real", "y": "real", "f": "funzione"}, "dove": "gd-12-1", "appare": "si annulla identicamente"},
 {"tipo": "uguale", "sinistra": "diff(x**2*diff(f(x,y),y),x)-x**2*diff(diff(f(x,y),x),y)", "vale": "2*x*diff(f(x,y),y)", "ipotesi": {"x": "real", "y": "real", "f": "funzione"}, "dove": "gd-12-2", "appare": "2x\\frac{\\partial}{\\partial y}"},
 {"tipo": "uguale", "sinistra": "(y*diff(z*diff(f(x,y,z),x)-x*diff(f(x,y,z),z),z)-z*diff(z*diff(f(x,y,z),x)-x*diff(f(x,y,z),z),y))-(z*diff(y*diff(f(x,y,z),z)-z*diff(f(x,y,z),y),x)-x*diff(y*diff(f(x,y,z),z)-z*diff(f(x,y,z),y),z))", "vale": "y*diff(f(x,y,z),x)-x*diff(f(x,y,z),y)", "ipotesi": {"x": "real", "y": "real", "z": "real", "f": "funzione"}, "dove": "gd-12-3", "appare": "y\\frac{\\partial}{\\partial x}-x\\frac{\\partial}{\\partial y}"},
 {"tipo": "derivata", "espr": "tan(t)", "rispetto": ["t"], "vale": "1+tan(t)**2", "ipotesi": {"t": "real"}, "dove": "gd-13-1", "appare": "1+\\tan^{2}t"},
 {"tipo": "integrale", "espr": "1/(1+x**2)", "var": "x", "da": "-oo", "a": "oo", "vale": "pi", "ipotesi": {"x": "real"}, "dove": "gd-13-1", "appare": "\\int_{-\\infty}^{\\infty}\\frac{dx}{1+x^{2}}=\\pi"},
 {"tipo": "derivata", "espr": "x0*exp(t)", "rispetto": ["t"], "vale": "x0*exp(t)", "ipotesi": {"t": "real", "x0": "positive"}, "dove": "gd-13-3", "appare": "x_0e^{t}"},
 {"tipo": "uguale", "sinistra": "Matrix([[0,-1],[1,0]]).exp()[0,0]", "vale": "cos(1)", "dove": "gd-14-1", "appare": "\\cos1"},
 {"tipo": "uguale", "sinistra": "(exp(t*Matrix([[0,-1],[1,0]]))*exp(s*Matrix([[0,-1],[1,0]])))[0,0]", "vale": "cos(s+t)", "ipotesi": {"t": "real", "s": "real"}, "dove": "gd-14-1", "appare": "\\cos(s+t)"},
 {"tipo": "simbolico", "dove": "gd-14-1", "appare": "e^{(s+t)J}", "perche": "e' l'identita' che il testo dell'esercizio chiede di CONTROLLARE, non un risultato gia' ottenuto: il controllo vero e' l'asserzione sull'entrata del prodotto, che vale cos(s+t)"},
 {"tipo": "uguale", "sinistra": "Matrix([[0,-1],[1,0]]).trace()", "vale": "0", "dove": "gd-14-1", "appare": "traccia nulla"},
 {"tipo": "uguale", "sinistra": "(4-1)*4/2", "vale": "6", "dove": "gd-14-2", "appare": "dimensione $6$"},
 {"tipo": "uguale", "sinistra": "exp(-2)*exp(2)", "vale": "1", "dove": "gd-15-1", "appare": "\\Phi_{-t}\\circ\\Phi_t"},
 {"tipo": "uguale", "sinistra": "diff(x0*exp(t),t).subs(t,0)", "vale": "x0", "ipotesi": {"x0": "positive", "t": "real"}, "dove": "gd-15-1", "appare": "il generatore e $x\\,\\partial_x$"},
 {"tipo": "uguale", "sinistra": "(exp(t*Matrix([[1,0],[0,2]])))[1,1]", "vale": "exp(2*t)", "ipotesi": {"t": "real"}, "dove": "gd-15-2", "appare": "e^{2t}"},
 {"tipo": "uguale", "sinistra": "diff(g(x*exp(-t)),t)+x*diff(g(x*exp(-t)),x)", "vale": "0", "ipotesi": {"x": "real", "t": "real", "g": "funzione"}, "dove": "gd-16-1", "appare": "g(xe^{-t})"},
 {"tipo": "uguale", "sinistra": "-1/(-1)", "vale": "1", "dove": "gd-16-2", "appare": "-1/(-1)"},
 {"tipo": "uguale", "sinistra": "1+2-3", "vale": "0", "dove": "gd-17-1", "appare": "1+2-3"},
 {"tipo": "uguale", "sinistra": "1+1-4", "vale": "-2", "dove": "gd-17-1", "appare": "1+1-4"},
 {"tipo": "uguale", "sinistra": "2+2-4", "vale": "0", "dove": "gd-17-1", "appare": "2+2-4"},
 {"tipo": "uguale", "sinistra": "4**j*4**(-j)", "vale": "1", "ipotesi": {"j": "integer"}, "dove": "gd-10-3", "appare": "4^{j}\\cdot4^{-j}=1"},
 {"tipo": "simbolico", "dove": "gd-16-2", "appare": "\\partial_t f+f\\,\\partial_x f=0", "perche": "lequazione di Burgers data dal testo, non un valore calcolato"},
 {"tipo": "simbolico", "dove": "gd-16-3", "appare": "\\partial_t f+u\\,\\partial_x f=0", "perche": "lequazione del trasporto data dal testo, non un valore calcolato"},
 {"tipo": "derivata", "espr": "x0+f0(x0)*t", "rispetto": ["x0"], "vale": "1+t*Derivative(f0(x0),x0)", "dove": "gd-16-2", "appare": "\\partial x/\\partial x_0=1+f_0'(x_0)\\,t"},
 {"tipo": "uguale", "sinistra": "sin(2*(pi-s))", "vale": "-sin(2*s)", "ipotesi": {"s": "real"}, "dove": "f4-06", "appare": "per $s\\gt0$ è $\\beta(\\pi-s)$"},
 {"tipo": "uguale", "sinistra": "sin(pi-s)", "vale": "sin(s)", "ipotesi": {"s": "real"}, "dove": "f4-06", "appare": "per $s\\gt0$ è $\\beta(\\pi-s)$"},
 {"tipo": "uguale", "sinistra": "sin(2*(-pi-s))", "vale": "-sin(2*s)", "ipotesi": {"s": "real"}, "dove": "f4-06", "appare": "per $s\\lt0$ è $\\beta(-\\pi-s)$"},
 {"tipo": "uguale", "sinistra": "sin(-pi-s)", "vale": "sin(s)", "ipotesi": {"s": "real"}, "dove": "f4-06", "appare": "per $s\\lt0$ è $\\beta(-\\pi-s)$"},
 {"tipo": "simbolico", "dove": "f4-06", "appare": "F^{-1}(S\\cap W)=F^{-1}(W),", "perche": "identita' fra insiemi, vera perche' F(Y) e' contenuto in S"},
 {"tipo": "simbolico", "dove": "f4-06", "appare": "\\psi_S\\circ F|_U=\\pi\\circ\\big(\\psi\\circ F|_U\\big).", "perche": "la carta psi_S e' per definizione pi composta con psi ristretta: e' associativita' della composizione"},
 {"tipo": "simbolico", "dove": "f4-06", "appare": "\\psi(S\\cap V)=\\psi(V)\\cap\\big(\\mathbb{R}^{k}\\times\\{0\\}\\big).", "perche": "definizione di carta adattata (Lemma 3.1 delle note), non un conto"},
 {"tipo": "uguale", "sinistra": "(Matrix([[p1,p2],[p3,p4]])*Matrix([[q1,q2],[q3,q4]])).det()", "vale": "(p1*p4-p2*p3)*(q1*q4-q2*q3)", "nota": "la moltiplicativita' del determinante, nel caso 2x2", "dove": "f4-07", "appare": "\\det(AB)=\\det A\\det B=1"},
 {"tipo": "uguale", "sinistra": "Matrix([[a,b],[c,d]])*Matrix([[a,b],[c,d]]).adjugate()", "vale": "(a*d-b*c)*eye(2)", "nota": "caso 2x2", "dove": "f4-07", "appare": "A\\operatorname{adj}(A)=\\det(A)\\,\\mathrm{Id}"},
 {"tipo": "uguale", "sinistra": "diff((Matrix([[a,b],[c,d]])+t*Matrix([[h1,h2],[h3,h4]])).T*(Matrix([[a,b],[c,d]])+t*Matrix([[h1,h2],[h3,h4]])),t).subs(t,0)", "vale": "Matrix([[a,b],[c,d]]).T*Matrix([[h1,h2],[h3,h4]])+Matrix([[h1,h2],[h3,h4]]).T*Matrix([[a,b],[c,d]])", "nota": "caso 2x2", "dove": "f4-07", "appare": "(A+tH)^{T}(A+tH)=A^{T}H+H^{T}A"},
 {"tipo": "uguale", "sinistra": "simplify(Matrix([[cos(u),-sin(u)],[sin(u),cos(u)]]).T*(Matrix([[cos(u),-sin(u)],[sin(u),cos(u)]])*Matrix([[x,y],[y,z]])/2)+(Matrix([[cos(u),-sin(u)],[sin(u),cos(u)]])*Matrix([[x,y],[y,z]])/2).T*Matrix([[cos(u),-sin(u)],[sin(u),cos(u)]]))", "vale": "Matrix([[x,y],[y,z]])", "ipotesi": {"u": "real"}, "nota": "A rotazione 2x2 generica, S simmetrica generica: H = AS/2 e' una preimmagine", "dove": "f4-07", "appare": "=\\tfrac12S+\\tfrac12S=S"},
 {"tipo": "uguale", "sinistra": "n**2-n*(n+1)/2", "vale": "n*(n-1)/2", "ipotesi": {"n": "integer"}, "dove": "f4-07", "appare": "n^{2}-\\frac{n(n+1)}{2}=\\frac{n(n-1)}{2}"},
 {"tipo": "uguale", "sinistra": "(Matrix([[a,b],[c,d]]).T*Matrix([[a,b],[c,d]])).trace()", "vale": "a**2+b**2+c**2+d**2", "nota": "caso 2x2", "dove": "f4-07", "appare": "\\sum_{i,j}a_{ij}^{2}=\\operatorname{tr}(A^{T}A)"},
 {"tipo": "uguale", "sinistra": "eye(3).trace()", "vale": "3", "nota": "caso n=3", "dove": "f4-07", "appare": "=\\operatorname{tr}(\\mathrm{Id})=n"},
 {"tipo": "uguale", "sinistra": "Matrix([[t,0],[0,1/t]]).det()", "vale": "1", "nota": "caso n=2", "dove": "f4-07", "appare": "\\mathrm{diag}(t,1/t,1,\\dots,1)"},
 {"tipo": "simbolico", "dove": "f4-07", "appare": "(AB)^{T}AB=B^{T}A^{T}AB=B^{T}B=\\mathrm{Id}", "perche": "trasposta del prodotto e A^T A = Id, B^T B = Id: passaggio algebrico"},
 {"tipo": "uguale", "sinistra": "(Matrix([[a,b],[c,d]]).T*Matrix([[a,b],[c,d]])).det()", "vale": "(a*d-b*c)**2", "nota": "caso 2x2", "dove": "f4-07", "appare": "\\det(A)^{2}=\\det(A^{T}A)=1"},
 {"tipo": "uguale", "sinistra": "3*2/2", "vale": "3", "dove": "f4-07", "appare": "\\dim SO(3)=3\\cdot2/2=3"},
 {"tipo": "uguale", "sinistra": "Matrix([[-1,0],[0,1]]).det()", "vale": "-1", "dove": "f4-07", "appare": "$\\mathrm{diag}(-1,1,\\dots,1)$ è ortogonale con determinante $-1$"},
 {"tipo": "simbolico", "dove": "f4-11a", "appare": "T_{S^n,p}=p^{\\perp}", "perche": "e' il risultato del conto svolto per n=2 nella scheda, che non dipende da n"},
 {"tipo": "uguale", "sinistra": "diff(Matrix([[1+t*h11,t*h12,t*h13],[t*h21,1+t*h22,t*h23],[t*h31,t*h32,1+t*h33]]).det(),t).subs(t,0)", "vale": "h11+h22+h33", "nota": "caso 3x3", "dove": "f4-11b", "appare": "d_I(\\det)(H)=\\mathrm{tr}(H)."},
 {"tipo": "uguale", "sinistra": "3*(3-1)/2", "vale": "3", "dove": "f4-11b", "appare": "Per $n=3$ sono tre parametri"},
 {"tipo": "uguale", "sinistra": "(Matrix([[a,b],[c,d]]).T*Matrix([[0,1],[-1,0]])*Matrix([[a,b],[c,d]])).T", "vale": "-(Matrix([[a,b],[c,d]]).T*Matrix([[0,1],[-1,0]])*Matrix([[a,b],[c,d]]))", "nota": "caso n=1", "dove": "gd-08b-2", "appare": "(X^{T}\\Omega_{2n}X)^{T}=X^{T}\\Omega_{2n}^{T}X=-X^{T}\\Omega_{2n}X:"},
 {"tipo": "uguale", "sinistra": "2*n*(2*n-1)/2", "vale": "n*(2*n-1)", "ipotesi": {"n": "integer"}, "dove": "gd-08b-2", "appare": "\\frac{2n(2n-1)}{2}=n(2n-1)"},
 {"tipo": "uguale", "sinistra": "simplify((Matrix([[a,b],[c,(1+b*c)/a]])*Matrix([[0,1],[-1,0]])*Matrix([[m1,m2],[m3,m4]])).T*Matrix([[0,1],[-1,0]])*Matrix([[a,b],[c,(1+b*c)/a]])+Matrix([[a,b],[c,(1+b*c)/a]]).T*Matrix([[0,1],[-1,0]])*(Matrix([[a,b],[c,(1+b*c)/a]])*Matrix([[0,1],[-1,0]])*Matrix([[m1,m2],[m3,m4]])))", "vale": "Matrix([[m1,m2],[m3,m4]]).T-Matrix([[m1,m2],[m3,m4]])", "ipotesi": {"a": "nonzero"}, "nota": "caso n=1, X generica con det X = 1", "dove": "gd-08b-2", "appare": "d_XF(X\\Omega_{2n}M)=M^{T}\\Omega_{2n}^{T}\\Omega_{2n}+\\Omega_{2n}\\Omega_{2n}M=M^{T}-M"},
 {"tipo": "uguale", "sinistra": "(-Matrix([[0,y],[-y,0]])/2).T-(-Matrix([[0,y],[-y,0]])/2)", "vale": "Matrix([[0,y],[-y,0]])", "nota": "caso n=1", "dove": "gd-08b-2", "appare": "M^{T}-M=\\tfrac12Y+\\tfrac12Y=Y"},
 {"tipo": "uguale", "sinistra": "4*n**2-n*(2*n-1)", "vale": "n*(2*n+1)", "ipotesi": {"n": "integer"}, "dove": "gd-08b-2", "appare": "\\dim Sp(2n)=4n^{2}-n(2n-1)=n(2n+1)"},
 {"tipo": "uguale", "sinistra": "Matrix([[a,b],[c,d]]).T*Matrix([[0,1],[-1,0]])*Matrix([[a,b],[c,d]])", "vale": "(a*d-b*c)*Matrix([[0,1],[-1,0]])", "dove": "gd-08b-2", "appare": "X^{T}\\Omega_{2}X=\\det(X)\\,\\Omega_{2}"},
 {"tipo": "uguale", "sinistra": "4-1", "vale": "3", "dove": "gd-08b-2", "appare": "che ha dimensione $4-1=3$"},
 {"tipo": "uguale", "sinistra": "1*3", "vale": "3", "dove": "gd-08b-2", "appare": "La formula dà $1\\cdot3=3$"},
 {"tipo": "uguale", "sinistra": "n+2*(n*(n-1)/2)", "vale": "n**2", "ipotesi": {"n": "integer"}, "dove": "gd-08b-2", "appare": "n+2\\cdot\\frac{n(n-1)}{2}=n^{2}"},
 {"tipo": "uguale", "sinistra": "2*n**2-n**2", "vale": "n**2", "ipotesi": {"n": "integer"}, "dove": "gd-08b-2", "appare": "\\dim U(n)=2n^{2}-n^{2}=n^{2}"},
 {"tipo": "uguale", "sinistra": "1*(2+1)", "vale": "3", "dove": "gd-08b-2", "appare": "$3=1\\cdot(2+1)$"},
 {"tipo": "uguale", "sinistra": "n*(n-1)/2 - k*(k-1)/2 - (n-k)*(n-k-1)/2", "vale": "k*(n-k)", "ipotesi": {"n": "integer", "k": "integer"}, "dove": "gd-08b-3", "appare": "\\tfrac{n(n-1)}2-\\tfrac{k(k-1)}2-\\tfrac{(n-k)(n-k-1)}2=k(n-k)"},
 {"tipo": "simbolico", "dove": "gd-08b-3", "appare": "\\psi_Q(A)=(\\iota+A)(P_0)", "perche": "definizione della carta invariante della Grassmanniana, non un conto"},
 {"tipo": "uguale", "sinistra": "Matrix([[a,b],[c,d]])*Matrix([[1,0],[0,-1]])", "vale": "Matrix([[a,-b],[c,-d]])", "dove": "es-2406", "appare": "\\begin{pmatrix}a&-b\\\\c&-d\\end{pmatrix}=AD"},
 {"tipo": "uguale", "sinistra": "(Matrix([[a,b],[c,d]]).adjugate()*Matrix([[a,b],[c,d]])*Matrix([[1,0],[0,-1]])).trace()", "vale": "0", "dove": "es-2406", "appare": "\\det(A)\\operatorname{tr}D=0"},
 {"tipo": "uguale", "sinistra": "Matrix([[a,b],[c,d]])*Matrix([[0,1],[0,0]])", "vale": "Matrix([[0,a],[0,c]])", "dove": "es-2406", "appare": "$Y_A=AN$"},
 {"tipo": "uguale", "sinistra": "(Matrix([[a,b],[c,d]]).adjugate()*Matrix([[a,b],[c,d]])*Matrix([[0,1],[0,0]])).trace()", "vale": "0", "dove": "es-2406", "appare": "\\det(A)\\operatorname{tr}N=0"},
 {"tipo": "uguale", "sinistra": "diff(Matrix([[a+t*h1,b+t*h2],[c+t*h3,d+t*h4]]).det(),t).subs(t,0)", "vale": "(Matrix([[a,b],[c,d]]).adjugate()*Matrix([[h1,h2],[h3,h4]])).trace()", "dove": "es-2406", "appare": "d(\\det)_A(H)=\\operatorname{tr}\\big(\\operatorname{adj}(A)\\,H\\big)"},
 {"tipo": "uguale", "sinistra": "(Matrix([[a,b],[c,d]]).adjugate()*Matrix([[a,b],[c,d]])*Matrix([[p1,p2],[p3,-p1]])).trace()", "vale": "0", "nota": "B generica a traccia nulla", "dove": "es-2406", "appare": "\\operatorname{tr}(\\operatorname{adj}(A)AB)=\\det(A)\\operatorname{tr}B=0"},
 {"tipo": "uguale", "sinistra": "diff(Matrix([[a+t*h1,b+t*h2],[c+t*h3,d+t*h4]]).det(),t).subs(t,0)", "vale": "d*h1-c*h2-b*h3+a*h4", "dove": "es-2601", "appare": "d(\\det)_A(H)=dh_1-ch_2-bh_3+ah_4"},
 {"tipo": "uguale", "sinistra": "Matrix([[a,b],[c,d]]).adjugate()", "vale": "Matrix([[d,-b],[-c,a]])", "dove": "es-2601", "appare": "\\operatorname{adj}(A)=\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}"},
 {"tipo": "uguale", "sinistra": "(Matrix([[a,b],[c,d]]).adjugate()*Matrix([[0,-b],[0,-d]])).trace()", "vale": "b*c-a*d", "dove": "es-2601", "appare": "\\operatorname{tr}\\big(\\operatorname{adj}(A)\\,X_A\\big)=bc-ad"},
 {"tipo": "uguale", "sinistra": "(Matrix([[a,b],[c,d]]).adjugate()*Matrix([[-a,0],[-c,0]])).trace()", "vale": "b*c-a*d", "dove": "es-2601", "appare": "\\operatorname{tr}\\big(\\operatorname{adj}(A)\\,Y_A\\big)=bc-ad"},
 {"tipo": "uguale", "sinistra": "Matrix([[0,-b],[0,-d]])+Matrix([[-a,0],[-c,0]])", "vale": "-Matrix([[a,b],[c,d]])", "dove": "es-2601", "appare": "X_A+Y_A=-A"},
 {"tipo": "uguale", "sinistra": "Matrix([[a,b],[c,b*c/a]]).det()", "vale": "0", "ipotesi": {"a": "nonzero"}, "dove": "es-2601", "appare": "una matrice di rango $1$ ha $d=bc/a$"},
 {"tipo": "uguale", "sinistra": "Matrix([[a,b],[c,d]])*Matrix([[0,0],[0,-1]])", "vale": "Matrix([[0,-b],[0,-d]])", "dove": "es-2601", "appare": "$X_A=A\\cdot\\mathrm{diag}(0,-1)$"},
 {"tipo": "uguale", "sinistra": "Matrix([[a,b],[c,d]])*Matrix([[-1,0],[0,0]])", "vale": "Matrix([[-a,0],[-c,0]])", "dove": "es-2601", "appare": "$Y_A=A\\cdot\\mathrm{diag}(-1,0)$"},
 {"tipo": "uguale", "sinistra": "(Matrix([[a,b],[c,d]]).adjugate()*Matrix([[0,-b],[0,-d]])).trace()", "vale": "-Matrix([[a,b],[c,d]]).det()", "dove": "es-2601", "appare": "\\operatorname{tr}(\\operatorname{adj}(A)X_A)=\\operatorname{tr}(\\operatorname{adj}(A)Y_A)=-\\det A=0"},
 {"tipo": "uguale", "sinistra": "diff((Matrix([[a,b],[c,d]])+t*Matrix([[h1,h2],[h3,h4]])).T*Matrix([[1,0],[0,-1]])*(Matrix([[a,b],[c,d]])+t*Matrix([[h1,h2],[h3,h4]])),t).subs(t,0)", "vale": "Matrix([[h1,h2],[h3,h4]]).T*Matrix([[1,0],[0,-1]])*Matrix([[a,b],[c,d]])+Matrix([[a,b],[c,d]]).T*Matrix([[1,0],[0,-1]])*Matrix([[h1,h2],[h3,h4]])", "dove": "es-1507", "appare": "d_AF(H)=H^{T}I_{1,1}A+A^{T}I_{1,1}H."},
 {"tipo": "uguale", "sinistra": "Matrix([[c,d],[a,b]]).T*Matrix([[1,0],[0,-1]])*Matrix([[a,b],[c,d]])", "vale": "Matrix([[0,b*c-a*d],[a*d-b*c,0]])", "dove": "es-1507", "appare": "X_A^{T}I_{1,1}A=\\begin{pmatrix}0&bc-ad\\\\ad-bc&0\\end{pmatrix}"},
 {"tipo": "uguale", "sinistra": "Matrix([[a,b],[c,d]]).T*Matrix([[1,0],[0,-1]])*Matrix([[c,d],[a,b]])", "vale": "Matrix([[0,a*d-b*c],[b*c-a*d,0]])", "dove": "es-1507", "appare": "A^{T}I_{1,1}X_A=\\begin{pmatrix}0&ad-bc\\\\bc-ad&0\\end{pmatrix}"},
 {"tipo": "uguale", "sinistra": "Matrix([[c,d],[a,b]]).T*Matrix([[1,0],[0,-1]])*Matrix([[a,b],[c,d]])+Matrix([[a,b],[c,d]]).T*Matrix([[1,0],[0,-1]])*Matrix([[c,d],[a,b]])", "vale": "zeros(2,2)", "dove": "es-1507", "appare": "X_A^{T}I_{1,1}A+A^{T}I_{1,1}X_A=0"},
 {"tipo": "uguale", "sinistra": "Matrix([[0,1],[1,0]])*Matrix([[a,b],[c,d]])", "vale": "Matrix([[c,d],[a,b]])", "dove": "es-1507", "appare": "$X_A=KA$"},
 {"tipo": "uguale", "sinistra": "Matrix([[1,0],[0,-1]])*Matrix([[0,1],[1,0]])", "vale": "Matrix([[0,1],[-1,0]])", "dove": "es-1507", "appare": "I_{1,1}K=\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}"},
 {"tipo": "uguale", "sinistra": "a*Matrix([[c,d],[a,b]])", "vale": "Matrix([[a*c,a*d],[a**2,a*b]])", "dove": "es-1507", "appare": "$Y_A=a\\,X_A$"},
 {"tipo": "uguale", "sinistra": "a*Matrix([[c,d],[a,b]])", "vale": "Matrix([[a*c,a*d],[a**2,a*b]])", "dove": "es-1507", "appare": "e $Y_A=aX_A$ è tangente"},
 {"tipo": "uguale", "sinistra": "expand(Matrix([[x1,x2],[x3,x4],[x5,x6]]).T*(Matrix([[a1,a2],[a3,a4],[a5,a6]])-Matrix([[x1,x2],[x3,x4],[x5,x6]])*Matrix([[a1,a2],[a3,a4],[a5,a6]]).T*Matrix([[x1,x2],[x3,x4],[x5,x6]]))+(Matrix([[a1,a2],[a3,a4],[a5,a6]])-Matrix([[x1,x2],[x3,x4],[x5,x6]])*Matrix([[a1,a2],[a3,a4],[a5,a6]]).T*Matrix([[x1,x2],[x3,x4],[x5,x6]])).T*Matrix([[x1,x2],[x3,x4],[x5,x6]]))", "vale": "expand(Matrix([[x1,x2],[x3,x4],[x5,x6]]).T*Matrix([[a1,a2],[a3,a4],[a5,a6]])+Matrix([[a1,a2],[a3,a4],[a5,a6]]).T*Matrix([[x1,x2],[x3,x4],[x5,x6]])-(Matrix([[x1,x2],[x3,x4],[x5,x6]]).T*Matrix([[x1,x2],[x3,x4],[x5,x6]]))*(Matrix([[a1,a2],[a3,a4],[a5,a6]]).T*Matrix([[x1,x2],[x3,x4],[x5,x6]]))-(Matrix([[x1,x2],[x3,x4],[x5,x6]]).T*Matrix([[a1,a2],[a3,a4],[a5,a6]]))*(Matrix([[x1,x2],[x3,x4],[x5,x6]]).T*Matrix([[x1,x2],[x3,x4],[x5,x6]])))", "nota": "caso n=3, k=2 con matrici generiche", "dove": "es-1802", "appare": "X^{T}\\Xi_A+\\Xi_A^{T}X=X^{T}A+A^{T}X-(X^{T}X)(A^{T}X)-(X^{T}A)(X^{T}X),"},
 {"tipo": "uguale", "sinistra": "expand(2*(x1*a1+x2*a2+x3*a3)-2*(x1**2+x2**2+x3**2)*(a1*x1+a2*x2+a3*x3))", "vale": "expand(2*(1-x1**2-x2**2-x3**2)*(a1*x1+a2*x2+a3*x3))", "ipotesi": {"x1": "real", "x2": "real", "x3": "real", "a1": "real", "a2": "real", "a3": "real"}, "nota": "caso k=1, n=3", "dove": "es-1802", "appare": "2\\big(1-|X|^2\\big)\\,(X\\cdot A)"},
 {"tipo": "simbolico", "dove": "es-1802", "appare": "\\Xi_A^{T}=A^{T}-X^{T}AX^{T}", "perche": "trasposta di A - X A^T X, termine per termine"},
 {"tipo": "uguale", "sinistra": "Matrix([[0,1],[-1,0]])**2", "vale": "-eye(2)", "nota": "caso n=1", "dove": "gd-08b-2", "appare": "\\Omega_{2n}^{2}=-\\mathrm{Id}"},
 {"tipo": "uguale", "sinistra": "diff(Matrix([[a+t*h1,b+t*h2],[c+t*h3,d+t*h4]]).det(),t).subs(t,0)", "vale": "(Matrix([[a,b],[c,d]]).adjugate()*Matrix([[h1,h2],[h3,h4]])).trace()", "dove": "es-2601", "appare": "d(\\det)_A(H)=dh_1-ch_2-bh_3+ah_4=\\operatorname{tr}\\big(\\operatorname{adj}(A)\\,H\\big)"},
 {"tipo": "simbolico", "dove": "es-1802", "appare": "T_{V_k(\\mathbb{R}^n),X}=\\{H\\in M_{n,k}(\\mathbb{R}):\\ X^{T}H+H^{T}X=0\\}", "perche": "e' il nucleo del differenziale di F(X)=X^T X (Proposizione 4.1 delle note): definizione, il conto del differenziale e' nella riga dopo"},
 {"tipo": "uguale", "sinistra": "m+(n-m)", "vale": "n", "dove": "f6-01", "appare": "\\dim(M\\times\\mathbb{R}^{k})=m+k=n"},
 {"tipo": "simbolico", "dove": "f6-01", "appare": "F(M)=\\tilde F\\big(M\\times\\{0\\}\\big).", "perche": "Ftilde(p,0)=F(p): uguaglianza fra insiemi, dalla definizione"},
 {"tipo": "simbolico", "dove": "f6-01", "appare": "(\\varphi\\times\\mathrm{id})\\big((M\\times\\{0\\})\\cap(U\\times\\mathbb{R}^{k})\\big)=\\varphi(U)\\times\\{0\\},", "perche": "immagine della fetta nella carta prodotto: uguaglianza fra insiemi"},
 {"tipo": "simbolico", "dove": "f6-01", "appare": "\\psi\\big(F(M)\\cap V\\big)=\\bigcup_j\\ \\big(\\psi\\circ\\tilde F\\circ\\chi_j^{-1}\\big)\\big(\\chi_j(Z_j)\\big).", "perche": "uguaglianza fra insiemi: le W_j coprono la fetta"},
 {"tipo": "simbolico", "dove": "f6-01", "appare": "$k=\\dim N-\\dim M$", "perche": "definizione di k, dal suggerimento del docente"},
 {"tipo": "simbolico", "dove": "f6-01", "appare": "$\\tilde F(p,v)=F(p)$", "perche": "definizione della mappa ausiliaria"}
]
CONTROLLO*/
var R = String.raw;
window.ESERCIZI = {
  titolo: 'Geometria Differenziale — Esercizi',
  sottotitolo: 'Dai fogli di Diverio, a.a. 2026/27. Ogni esercizio si legge da solo; gli indizi si aprono e si chiudono uno alla volta, e ognuno è un passo della costruzione. Le definizioni sono quelle del docente.',
  sezioni: [
    { id: 'gd-01', titolo: "gd-01 · Le varietà topologiche" },
    { id: 'gd-02', titolo: "gd-02 · Le strutture lisce" },
    { id: 'gd-03', titolo: "gd-03 · Costruire varietà" },
    { id: 'gd-04', titolo: "gd-04 · Applicazioni lisce e diffeomorfismi" },
    { id: 'gd-05', titolo: "gd-05 · Le partizioni dell’unità" },
    { id: 'gd-06', titolo: "gd-06 · Lo spazio tangente e il differenziale" },
    { id: 'gd-07', titolo: "gd-07 · Il fibrato tangente e i campi vettoriali" },
    { id: 'gd-08', titolo: "gd-08 · Valori regolari e insiemi di misura nulla" },
    { id: 'gd-08b', titolo: "gd-08b · Le sottovarietà" },
    { id: 'gd-09', titolo: "gd-09 · Immersioni proprie, intorni tubolari e il teorema di Whitney" },
    { id: 'gd-10', titolo: "gd-10 · Il teorema di Sard, dimostrato" },
    { id: 'gd-11', titolo: "gd-11 · La fibrazione di Hopf" },
    { id: 'gd-12', titolo: "gd-12 · Parentesi di Lie e derivata di Lie" },
    { id: 'gd-13', titolo: "gd-13 · Curve integrali e problema di Cauchy su varietà" },
    { id: 'gd-14', titolo: "gd-14 · I gruppi di Lie" },
    { id: 'gd-15', titolo: "gd-15 · I flussi" },
    { id: 'gd-16', titolo: "gd-16 · Equazioni del primo ordine su varietà" },
    { id: 'gd-17', titolo: "gd-17 · Trasversalità e metodo delle caratteristiche" }
  ],
  esercizi: [

{ num:'gd-01-1', sezione:'gd-01',
  title:R`Il grafico di |x| è una varietà?`,
  fonte:R`dal movimento gd-01`,
  testo:R`
  <p>Sia $\Gamma=\{(x,|x|):x\in\mathbb{R}\}\subset\mathbb{R}^2$, con la topologia indotta. È una varietà topologica di dimensione $1$? E se sì, come si concilia con il fatto che «ha un angolo»?</p>`,
  costruzione:R`<p><b>Sì, lo è.</b> La proiezione $\pi(x,|x|)=x$ è continua (restrizione di una proiezione), biunivoca, e la sua inversa $x\mapsto(x,|x|)$ è continua perché lo sono entrambe le componenti — si usa $\sqrt{x^{2}}=|x|$ per vederlo come composizione di funzioni continue. Quindi $\Gamma$ ha una <b>carta globale</b>, ed è omeomorfo a $\mathbb{R}$.</p>
   <p><b>L'angolo non c'entra</b>, ed è il punto dell'esercizio: una varietà topologica non sa cosa sia un angolo, perché gli omeomorfismi non conservano né derivate né rette tangenti. La differenza fra $\Gamma$ e una retta si vedrà solo quando si chiederà che le transizioni siano <i>lisce</i> — e allora $\Gamma$, con la struttura indotta da $\mathbb{R}^2$, non sarà una sottovarietà liscia. <b>Tenere separati i due livelli è metà del corso</b>: qui si sta costruendo solo il primo.</p>`,
},

{ num:'gd-01-2', sezione:'gd-01',
  title:R`Il cono, che invece non lo è`,
  fonte:R`dal movimento gd-01`,
  testo:R`
  <p>Sia $C=\{(x,y,z):z^{2}=x^{2}+y^{2}\}$ il cono doppio. Mostra che <b>non</b> è una varietà topologica di dimensione $2$, e individua esattamente dove fallisce.</p>`,
  costruzione:R`<p>Fallisce <b>solo</b> nel vertice, e fuori da lì è una varietà (due falde, ciascuna grafico di $z=\pm\sqrt{x^{2}+y^{2}}$ sull'aperto $\mathbb{R}^2\setminus\{0\}$).</p>
   <p>Nel vertice l'argomento è di <b>connessione</b>: se esistesse un intorno $U$ dell'origine in $C$ omeomorfo a un aperto di $\mathbb{R}^2$, potremmo prenderlo omeomorfo a una palla; togliendo il punto centrale, una palla di $\mathbb{R}^2$ <b>resta connessa</b>, mentre $U\setminus\{0\}$ si spezza nelle due falde, che sono aperte, disgiunte e non vuote. L'omeomorfismo conserva la connessione, quindi la contraddizione è immediata.</p>
   <p><b>Lo schema è lo stesso dell'invarianza del dominio in dimensione bassa</b>: si toglie un punto e si guarda cosa resta. È il metodo standard per dimostrare che qualcosa <i>non</i> è una varietà, e conviene averlo pronto: esibire carte richiede lavoro, escluderle richiede un invariante.</p>`,
},

{ num:'gd-01-3', sezione:'gd-01',
  title:R`La stereografica in dimensione n`,
  fonte:R`dal movimento gd-01`,
  testo:R`
  <p>Per $S^n\subset\mathbb{R}^{n+1}$, la proiezione dal polo nord è $\varphi_N(x)=\dfrac{(x_1,\dots,x_n)}{1-x_{n+1}}$. Calcola la funzione di transizione $\varphi_S\circ\varphi_N^{-1}$ e verifica che coincide, per $n=1$, con la transizione $u\mapsto1/u$ fra le due proiezioni stereografiche della circonferenza.</p>`,
  costruzione:R`<p>Viene $\varphi_S\circ\varphi_N^{-1}(u)=\dfrac{u}{|u|^{2}}$, cioè l'<b>inversione</b> rispetto alla sfera unitaria di $\mathbb{R}^n$. Per $n=1$, $|u|^{2}=u^{2}$ e resta $u/u^{2}=1/u$: la transizione fra le due stereografiche della circonferenza.</p>
   <p>Due cose da portare via. La prima: l'inversione è definita e continua su $\mathbb{R}^n\setminus\{0\}$, che è esattamente l'immagine della sovrapposizione delle due carte — <b>il dominio della transizione non è una scelta, è imposto</b>. La seconda: è liscia dove è definita, e questo è ciò che renderà $S^n$ una varietà differenziabile. Con una sola formula, valida in ogni dimensione, si sistema tutta la famiglia delle sfere.</p>`,
},

{ num:'gd-01-c', sezione:'gd-01',
  title:R`Controlla di aver capito — gd-01`,
  fonte:R`domande di controllo sul movimento gd-01`,
  prefisso:'Risposta',
  testo:R`
  <ol>
  <li>Perché l'unione disgiunta di una retta e di un piano non è una varietà, benché ogni suo punto abbia un intorno euclideo?</li>
  <li>Il toro costruito come $\mathbb{R}^2/\mathbb{Z}^2$ e quello disegnato in $\mathbb{R}^3$: che cosa hanno in comune e che cosa no?</li>
  <li>Quale delle tre condizioni della definizione può essere distrutta passando a un quoziente, e quale si eredita sempre?</li>
  <li>Se $M$ è compatta, può avere un atlante con una sola carta?</li>
  </ol>`,
  indizi:[
   {label:R`domanda 1`, body:R`Perché la definizione fissa <b>un solo</b> $n$ per tutta la varietà, e l'invarianza del dominio impedisce che $1$ e $2$ siano lo stesso numero. La condizione «localmente euclideo» è puntuale, ma porta con sé una costante globale.`},
   {label:R`domanda 2`, body:R`Hanno in comune tutto ciò che è topologico: sono omeomorfi, hanno gli stessi due cicli indipendenti, lo stesso gruppo fondamentale $\mathbb{Z}\times\mathbb{Z}$. Non hanno in comune la geometria: quello in $\mathbb{R}^3$ ha punti più curvi e punti meno curvi, quello per quoziente è omogeneo e piatto. <b>La curvatura è una proprietà dell'immersione, non del toro</b> — e infatti in questo corso non compare affatto.`},
   {label:R`domanda 3`, body:R`Si distrugge <b>Hausdorff</b> (la retta con due origini). Si eredita sempre la base numerabile, perché la proiezione è aperta e suriettiva. Il locale euclideo è ciò che si costruisce apposta, e va verificato.`},
   {label:R`domanda 4`, body:R`No: un atlante di una carta sola renderebbe $M$ omeomorfa a un aperto di $\mathbb{R}^n$, che se compatto e non vuoto darebbe un sottoinsieme di $\mathbb{R}^n$ aperto e compatto insieme — impossibile. La verifica che $\cos 2\pi(t+1)=\cos 2\pi t$ nella costruzione di $S^1$ come quoziente dice la stessa cosa da un'altra parte: la circonferenza si chiude, e una carta che la coprisse tutta dovrebbe «riaprirla».`}
  ],
},

{ num:'gd-02-1', sezione:'gd-02',
  title:R`Il toro come prodotto, e le sue carte`,
  fonte:R`la costruzione che si riusa in tutto il corso · dal movimento gd-02`,
  testo:R`Mostra che $\mathbb{T}^{2}=S^{1}\times S^{1}$ è una varietà liscia di dimensione $2$, esibendo un atlante e verificando la compatibilità. Quante carte servono al minimo?`,
  indizi:[
   {label:R`Le carte del prodotto`, body:R`
    <p>La regola generale è che <b>il prodotto di due varietà lisce è una varietà liscia</b>, con carte i prodotti delle carte: se $(U,\varphi)$ è carta di $M$ e $(V,\psi)$ di $N$, allora $(U\times V,\ \varphi\times\psi)$ è carta di $M\times N$, e la dimensione è la somma.</p>
    <p>La compatibilità si eredita: la transizione del prodotto è il <b>prodotto delle transizioni</b>, cioè $(\varphi'\times\psi')\circ(\varphi\times\psi)^{-1}=(\varphi'\circ\varphi^{-1})\times(\psi'\circ\psi^{-1})$, liscia perché lo sono le due componenti.
  $\big(\varphi'\times\psi'\big)\circ\big(\varphi\times\psi\big)^{-1}=\big(\varphi'\circ\varphi^{-1}\big)\times\big(\psi'\circ\psi^{-1}\big)\ \in C^{\infty},\qquad\text{quindi}\ \ \forall\alpha,\beta\ \ \text{la compatibilità si eredita.}$ <b>Non c'è niente da verificare che non sia già stato verificato sui fattori</b> — ed è il motivo per cui questa costruzione si usa senza pensarci.</p>`},
   {label:R`Quante ne servono`, body:R`
    <p>$S^{1}$ ha bisogno di almeno due carte — è <span class="str" data-str="compattezza">compatta</span>, e una varietà compatta non è mai coperta da una sola carta — quindi il prodotto ne ha <b>quattro</b>: i prodotti delle due carte del primo fattore per le due del secondo. Sono sufficienti, e sono anche il minimo per questa costruzione.</p>
    <p><b>La domanda interessante è un'altra</b>, e conviene porla: quattro è il minimo <i>assoluto</i> per il toro, o solo il minimo di <i>questa</i> costruzione? La risposta è che con un po' di ingegno bastano tre carte — una varietà compatta non è mai coperta da una sola, quindi il minimo è almeno due. <b>Che due non bastino per il toro lo diamo per noto senza dimostrarlo</b>: la prova si fa con uno strumento che qui non serve a nient'altro nel corso (la categoria di Lusternik-Schnirelmann del ricoprimento, o equivalentemente un argomento di Mayer-Vietoris sull'omologia dell'intersezione). <b>Il numero minimo di carte è un invariante topologico non banale</b>, e di solito non serve a niente: ciò che conta è averne abbastanza, non averne poche.</p>`}
  ],
},

{ num:'gd-02-2', sezione:'gd-02',
  title:R`Due atlanti sulla retta, compatibili o no`,
  fonte:R`il modo diretto per capire la differenza fra struttura e atlante · dal movimento gd-02`,
  testo:R`Su $\mathbb{R}$ considera due atlanti, ciascuno con una sola carta: $\mathcal{A}_1=\{(\mathbb{R},\,\mathrm{id})\}$ e $\mathcal{A}_2=\{(\mathbb{R},\,x\mapsto x^{3})\}$. Sono compatibili? Definiscono la stessa struttura liscia?`,
  indizi:[
   {label:R`Compatibili: no`, body:R`
    <p>La transizione fra le due carte è $\mathrm{id}\circ(x^{3})^{-1}=x^{1/3}$, che <b>non è liscia nell'origine</b>. Le due carte non sono compatibili, quindi i due atlanti generano <b>strutture lisce diverse</b> su $\mathbb{R}$ — nel senso preciso che l'unione dei due atlanti non è un atlante.</p>
    <p>La differenza è osservabile: la funzione $f(x)=x$ è liscia per la prima struttura (è l'identità letta in carta) ma <b>non</b> per la seconda, dove letta in carta diventa $x^{1/3}$.</p>`}
  ],
},

{ num:'gd-02-3', sezione:'gd-02',
  title:R`La stereografica, con i conti di Lee`,
  fonte:R`Lee, Problema 1-7 · dal movimento gd-02`,
  testo:R`Sia $\sigma(x^1,\dots,x^{n+1})=(x^1,\dots,x^n)/(1-x^{n+1})$ la proiezione stereografica dal polo nord. Mostra che la <span class="str" data-str="proiezione-stereografica">proiezione stereografica</span> è una biiezione da $S^n$ meno il polo su $\mathbb{R}^n$, trova l'inversa, e calcola la transizione con la proiezione dal polo sud nel caso $n=1$.`,
  indizi:[
   {label:R`L’inversa`, body:R`
    <p>Lee dà la formula (Problema 1-7(b), stampata 30): $\sigma^{-1}(u)=\frac{\big(2u,\ |u|^2-1\big)}{|u|^2+1}.$ Il punto sta sulla sfera, perché nel caso $n=1$ $\Big(\frac{2u}{u^2+1}\Big)^2+\Big(\frac{u^2-1}{u^2+1}\Big)^2=1,$ e $\sigma$ lo riporta in $u$: $1-x^{2}=\dfrac{2}{u^2+1}$, quindi $\sigma(\sigma^{-1}(u))=\dfrac{2u}{u^2+1}\cdot\dfrac{u^2+1}{2}=u$. Le due mappe sono continue e una l'inversa dell'altra: $\sigma$ è un omeomorfismo.</p>`},
   {label:R`La transizione`, body:R`
    <p>La proiezione dal polo sud è $\tilde\sigma(x)=x^1/(1+x^{2})$. Componendo, $\tilde\sigma\circ\sigma^{-1}(u)=\dfrac{2u/(u^2+1)}{1+(u^2-1)/(u^2+1)}=\dfrac1u$, la transizione fra le due carte stereografiche della circonferenza. In dimensione $n$ lo stesso conto dà $u/|u|^2$, ed è il motivo per cui Lee la chiama «inversione».</p>`},
   {label:R`La figura: La proiezione stereografica dal polo nord`, body:R`<div data-figura="f1"></div>`}
  ],
  figure:{
   f1:{intro:R`Il ridisegno della Fig. 1.13 di Lee nel caso del cerchio: la retta dal polo nord $N$ al punto $x$ del cerchio incontra l'asse orizzontale nel punto $\sigma(x)$.`, leggi:R`<p>Il punto $x=(\tfrac45,\tfrac35)$ sta nella metà superiore del cerchio, vicino al polo, e la retta da $N$ che lo attraversa taglia l'asse fuori dal cerchio: $\sigma(x)=\tfrac{4/5}{1-3/5}=2$. Il punto $(\tfrac35,-\tfrac45)$ della metà inferiore viene proiettato dentro il cerchio, in $\tfrac{3/5}{1+4/5}=\tfrac13$: la retta tratteggiata da $N$ lo raggiunge dopo aver attraversato l'asse. Più il punto si avvicina a $N$, più la sua immagine scappa all'infinito, ed è il motivo per cui il polo non sta nella carta. La metà superiore del cerchio va fuori dal segmento $(-1,1)$, la metà inferiore dentro, l'equatore in $\pm1$. Generale: ogni punto tranne $N$ ha un'immagine sola, e ogni punto della retta ha una controimmagine sola. Accidentale: la dimensione uno; in dimensione $n$ la retta incontra un iperpiano.</p>`, plots:[{"kind":"curve","x":"cos(t)","y":"sin(t)","tr":[0,6.2832],"height":300,"equal":true,"xr":[-1.4,2.6],"yr":[-1.3,1.35],"title":"sigma(x) = x1 / (1 - x2): dove la retta da N per x taglia l’asse","segs":[{"x1":-1.4,"y1":0,"x2":2.5,"y2":0,"col":"#8ea0b8","width":1.2},{"x1":0,"y1":1,"x2":2,"y2":0,"col":"#d8a13a","label":"retta da N per x","lx":1.55,"ly":0.5},{"x1":0,"y1":1,"x2":0.6,"y2":-0.8,"col":"#5eead4","dash":true}],"marks":[{"x":0,"y":1,"col":"#c084fc","hollow":true,"label":"N: fuori dalla carta"},{"x":0.8,"y":0.6,"col":"#d8a13a","label":"x = (4/5, 3/5)"},{"x":2,"y":0,"col":"#d8a13a","label":"sigma(x) = 2"},{"x":0.6,"y":-0.8,"col":"#5eead4","label":"(3/5, -4/5)","left":true},{"x":0.333,"y":0,"col":"#5eead4","label":"1/3","up":true}]}]}
  },
},

{ num:'gd-02-4', sezione:'gd-02',
  title:R`La funzione angolo è una carta, ma non su tutto il cerchio`,
  fonte:R`Lee, Problema 1-8 · dal movimento gd-02`,
  testo:R`Una funzione angolo su un aperto $U\subseteq S^1$ è una funzione continua $\theta:U\to\mathbb{R}$ con $e^{i\theta(z)}=z$. Mostra che esiste se e solo se $U\ne S^1$, e che allora $(U,\theta)$ è una carta liscia della struttura standard.`,
  indizi:[
   {label:R`Perché non su tutto il cerchio`, body:R`
    <p>Se $\theta$ fosse definita su tutto $S^1$, sarebbe una funzione continua sul cerchio, che è compatto e connesso; percorrendo il cerchio una volta, $e^{i\theta}$ torna al punto di partenza e quindi $\theta$ cambia per un multiplo intero di $2\pi$. Il multiplo non può essere zero, perché $\theta$ è iniettiva sul cerchio (due punti con lo stesso $\theta$ avrebbero lo stesso $e^{i\theta}$), e una funzione continua e iniettiva su un cerchio non esiste: dovrebbe essere monotona su un arco e poi tornare indietro. Se invece si toglie anche un solo punto $z_0$, il cerchio diventa un arco aperto, e lì $\theta$ si costruisce scegliendo un valore in un punto e procedendo con continuità.</p>`},
   {label:R`È una carta liscia`, body:R`
    <p>La compatibilità con le stereografiche si verifica sulla transizione: dalla carta angolo alla stereografica dal nord, $\theta\mapsto\cos\theta/(1-\sin\theta)$, che è liscia dove il denominatore non si annulla, cioè lontano dal polo nord, che è proprio dove la stereografica non è definita. È la carta che si usa sempre in pratica — la coordinata angolare — e il problema spiega perché ne servono due per coprire il cerchio.</p>`}
  ],
},

{ num:'gd-02-c', sezione:'gd-02',
  title:R`Controlla di aver capito — gd-02`,
  fonte:R`domande di controllo sul movimento gd-02`,
  prefisso:'Risposta',
  testo:R`
  <ol>
  <li>Perché la compatibilità si chiede solo sulle sovrapposizioni, e due carte disgiunte sono sempre compatibili?</li>
  <li>Se una mappa è liscia letta in una carta, perché lo è in tutte? Dove entra esattamente la compatibilità?</li>
  <li>$GL(n,\mathbb{R})$ è una varietà liscia: di che dimensione, e perché non serve costruire un atlante?</li>
  <li>Lo spazio proiettivo è un <span class="str" data-str="quoziente-topologico">quoziente</span>: che cosa va verificato in più rispetto a una costruzione per carte?</li>
  <li>Scrivi le carte affini di $\mathbb{RP}^n$ e la loro transizione, e di' perché la liscezza non richiede conti.</li>
  </ol>`,
  indizi:[
   {label:R`domanda 1`, body:R`Perché la funzione di transizione è definita <b>solo</b> su $\varphi_\alpha(U_\alpha\cap U_\beta)$: se l'intersezione è vuota, non c'è nessuna funzione da controllare e la condizione è soddisfatta a vuoto. <b>È una condizione locale sulle zone di sovrapposizione</b>, e questo è il motivo per cui si può costruire una varietà incollando pezzi che non si vedono fra loro.`},
   {label:R`domanda 2`, body:R`Entra nella catena $f\circ\chi^{-1}=(f\circ\varphi^{-1})\circ(\varphi\circ\chi^{-1})$: il secondo fattore è la transizione. Se non fosse liscia, la composizione non sarebbe garantita liscia, e la nozione dipenderebbe dalla carta scelta. <b>La compatibilità è precisamente l'ipotesi che fa funzionare la regola della catena</b> — non è un requisito estetico.`},
   {label:R`domanda 3`, body:R`Dimensione $n^{2}$, e non serve nessun atlante perché <b>è un aperto</b> dello spazio vettoriale $M_n(\mathbb{R})\cong\mathbb{R}^{n^{2}}$: un aperto di una varietà è una varietà della stessa dimensione, con la carta ereditata. Che sia aperto segue dalla continuità del determinante. <b>Riconoscere che un oggetto è un aperto di qualcosa di noto è la scorciatoia più redditizia del corso</b>, e funziona anche per $SL$, per i gruppi ortogonali no — quelli sono chiusi, e servono i valori regolari.`},
   {label:R`domanda 4`, body:R`Che il quoziente sia <b>di Hausdorff e a base numerabile</b>, che per una costruzione a carte sono automatiche e qui no. Il locale euclideo lo danno le carte affini $U_i$; la base numerabile si eredita perché la proiezione è aperta e suriettiva; Hausdorff va dimostrato — e per $\mathbb{RP}^n$ funziona perché due rette distinte per l'origine si separano con due coni aperti disgiunti. <b>È la condizione che salta nei quozienti mal costruiti</b>, e l'unica che il passaggio al quoziente può distruggere. Solo dopo quella verifica ha senso parlare di transizioni lisce.`},
   {label:R`domanda 5`, body:R`Le carte affini e la transizione, in simboli, perché è il conto che si rifà ogni volta:
   $U_i=\{[x^0:\cdots:x^n]\ :\ x^i\neq0\},\qquad\varphi_i\big([x]\big)=\Big(\tfrac{x^0}{x^i},\dots,\widehat{\tfrac{x^i}{x^i}},\dots,\tfrac{x^n}{x^i}\Big)\in\mathbb{R}^{n},$
   $\forall i\neq j\ \ \varphi_j\circ\varphi_i^{-1}(u^1,\dots,u^n)=\tfrac{1}{u^{j}}\,(u^1,\dots,1,\dots,u^n)\in C^{\infty}\big(\varphi_i(U_i\cap U_j)\big),$
   e la liscezza è gratis perché su $U_i\cap U_j$ si ha $u^{j}\neq0$: <b>la transizione è razionale con denominatore che non si annulla</b>, non c&rsquo;è niente da verificare oltre questo.`}
  ],
},

{ num:'gd-03-1', sezione:'gd-03',
  title:R`Il toro come insieme di livello`,
  fonte:R`il caso in cui la funzione giusta non è ovvia · dal movimento gd-03`,
  testo:R`Mostra che il toro di rivoluzione in $\mathbb{R}^{3}$, ottenuto ruotando attorno all'asse $z$ una circonferenza di raggio $r$ centrata a distanza $R>r$ dall'asse, è una varietà liscia di dimensione $2$. Trova la funzione $F$ di cui è insieme di livello e verifica il rango.`,
  indizi:[
   {label:R`La funzione`, body:R`
    <p>Un punto sta sul toro quando la sua distanza dalla circonferenza centrale vale $r$. La distanza dall'asse $z$ è $\sqrt{x^{2}+y^{2}}$, quindi la condizione è</p>
    $F(x,y,z)=\left(\sqrt{x^{2}+y^{2}}-R\right)^{2}+z^{2}=r^{2}.$
    <p><b>La radice quadrata è il punto delicato</b>, e vale la pena fermarsi: $F$ non è liscia dove $x=y=0$, cioè sull'asse di rotazione, perché lì $\sqrt{x^{2}+y^{2}}$ ha un punto angoloso esattamente come $|t|$ nell'origine. Ma quei punti <i>non stanno sul toro</i> (perché $R>r$), quindi si può restringere $F$ all'aperto $\mathbb{R}^{3}$ meno l'asse, dove è perfettamente liscia. <b>Restringere il dominio a un aperto che contiene l'insieme è una mossa lecita e spesso necessaria</b>: la varietà non cambia, e la funzione diventa trattabile.</p>`},
   {label:R`Il rango`, body:R`
    <p>Posto $\rho=\sqrt{x^{2}+y^{2}}$, si calcola</p>
    $\nabla F=\left(\frac{2(\rho-R)x}{\rho},\ \frac{2(\rho-R)y}{\rho},\ 2z\right).$
    <p>Si annulla solo se $z=0$ e $\rho=R$, cioè sulla circonferenza centrale — che <b>non appartiene al toro</b>, perché lì $F=0\ne r^{2}$. Quindi il rango è $1$ ovunque sul toro, e</p>
    $\dim=3-1=2.$
    <p><b>Lo schema si ripete identico a quello del cono e dell'iperboloide</b>: il gradiente si annulla in qualche punto, e tutto dipende da <i>dove</i>. Qui la condizione $R>r$ — un'ipotesi geometrica innocua — è esattamente ciò che tiene i punti critici fuori dall'insieme. <b>Con $R=r$ il toro si autointerseca sull'asse e smette di essere una varietà</b>, ed è il caso che conviene provare a disegnare per capire perché l'ipotesi serve.</p>
    <p><b>Un'ultima osservazione che lega questo esercizio al resto del corso.</b> Lo stesso toro era stato costruito, nel primo movimento, come quoziente $\mathbb{R}^{2}/\mathbb{Z}^{2}$ — senza nessuno spazio ambiente e senza nessuna equazione. Qui arriva come luogo di zeri dentro $\mathbb{R}^{3}$. <b>I due oggetti sono diffeomorfi</b>, e la differenza è tutta nel modo in cui li si è ottenuti: uno per incollamento, l'altro per vincolo. Sapere che si tratta dello stesso toro permette di scegliere la descrizione più comoda per ciascuna domanda — le carte del quoziente per parlare di campi e flussi, l'equazione per calcolare aree o verificare che sia una sottovarietà.</p>`},
   {label:R`La figura: Toro, cono e iperboloide: la stessa domanda, tre risposte`, body:R`<div data-figura="f1"></div>`}
  ],
  figure:{
   f1:{intro:R`Tre luoghi di zeri a confronto, con la sezione nel piano $(\rho,z)$ dove $\rho=\sqrt{x^{2}+y^{2}}$. Il toro è una circonferenza che non tocca l'asse, il cono passa per l'origine, l'iperboloide la evita. Il toro è quello di rivoluzione della Fig. 4.1 di Lee, visto in sezione.`, leggi:R`<p><b>Nel pannello di destra sta tutto l'argomento.</b> Le due curve vengono dalla stessa funzione $F=\rho^{2}-z^{2}$: cambia solo il livello. Il gradiente di $F$ si annulla nell'origine in entrambi i casi — ma l'origine appartiene al livello zero (il cono) e non al livello uno (l'iperboloide). <b>Una costante decide se l'insieme è liscio.</b></p>
   <p>E si vede anche la forma del guasto: il livello zero è una <i>croce</i>, due rette che si incrociano, e nel punto d'incrocio nessun intorno somiglia a un intervallo. Il livello uno è una coppia di rami disgiunti e lisci — due componenti connesse, ciascuna una varietà, e nel caso tridimensionale le due falde dell'iperboloide a due falde.</p>
   <p>Il pannello di sinistra mostra perché il toro funziona: la sezione è una circonferenza che <b>non tocca l'asse</b> $\rho=0$, ed è esattamente l'ipotesi $R>r$. Avvicinando i due raggi la circonferenza si avvicina all'asse, e per $R=r$ lo tocca: a quel punto il toro si strozza e il punto di contatto diventa singolare, come il vertice del cono. <b>Tre figure, un solo criterio</b>, e la differenza sta sempre in dove cadono i punti critici.</p>`, plots:[{"kind":"contour","f":"pow(sqrt(x*x+1e-9)-2,2)+y*y","xr":[0,4],"yr":[-2,2],"height":300,"levels":[0.25],"col":"#5eead4","label":"toro: (rho-R)^2+z^2 = r^2","title":"sezione del toro: una circonferenza lontana dall’asse"},{"kind":"contour","f":"x*x-y*y","xr":[-3,3],"yr":[-3,3],"height":300,"levels":[0],"col":"#ff6b6b","label":"cono: rho^2 - z^2 = 0","overlays":[{"f":"x*x-y*y","levels":[1],"col":"#d8a13a","label":"iperboloide: = 1"}],"title":"cono (rosso) e iperboloide (oro): differiscono per una costante"}]}
  },
},

{ num:'gd-03-2', sezione:'gd-03',
  title:R`Un caso in cui il criterio fallisce, e la risposta è comunque sì`,
  fonte:R`per non credere che il criterio sia una condizione necessaria · dal movimento gd-03`,
  testo:R`Considera $S=\{(x,y)\in\mathbb{R}^{2}:y^{2}=x^{2}\}$ e $T=\{(x,y):y^{3}=x^{3}\}$. Applica il criterio del rango a entrambi e poi guarda gli insiemi. Che cosa si conclude?`,
  indizi:[
   {label:R`I due conti`, body:R`
    <p>Per $S$: $F=y^{2}-x^{2}$, $\nabla F=(-2x,2y)$, che si annulla nell'origine — e l'origine sta in $S$, perché $0=0$. Il criterio tace: non dice né che $S$ è una varietà né che non lo è.</p>
    <p>Per $T$: $F=y^{3}-x^{3}$, $\nabla F=(-3x^{2},3y^{2})$, che si annulla anch'esso nell'origine, e anche qui l'origine sta nell'insieme. Il criterio tace di nuovo.</p>`},
   {label:R`Ma gli insiemi sono diversissimi`, body:R`
    <p>$S$ è l'unione delle due rette $y=x$ e $y=-x$ — perché $y^{2}=x^{2}$ equivale a $y=\pm x$ — e <b>non è una varietà</b>, perché l'origine ha un intorno che, tolto il punto, si spezza in <i>quattro</i> componenti — i quattro bracci della croce — mentre un intervallo bucato ne ha soltanto due.</p>
    <p>$T$ invece è semplicemente la retta $y=x$ — perché la funzione cubo è iniettiva sui reali, quindi $y^{3}=x^{3}$ implica $y=x$ — e <b>una retta è una varietà liscia</b> quanto si vuole.</p>
    <p><b>La morale, e va imparata una volta per tutte</b>: quando il criterio del rango fallisce non si è dimostrato niente. Si è solo scoperto che <i>quella</i> descrizione dell'insieme non è abbastanza buona. Bisogna guardare l'insieme — cercando un'altra funzione, o un argomento topologico diretto. <b>Un criterio sufficiente usato come necessario è la fonte più comune di errori in questo capitolo.</b></p>`}
  ],
},

{ num:'gd-03-c', sezione:'gd-03',
  title:R`Controlla di aver capito — gd-03`,
  fonte:R`domande di controllo sul movimento gd-03`,
  prefisso:'Risposta',
  testo:R`
  <ol>
  <li>Qual è la dimensione di $G(k,n)$, e perché la formula è simmetrica scambiando $k$ con $n-k$?</li>
  <li>$O(n)$ è <span class="str" data-str="compattezza">compatto</span>, $GL(n)$ no: come si vede, e che cosa c'entra con il criterio del rango?</li>
  <li>Perché un insieme di livello regolare di $\mathbb{R}^{N}$ è automaticamente di Hausdorff e a base numerabile?</li>
  <li>Le carte della grassmanniana sono <span class="str" data-str="omeomorfismo">omeomorfismi</span> su aperti euclidei: che cosa rappresentano concretamente quelle coordinate?</li>
  </ol>`,
  indizi:[
   {label:R`domanda 1`, body:R`$\dim G(k,n)=k(n-k)$. La simmetria non è casuale: a ogni sottospazio di dimensione $k$ corrisponde il suo <b>ortogonale</b>, di dimensione $n-k$, e la corrispondenza è biunivoca e liscia. <b>$G(k,n)$ e $G(n-k,n)$ sono diffeomorfe</b>, e la formula lo registra. Per $G(1,n)\cong\mathbb{RP}^{n-1}$ si ritrova $\dim=n-1$, come dev'essere.`},
   {label:R`domanda 2`, body:R`$O(n)$ è <b>chiuso</b> (è controimmagine di un punto, e $F$ è continua) e <b>limitato</b> (le colonne sono versori, quindi ogni entrata è al più $1$ in modulo): per Heine-Borel è compatto. $GL(n)$ è aperto e non limitato, quindi non lo è. <b>Il criterio del rango non dice niente sulla compattezza</b> — dà la struttura liscia e la dimensione, e le proprietà topologiche globali vanno guardate a parte. È una divisione del lavoro che conviene tenere chiara.`},
   {label:R`domanda 3`, body:R`Perché entrambe le proprietà si <b>ereditano ai sottospazi</b>: un sottoinsieme di uno spazio di Hausdorff è di Hausdorff con la topologia indotta, e un sottospazio di uno spazio a base numerabile ha base numerabile. <b>È il vantaggio pratico degli oggetti che vivono dentro $\mathbb{R}^{N}$</b>: due terzi della definizione di varietà topologica sono gratis, e resta da verificare solo il locale euclideo. Per le varietà astratte come la grassmanniana, invece, vanno dimostrate tutte e tre.`},
   {label:R`domanda 4`, body:R`Rappresentano il sottospazio come <b>grafico di un'applicazione lineare</b>. Fissata una decomposizione $\mathbb{R}^{n}=V_0\oplus W_0$ con $\dim V_0=k$, i sottospazi «vicini» a $V_0$ — quelli che intersecano $W_0$ solo nell'origine — sono tutti e soli i grafici di applicazioni lineari $L:V_0\to W_0$. In simboli, la carta è
   $\mathcal{U}_{V_0}=\{V\in G(k,n)\ :\ V\cap W_0=\{0\}\},\qquad \forall V\in\mathcal{U}_{V_0}\ \ \exists!\,L\in\mathrm{Hom}(V_0,W_0)\ :\ V=\Gamma_L:=\{v+Lv\ :\ v\in V_0\},$
   e l&rsquo;unicità di $L$ — il $\exists!$ — è ciò che rende la carta una biiezione $\mathcal{U}_{V_0}\to\mathrm{Hom}(V_0,W_0)\cong\mathbb{R}^{k(n-k)}$ e non una semplice surgezione. Le coordinate della carta sono <b>le entrate della matrice di $L$</b>, che sono $k(n-k)$: da lì viene la dimensione. <b>È la stessa idea del criterio del rango</b> — localmente, tutto è un grafico — applicata a uno spazio i cui punti sono sottospazi invece che punti.`}
  ],
},

{ num:'gd-04-1', sezione:'gd-04',
  title:R`Una biiezione liscia che non è un diffeomorfismo, in dimensione due`,
  fonte:R`per non fidarsi della biiettività · dal movimento gd-04`,
  testo:R`Considera $F:\mathbb{R}^{2}\to\mathbb{R}^{2}$ data da $F(x,y)=(x,\,y^{3})$. È liscia? È biunivoca? È un diffeomorfismo? E che cosa dice il rango?`,
  indizi:[
   {label:R`I tre controlli`, body:R`
    <p><b>Liscia</b>: sì, le componenti sono polinomiali. <b>Biunivoca</b>: sì, perché $y\mapsto y^{3}$ lo è sui reali. <b>Diffeomorfismo</b>: no — l'inversa è $(u,v)\mapsto(u,v^{1/3})$, non derivabile dove $v=0$.</p>
    <p>Il rango lo conferma senza guardare l'inversa: la jacobiana è $\begin{pmatrix}1&0\\0&3y^{2}\end{pmatrix}$, di determinante $3y^{2}$, che <b>si annulla su tutta la retta $y=0$</b>. Lì il rango scende a $1$, e la jacobiana non è invertibile.</p>`},
   {label:R`Cosa si impara`, body:R`
    <p><b>Il teorema della funzione inversa dà una condizione sufficiente e locale</b>: se la jacobiana è invertibile in $p$, allora $F$ è un diffeomorfismo <i>fra un intorno di $p$ e un intorno di $F(p)$</i>. Qui è invertibile per $y\ne0$, e infatti lì $F$ è un diffeomorfismo locale.</p>
    <p>Ma essere diffeomorfismo locale ovunque e essere biunivoca <b>non implica</b> essere un diffeomorfismo globale, se la jacobiana degenera da qualche parte — e qui degenera proprio dove la biiettività non basta a salvare la situazione. <b>La condizione giusta è: biunivoca e jacobiana invertibile in ogni punto.</b> Entrambe, e nessuna delle due si deduce dall'altra: la mappa $t\mapsto e^{it}$ da $\mathbb{R}$ a $S^{1}$ ha derivata in carta mai nulla e non è iniettiva; questa è iniettiva e ha jacobiana che degenera.</p>`}
  ],
},

{ num:'gd-04-c', sezione:'gd-04',
  title:R`Controlla di aver capito — gd-04`,
  fonte:R`domande di controllo sul movimento gd-04`,
  prefisso:'Risposta',
  testo:R`
  <ol>
   <li>Perché la composizione di due diffeomorfismi è un diffeomorfismo?</li>
   <li>La mappa $q:S^{1}\to\mathbb{RP}^{1}$ che manda un punto nella retta che lo contiene è liscia e suriettiva. È un diffeomorfismo? E $S^{1}$ e $\mathbb{RP}^{1}$ sono diffeomorfi?</li>
   <li>Perché $\mathbb{R}$ e l&rsquo;intervallo $(-1,1)$ sono diffeomorfi, mentre $\mathbb{R}$ e $[-1,1]$ non sono nemmeno omeomorfi?</li>
  </ol>`,
  indizi:[
   {label:R`domanda 1`, body:R`Se $F:M\to N$ e $G:N\to P$ sono diffeomorfismi, $G\circ F$ è liscia per la Proposizione 2.10(d) di Lee, è biiettiva, e la sua inversa è $(G\circ F)^{-1}=F^{-1}\circ G^{-1}$, composizione di due mappe lisce, quindi liscia. <b>Le varietà lisce con i diffeomorfismi si comportano come gli spazi vettoriali con gli isomorfismi</b>: «essere diffeomorfe» è una relazione di equivalenza.`},
   {label:R`domanda 2`, body:R`No: $q$ manda due punti antipodali nella stessa retta, quindi non è iniettiva. Ma i due spazi sono diffeomorfi lo stesso, con un&rsquo;altra mappa: la retta che forma l&rsquo;angolo $t$ con l&rsquo;asse orizzontale si manda nel punto $(\cos2t,\ \sin2t)$. L&rsquo;angolo raddoppiato non distingue $t$ da $t+\pi$, quindi la mappa è ben definita sulle rette, e in carta è $t\mapsto2t$, liscia con inversa liscia. <b>Che una mappa data non sia un diffeomorfismo non dice niente sull&rsquo;esistenza di un altro</b>: è la distinzione fra «questa mappa non è un diffeomorfismo» e «le due varietà non sono diffeomorfe».`},
   {label:R`domanda 3`, body:R`Il diffeomorfismo è $x\mapsto x/\sqrt{1-x^{2}}$, il caso $n=1$ dell&rsquo;Esempio 2.14 di Lee. Con $[-1,1]$ invece non c&rsquo;è niente da fare già in topologia: $[-1,1]$ è compatto e $\mathbb{R}$ no, e la compattezza passa alle immagini continue. <b>Gli estremi esclusi sono ciò che il diffeomorfismo spinge all&rsquo;infinito</b>; un estremo incluso non si può spingere da nessuna parte.`}
  ],
},

{ num:'gd-05-1', sezione:'gd-05',
  title:R`Il bump, costruito davvero`,
  fonte:R`il conto che tutti citano e pochi svolgono · dal movimento gd-05`,
  testo:R`Partendo da $f(t)=e^{-1/t}$ per $t>0$ e $f(t)=0$ per $t\le0$, costruisci una funzione liscia $\beta:\mathbb{R}\to[0,1]$ che valga $1$ per $|x|\le1$ e $0$ per $|x|\ge2$. Verifica ogni passaggio.`,
  indizi:[
   {label:R`Il mattone, e perché e liscio`, body:R`
    <p>La funzione $f$ è ovviamente liscia per $t\ne0$. In $t=0$ tutte le derivate destre sono della forma $P(1/t)\,e^{-1/t}$ con $P$ polinomio, e</p>
    $\lim_{t\to0^{+}}P(1/t)\,e^{-1/t}=0,$
    <p>perché l'esponenziale batte ogni potenza. Le derivate sinistre sono tutte nulle. <b>Quindi $f$ è $C^{\infty}$ e tutte le sue derivate si annullano nell'origine</b>: la sua serie di Taylor in $0$ è identicamente nulla, e non rappresenta la funzione da nessuna parte a destra. <b>È il controesempio classico a «liscio implica analitico».</b></p>`},
   {label:R`Dal mattone al gradino, e dal gradino al bump`, body:R`
    <p>Si costruisce prima un <b>gradino liscio</b> che sale da $0$ a $1$:</p>
    $g(t)=\frac{f(t)}{f(t)+f(1-t)}.$
    <p>Il denominatore non si annulla mai: per $t\le0$ vale $f(1-t)>0$, per $t\ge1$ vale $f(t)>0$, e per $t$ nell'intervallo aperto sono positivi entrambi. Quindi $g$ è liscia come quoziente di lisce con denominatore non nullo; vale $0$ per $t\le0$, vale $1$ per $t\ge1$, e cresce in mezzo. Poi si compone per ottenere il bump:</p>
    $\beta(x)=g\!\left(2-|x|\right).$
    <p>Per $|x|\ge2$ l'argomento è $\le0$ e $\beta=0$; per $|x|\le1$ l'argomento è $\ge1$ e $\beta=1$. <b>Il valore assoluto sembra un problema</b> — non è liscio nell'origine — ma lì $\beta$ vale costantemente $1$ in tutto un intorno, quindi la non levigatezza di $|x|$ cade dove non ha effetto. <b>È un trucco che vale la pena conservare: comporre con una funzione non liscia è lecito se la composizione è costante dove quella si rompe.</b></p>`},
   {label:R`La figura: Il gradino liscio e il bump costruiti nell’esercizio`, body:R`<div data-figura="f1"></div>`}
  ],
  figure:{
   f1:{intro:R`A sinistra il gradino $g(t)=\dfrac{f(t)}{f(t)+f(1-t)}$ con $f(t)=e^{-1/t}$; a destra il bump $\beta(x)=g(2-|x|)$, che vale $1$ su $[-1,1]$ e $0$ fuori da $[-2,2]$. È il ridisegno della Fig. 2.5 di Lee, la funzione di taglio.`, leggi:R`<p><b>La cosa da guardare è che le curve sono <i>esattamente</i> piatte agli estremi</b>, non solo quasi. In $t=0$ e $t=1$ il gradino ha tutte le derivate nulle, e si raccorda con le costanti $0$ e $1$ senza lasciare traccia: nessuna misura, per quanto precisa, potrebbe individuare il punto di attacco guardando la funzione e le sue derivate lì.</p>
   <p>È questa piattezza infinita che rende possibile l'incollamento. Una funzione che raccordasse con derivata prima nulla ma seconda diversa da zero darebbe un oggetto $C^{1}$ e non $C^{\infty}$, e <b>tutte le costruzioni del corso perderebbero un grado di regolarità a ogni passo</b> — cosa che le renderebbe inutilizzabili nelle dimostrazioni, dove si deriva un numero imprecisato di volte.</p>
   <p><b>E qui si vede anche perché nessuna funzione analitica può fare questo lavoro.</b> Il bump è identicamente nullo su un intervallo e non identicamente nullo: per il principio di identità, un'analitica con quella proprietà non esiste. <b>La curva disegnata è liscia e non è la somma della propria serie di Taylor</b> in nessun punto del bordo — ed è il motivo per cui in geometria complessa le partizioni dell&rsquo;unità non esistono.</p>`, plots:[{"kind":"func2d","xr":[-0.5,1.5],"yr":[-0.1,1.15],"height":310,"title":"il gradino: da 0 a 1 senza spigoli, e costante fuori da [0,1]","xlabel":"t","ylabel":"g(t)","curves":[{"f":"t=x; t<=0 ? 0 : (t>=1 ? 1 : exp(-1/t)/(exp(-1/t)+exp(-1/(1-t))))","col":"#5eead4","width":2.8,"label":"g(t)"}],"segs":[{"x1":-0.5,"y1":0,"x2":1.5,"y2":0,"col":"#4d5a6b","width":1},{"x1":-0.5,"y1":1,"x2":1.5,"y2":1,"col":"#4d5a6b","dash":true,"width":1}],"marks":[{"x":0,"y":0,"label":"tutte le derivate nulle","col":"#ff6b6b","up":true},{"x":1,"y":1,"label":"idem qui","col":"#ff6b6b","left":true}]},{"kind":"func2d","xr":[-3,3],"yr":[-0.1,1.15],"height":310,"title":"il bump: identicamente 1 al centro, identicamente 0 fuori","xlabel":"x","ylabel":"beta(x)","curves":[{"f":"t=2-abs(x); t<=0 ? 0 : (t>=1 ? 1 : exp(-1/t)/(exp(-1/t)+exp(-1/(1-t))))","col":"#d8a13a","width":2.8,"label":"beta(x)"}],"segs":[{"x1":-3,"y1":0,"x2":3,"y2":0,"col":"#4d5a6b","width":1},{"x1":-1,"y1":0,"x2":-1,"y2":1.1,"col":"#b98cff","dash":true,"width":1.2},{"x1":1,"y1":0,"x2":1,"y2":1.1,"col":"#b98cff","dash":true,"width":1.2},{"x1":-2,"y1":0,"x2":-2,"y2":1.1,"col":"#ff6b6b","dash":true,"width":1.2},{"x1":2,"y1":0,"x2":2,"y2":1.1,"col":"#ff6b6b","dash":true,"width":1.2}],"marks":[{"x":0,"y":1,"label":"vale esattamente 1","col":"#d8a13a","up":true},{"x":2.5,"y":0,"label":"esattamente 0","col":"#ff6b6b","up":true}]}]}
  },
},

{ num:'gd-05-2', sezione:'gd-05',
  title:R`Estendere una funzione da un chiuso, e perché serve`,
  fonte:R`la seconda applicazione classica, con il controesempio che la rende non banale · dal movimento gd-05`,
  testo:R`Sia $A\subseteq M$ chiuso e $f:A\to\mathbb{R}$ liscia, nel senso che si estende localmente a funzioni lisce su aperti. Mostra che esiste $\tilde f$ liscia su tutta $M$ che coincide con $f$ su $A$. Perché il risultato sarebbe falso per funzioni solo continue su un chiuso qualunque di uno spazio qualunque?`,
  indizi:[
   {label:R`La costruzione`, body:R`
    <p>Per ipotesi ogni punto di $A$ ha un intorno $U_\alpha$ su cui esiste $f_\alpha$ liscia che coincide con $f$ su $A\cap U_\alpha$. Si aggiunge all'elenco l'aperto $U_0=M\setminus A$ con la funzione $f_0=0$: insieme, questi aperti ricoprono $M$.</p>
    <p>Si prende una partizione dell'unità $\{\rho_\alpha\}$ subordinata e si pone $\tilde f=\sum_\alpha\rho_\alpha f_\alpha$. Su un punto $p\in A$ tutti gli addendi con $\rho_\alpha(p)\ne0$ hanno $f_\alpha(p)=f(p)$ — tranne $f_0$, il cui supporto non tocca $A$ — quindi</p>
    $\tilde f(p)=\sum_\alpha\rho_\alpha(p)\,f(p)=f(p).$
    <b>Funziona perché i valori sono numeri reali</b>, e l'insieme dei numeri reali è convesso: la media pesata di tanti valori uguali a $f(p)$ è $f(p)$.</p>`},
   {label:R`Dove si romperebbe`, body:R`
    <p>Se la funzione avesse valori in un insieme <b>non convesso</b> — per esempio in $S^{1}$ — la media pesata di più valori uguali resterebbe corretta sui punti di $A$, ma fuori potrebbe uscire dal bersaglio: la media di due punti della circonferenza non sta sulla circonferenza. <b>L'estensione di mappe a valori in una varietà è un problema molto più difficile</b>, con ostruzioni topologiche vere: l'identità di $S^1$ non si estende con continuità al disco.</p>
    <p>E in uno spazio topologico qualunque l'enunciato continuo analogo — il teorema di Tietze — richiede ipotesi (normalità) che qui sono gratis perché le varietà sono metrizzabili. <b>Il punto dell'esercizio è che «estendere» è facile solo quando si può fare una media</b>, e che le partizioni dell'unità sono esattamente la macchina per fare medie su una varietà.</p>`}
  ],
},

{ num:'gd-05-c', sezione:'gd-05',
  title:R`Controlla di aver capito — gd-05`,
  fonte:R`domande di controllo sul movimento gd-05`,
  prefisso:'Risposta',
  testo:R`
  <ol>
  <li>Perché la somma $\sum_\alpha\rho_\alpha$ è una somma finita in ogni punto, benché gli indici possano essere infiniti?</li>
  <li>Dove esattamente entra l'ipotesi di base numerabile nella dimostrazione di esistenza?</li>
  <li>Si può usare lo schema per dimostrare che ogni varietà ammette un campo di vettori mai nullo?</li>
  </ol>`,
  indizi:[
   {label:R`domanda 1`, body:R`Perché si richiede che la famiglia dei supporti sia <b>localmente finita</b>: ogni punto ha un intorno che incontra solo un numero finito di supporti. Non è la stessa cosa di «solo un numero finito di $\rho_\alpha$ è non nullo nel punto» — è più forte, e serve perché anche le <i>derivate</i> della somma siano calcolabili termine a termine in un intorno. <b>Senza locale finitezza la somma potrebbe essere definita e non liscia.</b>`},
   {label:R`domanda 2`, body:R`Entra nel garantire la <b>paracompattezza</b>: da ogni ricoprimento aperto si può estrarre un raffinamento localmente finito. La dimostrazione passa per l'esaustione in <span class="str" data-str="compattezza">compatti</span> $K_1\subset K_2\subset\cdots$, che richiede base numerabile e locale compattezza — entrambe conseguenze della definizione di varietà. <b>È il punto in cui le due ipotesi «tecniche» della definizione pagano il loro debito</b>, e la ragione per cui la retta lunga, che le viola, non ammette partizioni dell'unità.`},
   {label:R`domanda 3`, body:R`<b>No</b>, e il motivo è la convessità. La media pesata di vettori non nulli può essere nulla — due vettori opposti con pesi uguali danno zero — quindi l'insieme dei «vettori non nulli» non è convesso e lo schema non conclude. <b>E il risultato è genuinamente falso</b>: sulla sfera $S^{2}$ non esiste nessun campo di vettori tangenti mai nullo, che è il teorema della <span class="str" data-str="palla-pelosa">palla pelosa</span>. <b>Quando lo schema fallisce non è per debolezza della dimostrazione</b>: è perché c'è un'ostruzione vera, e riconoscere la differenza è metà del mestiere.`}
  ],
},

{ num:'gd-06-3', sezione:'gd-06',
  title:R`La proiezione del toro sull’asse verticale`,
  fonte:R`il caso in cui il rango cade, e si vede dove · dal movimento gd-06`,
  testo:R`Sia $\mathbb{T}^{2}\subset\mathbb{R}^{3}$ il toro di rivoluzione attorno all'asse $z$, e $h:\mathbb{T}^{2}\to\mathbb{R}$ la funzione altezza $h(x,y,z)=z$. Dove $h$ è una sommersione? Che cosa sono le sue fibre, e come cambiano attraversando i punti critici?`,
  indizi:[
   {label:R`Dove il rango cade`, body:R`
    <p>$h$ è la restrizione di una mappa lineare dell'ambiente, quindi è liscia senza conti: la restrizione di una mappa liscia dell&rsquo;ambiente a una sottovarietà è liscia. Il suo differenziale in un punto del toro è la proiezione sulla direzione $z$ <i>ristretta allo spazio tangente</i>: si annulla esattamente dove il piano tangente al toro è <b>orizzontale</b>.</p>
    <p>Sul toro standard questo accade in <b>quattro</b> punti: il massimo assoluto, il minimo assoluto, e due punti di sella — quello più alto del «buco» interno e quello più basso. In tutti gli altri punti $h$ è una sommersione, e le sue fibre sono sottovarietà di dimensione $2-1=1$.</p>`},
   {label:R`Come cambiano le fibre`, body:R`
    <p>Al variare del livello $c$, la fibra $h^{-1}(c)$ cambia <b>tipo topologico</b> solo attraversando i quattro valori critici:</p>
    <ul>
     <li>sotto il minimo: <b>vuota</b>;</li>
     <li>fra minimo e prima sella: <b>una circonferenza</b>;</li>
     <li>fra le due selle: <b>due circonferenze</b>;</li>
     <li>fra seconda sella e massimo: <b>una circonferenza</b>;</li>
     <li>sopra il massimo: vuota di nuovo.</li>
    </ul>
    <p><b>Questa è la teoria di Morse in miniatura</b>, e il conto dice qualcosa di preciso: i punti critici di una funzione su una varietà compatta «sanno» la sua forma. Per il toro sono quattro e sono di tre tipi (min, due selle, max); per la sfera sarebbero due. L'ipotesi che rende il conto possibile è la <span class="str" data-str="compattezza">compattezza</span>: su una varietà non compatta una funzione può non avere né massimo né minimo, e l'argomento cade. <b>La differenza fra due e quattro è la differenza fra sfera e toro</b>, e si legge da una qualunque funzione altezza — il che è sorprendente, perché la funzione dipende da come il toro è messo nello spazio e il risultato no.</p>`},
   {label:R`La figura: La funzione altezza sul toro: dove il rango cade, e come cambiano le fibre`, body:R`<div data-figura="f3"></div>`}
  ],
  figure:{
   f3:{intro:R`Sezione del toro nel piano $(\rho,z)$ con $\rho=\sqrt{x^{2}+y^{2}}$, $R=2$, $r=1$. Le rette orizzontali sono i livelli di $h=z$; i quattro valori critici sono quelli in cui la retta è tangente alla sezione.`, leggi:R`<p><b>La sezione è una circonferenza, e ogni retta orizzontale la taglia in zero, uno o due punti.</b> Ruotando attorno all'asse, ciascuno di quei punti diventa una circonferenza del toro: ecco perché una fibra regolare è fatta di una o due circonferenze, e perché il numero cambia solo quando la retta è tangente.</p>
   <p>La retta grigia, a $z=0{,}6$, taglia la sezione in due punti — uno a $\rho$ piccolo e uno a $\rho$ grande — e la fibra corrispondente è fatta di <b>due</b> circonferenze, una interna e una esterna al buco. La retta arancione a $z=0$ le taglia entrambe nel punto di tangenza: è il livello in cui le due si fondono, e sono le <b>selle</b>.</p>
   <p><b>Il conto vale per qualunque toro comunque deformato</b>, purché resti un toro: i punti critici possono spostarsi e aumentare, ma la loro combinazione con segno — massimi meno selle più minimi — resta $0$, che è la caratteristica di Eulero del toro. <b>Per la sfera varrebbe $2$.</b> È un invariante topologico ottenuto contando i punti dove una derivata si annulla, ed è il primo assaggio di come l'analisi su una varietà riveli la sua forma.</p>`, plots:[{"kind":"contour","f":"pow(sqrt(x*x+1e-9)-2,2)+y*y","xr":[0.3,3.7],"yr":[-1.6,1.6],"height":320,"levels":[1],"col":"#5eead4","label":"sezione del toro","title":"i quattro livelli critici: min, due selle, max","segs":[{"x1":0.3,"y1":-1,"x2":3.7,"y2":-1,"col":"#ff6b6b","dash":true,"width":1.5,"label":"z=-r: minimo","lx":2.9,"ly":-0.92},{"x1":0.3,"y1":0,"x2":3.7,"y2":0,"col":"#d8a13a","dash":true,"width":1.5,"label":"z=0: le due selle","lx":2.9,"ly":0.08},{"x1":0.3,"y1":1,"x2":3.7,"y2":1,"col":"#b98cff","dash":true,"width":1.5,"label":"z=+r: massimo","lx":2.9,"ly":1.08},{"x1":0.3,"y1":0.6,"x2":3.7,"y2":0.6,"col":"#4d5a6b","width":1.2,"label":"un livello regolare","lx":0.5,"ly":0.68}]}]}
  },
},

{ num:'gd-06-c', sezione:'gd-06',
  title:R`Controlla di aver capito — gd-06`,
  fonte:R`domande di controllo sul movimento gd-06`,
  prefisso:'Risposta',
  testo:R`
  <ol>
  <li>Perché $\partial/\partial x^{i}$ dipende da tutta la carta e non solo dalla coordinata $x^{i}$?</li>
  <li>Il differenziale $d_pF$ è definito fra quali spazi, e perché non ha senso parlare della «matrice jacobiana di $F$» senza altro?</li>
  <li>Due varietà diffeomorfe hanno spazi tangenti isomorfi. Vale il viceversa?</li>
  <li>Nella Proposizione 4.3 si trasporta la struttura di $\mathbb{R}^n$ usando <i>una</i> carta. Perché il risultato non dipende da quale?</li>
  </ol>`,
  indizi:[
   {label:R`domanda 1`, body:R`Perché $\partial/\partial x^{1}$ significa «derivare rispetto a $x^{1}$ <b>tenendo fisse le altre coordinate</b>», e quali siano le altre dipende dalla carta. Cambiando le coordinate $x^{2},\dots,x^{n}$ ma lasciando $x^{1}$ invariata, il vettore $\partial/\partial x^{1}$ <b>cambia</b>. <b>È l'errore più comune del corso</b>, e la notazione lo favorisce: il simbolo nomina una sola coordinata e dipende da tutte. In relatività generale lo stesso equivoco genera confusione sulla differenza fra «derivata parziale» e «derivata covariante».`},
   {label:R`domanda 2`, body:R`Fra $T_{M,p}$ e $T_{N,F(p)}$, ed è un'applicazione <b>lineare fra spazi vettoriali astratti</b>. La matrice jacobiana è la sua rappresentazione <i>rispetto a due basi coordinate</i>, una in partenza e una in arrivo: cambiando carte la matrice cambia (per coniugio con le jacobiane delle transizioni) mentre l'applicazione lineare resta la stessa. <b>Il differenziale è l'oggetto, la jacobiana è la sua scrittura</b> — e questo è il motivo per cui il rango, che non dipende dalle basi, è una nozione geometrica.`},
   {label:R`domanda 3`, body:R`<b>No, e clamorosamente no</b>: ogni varietà di dimensione $n$ ha tutti gli spazi tangenti isomorfi a $\mathbb{R}^{n}$, quindi la sfera e il toro — quest'ultimo costruibile come <span class="str" data-str="quoziente-topologico">quoziente</span> del piano, la prima no — hanno spazi tangenti isomorfi senza essere diffeomorfi. <b>Lo spazio tangente in un punto non sa niente della forma globale</b>: è un oggetto puramente locale, e tutta l'informazione interessante sta in <i>come</i> gli spazi tangenti si incollano al variare del punto. È esattamente questo il contenuto del fibrato tangente, e il motivo per cui esiste il movimento successivo.`},
   {label:R`domanda 4`, body:R`Perché due letture diverse differiscono per $\theta_\psi\circ\theta_\varphi^{-1}$, che per il Lemma 4.2 è la <b>jacobiana del cambio di carte</b>, cioè un isomorfismo <i>lineare</i>. E un isomorfismo lineare manda somme in somme e multipli in multipli: trasportando la struttura con $\psi$ si ottengono le stesse operazioni che trasportandola con $\varphi$. <b>Se la transizione fosse solo un omeomorfismo la proposizione sarebbe falsa</b>, ed è il punto in cui la struttura <i>liscia</i> della varietà viene consumata.`}
  ],
},

{ num:'gd-07-1', sezione:'gd-07',
  title:R`Il fibrato tangente di S¹, e quello di S²`,
  fonte:R`il primo caso è calcolabile, il secondo è un teorema · dal movimento gd-07`,
  testo:R`Mostra che $TS^{1}\cong S^{1}\times\mathbb{R}$ esibendo un riferimento globale. Poi spiega perché lo stesso argomento non può funzionare per $S^{2}$, e che cosa si può dire di $TS^{2}$.`,
  indizi:[
   {label:R`La circonferenza`, body:R`
    <p>Sulla circonferenza esiste un campo di vettori tangenti <b>mai nullo</b>: quello che in ogni punto punta nel verso antiorario con modulo costante. In coordinate ambiente, nel punto $(\cos\theta,\sin\theta)$ vale $(-\sin\theta,\cos\theta)$ — è la derivata della parametrizzazione, e non si annulla mai perché $\sin$ e $\cos$ non si annullano insieme.</p>
    <p>Si può scriverlo anche nella carta angolare: è semplicemente $\partial/\partial\theta$, il campo coordinato dell'angolo. L'angolo non è una funzione globale sulla circonferenza — salta di $2\pi$ tornando al punto di partenza — ma il <i>campo</i> che ne deriva sì, perché la derivata di un salto costante è nulla. <b>È il primo esempio di un oggetto globale costruito da una coordinata che globale non è</b>, situazione che ricorrerà con le forme differenziali.</p>
   <p>Quel singolo campo è già un riferimento globale, perché $\dim S^{1}=1$: in ogni punto genera tutto lo spazio tangente. Quindi la mappa $(\theta,\lambda)\mapsto\lambda\,\partial_\theta$ è un diffeomorfismo $S^{1}\times\mathbb{R}\to TS^{1}$, e <b>$S^{1}$ è parallelizzabile</b> — è il Problem 3-4 di Lee. Geometricamente $TS^{1}$ è un <i>cilindro</i>, ed è una delle poche volte in cui un fibrato tangente si disegna.</p>
   <figure class="fig-nota">
    <img src="../nuclei/gd-06-fig-09.svg" alt="Le rette tangenti a S^1 in R^2 si incrociano; rese disgiunte diventano un cilindro">
    <figcaption><b>Che cosa guardare, ed è il punto che il disegno nell&rsquo;ambiente nasconde.</b> A sinistra le rette tangenti a $S^{1}$ disegnate dentro $\mathbb{R}^{2}$ <b>si incrociano</b> — ma quegli incroci non esistono nel fibrato: $T_{S^1,p}$ e $T_{S^1,q}$ sono spazi <i>diversi</i>, e due vettori applicati in punti diversi non si incontrano mai. A destra le stesse rette rese disgiunte, come il fibrato le vede davvero: un cilindro. <b>L&rsquo;incrocio è un artefatto dell&rsquo;immersione</b>, non una proprietà di $TS^{1}$.
    <span class="fonte">Figura di S. Diverio, note sullo spazio tangente 2026/27, ri-colorata.</span></figcaption>
   </figure>`},
   {label:R`La sfera, e perché cambia tutto`, body:R`
    <p>Per $S^{2}$ servirebbero <b>due</b> campi indipendenti in ogni punto, e già uno solo mai nullo non esiste: è il teorema della palla pelosa. La ragione strutturale per cui il toro è parallelizzabile e la sfera no è che il toro è un gruppo — il quoziente $\mathbb{R}^{2}/\mathbb{Z}^{2}$, su cui i campi invarianti danno sempre un riferimento globale — mentre la sfera di dimensione due non porta nessuna struttura di gruppo di Lie. <b>Quindi $TS^{2}$ non è banale</b>, e nessuna scelta di carte può renderlo tale — non è un difetto della costruzione, è una proprietà della sfera.</p>
    <p>Quello che si può dire è che $TS^{2}$ è comunque una varietà liscia di dimensione $4$, e che è banale <i>localmente</i>: sopra ogni carta è un prodotto. <b>Un fibrato è sempre localmente banale per definizione</b>, e la domanda interessante è solo se lo sia globalmente. <b>La differenza fra locale e globale è l'intero contenuto della teoria dei fibrati</b>, ed è anche il motivo per cui in fisica i campi di gauge non sono semplicemente funzioni.</p>
    <p><b>Un fatto che sorprende</b>, e che conviene conoscere: di tutte le sfere, solo $S^{1}$, $S^{3}$ e $S^{7}$ sono parallelizzabili. I tre numeri corrispondono a complessi, quaternioni e ottonioni — le uniche algebre di divisione reali. Le prime due sono facili da capire una volta detto: $S^{1}$ è il gruppo dei complessi di modulo uno, $S^{3}$ quello dei quaternioni unitari, e su un gruppo i campi invarianti danno un riferimento globale. $S^{7}$ non è un gruppo — gli ottonioni non sono associativi — eppure è parallelizzabile lo stesso, ed è il caso che rende il teorema difficile. <b>Una domanda che sembra di geometria differenziale elementare ha una risposta che dipende dall'algebra</b>.</p>`},
   {label:R`La figura: Il fibrato tangente della circonferenza è un cilindro`, body:R`<div data-figura="f1"></div>`}
  ],
  figure:{
   f1:{intro:R`$TS^{1}$ disegnato come superficie in $\mathbb{R}^{3}$: la base è la circonferenza $\theta$, e sopra ogni punto la retta verticale è lo spazio tangente $T_{S^{1},\theta}\cong\mathbb{R}$. Trascina per ruotare.`, leggi:R`<p><b>È uno dei pochissimi fibrati tangenti che si possono disegnare</b>, e vale la pena guardarlo bene perché fissa l'immagine giusta. La circonferenza in basso è la varietà $M$; ogni retta verticale è uno spazio tangente, e tutti insieme formano una superficie di dimensione $1+1=2$.</p>
   <p>La figura mostra anche perché «banale» significa <i>prodotto</i>: il cilindro è letteralmente $S^{1}\times\mathbb{R}$, e per dirlo bisogna poter scegliere, in modo coerente su tutto il giro, quale direzione chiamare «positiva» sulla fibra. <b>Quella scelta coerente è il campo mai nullo</b>, e nel caso della circonferenza esiste.</p>
   <p><b>Se non esistesse, il risultato sarebbe un nastro di Möbius invece di un cilindro</b>: stesse fibre, stessa base, incollamento diverso — con due carte sulla circonferenza, transizione $+1$ su un pezzo dell&rsquo;intersezione e $-1$ sull&rsquo;altro. È il primo esempio di due fibrati con la stessa base e la stessa fibra che non sono isomorfi. <b>Tutta la teoria dei fibrati nasce da questa distinzione</b>, e la sfera è il caso in cui l'ostruzione non si può disegnare ma si dimostra.</p>`, plots:[{"kind":"param3d","x":"cos(u)","y":"sin(u)","z":"v","ur":[0,6.2832],"vr":[-1.5,1.5],"nu":34,"nv":14,"yaw":0.65,"pitch":0.4,"alpha":0.85,"height":340,"title":"base circolare, fibra verticale: il prodotto S^1 x R"}]}
  },
},

{ num:'gd-07-2', sezione:'gd-07',
  title:R`Un campo su S^2 con un solo zero`,
  fonte:R`il complemento del teorema della palla pelosa · dal movimento gd-07`,
  testo:R`Il teorema dice che ogni campo su $S^{2}$ si annulla da qualche parte. Costruisci un campo che si annulli in <b>un solo punto</b>, e spiega perché non è in contraddizione.`,
  indizi:[
   {label:R`La costruzione`, body:R`
    <p>Si prende la carta stereografica dal polo nord, che è un <span class="str" data-str="omeomorfismo">omeomorfismo</span> $\varphi_N:S^{2}\setminus\{N\}\to\mathbb{R}^{2}$, e si trasporta sulla sfera il campo <b>costante</b> $\partial/\partial u^{1}$ di $\mathbb{R}^{2}$. Il campo risultante è liscio e mai nullo su tutta la sfera meno il polo nord. È l&rsquo;Esercizio 11 del foglio 4 di Diverio dell&rsquo;a.a. 2025/26, e il Problem 8-13 di Lee.</p>
    <p>Nel polo nord il campo <i>non è definito</i>, ma si può estendere ponendolo uguale a zero: nella carta dal polo sud il campo trasportato ha componenti date dalla prima colonna della jacobiana dell&rsquo;inversione, che tendono a zero come $1/|u|^2$ avvicinandosi a $N$, e l&rsquo;estensione è liscia. <b>Quindi esiste un campo con esattamente uno zero</b>, e il teorema è rispettato — dice che ce n'è almeno uno, non che ce ne siano molti.</p>`},
   {label:R`Il conto che sta dietro, e il teorema vero`, body:R`
    <p>Il risultato generale, di cui la palla pelosa è un corollario, è il <b>teorema di Poincaré-Hopf</b>: per un campo con zeri isolati su una varietà compatta, la somma degli <i>indici</i> degli zeri vale la <span class="str" data-str="caratteristica-di-eulero">caratteristica di Eulero</span> $\chi(M)$.</p>
    <p>Per la sfera $\chi=2$: quindi la somma degli indici deve fare $2$, e in particolare <b>non può essere vuota</b> — un campo senza zeri avrebbe somma zero. Il campo costruito qui ha un solo zero, di indice $2$: attorno al polo nord le frecce compiono due giri, come le linee di un dipolo. Sul toro, dove $\chi=0$, la somma può essere vuota, e infatti esistono campi mai nulli — <b>il toro è parallelizzabile</b>.</p>
    <p><b>È lo stesso numero che dà il conto dei punti critici della funzione altezza</b>: sulla sfera un massimo e un minimo, $1+1=2$; sul toro un massimo, un minimo e due selle, $1-2+1=0$. <b>Due conti completamente diversi — uno sugli zeri di un campo, uno sui punti critici di una funzione — danno lo stesso numero</b>, ed è il tipo di coincidenza che rivela un invariante topologico profondo.</p>`}
  ],
},

{ num:'gd-07-c', sezione:'gd-07',
  title:R`Controlla di aver capito — gd-07`,
  fonte:R`domande di controllo sul movimento gd-07`,
  prefisso:'Risposta',
  testo:R`
  <ol>
  <li>Perché $TM$ ha dimensione $2n$ e non $n$?</li>
  <li>La proiezione $\pi:TM\to M$ è una sommersione. Che cosa sono le sue fibre?</li>
  <li>Che cosa significa esattamente la condizione di cociclo, e che cosa succederebbe se fallisse?</li>
  </ol>`,
  indizi:[
   {label:R`domanda 1`, body:R`Perché un punto di $TM$ è una <b>coppia</b>: un punto $p$ di $M$ ($n$ parametri) e un vettore in $T_{M,p}$ (altri $n$ parametri, le componenti). <b>Non si sta raddoppiando la varietà</b>: si sta registrando, per ogni posizione, anche una velocità. In meccanica è esattamente lo spazio degli stati di un sistema lagrangiano — posizioni e velocità — e la dimensione $2n$ è quella dello spazio delle fasi.`},
   {label:R`domanda 2`, body:R`Le fibre $\pi^{-1}(p)=T_{M,p}$ sono gli spazi tangenti, di dimensione $n=2n-n$, come il teorema del rango prescrive — e che $\pi$ sia una sommersione si vede subito in carta indotta, dove è la proiezione $(x,v)\mapsto x$ sulle prime $n$ coordinate. <b>Sono anche spazi vettoriali</b>, e questa struttura in più — che non tutte le sommersioni hanno — è ciò che rende $TM$ un <i>fibrato vettoriale</i> e non solo un fibrato.`},
   {label:R`domanda 3`, body:R`La condizione di cociclo è $g_{\alpha\gamma}=g_{\alpha\beta}\,g_{\beta\gamma}$ sulle triple intersezioni, dove $g_{\alpha\beta}$ sono le jacobiane delle transizioni. <b>Dice che incollare passando per una carta intermedia dà lo stesso risultato che incollare direttamente</b> — cioè che la relazione con cui si incollano i pezzi è transitiva. Se fallisse, il risultato dell'incollamento dipenderebbe dal percorso seguito fra le carte, e l'oggetto globale non esisterebbe. <b>Per il fibrato tangente la condizione è automatica</b>, perché discende dalla regola della catena; ma quando si costruiscono fibrati a mano — e in teoria di gauge si fa — va verificata, ed è lì che nascono le ostruzioni.`}
  ],
},

{ num:'gd-08-2', sezione:'gd-08',
  title:R`Quando il valore è critico: la fibra che cambia forma`,
  fonte:R`il caso in cui il teorema tace, e si guarda cosa succede davvero · dal movimento gd-08`,
  testo:R`Sia $F:\mathbb{R}^{3}\to\mathbb{R}$, $F(x,y,z)=x^{2}+y^{2}-z^{2}$. Trova i valori critici e descrivi $F^{-1}(c)$ per $c>0$, $c=0$, $c<0$.`,
  indizi:[
   {label:R`I valori critici`, body:R`
    <p>$\nabla F=(2x,2y,-2z)$ si annulla solo nell'origine, dove $F=0$. <b>Quindi l'unico valore critico è $c=0$</b>, e tutti gli altri sono regolari — perciò le loro fibre sono superfici lisce di dimensione $3-1=2$.</p>`},
   {label:R`Le tre fibre, e la transizione`, body:R`
    <p>Conviene ragionare per sezioni: intersecando con un piano $z=k$ si ottiene la circonferenza $x^{2}+y^{2}=c+k^{2}$, che è non vuota quando $c+k^{2}\ge0$. Per $c>0$ questo accade per ogni $k$; per $c<0$ solo per $|k|\ge\sqrt{-c}$, e da lì la separazione in due pezzi.</p>
   <p><b>$c>0$</b>: iperboloide a <i>una falda</i>, connesso, che si avvicina al cono all'infinito. <b>$c<0$</b>: iperboloide a <i>due falde</i>, con due componenti connesse. <b>$c=0$</b>: il cono, che non è una varietà nel vertice.</p>
    <p><b>Il cono è il momento della transizione</b>: attraversando $c=0$ la superficie passa da una a due componenti, e non può farlo restando liscia — deve pizzicarsi. <b>Il valore critico è esattamente dove la topologia della fibra cambia</b>, e questa è l'osservazione centrale della teoria di Morse. <b>Attenzione a non leggere nel teorema più di quello che dice</b>: parla di una fibra alla volta, e da solo non garantisce che fra due valori critici la fibra non cambi forma. Per quello serve anche che $F$ sia propria (è il teorema di Ehresmann, fuori dal corso); qui $F$ non è propria, e che tutte le fibre con $c\gt0$ siano iperboloidi a una falda lo si è visto direttamente, dalle sezioni.</p>
    <p><b>La conseguenza pratica per gli esercizi</b>: quando si chiede «per quali $c$ l'insieme è una varietà, e di che tipo», la risposta si ottiene sempre in due mosse — trovare i valori critici, e poi studiare separatamente ciascuno degli intervalli in cui essi dividono il codominio.</p>`}
  ],
},

{ num:'f6-01', sezione:'gd-08',
  title:R`Un’immagine di dimensione minore ha misura nulla, senza Sard`,
  fonte:'Foglio 6, esercizio 1 · usa: misura nulla su una varietà, il trasporto della misura nulla, la varietà prodotto',
  testo:R`
  <p>Si dimostri che se $F:M\to N$ è un’applicazione liscia fra varietà lisce e $\dim M\lt\dim N$, allora $F(M)$ ha misura nulla in $N$.</p>
  <p><i>Suggerimento del docente:</i> si può costruire e utilizzare un’applicazione ausiliaria opportuna $M\times\mathbb{R}^{k}\to N$, dove $k=\dim N-\dim M$. E in nota: <i>senza</i> usare il teorema di Sard, ma solo il fatto che se $A\subseteq\mathbb{R}^{n}$ ha misura nulla e $f:A\to\mathbb{R}^{n}$ è liscia, allora $f(A)$ ha misura nulla.</p>`,
  serve:R`
  <p><b>Misura nulla su una varietà.</b> $A\subseteq N$ ha misura nulla se $\psi(A\cap V)$ ha misura nulla in $\mathbb{R}^{n}$ per ogni carta $(V,\psi)$ di $N$. Per verificarlo basta una famiglia di carte i cui domini coprano $A$ (Abate-Tovena, Lemma 2.8.8).</p>
  <p><b>Il trasporto</b>, cioè il fatto della nota: un’applicazione liscia fra aperti di $\mathbb{R}^{n}$, con dominio e codominio <i>della stessa dimensione</i>, manda insiemi di misura nulla in insiemi di misura nulla. E un’unione numerabile di insiemi di misura nulla ha misura nulla.</p>
  <p><b>La varietà prodotto.</b> Se $(U,\varphi)$ è una carta di $M$, allora $(U\times\mathbb{R}^{k},\ \varphi\times\mathrm{id})$ è una carta di $M\times\mathbb{R}^{k}$, e queste carte formano un atlante.</p>`,
  indizi:[
   {label:'Il problema: il trasporto vuole dimensioni uguali', body:R`
   <p>Con $m=\dim M$ e $n=\dim N$, l’espressione di $F$ in carte va da un aperto di $\mathbb{R}^{m}$ a $\mathbb{R}^{n}$, e il fatto della nota non si applica: parla di mappe da $\mathbb{R}^{n}$ in $\mathbb{R}^{n}$. Bisogna <b>alzare la dimensione del dominio</b> senza cambiare l’immagine. Prova a chiederti che cosa ottieni aggiungendo a $M$ delle coordinate che $F$ ignora.</p>`},
   {label:'La mappa ausiliaria', body:R`
   <p>Si pone $\tilde F:M\times\mathbb{R}^{k}\to N$, $\tilde F(p,v)=F(p)$, cioè $F$ composta con la proiezione sul primo fattore: è liscia. Ora dominio e codominio hanno la stessa dimensione,
   $$\dim(M\times\mathbb{R}^{k})=m+k=n,$$
   e l’immagine di $M$ si ritrova come immagine di una fetta:
   $$F(M)=\tilde F\big(M\times\{0\}\big).$$
   Resta da vedere che la fetta ha misura nulla e che $\tilde F$ la manda in un insieme di misura nulla.</p>`},
   {label:'La fetta ha misura nulla', body:R`
   <p>In una carta prodotto $(U\times\mathbb{R}^{k},\ \varphi\times\mathrm{id})$ la fetta si legge come
   $$(\varphi\times\mathrm{id})\big((M\times\{0\})\cap(U\times\mathbb{R}^{k})\big)=\varphi(U)\times\{0\},$$
   contenuto nel sottospazio $\mathbb{R}^{m}\times\{0\}$ di $\mathbb{R}^{n}$, che è proprio perché $k\ge1$. Un sottospazio proprio ha misura nulla. Le carte prodotto coprono la fetta, quindi $M\times\{0\}$ ha misura nulla in $M\times\mathbb{R}^{k}$. <b>È qui, e solo qui, che serve $\dim M\lt\dim N$</b>: con $k=0$ la fetta sarebbe tutta la varietà.</p>`},
   {label:'Il trasporto, carta per carta', body:R`
   <p>Sia $(V,\psi)$ una carta di $N$. La varietà $M\times\mathbb{R}^{k}$ ha base numerabile, quindi un atlante numerabile $\{(W_j,\chi_j)\}$. Detto $Z_j=(M\times\{0\})\cap W_j\cap\tilde F^{-1}(V)$, si ha
   $$\psi\big(F(M)\cap V\big)=\bigcup_j\ \big(\psi\circ\tilde F\circ\chi_j^{-1}\big)\big(\chi_j(Z_j)\big).$$
   Ogni $\chi_j(Z_j)$ ha misura nulla in $\mathbb{R}^{n}$, per l’indizio precedente, e $\psi\circ\tilde F\circ\chi_j^{-1}$ è liscia da un aperto di $\mathbb{R}^{n}$ in $\mathbb{R}^{n}$: per il fatto della nota l’immagine ha misura nulla. Un’unione numerabile di insiemi di misura nulla ha misura nulla, e questo per ogni carta $(V,\psi)$.</p>`}
  ],
  costruzione:R`
  <p><b>La mappa.</b> Con $k=\dim N-\dim M\ge1$, $\tilde F(p,v)=F(p)$ è liscia da $M\times\mathbb{R}^{k}$, di dimensione $n$, in $N$, e $F(M)=\tilde F(M\times\{0\})$.</p>
  <p><b>La fetta.</b> Nelle carte prodotto $M\times\{0\}$ si legge come un pezzo del sottospazio proprio $\mathbb{R}^{m}\times\{0\}$, quindi ha misura nulla.</p>
  <p><b>Il trasporto.</b> In ogni carta di $N$, l’insieme $\psi(F(M)\cap V)$ è unione numerabile delle immagini, tramite le espressioni in carte di $\tilde F$, di insiemi di misura nulla di $\mathbb{R}^{n}$; sono mappe lisce fra spazi della stessa dimensione, quindi le immagini hanno misura nulla, e l’unione pure.</p>
  <p><b>Il senso.</b> È il Corollario 2.8.9 di Abate-Tovena, e il Lee lo propone come Problem 6-1 con lo stesso suggerimento. Il trucco, alzare la dimensione del dominio con coordinate che la mappa ignora, è ciò che rende applicabile un teorema scritto per dimensioni uguali.</p>`
},

{ num:'gd-08-c', sezione:'gd-08',
  title:R`Controlla di aver capito — gd-08`,
  fonte:R`domande di controllo sul movimento gd-08`,
  prefisso:'Risposta',
  testo:R`
  <ol>
  <li>Un valore $c$ non assunto da $F$ è regolare o critico?</li>
  <li>Perché «$c$ è un valore regolare» è una condizione sufficiente, ma non necessaria, perché un insieme di livello $F^{-1}(c)\subseteq\mathbb{R}^{N}$ sia una varietà?</li>
  <li>Su una varietà non c’è una misura di Lebesgue: che cosa vuol dire che un sottoinsieme ha misura nulla, e perché la definizione non dipende dalle carte?</li>
  <li>Perché il teorema di Sard garantisce che i valori regolari esistano, e anzi siano densi?</li>
  </ol>`,
  indizi:[
   {label:R`domanda 1`, body:R`<b>Regolare</b>, per vacuità: la condizione «per ogni $p\in F^{-1}(c)$ il differenziale è suriettivo» è soddisfatta quando la fibra è vuota. E gli enunciati sui livelli regolari restano veri, perché l'insieme vuoto è una varietà di qualunque dimensione. <b>Sembra un cavillo e serve</b>: nel teorema di Sard si afferma che quasi ogni valore è regolare, e senza questa convenzione bisognerebbe escludere a mano i valori non assunti.`},
   {label:R`domanda 2`, body:R`Perché la conclusione può valere anche dove l'ipotesi cade: l'insieme $\{y^{3}=x^{3}\}$ ha gradiente nullo nell'origine ed è una retta, quindi una varietà. <b>Il teorema fornisce un certificato, non una caratterizzazione</b>: quando il certificato manca bisogna guardare l'insieme con altri strumenti, tipicamente un argomento di connessione locale.`},
   {label:R`domanda 3`, body:R`$A\subseteq M$ ha misura nulla se, per ogni carta $(U,\varphi)$, l’insieme $\varphi(A\cap U)$ ha misura nulla in $\mathbb{R}^{n}$. Non dipende dalle carte perché le transizioni sono diffeomorfismi fra aperti di $\mathbb{R}^{n}$, e un’applicazione di classe $C^{1}$ manda insiemi di misura nulla in insiemi di misura nulla: localmente è lipschitziana, e allunga un cubo al più di un fattore costante. <b>Si parla di misura nulla senza avere una misura</b>, ed è esattamente quello che serve per enunciare Sard.`},
   {label:R`domanda 4`, body:R`Sard dice che l’insieme dei valori critici ha misura nulla nel codominio. Un insieme di misura nulla non contiene nessun aperto non vuoto, perché in una carta un aperto contiene una palla, che ha misura positiva; quindi il suo complementare è denso. <b>I valori regolari sono densi</b>, e in particolare esistono: una fibra regolare si trova sempre, anche quando non se ne sa scrivere nessuna.`}
  ],
},

{ num:'f4-02', sezione:'gd-08b',
  title:R`Le cubiche $y^{2}=x^{3}-3x+\lambda$: quando sono sottovarietà, e la superficie che le contiene tutte`,
  fonte:'Foglio 4, esercizio 2 · usa: sottovarietà, valori regolari, immersioni, carte di una sottovarietà',
  testo:R`
  <p>Per ogni $\lambda\in\mathbb{R}$ sia
  $$C_\lambda=\{(x,y)\in\mathbb{R}^{2}\ :\ y^{2}=x^{3}-3x+\lambda\}.$$</p>
  <p><b>(i)</b> Per quali valori di $\lambda$ l’insieme $C_\lambda$ è una sottovarietà chiusa di $\mathbb{R}^{2}$? Per quali è l’immagine di un’immersione $\mathbb{R}\to\mathbb{R}^{2}$ pur non essendo una sottovarietà? Si disegnino le curve $C_\lambda$ nei vari casi: quante componenti connesse hanno?</p>
  <p><b>(ii)</b> Si lasci variare anche $\lambda$ e si consideri
  $$S=\{(x,y,\lambda)\in\mathbb{R}^{3}\ :\ y^{2}=x^{3}-3x+\lambda\}.$$
  Si dimostri che $S$ è una sottovarietà chiusa di $\mathbb{R}^{3}$ di dimensione $2$, diffeomorfa a $\mathbb{R}^{2}$.</p>
  <p><b>(iii)</b> Sia $\pi:S\to\mathbb{R}$ la restrizione della proiezione $(x,y,\lambda)\mapsto\lambda$, così che le fibre di $\pi$ sono le curve $C_\lambda$. Tramite il diffeomorfismo del punto (ii), $\pi$ diventa una funzione liscia $g:\mathbb{R}^{2}\to\mathbb{R}$: quale? Se ne trovino i punti critici e i valori critici, e si ritrovi così, col teorema sugli insiemi di livello dei valori regolari, una parte della risposta a (i).</p>`,
  serve:R`
  <p><b>Sottovarietà</b> (è la definizione del docente: prima le equazioni, poi le carte). Sia $M$ una varietà di dimensione $n$, $S\subseteq M$ e $1\le c\le n$. $S$ è una <b>sottovarietà localmente chiusa di codimensione $c$</b> se per ogni $p\in S$ esistono un intorno aperto $U$ di $p$ in $M$ e un’applicazione liscia $f=(f_1,\dots,f_c):U\to\mathbb{R}^{c}$ tali che</p>
  <p>(a) $S\cap U=f^{-1}(0)$; &nbsp; (b) $d_qf:T_{M,q}\to\mathbb{R}^{c}$ è suriettivo per ogni $q\in S\cap U$.</p>
  <p>È una <b>sottovarietà chiusa</b> se la stessa condizione vale per ogni $p\in M$, non solo per $p\in S$; equivalentemente, se è localmente chiusa ed è un chiuso di $M$. Il numero $n-c$ è la dimensione di $S$. In parole: vicino a ogni suo punto, $S$ è l’insieme degli zeri comuni di $c$ funzioni le cui linearizzazioni sono linearmente indipendenti lungo $S$.</p>
  <p><b>Valori regolari.</b> $q\in N$ è un valore regolare di $F:M\to N$ se $d_pF$ è suriettivo per ogni $p\in F^{-1}(q)$. Un punto $p$ in cui $d_pF$ non è suriettivo è un punto critico, e la sua immagine un valore critico.</p>
  <p><b>Insiemi di livello.</b> Se $q$ è un valore regolare di $F:M\to N$, con $\dim N=k\ge1$, e $F^{-1}(q)\neq\emptyset$, allora $F^{-1}(q)$ è una sottovarietà chiusa di $M$ di codimensione $k$.</p>
  <p><b>Immersioni.</b> $F:M\to N$ è un’immersione se $d_pF$ è iniettivo per ogni $p$. Una curva $\gamma:\mathbb{R}\to\mathbb{R}^{2}$ è un’immersione se e solo se $\gamma'(t)\neq0$ per ogni $t$.</p>
  <p><b>Le carte di una sottovarietà.</b> Se $(V,\psi)$ è una carta di $M$ con $S\cap V=\{q\in V:\ \psi_{k+1}(q)=\dots=\psi_n(q)=0\}$ (una <i>carta a fetta</i>), allora $(\psi_1,\dots,\psi_k)$ ristretta a $S\cap V$ è una carta di $S$. Con queste carte $S$ è una varietà e l’inclusione $S\hookrightarrow M$ è liscia.</p>`,
  indizi:[
   {label:'Dove può andare storto', body:R`
   <p>$C_\lambda$ è già scritto come insieme di zeri: $C_\lambda=f_\lambda^{-1}(0)$ con
   $$f_\lambda(x,y)=y^{2}-x^{3}+3x-\lambda .$$
   La definizione chiede un’equazione il cui differenziale sia suriettivo <b>lungo l’insieme</b>. Qui $c=1$, il bersaglio è $\mathbb{R}$, e un’applicazione lineare a valori in $\mathbb{R}$ è suriettiva se e solo se non è nulla. Quindi la domanda «è una sottovarietà?» si riduce a una sola cosa da guardare: <b>in quali punti di $C_\lambda$ il differenziale di $f_\lambda$ si annulla?</b> Dove non si annulla mai, il teorema sugli insiemi di livello chiude il discorso.</p>
   <p>Prova a calcolare $df_\lambda$ e a chiederti quali dei suoi zeri stanno su $C_\lambda$.</p>`},
   {label:'I due valori sospetti', body:R`
   <p>Nella carta identica la matrice di $d_{(x,y)}f_\lambda$ è la riga delle derivate parziali,
   $$d_{(x,y)}f_\lambda=\big(3-3x^{2}\ \ \ 2y\big),$$
   che si annulla solo in $(1,0)$ e in $(-1,0)$, qualunque sia $\lambda$. Resta da chiedersi quando quei due punti stanno sulla curva:
   $$f_\lambda(1,0)=2-\lambda,\qquad f_\lambda(-1,0)=-2-\lambda .$$
   Quindi $(1,0)\in C_\lambda$ solo per $\lambda=2$, e $(-1,0)\in C_\lambda$ solo per $\lambda=-2$.</p>
   <p>Per $\lambda\neq\pm2$ il valore $0$ è regolare per $f_\lambda$, e $C_\lambda\neq\emptyset$ (per $x$ grande $x^{3}-3x+\lambda>0$, e c’è un $y$): <b>$C_\lambda$ è una sottovarietà chiusa di codimensione $1$</b>.</p>
   <p>Per $\lambda=\pm2$ attenzione: $f_\lambda$ è un’equazione cattiva nel punto sospetto, ma <b>un’equazione cattiva non dimostra niente</b>. L’asse $y$ è $\{x^{2}=0\}$, con differenziale nullo dappertutto, ed è una sottovarietà: basta usare $x$ invece di $x^{2}$. Bisogna guardare l’insieme da vicino.</p>`},
   {label:'Guardare vicino al punto sospetto: fattorizzare', body:R`
   <p>Per $\lambda=\pm2$ il polinomio ha una radice doppia, ed è proprio l’ascissa del punto sospetto:
   $$x^{3}-3x+2=(x-1)^{2}(x+2),\qquad x^{3}-3x-2=(x+1)^{2}(x-2).$$</p>
   <p><b>$\lambda=2$.</b> $y^{2}=(x-1)^{2}(x+2)$. Vicino a $x=1$ il fattore $x+2$ vale circa $3>0$, quindi $y=\pm(x-1)\sqrt{x+2}$: <b>due rami lisci che si attraversano</b> in $(1,0)$, con pendenze $\pm\sqrt3$. Una croce.</p>
   <p><b>$\lambda=-2$.</b> $y^{2}=(x+1)^{2}(x-2)$. Vicino a $x=-1$ il fattore $x-2$ vale circa $-3<0$: il secondo membro è $\le0$ e si annulla solo per $x=-1$. Quindi vicino a $(-1,0)$ la curva è <b>il solo punto $(-1,0)$</b>, isolato, e il resto di $C_{-2}$ vive in $x\ge2$.</p>`},
   {label:'Perché la croce e il punto isolato non sono sottovarietà', body:R`
   <p>La definizione fissa <b>una sola</b> codimensione $c$ per tutti i punti. Una sottovarietà di $\mathbb{R}^{2}$ ha quindi codimensione $1$ (vicino a ogni punto una carta a fetta la raddrizza su un intervallo) oppure codimensione $2$ (allora è fatta di punti isolati).</p>
   <p><b>La croce, $\lambda=2$.</b> $(1,0)$ non è isolato, quindi dovrebbe essere $c=1$, e vicino a $(1,0)$ l’insieme dovrebbe essere omeomorfo a un intervallo. Ma togliendo $(1,0)$ da un piccolo intorno connesso della croce restano <b>quattro</b> pezzi, mentre togliendo un punto da un intervallo ne restano <b>due</b>. Lì non è nemmeno una varietà topologica di dimensione $1$.</p>
   <p><b>Il punto isolato, $\lambda=-2$.</b> In $(-1,0)$ l’insieme è isolato, e con $c=1$ è impossibile: la fetta di una carta a fetta è un intervallo aperto, quindi infiniti punti. Con $c=2$ è impossibile nei punti del ramo $x\ge2$, che non sono isolati. Nessuna codimensione va bene per tutti i punti.</p>`},
   {label:'L’immersione che passa due volte per il nodo', body:R`
   <p>Per $\lambda=2$ si parametrizza la croce con <b>le rette per il punto doppio</b>: si pone $y=t(x-1)$. Sostituendo, $t^{2}(x-1)^{2}=(x-1)^{2}(x+2)$, cioè, fuori dal nodo, $x=t^{2}-2$. Quindi
   $$\gamma(t)=\big(t^{2}-2,\ t^{3}-3t\big).$$
   Si verifica che $\gamma(t)$ soddisfa $y^{2}=x^{3}-3x+2$ per ogni $t$, e l’immagine è tutta $C_2$: $x=t^{2}-2$ prende tutti i valori $\ge-2$, ed è esattamente lì che vive $C_2$.</p>
   <p>È un’immersione: $\gamma'(t)=(2t,\ 3t^{2}-3)$, e le due componenti non si annullano insieme (la prima solo in $t=0$, dove la seconda vale $-3$). Non è iniettiva: $\gamma(\sqrt3)=\gamma(-\sqrt3)=(1,0)$, e le due velocità in quel punto, $(2\sqrt3,6)$ e $(-2\sqrt3,6)$, sono le direzioni dei due rami, di pendenza $\pm\sqrt3$. <b>È la situazione dell’otto</b>: un’immersione la cui immagine non è una sottovarietà perché ripassa da un punto con un’altra velocità.</p>
   <p>Per $\lambda=-2$ nessuna immersione $\mathbb{R}\to\mathbb{R}^{2}$ ha immagine $C_{-2}$: l’immagine di $\mathbb{R}$, che è connesso, è connessa, e $C_{-2}$ non lo è.</p>`},
   {label:'Le componenti connesse, e il disegno', body:R`
   <p>$C_\lambda$ sta sopra gli $x$ con $x^{3}-3x+\lambda\ge0$, e sopra ciascuno di essi ha i due punti $y=\pm\sqrt{x^{3}-3x+\lambda}$ (uno solo dove il polinomio si annulla). Le componenti dipendono quindi da quante radici reali ha la cubica, cioè dal segno del suo discriminante
   $$\Delta=108-27\lambda^{2}.$$</p>
   <ul>
    <li>$|\lambda|<2$: tre radici reali $r_1\lt r_2\lt r_3$, il polinomio è $\ge0$ su $[r_1,r_2]\cup[r_3,+\infty)$: un <b>ovale</b> e un <b>ramo illimitato</b>, due componenti.</li>
    <li>$|\lambda|>2$: una sola radice, un solo ramo illimitato, una componente.</li>
    <li>$\lambda=2$: l’ovale e il ramo si toccano nel nodo, una componente.</li>
    <li>$\lambda=-2$: l’ovale si è ristretto a un punto, due componenti (il punto e il ramo).</li>
   </ul>
   <div data-figura="livelli"></div>`},
   {label:'(ii) $S$ è un grafico', body:R`
   <p>Si risolve rispetto alla variabile che compare linearmente: $(x,y,\lambda)\in S$ se e solo se
   $$\lambda=y^{2}-x^{3}+3x=:g(x,y).$$
   $S$ è il grafico di $g$, cioè l’insieme degli zeri di $h(x,y,\lambda)=\lambda-g(x,y)$, e
   $$d h=\big(3x^{2}-3\ \ \ -2y\ \ \ 1\big)\neq0\quad\text{in ogni punto},$$
   perché l’ultima componente è $1$. Una sola equazione definisce $S$ su tutto $\mathbb{R}^{3}$ con differenziale suriettivo ovunque: $S$ è una <b>sottovarietà chiusa di codimensione $1$</b>, cioè di dimensione $2$.</p>
   <p>Per il diffeomorfismo con $\mathbb{R}^{2}$ si usano le carte di una sottovarietà. La mappa $\psi(x,y,\lambda)=\big(x,y,h(x,y,\lambda)\big)$ è un diffeomorfismo di $\mathbb{R}^{3}$ in sé (l’inversa è $(x,y,z)\mapsto(x,y,z+g(x,y))$), e $S=\{\psi_3=0\}$: è una carta a fetta <b>globale</b>. Allora $(\psi_1,\psi_2)$, cioè la proiezione $(x,y,\lambda)\mapsto(x,y)$, è una carta di $S$ definita su tutta $S$ e con immagine tutto $\mathbb{R}^{2}$. Quindi $S$ è diffeomorfa a $\mathbb{R}^{2}$, e il diffeomorfismo inverso è
   $$\Phi:\mathbb{R}^{2}\to S,\qquad \Phi(x,y)=\big(x,y,g(x,y)\big).$$</p>`},
   {label:'(iii) La proiezione diventa $g$', body:R`
   <p>$\pi\circ\Phi(x,y)=g(x,y)=y^{2}-x^{3}+3x$: nella carta globale di $S$, l’altezza $\lambda$ è proprio $g$. Le fibre $\pi^{-1}(\lambda)$, lette in $\mathbb{R}^{2}$, sono gli insiemi di livello $g^{-1}(\lambda)=C_\lambda$.</p>
   <p>Punti critici: $dg=\big(3-3x^{2}\ \ \ 2y\big)$ si annulla in $(1,0)$ e $(-1,0)$; valori critici $g(1,0)=2$ e $g(-1,0)=-2$. Per ogni altro $\lambda$ il teorema sugli insiemi di livello dice che $C_\lambda=g^{-1}(\lambda)$ è una sottovarietà chiusa di $\mathbb{R}^{2}$: è la prima metà di (i).</p>
   <p><b>Che cosa il teorema non dice.</b> Va in una direzione sola: un valore regolare dà una sottovarietà, ma un valore critico non dà per forza una non-sottovarietà. Che $C_{\pm2}$ non siano sottovarietà l’hanno mostrato gli indizi 3 e 4 guardando l’insieme, non l’equazione. La figura dell’indizio 6 è $S$ vista dall’alto: le curve singolari stanno esattamente sopra i due valori critici.</p>`}
  ],
  costruzione:R`
  <p><b>(i)</b> $C_\lambda=f_\lambda^{-1}(0)$ con $f_\lambda=y^{2}-x^{3}+3x-\lambda$; il differenziale è nullo solo in $(\pm1,0)$, e $(1,0)\in C_\lambda$ se e solo se $\lambda=2$, $(-1,0)\in C_\lambda$ se e solo se $\lambda=-2$.</p>
  <ul>
   <li>$\lambda\neq\pm2$: $0$ è un valore regolare di $f_\lambda$ e $C_\lambda\neq\emptyset$, quindi $C_\lambda$ è una sottovarietà chiusa di $\mathbb{R}^{2}$ di dimensione $1$.</li>
   <li>$\lambda=2$: $C_2=\{y^{2}=(x-1)^{2}(x+2)\}$ ha in $(1,0)$ un nodo, due rami che si attraversano. Lì non è una varietà topologica di dimensione $1$, e non può avere codimensione $2$ perché il punto non è isolato: non è una sottovarietà. È però l’immagine dell’immersione $t\mapsto(t^{2}-2,\ t^{3}-3t)$, che passa due volte per il nodo, a $t=\pm\sqrt3$.</li>
   <li>$\lambda=-2$: $C_{-2}=\{(-1,0)\}\cup\{y^{2}=(x+1)^{2}(x-2),\ x\ge2\}$. Il punto isolato impone codimensione $2$, il ramo codimensione $1$: non è una sottovarietà. Essendo sconnesso, non è l’immagine di un’immersione di $\mathbb{R}$.</li>
   <li>Componenti connesse: due per $|\lambda|<2$ (ovale e ramo) e per $\lambda=-2$ (punto e ramo); una per $|\lambda|>2$ e per $\lambda=2$.</li>
  </ul>
  <p><b>(ii)</b> $S=\{h=0\}$ con $h=\lambda-g(x,y)$ e $g=y^{2}-x^{3}+3x$. Siccome $\partial h/\partial\lambda=1$, $dh$ non si annulla mai: $S$ è una sottovarietà chiusa di codimensione $1$ di $\mathbb{R}^{3}$. La carta a fetta globale $\psi=(x,y,h)$ dà la carta globale $(x,y)$ di $S$, quindi $\Phi(x,y)=(x,y,g(x,y))$ è un diffeomorfismo $\mathbb{R}^{2}\to S$.</p>
  <p><b>(iii)</b> $\pi\circ\Phi=g$; i punti critici sono $(\pm1,0)$ e i valori critici $\pm2$. Per $\lambda\neq\pm2$ il teorema sugli insiemi di livello dà che $C_\lambda=g^{-1}(\lambda)$ è una sottovarietà chiusa: è la parte di (i) che il teorema ritrova. Sui valori critici il teorema tace, e la risposta viene dall’analisi diretta dell’insieme.</p>`,
  figure:{
   livelli:{
    plots:[{kind:'contour', f:'y*y-x*x*x+3*x', xr:[-3,3.4], yr:[-3.6,3.6], height:400,
            levels:[-3,-1,0,1,3], col:'#5eead4', label:'livelli regolari: λ = −3, −1, 0, 1, 3',
            overlays:[{f:'y*y-x*x*x+3*x', levels:[-2,2], col:'#ff6b6b', label:'livelli critici: λ = ±2', width:2.6}],
            marks:[{x:1, y:0, col:'#ff6b6b'}, {x:-1, y:0, col:'#ff6b6b'}],
            title:'Le curve Cλ sono i livelli di g(x,y) = y² − x³ + 3x'}],
    leggi:R`Ogni curva è un $C_\lambda$, cioè un livello di $g(x,y)=y^{2}-x^{3}+3x$. In chiaro i livelli regolari: per $-2<\lambda<2$ un ovale attorno a $(-1,0)$ e un ramo, per $|\lambda|>2$ un ramo solo. In rosso i due livelli critici: a $\lambda=2$ l’ovale tocca il ramo, e lo tocca nel nodo $(1,0)$; a $\lambda=-2$ l’ovale si è ristretto al punto $(-1,0)$. I due punti rossi sono il nodo $(1,0)$ e il punto isolato $(-1,0)$: il secondo va segnato a mano, perché un livello fatto di un solo punto non si vede come curva. È la superficie $S$ vista dall’alto, affettata dai piani $\lambda=$ costante.`
   }
  }
},

{ num:'f4-06', sezione:'gd-08b',
  title:R`Una mappa che cade in una sottovarietà è liscia verso di essa`,
  fonte:'Foglio 4, esercizio 6 · usa: sottovarietà, carte adattate, topologia di sottospazio',
  testo:R`
  <p>Sia $S\subseteq M$ una sottovarietà localmente chiusa, con la sua struttura di sottovarietà, e sia $F:Y\to M$ un’applicazione liscia, definita su una varietà differenziabile $Y$, tale che $F(Y)\subseteq S$. Si dimostri che $F:Y\to S$ è liscia.</p>
  <p><i>Suggerimento del docente:</i> si usino le carte adattate (Lemma 3.1 delle note).</p>`,
  serve:R`
  <p><b>Carte adattate</b> (Lemma 3.1 delle note, «slice charts»). Sia $S\subseteq M$ una sottovarietà localmente chiusa di codimensione $c$, con $\dim M=n$ e $k=n-c$. Per ogni $p\in S$ c’è una carta $(V,\psi)$ di $M$ centrata in $p$ tale che $S\cap V=\{q\in V:\ \psi_{k+1}(q)=\dots=\psi_n(q)=0\}$, cioè
  $$\psi(S\cap V)=\psi(V)\cap\big(\mathbb{R}^{k}\times\{0\}\big).$$</p>
  <p><b>La struttura di sottovarietà</b> (Proposizione 3.2 delle note). $S$ ha la topologia di sottospazio: i suoi aperti sono gli insiemi $S\cap W$ con $W$ aperto di $M$. Detta $\pi:\mathbb{R}^{n}\to\mathbb{R}^{k}$ la proiezione sulle prime $k$ coordinate, le carte $\psi_S=\pi\circ\psi|_{S\cap V}$, al variare delle carte adattate, formano un atlante liscio di $S$.</p>
  <p><b>Mappe lisce.</b> $G:Y\to Z$ è liscia se è continua e se le sue espressioni in carte di $Y$ e di $Z$ sono lisce.</p>`,
  indizi:[
   {label:'Due cose da dimostrare, e una è topologica', body:R`
   <p>Liscia, per una mappa fra varietà, vuol dire due cose: <b>continua</b>, e <b>liscia in carta</b>. La seconda è un conto locale. La prima no: $F$ è continua come mappa verso $M$, e bisogna dimostrare che lo è verso $S$, che ha la sua topologia. Prova a chiederti quale sia, e se la cosa sia automatica.</p>`},
   {label:'La continuità: qui serve la topologia di sottospazio', body:R`
   <p>Un aperto di $S$ è della forma $S\cap W$ con $W$ aperto di $M$. Siccome $F(Y)\subseteq S$,
   $$F^{-1}(S\cap W)=F^{-1}(W),$$
   che è aperto in $Y$ perché $F:Y\to M$ è continua. Quindi $F:Y\to S$ è continua.</p>
   <p><b>L’argomento usa davvero che $S$ abbia la topologia di sottospazio</b>, e senza di essa l’enunciato è falso. L’otto $\beta(t)=(\sin2t,\ \sin t)$, $t\in(-\pi,\pi)$, è l’immagine di un’immersione iniettiva; si dia all’otto la topologia dell’intervallo, trasportata da $\beta$. La curva $G(s)=(-\sin2s,\ \sin s)$ sta nell’otto per $s$ vicino a $0$: per $s\gt0$ è $\beta(\pi-s)$, per $s\lt0$ è $\beta(-\pi-s)$, e $G(0)=\beta(0)$ è il punto doppio. Per $s\neq0$ piccolo, però, $G(s)$ arriva al punto doppio lungo il ramo che viene dalle estremità dell’intervallo, cioè lontano da $\beta(0)$ nella topologia trasportata: la controimmagine dell’intorno $\beta\big((-\varepsilon,\varepsilon)\big)$ contiene $0$ e nessun altro punto vicino a $0$. <b>$G$ è liscia verso $\mathbb{R}^{2}$ e non è nemmeno continua verso l’otto</b>.</p>`},
   {label:'La liscezza: leggere $F$ in una carta adattata', body:R`
   <p>Sia $y\in Y$ e $q=F(y)\in S$. Si prende una carta adattata $(V,\psi)$ di $M$ in $q$, e la carta $\psi_S=\pi\circ\psi|_{S\cap V}$ di $S$. L’insieme $U=F^{-1}(V)$ è un intorno aperto di $y$, e su $U$
   $$\psi_S\circ F|_U=\pi\circ\big(\psi\circ F|_U\big).$$
   A destra c’è $\psi\circ F|_U$, l’espressione di $F:Y\to M$ nella carta $\psi$, che è liscia se letta in una carta di $Y$, seguita dalla proiezione lineare $\pi$. <b>L’espressione di $F$ nelle carte di $S$ è liscia</b>, e con la continuità questo chiude.</p>
   <p>L’argomento non ha mai usato che $F$ sia un’immersione o abbia rango costante: <b>basta che l’immagine stia in $S$</b>.</p>`},
   {label:'A che cosa serve', body:R`
   <p>È lo strumento che si usa ogni volta che una mappa naturale va a finire in una sottovarietà: il prodotto e l’inversa di un gruppo di matrici (esercizio 7), la mappa $\rho:S^{3}\to SO(3)$ dell’esercizio 10. In tutti i casi si calcola nello spazio ambiente, dove le formule sono polinomi, e poi si restringe il codominio.</p>`}
  ],
  costruzione:R`
  <p><b>Continuità.</b> Gli aperti di $S$ sono gli $S\cap W$ con $W$ aperto di $M$, e la loro controimmagine è $F^{-1}(W)$ perché $F(Y)\subseteq S$: è aperta, quindi $F:Y\to S$ è continua.</p>
  <p><b>Liscezza.</b> Dato $y\in Y$, si sceglie una carta adattata $(V,\psi)$ di $M$ in $F(y)$. Su $U=F^{-1}(V)$ l’espressione di $F$ nella carta $\psi_S$ è la proiezione $\pi$ composta con l’espressione di $F:Y\to M$ nella carta $\psi$, che è liscia. Quindi $F:Y\to S$ è liscia.</p>
  <p><b>Dove serve l’ipotesi.</b> La continuità usa che $S$ abbia la topologia di sottospazio: per l’immagine di un’immersione iniettiva con la topologia trasportata dal dominio, come l’otto, l’enunciato è falso.</p>`
},

{ num:'f4-07', sezione:'gd-08b',
  title:R`$SL(n,\mathbb{R})$ e $O(n)$ sono gruppi di Lie, e $O(n)$ è compatto`,
  fonte:'Foglio 4, esercizio 7 · usa: luoghi di zeri, il codominio giusto, l’esercizio 6',
  testo:R`
  <p>Un gruppo di Lie è un gruppo dotato di una struttura di varietà differenziabile per cui la moltiplicazione e l’inversione sono lisce.</p>
  <p><b>(i)</b> $SL(n,\mathbb{R})$ è una sottovarietà chiusa di $M_n(\mathbb{R})$ di dimensione $n^{2}-1$ (Esempio 2.9 delle note). Si dimostri, usando l’esercizio 6, che è un gruppo di Lie.</p>
  <p><b>(ii)</b> Si dimostri che il gruppo ortogonale $O(n)=\{A\in M_n(\mathbb{R}):\ A^{T}A=\mathrm{Id}\}$ è una sottovarietà chiusa e compatta di $M_n(\mathbb{R})$ di dimensione $n(n-1)/2$, e che è un gruppo di Lie. Si verifichi poi che $SO(n)=O(n)\cap SL(n,\mathbb{R})$ è aperto e chiuso in $O(n)$.</p>
  <p><i>Suggerimento del docente per (ii):</i> si consideri $f(A)=A^{T}A-\mathrm{Id}$, a valori nello spazio delle matrici simmetriche.</p>`,
  serve:R`
  <p><b>Luoghi di zeri globali.</b> Se $f$ è liscia su tutta la varietà $M$, a valori in uno spazio vettoriale di dimensione $c$, e $d_pf$ è suriettivo in ogni punto di $S=f^{-1}(0)\neq\emptyset$, allora $S$ è una sottovarietà <b>chiusa</b> di codimensione $c$.</p>
  <p><b>L’esercizio 6.</b> Se $F:Y\to M$ è liscia e $F(Y)\subseteq S$, con $S$ sottovarietà localmente chiusa di $M$, allora $F:Y\to S$ è liscia.</p>
  <p><b>Prodotti.</b> Il prodotto di due varietà è una varietà, e il prodotto di due mappe lisce è liscio.</p>`,
  indizi:[
   {label:'(i) Il prodotto e l’inversa, calcolati in $M_n(\mathbb{R})$', body:R`
   <p>La moltiplicazione $\mu:M_n(\mathbb{R})\times M_n(\mathbb{R})\to M_n(\mathbb{R})$ ha per entrate dei polinomi nelle entrate dei fattori, quindi è liscia. Ristretta a $SL(n)\times SL(n)$ è $\mu\circ(\iota\times\iota)$, liscia, e cade in $SL(n)$ perché $\det(AB)=\det A\det B=1$. Per l’esercizio 6 è liscia come mappa verso $SL(n)$.</p>
   <p>Per l’inversa conviene <b>non</b> scrivere $A^{-1}$, che è una funzione razionale delle entrate: su $SL(n)$ vale $A^{-1}=\operatorname{adj}(A)$, perché $A\operatorname{adj}(A)=\det(A)\,\mathrm{Id}$ e $\det A=1$. L’aggiunta ha per entrate dei minori, cioè dei polinomi: è liscia su tutto $M_n(\mathbb{R})$, e ristretta a $SL(n)$ cade in $SL(n)$. Ancora l’esercizio 6.</p>`},
   {label:'(ii) Il codominio giusto, e il differenziale', body:R`
   <p>$A^{T}A$ è sempre simmetrica, quindi $f(A)=A^{T}A-\mathrm{Id}$ prende valori in $\mathrm{Sym}_n(\mathbb{R})$, di dimensione $n(n+1)/2$. <b>Prenderla a valori in $M_n(\mathbb{R})$ sarebbe l’errore tipico</b>: il differenziale cadrebbe sempre nelle simmetriche, non sarebbe mai suriettivo, e il criterio non si potrebbe applicare. Derivando lungo la curva $t\mapsto A+tH$:
   $$d_Af(H)=\frac{d}{dt}\Big|_{t=0}(A+tH)^{T}(A+tH)=A^{T}H+H^{T}A.$$</p>`},
   {label:'(ii) La suriettività: una preimmagine esplicita', body:R`
   <p>Sia $A\in O(n)$ e sia $S$ simmetrica. Si cerca $H$ con $A^{T}H+H^{T}A=S$, e la prova è $H=\tfrac12AS$:
   $$A^{T}\big(\tfrac12AS\big)+\big(\tfrac12AS\big)^{T}A=\tfrac12A^{T}A\,S+\tfrac12S^{T}A^{T}A=\tfrac12S+\tfrac12S=S,$$
   dove si sono usati $A^{T}A=\mathrm{Id}$ e $S^{T}=S$. Quindi $d_Af$ è suriettivo in ogni punto di $O(n)=f^{-1}(0)$, che è un luogo di zeri globale: <b>una sottovarietà chiusa</b>, di dimensione
   $$n^{2}-\frac{n(n+1)}{2}=\frac{n(n-1)}{2}.$$</p>`},
   {label:'(ii) La compattezza', body:R`
   <p>$O(n)$ è chiuso in $M_n(\mathbb{R})\cong\mathbb{R}^{n^{2}}$. È anche limitato: la somma dei quadrati delle entrate di $A$ è la traccia di $A^{T}A$, e
   $$\sum_{i,j}a_{ij}^{2}=\operatorname{tr}(A^{T}A)=\operatorname{tr}(\mathrm{Id})=n,$$
   quindi $O(n)$ sta sulla sfera di raggio $\sqrt n$ di $\mathbb{R}^{n^{2}}$. Chiuso e limitato, quindi compatto per Heine-Borel. <b>Il conto della dimensione non dice nulla sulla compattezza</b>, che va guardata a parte: $SL(n)$, per esempio, non è limitato, perché contiene le matrici $\mathrm{diag}(t,1/t,1,\dots,1)$ per ogni $t\neq0$.</p>`},
   {label:'(ii) Gruppo di Lie, e $SO(n)$', body:R`
   <p>Il prodotto si tratta come in (i): $(AB)^{T}AB=B^{T}A^{T}AB=B^{T}B=\mathrm{Id}$, quindi il prodotto di due ortogonali è ortogonale, e l’esercizio 6 conclude. L’inversa è $A^{-1}=A^{T}$, lineare.</p>
   <p>Per $SO(n)$: da $A^{T}A=\mathrm{Id}$ segue $\det(A)^{2}=\det(A^{T}A)=1$, quindi $\det:O(n)\to\{-1,1\}$ è continua a valori in un insieme discreto. $SO(n)=\det^{-1}(1)$ è controimmagine di un insieme che in $\{-1,1\}$ è aperto e chiuso: <b>è aperto e chiuso in $O(n)$</b>. Non è tutto $O(n)$, perché $\mathrm{diag}(-1,1,\dots,1)$ è ortogonale con determinante $-1$.</p>
   <p><i>Per i fisici:</i> $\dim SO(3)=3\cdot2/2=3$, i tre angoli di Eulero di un corpo rigido con un punto fisso.</p>`}
  ],
  costruzione:R`
  <p><b>(i)</b> Prodotto e aggiunta sono polinomiali su $M_n(\mathbb{R})$; ristretti a $SL(n)\times SL(n)$ e a $SL(n)$ sono lisci e cadono in $SL(n)$, e su $SL(n)$ l’aggiunta è l’inversa. Per l’esercizio 6 sono lisci verso $SL(n)$: è un gruppo di Lie.</p>
  <p><b>(ii)</b> Con $f(A)=A^{T}A-\mathrm{Id}$ a valori in $\mathrm{Sym}_n$, il differenziale $d_Af(H)=A^{T}H+H^{T}A$ è suriettivo in ogni $A\in O(n)$, perché $\tfrac12AS$ è una preimmagine di $S$. Quindi $O(n)$ è una sottovarietà chiusa di dimensione $n(n-1)/2$; è limitata perché la somma dei quadrati delle entrate vale $n$, dunque compatta. Prodotto e trasposta conservano $O(n)$, e l’esercizio 6 dà la liscezza: è un gruppo di Lie. Infine $\det$ vale $\pm1$ su $O(n)$, e $SO(n)=\det^{-1}(1)$ è aperto e chiuso.</p>`
},

{ num:'f4-11a', sezione:'gd-08b',
  title:R`Lo spazio tangente alla sfera, per due strade`,
  fonte:R`Foglio 4, esercizio 11 (i), con un secondo modo · usa: il tangente come nucleo (Proposizione 4.1 delle note)`,
  testo:R`Calcola $T_{S^2,p}$ per $p\in S^{2}\subset\mathbb{R}^{3}$ in due modi: (a) come sottospazio di $\mathbb{R}^{3}$, usando che $S^{2}$ è un insieme di livello; (b) usando la carta stereografica. Verifica che danno lo stesso. Il foglio lo chiede per ogni $n$: per $S^{n}\subset\mathbb{R}^{n+1}$ il conto con l’ambiente è lo stesso, e dà $T_{S^n,p}=p^{\perp}$.`,
  indizi:[
   {label:R`Con l’ambiente`, body:R`
    <p>$S^{2}=F^{-1}(1)$ con $F(x)=|x|^{2}$. Una curva $\gamma$ sulla sfera soddisfa $|\gamma(t)|^{2}=1$; derivando in $t=0$:</p>
    $2\,\langle\gamma(0),\dot\gamma(0)\rangle=0\quad\Longrightarrow\quad \dot\gamma(0)\perp p.$
    <p>Quindi $T_{S^2,p}=\{v\in\mathbb{R}^{3}:\langle v,p\rangle=0\}=p^{\perp}$, <b>il piano ortogonale al raggio</b>, di dimensione $2$. Vale la pena notare che l'inclusione «$\subseteq$» è quella appena dimostrata, mentre «$\supseteq$» richiede di esibire, per ogni $v\perp p$, una curva sulla sfera con quella velocità — e basta il cerchio massimo $\gamma(t)=p\cos(|v|t)+\frac{v}{|v|}\sin(|v|t)$, che sta sulla sfera e ha $\dot\gamma(0)=v$. <b>Le due inclusioni si dimostrano con tecniche diverse</b>: una derivando il vincolo, l'altra costruendo curve, ed è tipico dei conti sugli spazi tangenti. <b>È la regola generale, la Proposizione 4.1 delle note</b>: per una sottovarietà con mappa di definizione $F$, lo spazio tangente è il <i>nucleo del differenziale</i> $\ker d_pF$ — qui il nucleo di $v\mapsto2\langle p,v\rangle$.</p>`},
   {label:R`Con la carta`, body:R`
    <p>Nella carta stereografica $\varphi_N$ i vettori tangenti sono generati da $\partial/\partial u^{1}$ e $\partial/\partial u^{2}$: due vettori, quindi dimensione $2$. <b>Il conto è più rapido ma dà meno informazione</b>: dice la dimensione e una base, non dice «quale piano di $\mathbb{R}^{3}$» — perché in quel linguaggio $\mathbb{R}^{3}$ non esiste.</p>
    <p>Per confrontare si deve calcolare $d_p\iota$, il differenziale dell'inclusione $\iota:S^{2}\hookrightarrow\mathbb{R}^{3}$, e applicarlo ai due vettori della base: si ottengono due vettori di $\mathbb{R}^{3}$ ortogonali a $p$, che generano $p^{\perp}$. <b>Le due risposte coincidono, come devono</b>, e la morale è pratica: <b>quando c'è un ambiente conviene usarlo</b>, perché dà una descrizione concreta; quando non c'è, le carte bastano comunque.</p>`},
   {label:R`La figura: Il piano tangente alla sfera, e il cerchio massimo che lo riempie`, body:R`<div data-figura="f1"></div>`},
   {label:R`La figura: Il piano tangente come approssimazione, e come spazio a se`, body:R`<div data-figura="f2"></div>`}
  ],
  figure:{
   f1:{intro:R`Il ridisegno delle Fig. 3.2 e 5.12 di Lee: la sfera, il punto $p=(\tfrac23,\tfrac13,\tfrac23)$ — che sta sulla sfera perché $\tfrac49+\tfrac19+\tfrac49=1$ —, il piano $p^{\perp}$ appoggiato in $p$, la normale e il cerchio massimo nella direzione di $v=(1,0,-1)$. Trascina per ruotare.`, leggi:R`<p>Il piano blu è $p^{\perp}=\{v\in\mathbb{R}^{3}:\langle v,p\rangle=0\}$ e la freccia bianca è la normale, che per la sfera è il punto stesso letto come vettore. È la Fig. 3.2 di Lee, dove il tangente «geometrico» a $S^{n-1}$ in un punto è proposto come lo spazio dei vettori ortogonali al raggio — e subito scartato come definizione, perché non dice nulla su come definire i vettori tangenti dove non c&rsquo;è uno spazio ambiente. Ed è la Fig. 5.12, dove lo stesso piano torna come <b>sottospazio</b> del tangente all&rsquo;ambiente: l&rsquo;inclusione $\iota:S^{2}\hookrightarrow\mathbb{R}^{3}$ è un&rsquo;immersione, $d_p\iota$ è iniettivo, e si identifica $T_{S^2,p}$ con la sua immagine.</p>
   <p>Il vettore $v=(1,0,-1)$ sta nel piano, perché $\langle p,v\rangle=\tfrac23-\tfrac23=0$. Il cerchio arancione — disegnato un soffio sopra la superficie, perché non ne venga coperto — è $\gamma(t)=p\cos t+u\sin t$ con $u=v/|v|$: siccome $p$ e $u$ sono unitari e ortogonali, $|\gamma(t)|^{2}=\cos^{2}t+\sin^{2}t=1$, quindi la curva sta sulla sfera, e $\gamma'(0)=u$ — il tratto rosso. È la curva del primo passo dell&rsquo;esercizio, e la caratterizzazione che c&rsquo;è dietro è la Proposizione 5.35 di Lee: <b>un vettore dell&rsquo;ambiente è tangente alla sottovarietà se e solo se è la velocità di una curva che resta nella sottovarietà</b>.</p>
   <p>Per l&rsquo;inclusione «$\supseteq$» Lee però non costruisce curve: conta le dimensioni (Proposizione 5.38). Siccome $F\circ\iota$ è costante, $d_pF\circ d_p\iota=0$, quindi il tangente sta nel nucleo di $d_pF$; il nucleo di $v\mapsto2\langle p,v\rangle$ ha dimensione $3-1=2$, come il tangente; e un sottospazio con la dimensione dello spazio che lo contiene è tutto lo spazio. <b>Il conto delle dimensioni sostituisce la costruzione</b>, ed è il motivo per cui il criterio del <span class="str" data-str="valore-regolare">valore regolare</span> regala gli spazi tangenti senza fatica. Generale: il tangente a un insieme di livello regolare è il nucleo del differenziale del vincolo. Accidentale: la sfera, dove quel nucleo si scrive come complemento ortogonale perché il vincolo è un quadrato della norma.</p>`, plots:[{"kind":"param3d","x":"sin(u)*cos(v)","y":"sin(u)*sin(v)","z":"cos(u)","ur":[0,3.14159],"vr":[0,6.28319],"nu":22,"nv":30,"height":360,"pitch":-0.55,"yaw":2.1,"normal":{"u0":0.8411,"v0":0.4636,"len":0.45},"curves3d":[{"x":"0.4074+(0.7778)*t","y":"-0.1852+(0)*t","z":"1.1852+(-0.7778)*t","tr":[0,1],"n":24,"col":"#4c8dff","width":1.8},{"x":"1.1852+(-0.2593)*t","y":"-0.1852+(1.0371)*t","z":"0.4074+(-0.2593)*t","tr":[0,1],"n":24,"col":"#4c8dff","width":1.8},{"x":"0.9259+(-0.7778)*t","y":"0.8519+(0)*t","z":"0.1481+(0.7778)*t","tr":[0,1],"n":24,"col":"#4c8dff","width":1.8},{"x":"0.1481+(0.2593)*t","y":"0.8519+(-1.0371)*t","z":"0.9259+(0.2593)*t","tr":[0,1],"n":24,"col":"#4c8dff","width":1.8},{"x":"0.7963+(-0.2593)*t","y":"-0.1852+(1.0371)*t","z":"0.7963+(-0.2593)*t","tr":[0,1],"n":24,"col":"#4c8dff","width":1},{"x":"0.2778+(0.7778)*t","y":"0.3333+(0)*t","z":"1.0556+(-0.7778)*t","tr":[0,1],"n":24,"col":"#4c8dff","width":1},{"x":"1.02*(0.6667*cos(t)+0.7071*sin(t))","y":"1.02*(0.3333*cos(t))","z":"1.02*(0.6667*cos(t)-0.7071*sin(t))","tr":[0,6.28319],"n":160,"col":"#d8a13a","width":3},{"x":"0.6667+(0.3536)*t","y":"0.3333+(0)*t","z":"0.6667+(-0.3536)*t","tr":[0,1],"n":24,"col":"#ff6b6b","width":5}],"title":"p, il piano tangente (blu), la normale (bianca), il cerchio massimo (arancione) e la sua velocità (rossa)"}]},
   f2:{intro:R`La superficie $z=x^{2}-y^{2}$ con il piano tangente nel punto $(0{,}7,\,0{,}5)$. Trascina per ruotare: il piano tocca la superficie in un punto solo e la attraversa altrove, perché la sella ha curvature di segno opposto.`, leggi:R`<p><b>Il piano tangente approssima la superficie al primo ordine</b>: vicino al punto di contatto la differenza fra i due va a zero più rapidamente della distanza. È la definizione di differenziabilità, vista in tre dimensioni — ed è la stessa nozione di contatto del primo ordine che definisce i vettori tangenti, dove due curve sono equivalenti quando, viste in una carta, la loro differenza è $o(t)$.</p>
   <p>Ma la figura mostra anche il limite dell'immagine, ed è la ragione per cui il corso non la usa come definizione. <b>Questo piano è disegnato dentro $\mathbb{R}^{3}$</b>, e la sua posizione — inclinata così, appoggiata lì — è informazione sull'immersione, non sulla superficie. Una superficie astratta ha lo stesso spazio tangente senza avere nessun piano dove metterlo.</p>
   <p>Nota infine che il piano <b>attraversa</b> la superficie invece di restarle da una parte: succede perché la sella curva verso l'alto in una direzione e verso il basso nell'altra. In un punto di massimo il piano resterebbe tutto sopra, in uno di minimo tutto sotto. <b>Quella distinzione è il segno della forma quadratica seconda</b>, e appartiene alla geometria con metrica — cioè al capitolo che questo corso non apre. <b>Il tangente vede solo il primo ordine, e del primo ordine non sa dire se si sta salendo su una collina o attraversando una sella.</b></p>`, plots:[{"kind":"surface3d","f":"x*x-y*y","xr":[-1.6,1.6],"yr":[-1.6,1.6],"n":40,"height":350,"tangent":{"x0":0.7,"y0":0.5,"span":0.7},"title":"la superficie e il suo piano tangente: contatto del primo ordine"}]}
  },
},

{ num:'f4-11b', sezione:'gd-08b',
  title:R`Il differenziale del determinante, e i tangenti a $SL(n)$ e a $O(n)$ nell’identità`,
  fonte:R`Foglio 4, esercizio 11 (ii) · usa: il tangente come nucleo (Proposizione 4.1 delle note)`,
  testo:R`Calcola $d_I(\det)$, il differenziale del determinante nell'identità, e usalo per determinare lo spazio tangente a $SL(n,\mathbb{R})$ nell'identità. Poi mostra che lo spazio tangente a $O(n)$ nell’identità è quello delle matrici antisimmetriche, e controlla che le dimensioni siano quelle dell’esercizio 7.`,
  indizi:[
   {label:R`Il differenziale`, body:R`
    <p>Si usa la definizione con le curve, ed è il caso in cui si vede che conviene. Prendendo $\gamma(t)=I+tH$, che per $t$ piccolo sta in $GL(n)$:</p>
    $\det(I+tH)=1+t\,\mathrm{tr}(H)+O(t^{2}),$
    <p>perché nello sviluppo del determinante il termine lineare in $t$ raccoglie esattamente la somma dei minori diagonali, cioè la traccia. Derivando in $t=0$:</p>
    $d_I(\det)(H)=\mathrm{tr}(H).$
    <p><b>È uno dei conti più usati di tutta la matematica applicata</b>, e conviene ricordarlo nella forma generale $d_A(\det)(H)=\det(A)\,\mathrm{tr}(A^{-1}H)$, che per $A=I$ si riduce a questa. Si incontra ovunque compaia un cambio di variabili: la derivata del determinante jacobiano che governa come cambiano i volumi, l'equazione di Liouville in meccanica statistica, la formula per la variazione del determinante della metrica in relatività.</p>`},
   {label:R`Lo spazio tangente`, body:R`
    <p>$SL(n)=\det^{-1}(1)$, e lo spazio tangente è il nucleo del differenziale:</p>
    $T_{SL(n),I}=\{H:\mathrm{tr}(H)=0\},$
    <p>le matrici a <b>traccia nulla</b>. La dimensione è $n^{2}-1$, in accordo con l’Esempio 2.9 delle note. <b>Questo spazio si chiama $\mathfrak{sl}(n)$</b> ed è l'algebra di Lie del gruppo: tutta l'informazione infinitesima del gruppo è lì dentro.</p>
    <p><b>Lo stesso metodo dà $\mathfrak{o}(n)$</b>: derivando $A^{T}A=I$ lungo una curva $\gamma(t)$ con $\gamma(0)=I$ e $\dot\gamma(0)=H$ si ottiene $\dot\gamma^{T}\gamma+\gamma^{T}\dot\gamma=0$, che in $t=0$ dà $H^{T}+H=0$: le matrici <b>antisimmetriche</b>, di dimensione $\frac{n(n-1)}{2}$, come nell’esercizio 7. Per $n=3$ sono tre parametri, e infatti una matrice antisimmetrica $3\times3$ si identifica con un vettore — il vettore velocità angolare, che è esattamente il modo in cui le rotazioni infinitesime compaiono in meccanica. <b>Vincolo simmetrico, tangente antisimmetrico</b>: è la regola che conviene tenere a mente, e che si ritrova ogni volta che un gruppo è definito da una forma bilineare da preservare.</p>`}
  ],
},

{ num:'gd-08b-1', sezione:'gd-08b',
  title:R`SU(2), e perché è una sfera`,
  fonte:R`il gruppo che compare in meccanica quantistica, trattato col teorema del valore regolare · dal movimento gd-08b`,
  testo:R`Sia $SU(2)=\{A\in M_2(\mathbb{C}):A^{*}A=I,\ \det A=1\}$. Trova la sua dimensione reale e mostra che è diffeomorfo a $S^{3}$.`,
  indizi:[
   {label:R`La forma esplicita`, body:R`
    <p>Imponendo le due condizioni su una matrice complessa $2\times2$ si trova che ogni elemento di $SU(2)$ si scrive</p>
    $A=\begin{pmatrix}\alpha&-\bar\beta\\\beta&\bar\alpha\end{pmatrix},\qquad |\alpha|^{2}+|\beta|^{2}=1,$
    <p>con $\alpha,\beta$ complessi. <b>La coppia $(\alpha,\beta)$ è un punto di $\mathbb{C}^{2}\cong\mathbb{R}^{4}$ di norma uno</b>, cioè un punto di $S^{3}$, e la corrispondenza è biunivoca e liscia in entrambi i versi — un <span class="str" data-str="omeomorfismo">omeomorfismo</span>, e anzi un diffeomorfismo, perché entrambe le mappe sono restrizioni di applicazioni lineari fra gli spazi ambiente. <b>Quindi $SU(2)\cong S^{3}$</b>, dimensione reale $3$.</p>
    <p><b>È un fatto con conseguenze fisiche</b>, e vale la pena nominarle: $SU(2)$ è il gruppo che descrive lo spin $1/2$, e il suo essere una sfera tridimensionale — <span class="str" data-str="semplicemente-connesso">semplicemente connessa</span> — è la ragione per cui esso è il <span class="str" data-str="rivestimento">rivestimento universale</span> di $SO(3)$, il gruppo delle rotazioni. Il rivestimento è a due fogli, e quel «due» è esattamente il motivo per cui una rotazione di $2\pi$ cambia segno alla funzione d'onda di un elettrone mentre lascia invariato ogni oggetto classico.</p>`},
   {label:R`Lo stesso risultato con il criterio`, body:R`
    <p>Senza esibire la forma: si prende $F(A)=A^{*}A$ a valori nelle matrici <b>hermitiane</b> $2\times2$, che come spazio reale ha dimensione $4$. Lo spazio di partenza $M_2(\mathbb{C})$ ha dimensione reale $8$, quindi $U(2)$ ha dimensione $8-4=4$; aggiungendo il vincolo $\det A=1$, che toglie una dimensione reale (il determinante di una matrice unitaria ha modulo uno, quindi il vincolo è sulla sola fase), si ottiene $\dim SU(2)=3$. <b>I due conti concordano</b>, ed è il controllo che si fa sempre.</p>
    <p>Il tangente nell'identità si ottiene derivando: da $A^{*}A=I$ segue $H^{*}+H=0$, matrici <b>antihermitiane</b>; aggiungendo $\mathrm{tr}(H)=0$ dal determinante si ottiene $\mathfrak{su}(2)$, generato dalle tre matrici di Pauli moltiplicate per $i$. <b>Sono i generatori dello spin in meccanica quantistica</b>, ed emergono qui da un conto puramente geometrico.</p>`},
   {label:R`La figura: Le tre fibre dell’esercizio, e il cono che sta in mezzo`, body:R`<div data-figura="f1"></div>`}
  ],
  figure:{
   f1:{intro:R`Sezioni nel piano $(\rho,z)$, con $\rho=\sqrt{x^{2}+y^{2}}$, dei livelli di $F=\rho^{2}-z^{2}$. Ogni curva, ruotata attorno all'asse $z$, dà la superficie corrispondente.`, leggi:R`<p><b>Le curve verdi e quelle viola non si toccano mai</b>, e fra le due famiglie c'è solo la croce rossa. Ruotando: per $c>0$ si ottiene un iperboloide a una falda — una superficie connessa con un «collo» che si stringe al calare di $c$; per $c<0$ due falde separate; per $c=0$ il collo si è chiuso in un punto.</p>
   <p><b>La famiglia è continua, la topologia no.</b> Si può passare con continuità da $c=1$ a $c=-1$ facendo variare il parametro, ma la superficie non può deformarsi con continuità da «connessa» a «due pezzi» restando liscia: deve rompersi, e si rompe esattamente nel valore critico. <b>È il motivo per cui i valori critici sono interessanti</b> — sono i soli punti in cui può succedere qualcosa.</p>
   <p><b>E si vede anche perché il cono non è una varietà</b>: è l'unica delle curve disegnate che si autointerseca. Tutte le altre, in ogni loro punto, hanno un intorno che è un arco; la croce nell'origine ha un intorno fatto di quattro bracci. <b>La stessa figura contiene dunque sia la famiglia di esempi positivi sia il controesempio</b>, ed è il modo più economico di tenere insieme le due cose.</p>`, plots:[{"kind":"contour","f":"x*x-y*y","xr":[-3,3],"yr":[-3,3],"height":340,"levels":[1,2],"col":"#5eead4","label":"c > 0: una falda","overlays":[{"f":"x*x-y*y","levels":[0],"col":"#ff6b6b","label":"c = 0: il cono","width":2.6},{"f":"x*x-y*y","levels":[-1,-2],"col":"#b98cff","label":"c < 0: due falde"}],"title":"una famiglia continua di superfici, e una sola non liscia"}]}
  },
},

{ num:'gd-08b-2', sezione:'gd-08b',
  title:R`Il gruppo simplettico e il gruppo unitario: lo spazio d’arrivo giusto`,
  fonte:'Prova d’esame del 24 giugno 2026, punti (ii), (iii) e (vi), e il gruppo unitario con lo stesso metodo · dal movimento gd-08b',
  testo:R`
  <p>Sia $\Omega_{2n}=\begin{pmatrix}0&\mathrm{Id}_n\\-\mathrm{Id}_n&0\end{pmatrix}$ e sia $Sp(2n,\mathbb{R})=\{X\in M_{2n}(\mathbb{R}):\ X^{T}\Omega_{2n}X=\Omega_{2n}\}$ il gruppo simplettico.</p>
  <p><b>(a)</b> Si dimostri che $Sp(2n,\mathbb{R})$ è una sottovarietà chiusa di $M_{2n}(\mathbb{R})$ e se ne calcoli la dimensione. <b>(b)</b> Si mostri che $Sp(2,\mathbb{R})=SL(2,\mathbb{R})$, e si controlli così la formula per $n=1$. <b>(c)</b> Con lo stesso metodo si calcoli la dimensione reale del gruppo unitario $U(n)=\{A\in M_n(\mathbb{C}):\ A^{*}A=\mathrm{Id}\}$.</p>`,
  serve:R`
  <p><b>Luoghi di zeri globali.</b> Se $F$ è liscia su tutto $M$, a valori in uno spazio vettoriale $W$, e $d_XF$ è suriettivo in ogni punto di $F^{-1}(0)\neq\emptyset$, allora $F^{-1}(0)$ è una sottovarietà chiusa di codimensione $\dim W$.</p>
  <p><b>Il caso ortogonale</b> (esercizio 7). Per $O(n)$ l’arrivo giusto sono le matrici simmetriche, il differenziale è $A^{T}H+H^{T}A$ e una preimmagine di $S$ è $\tfrac12AS$.</p>`,
  indizi:[
   {label:'Lo spazio d’arrivo', body:R`
   <p>Si pone $F(X)=X^{T}\Omega_{2n}X-\Omega_{2n}$. Siccome $\Omega_{2n}^{T}=-\Omega_{2n}$, trasponendo
   $$(X^{T}\Omega_{2n}X)^{T}=X^{T}\Omega_{2n}^{T}X=-X^{T}\Omega_{2n}X:$$
   $F$ prende valori nelle matrici <b>antisimmetriche</b> $\mathrm{Alt}(2n,\mathbb{R})$, di dimensione $\frac{2n(2n-1)}{2}=n(2n-1)$. È il passo dove si perde il conto: chi prende come arrivo tutto $M_{2n}(\mathbb{R})$ trova un differenziale che non è mai suriettivo.</p>`},
   {label:'Il differenziale, e una preimmagine', body:R`
   <p>Derivando lungo $t\mapsto X+tH$, $d_XF(H)=H^{T}\Omega_{2n}X+X^{T}\Omega_{2n}H$. Il suggerimento della prova è cercare la preimmagine nella forma $H=X\Omega_{2n}M$. Per $X\in Sp(2n,\mathbb{R})$, usando $X^{T}\Omega_{2n}X=\Omega_{2n}$ e $\Omega_{2n}^{2}=-\mathrm{Id}$:
   $$d_XF(X\Omega_{2n}M)=M^{T}\Omega_{2n}^{T}\Omega_{2n}+\Omega_{2n}\Omega_{2n}M=M^{T}-M.$$
   Data $Y$ antisimmetrica, con $M=-\tfrac12Y$ si ottiene $M^{T}-M=\tfrac12Y+\tfrac12Y=Y$. Quindi $H=-\tfrac12X\Omega_{2n}Y$ è una preimmagine di $Y$, e $d_XF$ è suriettivo.</p>`},
   {label:'La dimensione, e il controllo con $n=1$', body:R`
   <p>$Sp(2n,\mathbb{R})=F^{-1}(0)$ è un luogo di zeri globale con differenziale suriettivo, quindi una sottovarietà chiusa, di dimensione
   $$\dim Sp(2n)=4n^{2}-n(2n-1)=n(2n+1).$$
   Per $n=1$ si calcola direttamente: per ogni $X\in M_2(\mathbb{R})$ vale $X^{T}\Omega_{2}X=\det(X)\,\Omega_{2}$, quindi la condizione simplettica è $\det X=1$ e $Sp(2,\mathbb{R})=SL(2,\mathbb{R})$, che ha dimensione $4-1=3$. La formula dà $1\cdot3=3$. <b>È il controllo che conviene fare sempre</b>: il caso più piccolo, dove il gruppo è noto per altra via. Se i due numeri non coincidono, l’errore è quasi certamente nello spazio d’arrivo.</p>
   <p>Nell’identità il tangente è il nucleo di $H\mapsto H^{T}\Omega_{2n}+\Omega_{2n}H$, cioè le $H$ con $\Omega_{2n}H$ simmetrica: è il punto (iv) della stessa prova.</p>`},
   {label:'(c) Il gruppo unitario', body:R`
   <p>$A^{*}A$ è sempre hermitiana, quindi l’arrivo giusto per $A\mapsto A^{*}A-\mathrm{Id}$ sono le matrici hermitiane: $n$ entrate reali sulla diagonale e $n(n-1)/2$ entrate complesse sopra, cioè dimensione reale $n+2\cdot\frac{n(n-1)}{2}=n^{2}$. La preimmagine è quella del caso ortogonale, $\tfrac12AS$ con $S$ hermitiana. Siccome $M_n(\mathbb{C})$ ha dimensione reale $2n^{2}$,
   $$\dim U(n)=2n^{2}-n^{2}=n^{2}.$$
   Per $n=1$ fa $1$: $U(1)$ è la circonferenza dei numeri complessi di modulo uno, il gruppo delle fasi.</p>
   <p><b>La regola che emerge</b>: quando il gruppo preserva una forma, l’arrivo ha la simmetria della forma (simmetrica per il prodotto scalare, antisimmetrica per la forma simplettica, hermitiana per quella hermitiana) e il tangente nell’identità ha la simmetria opposta. Si ricostruisce in trenta secondi derivando il vincolo.</p>`}
  ],
  costruzione:R`
  <p><b>(a)</b> $F(X)=X^{T}\Omega_{2n}X-\Omega_{2n}$ prende valori in $\mathrm{Alt}(2n)$, di dimensione $n(2n-1)$. Il differenziale $H\mapsto H^{T}\Omega_{2n}X+X^{T}\Omega_{2n}H$ è suriettivo su $Sp(2n)$: una preimmagine di $Y$ è $-\tfrac12X\Omega_{2n}Y$. Quindi $Sp(2n)$ è una sottovarietà chiusa di dimensione $4n^{2}-n(2n-1)=n(2n+1)$.</p>
  <p><b>(b)</b> Per $n=1$ la condizione simplettica è $\det X=1$, quindi $Sp(2)=SL(2)$, di dimensione $3=1\cdot(2+1)$.</p>
  <p><b>(c)</b> Arrivo: le hermitiane, di dimensione reale $n^{2}$; $\dim U(n)=2n^{2}-n^{2}=n^{2}$.</p>`
},

{ num:'gd-08b-3', sezione:'gd-08b',
  title:R`Lo spazio tangente alla Grassmanniana, per due strade`,
  fonte:'la carta invariante e il gruppo ortogonale · dai movimenti gd-03 e gd-08b',
  testo:R`
  <p>Sia $V=\mathbb{R}^{n}$ e sia $P_0$ un $k$-piano di $V$. <b>(a)</b> Usando la carta invariante $\psi_Q:\mathrm{Hom}(P_0,Q)\to G_k(V)$, con $Q$ un complementare di $P_0$, si descriva lo spazio tangente $T_{G_k(V),P_0}$ in un modo che non dipenda dalla scelta di $Q$. <b>(b)</b> Si conti la dimensione dello stesso spazio passando per la descrizione $G(k,n)\cong O(n)/\big(O(k)\times O(n-k)\big)$ e per lo spazio tangente a $O(n)$ nell’identità, e si controlli che le due risposte coincidano.</p>`,
  serve:R`
  <p><b>La carta invariante.</b> Fissato un complementare $Q$ di $P_0$, la mappa $\psi_Q(A)=(\iota+A)(P_0)$ manda $\mathrm{Hom}(P_0,Q)$ biiettivamente sull’aperto dei $k$-piani che incontrano $Q$ solo in $0$, ed è una carta della Grassmanniana con $\psi_Q(0)=P_0$.</p>
  <p><b>Il tangente a $O(n)$ nell’identità</b> è lo spazio $\mathrm{Alt}(n)$ delle matrici antisimmetriche, di dimensione $n(n-1)/2$ (esercizio 11 del foglio 4).</p>`,
  indizi:[
   {label:'(a) Dalla carta invariante', body:R`
   <p>Nel punto $P_0$, che nella carta corrisponde all’applicazione nulla, il tangente alla Grassmanniana si legge come il tangente a uno spazio vettoriale nella sua origine, cioè lo spazio stesso: $T_{G_k(V),P_0}\cong\mathrm{Hom}(P_0,Q)$. Questa identificazione dipende da $Q$. Ma $Q$ è un complementare di $P_0$, quindi è canonicamente isomorfo al quoziente $V/P_0$: ogni classe ha un unico rappresentante in $Q$. Si ottiene
   $$T_{G_k(V),P_0}\ \cong\ \mathrm{Hom}(P_0,\,V/P_0),$$
   che <b>non dipende dalla scelta di $Q$</b>, perché $V/P_0$ è costruito solo da $P_0$. Un vettore tangente a un piano è un modo di spostarlo, e spostarlo vuol dire assegnare a ogni sua direzione una direzione «fuori», in $V/P_0$. La dimensione è $k(n-k)$.</p>`},
   {label:'(b) Dal gruppo che agisce', body:R`
   <p>Il gruppo ortogonale agisce sui $k$-piani e li raggiunge tutti; i $k$-piani sono le matrici ortogonali a meno di quelle che fissano $P_0$, il sottogruppo $O(k)\times O(n-k)$ diagonale a blocchi. Il tangente a $O(n)$ nell’identità è $\mathrm{Alt}(n)$, e quello del sottogruppo è $\mathrm{Alt}(k)\oplus\mathrm{Alt}(n-k)$, le antisimmetriche diagonali a blocchi. Resta il blocco fuori diagonale, una matrice $k\times(n-k)$ libera, e il conto delle dimensioni è
   $$\tfrac{n(n-1)}2-\tfrac{k(k-1)}2-\tfrac{(n-k)(n-k-1)}2=k(n-k).$$</p>
   <p><b>Un’avvertenza di onestà</b>: che il tangente a un quoziente di gruppi sia il quoziente dei tangenti è un teorema sugli spazi omogenei che il corso non dimostra. Qui lo si usa per contare, e il fatto che il conto torni con quello della carta è il controllo.</p>`}
  ],
  costruzione:R`
  <p><b>(a)</b> Nella carta $\psi_Q$ il punto $P_0$ è l’origine di $\mathrm{Hom}(P_0,Q)$, quindi $T_{G_k(V),P_0}\cong\mathrm{Hom}(P_0,Q)\cong\mathrm{Hom}(P_0,V/P_0)$, e l’ultima forma non dipende da $Q$. Dimensione $k(n-k)$.</p>
  <p><b>(b)</b> $\dim\mathrm{Alt}(n)-\dim\mathrm{Alt}(k)-\dim\mathrm{Alt}(n-k)=k(n-k)$: i blocchi fuori diagonale. I due conti coincidono.</p>`
},

{ num:'es-2406', sezione:'gd-08b',
  title:R`Prova del 24/06/2026, punto (vii): due campi su $Sp(2,\mathbb{R})$`,
  fonte:'Prova d’esame del 24 giugno 2026, punto (vii) · usa: il tangente come nucleo, i campi su una sottovarietà',
  testo:R`
  <p>Dal punto (vi) della stessa prova, $Sp(2,\mathbb{R})=SL(2,\mathbb{R})=\{X\in M_2(\mathbb{R}):\ \det X=1\}$. Per $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\in Sp(2,\mathbb{R})$ si definiscano
  $$X_A=\begin{pmatrix}a&-b\\c&-d\end{pmatrix},\qquad Y_A=\begin{pmatrix}0&a\\0&c\end{pmatrix}.$$
  Si verifichi che $X_A,Y_A\in T_{Sp(2,\mathbb{R}),A}$ per ogni $A\in Sp(2,\mathbb{R})$, e che le assegnazioni $A\mapsto X_A$ e $A\mapsto Y_A$ definiscono due campi vettoriali lisci in $\mathfrak{X}(Sp(2,\mathbb{R}))$.</p>
  <p><i>Suggerimento della prova:</i> prima adattare la descrizione dello spazio tangente nell’identità per descrivere $T_{Sp(2,\mathbb{R}),A}$.</p>`,
  serve:R`
  <p><b>Il tangente come nucleo</b> (Proposizione 4.1 delle note). Se vicino a $p$ la sottovarietà è $S\cap U=f^{-1}(0)$, con $d_qf$ suriettivo lungo $S\cap U$, allora $T_{S,p}=\ker d_pf$ dentro $T_{M,p}$.</p>
  <p><b>Campi su una sottovarietà.</b> Se $\tilde X$ è un campo liscio sull’ambiente e $\tilde X_p\in T_{S,p}$ per ogni $p\in S$, allora $p\mapsto\tilde X_p$ è un campo liscio su $S$.</p>
  <p><b>Il differenziale del determinante:</b> $d(\det)_A(H)=\operatorname{tr}\big(\operatorname{adj}(A)\,H\big)$, e $\operatorname{adj}(A)\,A=\det(A)\,\mathrm{Id}$.</p>`,
  indizi:[
   {label:'Il metodo, in due passi', body:R`
   <p><b>Primo passo: il campo è tangente</b>, cioè è almeno un campo rozzo. Qui $Sp(2)=\det^{-1}(1)$, quindi basta controllare che $d(\det)_A$ si annulli su $X_A$ e su $Y_A$.</p>
   <p><b>Secondo passo: il campo è liscio.</b> Le formule sono polinomi nelle entrate di $A$: definiscono un campo liscio su tutto $M_2(\mathbb{R})\cong\mathbb{R}^{4}$, tangente a $Sp(2)$ nei suoi punti, e la restrizione è liscia. Prova a fare il primo passo.</p>`},
   {label:'Primo passo per $X_A$', body:R`
   <p>Si riconosce che $X_A$ è $A$ moltiplicata a destra per $D=\mathrm{diag}(1,-1)$: $\begin{pmatrix}a&-b\\c&-d\end{pmatrix}=AD$. Allora
   $$d(\det)_A(X_A)=\operatorname{tr}\big(\operatorname{adj}(A)\,A\,D\big)=\det(A)\operatorname{tr}D=0,$$
   perché $D$ ha traccia nulla.</p>`},
   {label:'Primo passo per $Y_A$, e la forma di tutti i campi tangenti', body:R`
   <p>Allo stesso modo $Y_A=AN$ con $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, nilpotente, e $\operatorname{tr}\big(\operatorname{adj}(A)\,A\,N\big)=\det(A)\operatorname{tr}N=0$.</p>
   <p>La verifica non dipende dal punto: <b>ogni campo $A\mapsto AB$ con $\operatorname{tr}B=0$ è tangente a $SL(2)$</b>, e il suggerimento della prova è proprio questo: $T_{A}=A\cdot T_{\mathrm{Id}}$, con $T_{\mathrm{Id}}$ le matrici a traccia nulla. Sono i campi invarianti a sinistra.</p>`},
   {label:'Secondo passo: la liscezza', body:R`
   <p>Le mappe $A\mapsto AD$ e $A\mapsto AN$ sono lineari su tutto $M_2(\mathbb{R})$, quindi sono campi lisci dell’ambiente; nei punti di $Sp(2)$ sono tangenti per il primo passo. La loro restrizione è un campo liscio su $Sp(2)$.</p>`}
  ],
  costruzione:R`
  <p>$X_A=AD$ e $Y_A=AN$ con $D=\mathrm{diag}(1,-1)$ e $N$ nilpotente, entrambe a traccia nulla. Su $Sp(2)=SL(2)=\det^{-1}(1)$ il tangente in $A$ è il nucleo di $H\mapsto\operatorname{tr}(\operatorname{adj}(A)H)$, e $\operatorname{tr}(\operatorname{adj}(A)AB)=\det(A)\operatorname{tr}B=0$ per $B=D,N$: i due campi sono tangenti. Sono restrizioni di campi lineari, quindi lisci, di $M_2(\mathbb{R})$: sono lisci su $Sp(2)$.</p>`
},

{ num:'es-2601', sezione:'gd-08b',
  title:R`Prova del 26/01/2026, punti (vii)-(ix): due campi sulle matrici di rango uno`,
  fonte:'Prova d’esame del 26 gennaio 2026, punti (vii), (viii) e (ix) · usa: il tangente come nucleo, i campi su una sottovarietà',
  testo:R`
  <p>Sia $\Sigma_1\subset M_2(\mathbb{R})\cong\mathbb{R}^{4}$ l’insieme delle matrici $2\times2$ di rango $1$, e sia $f(A)=\det A$. <b>(vii)</b> Si osservi che $f$ è liscia e che $\Sigma_1=f^{-1}(0)\setminus\{0\}$. <b>(viii)</b> Si dimostri che $0$ è un valore critico di $f$, ma che $f$ è trasversa a $\{0\}$ su $\mathbb{R}^{4}\setminus\{0\}$.</p>
  <p>Per $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\in\Sigma_1$ si definiscano
  $$X_A=\begin{pmatrix}0&-b\\0&-d\end{pmatrix},\qquad Y_A=\begin{pmatrix}-a&0\\-c&0\end{pmatrix}.$$
  <b>(ix)</b> Si verifichi che $X_A,Y_A\in T_{\Sigma_1,A}$ per ogni $A\in\Sigma_1$, e che le assegnazioni $A\mapsto X_A$ e $A\mapsto Y_A$ definiscono due campi vettoriali lisci in $\mathfrak{X}(\Sigma_1)$.</p>
  <p><i>Nota della prova:</i> basta verificarlo sull’aperto $\{x_{11}\neq0\}\cap\Sigma_1$, sugli altri aperti coordinati essendo analogo.</p>`,
  serve:R`
  <p><b>Il tangente come nucleo</b> (Proposizione 4.1 delle note): $T_{S,p}=\ker d_pf$ per una mappa di definizione locale $f$.</p>
  <p><b>Campi su una sottovarietà.</b> La restrizione a $S$ di un campo liscio dell’ambiente, tangente a $S$ nei punti di $S$, è un campo liscio su $S$.</p>
  <p><b>Trasversa a $\{0\}$</b>, per una funzione a valori reali, vuol dire che il suo differenziale non si annulla in nessun punto dove la funzione vale $0$: cioè che $0$ è un valore regolare.</p>`,
  indizi:[
   {label:'(vii)-(viii) Perché si toglie l’origine', body:R`
   <p>Una matrice $2\times2$ ha rango $1$ se e solo se ha determinante nullo e non è la matrice nulla: $\Sigma_1=f^{-1}(0)\setminus\{0\}$. Il differenziale del determinante, derivando lungo $t\mapsto A+tH$ con $H=\begin{pmatrix}h_1&h_2\\h_3&h_4\end{pmatrix}$, è
   $$d(\det)_A(H)=dh_1-ch_2-bh_3+ah_4=\operatorname{tr}\big(\operatorname{adj}(A)\,H\big),\qquad \operatorname{adj}(A)=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$
   È la mappa nulla solo per $A=0$. Quindi l’unico punto critico di $f$ è l’origine, dove $f$ vale $0$: <b>$0$ è un valore critico</b>. Su $\mathbb{R}^{4}\setminus\{0\}$ il differenziale non si annulla mai, quindi $0$ è un valore regolare della restrizione: è la trasversalità del punto (viii), e dice che $\Sigma_1$ è una sottovarietà chiusa dell’aperto $\mathbb{R}^{4}\setminus\{0\}$, dunque localmente chiusa in $\mathbb{R}^{4}$, di dimensione $3$.</p>`},
   {label:'(ix) Primo passo: i due campi sono tangenti', body:R`
   <p>Con l’aggiunta:
   $$\operatorname{tr}\big(\operatorname{adj}(A)\,X_A\big)=bc-ad,\qquad \operatorname{tr}\big(\operatorname{adj}(A)\,Y_A\big)=bc-ad,$$
   cioè $-\det A$, che su $\Sigma_1$ è nullo: <b>i due campi sono tangenti</b>. Qui non si può scrivere $\det(A)\operatorname{tr}(A^{-1}H)$, perché le matrici di $\Sigma_1$ non sono invertibili: è il motivo per cui la forma con l’aggiunta è quella da ricordare.</p>
   <p>Si vede anche perché: $X_A+Y_A=-A$, il campo radiale cambiato di segno. $\Sigma_1$ è un cono (se $A$ ha rango $1$, anche $tA$ per $t\neq0$), e il campo radiale è tangente a ogni cono.</p>`},
   {label:'(ix) Secondo passo, e la nota sull’aperto $\{x_{11}\neq0\}$', body:R`
   <p>$X_A=A\cdot\mathrm{diag}(0,-1)$ e $Y_A=A\cdot\mathrm{diag}(-1,0)$ sono lineari in $A$: sono campi lisci dell’aperto $\mathbb{R}^{4}\setminus\{0\}$, tangenti lungo $\Sigma_1$, e la restrizione è liscia.</p>
   <p>La nota della prova chiede la stessa cosa in una carta. Sull’aperto $\{a\neq0\}$, una matrice di rango $1$ ha $d=bc/a$, quindi $(a,b,c)\mapsto\begin{pmatrix}a&b\\c&bc/a\end{pmatrix}$ è l’inversa di una carta di $\Sigma_1$. Nelle coordinate $(a,b,c)$ il campo $X_A$ ha componenti $(0,-b,0)$ e $Y_A$ ha componenti $(-a,0,-c)$: funzioni lisce delle coordinate. È il criterio delle componenti.</p>`}
  ],
  costruzione:R`
  <p><b>(vii)</b> Rango $1$ equivale a $\det A=0$ con $A\neq0$. <b>(viii)</b> $d(\det)_A(H)=\operatorname{tr}(\operatorname{adj}(A)H)$ si annulla identicamente solo in $A=0$, dove $\det$ vale $0$: valore critico; su $\mathbb{R}^{4}\setminus\{0\}$ il valore $0$ è regolare, e $\Sigma_1$ è una sottovarietà localmente chiusa di dimensione $3$.</p>
  <p><b>(ix)</b> $\operatorname{tr}(\operatorname{adj}(A)X_A)=\operatorname{tr}(\operatorname{adj}(A)Y_A)=-\det A=0$ su $\Sigma_1$: i campi sono tangenti. Sono restrizioni di campi lineari, quindi lisci; nella carta $(a,b,c)$ su $\{a\neq0\}$ le componenti sono $(0,-b,0)$ e $(-a,0,-c)$.</p>`
},

{ num:'es-1507', sezione:'gd-08b',
  title:R`Prova del 15/07/2026, punto (vi): due campi su $O(1,1)$`,
  fonte:'Prova d’esame del 15 luglio 2026, punto (vi), con la soluzione del docente · usa: il tangente come nucleo, i campi su una sottovarietà',
  testo:R`
  <p>Sia $I_{1,1}=\mathrm{diag}(1,-1)$ e sia $O(1,1)=\{X\in M_2(\mathbb{R}):\ X^{T}I_{1,1}X=I_{1,1}\}=F^{-1}(0)$, con $F(X)=X^{T}I_{1,1}X-I_{1,1}$ a valori nelle matrici simmetriche; dai punti precedenti della prova $0$ è un valore regolare di $F$. Per $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\in O(1,1)$ si definiscano
  $$X_A=\begin{pmatrix}c&d\\a&b\end{pmatrix},\qquad Y_A=\begin{pmatrix}ac&ad\\a^{2}&ab\end{pmatrix}.$$
  Si verifichi che $X_A,Y_A\in T_{O(1,1),A}$ per ogni $A\in O(1,1)$, e che le assegnazioni $A\mapsto X_A$ e $A\mapsto Y_A$ definiscono due campi vettoriali lisci in $\mathfrak{X}(O(1,1))$.</p>`,
  serve:R`
  <p><b>Il tangente come nucleo</b> (Proposizione 4.1 delle note): $T_{O(1,1),A}=\ker d_AF$.</p>
  <p><b>Campi su una sottovarietà.</b> La restrizione a $S$ di un campo liscio dell’ambiente, tangente a $S$ nei punti di $S$, è un campo liscio su $S$.</p>`,
  indizi:[
   {label:'Il differenziale di $F$', body:R`
   <p>Derivando lungo $t\mapsto A+tH$, per la regola del prodotto:
   $$d_AF(H)=H^{T}I_{1,1}A+A^{T}I_{1,1}H.$$
   La condizione di tangenza è che questa somma sia nulla per $H=X_A$.</p>`},
   {label:'Primo passo per $X_A$: i due addendi', body:R`
   <p>La soluzione del docente calcola i due addendi separatamente:
   $$X_A^{T}I_{1,1}A=\begin{pmatrix}0&bc-ad\\ad-bc&0\end{pmatrix},\qquad A^{T}I_{1,1}X_A=\begin{pmatrix}0&ad-bc\\bc-ad&0\end{pmatrix}.$$
   Sono due antisimmetriche opposte, e la somma è nulla: $X_A^{T}I_{1,1}A+A^{T}I_{1,1}X_A=0$. Il conto vale per <i>ogni</i> matrice $A$, non solo su $O(1,1)$, e c’è una ragione: $X_A=KA$ con $K=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, e $I_{1,1}K=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ è antisimmetrica. $K$ sta nel tangente all’identità, che dal punto (iv) della prova è $\{I_{1,1}B:\ B\ \text{antisimmetrica}\}$: è il generatore delle trasformazioni di Lorentz del piano.</p>`},
   {label:'Primo passo per $Y_A$', body:R`
   <p>$Y_A=a\,X_A$. <b>Lo spazio tangente è uno spazio vettoriale</b>: moltiplicare un vettore tangente per uno scalare, anche se dipende dal punto, lo lascia tangente.</p>`},
   {label:'Secondo passo: la liscezza', body:R`
   <p>La soluzione del docente lo dice in una riga: le assegnazioni sono lisce perché le componenti sono restrizioni di funzioni polinomiali lisce su $\mathbb{R}^{4}$. È il secondo passo del metodo: $A\mapsto KA$ e $A\mapsto a\,KA$ sono campi lisci di $M_2(\mathbb{R})$, tangenti lungo $O(1,1)$, e la restrizione è liscia.</p>`}
  ],
  costruzione:R`
  <p>$d_AF(H)=H^{T}I_{1,1}A+A^{T}I_{1,1}H$. Per $H=X_A=KA$ i due addendi sono antisimmetriche opposte, quindi $X_A\in\ker d_AF=T_{O(1,1),A}$; e $Y_A=aX_A$ è tangente perché $T_{O(1,1),A}$ è un sottospazio. Le componenti sono polinomi in $a,b,c,d$: i campi sono restrizioni di campi lisci dell’ambiente, quindi lisci.</p>`
},

{ num:'es-1802', sezione:'gd-08b',
  title:R`Prova del 18/02/2026, punti (viii)-(ix): il campo $\Xi_A$ sulla varietà di Stiefel`,
  fonte:'Prova d’esame del 18 febbraio 2026, punti (iv), (viii) e (ix) · usa: il tangente come nucleo, campo rozzo e campo liscio',
  testo:R`
  <p>Siano $n\ge k\ge1$ e sia $V_k(\mathbb{R}^{n})=\{X\in M_{n,k}(\mathbb{R}):\ X^{T}X=\mathrm{Id}_k\}$ la varietà di Stiefel: è una sottovarietà chiusa di $M_{n,k}(\mathbb{R})$, luogo di zeri di $F(X)=X^{T}X-\mathrm{Id}_k$ a valori in $\mathrm{Sym}_k(\mathbb{R})$, e il suo spazio tangente in $X$ è
  $$T_{V_k(\mathbb{R}^n),X}=\{H\in M_{n,k}(\mathbb{R}):\ X^{T}H+H^{T}X=0\}.$$
  Fissata $A\in M_{n,k}(\mathbb{R})$, sia $\Xi_A(X)=A-XA^{T}X$. <b>(viii)</b> Si verifichi che $\Xi_A$ definisce un campo vettoriale rozzo su $V_k(\mathbb{R}^{n})$. <b>(ix)</b> Si mostri che $\Xi_A\in\mathfrak{X}(V_k(\mathbb{R}^{n}))$.</p>`,
  serve:R`
  <p><b>Campo rozzo e campo liscio.</b> Un campo rozzo su $S$ è una sezione qualsiasi del fibrato tangente: un vettore $X_p\in T_{S,p}$ per ogni $p$, senza condizioni di regolarità. È liscio se lo è come mappa $S\to TS$, cioè se le sue componenti in carta sono lisce.</p>
  <p><b>Campi su una sottovarietà.</b> La restrizione a $S$ di un campo liscio dell’ambiente, tangente a $S$ nei punti di $S$, è un campo liscio su $S$.</p>`,
  indizi:[
   {label:'Che cosa chiede ciascun punto', body:R`
   <p>Il punto (viii) chiede solo che $\Xi_A(X)$ stia in $T_{V_k,X}$ per ogni $X\in V_k$: che sia una sezione, rozza. Il punto (ix) chiede la liscezza. La prova separa i due livelli apposta, ed è la distinzione fra la definizione di campo e il criterio di liscezza.</p>`},
   {label:'(viii) Il conto', body:R`
   <p>Si sostituisce $H=\Xi_A(X)$ nella condizione di tangenza. Siccome $\Xi_A^{T}=A^{T}-X^{T}AX^{T}$,
   $$X^{T}\Xi_A+\Xi_A^{T}X=X^{T}A+A^{T}X-(X^{T}X)(A^{T}X)-(X^{T}A)(X^{T}X),$$
   e se $X^{T}X=\mathrm{Id}_k$ gli ultimi due termini valgono $A^{T}X$ e $X^{T}A$: la somma è nulla. <b>$\Xi_A$ è tangente.</b></p>
   <p>Il punto da guardare è che serve davvero $X\in V_k$. Per $k=1$ e $n=3$ il conto è scalare, con $X$ e $A$ vettori colonna, e la somma vale $2\big(1-|X|^2\big)\,(X\cdot A)$: nulla esattamente sulla sfera unitaria. <b>Il campo dell’ambiente non è tangente alle sfere di raggio diverso da uno</b>, ed è per questo che la prova chiede di verificare che sia un campo rozzo <i>su $V_k$</i>.</p>`},
   {label:'(ix) La liscezza', body:R`
   <p>$X\mapsto A-XA^{T}X$ è polinomiale nelle entrate di $X$: è un campo liscio su tutto $M_{n,k}(\mathbb{R})$, tangente a $V_k$ nei punti di $V_k$ per il punto (viii). La sua restrizione è un campo liscio su $V_k(\mathbb{R}^{n})$.</p>`}
  ],
  costruzione:R`
  <p><b>(viii)</b> $X^{T}\Xi_A+\Xi_A^{T}X=X^{T}A+A^{T}X-(X^{T}X)(A^{T}X)-(X^{T}A)(X^{T}X)$, nulla quando $X^{T}X=\mathrm{Id}_k$: $\Xi_A(X)\in T_{V_k,X}$.</p>
  <p><b>(ix)</b> $\Xi_A$ è la restrizione di un campo polinomiale, quindi liscio, di $M_{n,k}(\mathbb{R})$, tangente lungo $V_k$: è liscio su $V_k$.</p>`
},

{ num:'gd-08b-c', sezione:'gd-08b',
  title:R`Controlla di aver capito — gd-08b`,
  fonte:R`domande di controllo sul movimento gd-08b`,
  prefisso:'Risposta',
  testo:R`
  <ol>
  <li>Che cosa garantisce che una sottovarietà localmente chiusa sia di Hausdorff e a base numerabile?</li>
  <li>Perché la definizione di sottovarietà chiusa chiede la condizione anche nei punti che non stanno in $S$, e che cosa ne segue?</li>
  <li>Lo spazio tangente $T_{S,p}$ è il nucleo di $d_pf$ per una mappa di definizione $f$. Perché non dipende da quale mappa di definizione si sceglie?</li>
  </ol>`,
  indizi:[
   {label:'domanda 1', body:R`La topologia di sottospazio: entrambe le proprietà passano ai sottospazi, e $S$ le eredita da $M$ (Proposizione 3.2 delle note). <b>È il vantaggio delle sottovarietà rispetto alle varietà astratte</b>, dove vanno verificate a mano; e se $M$ è compatta e $S$ è chiusa, anche $S$ è compatta, che è il modo in cui si dimostra la compattezza di $O(n)$ e di $SU(2)$.`},
   {label:'domanda 2', body:R`Vicino a un punto $p\notin S$ la condizione dice che $S\cap U=f^{-1}(0)$ per un intorno $U$ di $p$, e un luogo di zeri è chiuso in $U$: quindi $S$ è chiusa in $M$. Viceversa, se $S$ è localmente chiusa ed è un chiuso di $M$, attorno a $p\notin S$ si prende $U=M\setminus S$ e la funzione costante $1$, che non ha zeri: la condizione vale. <b>Sottovarietà chiusa vuol dire localmente chiusa più chiusa come insieme</b>, ed è la differenza fra le prove del 18/02, 24/06 e 15/07 e quelle del 26/01 e del 14/09.`},
   {label:'domanda 3', body:R`Perché $T_{S,p}$ è definito senza mappe di definizione: è l’immagine del differenziale dell’inclusione, $d_p\iota(T_{S,p})\subseteq T_{M,p}$. La Proposizione 4.1 dimostra che quell’immagine coincide con $\ker d_pf$ per <i>ogni</i> mappa di definizione $f$; quindi tutti quei nuclei sono lo stesso sottospazio, di dimensione $n-c$.`}
  ],
},

{ num:'gd-09-1', sezione:'gd-09',
  title:R`Tre mappe, e solo una è un incassamento`,
  fonte:R`il modo più rapido per fissare la differenza fra le tre nozioni · dal movimento gd-09`,
  testo:R`Per ciascuna di queste mappe da $\mathbb{R}$ (o da un intervallo) a $\mathbb{R}^{2}$, stabilisci se è un'immersione, se è iniettiva, se è propria, e se l'immagine è una sottovarietà: (a) $t\mapsto(t,t^{2})$; (b) $t\mapsto(t^{2}-1,t^{3}-t)$; (c) $t\mapsto\left(\frac{t}{1+t^{2}},\frac{t^{2}}{1+t^{2}}\right)$ su tutto $\mathbb{R}$.`,
  indizi:[
   {label:R`Le prime due`, body:R`
    <p>Conviene procedere sempre nello stesso ordine — immersione, iniettività, properness — perché le tre condizioni si controllano con tecniche diverse: la prima derivando, la seconda risolvendo un'equazione, la terza guardando cosa succede all'infinito.</p>
    <p><b>(a) La parabola.</b> Derivata $(1,2t)$, mai nulla: immersione. Iniettiva perché lo è già la prima componente. Propria perché la controimmagine di un compatto è chiusa e limitata (la prima componente esplode all'infinito). <b>Quindi è un incassamento</b>, e l'immagine è una sottovarietà — come dev'essere, essendo un grafico.</p>
    <p><b>(b) Il nodo.</b> Derivata $(2t,3t^{2}-1)$: le due componenti non si annullano insieme, perché $t=0$ annulla la prima e non la seconda. Quindi è un'immersione. <b>Non iniettiva</b>: $t=\pm1$ danno entrambi l'origine. L'immagine ha un punto doppio e <b>non è una sottovarietà</b> — nell'origine un intorno tolto il punto ha quattro componenti connesse invece di due.</p>`},
   {label:R`La terza, che è il caso interessante`, body:R`
    <p><b>(c)</b> Si verifica che l'immagine sta sulla circonferenza di centro $(0,\tfrac12)$ e raggio $\tfrac12$, meno il punto $(0,1)$. La mappa è iniettiva ed è un'immersione; ma <b>non è propria</b>: per $t\to+\infty$ e per $t\to-\infty$ l'immagine tende allo stesso punto $(0,1)$, quindi la controimmagine di un compatto che contiene quel punto è tutta una coda illimitata di $\mathbb{R}$.</p>
    <p><b>L'immagine non è una sottovarietà</b>: è una circonferenza bucata, che come insieme è una varietà, ma la struttura indotta dalla mappa non coincide con quella indotta dall'ambiente vicino al punto mancante — e infatti la mappa non è un omeomorfismo sull'immagine con la topologia indotta. <b>È il controesempio che mostra perché la properness serve</b>: le altre due condizioni erano entrambe soddisfatte.</p>`},
   {label:R`La figura: Le tre mappe dell’esercizio, disegnate`, body:R`<div data-figura="f1"></div>`}
  ],
  figure:{
   f1:{intro:R`A sinistra la parabola (incassamento) e il nodo (immersione non iniettiva); a destra la curva (c), che è iniettiva ma non propria — i due rami si avvicinano indefinitamente al punto in alto senza raggiungerlo.`, leggi:R`<p><b>Nel pannello di destra la curva sembra chiusa e non lo è.</b> Percorrendola da $t=-\infty$ a $t=+\infty$ si parte arbitrariamente vicino al punto in alto, si scende, si fa il giro e si risale verso lo stesso punto senza mai toccarlo. L'immagine è una circonferenza privata di un punto, e come <i>insieme</i> è una varietà perfettamente liscia.</p>
   <p><b>Il guasto non è nell'immagine ma nella mappa</b>: la topologia che $\mathbb{R}$ induce sull'immagine attraverso la mappa non coincide con quella indotta dall'ambiente. Due punti vicinissimi sulla circonferenza — uno con $t$ molto grande, l'altro con $t$ molto negativo — corrispondono a parametri lontanissimi. <b>La mappa è una biiezione continua ma non un <span class="str" data-str="omeomorfismo">omeomorfismo</span> sull'immagine</b>, ed è precisamente ciò che la properness serve a escludere.</p>
   <p>Nel pannello di sinistra la parabola non ha nessuno di questi problemi, e il nodo — che qui non è disegnato ma si è calcolato nell'esercizio — fallisce per una ragione completamente diversa, l'iniettività. <b>Tre condizioni indipendenti, e ne basta una che manchi</b>: è il motivo per cui la definizione di sottovarietà le richiede tutte e tre invece di accontentarsi della più intuitiva.</p>`, plots:[{"kind":"curve","x":"t","y":"t*t","tr":[-1.6,1.6],"height":310,"xr":[-2.2,2.2],"yr":[-0.6,2.8],"title":"(a) parabola e (b) nodo: la prima e un incassamento, il secondo no","segs":[{"x1":-2.2,"y1":0,"x2":2.2,"y2":0,"col":"#4d5a6b","width":1}],"marks":[{"x":0,"y":0,"label":"nessun problema","col":"#5eead4","up":true}]},{"kind":"curve","x":"t/(1+t*t)","y":"t*t/(1+t*t)","tr":[-30,30],"height":310,"equal":true,"xr":[-0.75,0.75],"yr":[-0.15,1.25],"title":"(c) iniettiva, immersione, NON propria: il punto in alto manca","marks":[{"x":0,"y":1,"label":"punto mai raggiunto","col":"#ff6b6b","up":true,"hollow":true},{"x":0,"y":0,"label":"t=0","col":"#5eead4","up":true}]}]}
  },
},

{ num:'gd-09-2', sezione:'gd-09',
  title:R`La bottiglia di Klein, e perché si disegna sempre sbagliata`,
  fonte:R`l’esempio che rende concreto il teorema di Whitney · dal movimento gd-09`,
  testo:R`La bottiglia di Klein $K$ è una superficie compatta ($n=2$). In quale $\mathbb{R}^{N}$ garantisce Whitney che si immerga? E perché tutti i disegni che se ne vedono hanno un'autointersezione?`,
  indizi:[
   {label:R`Il conto`, body:R`
    <p>La versione debole dimostrata sopra dà $N=2n+1=5$; quella forte migliora a $N=2n=4$: <b>la bottiglia di Klein si incassa in $\mathbb{R}^{4}$</b>, senza autointersezioni. In $\mathbb{R}^{3}$ invece non si incassa — lo dimostriamo nel passo seguente, con un argomento di orientabilità.</p>`},
   {label:R`Perché i disegni si autointersecano`, body:R`
    <p>Perché in $\mathbb{R}^{3}$ non c'è modo di farne a meno. Quello che si disegna è un'<b>immersione</b> di $K$ in $\mathbb{R}^{3}$ — differenziale iniettivo ovunque — che però non è iniettiva: il collo attraversa la parete. <b>L'autointersezione è un difetto della rappresentazione, non dell'oggetto</b>, ed è esattamente il contenuto della distinzione immersione/incassamento.</p>
    <p>La verifica che $K$ non si incassa in $\mathbb{R}^{3}$ è un argomento di orientabilità, e vale la pena tenerlo: una superficie chiusa incassata in $\mathbb{R}^{3}$ separa lo spazio in un dentro e un fuori, e scegliendo in ogni punto la normale che punta verso l'esterno si ottiene un campo normale continuo — cioè un'orientazione. <b>Una superficie non orientabile non può quindi stare in $\mathbb{R}^{3}$ senza intersecarsi</b>, e la bottiglia di Klein non è orientabile.</p>
    <p><b>L'analogia che aiuta</b>: un nodo in $\mathbb{R}^{3}$ disegnato su un foglio ha incroci, ma il nodo vero non si autointerseca — gli incroci sono un artefatto della proiezione da tre a due dimensioni. La bottiglia disegnata in $\mathbb{R}^{3}$ è la proiezione di un oggetto che vive in $\mathbb{R}^{4}$, e l'autointersezione è l'ombra di quella proiezione. <b>Una dimensione in più è esattamente ciò che serve per districare</b>, ed è lo stesso motivo per cui in $\mathbb{R}^{4}$ non esistono nodi annodati di curve.</p>`}
  ],
},

{ num:'gd-09-c', sezione:'gd-09',
  title:R`Controlla di aver capito — gd-09`,
  fonte:R`domande di controllo sul movimento gd-09`,
  prefisso:'Risposta',
  testo:R`
  <ol>
  <li>Perché su una varietà compatta ogni mappa continua è propria?</li>
  <li>Che cosa afferma esattamente l'esistenza di un intorno tubolare, e a che cosa serve?</li>
  <li>Se $M$ si immerge in $\mathbb{R}^{N}$, si immerge anche in $\mathbb{R}^{N+1}$. E il viceversa?</li>
  </ol>`,
  indizi:[
   {label:R`domanda 1`, body:R`Perché la controimmagine di un <span class="str" data-str="compattezza">compatto</span> è un <b>chiuso dentro un compatto</b>, quindi compatta. <b>La compattezza del dominio rende automatica la condizione</b>, ed è il motivo per cui tutti gli enunciati si semplificano nel caso compatto: immersione più iniettività bastano. Le patologie — la retta densa sul toro, la circonferenza bucata dell'esercizio — richiedono tutte un dominio non compatto.`},
   {label:R`domanda 2`, body:R`Che ogni sottovarietà $S\subseteq M$ ha un intorno aperto diffeomorfo al <b>fibrato normale</b> di $S$, con $S$ che corrisponde alla sezione nulla. In parole: un intorno di $S$ somiglia a $S$ «ingrassata» in modo uniforme, e ogni punto vicino ha una proiezione ben definita su $S$. <b>Serve per trasportare problemi da $M$ a $S$</b> e viceversa: estendere campi, costruire <span class="str" data-str="omotopia">omotopie</span>, definire il grado. È lo strumento tecnico che rende utilizzabili le sottovarietà.`},
   {label:R`domanda 3`, body:R`Il primo verso è ovvio: si compone con l'inclusione $\mathbb{R}^{N}\subset\mathbb{R}^{N+1}$. <b>Il viceversa è falso</b>, e $\mathbb{RP}^{2}$ lo dimostra: si immerge in $\mathbb{R}^{4}$ e non in $\mathbb{R}^{3}$. <b>Esiste quindi una dimensione minima di immersione per ogni varietà</b>, che è un invariante non banale e che Whitney limita superiormente con $2n$ — senza dire quale sia nei casi concreti. Per le sfere è $n+1$, per gli spazi proiettivi dipende da $n$ in modo aritmeticamente complicato.`}
  ],
},

{ num:'gd-10-1', sezione:'gd-10',
  title:R`Tre mappe, e i loro valori critici`,
  fonte:R`il modo più rapido per fissare la differenza fra punti critici e valori critici · dal movimento gd-10`,
  testo:R`Per ciascuna mappa, determina l'insieme dei punti critici e l'insieme dei valori critici, e verifica direttamente l'enunciato di Sard: (a) $f(x)=x^{3}-3x$ da $\mathbb{R}$ in $\mathbb{R}$; (b) $g(x,y)=x^{2}+y^{2}$ da $\mathbb{R}^{2}$ in $\mathbb{R}$; (c) $H(x,y)=(x,y^{3})$ da $\mathbb{R}^{2}$ in $\mathbb{R}^{2}$.`,
  indizi:[
   {label:R`Le prime due, dove si conta sulle dita`, body:R`
    <p><b>(a)</b> La derivata è $3x^{2}-3$, che si annulla in $x=\pm1$: due punti critici. I valori corrispondenti sono $f(1)=-2$ e $f(-1)=2$, quindi l&rsquo;insieme dei valori critici è $\{-2,2\}$ — <b>due punti, misura nulla in $\mathbb{R}$</b>. Ogni altro livello è regolare, e infatti $f^{-1}(c)$ è un insieme finito di punti, cioè una sottovarietà di dimensione $1-1=0$, per ogni $c$ diverso da $\pm2$. Per $c=\pm2$ la controimmagine ha tre punti di cui uno doppio: la struttura di varietà sopravvive come insieme ma il teorema del valore regolare non si applica, e non deve.</p>
    <p><b>(b)</b> Il gradiente è $(2x,2y)$, nullo solo nell&rsquo;origine: <b>un solo punto critico</b>, e un solo valore critico, $g(0,0)=0$. Le controimmagini dei valori positivi sono circonferenze, cioè sottovarietà di dimensione $2-1=1$; la controimmagine di $0$ è un punto, che ha dimensione sbagliata; le controimmagini dei valori negativi sono vuote, e <b>il vuoto è una sottovarietà per convenzione</b>, il che non è una furbizia ma la ragione per cui l&rsquo;enunciato del teorema del valore regolare non ha eccezioni.</p>
    <p><b>Da notare il confronto</b>: in (a) l&rsquo;insieme critico è minuscolo e in (b) pure, ma questo è un accidente di esempi facili. Il punto di Sard è che <i>anche quando l&rsquo;insieme critico è enorme</i> la sua immagine è trascurabile, ed è il caso (c) a mostrarlo.</p>`},
   {label:R`La terza, dove l’insieme critico e infinito`, body:R`
    <p><b>(c)</b> La matrice jacobiana di $H(x,y)=(x,y^{3})$ è diagonale con entrate $1$ e $3y^{2}$, quindi il determinante è $3y^{2}$, che si annulla su tutta la retta $y=0$. <b>L&rsquo;insieme dei punti critici è una retta intera</b>: un insieme infinito, non numerabile, di misura nulla in $\mathbb{R}^{2}$ ma certamente non «pochi punti».</p>
    <p>L&rsquo;immagine di quella retta è $\{(x,0)\}$, cioè di nuovo una retta, e <b>una retta ha misura nulla in $\mathbb{R}^{2}$</b>: Sard è verificato. Si noti che qui l&rsquo;immagine non si è compressa affatto — la mappa ristretta a $y=0$ è l&rsquo;identità — e ciò nonostante il valore critico è trascurabile, semplicemente perché una retta è trascurabile nel piano. <b>È il caso che insegna a non cercare la compressione dove non c&rsquo;è</b>: Sard non dice che l&rsquo;immagine si schiaccia, dice che sta in un insieme trascurabile, e le due cose coincidono solo nel caso $m=n$ con differenziale degenere.</p>
    <p><b>Una domanda che vale la pena porsi su (c)</b>: $H$ è una biiezione di $\mathbb{R}^{2}$ in sé, continua con inversa continua, eppure ha un insieme critico enorme. Non c&rsquo;è contraddizione con niente, ma spiega perché la nozione di valore regolare non è invariante per omeomorfismi e lo è per diffeomorfismi: $H^{-1}(x,y)=(x,y^{1/3})$ non è liscia, e infatti $H$ è un omeomorfismo ma non un diffeomorfismo.</p>`}
  ],
},

{ num:'gd-10-2', sezione:'gd-10',
  title:R`Il conto dei cubetti, sui numeri`,
  fonte:R`l’esercizio che rende non memorizzabile la dimostrazione, perché la fa fare · dal movimento gd-10`,
  testo:R`Sia $F:[0,\delta]\to\mathbb{R}^{2}$ liscia, con $m=1$ e $n=2$, e siano $L$ una costante di Lipschitz di $F$ e $C$ la costante della stima di Taylor al secondo ordine sull&rsquo;intervallo. Esegui il conto dei cubetti con $K$ suddivisioni, usando Taylor e non solo la lipschitzianità, e scrivi l&rsquo;area totale del ricoprimento in funzione di $K$. Poi ripeti con $m=2$, $n=3$ e stabilisci quale dei due converge più in fretta.`,
  indizi:[
   {label:R`Il caso m=1, n=2`, body:R`
    <p>Si divide $[0,\delta]$ in $K$ intervallini di lunghezza $\delta/K$. Tutti i punti sono critici, perché il dominio ha dimensione minore del codominio. Su un intervallino che contiene $x$, la stima di Taylor dice che l&rsquo;immagine sta vicino alla retta tangente: lunga al più $L\delta/K$ nella direzione di $F'(x)$, e lontana da quella retta al più $C(\delta/K)^{2}$. Sta quindi in un rettangolino di area $(L\delta/K)\cdot C(\delta/K)^{2}$, e moltiplicando per i $K$ intervallini resta $LC\delta^{3}/K^{2}$.</p>
    <p><b>Il confronto con la sola lipschitzianità</b>: senza Taylor l&rsquo;immagine di ciascun intervallino sta in un quadrato di lato $L\delta/K$, e l&rsquo;area totale è $K\cdot(L\delta/K)^{2}=L^{2}\delta^{2}/K$. Va a zero anche così, ma come $1/K$; Taylor la porta a $1/K^{2}$, perché l&rsquo;immagine di un intervallino non è un quadrato ma un rettangolo sottile.</p>
    <p><b>L&rsquo;analisi dimensionale fa da controllo.</b> $\delta$ e $L\delta/K$ sono lunghezze, e $L$ è un numero puro. $C(\delta/K)^{2}$ è una distanza, quindi $C$ ha le dimensioni dell&rsquo;inverso di una lunghezza. Allora $LC\delta^{3}$ è una lunghezza al quadrato, come dev&rsquo;essere un&rsquo;area, e lo è anche $L^{2}\delta^{2}$. Se l&rsquo;area venisse una lunghezza al cubo si sarebbe perso un fattore $C$: è il controllo che tenere $\delta$ esplicito, invece di porre $\delta=1$, rende possibile.</p>
    <p><b>Il limite per $K\to\infty$ è zero</b>, quindi l&rsquo;immagine si ricopre con area arbitrariamente piccola: ha misura nulla. <b>Una curva liscia non riempie il piano</b>, e questo è il conto che lo dimostra: sei righe, nessuna teoria della misura.</p>`},
   {label:R`Il caso m=2, n=3, e il confronto`, body:R`
    <p>Ora i quadratini sono $K^{2}$, ciascuno di lato $\delta/K$. L&rsquo;immagine di ciascuno sta vicino al piano tangente: larga al più $L\delta/K$ nelle due direzioni dell&rsquo;immagine del differenziale, e spessa al più $C(\delta/K)^{2}$ nella terza. Il volume è $(L\delta/K)^{2}\cdot C(\delta/K)^{2}=L^{2}C\delta^{4}/K^{4}$, e moltiplicando per i $K^{2}$ quadratini resta $L^{2}C\delta^{4}/K^{2}$.</p>
    <p><b>I due convergono alla stessa velocità</b>, entrambi come $K^{-2}$, e non è un caso: in entrambi manca <i>una sola</i> dimensione, $n-m=1$. La formula generale è
    $$K^{m}\Big(\frac{L\delta}{K}\Big)^{m}\Big(C\frac{\delta^{2}}{K^{2}}\Big)^{n-m}=L^{m}\delta^{m}\,(C\delta^{2}/K^{2})^{n-m},$$
    e dice che <b>la velocità di convergenza dipende solo da $n-m$</b>, non separatamente da $m$ e da $n$. Il numero dei cubetti cresce come $K^{m}$ e il volume di ciascuno cala come $K^{-m}$ per la parte «larga»: quei due si cancellano esattamente, sempre. <b>Ciò che resta dopo la cancellazione è solo il fattore quadratico, elevato al numero di direzioni mancanti.</b></p>
    <p><b>La morale operativa</b>: in sede d&rsquo;esame il conto si rifà, non si cita. Sono tre fattori, quanti pezzi, quanto è largo, quanto è spesso, e il terzo è l&rsquo;unico che porta informazione. <b>Chi ricorda solo «lo schiacciamento quadratico batte il conteggio» ricostruisce il resto in trenta secondi</b>; chi ricorda la formula finale e non il meccanismo, se sbaglia un esponente non ha modo di accorgersene.</p>`}
  ],
},

{ num:'gd-10-3', sezione:'gd-10',
  title:R`Costruire il controesempio continuo`,
  fonte:R`l’esercizio che isola l’ipotesi, mostrando cosa succede a toglierla · dal movimento gd-10`,
  testo:R`Spiega perché la curva di Peano non contraddice Sard, e individua il punto preciso della dimostrazione che smette di funzionare per una mappa solo continua.`,
  indizi:[
   {label:R`Dove si rompe la catena`, body:R`
    <p>La curva di Peano è una mappa continua e suriettiva da $[0,1]$ al quadrato $[0,1]^{2}$. Se Sard valesse per le mappe continue, la curva avrebbe dominio di dimensione $m=1$, minore di quella $n=2$ del codominio, e immagine di misura piena: contraddizione. Quindi qualche passo deve rompersi, e vale la pena trovarlo invece di accontentarsi di «non è liscia».</p>
    <p><b>Il passo che si rompe è la lipschitzianità</b>, la stima con cui si dimostra il caso del dominio più piccolo e con cui una mappa liscia porta insiemi di misura nulla in insiemi di misura nulla. Una mappa continua su un compatto è <i>uniformemente</i> continua ma non lipschitziana: il modulo di continuità può essere arbitrariamente cattivo. Senza una costante $L$, l&rsquo;immagine di un intervallino di lunghezza $\delta/K$ non ha nessun bound sul diametro che vada a zero <b>alla stessa velocità</b>, e il conto dei cubetti non parte proprio. Per la curva di Peano, in effetti, l&rsquo;immagine di un intervallino di lunghezza $4^{-j}$ è un quadratino di lato $2^{-j}$: il diametro va come la <i>radice</i> della lunghezza, e quella radice è precisamente ciò che permette di riempire il piano.</p>
    <p><b>Il conto che chiude</b>: con $K=4^{j}$ intervallini, ciascuno con immagine di area $(2^{-j})^{2}=4^{-j}$, l&rsquo;area totale è $4^{j}\cdot4^{-j}=1$ per ogni $j$. <b>È il pareggio esatto</b>: nessuna informazione, per sempre. La liscezza non serve a rendere l&rsquo;argomento elegante: serve a rompere quel pareggio, ed è l&rsquo;unica cosa che lo rompe.</p>`},
   {label:R`E perché C^1 non basta in dimensione alta`, body:R`
    <p>C&rsquo;è un secondo controesempio, meno famoso e più sottile, che conviene almeno sapere che esiste: <b>Whitney costruì una funzione $C^{1}$ da $\mathbb{R}^{2}$ in $\mathbb{R}$ il cui insieme critico contiene un arco lungo il quale la funzione non è costante</b>. L&rsquo;immagine di quell&rsquo;arco è allora un intervallo, che in $\mathbb{R}$ ha misura positiva: Sard fallisce in classe $C^{1}$.</p>
    <p>Dove fallisce la dimostrazione in questo caso? Nel <b>terzo passo della dimostrazione</b> del teorema di Sard. La stratificazione richiede che, salendo negli strati $C_j$, il resto di Taylor diventi di ordine sempre più alto, e questo richiede derivate che in classe $C^{1}$ non esistono. Con $m=2$ e $n=1$ la condizione $k\ge\max(1,m-n+1)=2$ dice che serve $C^{2}$, e il controesempio vive esattamente nel buco fra $C^{1}$ e $C^{2}$. <b>La soglia non è un artefatto della dimostrazione: è tagliente</b>, e questo è raro abbastanza da valere la pena ricordarlo.</p>`}
  ],
},

{ num:'gd-11-1', sezione:'gd-11',
  title:R`La mappa di Hopf, valutata`,
  fonte:R`il conto minimo che toglie ogni astrazione alla formula · dal movimento gd-11`,
  testo:R`Calcola $h(z_1,z_2)$ per $z_1=z_2=\tfrac1{\sqrt2}$, e verifica che il risultato stia su $S^{2}$. Poi determina l'intera fibra sopra quel punto immagine.`,
  indizi:[
   {label:R`Il valore`, body:R`
    <p>La prima componente è $2z_1\bar z_2$ con entrambi i numeri reali e uguali a $\tfrac1{\sqrt2}$, quindi $2\cdot\tfrac1{\sqrt2}\cdot\tfrac1{\sqrt2}=1$: un numero complesso di parte reale $1$ e parte immaginaria nulla. La terza componente è $\tfrac12-\tfrac12=0$. <b>Dunque $h\left(\tfrac1{\sqrt2},\tfrac1{\sqrt2}\right)$ è il punto $(1,0,0)$</b>, che sta sull&rsquo;equatore di $S^{2}$ e ha norma $1$: la verifica è immediata.</p>
    <p><b>Da notare dove è finito il punto</b>: le due coordinate avevano lo stesso modulo, e infatti la terza componente — che misura lo sbilanciamento fra i moduli — è nulla, cioè si è sull&rsquo;equatore. <b>La terza componente di $h$ è la latitudine</b>, ed è il modo più rapido di sapere a occhio dove cade un punto senza fare il conto completo.</p>`},
   {label:R`La fibra`, body:R`
    <p>La fibra sopra $(1,0,0)$ è l&rsquo;orbita del punto sotto l&rsquo;azione della fase, cioè l&rsquo;insieme delle coppie $\left(\tfrac{e^{i\theta}}{\sqrt2},\tfrac{e^{i\theta}}{\sqrt2}\right)$ al variare di $\theta$. <b>È un cerchio</b>, e sta dentro $S^{3}$ perché la somma dei moduli quadri resta $1$ per ogni $\theta$.</p>
    <p>Vale la pena vederlo come sottoinsieme di $\mathbb{R}^{4}$, scrivendo $z_1=x_1+iy_1$ e $z_2=x_2+iy_2$: la fibra è l&rsquo;insieme dei punti con $x_1=x_2$ e $y_1=y_2$ e modulo unitario, cioè <b>l&rsquo;intersezione di $S^{3}$ con un piano bidimensionale</b> passante per l&rsquo;origine. <b>Questo è vero per ogni fibra</b>, ed è il modo più pulito di descriverle: le fibre di Hopf sono le intersezioni di $S^{3}$ con i piani complessi unidimensionali di $\mathbb{C}^{2}$, cioè con le rette complesse per l&rsquo;origine. Da qui si vede anche perché sono a due a due disgiunte — due rette complesse distinte si incontrano solo nell&rsquo;origine, che non sta sulla sfera — e perché l&rsquo;insieme delle fibre è $\mathbb{CP}^{1}$, che per definizione è l&rsquo;insieme delle rette complesse per l&rsquo;origine.</p>`}
  ],
},

{ num:'gd-11-2', sezione:'gd-11',
  title:R`La sfera di Bloch, e perché la fibrazione di Hopf riguarda anche la meccanica quantistica`,
  fonte:R`il conto che trasforma un oggetto geometrico in uno strumento di fisica · dal movimento gd-11`,
  testo:R`Uno stato di qubit si scrive $|\psi\rangle=\cos\tfrac\theta2\,|0\rangle+e^{i\varphi}\sin\tfrac\theta2\,|1\rangle$, cioè $z_1=\cos\tfrac\theta2$ e $z_2=e^{i\varphi}\sin\tfrac\theta2$. Calcola $h(z_1,z_2)$ e riconosci il risultato.`,
  indizi:[
   {label:R`Il conto`, body:R`
    <p><b>Prima componente.</b> $2z_1\bar z_2=2\cos\tfrac\theta2\,\sin\tfrac\theta2\,e^{-i\varphi}$, e il prodotto dei due fattori trigonometrici è $\sin\theta$ per la formula di duplicazione. Quindi la prima componente vale $\sin\theta\,e^{-i\varphi}$, cioè la coppia reale $(\sin\theta\cos\varphi,\,-\sin\theta\sin\varphi)$.</p>
    <p><b>Terza componente.</b> $|z_1|^{2}-|z_2|^{2}$, cioè $\cos^{2}\tfrac\theta2-\sin^{2}\tfrac\theta2$, che per la formula di duplicazione del coseno vale $\cos\theta$.</p>
    <p><b>Il risultato è il punto di coordinate sferiche $(\theta,\varphi)$ su $S^{2}$</b> — a meno del segno della seconda componente, che dipende dalla convenzione con cui si coniuga e corrisponde a orientare $\varphi$ nel verso opposto. <b>Questa è la sfera di Bloch</b>, e $\theta,\varphi$ sono esattamente gli angoli con cui si disegna lo stato di un qubit in ogni libro di informazione quantistica.</p>`},
   {label:R`Che cosa si è imparato, in fisica`, body:R`
    <p><b>La fase globale è la fibra.</b> Moltiplicare $|\psi\rangle$ per $e^{i\alpha}$ non cambia $h$, e infatti non cambia nessuna probabilità misurabile: <b>la non osservabilità della fase globale e la struttura di fibrato sono la stessa affermazione</b>. Lo spazio degli stati fisici non è $\mathbb{C}^{2}$ e non è $S^{3}$: è $S^{2}$, e ha due parametri reali perché i quattro di partenza perdono uno alla normalizzazione e uno alla fase.</p>
    <p><b>La fase relativa invece si vede</b>, ed è $\varphi$: compare nelle coordinate del punto sulla sfera, quindi è fisica. <b>La distinzione fra fase globale e fase relativa — che in un corso di MQ arriva come una regola da ricordare — qui è la distinzione fra il movimento lungo la fibra e il movimento sulla base.</b> È il genere di cosa per cui vale la pena aver fatto geometria.</p>
    <p><b>E la non banalità ha una conseguenza fisica.</b> Poiché il fibrato non è banale, <i>non esiste</i> un modo continuo e globale di scegliere la fase di uno stato al variare del punto sulla sfera di Bloch. Trasportando lo stato lungo un circuito chiuso sulla base, la fase non torna dov&rsquo;era: resta uno sfasamento che dipende solo dalla geometria del circuito. <b>È la fase di Berry</b>, ed è misurabile. Un teorema di geometria differenziale che diventa un numero su uno strumento è raro abbastanza da fermarsi a guardarlo.</p>`}
  ],
},

{ num:'gd-11-3', sezione:'gd-11',
  title:R`Perché il toro non è la sfera`,
  fonte:R`l’esercizio di controllo: applicare l’argomento a un caso in cui il fibrato è banale · dal movimento gd-11`,
  testo:R`Considera il fibrato banale dato dal toro $T^{2}$, cioè $S^{1}\times S^{1}$, che si proietta sul primo fattore $S^{1}$. Le fibre sono cerchi, la base è un cerchio. Mostra che due fibre non sono allacciate, e di' quale ingrediente di Hopf manca.`,
  indizi:[
   {label:R`Le fibre del toro`, body:R`
    <p>Le fibre sono i cerchi $\{p\}\times S^{1}$ per $p\in S^{1}$. Immergendo il toro in $\mathbb{R}^{3}$ nel modo consueto, sono i <b>meridiani</b>: i cerchietti che girano attorno al tubo. Due meridiani distinti stanno in due sezioni del tubo separate, e <b>si separano con una deformazione ovvia</b> — si scivola lungo il tubo finché stanno in due semispazi disgiunti. Numero di allacciamento zero.</p>
    <p><b>L&rsquo;ingrediente che manca non è la dimensione ma l&rsquo;incollamento.</b> Anche Hopf, ristretto a metà della base, ha fibre che si separano: il problema nasce quando si chiude la base e si devono incollare le due metà. Nel toro l&rsquo;incollamento è l&rsquo;identità, e il risultato è il prodotto. In Hopf l&rsquo;incollamento sull&rsquo;equatore è la mappa $e^{i\vartheta}\mapsto e^{i\vartheta}$ vista come rotazione della fibra, cioè un giro completo, e <b>quel giro è il numero intero che misura la non banalità</b>.</p>`},
   {label:R`La morale, e come si generalizza`, body:R`
    <p>I fibrati in cerchi sopra $S^{2}$ sono classificati da un intero, che è il <b>numero di avvolgimento</b> della funzione di transizione sull&rsquo;equatore. Lo zero dà il prodotto $S^{2}\times S^{1}$; l&rsquo;uno dà Hopf; gli altri interi danno i cosiddetti <b>spazi lenticolari</b>, che sono quozienti di $S^{3}$. <b>Una famiglia intera di varietà tridimensionali, tutte con le stesse fibre e la stessa base, distinte da un numero</b>.</p>
    <p>In fisica quell&rsquo;intero è la <b>carica del monopolo</b>, e il fatto che sia intero — invece che un numero reale qualunque — è la quantizzazione di Dirac. <b>L&rsquo;esercizio di geometria e l&rsquo;argomento di Dirac sono lo stesso conto</b>: perché la fase sia definita in modo coerente sulle due carte, il salto sull&rsquo;equatore dev&rsquo;essere un multiplo intero di $2\pi$.</p>`}
  ],
},

{ num:'gd-12-1', sezione:'gd-12',
  title:R`Due campi che commutano, e perché`,
  fonte:R`il caso in cui la parentesi è nulla per una ragione, non per caso · dal movimento gd-12`,
  testo:R`Calcola $[X,Y]$ per $X=x\,\partial_x$ e $Y=y\,\partial_y$ su $\mathbb{R}^{2}$. Poi spiega geometricamente il risultato usando i flussi.`,
  indizi:[
   {label:R`Il conto`, body:R`
    <p>Applicando la procedura: la prima componente del risultato è $X$ applicato al coefficiente di $\partial_x$ in $Y$ — che è zero — meno $Y$ applicato al coefficiente $x$, cioè $y\,\partial_y(x)$, di nuovo zero. La seconda componente è simmetrica e dà lo stesso. <b>La parentesi si annulla identicamente</b>.</p>
    <p>Rifacendolo con il commutatore su una funzione, per esercizio: $XY(f)$ è $x\,\partial_x(y\,\partial_y f)$, cioè $xy\,\partial_x\partial_y f$, perché $y$ non dipende da $x$ e passa fuori dalla derivata. Simmetricamente $YX(f)$ è $yx\,\partial_y\partial_x f$, e i due coincidono per Schwarz. <b>Qui la cancellazione è totale: non resta nemmeno il termine del primo ordine</b>, perché nessuno dei due campi ha coefficienti che dipendono dalla variabile dell&rsquo;altro.</p>`},
   {label:R`La ragione geometrica`, body:R`
    <p>Il flusso di $X$ è la dilatazione orizzontale — l&rsquo;ascissa viene moltiplicata per un fattore che cresce esponenzialmente col tempo — e quello di $Y$ è la dilatazione verticale, che agisce solo sull&rsquo;ordinata. <b>Le due trasformazioni toccano coordinate diverse e non si disturbano</b>: dilatare prima in orizzontale e poi in verticale dà lo stesso punto dell&rsquo;ordine opposto.</p>
    <p><b>Il criterio generale che si legge in questo esempio</b>: due campi commutano quando i loro flussi si possono eseguire in qualunque ordine, e questo succede tipicamente quando agiscono su «direzioni indipendenti» in un senso che si può rendere preciso. Per il teorema citato nel controllo lampo, ciò equivale a dire che esiste una carta in cui i due campi sono i campi coordinati: qui la carta c&rsquo;è ed è logaritmica, $u=\log x$ e $v=\log y$, dove i due campi diventano $\partial_u$ e $\partial_v$. <b>Trovare esplicitamente quella carta è il modo più convincente di verificare il risultato.</b></p>`}
  ],
},

{ num:'gd-12-2', sezione:'gd-12',
  title:R`Un coefficiente non lineare`,
  fonte:R`il conto che mostra che la parentesi deriva i coefficienti · dal movimento gd-12`,
  testo:R`Calcola $[X,Y]$ per $X=\partial_x$ e $Y=x^{2}\,\partial_y$, e confronta con il caso $Y=x\,\partial_y$, dove $[X,Y]=\partial_y$ e il quadratino dei flussi resta aperto di $t^{2}$ in verticale. Che cosa cambia nel difetto di chiusura del quadratino?`,
  indizi:[
   {label:R`Il conto e il confronto`, body:R`
    <p>Il termine che sopravvive è la derivata del coefficiente di $Y$ lungo $X$, cioè la derivata di $x^{2}$ rispetto a $x$. Quindi la parentesi vale $2x\frac{\partial}{\partial y}$.</p>
    <p><b>La differenza col caso lineare è che ora la parentesi dipende dal punto</b>: nell&rsquo;origine è nulla, e cresce allontanandosi. Nel caso $Y=x\,\partial_y$ la parentesi era il campo costante $\partial_y$, uguale ovunque. <b>Si è passati da una non commutatività uniforme a una che varia</b>, ed è la situazione generica: la parentesi è un campo, e come ogni campo ha il diritto di cambiare da punto a punto.</p>`},
   {label:R`Il quadratino, rifatto`, body:R`
    <p>Si percorre il quadratino dei flussi — avanti lungo $X$ per un tempo $t$, avanti lungo $Y$, indietro lungo $X$, indietro lungo $Y$ — a partire dall&rsquo;origine: si va in $(t,0)$, poi si sale con velocità pari a $x^{2}$, che lungo quel tratto vale $t^{2}$, per un tempo $t$, arrivando a quota $t^{3}$; si torna indietro in orizzontale e il quarto tratto è di nuovo nullo. <b>Lo scarto è $t^{3}$, non $t^{2}$</b>.</p>
    <p>Non è una contraddizione con la formula generale: quella dice che lo scarto è $t^{2}[X,Y](p)$, e <b>nell&rsquo;origine $[X,Y]$ vale zero</b>, quindi il termine principale svanisce e resta il successivo. <b>Partendo da un punto con $x\ne0$ lo scarto torna a essere quadratico</b>, con coefficiente $2x$. È un buon esercizio di controllo: la formula non è sbagliata, è che si è scelto il punto in cui il coefficiente si annulla, ed è lo stesso fenomeno per cui un massimo si riconosce dalla derivata seconda solo dove la prima è nulla.</p>`}
  ],
},

{ num:'gd-12-3', sezione:'gd-12',
  title:R`L’algebra delle rotazioni, che è il momento angolare`,
  fonte:R`il conto che collega la parentesi di Lie alla meccanica quantistica · dal movimento gd-12`,
  testo:R`Su $\mathbb{R}^{3}$ si considerino i generatori delle rotazioni attorno ai tre assi: $L_1=y\,\partial_z-z\,\partial_y$, $L_2=z\,\partial_x-x\,\partial_z$, $L_3=x\,\partial_y-y\,\partial_x$. Calcola $[L_1,L_2]$ e confronta il risultato con le regole di commutazione del momento angolare.`,
  indizi:[
   {label:R`Il conto`, body:R`
    <p>Applicando la procedura componente per componente, o svolgendo il commutatore su una funzione, tutti i termini secondi si elidono e restano soltanto quelli in cui $L_1$ deriva i coefficienti di $L_2$ e viceversa. Il risultato è $y\frac{\partial}{\partial x}-x\frac{\partial}{\partial y}$.</p>
    <p><b>Cioè $-L_3$</b>, e il segno non è un errore di conto: va guardato, perché è il punto interessante dell&rsquo;esercizio. I tre campi si chiudono fra loro — la parentesi di due di essi è (a meno di segno) il terzo — e <b>formano quindi un&rsquo;algebra di Lie tridimensionale dentro lo spazio infinito-dimensionale di tutti i campi su $\mathbb{R}^{3}$</b>. È l&rsquo;algebra $\mathfrak{so}(3)$, e nei gruppi di Lie la si ritroverà come spazio tangente al gruppo delle rotazioni.</p>`},
   {label:R`Il segno, e perché torna con la meccanica quantistica`, body:R`
    <p>In meccanica quantistica si scrive $[\hat L_x,\hat L_y]=i\hbar\hat L_z$, con il segno positivo, e sembra in contrasto con quanto appena calcolato. <b>Non lo è, ed è un buon esercizio di coerenza fra le due lingue.</b> Gli operatori quantistici sono $\hat L_k=-i\hbar L_k$, cioè i campi moltiplicati per $-i\hbar$. Calcolando il commutatore degli operatori si raccoglie un fattore $(-i\hbar)^{2}$, cioè $-\hbar^{2}$, che moltiplica il risultato geometrico $-L_3$ e dà $\hbar^{2}L_3$; d&rsquo;altra parte $i\hbar\hat L_z$ vale $i\hbar\cdot(-i\hbar L_3)$, di nuovo $\hbar^{2}L_3$. <b>Le due scritture coincidono, e la differenza di segno apparente è tutta nel fattore immaginario della convenzione fisica.</b></p>
    <p><b>Che cosa si è guadagnato a fare il conto in geometria.</b> Le regole di commutazione del momento angolare, che in un corso di MQ arrivano come postulato o come conto con gli operatori, qui sono un fatto sui campi vettoriali: <b>sono il difetto di chiusura del quadratino fatto con due rotazioni</b>. Ruotare di poco attorno a $x$, poi attorno a $y$, poi indietro attorno a $x$ e indietro attorno a $y$ non riporta l&rsquo;oggetto nella posizione iniziale, e ciò che resta è una piccola rotazione attorno a $z$. <b>È il quadratino dei flussi</b> (avanti, avanti, indietro, indietro), applicato a due rotazioni invece che a due dilatazioni — lo si tiene in mano come un libro vero, si fanno le quattro mezze mosse nell&rsquo;ordine detto, e si vede a occhio la rotazione residua attorno al terzo asse — e l&rsquo;algebra degli operatori formalizza il conto senza renderlo più vero.</p>`}
  ],
},

{ num:'gd-13-1', sezione:'gd-13',
  title:R`Il campo che vive esattamente un tempo π`,
  fonte:R`il caso in cui il tempo di vita si calcola in due modi e coincide · dal movimento gd-13`,
  testo:R`Sul dominio $\mathbb{R}$ si consideri $X=(1+x^{2})\,\partial_x$. Determina la curva integrale con $x(0)=0$, il suo intervallo massimale, e ricalcola il tempo di vita totale con l'integrale del reciproco.`,
  indizi:[
   {label:R`La soluzione, e l’intervallo`, body:R`
    <p>Separando le variabili si riconosce la primitiva dell&rsquo;arcotangente, e la soluzione con dato nullo è $x(t)=\tan t$. Si verifica direttamente derivando: la derivata della tangente è $1+\tan^{2}t$, cioè esattamente $1+x^{2}$ valutato sulla soluzione. <b>L&rsquo;intervallo massimale è $(-\pi/2,\ \pi/2)$</b>, perché la tangente esplode agli estremi.</p>
    <p><b>Da notare che si scappa in entrambe le direzioni del tempo</b>, a differenza dell&rsquo;esempio $\dot x=x^{2}$, dove la soluzione con dato positivo esisteva per tutto il passato. Qui il campo è positivo ovunque e limitato dal basso da $1$, quindi il punto si muove sempre verso destra a velocità almeno unitaria e non può che raggiungere gli estremi. <b>La vita totale è $\pi$</b>, e si può leggere questo numero come l&rsquo;area sotto una curva.</p>`},
   {label:R`Il conto con l’integrale, e perché viene pi`, body:R`
    <p>Il tempo per andare da $-\infty$ a $+\infty$ è l&rsquo;integrale del reciproco del campo su tutta la retta: $\int_{-\infty}^{\infty}\frac{dx}{1+x^{2}}=\pi$, che è la lunghezza dell&rsquo;intervallo trovato prima. <b>I due metodi coincidono, come devono</b>, e il secondo non ha richiesto di risolvere l&rsquo;equazione.</p>
    <p><b>Il significato del conto</b> vale più del risultato: il reciproco del campo è il <i>tempo speso per unità di spazio</i>, e integrarlo lungo il cammino dà il tempo totale. È la stessa idea con cui si calcola il tempo di percorrenza conoscendo la velocità in funzione della posizione, e in questa forma si applica a ogni campo unidimensionale che non si annulla. <b>Quando il campo si annulla in un punto, l&rsquo;integrale diverge lì</b> — e infatti un punto di equilibrio non si raggiunge mai in tempo finito, il che è un altro modo di enunciare l&rsquo;unicità.</p>`}
  ],
},

{ num:'gd-13-2', sezione:'gd-13',
  title:R`Il campo (1 + x²)∂ₓ, su una varietà compatta`,
  fonte:R`l’esercizio che isola il ruolo della geometria: stesso campo, esito opposto · dal movimento gd-13`,
  testo:R`Sul cerchio $S^{1}$, parametrizzato dall'angolo $\vartheta$, si consideri il campo $\partial_\vartheta$ di velocità angolare costante. È completo? E che cosa succede al campo $X=(1+x^{2})\partial_x$ su $\mathbb{R}$, le cui curve integrali $x(t)=\tan(t+c)$ fuggono all'infinito in un tempo finito, se si identifica $\mathbb{R}$ con $S^{1}$ meno un punto?`,
  indizi:[
   {label:R`Il cerchio`, body:R`
    <p>Il campo $\partial_\vartheta$ ha curve integrali $\vartheta(t)=\vartheta_0+t$, definite per ogni tempo: sono periodiche di periodo $2\pi$ e percorrono il cerchio all&rsquo;infinito. <b>È completo</b>, e lo si sapeva già senza conti dal corollario del lemma di fuga: $S^{1}$ è compatta.</p>
    <p><b>Vale la pena osservare che la stessa curva, letta in una carta, sembra fuggire.</b> Togliendo un punto al cerchio e usando una carta che lo manda in $\mathbb{R}$, la soluzione raggiunge l&rsquo;estremo della carta in tempo finito e la descrizione in coordinate si interrompe. <b>Non è la soluzione a finire, è la carta</b>, ed è precisamente la distinzione da stabilire: la fuga è un fatto sulla varietà, non sulla carta.</p>`},
   {label:R`Il campo $(1+x^{2})\partial_x$, compattificato`, body:R`
    <p>La proiezione stereografica identifica $\mathbb{R}$ con $S^{1}$ meno il polo. Trasportando $X=(1+x^{2})\partial_x$ attraverso quella identificazione si ottiene un campo su $S^{1}$ meno un punto che — ed è il conto interessante — <b>si estende in modo liscio al punto mancante</b>, dove non si annulla. Il fattore $1+x^{2}$ è esattamente quello che compensa la contrazione della proiezione vicino al polo.</p>
    <p><b>Il campo esteso è completo</b>, e le sue curve integrali sono i giri del cerchio: ciò che in $\mathbb{R}$ appariva come una fuga all&rsquo;infinito in tempo $\pi/2$ è, sul cerchio, il passaggio attraverso il polo. <b>Dopo di che la soluzione riappare dall&rsquo;altra parte</b>, cioè da $-\infty$, e continua. La vita totale $\pi$ che si era calcolata è il tempo di un giro completo.</p>
    <p><b>È l&rsquo;esempio che riassume il movimento</b>: la stessa equazione, due varietà, due esiti opposti. La domanda «questa soluzione esiste per sempre?» non ha risposta finché non si dice <i>dove</i> vive, e questa è la ragione per cui il problema di Cauchy si studia su varietà e non solo in $\mathbb{R}^{n}$.</p>`}
  ],
},

{ num:'gd-13-3', sezione:'gd-13',
  title:R`I campi lineari sono sempre completi`,
  fonte:R`il criterio che copre quasi tutto cio che si incontra in fisica · dal movimento gd-13`,
  testo:R`Mostra che il campo $X=x\,\partial_x$ su $\mathbb{R}$ è completo, e generalizza: perché ogni campo lineare $\dot{\mathbf x}=A\mathbf x$ su $\mathbb{R}^{n}$ è completo, qualunque sia la matrice $A$?`,
  indizi:[
   {label:R`Il caso unidimensionale`, body:R`
    <p>La soluzione con dato $x_0$ è $x_0e^{t}$: si verifica derivando, e la derivata riproduce la funzione stessa, cioè il campo valutato sulla soluzione. <b>È definita per ogni $t$ reale</b>, e cresce senza limite ma senza mai esplodere in tempo finito.</p>
    <p>Col criterio dell&rsquo;integrale si ritrova lo stesso: il tempo per andare da $x_0$ all&rsquo;infinito è l&rsquo;integrale del reciproco di $x$, che diverge logaritmicamente. <b>La crescita esponenziale della soluzione e la divergenza logaritmica dell&rsquo;integrale sono lo stesso fatto letto nei due versi</b>, e conviene tenerli associati perché è l&rsquo;esempio limite: qualunque crescita più che lineare del campo produce fuga, la lineare no.</p>`},
   {label:R`Il caso generale, e perché la ragione è la lipschitzianità`, body:R`
    <p>Una mappa lineare è globalmente lipschitziana, con costante la norma della matrice: la differenza delle immagini è la matrice applicata alla differenza, e la norma della matrice la controlla. <b>La lipschitzianità globale è l&rsquo;ipotesi sotto cui il teorema classico dà esistenza globale</b>, quindi ogni campo lineare è completo senza bisogno di risolverlo.</p>
    <p><b>Il conto esplicito conferma e dice di più</b>: la soluzione è l&rsquo;esponenziale della matrice applicata al dato iniziale, ed è definita per ogni tempo perché la serie dell&rsquo;esponenziale converge sempre. <b>Le curve integrali di un campo lineare formano quindi un gruppo a un parametro di trasformazioni lineari</b>, che è l&rsquo;esempio più semplice di flusso e il primo caso di sottogruppo a un parametro di un gruppo di Lie.</p>
    <p><b>La conseguenza per la fisica</b>: ogni sistema lineare — oscillatori, circuiti, equazioni di Maxwell nel vuoto, l&rsquo;equazione di Schrödinger — è automaticamente completo, e le singolarità in tempo finito sono un fenomeno esclusivamente non lineare. <b>Quando si legge di una soluzione che esplode in tempo finito, la non linearità è sempre la causa</b>, e il grado di non linearità decide la soglia, come si è visto con l&rsquo;esponente $p\gt1$.</p>`}
  ],
},

{ num:'gd-14-1', sezione:'gd-14',
  title:R`L’esponenziale di una matrice, senza formule magiche`,
  fonte:R`il conto che rende concreto il passaggio dall’algebra al gruppo · dal movimento gd-14`,
  testo:R`Sia $J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Calcola $e^{J}$ sommando la serie, verifica che appartiene a $SO(2)$, e controlla la legge $e^{sJ}e^{tJ}=e^{(s+t)J}$ — che per matrici generiche è falsa.`,
  indizi:[
   {label:R`La serie, raccolta a coppie`, body:R`
    <p>Il punto è che $J$ elevata al quadrato dà l&rsquo;opposto dell&rsquo;identità, quindi le potenze si ripetono con periodo quattro. Separando la serie esponenziale nei termini di indice pari e dispari, i primi ricostruiscono la serie del coseno moltiplicata per l&rsquo;identità e i secondi quella del seno moltiplicata per $J$. <b>Si ottiene la matrice di rotazione di un angolo pari al parametro</b>, e per il parametro uguale a uno l&rsquo;entrata in alto a sinistra vale $\cos1$.</p>
    <p><b>Questo è il meccanismo generale dell&rsquo;esponenziale</b>, ed è utile riconoscerlo: quando la matrice soddisfa un&rsquo;equazione algebrica semplice, le potenze alte si riducono alle basse e la serie si somma in forma chiusa. È la stessa ragione per cui l&rsquo;esponenziale delle matrici di Pauli dà seni e coseni, e per cui l&rsquo;esponenziale di una matrice nilpotente è un polinomio.</p>
    <p><b>La verifica di appartenenza</b>: il determinante della matrice ottenuta vale uno per l&rsquo;identità fondamentale fra seno e coseno, e le colonne sono ortonormali. Quindi $e^{J}$ sta in $SO(2)$, come deve, perché $J$ è antisimmetrica — e l&rsquo;antisimmetria è esattamente la condizione che definisce $\mathfrak{so}(2)$. <b>Si noti che $J$ ha traccia nulla</b>: è il caso particolare della regola secondo cui il determinante dell&rsquo;esponenziale è l&rsquo;esponenziale della traccia, che qui dà uno.</p>`},
   {label:R`La legge di gruppo, e perché in generale non vale`, body:R`
    <p>Moltiplicando le due matrici di rotazione e usando le formule di addizione si trova che l&rsquo;entrata in alto a sinistra del prodotto vale $\cos(s+t)$, cioè quella dell&rsquo;esponenziale della somma. <b>La legge vale</b>, ed era garantita perché le due matrici commutano fra loro — sono multipli della stessa $J$.</p>
    <p><b>Per due matrici qualunque la legge è falsa</b>, e questo è il punto dell&rsquo;esercizio. Il prodotto $e^{A}e^{B}$ non è $e^{A+B}$ se $A$ e $B$ non commutano, e la correzione al primo ordine è governata dal commutatore: è la formula di Baker-Campbell-Hausdorff, il cui primo termine correttivo è metà della <span class="str" data-str="parentesi-di-lie">parentesi di Lie</span>. <b>La non commutatività del gruppo è la parentesi dell&rsquo;algebra</b>, e questo esercizio è il caso in cui la parentesi si annulla e quindi non si vede nulla.</p>
    <p><b>Conseguenza fisica immediata</b>: comporre due rotazioni attorno ad assi diversi non equivale a ruotare attorno alla somma dei generatori, ed è il motivo per cui le rotazioni nello spazio non si sommano come i vettori. Per le traslazioni invece sì, perché il gruppo è commutativo — <b>e la differenza fra i due casi è tutta nell&rsquo;algebra di Lie</b>.</p>`}
  ],
},

{ num:'gd-14-2', sezione:'gd-14',
  title:R`Contare le dimensioni senza parametrizzare`,
  fonte:R`il metodo che funziona per ogni gruppo di matrici, e si fa a mente · dal movimento gd-14`,
  testo:R`Determina la dimensione di $SO(4)$, di $U(n)$ e di $SL(2,\mathbb{R})$ contando le equazioni indipendenti, e verifica in ciascun caso che il risultato coincida con la dimensione dello spazio delle matrici che formano l'algebra.`,
  indizi:[
   {label:R`Il metodo, e i tre casi`, body:R`
    <p>La regola è quella dei valori regolari: se il gruppo è la controimmagine di un valore regolare, la sua dimensione è quella dello spazio di partenza meno quella dello spazio d&rsquo;arrivo. Per $SO(n)$ lo spazio di partenza sono le matrici $n\times n$ e l&rsquo;arrivo sono le matrici <i>simmetriche</i>, perché $A^{T}A$ è sempre simmetrica. Quindi la dimensione è $n^{2}$ meno $\frac{n(n+1)}{2}$, cioè $\frac{n(n-1)}{2}$, e per $n=4$ si ottiene <b>dimensione $6$</b>.</p>
    <p><b>Per $U(n)$</b> la condizione è che il prodotto della matrice per la sua aggiunta sia l&rsquo;identità, e il risultato è sempre hermitiano: le matrici hermitiane $n\times n$ formano uno spazio reale di dimensione $n^{2}$, e le matrici complesse uno di dimensione reale $2n^{2}$. La differenza è $n^{2}$. <b>Per $SU(n)$</b> si aggiunge la condizione sul determinante, che toglie una dimensione reale: resta $n^{2}-1$.</p>
    <p><b>Per $SL(2,\mathbb{R})$</b> la sola condizione è che il determinante valga uno, cioè una equazione reale su quattro parametri reali: dimensione tre. È lo stesso numero di $SO(3)$ e $SU(2)$, e le tre algebre <i>non</i> sono isomorfe — $\mathfrak{sl}_2(\mathbb{R})$ ha una struttura diversa, e il gruppo non è compatto. <b>La dimensione non classifica</b>, ed è utile saperlo prima di dedurre troppo da un conto di parametri.</p>`},
   {label:R`Il controllo dal lato dell’algebra`, body:R`
    <p>Ogni conto si può rifare guardando l&rsquo;algebra, ed è il controllo che conviene sempre fare. L&rsquo;algebra si ottiene derivando la condizione lungo una curva che parte dall&rsquo;identità: per $SO(n)$ si trova che la matrice tangente dev&rsquo;essere <b>antisimmetrica</b>, e le antisimmetriche $n\times n$ formano uno spazio di dimensione $\frac{n(n-1)}{2}$ — lo stesso numero.</p>
    <p><b>Per $U(n)$</b> la derivazione dà le matrici <b>antihermitiane</b>, di dimensione reale $n^{2}$; per $SU(n)$ si aggiunge la traccia nulla, che toglie uno. <b>Per $SL(n)$</b> si ottengono le matrici a traccia nulla, perché la derivata del determinante nell&rsquo;identità è la traccia. <b>Quest&rsquo;ultimo fatto vale la pena ricordarlo a sé</b>: è la formula di Jacobi, ed è il motivo per cui la condizione «determinante uno» si linearizza in «traccia zero».</p>
    <p><b>Che i due conti coincidano non è una coincidenza ma il teorema del valore regolare</b>: lo spazio tangente alla fibra è il nucleo del differenziale, e contare il nucleo è contare le equazioni linearizzate. <b>Il conto sull&rsquo;algebra è però più sicuro</b>, perché la linearizzazione si fa senza doversi chiedere se il valore sia regolare.</p>`}
  ],
},

{ num:'gd-14-3', sezione:'gd-14',
  title:R`Perché SO(3) non è omeomorfo a S³`,
  fonte:R`l’esercizio che separa le due varietà senza topologia algebrica · dal movimento gd-14`,
  testo:R`Senza usare il gruppo fondamentale, trova una differenza fra $S^{3}$ e $\mathbb{RP}^{3}$ che si possa constatare con gli strumenti del corso. Poi spiega perché i due gruppi hanno la stessa algebra pur non essendo la stessa varietà.`,
  indizi:[
   {label:R`Una differenza constatabile`, body:R`
    <p>La via più diretta è l&rsquo;<span class="str" data-str="orientabilita">orientabilità</span> e la struttura del rivestimento: $S^{3}$ ammette una mappa di due a uno <i>su</i> $\mathbb{RP}^{3}$ — l&rsquo;identificazione antipodale — mentre non esiste nessuna mappa di due a uno da $\mathbb{RP}^{3}$ su $S^{3}$ che sia un rivestimento. <b>La relazione fra i due spazi non è simmetrica</b>, e già questo mostra che non sono lo stesso oggetto, perché un <span class="str" data-str="omeomorfismo">omeomorfismo</span> renderebbe ogni proprietà simmetrica.</p>
    <p><b>Una seconda via, più concreta</b>: in $\mathbb{RP}^{3}$ esiste una curva chiusa il cui «doppio» è contraibile mentre lei non lo è, e questo si constata fisicamente con il trucco della cintura o della tazza d&rsquo;acqua — ruotando di $2\pi$ il braccio si resta attorcigliati, ruotando di $4\pi$ ci si scioglie. <b>Non è una dimostrazione formale, ma è un esperimento ripetibile</b>, ed è il motivo per cui questa differenza topologica è la più tangibile di tutta la matematica.</p>`},
   {label:R`Perché l’algebra non vede la differenza`, body:R`
    <p>L&rsquo;algebra di Lie è lo spazio tangente all&rsquo;identità: un oggetto <b>puramente locale</b>. Due gruppi che coincidono in un intorno dell&rsquo;identità hanno la stessa algebra, e il rivestimento $SU(2)\to SO(3)$ è proprio un diffeomorfismo vicino all&rsquo;identità — i due fogli si separano solo globalmente, quando si percorre un cammino intero.</p>
    <p><b>La morale, e vale anche fuori di qui</b>: l&rsquo;algebra di Lie determina il gruppo solo localmente. Fissata un&rsquo;algebra, esiste <i>un solo</i> gruppo semplicemente connesso che la realizza — qui $SU(2)$ — e tutti gli altri si ottengono quozientandolo per un sottogruppo discreto del centro. <b>$SO(3)$ è $SU(2)$ quozientato per $\{\pm I\}$</b>, ed è tutta la differenza fra i due.</p>
    <p><b>La conseguenza in fisica è che le rappresentazioni non coincidono.</b> Le rappresentazioni dell&rsquo;algebra sono le stesse per i due gruppi — sono quelle etichettate dallo spin, intero e semintero — ma solo quelle di spin intero scendono a $SO(3)$. <b>Lo spin semintero esiste perché la natura rappresenta il gruppo semplicemente connesso</b>, non quello delle rotazioni vere, e questo è il contenuto fisico di questo conto.</p>`}
  ],
},

{ num:'gd-15-1', sezione:'gd-15',
  title:R`Risalire dal flusso al campo che lo genera`,
  fonte:R`il conto inverso, che è quello che si sbaglia più spesso · dal movimento gd-15`,
  testo:R`È data la famiglia di mappe $\Phi_t(x)=xe^{t}$ su $\mathbb{R}$. Verifica che è un flusso, trova il campo che la genera, e controlla che l'inversa di $\Phi_t$ sia $\Phi_{-t}$.`,
  indizi:[
   {label:R`Le tre verifiche`, body:R`
    <p><b>Al tempo zero</b> la mappa è l&rsquo;identità, perché l&rsquo;esponenziale di zero vale uno. <b>La proprietà di gruppo</b> segue dalla proprietà dell&rsquo;esponenziale: applicando prima il tempo $s$ e poi il tempo $t$ si moltiplica per il prodotto dei due esponenziali, che è l&rsquo;esponenziale della somma. <b>L&rsquo;inversa</b> si legge dalla stessa proprietà: componendo il tempo $t$ con il tempo opposto si ottiene l&rsquo;identità, e infatti il prodotto dei due esponenziali vale $1$ — il che è il conto dietro la scrittura $\Phi_{-t}\circ\Phi_t$.</p>
    <p><b>Il campo si ottiene derivando in $t=0$</b>, ed è la definizione di generatore infinitesimale: la derivata rispetto al tempo della posizione, valutata all&rsquo;istante iniziale, vale $x_0$. Quindi <b>il generatore e $x\,\partial_x$</b>, cioè il campo di dilatazione. <b>Si noti l&rsquo;ordine delle operazioni</b>: si deriva rispetto al tempo tenendo fermo il punto di partenza, non rispetto alla posizione. Invertire i due è l&rsquo;errore tipico e produce il campo sbagliato.</p>`},
   {label:R`Che cosa dice il segno del campo`, body:R`
    <p>Il campo $x\,\partial_x$ punta verso l&rsquo;esterno a destra dell&rsquo;origine e verso l&rsquo;esterno a sinistra — cioè si allontana sempre dall&rsquo;origine — e si annulla nell&rsquo;origine stessa, che è quindi un <b>punto fisso del flusso</b>. Coerentemente, $\Phi_t(0)$ vale zero per ogni $t$.</p>
    <p><b>Gli zeri del campo sono esattamente i punti fissi del flusso</b>, ed è una corrispondenza che vale sempre: la curva integrale da un punto dove il campo si annulla è costante, per unicità. <b>È il primo strumento della teoria qualitativa</b> — si trovano gli zeri, si linearizza attorno a ciascuno, e si legge il comportamento locale dal segno degli autovalori. Qui l&rsquo;autovalore è $+1$ e l&rsquo;origine è un punto fisso <i>repulsivo</i>.</p>`}
  ],
},

{ num:'gd-15-2', sezione:'gd-15',
  title:R`Il flusso di un campo lineare, in due dimensioni`,
  fonte:R`il caso in cui esponenziale di matrice e flusso sono la stessa cosa · dal movimento gd-15`,
  testo:R`Sia $A=\begin{pmatrix}1&0\\0&2\end{pmatrix}$ e si consideri il campo lineare $\dot{\mathbf x}=A\mathbf x$ su $\mathbb{R}^{2}$. Scrivi il flusso, di' se è completo, e descrivi le orbite.`,
  indizi:[
   {label:R`Il flusso, e la completezza`, body:R`
    <p>Il flusso è l&rsquo;esponenziale della matrice moltiplicata per il tempo, applicato al dato iniziale. Essendo $A$ diagonale, l&rsquo;esponenziale si calcola entrata per entrata: la prima coordinata viene moltiplicata per $e^{t}$ e la seconda per <b>$e^{2t}$</b>. <b>Il flusso è definito per ogni tempo reale e ogni punto</b>, quindi il campo è completo — come dev&rsquo;essere per ogni campo lineare, la cui crescita al più esponenziale non raggiunge l&rsquo;infinito in tempo finito.</p>
    <p><b>La verifica della proprietà di gruppo è gratuita</b>: componendo due volte si moltiplicano gli esponenziali, e per una matrice fissata le due esponenziali commutano sempre. <b>Questo è il caso in cui esponenziale di matrice e flusso coincidono letteralmente</b>, ed è il motivo per cui i due argomenti si studiano insieme: lo stesso oggetto è un sottogruppo a un parametro se lo si guarda dal gruppo delle matrici invertibili, e un flusso se lo si guarda dal piano su cui agisce.</p>`},
   {label:R`Le orbite, e il nodo improprio`, body:R`
    <p>Eliminando il tempo fra le due coordinate si trova che le orbite sono le curve del tipo «seconda coordinata proporzionale al quadrato della prima», cioè <b>parabole</b> tangenti all&rsquo;asse lento. Gli assi coordinati sono orbite a sé — le semirette — e l&rsquo;origine è l&rsquo;unico punto fisso.</p>
    <p><b>La forma delle orbite è governata dal rapporto degli autovalori</b>, non dai loro valori: se fossero stati uguali le orbite sarebbero state rette per l&rsquo;origine, se fossero stati di segno opposto sarebbero state iperboli e l&rsquo;origine una sella. <b>Qui entrambi sono positivi e diversi, e la configurazione si chiama nodo improprio</b>: tutto scappa dall&rsquo;origine, ma più in fretta lungo la direzione con autovalore maggiore, e per questo le traiettorie si incurvano verso quell&rsquo;asse.</p>
    <p><b>La lettura in termini di flusso</b>: la mappa $\Phi_t$ è una dilatazione anisotropa, e la sua matrice jacobiana ha determinante $e^{3t}$, che cresce. <b>Il flusso non conserva le aree</b> — a differenza dei flussi hamiltoniani, dove il determinante resta $1$ per ogni tempo — e quel determinante è l&rsquo;esponenziale dell&rsquo;integrale della divergenza del campo, che qui vale $3$. È la formula di Liouville, ed è la ragione per cui in meccanica la divergenza nulla del campo hamiltoniano equivale alla conservazione del volume nello spazio delle fasi.</p>`}
  ],
},

{ num:'gd-15-3', sezione:'gd-15',
  title:R`Rendere completo un campo che non lo è`,
  fonte:R`la tecnica della funzione bump, applicata invece che solo nominata · dal movimento gd-15`,
  testo:R`Il campo $X=x^{2}\partial_x$ su $\mathbb{R}$ non è completo. Costruisci un campo completo che coincida con $X$ sull'intervallo $[-1,1]$, e spiega che cosa si è perso.`,
  indizi:[
   {label:R`La costruzione`, body:R`
    <p>Si prende una funzione bump $\chi$ — liscia, identicamente $1$ su $[-1,1]$, identicamente nulla fuori da $[-2,2]$, con valori in $[0,1]$ — che si costruisce a partire dalla funzione $e^{-1/t}$, liscia ma non analitica. Si pone allora $\tilde X=\chi\,X$, cioè si moltiplica il coefficiente del campo per la bump.</p>
    <p><b>Il nuovo campo ha supporto compatto</b>, contenuto in $[-2,2]$, quindi è completo per il primo dei tre criteri. Fuori dal supporto è il campo nullo e le curve integrali sono costanti; dentro, il supporto è compatto e fornisce l&rsquo;$\epsilon$ uniforme. <b>E su $[-1,1]$ coincide con $X$</b>, perché lì la bump vale uno: le curve integrali che restano in quell&rsquo;intervallo sono esattamente quelle di partenza.</p>`},
   {label:R`Che cosa si è perso, e perché la tecnica vale comunque`, body:R`
    <p>Si è perso il comportamento all&rsquo;esterno: le soluzioni che prima esplodevano ora si fermano, rallentando fino a diventare costanti oltre $2$. <b>Il campo modificato non risponde più alla domanda originale</b>, e sarebbe un errore usarlo per studiare l&rsquo;esplosione.</p>
    <p><b>Ma la tecnica è centrale in geometria, e vale la pena capire a che cosa serve davvero.</b> Serve quando ciò che interessa è <i>locale</i> — un intorno di un punto, una carta, una sottovarietà — e serve un oggetto <i>globale</i> per poter applicare i teoremi. Si prende l&rsquo;oggetto locale, lo si moltiplica per una bump, e si ottiene un oggetto globale che coincide con quello di partenza dove serve. È l&rsquo;operazione che si fa ogni volta che si dice «si estende con una partizione dell&rsquo;unità», ed è quella che l&rsquo;Esercizio 3.26 di Abate usa per dimostrare che i diffeomorfismi di una varietà connessa agiscono transitivamente: un campo a supporto compatto nella palla, il cui flusso al tempo $1$ porta un punto dato in un altro.</p>
    <p><b>Il prezzo è sempre lo stesso e va dichiarato</b>: l&rsquo;oggetto globale non è canonico, dipende dalla bump scelta. Ciò che si dimostra con esso deve quindi riguardare solo la regione in cui coincide con l&rsquo;originale, oppure essere indipendente dalla scelta. <b>Chi dimentica questo prezzo dimostra teoremi falsi</b>, ed è la ragione per cui gli enunciati con le partizioni dell&rsquo;unità sono sempre formulati con cura.</p>`}
  ],
},

{ num:'gd-16-1', sezione:'gd-16',
  title:R`Caratteristiche che non sono rette`,
  fonte:R`il caso in cui il metodo si applica identico ma il conto va fatto · dal movimento gd-16`,
  testo:R`Risolvi il problema di Cauchy $\partial_t f+x\,\partial_x f=0$ con dato $f(0,x)=g(x)$, e disegna mentalmente le caratteristiche.`,
  indizi:[
   {label:R`Le caratteristiche, e la soluzione`, body:R`
    <p>Il campo è $X=\partial_t+x\,\partial_x$, e le sue curve integrali risolvono il sistema formato da $\dot t=1$ e $\dot x=x$. La prima dice che il parametro è il tempo stesso; la seconda è l&rsquo;equazione lineare più semplice, con soluzione esponenziale. <b>Le caratteristiche sono quindi le curve $x=x_0e^{t}$</b>, che si aprono a ventaglio dall&rsquo;asse dei tempi e non si incontrano mai.</p>
    <p>La soluzione è costante su ciascuna, e sulla retta iniziale vale $g$. Il punto da cui la caratteristica passante per $(t,x)$ proviene si ottiene tornando indietro nel tempo, cioè moltiplicando per l&rsquo;esponenziale negativo. <b>Quindi la soluzione è $g(xe^{-t})$</b>, e la verifica diretta conferma che annulla l&rsquo;equazione per qualunque $g$ derivabile.</p>`},
   {label:R`Che cosa fa al profilo, e perché e diverso dal trasporto`, body:R`
    <p>Il profilo non trasla: si <b>dilata</b>. Un dato concentrato attorno a $x=1$ si trova, al tempo $t$, concentrato attorno a $x=e^{t}$ e allargato dello stesso fattore. <b>L&rsquo;ampiezza però non cambia</b>, perché la soluzione è costante lungo le caratteristiche e non c&rsquo;è nessun termine che la faccia crescere o decrescere.</p>
    <p><b>La differenza col trasporto è tutta nella dipendenza del campo dal punto.</b> Con $u$ costante le caratteristiche sono rette parallele e il profilo si muove rigidamente; con $u=x$ le caratteristiche divergono e il profilo si stira. <b>Ciò che resta identico è il metodo</b>: trovare le curve integrali, riconoscere che la soluzione è costante su ciascuna, e leggere il dato nel punto di partenza. <b>Le caratteristiche non si incontrano mai</b>, quindi la soluzione resta liscia per ogni tempo — è il caso opposto a Burgers.</p>
    <p><b>Un&rsquo;osservazione che vale la pena fare</b>: l&rsquo;origine $x=0$ è una caratteristica per conto suo, perché lì il campo ha componente spaziale nulla. La soluzione vale $g(0)$ su tutto l&rsquo;asse dei tempi, per sempre. <b>I punti fissi del campo spaziale sono valori congelati della soluzione</b>, ed è il motivo per cui in un flusso stazionario i punti di ristagno hanno una temperatura che non cambia mai.</p>`}
  ],
},

{ num:'gd-16-2', sezione:'gd-16',
  title:R`Il tempo di shock, su un dato sinusoidale`,
  fonte:R`il conto che si chiede all’esame, e che si fa in due righe · dal movimento gd-16`,
  testo:R`Per l'equazione di Burgers $\partial_t f+f\,\partial_x f=0$ con dato $f(0,x)=\sin x$, calcola il tempo di shock e di' dove avviene per primo.`,
  indizi:[
   {label:R`Il conto`, body:R`
    <p>Le caratteristiche dell&rsquo;equazione sono le rette $x=x_0+f_0(x_0)\,t$, lungo le quali $f$ resta uguale al dato $f_0(x_0)$. Due di esse si incontrano per la prima volta quando $\partial x/\partial x_0=1+f_0'(x_0)\,t$ si annulla per qualche $x_0$, quindi il tempo di shock è l&rsquo;opposto del reciproco del minimo della derivata del dato. Qui la derivata del dato è il coseno, il cui minimo vale $-1$, raggiunto nei punti dispari multipli di $\pi$. Quindi <b>$-1/(-1)$</b> dà tempo di shock uguale a $1$.</p>
    <p><b>Lo shock nasce dove il dato decresce più ripidamente</b>, cioè in $x=\pi$ e nei suoi traslati di $2\pi$: lì le caratteristiche che partono da sinistra sono più veloci di quelle che partono da destra e le raggiungono. <b>Nei punti di massima pendenza positiva</b> — l&rsquo;origine, per esempio — succede l&rsquo;opposto: le caratteristiche divergono, il profilo si stira, e non c&rsquo;è mai shock.</p>`},
   {label:R`Perché solo la pendenza negativa conta`, body:R`
    <p>La ragione è geometrica e vale la pena isolarla, perché è ciò che rende la formula ricordabile senza impararla. Ogni punto del profilo viaggia con velocità pari al proprio valore. <b>Se un punto alto sta a sinistra di un punto basso, lo insegue e lo raggiunge</b>: è la configurazione di un dato decrescente. Se invece il punto alto sta a destra, scappa, e la distanza cresce.</p>
    <p>Il tempo di raggiungimento si calcola come un problema di inseguimento elementare: due punti a distanza $d$ con differenza di velocità $\Delta v$ si incontrano in $d/\Delta v$, e nel limite di punti vicini il rapporto diventa l&rsquo;opposto del reciproco della derivata. <b>Il minimo su tutti i punti è quindi il primo istante in cui qualcosa si rompe</b>, ed è la formula. <b>Quando il dato è non decrescente ovunque nessuno insegue nessuno e la soluzione resta liscia per sempre</b>, coerentemente con il fatto che il minimo della derivata è non negativo e il reciproco non produce nessun tempo positivo.</p>`}
  ],
},

{ num:'gd-16-3', sezione:'gd-16',
  title:R`Il dato messo sulla caratteristica`,
  fonte:R`l’esercizio che mostra cosa fallisce quando la condizione non è soddisfatta · dal movimento gd-16`,
  testo:R`Per l'equazione del trasporto $\partial_t f+u\,\partial_x f=0$, si provi ad assegnare il dato sulla retta $x=ut$ invece che su $t=0$. Che cosa va storto, e in quanti modi?`,
  indizi:[
   {label:R`I due modi di fallire`, body:R`
    <p>La retta $x=ut$ è una caratteristica: il campo $X=\partial_t+u\partial_x$ le è tangente in ogni punto, quindi la condizione di non caratteristicità è violata ovunque, non in un punto isolato. <b>Le conseguenze sono due, opposte, e dipendono dal dato.</b></p>
    <p><b>Se il dato non è costante lungo quella retta, non esiste nessuna soluzione.</b> La soluzione dovrebbe essere costante lungo le caratteristiche, e quella retta è una caratteristica: il dato le impone valori diversi in punti diversi, il che è una contraddizione immediata.</p>
    <p><b>Se il dato è costante lungo quella retta, le soluzioni sono infinite.</b> Il dato vincola il valore su una sola caratteristica e non dice nulla su tutte le altre, che restano libere: ogni scelta di valori sulle caratteristiche rimanenti dà una soluzione diversa. <b>Il problema è mal posto in entrambi i sensi di Hadamard</b>, e le due patologie si escludono a vicenda a seconda del dato.</p>`},
   {label:R`La lezione, oltre l’esercizio`, body:R`
    <p><b>La condizione di non caratteristicità non è tecnica: è la condizione perché la domanda abbia senso.</b> Un dato su un&rsquo;ipersuperficie caratteristica non è un&rsquo;informazione mal formulata — è un&rsquo;informazione ridondante o contraddittoria, perché parla della stessa curva su cui l&rsquo;equazione impone già una legge.</p>
    <p><b>In fisica questo ha un nome familiare</b>: è la ragione per cui i dati iniziali di un&rsquo;equazione d&rsquo;onda si assegnano su una superficie di tipo spazio e non su un cono di luce. Un cono di luce è caratteristico per l&rsquo;equazione delle onde, e assegnarci sopra i dati produce esattamente le due patologie appena viste. <b>La nozione relativistica di «superficie di Cauchy» è la trascrizione geometrica di questa condizione</b>, ed è per questo che il problema di Cauchy in relatività generale si formula su ipersuperfici di tipo spazio.</p>
    <p><b>La verifica pratica da fare sempre</b>: prima di risolvere, si controlla che il campo attraversi la superficie del dato. Costa una riga — si valuta il campo su un punto della superficie e si guarda se ha componente non nulla nella direzione trasversa — e distingue un problema risolubile da uno che non lo è. <b>Chi salta questo controllo può produrre una soluzione formale di un problema che non ne ha.</b></p>`}
  ],
},

{ num:'gd-17-1', sezione:'gd-17',
  title:R`Il conto delle codimensioni, in tre casi nuovi`,
  fonte:R`il conto che si fa a mente, e che decide se ha senso cercare un’intersezione · dal movimento gd-17`,
  testo:R`Usando la formula delle codimensioni, prevedi la dimensione dell'intersezione generica: (a) una curva e una superficie in $\mathbb{R}^{3}$; (b) due curve in $\mathbb{R}^{4}$; (c) due piani in $\mathbb{R}^{4}$. In ciascun caso di' che cosa significa il risultato.`,
  indizi:[
   {label:R`I tre conti`, body:R`
    <p><b>(a)</b> Le dimensioni sono $1$ e $2$ dentro $3$, quindi <b>$1+2-3$</b> dà zero: l&rsquo;intersezione generica è fatta di <b>punti isolati</b>. È la situazione della retta che buca un piano, ed è il caso che rende ben posto il problema «dove la traiettoria attraversa la superficie di rivelazione».</p>
    <p><b>(b)</b> Due curve in quattro dimensioni: <b>$1+1-4$</b> dà meno due, un numero negativo. <b>L&rsquo;intersezione generica è vuota</b>: due curve nello spazio quadridimensionale, prese a caso, non si incontrano mai — e non solo, si possono sempre separare con una piccola perturbazione, perché la trasversalità è stabile. È lo stesso conto che dice perché due superfici in $\mathbb{R}^{4}$ si incontrano in punti e in $\mathbb{R}^{3}$ lungo curve.</p>
    <p><b>(c)</b> Due piani in quattro dimensioni: <b>$2+2-4$</b> dà zero, quindi <b>punti isolati</b>. È un caso istruttivo perché contraddice l&rsquo;intuizione tridimensionale, dove due piani o si incontrano lungo una retta o sono paralleli: in quattro dimensioni il caso generico è che si incontrino in un punto solo, e l&rsquo;incontro lungo una retta è la configurazione eccezionale.</p>`},
   {label:R`Come si usa il conto, in pratica`, body:R`
    <p><b>La regola operativa è che il conto va fatto prima, non dopo.</b> Se il risultato è negativo, cercare l&rsquo;intersezione è inutile: o non c&rsquo;è, o c&rsquo;è per una ragione speciale che va nominata. Se è zero, ci si aspetta un numero finito di punti e ha senso contarli. Se è positivo, l&rsquo;intersezione è essa stessa una sottovarietà e si può studiarne la geometria.</p>
    <p><b>E quando il conto non torna, l&rsquo;informazione è preziosa.</b> Se due oggetti si incontrano in dimensione <i>maggiore</i> di quella prevista, non sono in posizione generale — e c&rsquo;è una ragione strutturale, tipicamente una simmetria o un vincolo. <b>La non genericità è un sintomo</b>, e in fisica è quasi sempre il sintomo di una legge di conservazione o di una degenerazione che merita un nome.</p>`}
  ],
},

{ num:'gd-17-2', sezione:'gd-17',
  title:R`Due circonferenze tangenti, e la perturbazione`,
  fonte:R`il caso al confine, che mostra sia la densità sia la stabilità in azione · dal movimento gd-17`,
  testo:R`Nel piano, due circonferenze tangenti in un punto sono trasverse? Perturbandone una di poco, che cosa può succedere, e che cosa si conserva?`,
  indizi:[
   {label:R`La risposta, e perché`, body:R`
    <p><b>Non sono trasverse.</b> Nel punto di tangenza i due spazi tangenti coincidono — sono la stessa retta — e la loro somma è una retta, non il piano. La condizione di trasversalità richiede che la somma sia tutto lo spazio tangente all&rsquo;ambiente, e qui manca una dimensione.</p>
    <p>Il conto delle codimensioni lo conferma dall&rsquo;altro lato: due curve nel piano dovrebbero incontrarsi in dimensione zero, cioè in punti isolati, <b>e in effetti il punto di tangenza è isolato</b> — quindi la dimensione torna. <b>Ma la dimensione giusta non basta</b>: la trasversalità è una condizione sui tangenti, non sul conto, e questo esempio è esattamente quello che mostra che le due cose sono diverse. <b>È il caso da ricordare per non confondere «dimensione prevista» con «posizione generale».</b></p>`},
   {label:R`Le due perturbazioni, e il numero che sopravvive`, body:R`
    <p>Spostando una circonferenza verso l&rsquo;altra, i due punti di tangenza si separano e diventano <b>due</b> intersezioni trasverse. Spostandola in senso opposto, l&rsquo;intersezione <b>sparisce</b>. Entrambe le configurazioni perturbate sono trasverse — coerentemente con la densità — e sono diverse fra loro, il che a prima vista sembra contraddire la stabilità.</p>
    <p><b>Non c&rsquo;è contraddizione: la stabilità si applica alle configurazioni trasverse, e quella di partenza non lo era.</b> Partendo da due circonferenze già secanti, ogni piccola perturbazione ne lascia due, e partendo da due disgiunte ne lascia zero. La tangenza è la configurazione instabile che separa i due regimi, ed è proprio ciò che il teorema di genericità dichiara raro.</p>
    <p><b>Ciò che sopravvive è il numero di intersezioni modulo due</b>: zero e due sono entrambi pari, e il conteggio con segno di una configurazione trasversa non cambia per deformazione. <b>Due punti che compaiono lo fanno sempre a coppie di segno opposto</b>, e questa è la forma più semplice dell&rsquo;invariante di intersezione: il numero di punti può cambiare, la sua classe di parità no. È lo stesso meccanismo con cui in teoria dei campi le coppie particella-antiparticella si creano e si annichilano senza cambiare la carica.</p>`}
  ],
},

{ num:'gd-17-3', sezione:'gd-17',
  title:R`Quando una sottovarietà smette di essere un grafico`,
  fonte:R`l’esercizio che collega la trasversalità alle sottovarietà viste come grafici · dal movimento gd-17`,
  testo:R`Nel piano $(x,y)$ si consideri la curva parametrizzata $\gamma(s)=(s^{3}-s,\ s)$. È una sottovarietà? È il grafico di una funzione $y(x)$? E il grafico di una funzione $x(y)$?`,
  indizi:[
   {label:R`Le tre domande, che hanno tre risposte diverse`, body:R`
    <p><b>È una sottovarietà chiusa</b>, e la ragione più breve viene dalla terza domanda: la curva è il grafico $x=y^{3}-y$ di una funzione liscia di $y$, e il grafico di una funzione liscia è una sottovarietà chiusa. Si vede anche dalla parametrizzazione: la derivata non si annulla mai, perché la seconda componente ha derivata costante uguale a uno, e la curva è iniettiva, perché la seconda coordinata determina il parametro.</p>
    <p><b>Non è il grafico di una funzione di $x$</b>: la proiezione sull&rsquo;asse delle ascisse non è iniettiva, e infatti la prima componente assume lo stesso valore per parametri diversi — il polinomio cubico ha tre radici distinte nel valore zero. <b>Sopra l&rsquo;origine ci sono tre punti della curva</b>.</p>
    <p><b>È invece il grafico di una funzione di $y$</b>: la seconda coordinata è il parametro stesso, quindi la proiezione verticale è una biiezione e la curva si scrive come «$x$ è una funzione di $y$». <b>La stessa sottovarietà è un grafico rispetto a una proiezione e non rispetto all&rsquo;altra</b>, ed è tutto il contenuto dell&rsquo;osservazione con cui Diverio chiude il corso.</p>`},
   {label:R`La lettura in termini di trasversalità, e la fine del corso`, body:R`
    <p>Le fibre della prima proiezione sono le rette verticali. La curva è trasversa a una retta verticale quando la sua tangente non è verticale, e la tangente è verticale dove si annulla la derivata della prima componente — cioè dove il polinomio derivato si annulla. <b>In quei due punti la trasversalità cade, e sono esattamente i punti in cui la curva «torna indietro»</b>.</p>
    <p>Le fibre della seconda proiezione sono le rette orizzontali, e la curva non è mai tangente a esse perché la sua seconda componente cresce sempre. <b>Trasversalità ovunque, quindi grafico ovunque</b>: il teorema del grafico dentro un prodotto è verificato nel caso più concreto possibile.</p>
    <p><b>E questo è il modo in cui il corso finisce.</b> La domanda «questa soluzione esiste come funzione?» non riguarda la soluzione — che esiste, ed è una sottovarietà liscia — ma il rapporto fra quella sottovarietà e una proiezione che si è scelta. <b>Cambiare proiezione cambia la risposta</b>, e quando nessuna proiezione funziona si è imparato qualcosa sull&rsquo;oggetto invece che sul metodo. <b>Tutta la geometria differenziale è questo spostamento</b>: dalle coordinate all&rsquo;oggetto, e poi indietro alle coordinate solo quando conviene.</p>`}
  ],
},

  ]
};
