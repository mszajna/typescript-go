// @noemit: true

// Basic: infer from single argument usage
const explicitlyAnnotated = (i: number) => i + 1;
const implicit = (x) => explicitlyAnnotated(x);

// Multiple parameters inferred independently
const take2 = (a: number, b: string) => `${a}${b}`;
const implicit2 = (x, y) => take2(x, y);

// Function expression (not arrow function)
const implicit3 = function (x) { return explicitlyAnnotated(x); };

// Regular function declaration
function implicit4(x) { return explicitlyAnnotated(x); }

// Multiple usages with same type: union collapses to single type
const takesNum = (n: number) => n * 2;
const implicit5 = (x) => takesNum(x) + takesNum(x);

// Multiple usages with different types: union
const takesStr = (s: string) => s.length;
const implicit6 = (x) => takesNum(x) + takesStr(x);

// No inference when callee is generic (only generic call signature)
declare function id<T>(x: T): T;
const implicitGeneric = (x) => id(x);

// Nested closure: outer param used inside inner function body - should still infer
const outer = (x) => {
  const helper = () => explicitlyAnnotated(x);
  return helper();
};

// Shadowing: inner x (annotated string) should NOT affect outer x
const outerShadow = (x) => {
  const innerFn = (x: string) => takesStr(x);
  return innerFn("test");
};
