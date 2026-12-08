contenidoEntrada = `
<section>
   <h2>Matrices III</h2>
   <p>Los métodos matriciales permiten resolver sistemas de ecuaciones lineales ordenando sus coeficientes y términos independientes en forma de matriz.</p>

   <h3>Sistemas de ecuaciones lineales</h3>
   <p>Es un conjunto de dos o más ecuaciones lineales con varias incógnitas que se resuelven de forma simultánea.</p>
   <p><strong>Como reconocerlo:</strong> aparecen ecuaciones de primer grado con variables como x, y, z, por ejemplo:</p>
   <pre>2x + y = 5
x - y = 1</pre>
   <p><strong>Procedimiento:</strong> identifico los coeficientes de cada incógnita y los números del lado derecho de cada igualdad.</p>
   <p><strong>Ejemplo:</strong></p>
   <pre>2x + y = 5
x - y = 1</pre>
   <p><strong>Como resolverlo:</strong> sumando ambas ecuaciones se cancela y: (2x + y) + (x - y) = 5 + 1, entonces 3x = 6, de donde x = 2; sustituyendo en x - y = 1 queda 2 - y = 1, entonces y = 1.</p>
   <p><strong>Comprobación:</strong> en 2(2) + 1 = 4 + 1 = 5 y en 2 - 1 = 1; ambas ecuaciones se cumplen.</p>

   <h3>Matriz expandida o aumentada</h3>
   <p>Es la matriz que junta los coeficientes de las incógnitas con la columna de términos independientes del sistema.</p>
   <p><strong>Como reconocerlo:</strong> se escribe una matriz con las columnas de variables y, separada por una línea vertical o coma, la columna de resultados.</p>
   <p><strong>Procedimiento:</strong> coloco cada fila con los coeficientes en orden de variables y al final el valor independiente de esa ecuación.</p>
   <p><strong>Ejemplo:</strong> sistema x + 2y = 5 y 3x + 4y = 11.</p>
   <p><strong>Como resolverlo:</strong> la matriz aumentada queda:</p>
   <pre>| 1   2  |   5  |
| 3   4  |  11  |</pre>
   <p>Donde la primera fila representa x + 2y = 5 y la segunda representa 3x + 4y = 11.</p>
   <p><strong>Comprobación:</strong> al leer cada fila de regreso como ecuación, recupero x + 2y = 5 y 3x + 4y = 11 sin alterar los valores.</p>

   <h3>Método de Gauss (eliminación gaussiana)</h3>
   <p>Consiste en transformar la matriz aumentada en una forma escalonada mediante operaciones entre filas para despejar las incógnitas de abajo hacia arriba.</p>
   <p><strong>Como reconocerlo:</strong> se busca hacer ceros debajo de la diagonal principal de la parte de coeficientes.</p>
   <p><strong>Procedimiento:</strong> uso un pivote (normalmente 1 en la diagonal) y resto o sumo múltiplos de esa fila a las filas de abajo hasta dejar ceros debajo del pivote.</p>
   <p><strong>Ejemplo:</strong> matriz aumentada:</p>
   <pre>| 1   1  |  4  |
| 2  -1  |  5  |</pre>
   <p><strong>Como resolverlo:</strong> a la fila 2 le resto 2 veces la fila 1:</p>
   <pre>Fila 2 nueva = [2 - 2(1), -1 - 2(1), 5 - 2(4)] = [0, -3, -3]
| 1   1  |   4  |
| 0  -3  |  -3  |</pre>
   <p>De la segunda fila queda -3y = -3, entonces y = 1, y de la primera x + 1 = 4, entonces x = 3.</p>
   <p><strong>Comprobación:</strong> sustituyendo x = 3 y y = 1 en el sistema original: 3 + 1 = 4 y 2(3) - 1 = 5; ambos resultados son correctos.</p>

   <h3>Método de Gauss-Jordan</h3>
   <p>Es una extensión del método de Gauss que lleva la matriz de coeficientes hasta la forma escalonada reducida (con 1 en la diagonal principal y 0 arriba y abajo de cada pivote).</p>
   <p><strong>Como reconocerlo:</strong> al terminar, la parte izquierda queda como matriz identidad y la última columna muestra directamente el valor de cada incógnita.</p>
   <p><strong>Procedimiento:</strong> escalono hacia abajo como en Gauss, convierto cada pivote en 1 y además hago ceros arriba de cada pivote.</p>
   <p><strong>Ejemplo:</strong> matriz aumentada:</p>
   <pre>| 1   1  |   4  |
| 0  -3  |  -3  |</pre>
   <p><strong>Como resolverlo:</strong> divido la fila 2 entre -3 para obtener [0, 1, 1] (y = 1); luego a la fila 1 le resto la nueva fila 2 para obtener [1, 0, 3] (x = 3):</p>
   <pre>| 1   0  |  3  |
| 0   1  |  1  |</pre>
   <p><strong>Comprobación:</strong> con x = 3 y y = 1 se cumple x + y = 3 + 1 = 4 y -3y = -3(1) = -3, coincidiendo con el sistema inicial.</p>
</section>`;
