import Chart from 'chart.js/auto';


const API_URL = "https://api.open-meteo.com/v1/forecast?latitude=41.9028&longitude=12.4964&daily=temperature_2m_max,temperature_2m_min&timezone=Europe%2FRome";

async function getData() {
  
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("errore nel recupero dei dati");

  const data = await res.json(); // converte la risposta in formato JSON
  //console.log(data);

  const labels = data.daily.time;
  //console.log(labels);

  const maxTemp = data.daily.temperature_2m_max;
  const minTemp = data.daily.temperature_2m_min;

  return {labels, maxTemp, minTemp};

}


async function creaGrafico(){

  try{

    const { labels, maxTemp, minTemp} = await getData();

    const ctx = document.getElementById('grafico');


    new Chart(ctx, {

      type: "line",
      data: {
        labels,
        datasets: [
        
          {
            label: "TEMPERATURA MASSIMA",
            data : maxTemp,
            borderColor: "blue",
            borderWidth: 2,
          },
          {
            label: "TEMPERATURA MINIMA",
            data : minTemp,
            borderColor: "red",
            borderWidth: 2,
          },

        ],
      },
      options: {

          responsive: true,
          scales: {

            y:{
              beginAtZero: false,
            },
          },
      },
    });
  } catch (error) {

    console.error(error);
    document.body.innerHTML += `<p style="color:red;">Impossibile caricare i dati</p>`;
  }
}


creaGrafico();