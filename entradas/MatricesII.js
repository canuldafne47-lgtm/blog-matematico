contenidoEntrada = `
<section>
   <h2>Matrices II</h2>
   <p>El determinante es un número que se asocia a una matriz cuadrada y sirve, entre otras cosas, para saber si tiene inversa o resolver sistemas.</p>

   <h3>Determinante de 2x2</h3>
   <p>Es el valor que se calcula para una matriz cuadrada de 2 filas por 2 columnas, como:</p>
   <pre>A = | a   b |
    | c   d |</pre>
   <p><strong>Como reconocerlo:</strong> es una matriz cuadrada de tamaño 2 × 2 y se escribe det(A) o |A|.</p>
   <p><strong>Procedimiento:</strong> multiplico los números de la diagonal principal (a · d) y le resto el producto de la diagonal secundaria (b · c).</p>
   <p><strong>Ejemplo:</strong></p>
   <pre>A = | 4   2 |
    | 1   3 |</pre>
   <p><strong>Como resolverlo:</strong></p>
   <pre>det(A) = (4 · 3) - (2 · 1) = 12 - 2 = 10</pre>
   <p><strong>Comprobación:</strong> diagonal principal 4 · 3 = 12; diagonal secundaria 2 · 1 = 2; restando 12 - 2 obtengo 10.</p>

   <h3>Determinante de 3x3 (Regla de Sarrus)</h3>
   <p>La regla de Sarrus es un método práctico para calcular el determinante de una matriz cuadrada de 3 × 3.</p>
   <p><strong>Como reconocerlo:</strong> la matriz tiene exactamente 3 filas y 3 columnas (3 × 3).</p>
   <p><strong>Procedimiento:</strong> sumo los productos de las tres diagonales que bajan de izquierda a derecha y le resto la suma de los productos de las tres diagonales que suben de izquierda a derecha.</p>
   <p><strong>Ejemplo:</strong></p>
   <pre>A = | 1   2   3 |
    | 0   1   4 |
    | 5   6   0 |</pre>
   <p><strong>Como resolverlo:</strong></p>
   <pre>Diagonales que bajan: (1 · 1 · 0) + (2 · 4 · 5) + (3 · 0 · 6) = 0 + 40 + 0 = 40
Diagonales que suben: (5 · 1 · 3) + (6 · 4 · 1) + (0 · 0 · 2) = 15 + 24 + 0 = 39
det(A) = 40 - 39 = 1</pre>
   <p><strong>Comprobación:</strong> repitiendo las dos primeras columnas a la derecha, la suma descendente da 40 y la ascendente da 39; 40 - 39 = 1.</p>

   <h3>Cofactores (nxn)</h3>
   <p>El método de cofactores permite calcular el determinante de cualquier matriz cuadrada n × n descomponiéndola en determinantes más pequeños.</p>
   <p><strong>Como reconocerlo:</strong> se aplica a matrices cuadradas n × n (como 3 × 3 o 4 × 4) eligiendo una fila o una columna como referencia.</p>
   <p><strong>Procedimiento:</strong> para cada elemento a<sub>ij</sub> de la fila o columna elegida, calculo su cofactor C<sub>ij</sub> = (-1)<sup>(i+j)</sup> · M<sub>ij</sub> (donde M<sub>ij</sub> es el determinante de la submatriz al quitar fila i y columna j) y sumo a<sub>ij</sub> · C<sub>ij</sub>.</p>
   <p><strong>Ejemplo:</strong> usando la primera fila de la matriz:</p>
   <pre>A = | 1   2   3 |
    | 0   1   4 |
    | 5   6   0 |</pre>
   <p><strong>Como resolverlo:</strong></p>
   <pre>Cofactor de 1: +1 · ((1·0) - (4·6)) = -24
Cofactor de 2: -2 · ((0·0) - (4·5)) = +40
Cofactor de 3: +3 · ((0·6) - (1·5)) = -15
det(A) = -24 + 40 - 15 = 1</pre>
   <p><strong>Comprobación:</strong> el resultado por cofactores es 1, que coincide con el determinante obtenido por Sarrus.</p>
</section>`;

