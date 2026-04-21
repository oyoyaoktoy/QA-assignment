Fill in the Gaps (Intermediate) 
1. Greeting fallback 
JavaScript 
function greet(name) { 
 return name || "Guest"; 
} 
test('returns Guest when name is empty', () => { 
 // Arrange 
 const name = “__”_; 
 // Act 
 const result = greet(name)____; 
 // Assert 
 expect(result).toBe(guest____); 
}); 
2. Boolean toggle 
JavaScript 
function toggle(value) { 
 return !value; 
}
test('toggles boolean value', () => {  // Arrange 
 const input =”true” ____; 
 // Act 
 const result = toggle (value)____; 
 // Assert 
 expect(result).toBe(true____); 
}); 
3. Add item to array 
JavaScript 
function addItem(arr, item) { 
 arr.push(item); 
 return arr; 
} 
test('adds item to array', () => {  // Arrange 
 const arr = [1,2,3,4,5]____; 
 // Act 
 const result = addItem(arr,9){arr.push(9)____; 
 // Assert 
 expect(result).toEqual(_[1,2,3,4,5,9]__); }); 
4. Remove item from array 
JavaScript 
function removeItem(arr, item) {  return arr.filter(i => i !== item); } 
test('removes item from array', () => {  // Arrange 
 const arr = _[1,2,3,4,5,9]___;
 // Act 
 const result = _removeItem(arr,5)___; 
 // Assert 
 expect(result).toEqual([1,2,3,4,9]____); 
}); 
5. Check password length 
JavaScript 
function isValidPassword(password) { 
 return password.length >= 6; 
} 
test('returns true for valid password length', () => {  // Arrange 
 const password = “banana”____; 
 // Act 
 const result = isValidPassword(password)____; 
 // Assert 
 expect(result).toBe(_true___); 
}); 
Stage 3: Real QA Thinking (Create Your Own Tests) 
Write at least 5 test cases for each function using the AAA pattern. Include: Positive, Negative, Boundary, and Edge cases. 
JavaScript 
function isValidPassword(password) { 
 return password.length >= 6; 
1.// Arrange 
 const password = ”banana”____; 
 // Act 
 const result = isValidPassword(password)____; 
 // Assert 
 expect(result).toBe(_true___); 
}); 
2.// Arrange 
 const password = ”Encyclopidia”____; 
 // Act 
 const result = isValidPassword(password)____; 
 // Assert 
 expect(result).toBe(_true___); 
}); 
3.// Arrange 
 const password = ”Mars”____; 
 // Act 
 const result = isValidPassword(password)____; 
 // Assert 
 expect(result).toBe(_false___); 
}); 
4.// Arrange 
 const password = ”Pwd$cat-/”____; 
 // Act 
 const result = isValidPassword(password)____; 
 // Assert 
 expect(result).toBe(_true___); 
}); 
5.// Arrange 
 const password = “cat dog”____; 
 // Act 
 const result = isValidPassword(password)____; 
 // Assert 
 expect(result).toBe(_true___); 
}); 




}
JavaScript 
function containsWord(sentence, word) {  return sentence.includes(word); } 
1.// Arrange 
 const sentence = “I am a girl”____; 
 // Act 
 const result = containsWord(sentence,girl)___; 
 // Assert 
 expect(result).toBe(true___); 
});
2.// Arrange 
 const sentence= “call the taxi”____; 
 // Act 
 const result = containsWord(sentence,the)____; 
 // Assert 
 expect(result).toBe(true___); 
}); 
3.// Arrange 
 const sentence= “This is AkiraChix”____; 
 // Act 
 const result = containsWord(sentence,school)____; 
 // Assert 
 expect(result).toBe(false___); 
}); 
4.// Arrange 
 const sentence = “Hello World”___; 
 // Act 
 const result = containsWord(sentence,kitty)____; 
 // Assert 
 expect(result).toBe(false___); 
}); 
5.// Arrange 
 const sentence = “I love Kenya”____; 
 // Act 
 const result = containsWord(sentence,love)____; 
 // Assert 
 expect(result).toBe(true___); 
}); 
 

JavaScript 
function addItem(arr, item) { 
 arr.push(item); 
 return arr; 
} 
1.// Arrange 
 const arr = [1,2,3,4,5]____; 
 // Act 
 const result = addItem(arr,9)___; 
 // Assert 
 expect(result).toEqual(_[1,2,3,4,5,9]__); }); 
2.// Arrange 
 const arr = [a,b,c,d]____; 
 // Act 
 const result = addItem(arr,e)____; 
 // Assert 
 expect(result).toEqual(_[a,b,c,d,e]__); }); 
3.// Arrange 
 const arr = [apple,mango,orange]____; 
 // Act 
 const result = addItem(arr,pawpaw)____; 
 // Assert 
 expect(result).toEqual(_[apple,mango,orange,pawpaw]__); }); 
4.// Arrange 
 const arr = [January,February,March]____; 
 // Act 
 const result = addItem(arr,April)____; 
 // Assert 
 expect(result).toEqual(_[January,February,March,April]__); }); 
5.// Arrange 
 const arr = [cat,dog,kitten]____; 
 // Act 
 const result = addItem(arr,puppy)____; 
 // Assert 
 expect(result).toEqual(_[cat,dog,kitten,puppy]__); }); 



