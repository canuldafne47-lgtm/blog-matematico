contenidoEntrada = `
<section>
   <h2>Matrices I</h2>
   <p>Una matriz es un arreglo rectangular de números ordenados en filas y columnas. Cada número se llama elemento. Una matriz con <strong>m</strong> filas y <strong>n</strong> columnas es de orden <strong>m × n</strong> (primero filas, después columnas).</p>
   <pre>A = | 10   50   100 |
    | 20   80   120 |

Orden: 2 × 3</pre>

   <h3>Tipos de matrices</h3>
   <p><strong>Matriz fila:</strong> tiene una sola fila (1 × n). Ejemplo: | 3  -2  7 |</p>
   <p><strong>Matriz columna:</strong> tiene una sola columna (m × 1).</p>
   <p><strong>Matriz rectangular:</strong> tiene distinto número de filas y columnas (m × n).</p>
   <p><strong>Matriz cuadrada:</strong> tiene el mismo número de filas y columnas (n × n).</p>
   <p><strong>Matriz nula o de ceros:</strong> todos sus elementos valen 0. Se escribe 0.</p>
   <p><strong>Matriz identidad:</strong> es cuadrada, tiene 1 en su diagonal principal y 0 en el resto.</p>

   <h3>Suma de matrices</h3>
   <p>Solo se pueden sumar matrices del mismo orden. Se opera elemento con elemento, los que están en la misma posición.</p>
   <p><strong>Como reconocerlo:</strong> ambas matrices tienen exactamente el mismo número de filas y de columnas.</p>
   <p><strong>Procedimiento:</strong> sumo cada número de la primera matriz con el número en su misma posición de la segunda matriz.</p>
   <p><strong>Ejemplo:</strong></p>
   <pre>A = | 10   50   100 |     B = | 30   40   50 |
    | 20   80   120 |         | 60   20   80 |</pre>
   <p><strong>Como resolverlo:</strong></p>
   <pre>A + B = | 10+30   50+40   100+50 |  =  | 40   90   150 |
        | 20+60   80+20   120+80 |     | 80  100   200 |</pre>
   <p><strong>Comprobación:</strong> si resto B a la matriz resultante, vuelvo a A:</p>
   <pre>| 40   90   150 |  -  | 30   40   50 |  =  | 10   50   100 |
| 80  100   200 |     | 60   20   80 |     | 20   80   120 |</pre>

   <h3>Resta de matrices</h3>
   <p>Solo se pueden restar matrices del mismo orden. Se opera elemento con elemento, los que están en la misma posición.</p>
   <p><strong>Como reconocerlo:</strong> ambas matrices tienen el mismo tamaño y se indica A - B.</p>
   <p><strong>Procedimiento:</strong> a cada valor de A le resto el valor en la misma posición de B.</p>
   <p><strong>Ejemplo:</strong></p>
   <pre>A = | 100   150 |     B = | 40    50 |
    | 200   250 |         | 80   100 |</pre>
   <p><strong>Como resolverlo:</strong></p>
   <pre>A - B = | 100-40   150-50 |  =  |  60   100 |
        | 200-80   250-100 |     | 120   150 |</pre>
   <p><strong>Comprobación:</strong> si sumo B al resultado, recupero A:</p>
   <pre>|  60   100 |  +  | 40    50 |  =  | 100   150 |
| 120   150 |     | 80   100 |     | 200   250 |</pre>

   <h3>Multiplicación escalar</h3>
   <p>Un escalar es un número solo, no una matriz. Para multiplicarlo por una matriz, multiplicas cada elemento por ese número k.</p>
   <p><strong>Como reconocerlo:</strong> aparece un número suelto multiplicando a una matriz, como k · A.</p>
   <p><strong>Procedimiento:</strong> multiplico cada entrada de la matriz por el valor de k.</p>
   <p><strong>Ejemplo:</strong> k = 2 y</p>
   <pre>A = | 10   25 |
    | 40   60 |</pre>
   <p><strong>Como resolverlo:</strong></p>
   <pre>2 · A = | 2·10   2·25 |  =  | 20    50 |
        | 2·40   2·60 |     | 80   120 |</pre>
   <p><strong>Comprobación:</strong> si divido cada elemento entre 2, regreso a la matriz original:</p>
   <pre>| 20    50 |  / 2  =  | 10   25 |
| 80   120 |          | 40   60 |</pre>

   <h3>Transpuesta de una matriz</h3>
   <p>La transpuesta de una matriz (A<sup>T</sup>) se obtiene intercambiando sus filas por sus columnas.</p>
   <p><strong>Como reconocerlo:</strong> se escribe con una T arriba de la matriz (A<sup>T</sup>) y si era de tamaño m × n pasa a n × m.</p>
   <p><strong>Procedimiento:</strong> la fila 1 se convierte en la columna 1, la fila 2 en la columna 2, y así sucesivamente.</p>
   <p><strong>Ejemplo:</strong></p>
   <pre>A = | 10   20   30 |
    | 40   50   60 |</pre>
   <p><strong>Como resolverlo:</strong> la primera columna queda | 10  40 |, la segunda | 20  50 | y la tercera | 30  60 |:</p>
   <pre>Aᵀ = | 10   40 |
     | 20   50 |
     | 30   60 |</pre>
   <p><strong>Comprobación:</strong> si vuelvo a transponer A<sup>T</sup>, obtengo de nuevo A:</p>
   <pre>(Aᵀ)ᵀ = | 10   20   30 |
       | 40   50   60 |</pre>
</section>`;
