let depth = 0;

function infiniteRecursion() {
  depth++;
  if (depth % 500 === 0) {
    console.log(`Current call stack depth: ${depth}`);
  }
  return infiniteRecursion();
}

console.log("Starting infinite recursion test...");
infiniteRecursion();
