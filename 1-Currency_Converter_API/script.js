const accessKey = "e670903a7a9ca257a4fb319825ce2259";
async function convert(from, to, amount) {
  try {
    const response = await fetch(
      `https://api.currencylayer.com/convert?access_key=${accessKey}&from=${from}&to=${to}&amount=${amount}`
    );
    const data = await response.json();
    return data;
  } catch (err) {
    alert(`API Fetch Failed! ${err.message}`);
  }
}
const button = document.querySelector(".btn");
const result = document.querySelector(".result");
button.addEventListener("click", async function (e) {
  e.preventDefault();
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const amount = Number(document.getElementById("convert").value);
  if (!amount||amount<0) {
    alert(`Enter Valid Amount!`);
    return;
  }
  try {
    const answer = await convert(from, to, amount);
    button.classList.add("hidden");
    const html = `<h3>The converted amount is ${answer.result.toFixed(
      2
    )} ${to}</h3>`;
    result.innerHTML = html;
  } catch (err) {
    alert(`Failed to Convert! ${err.message}`);
  }
});
