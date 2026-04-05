let k = document.getElementById("convertBtn");
let u = document.getElementById("fromflag");
let select = document.getElementById("first");
let sel = document.getElementById("second");
let p = document.getElementById("toflag");

let countryMap = {
INR: "IN",
USD: "US",
NPR: "NP",
AUD: "AU"
};

select.addEventListener("change", function() {
let value = select.value;
let code = countryMap[value];
u.src = `https://flagsapi.com/${code}/flat/64.png`;
});

sel.addEventListener("change", function() {
let val = sel.value;
let cod = countryMap[val];
p.src = `https://flagsapi.com/${cod}/flat/64.png`;
});

let btn = document.getElementById("convertBtn");

let rates = {
    INR: 1,
    USD: 1/83,  
    NPR: 1.6,
    AUD: 1/55
};

btn.addEventListener("click", function(e) {
e.preventDefault();
let amount = parseFloat(document.getElementById("input").value);
let from = document.getElementById("first").value;
let to = document.getElementById("second").value;

let res = document.getElementById("result");

if (isNaN(amount) || amount<=0) {
    res.innerText = "Enter valid amount";
    return;
}

let result = (amount / rates[from]) * rates[to];

res.innerText = `${amount} ${from} = ${result.toFixed(2)} ${to}`;

});
