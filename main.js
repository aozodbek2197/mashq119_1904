// 1-mashq
function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

const fib = memoize(n => n <= 1 ? n : fib(n-1) + fib(n-2));
// 2-mashq
function flatten(arr, depth = 1) {
  return arr.reduce((flat, item) => {
    if (Array.isArray(item) && depth > 0) {
      flat.push(...flatten(item, depth - 1));
    } else {
      flat.push(item);
    }
    return flat;
  }, []);
}

console.log(flatten([1, [2, [3, [4]]]], 2));
