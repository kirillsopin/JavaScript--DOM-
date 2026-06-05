// let addzero = (num)=> {return num < 10 ? '0' + num : num;)
// let now = new Date();
// let hours = addzero(now.getHours());
// let minutes = addzero(now.getMinutes());
// let seconds = addzero(now.getseconds());
// let day = addzero(now.getDate());
// let month = addzero(now.getMonth() + 1);
// let year = now.getFullyear();
// console.log('$(hours): ${minutes]:${seconds) ${day}. $(month}.$(year}');

// function showDay(day) {
//     if (day >= 1 && day <= 7) {}
// switch(day) 
// {
//     case 1: return "Понеділок";
//     case 2: return "BisTopok";
//     case 3: return "Cepena";
//     case 4: return "yeTBep";
//     case 5: return "n'ATHmun";
//     case 6: return "Субота";
//     case 7: return "Неділя";
// }

// }


// } else {
// return "wrong day";

// let uDay - parseInt(prompt("Enter day (1-7):", 1));
// uDay - uDay --- 0 ? 7 : uDay;
// console.log(showDay(uDay));
// //3
// function monthDays(month, year) [
// return new Date(year, month, @).getDate();

// console.log(monthDays(2, 2024));

function createCalendar()
{
    const calendar = document.getElementById("calendar");
    calendar.innerHTML='';
 
    let table = document.createElement('table');
 
    const dayWeek = ['ПН','ВТ','СР','ЧТ','ПТ','СБ','НД'];
    let headerR = document.createElement('tr');
    for(let i=0; i<dayWeek.length;i++)
    {
        let th = document.createElement('th');
        th.textContent = dayWeek[i];
        headerR.append(th)
    }
    table.appendChild(headerR)
 
    //отримання першого дня місяця
    let now = new Date();
    let year = now.getFullYear();
    let month = now.getMonth();
 
    //перший день місяця
    let firstDay = new Date(year,month,1);
    //день тижня
    let startDay = firstDay.getDay(); //0 - НД
    startDay = startDay ===0 ? 6: startDay-1; // 0- ПН, .....6 - НД
    // кількість днів у місяці
    let dayInMonth = new Date(year,month+1,0).getDate();
 
    //друк
    let row = document.createElement("tr")
    //друк пустих клітинок до початку місцю
    for(let i=0; i<startDay;i++)
    {
        row.appendChild(document.createElement("td"));
    }
    //друк дат
    for(let d = 1; d < dayInMonth;d++)
    {
        if((startDay + d -1) % 7 ===0 && d !==1)
        {
            table.appendChild(row);
            row = document.createElement("tr");
        }
           
        let td = document.createElement('td');
        td.textContent = d;
        row.appendChild(td);
 
    }
    table.appendChild(row);
 
 
 
    //відобразити календар
    calendar.appendChild(table);
}
createCalendar()
 