# JavaScript Identifier Rules

## What is an Identifier?
An **identifier** is the name given to variables, functions, classes, objects, or labels in JavaScript.

## Rules for Naming Identifiers

| Rule | Description | Valid Example | Invalid Example |
|------|-------------|---------------|-----------------|
| 1. Allowed Characters | Can contain letters, digits, underscores (`_`), and dollar signs (`$`) | `userName`, `total_$` | `user-name` |
| 2. No Starting with a Digit | Must begin with a letter, `_`, or `$` | `_count`, `$value` | `1name` |
| 3. Case-Sensitive | `myVar`, `myvar`, and `MYVAR` are all different | `name` and `Name` are different | — |
| 4. Reserved Keywords | Cannot use JavaScript reserved words | `user`, `myClass` | `let`, `class`, `if`, `return` |
| 5. Unicode Support | Letters from any language (UTF-8) are allowed | `привет`, `名称` | — |
| 6. No Spaces or Special Characters | Only `_` and `$` are allowed as special characters | `user_name` | `user name`, `user@name` |

## Reserved Keywords (Cannot Use as Identifiers)

| Category | Keywords |
|----------|----------|
| Control Flow | `if`, `else`, `switch`, `case`, `break`, `continue`, `return`, `for`, `while`, `do` |
| Declarations | `let`, `const`, `var`, `function`, `class`, `import`, `export`, `default` |
| Error Handling | `try`, `catch`, `finally`, `throw` |
| Object/Class | `new`, `this`, `super`, `extends`, `static`, `get`, `set` |
| Other | `async`, `await`, `yield`, `of`, `in`, `instanceof`, `typeof`, `void`, `delete` |

## Conventions (Not Enforced but Recommended)

- **camelCase** for variables and functions → `firstName`, `calculateTotal()`
- **PascalCase** for classes → `class UserProfile {}`
- **UPPER_SNAKE_CASE** for constants → `const MAX_LIMIT = 100;`
- **Prefix `_`** for private/internal members → `_privateVar`
- **Descriptive names** → `userAge` over `ua` or `x`

## Examples

```javascript
// ✅ Valid identifiers
let name = "John";
let _private = true;
let $dollar = 100;
let user1 = "Alice";
let 名称 = "名称";    // Unicode
let camelCase = "good";

// ❌ Invalid identifiers
// let 1name = "x";       // SyntaxError: starts with digit
// let my-var = "x";      // SyntaxError: hyphen not allowed
// let let = "x";          // SyntaxError: reserved keyword
// let class = "x";        // SyntaxError: reserved keyword
```
