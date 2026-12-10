let cards = [
  {
    front: "Primitive Types vs. Reference Types",
    back: "Primitive types (int, double, boolean) store the actual value directly in memory. Reference types (String, arrays, objects) store a memory address pointing to the object.",
    mastered: false
  },
  {
    front: "Integer Division & Casting",
    back: "Dividing two int values truncates the decimal part, returning an int (e.g., 7 / 2 evaluates to 3). Casting at least one operand to (double) forces floating-point division.",
    mastered: false
  },
  {
    front: "String Immutability",
    back: "String objects cannot be modified once created. Methods like substring() and toUpperCase() return a brand-new String object rather than altering the original.",
    mastered: false
  },
  {
    front: "equals() vs. == for Objects",
    back: "== checks if two reference variables point to the exact same object in memory. The .equals() method checks if the contents or values of two objects are identical.",
    mastered: false
  },
  {
    front: "De Morgan's Laws",
    back: "!(A && B) is equivalent to (!A || !B), and !(A || B) is equivalent to (!A && !B). Negating a compound boolean flips && to || and inverts relational operators.",
    mastered: false
  },
  {
    front: "Encapsulation & Access Modifiers",
    back: "Keeping instance variables private and providing public accessor (getter) and mutator (setter) methods to protect and control access to an object's data.",
    mastered: false
  },
  {
    front: "static Keyword",
    back: "Indicates a variable or method belongs to the class itself rather than any specific object instance. Static methods cannot directly access non-static instance variables.",
    mastered: false
  },
  {
    front: "Array vs. ArrayList Length",
    back: "Arrays have a fixed size accessed with the field arr.length. ArrayLists dynamically resize and use the method list.size().",
    mastered: false
  },
  {
    front: "Polymorphism (Compile-Time vs. Run-Time)",
    back: "When a superclass variable holds a subclass object (Parent p = new Child()), the compiler checks the reference type for valid methods, while the JVM executes the actual object's overridden method at runtime.",
    mastered: false
  },
  {
    front: "Recursion & Base Case",
    back: "A method that calls itself to solve smaller subproblems. Every recursive method requires a base case (stopping condition) to avoid a StackOverflowError.",
    mastered: false
  }
];


let card_index = 0;
let flipped = false;
let text = cards[0]["front"];

function nextCard() {
	flipped = false;
	card_index+=1;
	if (card_index > cards.length-1) {
	 	card_index = 0;
	}

	text = cards[card_index]["front"];
	updateCard();
}

function previousCard() {
	flipped = false;
	card_index-=1;
	if (card_index < 0) {
		card_index = cards.length-1;
  	}
  
	text = cards[card_index]["front"];
	updateCard();
}

function markMastered() {
	cards[card_index]["mastered"] = true;
	nextCard();
 }

function markWorking() {
	cards[card_index]["mastered"] = false;
	nextCard();
}

function flip() {
	flipped = !flipped;

	let read = "front";
	if (flipped) {
	 	read = "back";
	}

	text = cards[card_index][read];

	updateCard();
}

function updateCard() {
	let card = document.getElementById("current-flashcard")
	card.textContent = text;
	card.style.backgroundColor = "black";
	if (cards[card_index]["mastered"]) {
		card.style.backgroundColor = "rgb(63, 87, 64)";
	}
  
	document.getElementById("card-#").textContent = `Card ${card_index+1} out of ${cards.length}`;
  
	let mcount = 0;
  
	for (let i = 0; i < cards.length; i+=1) {
    	if (cards[i]["mastered"]) {
        	mcount+=1;
        }
    }
  
	document.getElementById("mastered-number").textContent = mcount;
	document.getElementById("review-number").textContent = cards.length-mcount;
	
	document.getElementById("total-number").textContent = cards.length;
}

window.addEventListener("load", () => {
	updateCard();
});
