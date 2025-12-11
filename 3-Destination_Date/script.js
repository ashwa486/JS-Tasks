
const dateSuffix= num =>{
    if(num>=11 && num<=13)return `th`;
    if(num%10===1)return `st`;
    else if(num%10===2)return `nd`;
    else if(num%10===3)return `rd`;
    return `th`;
}
function shortestPath(start, end) {
  const travelDay = {};
  const direction = {};
  const visited = {};
  for (let city in map) {
    travelDay[city] = Infinity;
    visited[city] = false;
  }
  travelDay[start] = 0;
  while (true) {
    let current = null;
    for (let city in travelDay) {
      if (!visited[city] && (current === null||travelDay[city] < travelDay[current])) {
        current = city;
      }
    }
    if (current === null||current === end) break;
    visited[current] = true;
    for (let {city,days} of map[current]) {
      let newDist = travelDay[current] + days;
      if (newDist < travelDay[city]) {
        travelDay[city] = newDist;
        direction[city] = current;
      }
    }
  }
  if (travelDay[end] === Infinity) return null;
  const route = [];
  for (let city = end; city; city = direction[city]) {
    route.push(city)
  }
  route.reverse();
  return {
    route,
    days: travelDay[end]
  };
}
function addWorkingDays(startDate, days) {
  const result = new Date(startDate);
  let counter = 0;
  while (counter < days) {
    result.setDate(result.getDate() + 1);
    const day = result.getDay(); 
    if (day !== 0 && day !== 6) {
      counter++;
    }
  }
  return result;
}
const date=new Date();
const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const dateLable=document.getElementById('date');
const dayNum=date.getDate();
dateLable.value=`${dayNum}${dateSuffix(dayNum)} ${months[date.getMonth()]}`;

const map = {
  Tirunelveli:[{city:"Madurai",days:2}],
  Madurai:[{city:"Tirunelveli",days:2},{city:"Trichy",days:2},{city:"Coimbatore",days:3},{city:"Salem",days:3}],
  Trichy:[{city:"Chennai",days:3}],
  Coimbatore:[{city:"Chennai",days:3},{city:"Bangalore",days:3}],
  Salem:[{city:"Bangalore",days:2}],
  Chennai:[{city:"Bangalore",days:2},{city:"Mumbai",days:5}],
  Bangalore:[{city:"Mumbai",days:3}],
  Mumbai:[]   
};
const btn=document.querySelector('.btn');
const display=document.querySelector('.result');
btn.addEventListener('click',function(){
    const start=document.getElementById('start').value;
    const end=document.getElementById('end').value;
    const result=shortestPath(start,end);
     if(!result){
      display.innerHTML=`Route not found`;return;
    }
    const arrivalDate=addWorkingDays(date,result.days);  
    const reachingDate=arrivalDate.getDate();
    display.innerHTML=`The shortest time route: ${result.route.join(' -> ')}
                        <br/>   
                      Takes: ${result.days} days<br/>  
                      Arrive on: ${reachingDate}${dateSuffix(reachingDate)} ${months[date.getMonth()]}`;
});
