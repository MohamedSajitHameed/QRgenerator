let btn = document.querySelector('#btn');
btn.addEventListener("click",async ()=>{
    let qrcode = document.querySelector('#qrcode img');
    let input = document.querySelector('#typ').value;
    let fetch_data =`https://barcode.orcascan.com?type=azteccode&data=${input}`;
    qrcode.src = fetch_data;
    let set = document.querySelector('#typ');
    set.value = ''
})