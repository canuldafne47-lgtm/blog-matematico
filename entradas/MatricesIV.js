contenidoEntrada = `
<section>
   <h2>Matrices IV</h2>
   <p>En esta etapa aplicamos determinantes, matrices inversas y operaciones matriciales para resolver sistemas y ecuaciones con matrices.</p>

   <h3>Matriz inversa (nxn)</h3>
   <p>La matriz inversa de una matriz cuadrada A (denotada como A<sup>-1</sup>) es aquella que al multiplicarla por A da la matriz identidad I (A · A<sup>-1</sup> = I y A<sup>-1</sup> · A = I).</p>
   <p><strong>Como reconocerlo:</strong> se pide A<sup>-1</sup> para una matriz cuadrada n × n cuyo determinante sea distinto de cero (det(A) != 0).</p>
   <p><strong>Procedimiento:</strong> calculo det(A), obtengo la matriz de cofactores, la transpongo para formar la adjunta adj(A) y divido cada entrada entre det(A): A<sup>-1</sup> = (1 / det(A)) · adj(A), o bien aplico Gauss-Jordan en [A | I] para llegar a [I | A<sup>-1</sup>].</p>
   <p><strong>Ejemplo:</strong></p>
   <pre>A = | 1   2 |
    | 3   4 |</pre>
   <p><strong>Como resolverlo:</strong></p>
   <pre>det(A) = (1·4) - (2·3) = -2
Matriz de cofactores = |  4  -3 |
                       | -2   1 |
Adjunta adj(A) = |  4  -2 |
                 | -3   1 |
A⁻¹ = (1 / -2) · adj(A) = |  -2     1   |
                          |  1.5  -0.5 |</pre>
   <p><strong>Comprobación:</strong> multiplicando A · A<sup>-1</sup> = I:</p>
   <pre>| 1   2 |  ·  |  -2     1   |  =  | 1   0 |
| 3   4 |     |  1.5  -0.5 |     | 0   1 |</pre>

   <h3>Regla de Cramer</h3>
   <p>Es un método que resuelve sistemas de n ecuaciones lineales con n incógnitas usando determinantes cuando el determinante de la matriz de coeficientes no es cero.</p>
   <p><strong>Como reconocerlo:</strong> es un sistema cuadrado (mismo número de ecuaciones que de incógnitas) con det(A) != 0 y se busca cada variable por separado.</p>
   <p><strong>Procedimiento:</strong> calculo el determinante principal det(A); para cada incógnita x<sub>i</sub>, reemplazo su columna en A por la columna de términos independientes para formar A<sub>i</sub>, calculo det(A<sub>i</sub>) y divido x<sub>i</sub> = det(A<sub>i</sub>) / det(A).</p>
   <p><strong>Ejemplo:</strong> sistema</p>
   <pre>x + y = 5
2x - y = 1</pre>
   <p><strong>Como resolverlo:</strong></p>
   <pre>Matriz de coeficientes A = | 1   1 |    det(A) = (1)(-1) - (1)(2) = -3
                           | 2  -1 |

Para x (columna 1 reemplazada por | 5 |):
                                 | 1 |
det(Aₓ) = (5)(-1) - (1)(1) = -6  →  x = -6 / -3 = 2

Para y (columna 2 reemplazada por | 5 |):
                                 | 1 |
det(Aᵧ) = (1)(1) - (5)(2) = -9   →  y = -9 / -3 = 3</pre>
   <p><strong>Comprobación:</strong> sustituyendo x = 2 y y = 3: 2 + 3 = 5 y 2(2) - 3 = 1; ambas ecuaciones se cumplen.</p>

   <h3>Ecuaciones cuadráticas</h3>
   <p>Son ecuaciones polinómicas de segundo grado con una incógnita de la forma ax<sup>2</sup> + bx + c = 0 (con a != 0), que también pueden modelarse o resolverse mediante formas cuadráticas matriciales x<sup>T</sup> A x + b<sup>T</sup> x + c = 0.</p>
   <p><strong>Como reconocerlo:</strong> la variable aparece elevada al cuadrado (x<sup>2</sup>) como mayor exponente.</p>
   <p><strong>Procedimiento:</strong> acomodo la ecuación en su forma estándar ax<sup>2</sup> + bx + c = 0 y resuelvo factorizando o aplicando la fórmula general x = (-b +- sqrt(b<sup>2</sup> - 4ac)) / (2a).</p>
   <p><strong>Ejemplo:</strong></p>
   <pre>x² - 5x + 6 = 0</pre>
   <p><strong>Como resolverlo:</strong> aquí a = 1, b = -5 y c = 6; factorizando queda:</p>
   <pre>(x - 2)(x - 3) = 0   →   x₁ = 2   y   x₂ = 3</pre>
   <p><strong>Comprobación:</strong> con x = 2: 2<sup>2</sup> - 5(2) + 6 = 4 - 10 + 6 = 0; con x = 3: 3<sup>2</sup> - 5(3) + 6 = 9 - 15 + 6 = 0.</p>

   <h3>Ecuaciones matriciales</h3>
   <p>Son ecuaciones donde la incógnita es una matriz X, por ejemplo A · X = B o X · A = B.</p>
   <p><strong>Como reconocerlo:</strong> aparece una matriz desconocida X multiplicada, sumada o restada con matrices conocidas y el orden del producto importa porque la multiplicación matricial no es conmutativa.</p>
   <p><strong>Procedimiento:</strong> despejo X multiplicando por A<sup>-1</sup> del mismo lado en el que está multiplicando A a X (si A · X = B, multiplico por A<sup>-1</sup> a la izquierda: X = A<sup>-1</sup> · B; si X · A = B, multiplico a la derecha: X = B · A<sup>-1</sup>).</p>
   <p><strong>Ejemplo:</strong></p>
   <pre>| 1   2 |  ·  X  =  | 5   6 |
| 3   4 |           | 7   8 |</pre>
   <p><strong>Como resolverlo:</strong> como A está a la izquierda de X, multiplico a la izquierda por A<sup>-1</sup>:</p>
   <pre>X = |  -2     1   |  ·  | 5   6 |  =  | -3  -4 |
    |  1.5  -0.5 |     | 7   8 |     |  4   5 |</pre>
   <p><strong>Comprobación:</strong> multiplico A · X:</p>
   <pre>| 1   2 |  ·  | -3  -4 |  =  | 5   6 |
| 3   4 |     |  4   5 |     | 7   8 |</pre>
   <p>Coincide exactamente con la matriz del lado derecho.</p>
</section>`;