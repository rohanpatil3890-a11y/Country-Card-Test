const cl = console.log;

const ContryContainer = document.getElementById("ContryContainer");

const loder = document.getElementById("loder");

const API_URL = "https://restcountries.com/v3.1/all?fields=name,cca2,cca3,flags,region";


async function fetchAllData(){
    loder.classList.remove("d-none");

    try{

        let res = await fetch(API_URL,{
            method : "GET",
            body : null,
            headers :{
                "Content-type" : "application/json"
            }
        })

        let data = await res.json();

        cl(data)

        if(!res.ok){
             throw new Error("Something Went Wrong !!!")
        }

        let borderName ={}

        data.forEach(c =>{
            borderName[c.cca3] = c.name.common;
            creatCard(c)
        })

        localStorage.setItem("borderName", JSON.stringify(borderName))

    }
    catch(err){
        cl(err)
    }
    finally{
        loder.classList.add("d-none");
    }

}


fetchAllData()



const creatCard = (data) => {
    let card = document.createElement("div");
    card.className = "col-12 col-md-3 mb-4";
    card.innerHTML = `
                      <div class="card contryCard" role="button" aria-label="Contry card : Antigua and Barbuda">
                    <img src="${data.flags.png}" class="card-img-top" alt="${data.name.common}"  title="${data.name.common}" loading="lazy">
                    <div class="card-body">
                        <h5 class="card-title">${data.name.common || data.name.official}</h5>
                        <small>Code : <span class="fw-bold">${data.cca2}</span></small>
                    </div>
                </div>
    `;
    card.addEventListener("click",() =>{
        window.location.href = `country.html?code=${data.cca2}`
    })
    ContryContainer.append(card);
}




