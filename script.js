let btn = document.querySelector(".btn")
let ism_input = document.querySelector(".ism")
let email_input = document.querySelector(".email")
let shikoyat_input = document.querySelector(".shikoyat")

function post_data(){
 let date = new Date().getDate()
    const data = {
      ism: ism_input.value,
      email: email_input.value,
      shikoyat: shikoyat_input.value,
      sana: date 
    };

    console.log('Yuborilmoqda:', data); 

    fetch('https://6888a0abadf0e59551bab7aa.mockapi.io/mvp/shikoyat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
      .then(res => res.json())
      .then(data => {
        console.log('Javob:', data);
        alert('Ma’lumot yuborildi');
      })
      .catch(err => {
        console.error('Xatolik:', err);
        alert('Xatolik yuz berdi');
      });

}

btn.addEventListener("click",post_data )