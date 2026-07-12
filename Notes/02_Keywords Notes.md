# JavaScript Keywords

## What are Keywords?
**Keywords** are reserved words in JavaScript that have special meaning to the language. They cannot be used as identifiers (variable names, function names, class names, etc.).

## Categories of Keywords

### Variable Declaration
| Keyword | Purpose |
|---------|---------|
| `var` | Declares a function-scoped variable |
| `let` | Declares a block-scoped variable |
| `const` | Declares a block-scoped constant (cannot be reassigned) |

### Control Flow
| Keyword | Purpose |
|---------|---------|
| `if` | Conditional execution |
| `else` | Alternate branch in conditional |
| `switch` | Multi-way branching |
| `case` | A branch inside a `switch` |
| `default` | Default branch in `switch` |
| `break` | Exits a loop or `switch` |
| `continue` | Skips to next iteration |
| `for` | Loop with initialization, condition, and increment |
| `while` | Loop that runs while a condition is true |
| `do` | Loop that runs at least once |

### Function & Class
| Keyword | Purpose |
|---------|---------|
| `function` | Declares a function |
| `return` | Returns a value from a function |
| `class` | Declares a class |
| `extends` | Creates a child class |
| `super` | References the parent class |
| `new` | Creates an instance of a class |
| `this` | References the current object |
| `static` | Declares static methods/properties |
| `get` | Defines a getter |
| `set` | Defines a setter |

### Error Handling
| Keyword | Purpose |
|---------|---------|
| `try` | Wraps code that might throw an error |
| `catch` | Handles an error |
| `finally` | Runs after `try`/`catch` regardless of outcome |
| `throw` | Throws a custom error |

### Modules
| Keyword | Purpose |
|---------|---------|
| `import` | Imports from another module |
| `export` | Exports from a module |
| `default` | Default export value |

### Iteration & Objects
| Keyword | Purpose |
|---------|---------|
| `of` | Used in `for...of` to iterate over values |
| `in` | Used in `for...in` to iterate over keys |

### Type Checking & Operators
| Keyword | Purpose |
|---------|---------|
| `typeof` | Returns the type of a value |
| `instanceof` | Checks if an object is an instance of a class |
| `void` | Evaluates an expression and returns `undefined` |
| `delete` | Deletes a property from an object |

### Async
| Keyword | Purpose |
|---------|---------|
| `async` | Declares an asynchronous function |
| `await` | Waits for a Promise to resolve |

### Other
| Keyword | Purpose |
|---------|---------|
| `yield` | Pauses/resumes a generator function |
| `debugger` | Invokes debugger breakpoint |

## Future Reserved Keywords
These are reserved for potential future use and also cannot be used as identifiers:

`enum`, `implements`, `interface`, `package`, `private`, `protected`, `public`

## Key Rules

1. **Cannot use keywords as identifiers** — `let`, `class`, `if`, etc. cannot be variable/function names
2. **Case-sensitive** — `typeof` is a keyword, but `TypeOf` is not (though avoid it)
3. **Some keywords are context-sensitive** — `default` can be used in a `switch` or as an `export` keyword, but not as a variable name
4. **`undefined`, `NaN`, `Infinity`** are not keywords but global properties — technically usable as identifiers in non-strict mode, but **never do this**

## Examples

```javascript
// ✅ Valid
let name = "John";
const PI = 3.14;

// ❌ Invalid — trying to use keywords as identifiers
// let let = 5;          // SyntaxError
// const return = 10;    // SyntaxError
// var class = "math";   // SyntaxError
```
