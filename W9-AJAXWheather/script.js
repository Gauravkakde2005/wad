function getWheather(){
    const city = document.getElementById("city").value.toLowerCase();

    const xhr = new XMLHttpRequest();
    xhr.open("GET","weather.json",true)

    xhr.onload = function(){
        if(xhr.status == 200){
            const data = JSON.parse(xhr.responseText);

            if(data[city]){
                const result = document.getElementById("result").innerHTML = `
                    <p><b>City:</b> ${city.toUpperCase()}</p>
                    <p><b>Temperature:</b> ${data[city].temperature}</p>
                    <p><b>Humidity:</b> ${data[city].humidity}</p>
                    <p><b>Condition:</b> ${data[city].condition}</p>
                `;

            }else{
                document.getElementById("result").innerHTML = "City not found!";
            }
        }
    }

    xhr.send();
}