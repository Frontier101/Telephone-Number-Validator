const userInput = document.getElementById('user-input');
const checkBtn = document.getElementById('check-btn');
const clearBtn = document.getElementById('clear-btn');
const resultsDiv = document.getElementById('results-div');

const regex1 = /^1{0,1}\d{3}-{0,1}\d{3}-{0,1}\d{4}$/;
const regex2 = /^1{0,1}\s*\((?<dg>\d{3})\)/g;


console.log(regex1.test('1234-567-8903'));


checkBtn.addEventListener('click', ()=>{
if(userInput.value === '')
    alert('Please Provide a phone number');
else{
    resultsDiv.innerHTML += `<p>${numberValidator(userInput.value)}</p>`;
    userInput.value = '';
}
});

clearBtn.addEventListener('click', ()=>{
resultsDiv.innerHTML = '';
});


function numberValidator(str){
const cleanStr = str.replaceAll(/\s/g, '');
const number = cleanStr.replace(regex2, '$<dg>');

if(regex1.test(number))
    return `<p class="valid">Valid US number:<br/> ${str}</p>`;
else
    return `<p class="invalid">Invalid US number:<br/> ${str}</p>`;
}

console.log(numberValidator('55 55-55-555-5'))