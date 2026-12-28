const numeros =[];

// 1. Ciclo for clássico e for...of
console.log('--- 1. for ---');
for (let i = 0; i < numeros.length; i++) {
  console.log(numeros[i]);
}

// 2 e 3. forEach com arrow function
console.log('--- 2 e 3. forEach + arrow function ---');
numeros.forEach((num) => console.log(num * 2));

// 4. map (cria um novo array transformando cada elemento)
console.log('--- 4. map ---');
const quadrados = numeros.map((num) => num * num);
console.log('Quadrados:', quadrados);

// 5. filter (filtra elementos que cumprem uma condição)
console.log('--- 5. filter ---');
const pares = numeros.filter((num) => num % 2 === 0);
console.log('Números pares:', pares);

// 6. reduce (reduz o array a um único valor, ex: soma)
console.log('--- 6. reduce ---');
const somaTotal = numeros.reduce((acumulador, atual) => acumulador + atual, 0);
console.log('Soma total:', somaTotal);

// 7. Overview de outros métodos essenciais (push, pop, includes, find, sort)
console.log('--- 7. Overview métodos ---');
const nomes = ['Carlos', 'Ana', 'Bruno'];
nomes.push('Diana');
console.log('Após push:', nomes);
console.log('Inclui Ana?', nomes.includes('Ana'));
console.log('Encontrar Bruno:', nomes.find((nome) => nome === 'Bruno'));
console.log('Ordenados:', [...nomes].sort());
