"use strict";

let hobbies = {
  Steve: ["Fashion", "Piano", "Reading"],
  Patty: ["Drama", "Magic", "Pets"],
  Chad: ["Puzzles", "Pets", "Yoga"],
};
const result = findAllHobbyists("Yoga", hobbies);

console.log(result.length ? result.join(", ") : "No Match");

function findAllHobbyists(hobby, userHobbies) {
  // let res=[];
  // for(const [user,hobbies] of Object.entries(userHobbies)){
  //   if(hobbies.includes(hobby)){
  //     res.push(user);
  //   }
  // }return res;
  const targetHobby = hobby.toLowerCase();
  // return Object.keys(userHobbies).filter((user) => {
  //   for (const hob of userHobbies[user]) {
  //     if (hob.toLowerCase() === targetHobby) return true;
  //   }return false;
  // });
  return Object.keys(userHobbies).filter((user) =>
    userHobbies[user].some((hob) => hob.toLowerCase() === targetHobby)
  );
}
