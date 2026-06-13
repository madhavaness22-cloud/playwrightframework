

const user1 = new Map ();
user1.set("name", "John");
user1.set("age", 30);
user1.set("city", "New York");
user1.set("age", 35 );

console.log(user1.get("name"));
console.log(user1.get("age"));
console.log(user1.get("city"));


console.log(user1.keys());
console.log(user1.values());


const user2 = new Map ();
user2.set("name", "Madhavan");
user2.set("age", 29);
user2.set("city", "Ranipet");

console.log(user2.keys());
console.log(user2.values());


const users = [user1, user2];
console.log(users[1].get("city"));