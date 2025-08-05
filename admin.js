let ota = document.querySelector(".card-container")
function fetch_data(){
    fetch("https://6888a0abadf0e59551bab7aa.mockapi.io/mvp/shikoyat")
    .then(res => res.json())
    .then(data => render_data(data))
}
fetch_data()

function render_data(data){
    data.map(sh => {
        let card = document.createElement("div")
        card.classList.add("card")
        card.innerHTML = `
        <h3><strong>${sh.ism}</strong></h3>
      <p>💲 ${sh.email}</p>
      <p>📌 ${sh.shikoyat}</p>
      <p>🕒 ${sh.sana}</p>
      <button onclick="delete1(${sh.id})" class="delete-btn">Delete</button>
      <button onclick="update1(${sh.id})" class="update-btn">Update</button>`
      ota.append(card)
    })
}

function delete1(id){
    fetch(`https://6888a0abadf0e59551bab7aa.mockapi.io/mvp/shikoyat/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      })
        .then(res => res.json())
        .then(data => {
            location.reload()
          console.log('Javob:', data);
          alert('Ma’lumot ochirildi');
        })
        .catch(err => {
          console.error('Xatolik:', err);
          alert('Xatolik yuz berdi');
        });
}

function update1(id){
    fetch(`https://6888a0abadf0e59551bab7aa.mockapi.io/mvp/shikoyat/${id}`)
    .then(res => res.json())
    .then(data1 =>{
        let yangi_ism = prompt("Yangi ism kiriting")
    let yangi_email = prompt("Yangi email kiriting")
    let yangi_shikoyat = prompt("Yangi shikoyat kiriting")
    let date = new Date().getTime
    const data = {
        ism: yangi_ism?yangi_ism:data1.ism,
        email: yangi_email?yangi_email:data1.email,
        shikoyat: yangi_shikoyat?yangi_shikoyat:data1.shikoyat,
        sana: date 
      };
  
      console.log('Yuborilmoqda:', data); 
  
      fetch(`https://6888a0abadf0e59551bab7aa.mockapi.io/mvp/shikoyat/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
        .then(res => res.json())
        .then(data => {
            location.reload()
          console.log('Javob:', data);
          alert('Ma’lumot ozgartirildi');
        })
        .catch(err => {
          console.error('Xatolik:', err);
          alert('Xatolik yuz berdi');
        });
    })
}